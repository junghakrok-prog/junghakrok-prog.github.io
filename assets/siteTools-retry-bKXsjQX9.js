const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Wt,bT as Rn,j as Q,cD as za,cG as Yi,e as $i,r as Ji,_ as tr}from"./index-CqVhVDpI.js";import{bM as er,bN as vo,bO as nr,bP as la,bQ as or,bR as ar,bS as oi,bT as ai,bU as os,bV as sr,bW as ir,bX as rr,bY as lr,bZ as cr,b_ as si,b$ as as,c0 as fr,c1 as ss,c2 as ur,c3 as hr,c4 as dr,c5 as pr,c6 as mr,c7 as Za,c8 as te,c9 as Pa,ca as $e,cb as bn,cc as No,cd as gr,ce as is,cf as Xn,cg as ta,ch as rs,ci as xr,cj as vr}from"./usePreviewWarm-K4jatTn_.js";import{V as Ae,D as Dn,k as ii,l as br,L as Je,w as Vo,ar as An,al as yr,I as ja,y as En,B as Ee,F as he,ay as In,x as yn,M as Ie,f as ee,az as ri,m as uo,t as qa,r as Kn,s as ea,J as Yn,aw as li,aA as ci,X as Ua,ao as Gn,ap as Xa,R as ho,aB as fi,ah as $n,b as cn,O as wr,o as Mr,aC as ca,aD as fa,aE as Sr,W as ui,aF as kr,S as po,a9 as hi,n as mo,aG as Lr,aH as ls,C as Ar,aI as Cr,T as zr,a5 as di,aJ as Pr,a2 as jr,aK as Ur}from"./vendor-three-Bqw9Q3Fk.js";import{n as na,f as Fr,s as eo,l as cs,a as pi,t as We,b as rn,c as mi,i as go,d as Rr}from"./siteSources-retry-DfZr6Tpf.js";import{l as ua,a as Ir,b as Br,s as tn,h as gi,c as Dr,d as Er,e as xi,f as Hr,g as _r,m as Nr,t as Vr}from"./siteEnvironment-retry-BDF_Li9x.js";import{b as fs}from"./siteLocator-retry-CLD8W5Bf.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DNNcQo8T.js";function Tr(t,e,c){const n=t*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*e-a*c,a*e-i*c)*180/Math.PI}const To=new WeakMap;function vi(t,e){t.style.setProperty("--north",e+"deg")}function Wr(t,e){const c=To.get(t)||{};return c.node=e,To.set(t,c),c.angle!=null&&vi(e,c.angle),()=>{c.node===e&&(c.node=null)}}function Gr(t,e,c){if(!t||!Number.isFinite(c))return;e.updateMatrixWorld();const n=e.matrixWorld.elements,i=Math.round(Tr(c,n[0],n[2])*10)/10;let a=To.get(t);a||To.set(t,a={}),i!==a.angle&&(a.angle=i,a.node&&vi(a.node,i))}const qn=new WeakMap,De=new Ae,Or=135;function Qr(t,e=!1,c=!1){return c?1.04:!Number.isFinite(t)||t<=0?1:e?t<=35?1:Math.max(.82,Math.round((1-(t-35)*.18/100)*1e3)/1e3):t<=90?1:Math.max(.78,Math.round((1-(t-90)*.22/470)*1e3)/1e3)}function Zr(t,e,c=!1){return c?8:t>0&&e>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(t*e)/46))):16}function qr(t){const e=qn.get(t);e&&(e.signature="",e.nodeSizes.clear())}function us(t){const e=qn.get(t);e?.expanded&&(e.expanded=null,e.signature="",e.nodeSizes.clear())}function Xr(t,e,c={}){const n={host:e,expanded:null,onExpand:c.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};qn.set(t,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let m=n.visibleRects.length-1;m>=0;m--){const g=n.visibleRects[m];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const m=s(u.clientX,u.clientY);m?(a(n.expanded===m?null:m),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{i=null};return typeof t?.addEventListener=="function"&&(t.addEventListener("pointerdown",f,{capture:!0,passive:!0}),t.addEventListener("pointermove",r,{capture:!0,passive:!0}),t.addEventListener("pointerup",o,{capture:!0}),t.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof t?.removeEventListener=="function"&&(t.removeEventListener("pointerdown",f,!0),t.removeEventListener("pointermove",r,!0),t.removeEventListener("pointerup",o,!0),t.removeEventListener("pointercancel",l,!0)),qn.get(t)===n&&qn.delete(t)}}function hs(t,e,c,n,i=16){const a=new Set,s=[];for(const f of t){const{name:r,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,m=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(l<-24||l>e+24||u<4||u>c+24)continue;const x=Math.min(o+6,e/2),d=Math.max(e-o-6,e/2),p=Math.min(Math.max(28,h+2),c-6);l=Math.max(x,Math.min(d,l)),u=Math.max(p,Math.min(c-6,u))}else if(l<o+5||l>e-o-5||u<Math.max(28,h+2)||u>c-6||n.some(([x,d,p,v])=>l+o>x&&l-o<p&&u>d&&u-h<v))continue;if(!s.some(x=>Math.abs(l-x.x)<o+x.half+6&&Math.abs(u-x.y)<Math.max(m,x.gapY??34))&&(s.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(g),s.length>=i))break}}return s}function Kr([t,e,c],[n,i,a],s){const f=n-t,r=a-c;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(e,i)||!u?.mesh?.visible)continue;let[m,g]=o.at(-1);for(const[x,d]of o){const p=x-m,v=d-g,b=f*v-r*p;if(Math.abs(b)>1e-8){const y=((m-t)*v-(g-c)*p)/b;if(y>0&&y<1&&e+y*(i-e)<h){const w=((m-t)*r-(g-c)*f)/b;if(w>=0&&w<=1)return!0}}m=x,g=d}}return!1}function Yr(t,e,c){const[n,i,a,s]=c?[e.top-t.top,t.right-e.right,e.bottom-t.top,t.right-e.left]:[e.left-t.left,e.top-t.top,e.right-t.left,e.bottom-t.top];return[n-4,i-4,a+4,s+4]}function $r(t,e,c){let n=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const[s,f]=t[i],[r,o]=t[a];f>c!=o>c&&e<(r-s)*(c-f)/(o-f)+s&&(n=!n)}return n}const ds=new WeakMap;function Jr(t){let e=ds.get(t);if(!e){e=[1/0,1/0,-1/0,-1/0];for(const[c,n]of t.pts)e[0]=Math.min(e[0],c),e[1]=Math.min(e[1],n),e[2]=Math.max(e[2],c),e[3]=Math.max(e[3],n);ds.set(t,e)}return e}function tl([t,e,c],[n,i,a],s,f=2.5){const r=n-t,o=a-c,l=Math.hypot(r,o);if(l<4)return!1;const u=Math.min(t,n),h=Math.max(t,n),m=Math.min(c,a),g=Math.max(c,a);for(const x of s||[]){const{pts:d,H:p,owner:v}=x,[b,y,w,L]=Jr(x);if(w<u||b>h||L<m||y>g)continue;const S=v?.H??p;if(S<=Math.min(e,i)||v?.mesh?.visible===!1||$r(d,t,c))continue;let[M,k]=d.at(-1);for(const[A,C]of d){const j=A-M,z=C-k,R=r*z-o*j;if(Math.abs(R)>1e-8){const U=((M-t)*z-(k-c)*j)/R;if(U*l>f&&U<.98&&e+U*(i-e)<S){const _=((M-t)*o-(k-c)*r)/R;if(_>=0&&_<=1)return!0}}M=A,k=C}}return!1}function el([t,e,c],[n,i,a],s,f,r){let o=.01,l=.99;const u=[[t,n,0,s],[e,i,0,f],[c,a,0,r]];for(const[h,m,g,x]of u){const d=m-h;if(Math.abs(d)<1e-8){if(h<=g||h>=x)return!1;continue}let p=(g-h)/d,v=(x-h)/d;if(p>v&&([p,v]=[v,p]),o=Math.max(o,p),l=Math.min(l,v),o>=l)return!1}return!0}function nl(t,e,c,n,i,a,s){let f=1/0,r=1/0,o=-1/0,l=-1/0,u=0;for(const y of[0,e])for(const w of[0,n])for(const L of[0,c]){if(De.set(y,w,L).project(t),De.z<-1||De.z>1)continue;u++;const S=(De.x+1)*i/2,M=(1-De.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),r=Math.min(r,M),l=Math.max(l,M)}De.set(e/2,Math.min(2,n*.5),c/2).project(t);const h=(De.x+1)*i/2,m=(1-De.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,m-22/s,h+24/s,m+20/s];const g=i*.46,x=a*.44,d=Math.min(g,Math.max(44/s,o-f+14/s)),p=Math.min(x,Math.max(40/s,l-r+12/s)),v=(f+o)/2,b=(r+l)/2;return[v-d/2,b-p/2,v+d/2,b+p/2]}function ol({renderer:t,camera:e,w:c,d:n,h:i,scene:a},s,f,r){const o=t.domElement,l=qn.get(o);if(!l)return;const{host:u}=l,h=!!r;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,e.updateMatrixWorld();const m=e.matrixWorld.elements.join(",")+"|"+e.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===m&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=na(s,c,n),l.nodeSizes.clear());const g=l.width!==o.width||l.height!==o.height;l.walking!==h&&(l.walking=h,u.setAttribute?.("data-walking",String(h)),l.nodeSizes.clear(),l.blockedCache=null),g&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:m,width:o.width,height:o.height});const x=u.clientWidth,d=u.clientHeight;if(!(x>0&&d>0))return;const p=u.getBoundingClientRect(),v=!!globalThis.__rot90,b=p[v?"height":"width"]/x||1,y=[...u.children],w=new Map;for(const H of y){const N=H.dataset?.place;N&&w.set(N,H)}const L=[],S=a?.userData?.__neoBounds?.topH||i||5;h||L.push(nl(e,c,n,S,x,d,b));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&L.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,d]),L.push([0,0,x,Math.min(d*.12,46/b)],[0,d-42/b,x,d]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const H=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],lt=(p.width||x)*.85,nt=(p.height||d)*.85,ft=new Set,bt=wt=>{if(!wt||ft.has(wt)||wt===u||wt===o||wt===M||wt.contains?.(u)||wt.contains?.(o))return;ft.add(wt);const ht=wt.getBoundingClientRect?.();ht&&ht.width>0&&ht.height>0&&(ht.width<lt||ht.height<nt)&&H.push(Yr(p,ht,v))};for(const wt of q)bt(wt);for(const wt of[o?.parentElement,o?.parentElement?.parentElement])for(const ht of wt?.children||[]){const Pt=ht.getBoundingClientRect?.();Pt&&Pt.width>0&&Pt.height>0&&Pt.width<(p.width||x)*.55&&Pt.height<(p.height||d)*.35&&bt(ht)}l.blockedCache=H,l.blockedAt=k}const A=[...L.map(H=>H.map(N=>N*b)),...l.blockedCache],C=[c/2-e.position.x,e.position.y,e.position.z-n/2],j=[e.position.x,e.position.y,e.position.z],z=l.expanded?[...l.places.filter(H=>H.name===l.expanded),...l.places.filter(H=>H.name!==l.expanded)]:l.places,R=[],U=[];for(const H of z){const N=h&&H.kind==="road",q=f.baseAt?.(H.block,H.x,H.z)??0;if(!h&&H.kind==="road"&&Kr([H.x,q+1,H.z],C,f.walls)||H.block&&!f.displayed(H.block))continue;const lt=w.get(H.name);if(!lt)continue;let nt=l.nodeSizes.get(lt);nt||(nt={w:lt.offsetWidth||64,h:lt.offsetHeight||26},l.nodeSizes.set(lt,nt));const ft=l.expanded===H.name,bt=N?[.06]:h?[Math.min(Math.max(H.height*.45,3.8),8.5),Math.max(3.6,H.height+1)]:H.height>14?[H.height+1.2,H.height*.55,H.height*.25]:[H.height>0?H.height+(H.kind==="park"?4:1.2):H.kind==="park"?4:H.kind==="road"?1:3.5];for(const[wt,ht]of N?H.walkPoints:[[H.x,H.z],...H.near?[H.near]:[]]){if(N){const et=Math.hypot(wt-C[0],ht-C[2]);if(et<3||et>28)continue}const Pt=c/2-wt,vt=n/2+ht;for(const et of bt){const Mt=et+(N?f.baseAt?.(null,wt,ht)??0:q),G=Math.hypot(Pt-e.position.x,Mt-e.position.y,vt-e.position.z);if(h&&G>Or||(h||e.position.y<S+6)&&el(j,[Pt,Mt,vt],c,S,n)||(De.set(Pt,Mt,vt).project(e),De.z>1||De.z<-1))continue;const xt=(1+De.x)*x/2,tt=(1-De.y)*d/2;if(!ft&&(xt<0||xt>x||tt<0||tt>d)||tl([wt,Mt,ht],C,f.walls,N?0:h?2.5:15))continue;const Ft=H.kind==="road"?1:Qr(G,h,ft),At=nt.w*b*Ft/2,It=nt.h*b*Ft,Bt={...H,node:lt,x:xt*b,y:tt*b,half:At,boxH:It,scaleFactor:Ft,camDist:G,expanded:ft};N?(Bt.y+=It/2,Bt.score=Math.abs(xt/x-.5)+Math.abs(tt/d-.68)+Math.abs(G-9)*.015,U.push(Bt)):R.push(Bt)}}}const _=Zr(x*b,d*b,h),V=hs(R,x*b,d*b,A,_);if(U.length&&V.length<_){U.sort((N,q)=>N.score-q.score);const H=A.concat(V.map(N=>[N.x-N.half-6,N.y-N.boxH-6,N.x+N.half+6,N.y+6]));V.push(...hs(U,x*b,d*b,H,1))}const E=new Map;for(const H of V)E.set(H.node,H);const X=[];for(const H of y){const N=E.get(H);if(!N){H.style.visibility="hidden";continue}H.style.visibility="visible";const q=Math.round(N.x/b*2)/2,lt=Math.round(N.y/b*2)/2,nt=N.scaleFactor??1;H.style.transform=nt===1?`translate(${q}px,${lt}px) translate(-50%, -100%)`:`translate(${q}px,${lt}px) translate(-50%, -100%) scale(${nt})`;const ft=N.expanded||N.camDist<=140?1:Math.max(.86,Math.round((1-(N.camDist-140)*.14/450)*100)/100);if(H.style.opacity=ft===1?"":String(ft),!v&&Number.isFinite(p.left)&&Number.isFinite(p.top))X.push({name:N.name,kind:N.kind,left:p.left+N.x-N.half,right:p.left+N.x+N.half,top:p.top+N.y-N.boxH,bottom:p.top+N.y});else if(v&&typeof H.getBoundingClientRect=="function"){const bt=H.getBoundingClientRect();X.push({name:N.name,kind:N.kind,left:bt.left,right:bt.right,top:bt.top,bottom:bt.bottom})}}l.visibleRects=X}function al({camera:t,renderer:e,w:c,d:n,h:i,scene:a,canApproach:s},f,r,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:m,height:g}=e.domElement.getBoundingClientRect();if(!(m>0&&g>0))return!1;const x=a.userData.__neoBounds?.topH||i||4,d=new Ae;let p=1/0,v=-1/0,b=1/0,y=-1/0;for(const S of[0,c])for(const M of[0,x])for(const k of[0,n]){if(d.set(S,M,k).project(t),!(d.z>=-1&&d.z<=1))return!1;const A=u+m*(1+(l?d.y:d.x))/2,C=h+g*(1+(l?d.x:-d.y))/2;p=Math.min(p,A),v=Math.max(v,A),b=Math.min(b,C),y=Math.max(y,C)}if(v-p>m*.46||y-b>g*.46)return!1;const w=(r-(p+v)/2)/Math.max(22,(v-p)*.55),L=(o-(b+y)/2)/Math.max(22,(y-b)*.55);return w*w+L*L<=1&&s?.(r,o)!==!1}function sl(t,e,c){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=e();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=e();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&c(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===t&&i()},resize:i};for(const[o,l]of Object.entries(r))t.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(r))t.removeEventListener(o,l,!0)}}const il={spring:"04",summer:"07",autumn:"10",winter:"01"},rl=t=>["winter","spring","summer","autumn","winter"][Math.floor(t/3)];function Vn(t,e=Date.now()){const c=new Date(e+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=t,r=i==="now"?c.slice(0,10):c.slice(0,5)+il[i]+"-15",o=a==="now"?c.slice(11,16):a,l=h=>er({...n,date:r,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...t,sun:u,night:!1,season:i==="now"?rl(+r.slice(5,7)):i,weather:f?.weather||t.weather}}function ll(t,e,c,n=globalThis){let i=!1,a,s,f;const r=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),e=c=a=s=f=null)},o=l=>{if(i)return;const u=c;r(),u(l)};return t.then(l=>{if(i)return;const u=e();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),r}const cl={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function fl(t,e,c,n,i){const a=t[e-1],s=t[e];let f=a[0]+c*(s[0]-a[0]),r=a[1]+c*(s[1]-a[1]),o=0;for(let l=i>0?e:e-1;l>=0&&l<t.length&&o<n;l+=i){const[u,h]=t[l],m=Math.hypot(u-f,h-r);if(!m)continue;const g=Math.min(n-o,m);f+=(u-f)*g/m,r+=(h-r)*g/m,o+=g}return{x:f,y:r,length:o}}function ul({road:t,index:e,along:c,len:n},i){if(typeof i?.elevation!="function"||t.bridge)return;const a=g=>fl(t.points,e,c/n,50,g),s=a(-1),f=a(1),r=s.length+f.length,o=f.x-s.x,l=f.y-s.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function hl(t,e,c){const n=Fr(t,e);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",cl[i.surface],i.lanes&&i.lanes+"차로",a,ul(n,c)].filter(Boolean).join(" · ")}const dl={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Wo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ne=[0,0];function Go(t,e){return Q.jsxs(Q.Fragment,{children:[t&&Q.jsxs("span",{children:[Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),e&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",Q.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function pl({shown:t,children:e,overlap:c,canvas:n}){const[i,a]=Wt.useState(!1);Wt.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Wt.useRef(null);Rn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const m=()=>{const x=l.getBoundingClientRect(),d=h.getBoundingClientRect().top;if(!x.height)return;const p=(x.bottom-d+8)*l.offsetHeight/x.height;o.style.setProperty("--credit-bottom",Math.max(8,p)+"px")},g=new ResizeObserver(m);return g.observe(l),g.observe(h),m(),()=>g.disconnect()},[n]),Wt.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),Wt.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(t.data?.source?.includes("OpenMapTiles")||t.terrain?.coast?.length),r=c?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return Q.jsx("div",{className:"ns-origin",children:Q.jsxs("details",{ref:s,className:c?"ns-attention":void 0,children:[Q.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),Q.jsxs("div",{className:"ns-sources",children:[(i||t.data?.viaWorld||t.data?.parcels)&&Q.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),Q.jsxs("span",{children:[t.data?.terrainOnly?"주변 건물·도로 미확인":t.data?t.data.missing?"일부 누락":t.data.truncated?"일부 표시":"현장 예상도":t.emptyMap?"지도 자료 없음 · 날씨만":t.regional?"지역 날씨만 · 주변 예시":t.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",t.detail?"불러오는 중":t.forecast?t.forecast.time.slice(11)+" · "+Wo[t.forecast.weather]:Wo[t.weather]+" 예시"]}),e,Q.jsx("strong",{children:"자료 출처"}),Q.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(t.data?.official&&!t.data?.viaWorld||t.officialAddress)&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",t.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),t.data&&(t.data.extra||t.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(t.data.extra?.length||t.data.buildings.some(o=>o.levels||o.registryHeight))&&Q.jsxs(Q.Fragment,{children:[" · ",Q.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(t.data?.places?.some(o=>o.housing)||t.data?.buildings.some(o=>o.housingFloors))&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",Q.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",Q.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!t.data?.roads?.length&&Q.jsxs("span",{children:[Q.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",Q.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!t.data.crossings?.length&&Q.jsxs(Q.Fragment,{children:[" · ",Q.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),t.regional&&Q.jsx(si,{}),t.osm&&!f&&Q.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Go(f,t.forecast),t.terrain?.partial&&Q.jsx("span",{children:"지형 일부 누락"}),t.terrain&&Q.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[t.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function ml({canvas:t,action:e,onPress:c}){const n=Wt.useRef(null),[i,a]=Wt.useState(null);return Rn.useLayoutEffect(()=>{const s=t.closest(".quote-shell")||t.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(s,{subtree:!0,childList:!0}),()=>r.disconnect()},[t]),Rn.useLayoutEffect(()=>i?Wr(t,n.current):void 0,[t,i]),i&&za.createPortal(Q.jsx("button",{type:"button",className:"ns-compass","aria-label":e,title:e,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:c,children:Q.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>Q.jsx("b",{style:{"--turn":f*90+"deg"},children:Q.jsx("i",{children:s})},s)),Q.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[Q.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),Q.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function gl({category:t}){switch(t){case"station":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),Q.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),Q.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),Q.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function xl({canvas:t,state:e,dimensions:c,onWake:n}){const i=Wt.useRef(null),[a,s]=Wt.useState(null),f=a?.data===e?.data?a?.name:null,r=Wt.useRef(e?.data),o=Wt.useRef(n);Rn.useLayoutEffect(()=>{r.current=e?.data,o.current=n}),Rn.useLayoutEffect(()=>Xr(t,i.current,{onExpand:h=>s(h?{data:r.current,name:h}:null)}),[t]),$i(!!f,()=>{us(t),s(null)},{esc:!0}),Rn.useLayoutEffect(()=>{f||us(t),qr(t),o.current?.()},[t,f,e,c]);const l=Wt.useMemo(()=>na(e,...c),[e,c]),u=Wt.useMemo(()=>l.filter((h,m)=>l.findIndex(g=>g.name===h.name)===m),[l]);return Q.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const m=h.kind==="road",g=!m&&f===h.name;return Q.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:m?h.name:Q.jsxs(Q.Fragment,{children:[Q.jsx(gl,{category:h.category}),Q.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?Q.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?Q.jsx("small",{children:h.range}):null]})},h.name)})})}function vl({data:t,offset:e,setOffset:c,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,r=Wt.useMemo(()=>oi(t,n,e,s,f),[t,n,e,s,f]),o=Wt.useMemo(()=>ai(t,a,e),[t,a,e]),l=pr(t),u=t.roads.filter(v=>v.bridge),[h,m]=Wt.useState(null),g=mr(t,n,e,s,f),x=v=>v.map(([b,y])=>b+","+-y).join(" "),d=Wt.useRef(null),p=v=>{const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(d.current.getScreenCTM().inverse()),y=[Math.round(b.x),-Math.round(b.y)];if(Za(t,y))return m(t);m(null),c(y)};return Q.jsxs(Q.Fragment,{children:[Q.jsxs("div",{className:"ns-plan",children:[Q.jsxs("svg",{ref:d,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:p,children:[t.gaps?.map(({west:v,east:b,north:y,south:w},L)=>Q.jsx("rect",{x:v,y:-y,width:b-v,height:y-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+L)),t.land?.map((v,b)=>Q.jsx("path",{d:[v.points,...v.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),t.roads.map((v,b)=>!v.bridge&&Q.jsx("polyline",{points:x(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&Q.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,b)=>Q.jsx("polyline",{points:x(v.points),strokeWidth:v.width+1.8,stroke:fs.edge},"edge"+b)),u.map((v,b)=>Q.jsx("polyline",{"data-bridge":"",points:x(v.points),strokeWidth:v.width,stroke:fs.deck},"deck"+b))]}),t.buildings.map((v,b)=>Q.jsx("path",{d:[v.points,...v.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),Q.jsxs("g",{transform:"translate("+e[0]+" "+-e[1]+") rotate("+n+")",children:[Q.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),Q.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),Q.jsx("circle",{r:"2",fill:"white"})]}),Q.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[Q.jsx("text",{x:"110",y:"-69",children:"↑ N"}),Q.jsx("text",{x:"-120",y:"70",children:"50 m"}),Q.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),Q.jsx("div",{className:"ns-credit",children:Go(!0,!1)})]}),(r.building||r.road||r.bridge)&&Q.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!r.building&&!r.road&&!r.bridge&&t.buildings.length>0&&Q.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),Q.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&Q.jsxs("small",{className:"ns-coverage",role:"status",children:[h===t?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&Q.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),Q.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),Q.jsxs("div",{className:"nr-row",children:[Q.jsxs("small",{children:["동 ",e[0],"m · 북 ",e[1],"m"]}),Q.jsx("button",{type:"button",onClick:()=>{m(null),c(Ne)},children:"중심 복원"})]})]})}function r1({onSiteRegion:t,commit:e,beginScene:c,records:n,setRecords:i,api:a,active:s,hidden:f,close:r,clearRef:o,onLight:l,photoMode:u}){const[h,m]=Wt.useState(""),[g,x]=Wt.useState([]),[d,p]=Wt.useState(vo),v=!!d.city&&!h.trim(),b=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),y=Wt.useRef(null);Wt.useEffect(()=>()=>y.current?.abort(),[s,n]);const[w,L]=Wt.useState(null),[S,M]=Wt.useState(null),[k,A]=Wt.useState(Ne),[C,j]=Wt.useState(null),z=Wt.useMemo(()=>nr(S,k),[S,k]),[R,U]=Wt.useState("now"),[_,V]=Wt.useState("now"),[E,X]=Wt.useState("clear"),[H,N]=Wt.useState(null),[q,lt]=Wt.useState(!0),nt=Wt.useMemo(()=>eo(z,k,H),[z,k,H]),ft=nt??H??180,bt=Wt.useMemo(()=>hl(z,k,w),[z,k,w]),[wt,ht]=Wt.useState(null),[Pt,vt]=Wt.useState(""),[et,Mt]=Wt.useState(""),[G,xt]=Wt.useState(null),[tt,Ft]=Wt.useState(null),[At,It]=Wt.useState(null),Bt=Wt.useRef(null),Gt=Wt.useRef(null),Ot=Wt.useRef(null),[Qt,Rt]=Wt.useState(!1);Rn.useImperativeHandle(e,()=>gt);function Xt(P,B=tt){const W=P.read();P.overview(B)&&(Ot.current||(Ot.current=W),Rt(!0))}function Jt(P){return!Ot.current||!P?.move(Ot.current)?!1:(Ot.current=null,Rt(!1),!0)}Wt.useEffect(()=>{if(!(!Qt||f||u||!tt?.data))return sl(window,()=>a.current?.review,Jt)},[a,Qt,f,u,tt?.data]);const _t=()=>a.current?.review,Z=la.address||!!n,pt=()=>{y.current?.abort(),Bt.current?.abort(),Bt.current=null,Mt("")};function Ct(){Jt(_t()),pt(),Ft(null),It(null),_t()?.site.apply(null)}Wt.useEffect(()=>{if(!tt?.data)return;const P=a.current?.review?.element;if(!P)return;const B=()=>{const W=a.current?.review;W?.element===P&&It(W.site.summary())};return P.addEventListener("neo-site-layout",B),B(),()=>P.removeEventListener("neo-site-layout",B)},[a,tt?.data]),Wt.useEffect(()=>{o.current=Ct}),Wt.useEffect(()=>{u&&Jt(a.current?.review)},[a,u]),Wt.useEffect(()=>()=>{o.current=null,Bt.current?.abort()},[o]);function dt(P){it(),m(P),y.current=fr(P,d,n,B=>{!B[0].exact&&(!B[0].regional||B[0].lot)&&x(B)})}function it(){Ct(),N(null),j(null),x([]),M(null),L(null),A(Ne),ht(null),vt("")}function T(P){it(),j(P),d.province||m(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6))}async function rt(P,B){pt();const W=new AbortController;Bt.current=W,Mt(P),vt("");try{const ot=await B(W.signal);W.signal.aborted||ot()}catch(ot){W.signal.aborted||vt(ot instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ot.message||"지금은 불러올 수 없습니다.")}finally{Bt.current===W&&pt()}}async function gt(P,B,W,ot,st,D){c?.();const O={...P,bearing:eo(P.data)??180,season:"now",day:"now",offset:Ne,weather:"clear"},J=await or(_t,st,yt=>yt.site.apply(Vn(O)));if(st.aborted||!J)return;const{pin:$,regional:at}=O;(O.data?.extra?.length||O.data?.places?.length&&na(O,...J.dimensions).some(yt=>yt.kind!=="road"&&yt.distance<100))&&Xt(J,O),D&&t?.(D),p(W),N(null),A(Ne),m(W.province?ot:B||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),j({...$,addressPin:O.addressPin,regional:at,osm:O.osm,officialAddress:O.officialAddress}),lt(!at),M(O.data),L(O.terrain),ht(O.forecast),Ft(O),It(J.site.summary()),l(J.light()),vt(at?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":O.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":O.data?!O.detail&&!O.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function I(){if(it(),p(vo),m(""),!navigator.geolocation)return vt("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");rt("위치 확인 중",async()=>{const P=await new Promise((ot,st)=>navigator.geolocation.getCurrentPosition(ot,()=>st(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),B=ss(P.coords.latitude+", "+P.coords.longitude);if(!B)throw new Error("국내 위치만 지원합니다.");const W=ur(B,P.coords.accuracy);return()=>{W.exact?(j(W),m(B.latitude+", "+B.longitude)):x([W]),vt(W.label+" · 지도에서 위치를 확인해 주세요.")}})}function F(P){const B=P||h;Gt.current?.querySelector('input[type="search"]')?.blur();const W=!d.province&&ss(B,{allowCenter:!1});if(W)return T(W);it(),rt("주소 찾는 중",async ot=>{const st=await hr(B,ot,n,d),[D]=st;if(st.length===1&&!D.confirmPlace&&!D.regional&&!D.missingRoads?.length&&(D.source!=="Esri_KR"||D.singleBuilding)){const O=await ua(D,ot,R==="now"&&_==="now"&&E==="clear",!0,!0);return()=>{j(D),M(O.data),lt(!0),L(O.terrain),ht(O.forecast),St({...O,offset:Ne,bearing:eo(O.data)??180,season:R,day:_,weather:E})}}return()=>{x(st),st.length?st[0].warning&&!(st[0].lot&&st[0].verifyOnMap)?vt(st[0].warning):st[0].regional&&!v&&vt("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):vt("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Y(P){xt(null),rt("현장 이동 중",async B=>{const W=await ua(P,B,R==="now"&&_==="now"&&E==="clear",!0,!0);return()=>{j(P),lt(!0),A(Ne),M(W.data),L(W.terrain),ht(W.forecast),p(vo),x([]),m(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6)),St({...W,offset:Ne,bearing:H??eo(W.data)??180,season:R,day:_,weather:E})}})}function K(){rt("주변 지도 읽는 중",async P=>{const[B,W]=await Promise.allSettled([Ir(C,P),Br(C,{signal:P})]);if(B.status==="rejected")throw B.reason;const ot=B.value,st=[];return dr(ot)?(W.status==="rejected"&&st.push("먼 지형은 불러오지 못했습니다."),()=>{M(ot),L(W.value||null),lt(!0),A(Ne),k!==Ne&&ht(null),vt(st.join(" "))}):()=>vt(ot.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ct=C&&ar(C,k);function ut(){Ct(),ht(null),rt("예보 확인 중",async P=>{const B=await cs(ct,{signal:P,accepted:!0});return()=>{ht(B),V("now"),U("now")}})}Wt.useEffect(()=>{s||pt()},[s]);function Lt(){if(!C&&(h.trim()||d.province||g.length)){if(!g.length)return F();const B=Gt.current?.querySelector(".ns-options");B?.scrollIntoView({block:"nearest"}),B?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!S&&!wt&&!tt)return rt("선택한 현장 불러오는 중",async B=>{const W=await ua(C,B,C.regional||R==="now"&&_==="now"&&E==="clear",!1,!0);return()=>{M(W.data),lt(!C.regional),L(W.terrain),ht(W.forecast),St({...W,osm:W.osm||C.osm,offset:Ne,bearing:eo(W.data,Ne,H)??H??180,season:R,day:_,weather:E})}});if(wt&&wt.expiresAt<=Date.now())return ht(null),vt("예보가 만료되었습니다. 다시 조회해 주세요.");const P={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:as(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:ct||{latitude:36.8,longitude:127},bearing:ft,season:R,day:_,weather:E,data:q?z:null,terrain:q?w:null,offset:k,forecast:wt};tt?.detail&&P.data&&tt.data===P.data&&tt.offset===P.offset&&tt.pin?.latitude===P.pin.latitude&&tt.pin?.longitude===P.pin.longitude&&tt.forecast===P.forecast&&tt.terrain===P.terrain&&tt.season===P.season&&tt.day===P.day&&tt.weather===P.weather&&(P.detail=tt.detail),St(P)}function St(P){const B=_t();if(!B)return vt("3D 화면을 준비 중입니다.");try{const W=Vn(P);B.site.apply(W),P.data&&(!tt?.data||Qt&&(P.data!==tt.data||P.offset!==tt.offset||P.bearing!==tt.bearing))&&Xt(B,P),P.data||Jt(B),Ft(P),It(B.site.summary()),l(B.light()),P.detail&&Bt.current&&(Bt.current=null,Mt("")),r()}catch{Ct(),vt("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Wt.useEffect(()=>{if(!tt?.detail||s)return;let P=!1;const B=ll(tt.detail,()=>a.current?.review?.site,({forecast:W,terrain:ot,data:st=tt.data,detail:D=null})=>{if(P||!a.current?.review)return;const O={...tt,detail:D,forecast:W,terrain:ot,data:st};try{a.current.review.site.apply(Vn(O),!0),st!==tt.data&&(M(st),It(a.current.review.site.summary())),ht(W),L(ot),Ft(O),D||vt(W?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const J={...tt,detail:D};a.current.review.site.apply(Vn(J)),Ft(J),vt(D?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{P=!0,B()}},[a,tt,s]),Wt.useEffect(()=>{if(!tt)return;const P=new AbortController;let B=!1;async function W(){if(!(document.hidden||B||P.signal.aborted)){B=!0;try{let st=tt;if(tt.forecast)try{const D=await cs(tt.pin,{signal:P.signal,accepted:!0});if(P.signal.aborted)return;(D.time!==tt.forecast.time||D.expiresAt!==tt.forecast.expiresAt)&&(st={...tt,forecast:D},Ft(st),ht(O=>O===tt.forecast?D:O))}catch{if(P.signal.aborted)return;if(ht(null),tt.data){const D={...tt,forecast:null};a.current?.review?.site.apply(Vn(D)),Ft(D),vt("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Jt(a.current?.review),Ft(null),a.current?.review?.site.apply(null),vt("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(st.day==="now"||st!==tt)&&a.current?.review?.site.apply(Vn(st),!0)}catch{Jt(a.current?.review),Ft(null),vt("현장을 다시 적용해 주세요.")}finally{B=!1}}}const ot=setInterval(W,6e4);return document.addEventListener("visibilitychange",W),()=>{clearInterval(ot),P.abort(),document.removeEventListener("visibilitychange",W)}},[a,tt]);const zt=(P,B,W,ot)=>Q.jsx("div",{className:"ns-choices",role:"group","aria-label":P,children:Object.entries(B).map(([st,D])=>Q.jsx("button",{type:"button","aria-pressed":String(W)===st,onClick:()=>ot(st),children:D},st))}),[jt,Dt]=_t()?.dimensions||[],Nt=Wt.useMemo(()=>tt?.data?.full&&jt&&Dt?oi(tt.data,tt.bearing,tt.offset,jt,Dt):null,[tt,jt,Dt]),mt=At?.cutRoads||Nt?.road,kt=At?.omitted||Nt?.building,qt=At?.cutBridges||Nt?.bridge,Kt=qt?mt?"도로·교량":"교량":"도로",fe=Wt.useMemo(()=>ai(tt?.data,tt?.addressPin,tt?.offset),[tt]),ie=_t()?.bounds(),se=!!(tt&&C&&!u&&!tt.regional&&!f&&!et);return Wt.useEffect(()=>(os(se?()=>xt([{...tt.pin,label:"현재 현장",addressPin:tt.addressPin,osm:tt.osm,officialAddress:tt.officialAddress}]):null),()=>os(null)),[se,tt]),Q.jsxs(Q.Fragment,{children:[G&&tt&&!f&&Q.jsx(sr,{api:a,bearing:tt.bearing,points:G,initialIndex:0,onPick:Y,onClose:()=>xt(null)}),tt?.data?.places?.length>0&&!u&&ie&&_t().element.parentElement&&za.createPortal(Q.jsx(xl,{canvas:_t().element,state:tt,dimensions:_t().dimensions,onWake:()=>_t()?.site?.wake?.()}),_t().element.parentElement),tt&&!f&&ie&&_t().element.parentElement&&za.createPortal(Q.jsxs("div",{className:"ns-stamp","data-bearing":tt.bearing,"data-buildings":tt.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,ie.width-24)+"px"},children:[tt.data&&!u&&Q.jsx(ml,{canvas:_t().element,action:Qt?"내 건물 확대":"주변 조감도",onPress:()=>Qt?Jt(_t()):Xt(_t())}),Q.jsxs(pl,{canvas:_t().element,shown:tt,overlap:!!(mt||qt||kt),children:[tt.data?.missing||tt.data?.truncated||!tt.data&&tt.emptyMap?Q.jsx("span",{className:"ns-risk",children:tt.emptyMap?"지도 자료 없음":tt.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,mt||qt||kt?Q.jsx("span",{className:"ns-risk",children:mt||qt?Kt+" 겹침 가능 · "+(kt?"건물 겹침 가능":qt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):fe?Q.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),_t().element.parentElement),s&&Q.jsxs("div",{className:"ns-editor",ref:Gt,children:[Q.jsxs("div",{className:"nr-row",children:[Q.jsx("b",{children:"현장 위치"}),tt?.data&&!u&&Q.jsx("button",{type:"button",onClick:()=>{Qt?Jt(_t()):Xt(_t()),r()},children:Qt?"내 건물 확대":"주변 조감도"}),Q.jsx("button",{type:"button",onClick:I,children:"내 위치"})]}),Q.jsx(ir,{region:d,onChange:P=>{it(),p(P),m("")}}),Q.jsxs("div",{className:"ns-search",children:[Q.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:rr(d),onKeyDown:P=>{P.key==="Enter"&&!P.nativeEvent.isComposing&&(h.trim()||v)&&!et&&(P.preventDefault(),F())},onChange:P=>dt(P.target.value)}),Q.jsx(Yi,{label:"주소",disabled:!!et,onText:P=>dt(lr(P))},JSON.stringify([d.province,d.city,d.town,et,h])),!b&&Q.jsx("button",{type:"button",disabled:!h.trim()&&!v||!!et,onClick:()=>F(),children:v?"지도":Z?"검색":"위치 설정"})]}),g.length>0&&Q.jsx(cr,{api:a,bearing:H,openMap:v&&g[0]?.regional,points:g,onPick:T,onDirect:Y,editor:!0,onAlternate:P=>{const B=d.town&&(!/[읍면]$/.test(d.town)||d.village)?P.number:P.address;m(B),F(B)}}),(d.province||g[0]?.regional||C?.regional)&&Q.jsx(si,{}),g[0]?.source==="OpenStreetMap"&&Go(!0,!1),Q.jsxs("details",{children:[Q.jsx("summary",{children:"주소로 위치 찾기"}),Q.jsx("small",{children:la.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),Q.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),Q.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),Q.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:P=>{const B=P.target.files[0];B&&(it(),i(null),rt("주소록 확인 중",async()=>{if(B.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const W=JSON.parse(await B.text());if(!Array.isArray(W)||!W.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(W),vt("주소록 "+W.length+"건을 열었습니다.")}}))}})]}),C&&Q.jsxs(Q.Fragment,{children:[Q.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),Q.jsxs("div",{className:"nr-grid two",children:[!C.regional&&Q.jsx("button",{type:"button",disabled:!!et,onClick:K,children:"주변 지도 보기"}),la.weather&&Q.jsx("button",{type:"button",disabled:!!et,onClick:ut,children:"현재 예보 조회"})]})]}),et&&Q.jsx("div",{role:"status",children:et}),Pt&&Q.jsx("div",{role:"status",className:"ns-notice",children:Pt}),S&&Q.jsxs(Q.Fragment,{children:[jt&&Dt?Q.jsx(vl,{addressPin:as(C),data:z,offset:k,setOffset:P=>{pt(),ht(null),A(P)},bearing:ft,dimensions:[jt,Dt]}):Q.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&Q.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),Q.jsxs("label",{children:[Q.jsx("input",{type:"checkbox",checked:q,onChange:P=>lt(P.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),Q.jsxs("b",{children:["건물 정면",nt!=null&&" · 도로 평행 "+Math.round(ft*10)%3600/10+"°"]}),Q.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[nt!=null&&Q.jsx("button",{type:"button","aria-pressed":H==null,onClick:()=>N(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((P,B)=>Q.jsx("button",{type:"button","aria-pressed":(nt==null?ft:H)===B*90,onClick:()=>N(B*90),children:P},P))]}),bt&&Q.jsx("small",{className:"ns-street",children:bt}),S&&nt==null&&Q.jsxs("label",{children:["도로 방향 미확인 · ",ft,"° ",Q.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ft,onChange:P=>N(+P.target.value)})]}),Q.jsx("b",{children:"계절과 시간"}),zt("계절",{now:"현재",...dl},R,P=>{U(P),ht(null)}),zt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},_,V),Q.jsx("b",{children:"날씨"}),zt("날씨",Wo,wt?"":E,P=>{X(P),ht(null)}),wt&&Q.jsxs("div",{className:"ns-forecast",children:[Q.jsxs("b",{children:[Wo[wt.weather]," · ",wt.temperature," °C · 풍속 ",wt.wind," m/s"]}),Q.jsxs("small",{children:[wt.time.replace("T"," ")," 한국 시각부터 ",wt.periodHours,"시간 예보 · 강수량 ",wt.precipitation,"mm"]}),Go(!1,!0)]}),Q.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",q&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),At&&tt?.data===z&&q&&tt.bearing===ft&&tt.offset===k&&Q.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",At.buildings,"개",At.illustrated?" · 대장 면적 기반 배치 추정 "+At.illustrated+"개":""," · 겹친 윤곽 ",At.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",At.cutRoads,"곳",At.cutBridges?" · 교량 "+At.cutBridges+"곳":""]}),Q.jsxs("div",{className:"ns-actions",children:[Q.jsx("button",{type:"button",onClick:()=>{it(),p(vo),i(null),m(""),V("now"),U("now"),X("clear"),l(_t()?.light()),r()},children:"기본 복원"}),Q.jsx("button",{type:"button",disabled:!!et,onClick:Lt,children:"3D에 적용"})]})]})]})}function bl(t,[e,c]=[0,0]){const n=[];for(const i of t||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,r=-1/0;for(const l of i.points){if(!Number.isFinite(l?.[0])||!Number.isFinite(l?.[1])){a=NaN;break}a=Math.min(a,l[0]),s=Math.max(s,l[0]),f=Math.min(f,l[1]),r=Math.max(r,l[1])}if(!(s-a>=6&&r-f>=6&&s-a<=250&&r-f<=250))continue;const o=Math.hypot(Math.max(a-e,e-s,0),Math.max(f-c,c-r,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+r)/2,(s-a)/2,(r-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const yl=.2126,wl=.7152,Ml=.0722,ps=Array.from({length:12},(t,e)=>{const c=e*Math.PI/6;return[Math.cos(c),Math.sin(c)]}),bo=Array.from({length:18},(t,e)=>{const c=e*Math.PI/18;return[Math.cos(c),Math.sin(c)]}),ms=Array.from({length:9},(t,e)=>{const c=e*Math.PI/9;return[Math.cos(c),Math.sin(c)]});function Ve(t){return t<0?0:t>1?1:t}function ke(t,e,c){return t<e?e:t>c?c:t}function be(t,e,c){return t+(e-t)*c}function On(t,e,c){const n=Ve((c-t)/(e-t));return n*n*(3-2*n)}function gs(t,e,c){return yl*t+wl*e+Ml*c}function Sl(t,e,c){let n=1e4;for(let i=0;i<8;i++){const a=t?.[i];if(!a||!(a[2]>0)||!(a[3]>0))continue;const s=Math.abs(e-a[0])-a[2],f=Math.abs(c-a[1])-a[3];n=Math.min(n,Math.hypot(Math.max(s,0),Math.max(f,0))+Math.min(Math.max(s,f),0))}return n}function kl(t,e,c,n,i){const a=Math.max(i,0),s=a*a;let f=1e4;for(let r=0;r<8;r++){const o=e?.[r];if(!o)continue;const l=o[2]*o[2]+o[3]*o[3];if(!(l>=.01))continue;const u=c-o[0],h=n-o[1],m=Ve((u*o[2]+h*o[3])/l),g=u-o[2]*m,x=h-o[3]*m;f=Math.min(f,g*g+x*x)}return Math.max(1-On(900,1600,s),1-On(100,256,f))}function Ll(t,e=[],c=[]){if(!t||!e?.length)return null;let n=1/0,i=-1/0,a=1/0,s=-1/0;for(let f=0;f<8;f++){const r=e[f];!r||!(r[2]>0)||!(r[3]>0)||(n=Math.min(n,r[0]-r[2]-48),i=Math.max(i,r[0]+r[2]+48),a=Math.min(a,r[1]-r[3]-48),s=Math.max(s,r[1]+r[3]+48))}for(let f=0;f<8;f++){const r=c?.[f];if(!r||!(r[2]*r[2]+r[3]*r[3]>=.01))continue;const o=Math.min(r[0],r[0]+r[2]),l=Math.max(r[0],r[0]+r[2]),u=Math.min(r[1],r[1]+r[3]),h=Math.max(r[1],r[1]+r[3]);n=Math.min(n,o-24),i=Math.max(i,l+24),a=Math.min(a,u-24),s=Math.max(s,h+24)}return n=Math.max(n,t.west),i=Math.min(i,t.east),a=Math.max(a,t.south),s=Math.min(s,t.north),i-n>=4&&s-a>=4?{west:n,east:i,south:a,north:s}:null}function Do(t,e,c,n){let i=1/0,a=0;for(let s=0;s<ms.length;s++){const[f,r]=ms[s];let o=1/0,l=-1/0,u=1/0,h=-1/0;for(let p=0;p<t.length;p++){const v=t[p],b=v%e,y=(v-b)/e,w=(b+.5)*c,L=(y+.5)*n,S=w*f+L*r,M=-w*r+L*f;S<o&&(o=S),S>l&&(l=S),M<u&&(u=M),M>h&&(h=M)}const m=l-o+c*.85,g=h-u+n*.85,x=Math.min(m,g),d=Math.max(m,g);x<i&&(i=x),d>a&&(a=d)}return{minW:i,maxL:a}}function Al(t,e,c,n,i){const a=e*c,s=new Uint8Array(t),f=new Uint8Array(a),r=new Int32Array(a);let o=0,l=0;const u=g=>{!s[g]&&!f[g]&&(f[g]=1,r[l++]=g)};for(let g=0;g<e;g++)u(g),u((c-1)*e+g);for(let g=0;g<c;g++)u(g*e),u(g*e+e-1);for(;o<l;){const g=r[o++],x=g%e,d=(g-x)/e;x>0&&u(g-1),x+1<e&&u(g+1),d>0&&u(g-e),d+1<c&&u(g+e)}const h=n*i,m=[];for(let g=0;g<a;g++){if(s[g]||f[g])continue;const x=[];for(o=0,l=0,f[g]=1,r[l++]=g;o<l;){const d=r[o++],p=d%e,v=(d-p)/e;x.push(d),p>0&&!s[d-1]&&!f[d-1]&&(f[d-1]=1,r[l++]=d-1),p+1<e&&!s[d+1]&&!f[d+1]&&(f[d+1]=1,r[l++]=d+1),v>0&&!s[d-e]&&!f[d-e]&&(f[d-e]=1,r[l++]=d-e),v+1<c&&!s[d+e]&&!f[d+e]&&(f[d+e]=1,r[l++]=d+e)}if(x.length*h<=8.5){const{minW:d}=Do(x,e,n,i);if(d<=1.85)for(let p=0;p<x.length;p++)s[x[p]]=1,m.push(x[p])}}return m}function yo(t,e,c,n,i,a){n.fill(0);const s=e*c;for(let f=0;f<s;f++){if(!t[f]||n[f])continue;let r=0,o=0;const l=[];for(n[f]=1,i[o++]=f;r<o;){const u=i[r++],h=u%e,m=(u-h)/e;l.push(u);for(let g=-1;g<=1;g++){const x=m+g;if(!(x<0||x>=c))for(let d=-1;d<=1;d++){if(!d&&!g)continue;const p=h+d;if(p<0||p>=e)continue;const v=x*e+p;t[v]&&!n[v]&&(n[v]=1,i[o++]=v)}}}a(l)}}function wo(t,e,c,n=1){let i=new Float32Array(t),a=new Float32Array(e*c);for(let s=0;s<n;s++){for(let f=0;f<c;f++){const r=f*e;for(let o=0;o<e;o++){const l=o>0?o-1:0,u=o+1<e?o+1:e-1;a[r+o]=.25*i[r+l]+.5*i[r+o]+.25*i[r+u]}}for(let f=0;f<c;f++){const r=(f>0?f-1:0)*e,o=f*e,l=(f+1<c?f+1:c-1)*e;for(let u=0;u<e;u++)i[o+u]=.25*a[r+u]+.5*a[o+u]+.25*a[l+u]}}return i}function xs({bounds:t,hallBoxes:e=[],yardEdges:c=[],roadCast:n=[0,0],cellM:i=.5,sampleSrgb:a}={}){if(!t||typeof a!="function"||!e?.length)return null;const{west:s,east:f,south:r,north:o}=t,l=f-s,u=o-r;if(!(l>=4&&u>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(i||.5,Math.max(l,u)/512))),m=Math.max(8,Math.round(l/h)),g=Math.max(8,Math.round(u/h)),x=l/m,d=u/g,p=m*2,v=g*2,b=x*.5,y=d*.5,w=n?.[0]||0,L=w-(n?.[1]||0),S=new Float32Array(p*v),M=new Float32Array(p*v),k=new Float32Array(p*v),A=new Float32Array(p*v);for(let P=0;P<v;P++){const B=o-(P+.5)*y,W=P*p;for(let ot=0;ot<p;ot++){const st=s+(ot+.5)*b,D=a(st,B),O=Ve(D[0]),J=Ve(D[1]-w),$=Ve(D[2]-L),at=W+ot;M[at]=O,k[at]=J,A[at]=$,S[at]=gs(O,J,$)}}const C=m*g,j=new Float32Array(C),z=new Float32Array(C),R=new Float32Array(C),U=new Float32Array(C),_=new Float32Array(C),V=new Float32Array(C),E=new Float32Array(C),X=new Float32Array(C);for(let P=0;P<g;P++){const B=o-(P+.5)*d,W=P*2*p,ot=W+p;for(let st=0;st<m;st++){const D=s+(st+.5)*x,O=st*2,J=W+O,$=J+1,at=ot+O,yt=at+1,Ut=.25*(M[J]+M[$]+M[at]+M[yt]),Ht=.25*(k[J]+k[$]+k[at]+k[yt]),Et=.25*(A[J]+A[$]+A[at]+A[yt]),Tt=S[J],Yt=S[$],ae=S[at],ge=S[yt];let ye=Tt,pe=-1;for(const we of[Yt,ae,ge])we>=ye?(pe=ye,ye=we):we>pe&&(pe=we);const Vt=P*m+st;j[Vt]=Ut,z[Vt]=Ht,R[Vt]=Et,U[Vt]=.25*(Tt+Yt+ae+ge),_[Vt]=.5*(ye+pe);const ce=Math.max(Ut,Ht,Et),de=Math.min(Ut,Ht,Et),Me=On(.035,.095,(Ht-Math.max(Ut,Et))/Math.max(.08,Ht));V[Vt]=(1-On(.1,.22,ce-de))*(1-Me);const ve=Sl(e,D,B);E[Vt]=ve,X[Vt]=kl(e,c,D,B,ve)}}const H=(m>>1)+2,N=(g>>1)+2,q=new Float32Array(H*N),lt=new Float32Array(H*N),nt=new Float32Array(H*N),ft=new Float32Array(H*N),bt=new Float32Array(36),wt=new Int32Array(36);for(let P=0;P<N;P++){const B=ke(P*2,0,g-1);for(let W=0;W<H;W++){const ot=ke(W*2,0,m-1),st=B*m+ot,D=P*H+W,O=E[st];let J=0;for(const $ of[3.5,7.5,11.5])for(let at=0;at<12;at++){const yt=Math.round(ot+ps[at][0]*$/x),Ut=Math.round(B-ps[at][1]*$/d);if(yt<0||yt>=m||Ut<0||Ut>=g)continue;const Ht=Ut*m+yt,Et=E[Ht];if(!(Et>1.8||Et>O+1))continue;let Tt=J++;const Yt=U[Ht];for(;Tt>0&&bt[Tt-1]>Yt;)bt[Tt]=bt[Tt-1],wt[Tt]=wt[Tt-1],Tt--;bt[Tt]=Yt,wt[Tt]=Ht}if(J>=3){ft[D]=bt[Math.min(J-1,Math.floor(J*.72))];const $=Math.max(1,Math.ceil(J*.45));let at=0,yt=0,Ut=0,Ht=0;for(let Et=0;Et<$;Et++){const Tt=wt[Et],Yt=.05+On(.05,.14,bt[Et]);at+=j[Tt]*Yt,yt+=z[Tt]*Yt,Ut+=R[Tt]*Yt,Ht+=Yt}q[D]=at/Ht,lt[D]=yt/Ht,nt[D]=Ut/Ht}else q[D]=j[st],lt[D]=z[st],nt[D]=R[st],ft[D]=U[st]}}let ht=new Float32Array(C),Pt=new Float32Array(C),vt=new Float32Array(C);const et=new Float32Array(C),Mt=new Float32Array(C);for(let P=0;P<g;P++){const B=P*.5,W=Math.floor(B),ot=B-W,st=Math.min(N-1,W+1);for(let D=0;D<m;D++){const O=D*.5,J=Math.floor(O),$=O-J,at=Math.min(H-1,J+1),yt=W*H+J,Ut=W*H+at,Ht=st*H+J,Et=st*H+at,Tt=P*m+D;ht[Tt]=be(be(q[yt],q[Ut],$),be(q[Ht],q[Et],$),ot),Pt[Tt]=be(be(lt[yt],lt[Ut],$),be(lt[Ht],lt[Et],$),ot),vt[Tt]=be(be(nt[yt],nt[Ut],$),be(nt[Ht],nt[Et],$),ot),Mt[Tt]=be(be(ft[yt],ft[Ut],$),be(ft[Ht],ft[Et],$),ot)}}ht=wo(ht,m,g,1),Pt=wo(Pt,m,g,1),vt=wo(vt,m,g,1);for(let P=0;P<C;P++)et[P]=gs(ht[P],Pt[P],vt[P]);const G=(P,B,W)=>{const ot=(B-s)/b-.5,st=(o-W)/y-.5,D=Math.floor(ot),O=Math.floor(st),J=ot-D,$=st-O,at=ke(D,0,p-1),yt=ke(D+1,0,p-1),Ut=ke(O,0,v-1),Ht=ke(O+1,0,v-1),Et=Ut*p,Tt=Ht*p;return be(be(P[Et+at],P[Et+yt],J),be(P[Tt+at],P[Tt+yt],J),$)},xt=new Uint8Array(C),tt=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],Ft=[.88,1,1.14],At=[-.5,-.25,0,.25,.5],It=41,Bt=.22,Gt=20,Ot=new Float32Array(It),Qt=new Float32Array(It),Rt=new Float32Array(It),Xt=(P,B)=>{const W=B/Bt+Gt,ot=ke(Math.floor(W),0,It-2),st=Ve(W-ot);return P[ot]+(P[ot+1]-P[ot])*st};for(let P=0;P<g;P++){const B=o-(P+.5)*d;for(let W=0;W<m;W++){const ot=P*m+W;if(X[ot]<=.005||V[ot]<=.22||_[ot]<.42)continue;let st=U[ot];for(let J=-2;J<=2;J++){const $=P+J;if(!($<0||$>=g))for(let at=-2;at<=2;at++){const yt=W+at;yt>=0&&yt<m&&U[$*m+yt]<st&&(st=U[$*m+yt])}}if(_[ot]-st<.024)continue;const D=s+(W+.5)*x;let O=!1;for(let J=0;J<bo.length&&!O;J++){const[$,at]=bo[J],yt=-at,Ut=$;for(let Ht=0;Ht<tt.length&&!O;Ht++){const Et=tt[Ht];for(let Tt=0;Tt<It;Tt++){const Yt=(Tt-Gt)*Bt,ae=D+$*Yt,ge=B+at*Yt,ye=G(S,ae+yt*Et[0],ge+Ut*Et[0]),pe=G(S,ae+yt*Et[1],ge+Ut*Et[1]),Vt=G(S,ae+yt*Et[2],ge+Ut*Et[2]),ce=G(S,ae+yt*Et[3],ge+Ut*Et[3]),de=G(S,ae+yt*Et[4],ge+Ut*Et[4]);Ot[Tt]=.2*(ye+pe+Vt+ce+de),Qt[Tt]=.5*(ye+pe),Rt[Tt]=.5*(ce+de)}for(let Tt=0;Tt<Ft.length&&!O;Tt++){const Yt=Ft[Tt],ae=.5*Yt;for(let ge=0;ge<At.length&&!O;ge++){const ye=At[ge]*Yt;for(const pe of[0,-1,1,-2,2]){const Vt=ye+pe*Yt,ce=Xt(Ot,Vt-Yt),de=Xt(Ot,Vt),Me=Xt(Ot,Vt+Yt);if(Math.min(ce,de,Me)<.43||Math.max(ce,de,Me)-Math.min(ce,de,Me)>.21)continue;const ve=Xt(Ot,Vt-3*ae),we=Xt(Ot,Vt-ae),Ce=Xt(Ot,Vt+ae),Ge=Xt(Ot,Vt+3*ae);if(ce-ve<.012||ce-we<.012||de-we<.012||de-Ce<.012||Me-Ce<.012||Me-Ge<.012)continue;const He=Xt(Qt,Vt-Yt),en=Xt(Qt,Vt),nn=Xt(Qt,Vt+Yt),xe=Xt(Qt,Vt-ae),fn=Xt(Qt,Vt+ae);if(Math.min(He-xe,en-xe,en-fn,nn-fn)<.008)continue;const Cn=Xt(Rt,Vt-Yt),zn=Xt(Rt,Vt),ra=Xt(Rt,Vt+Yt),$t=Xt(Rt,Vt-ae),ne=Xt(Rt,Vt+ae);if(Math.min(Cn-$t,zn-$t,zn-ne,ra-ne)>=.008){O=!0;break}}}}}}O&&(xt[ot]=1)}}const Jt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(xt[P*m+B])for(let W=-3;W<=3;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let st=-3;st<=3;st++)st*st+W*W<=10&&B+st>=0&&B+st<m&&(Jt[ot*m+B+st]=1)}const _t=new Uint8Array(C),Z=new Uint8Array(C);for(let P=0;P<C;P++){if(Jt[P]||X[P]<=.005||E[P]<.32||V[P]<=.34)continue;const B=_[P],W=B-et[P];B>=.48&&W>=.085&&(_t[P]=1,B>=.57&&W>=.155&&(Z[P]=1))}const pt=new Uint8Array(C),Ct=new Int32Array(C),dt=new Uint8Array(C),it=x*d;yo(_t,m,g,pt,Ct,P=>{if(!P.some(ot=>Z[ot]))return;const{minW:B}=Do(P,m,x,d),W=P.length*it;if(B>6.4||W>115&&B>4.8)for(let ot=0;ot<P.length;ot++){const st=P[ot],D=_[st]-Mt[st];D>=.13&&(dt[st]=D>=.18?2:1)}else for(let ot=0;ot<P.length;ot++)dt[P[ot]]=2});const T=new Uint8Array(C);yo(dt,m,g,pt,Ct,P=>{if(P.some(B=>dt[B]===2))for(let B=0;B<P.length;B++)T[P[B]]=1});const rt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(T[P*m+B])for(let W=-1;W<=1;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let st=-1;st<=1;st++){const D=B+st;if(D<0||D>=m)continue;const O=ot*m+D;!Jt[O]&&X[O]>.005&&V[O]>.28&&(rt[O]=1)}}const gt=new Uint8Array(p*v);for(let P=0;P<g;P++){const B=P*2*p,W=B+p;for(let ot=0;ot<m;ot++){const st=P*m+ot;if(!rt[st])continue;const D=Math.max(.41,et[st]+.065),O=ot*2;S[B+O]>=D&&(gt[B+O]=1),S[B+O+1]>=D&&(gt[B+O+1]=1),S[W+O]>=D&&(gt[W+O]=1),S[W+O+1]>=D&&(gt[W+O+1]=1)}}const I=Al(gt,p,v,b,y),F=new Uint8Array(T),Y=new Float32Array(S);for(let P=0;P<I.length;P++){const B=I[P],W=B%p,ot=(B-W)/p,st=W>>1,D=ot>>1,O=D*m+st;F[O]=1;let J=.75;for(let $=-2;$<=2;$++){const at=ke(D+$,0,g-1);for(let yt=-2;yt<=2;yt++){const Ut=ke(st+yt,0,m-1);J=Math.max(J,_[at*m+Ut])}}for(let $=-1;$<=1;$++){const at=ke(ot+$,0,v-1);for(let yt=-1;yt<=1;yt++){const Ut=ke(W+yt,0,p-1),Ht=at*p+Ut;Y[Ht]<J&&(Y[Ht]=J)}}}const K=new Uint8Array(C);for(let P=0;P<g;P++){const B=o-(P+.5)*d;for(let W=0;W<m;W++){const ot=P*m+W;if(!F[ot])continue;const st=s+(W+.5)*x,D=et[ot];let O=!1;for(let J=0;J<bo.length&&!O;J++){const[$,at]=bo[J],yt=-at,Ut=$;let Ht=0,Et=G(Y,st,B);for(const Vt of[-.32,-.16,.16,.32]){const ce=G(Y,st+$*Vt,B+at*Vt);ce>Et&&(Et=ce,Ht=Vt)}const Tt=st+$*Ht,Yt=B+at*Ht,ae=Math.min(G(Y,Tt-$*.48,Yt-at*.48),G(Y,Tt-$*.76,Yt-at*.76)),ge=Math.min(G(Y,Tt+$*.48,Yt+at*.48),G(Y,Tt+$*.76,Yt+at*.76)),ye=Math.max(.042,(Et-D)*.58);if(Math.min(Et-ae,Et-ge)<ye)continue;let pe=0;for(const Vt of[1,-1])for(let ce=1;ce<=7;ce++){const de=Vt*ce*.45,Me=Tt+yt*de,ve=Yt+Ut*de;let we=0,Ce=G(Y,Me,ve);for(const fn of[-.15,.15]){const Cn=G(Y,Me+$*fn,ve+at*fn);Cn>Ce&&(Ce=Cn,we=fn)}if(Math.abs(Ce-Et)>.18)break;const Ge=Me+$*we,He=ve+at*we,en=Math.min(G(Y,Ge-$*.48,He-at*.48),G(Y,Ge-$*.76,He-at*.76)),nn=Math.min(G(Y,Ge+$*.48,He+at*.48),G(Y,Ge+$*.76,He+at*.76)),xe=Math.max(.038,(Ce-D)*.54);if(Math.min(Ce-en,Ce-nn)<xe)break;pe++}pe*.45>=2.5&&(O=!0)}O&&(K[ot]=1)}}const ct=new Uint8Array(C);for(let P=0;P<C;P++)F[P]&&!K[P]&&!Jt[P]&&(ct[P]=1);const ut=new Uint8Array(C);for(let P=0;P+1<g;P++){const B=P*m,W=B+m;for(let ot=0;ot+1<m;ot++)ct[B+ot]&&ct[B+ot+1]&&ct[W+ot]&&ct[W+ot+1]&&(ut[B+ot]=ut[B+ot+1]=ut[W+ot]=ut[W+ot+1]=1)}const Lt=new Uint8Array(ct);for(let P=0;P<g;P++)for(let B=0;B<m;B++){const W=P*m+B;if(!Lt[W]||ut[W])continue;let ot=0;for(let st=-1;st<=1;st++){const D=P+st;if(!(D<0||D>=g))for(let O=-1;O<=1;O++)(O||st)&&B+O>=0&&B+O<m&&ct[D*m+B+O]&&ot++}ot<=1&&(Lt[W]=0)}const St=new Uint8Array(C);yo(Lt,m,g,pt,Ct,P=>{if(!P.some(st=>ut[st])||P.length*it<.65)return;const{minW:W,maxL:ot}=Do(P,m,x,d);if(!(W<.75&&ot>2.4)&&!(W>6.4))for(let st=0;st<P.length;st++)St[P[st]]=1});const zt=new Uint8Array(C),jt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(St[P*m+B])for(let W=-2;W<=2;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let st=-2;st<=2;st++){const D=B+st;D<0||D>=m||(Math.hypot(st*x,W*d)<=1.05&&(zt[ot*m+D]=1),Math.abs(st)<=1&&Math.abs(W)<=1&&(jt[ot*m+D]=1))}}const Dt=new Uint8Array(C),Nt=new Uint8Array(St),mt=new Uint8Array(C);for(let P=0;P<C;P++)K[P]&&(jt[P]?Jt[P]||(Nt[P]=1):zt[P]||(mt[P]=1));yo(K,m,g,pt,Ct,P=>{if(!P.some(W=>jt[W])){for(let W=0;W<P.length;W++)Dt[P[W]]=1;return}const B=[];for(let W=0;W<P.length;W++)mt[P[W]]&&B.push(P[W]);if(B.length>=3){const{maxL:W}=Do(B,m,x,d);if(W>=2.35){for(let ot=0;ot<P.length;ot++)jt[P[ot]]||(Dt[P[ot]]=1);return}}for(let W=0;W<P.length;W++)Jt[P[W]]||(Nt[P[W]]=1)});const kt=new Uint8Array(C),qt=Math.min(.82,Math.max(.62,Math.hypot(x,d)*.98)),Kt=Math.max(1,Math.ceil(qt/x)),fe=Math.max(1,Math.ceil(qt/d));for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(Nt[P*m+B])for(let W=-fe;W<=fe;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let st=-Kt;st<=Kt;st++){if(Math.hypot(st*x,W*d)>qt)continue;const D=B+st;if(D<0||D>=m)continue;const O=ot*m+D;!Jt[O]&&!Dt[O]&&(kt[O]=1)}}let ie=new Float32Array(C);for(let P=0;P<C;P++)kt[P]&&(ie[P]=1);for(let P=0;P<4;P++){ie=wo(ie,m,g,1);for(let B=0;B<C;B++)kt[B]?ie[B]=1:(Jt[B]||Dt[B])&&(ie[B]=0)}const se=new Uint8Array(C*4);for(let P=0;P<C;P++){const B=P*4,W=On(0,.92,ie[P])*X[P];se[B]=Math.round(Ve(ht[P])*255),se[B+1]=Math.round(Ve(Pt[P])*255),se[B+2]=Math.round(Ve(vt[P])*255),se[B+3]=Math.round(Ve(W)*255)}return{width:m,height:g,bounds:{west:s,east:f,south:r,north:o},dxM:x,dyM:d,data:se}}function Cl(t,e,c,n){const{width:i,height:a,data:s}=t,f=(c-e.west)/(e.east-e.west),r=(e.north-n)/(e.north-e.south),o=Ve(f)*i-.5,l=Ve(r)*a-.5,u=Math.floor(o),h=Math.floor(l),m=o-u,g=l-h,x=ke(u,0,i-1),d=ke(u+1,0,i-1),p=ke(h,0,a-1),v=ke(h+1,0,a-1),b=(p*i+x)*4,y=(p*i+d)*4,w=(v*i+x)*4,L=(v*i+d)*4;return[0,1,2].map(S=>be(be(s[b+S],s[y+S],m),be(s[w+S],s[L+S],m),g)/255)}function zl(t,{hallBoxes:e=[],yardEdges:c=[],roadCast:n=[0,0]}={}){const i=t?.texture?.image;if(!i?.width||!i?.height||!e?.length)return null;const a=Ll(t,e,c);if(!a)return null;let s=null;if(i.data?.length>=i.width*i.height*4)s=xs({bounds:a,hallBoxes:e,yardEdges:c,roadCast:n,sampleSrgb:(h,m)=>Cl(i,t,h,m)});else if(typeof document<"u"){const h=a.east-a.west,m=a.north-a.south,g=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(h,m)/512))),x=Math.max(8,Math.round(h/g)),d=Math.max(8,Math.round(m/g)),p=x*2,v=d*2,b=document.createElement("canvas");try{b.width=p,b.height=v;const y=b.getContext("2d",{willReadFrequently:!0});if(!y)return null;const w=t.east-t.west,L=t.north-t.south,S=(a.west-t.west)/w*i.width,M=(t.north-a.north)/L*i.height,k=h/w*i.width,A=m/L*i.height;y.drawImage(i,S,M,k,A,0,0,p,v);const C=y.getImageData(0,0,p,v).data,j=h/p,z=m/v;s=xs({bounds:a,hallBoxes:e,yardEdges:c,roadCast:n,cellM:g,sampleSrgb:(R,U)=>{const _=(R-a.west)/j-.5,V=(a.north-U)/z-.5,E=Math.floor(_),X=Math.floor(V),H=_-E,N=V-X,q=ke(E,0,p-1),lt=ke(E+1,0,p-1),nt=ke(X,0,v-1),ft=ke(X+1,0,v-1),bt=(nt*p+q)*4,wt=(nt*p+lt)*4,ht=(ft*p+q)*4,Pt=(ft*p+lt)*4;return[0,1,2].map(vt=>be(be(C[bt+vt],C[wt+vt],H),be(C[ht+vt],C[Pt+vt],H),N)/255)}})}catch{return null}finally{b.width=b.height=0}}if(!s)return null;const f=new Dn(s.data,s.width,s.height,ii,br);f.minFilter=Je,f.magFilter=Je,f.wrapS=Vo,f.wrapT=Vo,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const{west:r,north:o,east:l,south:u}=s.bounds;return{texture:f,blobMap:s,boundsVector:new An(r,o,1/(l-r),1/(u-o)),dispose(){f.dispose()}}}const Pl=`
 uniform vec2 roadCast;
 uniform vec4 yardEdges[8];
 uniform vec4 hallBoxes[8];
 uniform sampler2D yardBlobMap;
 uniform vec4 yardBlobBounds;
 uniform float yardBlobReady;
 const vec3 YARD_LUMA=vec3(.2126,.7152,.0722);
 // [2026-12-22 주변환경 5a-4] 저해상도 덩어리 지도를 선형 보간으로 1회 읽고 밝기 초과분의 넓은 smoothstep만 곱해 점무늬 없이 누른다.
 void yardApplyBlob(vec2 en,vec3 srgb0,vec2 castRemain,vec3 view,float yardGround,out float mapOut,out float blobOut,out vec3 paveOut){
  mapOut=0.;blobOut=0.;paveOut=srgb0;
  if(yardBlobReady<.5||yardGround<.001)return;
  vec2 uvB=(en-yardBlobBounds.xy)*yardBlobBounds.zw;
  if(uvB.x<=0.||uvB.x>=1.||uvB.y<=0.||uvB.y>=1.)return;
  float rise=abs(dot(view,viewMatrix[1].xyz));
  float eye=1.-smoothstep(.35,.68,rise/max(1.,length(view)));
  float streetEye=max(eye,1.-smoothstep(65.,110.,rise));
  float nearView=1.-smoothstep(95.,140.,length(view));
  float viewScope=streetEye*nearView*yardGround;
  if(viewScope<.001)return;
  vec4 blobTex=texture2D(yardBlobMap,uvB);
  if(blobTex.a<.001)return;
  float mx=max(srgb0.r,max(srgb0.g,srgb0.b)),mn=min(srgb0.r,min(srgb0.g,srgb0.b));
  float leaf=smoothstep(.035,.095,(srgb0.g-max(srgb0.r,srgb0.b))/max(.08,srgb0.g));
  float neutral0=(1.-smoothstep(.10,.22,mx-mn))*(1.-leaf);
  paveOut=vec3(blobTex.r,clamp(blobTex.g+castRemain.x,0.,1.),clamp(blobTex.b+castRemain.y,0.,1.));
  mapOut=blobTex.a*viewScope;
  float y0=dot(srgb0,YARD_LUMA);
  float yPave=dot(paveOut,YARD_LUMA);
  float excessWeight=smoothstep(-.18,.28,y0-yPave);
  blobOut=clamp(mapOut*neutral0*excessWeight*.94,0.,1.);
 }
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
   if(box.z<=0.||box.w<=0.)continue;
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
    if(dot(edge.zw,edge.zw)<.01)continue;
    vec2 rel=en-edge.xy;
    float t=clamp(dot(rel,edge.zw)/max(.01,dot(edge.zw,edge.zw)),0.,1.);
    vec2 delta=rel-edge.zw*t;
    strip=min(strip,dot(delta,delta));
   }
   nearHall=max(nearHall,weight*matched*(1.-smoothstep(64.,196.,strip)));
  }
  return nearHall;
 }
`;function jl(t,e,c){if(t?.length!==25600*4||!Array.isArray(e))return[0,0];const n=new Map;for(const f of e)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let r=1;r<f.points.length;r++){const[o,l]=f.points[r-1],u=f.points[r][0]-o,h=f.points[r][1]-l,m=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<m;g++){const x=(g+.5)/m,d=Math.floor(o+u*x-c[0]+80),p=Math.floor(c[1]-l-h*x+80);if(d<0||d>=160||p<0||p>=160)continue;const v=4*(160*p+d),b=t[v],y=t[v+1],w=t[v+2];t[v+3]!==255||y<55||y>175||Math.max(b,y,w)-Math.min(b,y,w)>36||n.set(v,[y-b,y-w])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(r=>r[f]).sort((r,o)=>r-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,r])=>Math.abs(f-a)<=7&&Math.abs(r-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Ka(t,e,c){if(typeof document>"u"||!t?.texture?.image||!e?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:r}=t;return i.drawImage(t.texture.image,a-c[0]+80,c[1]-s+80,f-a,s-r),jl(i.getImageData(0,0,160,160).data,e,c)}catch{return[0,0]}finally{n.width=n.height=0}}function Ul(t,e){const c=[];for(const i of t||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],r=s[1]-a[1];Math.hypot(f,r)<2||c.push([a[0],a[1],f,r])}const n=([i,a,s,f])=>Math.hypot(i+s/2-e[0],a+f/2-e[1]);return c.sort((i,a)=>n(i)-n(a)).slice(0,8)}function Fl(t,e,c,n,i){if(!(n>0))return[];const a=t.filter(g=>g.jimok==="과"&&g.points?.length>=3).map(g=>({a:g,d:te(g,e,!0)})).filter(g=>g.d<c*c).sort((g,x)=>g.d-x.d),s=[];let f=3200;for(const{a:g}of a){const[x,d]=pi(g.points),p=Math.hypot(x,d),v=x/p,b=d/p,y=([U,_])=>U*v+_*b,w=([U,_])=>_*v-U*b,L=U=>{const _=g.points.map(U),V=Math.min(..._),E=Math.max(..._);return[(V+E)/2,(E-V)/2]},[S,M]=L(y),[k,A]=L(w),C=Math.max(1.3-M,y(e)-S-c),j=Math.min(M-1.3,y(e)-S+c),z=Math.max(1.3-A,w(e)-k-c),R=Math.min(A-1.3,w(e)-k+c);for(let U=Math.ceil(C/5);U<=j/5&&f>0;U++)for(let _=Math.ceil(z/4);_<=R/4&&f>0;_++,f--){const V=[v*(S+U*5)-b*(k+_*4),b*(S+U*5)+v*(k+_*4)],E=Math.hypot(V[0]-e[0],V[1]-e[1]);if(E>c)continue;const X=Pa(g.points,V,!0);!X.inside||X.min<1.69||g.holes?.some(H=>{const N=Pa(H,V,!0);return N.inside||N.min<1.69})||s.push({p:V,d:E,plot:g,column:U})}if(!f)break}const r=s.sort((g,x)=>g.d-x.d);if(r.length<=n)return r.map(g=>g.p);const o=[];let l=0;for(;l<r.length&&o.length<Math.floor(n/3)&&l<n*5;){const{p:g}=r[l++];(!i||i(g))&&o.push(g)}if(r.splice(0,l),!r.length)return o;const u=Math.ceil(r.length/(n-o.length)),h=new Map;for(const{plot:g,column:x,p:d}of r){h.has(g)||h.set(g,new Map);const p=h.get(g);p.has(x)||p.set(x,[]),p.get(x).push(d)}const m=[];for(const g of h.values()){const x=Array.from(g.values()).flat(),d=Math.ceil(x.length/4);for(let p=0;p<d;p++){const v=p%u;m.push({rank:v+(p+.5)/d,points:x.slice(4*p,4*p+4)})}}return o.concat(m.sort((g,x)=>g.rank-x.rank).flatMap(g=>g.points)).slice(0,n*5)}const bi=14,ln=34,Oo=135,Qn=1.24,yi=t=>t/2+(t<=6?2.1:4.6);function Qo(t,e,c,n,i=8){if(!t||t.sign!==e.sign||Math.abs(e.station-t.station-ln)>.01||Math.cos(e.angle-t.angle)<.94)return;for(let s=2;s<=ln-2;s++){const f=s/ln,r=c(t.en.map((o,l)=>o+(e.en[l]-o)*f),1.14);if(!r||t.top+(e.top-t.top)*f-2.48*f*(1-f)-r.y<5)return}if(n===null)return!0;const a=new Ae(0,1,0);for(let s=0;s<t.studs.length;s++){const f=t.studs[s],r=e.studs[s];let o=new Ae(f[0],t.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,h=new Ae(f[0]+(r[0]-f[0])*u,t.top+(e.top-t.top)*u-2.48*u*(1-u),f[2]+(r[2]-f[2])*u),m=h.clone().sub(o),g=m.length(),x=new yr().setFromUnitVectors(a,m.normalize()),d=h.clone().lerp(o,.5);n.push([d.x,d.y,d.z,.032,g,.032,0,2698545,!1,x]),o=h}}return!0}const no=(t,e)=>t[0]-e[0]||t[1]-e[1],pn=t=>t[0]+","+t[1],Rl=(t,e,c)=>{const n=e[0]-t[0],i=e[1]-t[1],a=c[0]-e[0],s=c[1]-e[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},Il=Math.tan(Math.PI/8);function Fa(t,e,c){const n=e[0]-t[0],i=e[1]-t[1],a=c[0]-e[0],s=c[1]-e[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*Il}const Bl=(t,e)=>t.width===e.width&&t.roadClass===e.roadClass&&t.layer===e.layer&&t.level===e.level&&(!t.name||!e.name||t.name===e.name)&&["bridge","tunnel","ramp","motorroad"].every(c=>!!t[c]==!!e[c]);function Ra(t){return wi(t)}const Dl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function El(t,e){return!Dl.has(t.roadClass)||!(t.width>=3&&t.width<=40)||t.tunnel||t.ramp||t.motorroad||t.oneway||t.paintFlow==="one-way"||t.sidewalk==="left"||t.sidewalk==="right"||t.sidewalkLeft!==t.sidewalkRight||t.walkWidthLeft!==t.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(c=>t[c]===e[c])}function Hl(t){if(t.roads.length<2)return t;const e=new Map;if(wi(t.roads,e,t.full?.roads),!e.size)return t;function c(i){const a=new Set,s=[];for(const f of i){const r=e.get(f);r?a.has(r)||(a.add(r),s.push(r)):s.push(f)}return s}const n={...t,roads:c(t.roads)};return t.full?.roads&&(n.full={...t.full,roads:c(t.full.roads)}),n}function wi(t,e,c){const n=[],i=new Map;for(const r of t){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of r.points){const h=o.at(-1);(!h||no(h,u))&&o.push(u)}if(o.length<2)continue;const l={...r,points:o,sourceRoad:r};n.push(l);for(const u of[0,o.length-1]){const h=pn(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:l,i:u})}}for(const{points:r}of n)for(let o=1;o<r.length-1;o++)i.delete(pn(r[o]));if(c&&c.length>t.length){const r=new Set(t);for(const o of c)if(!r.has(o))for(const l of o.points)i.get(pn(l))?.some(u=>u.row.bridge)&&i.delete(pn(l))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[o,l]=r;if(o.row===l.row||!Bl(o.row,l.row)||e&&!El(o.row,l.row))continue;const u=({row:h,i:m})=>h.points[m?m-1:1];Fa(u(o),o.row.points[o.i],u(l))&&a.set(pn(o.row.points[o.i]),r)}const s=new Set,f=[];for(const r of n){if(s.has(r))continue;const o=a.has(pn(r.points[0]));if(o&&a.has(pn(r.points.at(-1)))||e&&!o&&!a.has(pn(r.points.at(-1))))continue;const l=[];let u=r,h=o;const m=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const x=h?u.points.slice().reverse():u.points;for(const p of x){const v=m.at(-1),b=m.at(-2);v&&!no(v,p)||(b&&Rl(b,v,p)&&Math.hypot(p[0]-b[0],p[1]-b[1])<2e3&&m.pop(),m.push(p))}const d=a.get(pn(x.at(-1)))?.find(p=>p.row!==u);u=d?.row,h=!!d?.i}no(m[0],m.at(-1))>0&&m.reverse();const g={...r.sourceRoad,points:m};if(e){if(l.length>1)for(const x of l)e.set(x,g)}else f.push(g)}if(!e){for(const r of n)s.has(r)||f.push(r.sourceRoad);return f.sort((r,o)=>no(r.points[0],o.points[0])||no(r.points.at(-1),o.points.at(-1))||r.width-o.width)}}function _l(t){if(!t.some(i=>i[8]))return new ja;const e=new ja(1,1,1,4,1,4),c=e.attributes.position.clone(),n=e.attributes.normal.clone();for(let i=0;i<c.count;i++){const a=c.getX(i),s=c.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const r=Math.hypot(a,s);c.setX(i,f*a/r),c.setZ(i,f*s/r),n.getY(i)||n.setXYZ(i,a/r,0,s/r)}return e.morphAttributes.position=[c],e.morphAttributes.normal=[n],e}function Mi(t,e,{e:c,s:n}){const i=c.dx*e.dz-c.dz*e.dx,a=Math.min(e.half,c.r*.88)*Math.abs(i),s=t.get(c.line)||[];for(const f of[-1,1]){const r=n+f*c.r/i,o=Math.min(1.5,.38*c.r);r<-o||r>e.length+o||s.push({c:e,side:f,at:r,half:a})}s.length&&t.set(c.line,s)}function Nl(t,e,c,n){if(!e?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:r,width:o}=t,l=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(b,y=l)=>b.map((w,L)=>w-r*(o/2+.15)*y[L]),h=u(i,s),m=u(a,f),[g,x]=c(h),[d,p]=c(m),v=[];for(const b of e){if(b.side!==r)continue;const{c:y,at:w,half:L}=b,S=(d-g)*y.dz-(p-x)*y.dx;if(Math.abs(S)<.76*Math.hypot(d-g,p-x)||Math.abs(S)<.01)continue;const M=((y.x-g)*y.dz-(y.z-x)*y.dx)/S,k=(g-y.x+(d-g)*M)*y.dx+(x-y.z+(p-x)*M)*y.dz;if(Math.abs(k-w)>1.6)continue;const A=M*n,C=L*n/Math.abs(S);if(A+C+1.2<0||A-C-1.2>n)continue;const j=h.map((U,_)=>U+(m[_]-U)*M),z=(m[0]-h[0])/n,R=(m[1]-h[1])/n;v.push({lo:A-C,hi:A+C,point:j,tx:z,tz:R})}return v}function Vl(t,e,c){return t.roadClass!=="path"||t.width>3||t.tunnel||t.bridge?!1:c.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(e<=n-1.2||e>=i+1.2)return!1;const r=Math.hypot(s,f);for(let o=1;o<t.points.length;o++){const[l,u]=t.points[o-1],h=t.points[o][0]-l,m=t.points[o][1]-u,g=h*f-m*s;if(!g||Math.abs(g)<.5*r*Math.hypot(h,m))continue;const x=((a[0]-l)*f-(a[1]-u)*s)/g;if(Math.abs(x-Math.max(0,Math.min(1,x)))*Math.hypot(h,m)>1.5)continue;const d=((a[0]-l)*m-(a[1]-u)*h)/g;if(Math.abs(d)<=(i-n)/2)return!0}return!1})}function Tl(t,e){const c=[];for(const{lo:i,hi:a}of t)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<e-.001&&c.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of t)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:c,depth:n}}const Zt=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Wl=new Set(["school","university","kindergarten","college"]),Gl=new Set(["civic","government","public","hospital","train_station"]),Ol=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Si=new Set(["greenhouse","glasshouse"]),ki=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ya=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Ql(t){return Ya.has(t?.building)||t?.useGroup==="house"}const Li=new Set(["retail","supermarket","commercial","office","hotel"]),Zo=new Set(["factory","industrial","manufacture"]),Ia=new Set(["warehouse","hangar","shed"]);function Ai(t){if(!Array.isArray(t)||t.length<3)return{area:0,span:0};let e=0;for(let c=0,n=t.length-1;c<t.length;n=c++)e=Math.max(e,Math.hypot(t[c][0]-t[n][0],t[c][1]-t[n][1]));return{area:Math.abs(We(t))/2,span:e}}function oa(t){if(!t)return null;const e=t.extra?[...t.buildings||[],...t.extra]:t.buildings||[];if(!e.length)return null;const c=t.industrialZones||[];let n=0,i=0,a=0,s=0,f=0,r=t.shops?.length||0,o=0,l=0;for(const g of e){if(g?.size)continue;const x=g?.building,{area:d,span:p}=Ai(g?.points),v=Number(g?.height)||0,b=Number(g?.floors||g?.levels||g?.housingFloors)||0,y=c.length>0&&Array.isArray(g?.points)&&g.points.length>0&&c.some(w=>te(w,g.points[0],!0)===0);(v>=16||b>=5)&&o++,g?.industrial===!0||Zo.has(x)||Ia.has(x)||!g?.residential&&(y||!x&&b<=3&&(!v||v<=15)&&(p>=20&&d>=240||(b===1||!b&&v>0&&v<=9.5)&&p>=18&&d>=200))&&g?.industrial!==!1?(i++,a+=d,l+=d,(g?.industrial===!0||Zo.has(x))&&n++):Si.has(x)||ki.has(x)?(s++,l+=d):Ya.has(x)||g?.residential&&b>0&&b<=3?(f++,l+=d):Li.has(x)?(r++,l+=d):(g?.residential||x==="apartments")&&(l+=d)}const h=(t.land||[]).some(g=>g?.kind==="field"||g?.kind==="wood")||t.forestLots?.length>0;return c.length>0&&i>=1||(a>=4e3||n>=3)&&(i>=3&&(i>=(f+r)*.35||a>=l*.4)||i>=2&&r<=3&&o<=2)?"industrial":(s>=1||h||e.length>=2&&e.length<30&&f>=1)&&o<=2&&r<4?"rural":e.length>=3||r>0||o>0?"urban":null}function Ci(t,e,c){const n=t.points;if(!c?.length||!n||n.length<3||n.length>32||t.holes?.length||t.size||t.sign||t.useGroup&&t.useGroup!=="unknown"||t.building||t.residential||t.industrial!=null||t.floors!==1||!(e>=2&&e<=5))return null;const i=n.reduce(([s,f],[r,o])=>[s+r/n.length,f+o/n.length],[0,0]);if(!c.some(s=>te(s,i,!0)===0&&n.every(([f,r])=>te(s,[.8*f+.2*i[0],.8*r+.2*i[1]],!0)===0)))return null;if(n.length===4&&!t.roof&&!t.registryHeight&&!t.explicitHeight&&e<=4){const{span:s,area:f}=Ai(n),r=f/s;if(s>=22&&r>=4&&r<=10&&s>=3.5*r&&n.every(([o,l],u)=>{const[h,m]=n[(u+1)%4],[g,x]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(m-l)*(x-l))<.06*f}))return Zt.greenhouse}return Zt.barn}function Zl(t,e,{kind:c,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:r=!1,crops:o}={}){const l=Zt,u=t.building;if(t.housingFloors||t.levels||t.residential&&(t.official||t.sign))return l.apartment;if(Si.has(u))return l.greenhouse;if(ki.has(u))return l.barn;if(Ol.has(u))return l.religious;if(Wl.has(u))return l.school;if(Gl.has(u))return l.civic;if(t.industrial===!0)return Ia.has(u)?l.warehouse:Zo.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(Ya.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Li.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(t.useGroup))return l.other;if(t.residential)return n>=5||e>=16?l.apartment:l.house;if(!r&&n===1){const h=Ci(t,e,o);if(h)return h}if(t.industrial!==!1){if(Ia.has(u))return l.warehouse;if(Zo.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return t.size?l.other:(r||a==="industrial")&&n<=4&&e<=18&&t.industrial!==!1?(f>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&s>=150&&t.industrial!==!1?l.warehouse:n<=2&&e<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&e<=30?l.shop:l.other:e>=6&&e<=20&&n>=2&&n<=5&&c!==5?l.shop:l.other}const zi=new Set(["primary","secondary","tertiary"]),Pi=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),ql=new Set(["asphalt","paved"]),Xl=new Set(["driveway","parking_aisle","alley"]),Kl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),qo=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3),io=t=>t!=null&&!["no","false","0"].includes(String(t));function Yl(t){return t.frontage===!1?!1:(zi.has(t.roadClass)||t.roadClass==="minor"||t.roadClass==="service")&&!io(t.bridge)&&!io(t.tunnel)&&!t.tracktype&&!io(t.ramp)&&!io(t.motorroad)&&![t.subclass,t.highway].some(e=>e==="motorway"||e==="trunk"||e?.endsWith?.("_link"))&&(!t.surface||Pi.has(t.surface))&&Number.isFinite(t.width)&&t.width>=1.5&&t.width<=40}function Ba(t,e){const c=e>0?t.walkWidthLeft:t.walkWidthRight;return Number.isFinite(c)&&c>=.8&&c<=10?c:null}function ha(t,e){const c=e>0?t.sidewalkLeft:t.sidewalkRight;return c!=null?c==="yes":t.sidewalk==null?Ba(t,e)!=null?!0:t.sidewalkLeft==null&&t.sidewalkRight==null&&Ba(t,-e)==null?null:!1:["both","yes",e>0?"left":"right"].includes(t.sidewalk)}function $l(t){const e=[],c=new Set;for(const n of t.slice(0,650)){if(!n||c.has(n))continue;c.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(qo))continue;let a=0,s=0;for(const[o,l]of i)a+=o,s+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,r=Kl.has(n.building)||f>=3||Number(n.height)>=9;e.push([a/i.length,s/i.length,r])}return e}function Jl(t){const e=[];if(!Array.isArray(t))return e;for(const c of t.slice(0,300))qo(c?.point)&&e.push(c.point);return e}function tc({a:t,dx:e,dy:c,length:n},i,a){let s=0,f=0;for(const[r,o,l]of i){const u=r-t[0],h=o-t[1],m=u*e+h*c;if(m>=-30&&m<=n+30&&Math.abs(e*h-c*u)<=60){if(++s>=3)return!0;l&&f++}}return!!(s>=2&&(f>=1||a.some(([r,o])=>{const l=r-t[0],u=o-t[1],h=l*e+u*c;return h>=-25&&h<=n+25&&Math.abs(e*u-c*l)<=48})))}function ec({line:t,a:e,dx:c,dy:n,length:i},a,s){if(t.roadClass!=="minor"||t.width<5.5||t.lanes===1||t.highway==="living_street"||t.subclass==="living_street"||Xl.has(t.service)||t.surface&&!ql.has(t.surface)||a.length<6)return!1;let f=0,r=0,o=0;for(const[l,u,h]of a){const m=l-e[0],g=u-e[1],x=m*c+g*n,d=Math.abs(c*g-n*m);x>=-25&&x<=i+25&&d<=55&&(f++,h&&o++,x>=-18&&x<=i+18&&d<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(o>=2||s.some(([l,u])=>{const h=l-e[0],m=u-e[1],g=h*c+m*n;return g>=-25&&g<=i+25&&Math.abs(c*m-n*h)<=45})))}function nc(t,e){const{line:c,a:n,dx:i,dy:a,length:s}=t;let f=0,r;for(const o of e){if(o.line===c||!(o.oneway||t.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*i+u*a,m=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,m)),x=Math.min(s,Math.max(h,m));if(x<=g)continue;const d=x-g<Math.min(4,.6*s,.6*o.length);if(d&&(t.explicit||o.explicit||!t.oneway||!o.oneway))continue;const p=((g+x)*.5-h)/(m-h),v=i*u-a*l+p*o.length*(i*o.dy-a*o.dx),b=(c.width+o.line.width)*.5;if(Math.abs(v)<b*.55||Math.abs(v)>b+10)continue;const y=v>0?1:2;if(d){const w=r;if(r={q:o,side:y,span:x-g},!w||w.side!==y||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||w.span+x-g<s-1e-8)continue}f|=y}return f}function oc(t,e,c){if(!t||t.index+1!==e.index)return;const n=t.dx*e.dx+t.dy*e.dy;if(n<-1e-9)return;const i=(t.dx*e.dy-t.dy*e.dx)/(1+n),a=c*i;(n<.5?(Math.abs(c)+e.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(t.length,e.length)||(t.edge.normalB=e.edge.normalA=[-(t.dy+e.dy)/(1+n),(t.dx+e.dx)/(1+n)],t.edge.b=e.edge.a=[e.edge.a[0]+e.dx*a,e.edge.a[1]+e.dy*a])}function ac(t){if(!Array.isArray(t?.roads))return[];const e=[...Array.isArray(t.full?.buildings)?t.full.buildings:Array.isArray(t.buildings)?t.buildings:[],...Array.isArray(t.extra)?t.extra:[]],c=$l(e),n=Jl(t.shops),i=oa(t)==="urban",a=[],s=[];let f=2048;const r=[],o=[];for(const u of t.roads.slice(0,650)){if(!u||!Yl(u)||!Array.isArray(u.points))continue;const h=ha(u,1),m=ha(u,-1),g=h!==null||m!==null;(h||m?r:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of r.concat(o).slice(0,130)){const m=io(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const x=u.points[g-1],d=u.points[g];if(!qo(x)||!qo(d))continue;const p=d[0]-x[0],v=d[1]-x[1],b=Math.hypot(p,v);b>=.05&&a.push({line:u,explicit:h,oneway:m,index:g,a:x,b:d,dx:p/b,dy:v/b,length:b})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:m,b:g,dx:x,dy:d,explicit:p}=u,v=h.lanes>=4&&h.width>=10&&(Pi.has(h.surface)||!h.surface&&i),b=zi.has(h.roadClass)&&h.width>=5&&(v||i&&tc(u,c,n)),y=i&&ec(u,c,n);if(!p&&!b&&!y)continue;const w=nc(u,a),L=h.width>=10||h.lanes>=4?2.4:!p&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(w&(S>0?1:2)||ha(h,S)===!1)continue;const M=Ba(h,S)??L,k=S*(h.width*.5+M*.5+.15),A=([z,R])=>[z-d*k,R+x*k],C={a:A(m),b:A(g),width:M,owner:h,side:S},j=l.get(S);if(j?.line===h&&oc(j,{...u,edge:C},k),l.set(S,{...u,edge:C}),s.push(C),s.length===384)return s}}return s}const vs=t=>Number.isFinite(t)&&Math.abs(t)<=$e+.01,sc=t=>Array.isArray(t)&&t.length===2&&vs(t[0])&&vs(t[1]),$a=(t,e)=>Array.isArray(t)&&t.length>=e&&t.length<=256&&t.every(sc),da=t=>$a(t,3)&&Math.abs(We(t))>2,pa=(t,e)=>Array.isArray(t)?t.slice(0,e):[],Xo=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),Da=(t,e,c)=>[t[0]+(e[0]-t[0])*c,t[1]+(e[1]-t[1])*c];function ic({latitude:t,longitude:e}={}){const c=[[0,-$e],[0,$e],[1,-$e],[1,$e]];if(Number.isFinite(t)&&Number.isFinite(e)){const n=t*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(e+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;c.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>c.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function Eo(t,e,c,n){const i=Xo(e,c);if(i<2)return!1;const a=(c[0]-e[0])/i,s=(c[1]-e[1])/i,f=u=>(u[0]-e[0])*a+(u[1]-e[1])*s,r=u=>(u[0]-e[0])*s-(u[1]-e[1])*a,o=f(t.a),l=f(t.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*Xo(t.a,t.b)&&Math.max(Math.abs(r(t.a)),Math.abs(r(t.b)))<=n}function rc(t,e,c,n){const i=t.full?.roads||t.roads;if(!Array.isArray(i)||i.length>650||t.missing||t.gaps?.length)return;let a=4e5;for(const s of e){if(!["wall","fence"].includes(s.kind))continue;const f=Da(s.a,s.b,.5);for(const r of c){const o=r.points;if(a-=o.length,a<0)return;if(r.holes?.length||!o.some((h,m)=>{const g=o[(m+1)%o.length];return!n(h,g)&&Eo(s,h,g,8)}))continue;const l=te(r,f,!0);if(l<.25||l>64)continue;i.every(h=>!$a(h?.points,2)||(a-=h.points.length,a<0)?!1:te(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function lc(t){const e=[],c=ic(t?.origin||{}),n=new Set;let i=1600;function a(o,l,u,h=!1,m,g=!1,x=!1){const d=Xo(o,l);if(d<.5||d>i||e.length>=160||c(o,l))return;const p=[o,l].map(v=>v.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),i-=d,e.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(m)&&m>=.4&&m<=6?{height:m}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&x?{stone:!0}:{},...h?{residential:!0}:{}}))}t:for(const o of pa(t?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!$a(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(c(u,h)||e.some(m=>Eo(m,u,h,1.6)||Eo({a:u,b:h},m.a,m.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),e.length>=160||i<.5)break t}if(!t?.estates?.length&&!e.length)return e;const s=pa(t.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!da(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(We(o.points))>=240});if(!s.length)return e;if(!t.estates?.length)return rc(t,e,s,c),e;const f=e.filter(o=>["wall","fence"].includes(o.kind));let r=5e5;for(const o of pa(t.estates,20)){if(!da(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(da))continue;const h=u.reduce((g,x)=>g+x.length,l.length),m=g=>(r-=h,r>=0&&te(o,g,!0)===0);if(!s.some(g=>g.points.every(m))){if(r<0)break;continue}for(let g=0;g<l.length;g++){const x=l[g],d=l[(g+1)%l.length],p=Xo(x,d);if(c(x,d))continue;for(const M of f)!M.residential&&Eo(M,x,d,1.5)&&(M.residential=!0);if(p<6||e.length>=160||i<.5)continue;const v=(d[0]-x[0])/p,b=(d[1]-x[1])/p,y=M=>(M[0]-x[0])*v+(M[1]-x[1])*b,w=M=>Math.abs((M[0]-x[0])*b-(M[1]-x[1])*v)<1.5;if(e.some(M=>w(M.a)&&w(M.b)&&Math.min(y(M.a),y(M.b))<p&&Math.max(y(M.a),y(M.b))>0))continue;const L=Math.ceil(p/32),S=Math.min(3,p*.2)/p;for(let M=0;M<L&&(a(Da(x,d,M/L+S),Da(x,d,(M+1)/L-S),"hedge",!0),!(e.length>=160||i<.5));M++);}}return e}const cc=new Set(["primary","secondary","tertiary","trunk","minor","service"]),bs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ys=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3);function fc(t,e,c,n,i,a){const s=a*a;for(const f of t){const r=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(r,o);if(l<.4||Math.abs((r*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((e-f.a[0])*r+(c-f.a[1])*o)/(l*l))),h=f.a[0]+r*u-e,m=f.a[1]+o*u-c;if(h*h+m*m<=s)return!0}return!1}function uc(t,e,c,n,i){for(const a of t){if(a.owner!==e||a.side!==c)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=s*s+f*f;if(r<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/r;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function hc(t,e,c=[],n=[]){const i=e?.elevation;if(typeof i!="function"||!Array.isArray(t?.roads))return[];const a=[];let s=1400;for(const f of t.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!cc.has(f.roadClass)||bs.has(f.highway)||bs.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=r*.5;for(let l=1;l<f.points.length&&a.length<96&&s>=4;l++){const u=f.points[l-1],h=f.points[l];if(!ys(u)||!ys(h))continue;const m=h[0]-u[0],g=h[1]-u[1],x=Math.hypot(m,g);if(x<3.5)continue;const d=m/x,p=g/x,v=Math.max(1,Math.ceil(x/6));for(const b of[1,-1]){const y=-p*b,w=d*b,L=[];for(let S=0;S<v;S++){const M=S/v,k=(S+1)/v,A=(M+k)*.5,C=u[0]+m*A,j=u[1]+g*A;if(Math.max(Math.abs(C),Math.abs(j))>$e-4)continue;const z=uc(c,f,b,C,j),R=i(C+y*o,j+w*o),U=i(C+y*(o+z+4.5),j+w*(o+z+4.5)),_=i(C+y*(o+z+9),j+w*(o+z+9));if(![R,U,_].every(Number.isFinite))continue;const V=_-R,E=U-R;let X=null,H=0,N=0;if(V>=2&&E>=.65?(X="retaining",H=o+(z>0?z+.42:.52),N=Math.min(4.2,Math.max(2,Math.round(V*10)/10))):V<=-2&&E<=-.65&&z===0&&(X="guardrail",H=o+.36,N=.83),!X)continue;const q=C+y*H,lt=j+w*H;if(fc(n,q,lt,d,p,2.4))continue;const nt=L[L.length-1];nt&&nt.kind===X&&Math.abs(nt.offsetDist-H)<.35&&Math.abs(nt.t1-M)<1e-6?(nt.t1=k,nt.height=Math.max(nt.height,N)):L.push({t0:M,t1:k,kind:X,offsetDist:H,height:N})}for(const S of L){if(a.length>=96||s<4)break;const M=(S.t1-S.t0)*x;if(M<4)continue;const k=Math.min(M,s),A=S.t0+k/x,C=[u[0]+m*S.t0+y*S.offsetDist,u[1]+g*S.t0+w*S.offsetDist],j=[u[0]+m*A+y*S.offsetDist,u[1]+g*A+w*S.offsetDist];s-=k,a.push({a:C,b:j,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function ji(t,e,c,n,i=[0,0],a,s=null,f=null){const r=ac(t),o=lc(t),l=[],u=s?hc(t,s,r,o):[];if(!r.length&&!o.length&&!u.length&&!(f&&t.walkFronts?.length))return l;const h=(k,A)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(A/2+.15):0,m=r.reduce((k,A)=>Math.max(k,A.width*.5+.75,h(A.normalA,A.width),h(A.normalB,A.width)),2),g=new Map,x=k=>Math.floor(k/14),d=t.full||t;let p=42e3,v=12e5;function b(k,A,C=!1,j=!1,z=!1,R=!1){const U=k.points;if(!U?.length)return;let _=1/0,V=1/0,E=-1/0,X=-1/0;for(const[q,lt]of U)_=Math.min(_,q),E=Math.max(E,q),V=Math.min(V,lt),X=Math.max(X,lt);const H=A+m,N={row:k,r:A,closed:C,gate:j,building:z,road:R,cost:U.length+(k.holes||[]).reduce((q,lt)=>q+lt.length,0)};for(let q=x(_-H);q<=x(E+H);q++)for(let lt=x(V-H);lt<=x(X+H);lt++){if(--p<0)return;const nt=q*100+lt;g.has(nt)||g.set(nt,[]),g.get(nt).push(N)}}for(const k of d.roads||[])k.bridge||b(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of d.buildings||[])b(k,.32,!0,!1,!0);for(const k of t.extra||[])b(k,.32,!0,!1,!0);for(const k of d.land||[])["water","beach"].includes(k.kind)&&b(k,.3,!0);for(const k of t.gates||[])b({points:[k]},2.5,!1,!0);const y=new Set;for(const k of t.roads||[])!k.bridge&&te(k,i,!1)<(k.width/2)**2&&y.add(k);const w=(k,A,C,j,z,R=!1,U="walk",_=A)=>{const[V,E]=e(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+A>$e||Za(t,k)||!y.has(C)&&Math.abs(V)<c/2+A+1&&Math.abs(E)<n/2+A+1)return!1;const X=U==="guardrail"||U==="retaining";for(const{row:H,r:N,closed:q,gate:lt,building:nt,road:ft,cost:bt}of g.get(x(k[0])*100+x(k[1]))||[]){if(H===C||lt&&U==="walk"||R&&nt)continue;if((v-=bt)<0)return!1;const wt=lt?(H.points[0][0]-k[0])**2+(H.points[0][1]-k[1])**2:te(H,k,q),ht=X&&ft?Math.max(.5,N-.33+_+.08):N+A;if(wt<ht*ht&&!(z.length&&Vl(H,j,z)))return!1}return!0},L=(k,A,C,j,z,R,U,_)=>{if(w(k,A,R,U,_))return C;if(!w(k,A,R,U,_,!0))return 0;const V=k[0]-j*(C*.5+.15),E=k[1]-z*(C*.5+.15),X=(g.get(x(k[0])*100+x(k[1]))||[]).filter(N=>N.building);for(const N of X)if((v-=N.cost)<0||te(N.row,[V,E],!0)<.22*.22)return 0;const H=[C,1.5,1.15,.85].filter((N,q,lt)=>N<=C&&(q===0||lt[q-1]-N>.05));t:for(const N of H){const q=(N+.15)*.5,lt=V+j*q,nt=E+z*q;for(const ft of X){if((v-=ft.cost)<0)return 0;if(te(ft.row,[lt,nt],!0)<(q+.12)**2)continue t}return N}return 0};let S=9e3;function M(k){const{a:A,b:C,owner:j,kind:z="walk",residential:R,side:U,normalA:_,normalB:V}=k,E=k.width??(z==="hedge"?.76:R?.5:.24),X=C[0]-A[0],H=C[1]-A[1],N=Math.hypot(X,H);if(!(N>.05))return;const q=Math.ceil(N/1.25),lt=xt=>[A[0]+X*xt/q,A[1]+H*xt/q],nt=z==="walk"?-H/N*(U||1):0,ft=z==="walk"?X/N*(U||1):0,bt=z==="walk"&&j?Nl(k,a?.get(j),e,N):[],wt=Math.hypot(E/2,N/(2*q)),ht=h(_,E),Pt=h(V,E),vt=ht&&!w(A,ht,j,0,bt,!1,z,E/2),et=Pt&&!w(C,Pt,j,N,bt,!1,z,E/2);let Mt=-1,G=E;for(let xt=0;xt<=q;xt++){if(--S<0||v<0||p<0||l.length>=420)return;const Ft=xt<q&&!(xt===0&&vt)&&!(xt===q-1&&et)?z==="walk"?L(lt(xt+.5),wt,E,nt,ft,j,(xt+.5)*N/q,bt):w(lt(xt+.5),wt,j,(xt+.5)*N/q,bt,!1,z,E/2)?E:0:0;if(Ft>0)Mt<0?(Mt=xt,G=Ft):Ft<G&&(G=Ft);else if(Mt>=0){if((xt-Mt)*N/q>=Math.min(N,z==="retaining"?4.8:z==="guardrail"?3.2:z==="walk"?1.6:.8)){const At={a:lt(Mt),b:lt(xt),kind:z,width:E,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:R,side:U,dropA:Mt>0,dropB:xt<q,...z==="walk"&&G<E-1e-6?{backLimit:G-E*.5}:{},normalA:Mt===0?_:null,normalB:xt===q?V:null},It=Mt*N/q;if(bt.length&&(At.bands=bt.filter(Bt=>Bt.hi+1.2>It&&Bt.lo-1.2<xt*N/q).map(Bt=>({lo:Bt.lo-It,hi:Bt.hi-It}))),z==="walk"&&(At.normalA||At.normalB)){const Bt=Rt=>Rt?(X*Rt[0]+H*Rt[1])/N:0,Gt=U*(Bt(At.normalB)-Bt(At.normalA)),Ot=(xt-Mt)*N/q,Qt=At.backLimit??E/2;Ot+Math.min((-E/2-.15)*Gt,Qt*Gt)>.001?l.push(At):Gt<0&&At.dropA!==At.dropB&&!At.bands?.length&&(At.backLimit=Math.min(Qt,(Ot-.02)/-Gt),l.push(At))}else l.push(At)}Mt=-1,G=E}}}for(const k of r)M(k);for(const{a:k,b:A,width:C}of l)b({points:[k,A]},C/2);for(const k of o)M(k);for(const k of u)M(k);if(f&&t.walkFronts?.length){const k=l.length;for(const A of l)A.kind!=="walk"&&b({points:[A.a,A.b]},A.width/2+.25);for(const A of t.walkFronts)M(A);for(const A of l.splice(k))Math.hypot(A.a[0]-A.b[0],A.a[1]-A.b[1])>=2&&f.push(A)}return l}const ma=t=>Number.isInteger(t?.lanes)&&t.lanes>=2?2.4:2.75;function ws(t,e){const c=[],n=new Map;for(const a of t){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[o,l]=a.points[r-1],[u,h]=a.points[r],m=Math.hypot(u-o,h-l);m<.01||(c.push({line:a,x:o,z:l,u,v:h,start:f,length:m,r:s,dx:(u-o)/m,dz:(h-l)/m,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),f+=m)}}function i(a,s,f,r,o){const l=a.r>=ma(a.line);if(!l&&!(e&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/r,m=Math.min(18,h);let g=u-m,x=u+m;if(e&&a.r>=1.5){const p=e.get(a.line)||[];p.push([g,x]),e.set(a.line,p)}if(!l)return;const d=n.get(a.line)||[];if(h>18){let p=Math.max(-s,-h),v=Math.min(a.length-s,h);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const y=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,w=a.r*r+.55,L=(-w-y)/b,S=(f.length+w-y)/b,M=(-.55-y)*b,k=(f.length+.55-y)*b,A=(f.r+.55)*r;p=Math.max(p,Math.min(L,S),Math.min(M,k)-A),v=Math.min(v,Math.max(L,S),Math.max(M,k)+A)}v>p&&(g=Math.min(g,a.start+s+p),x=Math.max(x,a.start+s+v))}d.push([g,x]),n.set(a.line,d)}c.sort((a,s)=>a.left-s.left);for(let a=0;a<c.length;a++){const s=c[a];for(let f=a+1;f<c.length&&c[f].left<=s.right;f++){const r=c[f];if(s.line===r.line||s.high<r.low||s.low>r.high||s.r<ma(s.line)&&r.r<ma(r.line)&&!e||s.line.bridge===!0!=(r.line.bridge===!0))continue;const o=s.dx*r.dz-s.dz*r.dx,l=Math.abs(o);if(l<.14)continue;const u=r.x-s.x,h=r.z-s.z,m=(u*r.dz-h*r.dx)/o,g=(u*s.dz-h*s.dx)/o,x=r.r+(s.line.roadClass&&r.line.roadClass?1.2:0),d=s.r+(s.line.roadClass&&r.line.roadClass?1.2:0);if(m<-x||m>s.length+x||g<-d||g>r.length+d)continue;const p=Math.abs(s.dx*r.dx+s.dz*r.dz);i(s,m,r,l,p),i(r,g,s,l,p)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const Ea=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),dc=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function pc(t,e){if(!Array.isArray(t)||t.length<2)return t;const c=[];for(const a of t){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||Ea.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-r,u-o);h<.05||c.push({line:a,x:r,y:o,dx:(l-r)/h,dy:(u-o)/h,len:h,r:s})}}if(!c.length)return t;let n=!1;const i=t.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Ea.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let r=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],m=u[0]-h[0],g=u[1]-h[1],x=Math.hypot(m,g);if(x<.05)continue;const d=m/x,p=g/x;let v=!1,b=null,y=1/0;for(const w of c){if(w.line===a)continue;const L=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),S=w.x+w.dx*L,M=w.y+w.dy*L,k=Math.hypot(S-u[0],M-u[1]);if(k<=.05){v=!0;break}if(k>w.r+1.8)continue;const A=d*w.dy-p*w.dx;if(Math.abs(A)<.24)continue;const j=w.x-u[0],z=w.y-u[1],R=(j*w.dy-z*w.dx)/A,U=(j*p-z*d)/A,_=w.r+Math.max(2.4,f*.8);if(R<=0||R>_||U<-.8||U>w.len+.8)continue;const V=Math.max(0,Math.min(w.len,U)),E=R+Math.abs(U-V);E<y&&(y=E,b=[w.x+w.dx*V,w.y+w.dy*V])}!v&&b&&(r??=s.map(w=>[w[0],w[1]]),r[l]=b)}if(!r)return a;n=!0;const o={...a,points:r};return e?.set(a,o),o});return n?i:t}function mc(t,e){if(!Array.isArray(t)||t.length<2)return[];const c=[];for(const f of t){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Ea.has(f.roadClass)||dc.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(e);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[m,g]=o[l],x=Math.hypot(m-u,g-h);x>=1.2&&c.push({line:f,x:u,z:h,u:m,v:g,len:x,r,dx:(m-u)/x,dz:(g-h)/x})}}if(c.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<c.length;f++){const r=c[f];for(let o=f+1;o<c.length;o++){const l=c[o];if(r.line===l.line)continue;const u=r.dx*l.dz-r.dz*l.dx;if(Math.abs(u)<.32)continue;const m=l.x-r.x,g=l.z-r.z,x=(m*l.dz-g*l.dx)/u,d=(m*r.dz-g*r.dx)/u;if(x<-l.r*.6||x>r.len+l.r*.6||d<-r.r*.6||d>l.len+r.r*.6)continue;const p=r.x+r.dx*Math.max(0,Math.min(r.len,x)),v=r.z+r.dz*Math.max(0,Math.min(r.len,x)),b=p*p+v*v;if(a&&b>a.distance)continue;const y=Math.round(p*2)+":"+Math.round(v*2);let w=n.get(y);const L=[];if(x>1.4&&L.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:x}),r.len-x>1.4&&L.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-x}),d>1.4&&L.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:d}),l.len-d>1.4&&L.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-d}),!(L.length<2)){for(const S of L)S.ang=Math.atan2(S.dz,S.dx);L.sort((S,M)=>S.ang-M.ang);for(let S=0;S<L.length;S++){const M=L[S],k=L[(S+1)%L.length];if(M.line===k.line)continue;let A=k.ang-M.ang;if(A<=0&&(A+=Math.PI*2),A<.48||A>2.62)continue;const C=Math.round(M.ang*20)+":"+Math.round(k.ang*20);if(w?.corners.has(C))continue;const j=Math.sin(A),z=Math.cos(A),R=(k.r+M.r*z)/j,U=(M.r+k.r*z)/j,_=Math.min(4.6,Math.max(1.8,Math.min(M.r,k.r)*.9)),V=_/Math.tan(A/2);if(R+V>M.avail+1.2||U+V>k.avail+1.2)continue;if(!w&&(w={centre:y,distance:b,corners:new Map},n.set(y,w),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const tt of n.values())(!a||tt.distance>a.distance)&&(a=tt);const E=[-M.dz,M.dx],X=p+M.dx*R+E[0]*M.r,H=v+M.dz*R+E[1]*M.r,N=X+M.dx*V,q=H+M.dz*V,lt=X+k.dx*V,nt=H+k.dz*V,ft=N+E[0]*_,bt=q+E[1]*_,wt=Math.atan2(q-bt,N-ft);let ht=Math.atan2(nt-bt,lt-ft)-wt;for(;ht>Math.PI;)ht-=Math.PI*2;for(;ht<-Math.PI;)ht+=Math.PI*2;const Pt=4,vt=[];for(let tt=0;tt<=Pt;tt++){const Ft=wt+ht*tt/Pt;vt.push([ft+Math.cos(Ft)*_,bt+Math.sin(Ft)*_])}const et=X+(p-X)*.12,Mt=H+(v-H)*.12,G=M.r<=k.r?M.line:k.line,xt=[];for(let tt=0;tt<Pt;tt++)xt.push([[et,.1192,Mt],[vt[tt][0],.1192,vt[tt][1]],[vt[tt+1][0],.1192,vt[tt+1][1]]]);w.corners.set(C,{line:G,tris:xt})}}}}const s=[];for(const f of[...n.values()].sort((r,o)=>r.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function Ui(t,e,c){if(!t)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of t){if(a>=e+c)break;const f=Math.max(0,(a-e)/c),r=Math.min(1,(s-e)/c);r<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=r:n.push([Math.max(i,f),r,0]),i=r)}return i<1&&n.push([i,1,1]),n}function Fi(t,e){const c=[];for(let n=1;n<t.length-1;n++){const[i,a]=t[n],s=t[n-1],f=t[n+1],r=i-s[0],o=a-s[1],l=f[0]-i,u=f[1]-a,h=Math.hypot(r,o),m=Math.hypot(l,u);if(Math.min(h,m)<.01)continue;const g=1+(r*l+o*u)/(h*m);g<.5||e*Math.abs(r*u-o*l)/(h*m*g)>.45*Math.min(h,m)||(c[n]=[(o/h+u/m)/g,-(r/h+l/m)/g])}return c}const gc=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ri(t,e,c){const n=t.points;if(t.bridge||!gc.has(t.roadClass)||n.length<3||c.left<4)return t;const i=t.width,a=i/2;if(!(i>=3&&i<=40))return t;const s=[n[0]];let f=0;for(let r=1;r<n.length-1;r++){const o=n[r],[l,u]=o,h=l-n[r-1][0],m=u-n[r-1][1],g=n[r+1][0]-l,x=n[r+1][1]-u,d=Math.hypot(h,m),p=Math.hypot(g,x);f+=d;const v=Math.atan2(h*x-m*g,h*g+m*x),b=Math.abs(v);if(b<.045||b>1.96||Math.min(d,p)<.85){s.push(o);continue}const y=Math.tan(b/2),w=Math.min(Math.max(13,i*3.1),.43*Math.min(d,p)/y,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),L=w*y,S=Math.max(3,Math.ceil(b/.063));if(w<a+3.2||S>c.left||e?.some(([z,R])=>z<f+L&&R>f-L)){s.push(o);continue}const M=h/d,k=m/d,A=Math.sign(v),C=l-M*L,j=u-k*L;s.push([C,j]);for(let z=1;z<S;z++){const R=b*z/S,U=w*Math.sin(R),_=A*w*(1-Math.cos(R));s.push([C+M*U-k*_,j+k*U+M*_])}s.push([l+L*g/p,u+L*x/p]),c.left-=S}return s.push(n.at(-1)),s.length===n.length?t:{...t,points:s}}function Ha(t){const e=Hl(t),c=new Map,n=pc(e.roads,c),i=n===e.roads?e:{...e,roads:n},a=new Map,s=ws(i.roads,a),f={left:640},r=i.roads.map((l,u)=>{const h=Ri(l,a.get(l),f);return h!==l&&c.set(e.roads[u],h),h});if(!c.size)return{visual:e,junctions:s};const o={...e,roads:r};return e.full&&(o.full={...e.full,roads:e.full.roads.map(l=>c.get(l)||l)}),{visual:o,junctions:ws(r)}}const kn=1024,_e=kn/2;let xc,vc;function Ms(t=!1){const e=new Uint8Array(kn*kn*4);let c=3417;const n=()=>(c=c*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,h,m,g,x){const d=Math.cos(g),p=Math.sin(g),v=Math.ceil(Math.abs(d*h)+Math.abs(p*m)),b=Math.ceil(Math.abs(p*h)+Math.abs(d*m)),y=1/(h*h),w=1/(m*m);for(let L=Math.max(4,Math.floor(u)-b);L<=Math.min(_e-5,u+b);L++){const S=L-u;for(let M=Math.max(4,Math.floor(l)-v);M<=Math.min(_e-5,l+v);M++){const k=M-l,A=d*k+p*S,C=d*S-p*k;if(A*A*y+C*C*w>1||t&&x&&!a&&Math.abs(C)>m*(1-A*A*y))continue;const j=(s+L*kn+M)*4;x&&L>(a?54:88)?(e[j]=Math.min(225,t?x*(C>0?1.18:.71):Math.max(e[j],x*(C>0?1.04:.84))),e[j+2]=255):x||(e[j+1]=255),e[j+3]=255}}},r=function(l,u,h,m,g,x){const d=Math.cos(h)*m,p=Math.sin(h)*m;if(f(l+d*.5,u+p*.5,m*.56,g,h,0),l+=d,u+=p,x>0){const v=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const y=h+v+b*(.48+n()*.6),w=b===0?.75+n()*.12:.55+n()*.24;r(l-b*b*d*.19,u-b*b*p*.19,y,m*w,g*.7,x-1)}}if(x<=2){const v=76+n()*66+.035*u;for(let b=0;b<(x?9:19);b++){const y=n()*6.283,w=Math.sqrt(n())*(x?16:27),L=3.2+n()*4.8;f(l+Math.cos(y)*w,u+Math.sin(y)*w,L,L*(.34+.28*n()),y+n()*.8,v*(.58+n()*.58))}}},o=function(l,u,h,m,g,x){const d=Math.cos(h)*m,p=Math.sin(h)*m;f(l+d*.5,u+p*.5,m*.55,g,h,0);const v=l+d,b=u+p;if(x>0){const y=x>=3?3:2;for(let w=0;w<y;w++){const L=(w+.35)/y,S=l+d*L,M=u+p*L;for(const k of[-1,1]){const A=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,M,A,m*(.54-.12*L)*(1+.18*n()),g*.66,x-1)}}o(v,b,h+(n()-.5)*.16,m*(.64+.1*n()),g*.72,x-1)}if(x<=2){const y=68+n()*58+.032*b,w=x?14:26;for(let L=0;L<w;L++){const S=h+(n()-.5)*2.35,M=Math.sqrt(n())*(x?14:23),k=5.5+n()*6.5;f(v+Math.cos(S)*M,b+Math.sin(S)*M,k,k*(.14+.09*n()),S,y*(.54+n()*.54))}}};const a=i>=2,s=_e*((i&1)+(i>>1)*kn);if(t){let l=function(h,m,g,x,d){const p=Math.cos(g)*x,v=Math.sin(g)*x;if(f(h+p*.5,m+v*.5,x*.53,.9+d*1.1,g,0),d)for(let b=-1;b<=1;b++){const y=b===0?1:.54+.36*n(),w=b*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);l(h+p*y,m+v*y,g+w,x*(b===0?.78:.63+.15*n()),d-1)}else{const b=85+n()*100,y=a?28:11;for(let w=0;w<y;w++){const L=w/y,S=g+(w%2?1:-1)*((a?.88-.55*L:.45)+.86*n()),M=a?9+14*n():10+11*n(),k=h+p*L+Math.cos(S)*M*.84,A=m+v*L+Math.sin(S)*M*.84;f(k,A,M,M*(a?.095:.38+.19*n()),S,b*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;l(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])l(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{r(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])r(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!t){const l=new Float32Array(_e*_e);for(const u of[51,22,9,4]){const h=Math.ceil(_e/u)+1,m=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let x=0;x<_e;x++){const d=x/u,p=d%1;for(let v=0;v<_e;v++){const b=v/u,y=b%1,w=Math.floor(b)+Math.floor(d)*h;l[x*_e+v]+=g*((1-p)*((1-y)*m[w]+y*m[w+1])+p*((1-y)*m[w+h]+y*m[w+h+1]))}}}for(let u=0;u<_e;u++)for(let h=0;h<_e;h++){const m=(s+u*kn+h)*4;if(!e[m+2])continue;const g=l[u*_e+h];e[m]=Math.max(14,Math.min(225,e[m]*.66+g*1.75)),g<-51&&(e[m+2]=0)}}}return e}function Ii(t=!1){const e=t?vc??=Ms(!0):xc??=Ms(),c=new Dn(e,kn,kn);return c.generateMipmaps=!0,c.minFilter=En,c.magFilter=Je,c.needsUpdate=!0,c}const bc=new ee(7231815),yc=new ee(7886916),wc=[4877107,5798203,4152878,5337399].map(t=>new ee(t)),Mc=[3694395,4549955,3167542].map(t=>new ee(t)),ga=2*Math.PI,_a=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Sc(t,e,c,n,i,a,s,f=0,r=null){const{pos:o,rgb:l,norm:u,uv:h,index:m}=t;let g=1021+((i+187009)%174659+174659)%174659;const x=()=>(g=g*16807%2147483647)/2147483647;x(),x(),x();const d=r===!0||x()<(s?.46:.24)&&r!==!1,p=d?Mc:wc,v=p[Math.floor(x()*p.length)],b=d?yc:bc,y=n*(d?3.35+.75*x():2.78+.82*x()),w=a+ga*x();t.shadows.push({x:e,z:c,r:n,h:y,evergreen:d});function L(A,C,j,z,R,U,_,V,E,X,H){return o.push(e+A,f+C,c+j),u.push(z,R,U),l.push(_.r*V,_.g*V,_.b*V),h.push(E,X,H),o.length/3-1}function S(A){m.push(A,A+1,A+2,A+2,A+3,A)}const M=o.length/3,k=d?y*.82:y*.68;for(let A=0;A<6;A++){const C=w+A*ga/6,j=Math.cos(C),z=Math.sin(C);L(.072*n*j,0,.072*n*z,j,0,z,b,.52,A,0,-1),L((d?.018:.022)*n*j,k,(d?.018:.022)*n*z,j,0,z,b,.82,A,k,-1);const R=M+A*2,U=M+(A+1)%6*2;m.push(R,R+1,U,R+1,U+1,U)}for(let A=0;A<10;A++){const C=w+2.39996*A,j=Math.cos(C),z=Math.sin(C),R=A/9,U=d?y*(.18+.54*R):y*(.245+.21*R),_=d?.76*(1-.74*R)+.05:.72*(1-R)+.13*x(),V=n*Math.sqrt(Math.max(.04,1-_*_))*(d?.62*(1-.42*R):.92),E=d?Math.min(y*1.02,U+y*(.28-.08*R)+.06*y*(x()-.5)):y*(.7+.31*R+.19*(x()-.5)),X=n*_;if(A<5){const q=o.length/3;for(let lt=0;lt<3;lt++){const nt=C+ga*lt/3,ft=Math.cos(nt),bt=Math.sin(nt);L(n*.042*ft,U,n*.042*bt,ft,0,bt,b,.66,lt,U,-1)}L(j*X*.72,U+(E-U)*.72,z*X*.72,j,0,z,b,.72,1,E,-1),m.push(q,q+1,q+3,q+1,q+2,q+3,q+2,q,q+3)}const H=(d?2:0)+Math.floor(x()*2),N=(s?.78:.86)*(.72+.28*x());S(o.length/3);for(const[q,lt]of[[-1,0],[1,0],[1,1],[-1,1]]){const nt=d&&lt>0?.52:1,ft=j*X*lt-z*V*q*nt,bt=z*X*lt+j*V*q*nt,wt=(H%2+.5+.496*q)*.5,ht=(Math.floor(H/2)+.004+.992*lt)*.5,Pt=Math.min(.92,N*(.34+.48*lt+.12*R));L(ft,U+(E-U)*lt,bt,j*.82-z*q,-.12+.78*lt,z*.82+j*q,v,Pt,wt,ht,d?1:0)}}}const xa=new Map;function kc(t,e){let c=xa.get(e);c||(c={texture:Ii(e),users:0},xa.set(e,c)),c.users++;function n(){t.removeEventListener("dispose",n),--c.users===0&&(xa.delete(e),c.texture.dispose())}return t.addEventListener("dispose",n),c.texture}function Na(t,e,c,n,i=null){if(!c.pos.length)return;const a=new Ee;for(const[o,l]of Object.entries({position:c.pos,normal:c.norm,color:c.rgb,spray:c.uv}))a.setAttribute(o,new he(l,3));a.setIndex(c.index);const s=new In({side:yn,vertexColors:!0}),f=kc(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=t.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const r=new Ie(a,s);r.name=e,r.receiveShadow=!0,r.userData.siteBackdrop=r.userData.__noGtao=!0,(t.userData.treeShadows??=[]).push(...c.shadows),t.add(r)}function Lc(t,e=!1){const c=_a();let n=t?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new ee(t?7362117:6773584),s=(t?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(d=>new ee(d)),f=Math.PI*2,r=t?3.08:2.68;function o([d,p,v],b,y,w,L,S,M,k,A){const C=1/Math.max(1,Math.hypot(d,v));return c.pos.push(d*C,Math.min(r,p),v*C),c.norm.push(b,y,w),c.rgb.push(L.r*S,L.g*S,L.b*S),c.uv.push(M,k,A),c.pos.length/3-1}function l([d,p,v],b,y,w){return[d+Math.cos(b)*y,p+w,v+Math.sin(b)*y]}function u(d,p,v,b,y=4){const w=Math.atan2(p[2]-d[2],p[0]-d[0]),L=Math.atan2(Math.hypot(p[2]-d[2],p[0]-d[0]),p[1]-d[1]),S=c.pos.length/3;for(let M=0;M<y;M++){const k=f*M/y,A=Math.cos(k),C=Math.sin(k),j=A*Math.cos(L)*Math.cos(w)-C*Math.sin(w),z=A*Math.cos(L)*Math.sin(w)+C*Math.cos(w),R=-A*Math.sin(L);for(const V of[d,p]){const E=V===d?v:b;o([V[0]+E*j,V[1]+E*R,V[2]+E*z],j,R,z,a,.68+V[1]*.12,M,V[1],-1)}const U=S+2*M,_=S+2*((M+1)%y);c.index.push(U,U+1,_,U+1,_+1,_)}}function h(d,p,v,b,y){const w=(t?2:0)+(i()<.5?0:1),L=s[Math.floor(i()*3)],S=r-d[1],M=l(d,p,v,Math.min(b,S*(.72+.27*i()))),k=(i()-.5)*Math.min(y*.48,Math.max(0,r-M[1])),A=c.pos.length/3;for(const[C,j]of[[-1,0],[1,0],[1,1],[-1,1]]){const z=l(j?M:d,p+Math.PI/2,y*C,k*C),R=Math.cos(p)-Math.sin(p)*C*.74,U=Math.sin(p)+Math.cos(p)*C*.74,_=(.57+.69*z[1]/r)*(.67+.52*j);o(z,R,.23+.73*j,U,L,_,(w%2+.5+.494*C)*.5,(Math.floor(w/2)+.006+.988*j)*.5,t?1:0)}c.index.push(A,A+1,A+2,A,A+2,A+3)}const m=d=>[.038*Math.sin(d*6),d*r,.047*Math.sin(d*4)],g=t?e?18:29:e?12:16;let x=m(0);for(let d=0;d<g;d++){const p=d/(g-1),v=t?.22+.67*p:.235+.37*p,b=m(v),y=d*2.39996+.45*i(),w=j=>.065*Math.pow(1-j,.84)+.005;if(d===0){const j=m(.046),z=m(.12);u(x,j,.119,.078,9),u(j,z,.078,w(.12),9),u(z,b,w(.12),w(v),9)}else u(x,b,w(x[1]/r),w(v),5);x=b;const L=t?.13+.68*(1-p):.76*(1-.68*p)+.1*i(),S=t?.04+.15*i():.34+.27*i()-.17*p,M=l(b,y,.49*L,S*.37),k=l(M,y+.6*(i()-.5),.4*L,S*.63),A=(t?.021:.037)*(1-.56*p);if(!e&&d<6){const j=l(b,y+.15*Math.sin(d*3.7),L*.23,S*.31);u(b,j,A*1.14,A*.84),u(j,M,A*.84,A*.68)}else u(b,M,A,A*.68);u(M,k,A*.72,A*.28,3);const C=e||t?2:3;for(let j=0;j<C;j++){const z=y+(j%2?-1:1)*(.52+.6*i())*(j===2?.1:1),R=j===C-1?k:M,U=l(R,z,L*(t?.06:j===2?.14:.33),S*(j===2?.15:.55));u(R,U,A*.42,.004,3);const _=.19+.24*i();if(t){const V=i(),E=.1+.21*V+.19*p;h(U,z,_*(1.12-.27*p),E,(.35-.15*p)*(.82+.32*V)),e||h(U,z+(j?-1:1)*(1.06+.4*V),_*.67,.39-.16*V+.08*p,.15+.1*V)}else h(U,z,_,.43+.32*i(),.38),h(U,z+1.2,_*.52,.57,.31)}}for(let d=0;d<5;d++)h(x,d*f/5,.18,r-x[1],t?.15:.32);return c}const Ac={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Cc=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([t,e])=>e.map(c=>[c,t]))),zc=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Pc=new Set(["motorway","trunk","primary","secondary","tertiary"]),jc=new Set(["driveway","parking_aisle","alley"]);function Ja(t={}){const e=t.roadClass,c=e==="track",n=zc.has(e),i=c&&!t.surface&&/^grade[2-5]$/.test(t.tracktype),[a,s]=Ac[Cc.get(t.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(t.tracktype),r=Number.isInteger(t.lanes)&&t.lanes>0&&t.lanes<=12?t.lanes:0,o=Pc.has(e),l=t.oneway===!1,u=t.oneway===!0||!l&&(t.paintFlow==="one-way"||e==="motorway"||t.ramp===!0),h=Number(t.width)||0,m=e==="living_street"||t.highway==="living_street"||t.subclass==="living_street"||jc.has(t.service),g=a===1&&!(r>=2||(o||t.estimated===!1)&&h>=5.5)||a===2&&r<2,x=!!t.tracktype&&!o&&r<2,d=e==="service"&&r<2;let p=0;!f&&!n&&!c&&!m&&!g&&!x&&!d&&r!==1&&(r>=2?p=!o&&!u&&h>0&&h<4.5?0:r:(t.lanes==null||t.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(t.estimated===!1?p=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):p=2));const v=p?u?2:1:0;return{surface:a,base:s,natural:f,track:c,walk:n,lanes:p,flow:v,centerline:p>=2&&v===1,edgeLine:p>=2&&(h>=5||o)}}function Uc(t){const{surface:e,base:c,natural:n,track:i,walk:a,lanes:s,flow:f}=Ja(t),r=new ee(c);e===0&&!t.surface&&(i||a)&&r.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,l=o<.45?r.clone().multiplyScalar(.69):new ee(8948104);return{paving:r,curb:l,margin:o,info:[e,s,f,a?2:i?1:0]}}function Fc(){const t=[];return{startRoad(e,c){const n=Uc(e);return t.push({first:c,info:n.info}),n},bindRoads(e){const c=e.attributes.position.count,n=new Uint8Array(c*4);for(let i=0;i<t.length;i++){const{first:a,info:s}=t[i],f=t[i+1]?.first??c;for(let r=a;r<f;r++)n.set(s,r*4)}e.setAttribute("roadInfo",new ri(n,4)),t.length=0}}}const Rc=`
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
`,Ic=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Bc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Dc(t){if(typeof t!="string"||t.length>100)return;const e=t.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(e))return;const c=Ic.filter(o=>o[1].test(e));if(c.length!==1)return;const[n,,i,a,s,f,r]=c[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:r,rise:1,...Bc.get(e)}}function Ko(t){return Math.abs(t-6)<1e-9?6:Math.abs(t-16)<1e-9?16:t}function Ec(t,e,c){const n=new Map;for(let i=0,a=t.length-1;i<t.length;a=i++){const[s,f]=t[a],r=t[i][0]-s,o=t[i][1]-f,l=Math.hypot(r,o),u=Ko(l);if(u<6||u>=16||Math.abs(r*e+o*c)>=l*.4)continue;const h=Math.sign(r*c-o*e),m=h*((s+r*.5)*e+(f+o*.5)*c)+l*.35;(!n.has(h)||n.get(h).score<m)&&n.set(h,{score:m,i})}return new Set([...n.values()].map(i=>i.i))}const Bi="vec3(1.064,0.993,0.921)",Hc=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],_c=[8424592,9606806,7572872,8750981,9605258],Te=t=>t-Math.floor(t),Ss=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ks=[10066585,11579308,6776937,8882311,7829625],Nc=[7631989,6579558,8947847,7895417],Vc=[9656905,8281418,10252884],Tc=[14275267,13353131,13816524],Wc=[4936024,8277308,4152954,7107191],Gc=[12696496,11183257,7764865,9335139,11906721],Oc=[7830913,8685704,7173241],Qc=[13813942,13221545,10841435],Zc=[6187891,7886410],qc=[9195843,8214346,12170151],Xc=[4935767,7030846],Kc=[13025975,11647681,10331821],Yc=[6055276,4287317,8014911];function $c(t,e,c,n,i=!1,a=!1){if(i)return{shell:c,roof:n};const s=r=>r[Math.min(r.length-1,Math.floor(Te(e*17.31)*r.length))],f=r=>r[Math.min(r.length-1,Math.floor(Te(e*11.73)*r.length))];if(t===Zt.factory||t===Zt.warehouse){const r=t===Zt.warehouse?Math.floor(Te(e*13.7)*4):Math.floor(Te(e*17.31)*ks.length);return{shell:ks[r],roof:f(Nc)}}if(t===Zt.house){const r=a&&Te(e*3.7)<.52;return{shell:s(r?Vc:Tc),roof:f(Wc)}}return t===Zt.shop?{shell:s(Gc),roof:f(Oc)}:t===Zt.school?{shell:s(Qc),roof:f(Zc)}:t===Zt.religious?{shell:s(qc),roof:f(Xc)}:t===Zt.greenhouse?{shell:13293272,roof:12372686}:t===Zt.barn?{shell:s(Kc),roof:f(Yc)}:t===Zt.civic?{shell:s([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:c,roof:n}}const Va=1e-9,Di=t=>t>=17-Va;function Jc(t,e,c,n,i,a){if(c<3||e?.industrial===!1||c>=10&&!e?.industrial||!Di(n)||e?.residential||e?.levels||e?.housingFloors||e?.sign||e?.size||e?.holes?.length||e?.floors&&e.floors!==1)return 0;let s=1/0,f=-1/0,r=1/0,o=-1/0;for(const[h,m]of t){const g=h*i+m*a,x=m*i-h*a;s=Math.min(s,g),f=Math.max(f,g),r=Math.min(r,x),o=Math.max(o,x)}const l=f-s,u=o-r;return u>=8-Va&&n>=l*.85-Va&&Math.abs(We(t))>=1.8*l*u?n:0}function tf(t,e,c){let n=1/0,i=1/0,a=0,s=1,f=0;for(let d=0,p=t.length-1;d<t.length;p=d++){const[v,b]=t[d],y=v-t[p][0],w=b-t[p][1];n=Math.min(n,v),i=Math.min(i,b);const L=Math.hypot(y,w);if(!L||L<a)continue;const S=y<0||y===0&&w<0?-1:1,M=y*S/L,k=w*S/L;(L>a||M>s||M===s&&k>f)&&(a=L,s=M||0,f=k||0)}const r=Te(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+e*1.7)*4573.49),o=Te(r*23.37),l=Jc(t,c,e,a,s,f),u=c?.residential?5:l?4:c?.floors?1:e<10&&Di(a)?4:e>24?o<.52?3:o<.84?5:2:e>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(Te(r*13.51)*5),m=u===4||c?.industrial===!0?[6585223,9017241,8161685][h%3]:_c[Math.floor(Te(r*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*Te(r*41)),x=c?.levels||c?.floors||c?.housingFloors||Math.min(100,Math.max(1,Math.round(e/[3.35,3.6,3.95,6.5,3.1][u-1])));if(c?.sign&&c.residential&&e>=18){let d=0;for(const w of c.sign)d=Math.imul(d,31)+w.charCodeAt(0)>>>0;const p=Dc(c.sign);if(p)return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,ux:s,uy:f,design:p,shell:p.shell,accent:p.accent,roof:p.roof};const[v,b,y]=Ss[d%Ss.length];return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,roof:y,shell:v,accent:b,ux:s,uy:f}}return c?.levels?{kind:u,seed:r,pitch:3.8,levels:x,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:r,pitch:g,levels:x,roof:m,shell:Hc[u-1][h],ux:s,uy:f,hall:l}}const ef=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  bool dressed=siteAerial>.5;
  // [2026-12-21 주변환경 1차] A3 +80 은 확인된 주택 태그. useId·정면·1층 판정에서는 뺀다.
  float useRaw=siteUse;
  bool brickOk=useRaw>79.5;
  float useBody=useRaw-(brickOk?80.:0.);
  // [2026-12-21 주변환경 3차] Apple·모바일 GPU에서 mod(44.,20.)이 4.000001로 계산되어 도로 정면 공장(44=4+40)에서
  // useId==4. 가 거짓이 되는 부동소수점 오차를 반올림으로 방지한다.
  float useId=floor(mod(floor(useBody+.5),20.)+.5);
  bool frontage=useBody>39.5;
  bool lowFace=mod(useBody,40.)>19.5;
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
    // [2026-12-21 주변환경 1차] A3 용도 미상(brickOk 없음)은 벽돌로 칠하지 않는다.
    bool brickHouse=house&&brickOk&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // [2026-12-21 주변환경 3차] 민 회색 상자였던 주변 공장·창고 외벽을 실물 크기(m) 샌드위치판넬·골판 벽으로 표현.
      // 한국 산단·농공단지 공장 외벽 실물 비율: 가로 중도리(C형강) 직결·배수에 유리한 종시공(세로 골판·세로 판넬) 약 65%,
      // 사무겸용·메탈사이딩 외관의 횡시공(1,000mm 가로 판넬 적층 + 판넬 내부 가는 가로 골) 약 35%.
      // 건물 단위 seed(siteUV.w)로 결정하여 한 건물·한 벽 안에서 결 방향이 섞이지 않게 하고, shell 고유 색상은 유지한다.
      diffuseColor.rgb*=mix(.94,1.04,style);
      bool vertPanel=fract(siteUV.w*29.41+.13)<.65;
      float panelVar=fract(siteUV.w*43.17);
      float panelShade=1.;
      if(vertPanel){
        // [2026-12-21 주변환경 3차] 유효폭 1,000mm 판넬 법칙에 맞춰 1m의 정수 등분인 0.20m(5골/m)·0.25m(4골/m, V-250) 세로 골을
        // (k+0.5) 중앙에 배치해 1.0m 세로 이음새가 항상 골 사이 평탄부에 놓이게 한다.
        // sRGB 감마·항공 혼합 후에도 눈높이 명암 대비가 약 10~12%(목표 8~14%)로 또렷하게 읽히게 하고, 골 주기 <3픽셀이면 평균(1.0)으로 소멸.
        float ribPitch=panelVar<.5?.20:.25;
        float ribCoord=siteAlong/ribPitch;
        float ribPx=fwidth(ribCoord);
        float ribFade1=1.-smoothstep(.17,.33,ribPx);
        float ribFade2=1.-smoothstep(.085,.165,ribPx);
        float ribAng=6.2831853*(fract(ribCoord)-.5);
        float ribWave=.096*(ribFade1*sin(ribAng)+.5*ribFade2*sin(2.*ribAng));
        float seamPx=fwidth(siteAlong);
        float seamDist=.5-abs(fract(siteAlong)-.5);
        float seamHalf=max(.014,seamPx*.65);
        float seamFade=1.-smoothstep(.17,.33,seamPx);
        float vSeam=(1.-smoothstep(seamHalf*.3,seamHalf*1.35,seamDist))*min(1.,.024/seamHalf)*seamFade;
        float panelTone=(hashSite(vec2(floor(siteAlong),face))-.5)*.036*seamFade;
        panelShade=1.+ribWave+panelTone-.24*vSeam;
      }else{
        // [2026-12-21 주변환경 3차] 횡시공: 월드 높이(sitePos.y) 기준 1.0m 가로 판넬 이음선(건물 4면 모서리 정합) +
        // 판넬 안 가는 가로 골(1/6m≈0.167m 또는 0.20m) + 5.0m 스팬 세로 조인트. 각 주기가 3픽셀 미만이면 평균 밝기로 소멸.
        float hPanel=sitePos.y-.22;
        float hRibPitch=panelVar<.5?(1./6.):.20;
        float hRibCoord=hPanel/hRibPitch;
        float hRibPx=fwidth(hRibCoord);
        float hRibFade=1.-smoothstep(.17,.33,hRibPx);
        float hRibWave=-.074*hRibFade*sin(6.2831853*(fract(hRibCoord)-.5));
        float hSeamPx=fwidth(hPanel);
        float hFrac=fract(hPanel);
        float hSeamDist=.5-abs(hFrac-.5);
        float hSeamHalf=max(.015,hSeamPx*.65);
        float hSeamFade=1.-smoothstep(.17,.33,hSeamPx);
        float hSeam=(1.-smoothstep(hSeamHalf*.3,hSeamHalf*1.35,hSeamDist))*min(1.,.025/hSeamHalf)*hSeamFade;
        float hLip=smoothstep(.92,.97,hFrac)*(1.-smoothstep(.97,1.,hFrac))*hSeamFade;
        float colCoord=siteAlong/5.;
        float colPx=fwidth(colCoord);
        float colDist=(.5-abs(fract(colCoord)-.5))*5.;
        float colHalf=max(.016,fwidth(siteAlong)*.65);
        float colSeam=(1.-smoothstep(colHalf*.3,colHalf*1.35,colDist))*min(1.,.024/colHalf)*(1.-smoothstep(.17,.33,colPx));
        float panelTone=(hashSite(vec2(floor(colCoord),floor(hPanel)+face))-.5)*.032*hSeamFade;
        panelShade=1.+hRibWave+panelTone+.045*hLip-.245*hSeam-.15*colSeam;
      }
      // [2026-12-21 주변환경 3차] 상부 마감 후레싱 띠(진한 동계열, 창 상단 위~파라펫 빈틈 없이 연결)와
      // 하부 콘크리트 줄기초 띠(약 0.22m 실제 높이, 하단 접지 감쇠에서도 읽히는 밝은 중립 콘크리트 회색 + 베이스 후레싱 턱 그림자) 보강.
      float capStart=1.-clamp(.26*perMetreY,.036,.11);
      float capBand=smoothstep(capStart-aa.y,capStart+aa.y,uv.y);
      float capDrip=smoothstep(capStart-.034,capStart,uv.y)*(1.-capBand);
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.44,capBand*.92);
      float plinthTop=clamp(.22*perMetreY,.022,.095);
      float fPlinth=base*(1.-smoothstep(plinthTop-aa.y,plinthTop+aa.y,uv.y));
      float plinthLip=base*lineSite(uv.y-plinthTop,.007,aa.y)*detail;
      float lowLift=1./(.72+.28*smoothstep(0.,4.5,sitePos.y));
      vec3 concCol=mix(vec3(.49,.485,.46),vec3(.57,.565,.54),style)*(.94+.12*mottling)*lowLift;
      diffuseColor.rgb=mix(diffuseColor.rgb,concCol,fPlinth*.93);
      float panelZone=(1.-fPlinth)*(1.-capBand);
      float baseContact=base*(1.-fPlinth)*(1.-smoothstep(plinthTop,plinthTop+.055,uv.y));
      shade*=mix(1.,panelShade,panelZone)*(1.-.22*capDrip-.22*plinthLip*(1.-fPlinth)-.14*baseContact);
      plinth=0.;
      ledge=0.;
    }else if(house){
      if(brickHouse){
        vec3 brickCol=mix(vec3(.33,.145,.105),vec3(.26,.165,.115),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,brickCol,dressed?.76:.52);
        // [2026-12-21 주변환경 1차] A3 줄눈은 층수(siteUV.y*13)가 아니라 한 단 0.067m.
        float course=sitePos.y/0.067;
        float rowIdx=floor(course);
        float hMortar=lineSite(abs(fract(course)-.5),.045,min(.45,fwidth(course)));
        float vMortar=lineSite(abs(fract(siteUV.x*8.+.5*mod(rowIdx,2.))-.5),.038,min(.45,8.*aa.x));
        float mortar=max(hMortar,vMortar*.85)*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.45),mortar*.42);
        shade*=1.-.09*hMortar*detail-.22*smoothstep(.82,.99,uv.y);
      }else{
        // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 74%를 저채도 중립으로. 지붕색이 정점에 있으면 그 색상만 낮게 남긴다.
        float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
        vec3 stuccoCol=mix(vec3(yWall),diffuseColor.rgb,.26)*.82;
        diffuseColor.rgb=mix(diffuseColor.rgb,stuccoCol,dressed?.74:.48);
        shade*=1.-.22*smoothstep(.82,.99,uv.y);
      }
    }else if(retail){
      // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 68%를 저채도 중립으로.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 kept=mix(vec3(yWall),diffuseColor.rgb,.24);
      vec3 retailWall=mix(kept*.92,vec3(yWall*.58),step(.58,style));
      diffuseColor.rgb=mix(diffuseColor.rgb,retailWall,dressed?.68:.42);
      float spandrel=lineSite(uv.y-.92,.022,aa.y)*detail;
      shade*=1.-.16*spandrel;
    }else if(school){
      // [2026-12-21 주변환경 1차] A1-① 크림 덮어쓰기 64%를 저채도 중립으로. 벽돌 기둥은 그대로.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 cream=mix(vec3(yWall),diffuseColor.rgb,.22)*.86;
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
      // [2026-12-21 주변환경 1차] A1-① 고채도 파랑 vec3(.20,.31,.42) 제거. 저채도 중립.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 upperPanel=mix(vec3(yWall),diffuseColor.rgb,.18)*.90;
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
      // [2026-12-21 주변환경 1차] A1-① 용도 미상 크림(0.53,0.52,0.49) 대신 정점색의 낮은 채도.
      float yWall=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
      vec3 neutralWall=mix(vec3(yWall),diffuseColor.rgb,.22);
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
      // [2026-12-21 주변환경 1차] A1-① 파란 타폴린 vec3(.10,.22,.38)을 중립 회색으로.
      vec3 tarpCol=fract(siteUV.w*7.1)<.55?vec3(.30,.30,.29):vec3(.36,.36,.35);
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
`,nf=`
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
`;function of(){const t={value:0},e={value:0},c={value:0},n={value:0},i=f=>{const r=new ea({vertexColors:!0,side:yn,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",r.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:t,siteWet:e,siteSnow:c});const l=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse,siteAlong;
`);o.vertexShader=l+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;siteAlong=dot(position.xz,length(normal.xz)>.001?normalize(vec2(normal.z,-normal.x)):vec2(1.,0.));"}`),o.fragmentShader=l+`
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
        `+(f?Rc:ef)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${Bi};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${nf}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),s=i(!1);return{road:a,wall:s,...Fc(),setAerial(f){n.value=+(f===!0)},apply(f){t.value=+!!f.night,e.value=+(f.weather==="rain"),c.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function af(t,e,c,n,i,a){if(!t||!(a>0)||!n&&!i)return 1;const s=t(e,c),f=a*.66;if(!Number.isFinite(s))return 1;let r=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=t(e+n*f*l,c+i*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-s);if(h<=0)return r+(l-r)*o/(o-h);r=l,o=h}return r}function Ei(t,e=[],c){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new uo(a),r=new qa({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new Ie(new Kn(i,i),r);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(m,g,x,d){u=[m,g,x,d];const[p,v,b]=x?.dir||[.42,.76,-.35],y=-p/Math.max(v,.26),w=-b/Math.max(v,.26),L=[y.toFixed(2),w.toFixed(2),g,m,d].join("/");if(L!==l){l=L,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:m==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:M,owner:k}of t){if(k?.mesh?.visible===!1)continue;const A=y*M,C=w*M;for(let j=0,z=S.length-1;j<S.length;z=j++){const[R,U]=S[z],[_,V]=S[j];(_-R)*C-(V-U)*A<=0||(s.moveTo(R,U),s.lineTo(_,V),s.lineTo(_+A,V+C),s.lineTo(R+A,U+C),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:M,r:k,h:A,evergreen:C,phase:j=0}of e){if(Math.abs(S)>i/2+30||Math.abs(M)>i/2+30)continue;const z=A*af(c,S,M,y,w,A),R=y*z*.66,U=w*z*.66;s.fillStyle="white";for(const[E,X]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=X,s.beginPath(),s.arc(S,M,E*k,0,Math.PI*2),s.fill();const _=g?.025:m==="clear"?.14:.063,V=C?1:d==="winter"?.06:d==="spring"?.78:1;if(s.ellipse){s.globalAlpha=_*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,M),s.lineTo(S+R,M+U),s.stroke(),s.lineWidth=.13,s.globalAlpha=_;for(let E=0;E<18;E++){const X=E*2.39996+S*.81+M*.57,H=E/18,N=C?.26+.7*H:.43+.51*H,q=k*(Math.sin(j)>0?.78:1)*(C?.94-.68*H:.82-.4*H)*(.86+.14*Math.sin(E*17+S)),lt=S+N*y*z+q*Math.cos(X),nt=M+N*w*z+q*Math.sin(X);if(s.globalAlpha=_*.68,s.beginPath(),s.moveTo(S+N*y*z*.68,M+N*w*z*.68),s.lineTo(lt,nt),s.stroke(),V>.1){s.globalAlpha=_*V;const ft=k*(.28+.1*Math.sin(X));s.beginPath(),s.ellipse(lt,nt,ft,.64*ft,X,0,Math.PI*2),s.fill()}}}s.globalAlpha=_*V;for(let E=0;E<5;E++){const X=E*2.4+S,H=E?.39*k:0;s.beginPath(),s.arc(S+R*(.64+.17*E)+H*Math.cos(X),M+U*(.64+.17*E)+H*Math.sin(X),k*(E?.47:.62)*(C?1.2-.15*E:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:M}of t)if(M?.mesh?.visible!==!1){s.beginPath();for(const[k,A]of S)s.lineTo(k,A);s.closePath();for(const[k,A]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=A,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),r.dispose(),f.dispose()}}}function sf({grid:t,step:e,extent:c,span:n,data:i,offset:a,bearing:s,w:f,d:r,protectedAt:o}){if(!i?.buildings?.length||oa(i)!=="industrial")return;const l=s*Math.PI/180,u=Math.cos(l),h=Math.sin(l),m=new Map,g=new Map;function x(p){if(!p.points?.length)return!0;if(g.has(p))return g.get(p);let v=!1;const b=p.points.map(y=>bn(y,s,a));for(let y=1;y<b.length;y++){const[w,L]=b[y-1],[S,M]=b[y],k=Math.hypot(w-S,L-M),A=Math.ceil(k/e);let C;for(let j=0;j<=A&&k>0;j++){const z=(w+(S-w)*j/A)/e+c,R=(L+(M-L)*j/A)/e+c,U=Math.floor(z),_=Math.floor(R),V=z-U,E=R-_,X=U*n+_;if(U<0||_<0||U>=n-1||_>=n-1)continue;const H=(1-Math.max(V,E))*t[X]+Math.min(V,E)*t[X+n+1]+(V>E?(V-E)*t[X+n]:(E-V)*t[X+1]);C!=null&&Math.abs(H-C)>.22*k/A&&(v=!0),C=H}}return g.set(p,!v),!v}for(const p of[...i.buildings,...i.extra||[]]){if(!p.official||p.size||p.holes?.length||p.residential||p.floors!==1||p.industrial===!1||p.landmark||p.sign||p.roofEvidence||!p.points?.length||p.building&&!["factory","warehouse","industrial","hangar"].includes(p.building)||!p.building&&p.useGroup&&p.useGroup!=="unknown"||Math.abs(We(p.points))<8e3)continue;const v=p.points.map(U=>bn(U,s,a)),b={points:v},y=v.map(U=>U[0]),w=v.map(U=>U[1]),L=[],S=[],M=c-2,k=Math.max(-M,Math.floor(Math.min(...y)/e)-6),A=Math.min(M,Math.ceil(Math.max(...y)/e)+6),C=Math.max(-M,Math.floor(Math.min(...w)/e)-6),j=Math.min(M,Math.ceil(Math.max(...w)/e)+6);for(let U=k;U<=A;U++)for(let _=C;_<=j;_++){const V=U*e,E=_*e,X=Math.sqrt(te(b,[V,E],!0));if(X>=e*6)continue;const H=(U+c)*n+_+c;X||S.push(t[H]),L.push({k:H,x:V,z:E,gap:X})}if(S.length<5||(S.sort((U,_)=>U-_),S.at(-1)-S[0]<Math.max(10,p.height||0)))continue;const z=S.length>=40&&S.at(-1)-S[0]>20,R=S[Math.floor(S.length/2)];for(const{k:U,x:_,z:V,gap:E}of L){if(Math.max(Math.abs(_)-f/2,Math.abs(V)-r/2)<=e||o(_,V))continue;const X=[a[0]-_*u-V*h,a[1]+_*h-V*u];if(i.roads?.some(lt=>(!z||lt.bridge||lt.tunnel||lt.width>10||x(lt))&&lt.points?.length&&te(lt,X,!1)<(Math.SQRT2*e+No(lt))**2)||!z&&E>=e*4)continue;const H=Math.max(0,(E/e-1.45)/(z?6-1.45:2.55)),N=1-H*H*(3-2*H);if(N<1e-6)continue;const q=m.get(U)||{sum:0,weight:0,blend:0};z&&(q.severe=!0),q.sum+=R*N,q.weight+=N,q.blend=Math.max(q.blend,N),m.set(U,q)}}if(!m.size)return;const d=t.slice();for(const[p,v]of m)d[p]+=Math.min(v.severe?18:1.5,(v.sum/v.weight-t[p])*v.blend);for(let p=0;p<50;p++){let v=!1;for(const b of m.keys())for(const y of[b-1,b+1,b-n,b+n]){const w=Math.max(m.get(b).severe?e/3:e/4,Math.abs(t[b]-t[y])),L=d[b]-d[y];if(Math.abs(L)<=w+.001)continue;const S=Math.sign(L)*(Math.abs(L)-w);(d[b]-t[b])*S<=0||(d[b]-=Math.sign(S)*Math.min(Math.abs(S),Math.abs(d[b]-t[b])),v=!0)}if(!v){t.set(d);return}}}function rf({offset:t,light:e,locate:c,palette:n,interior:i}){const a=e?16:10,s=Math.floor(540/a),f=new Map,r=new Map,o=new Map,l=[],u=[],h=[];function m(w,L){const S=w*512+L;if(!f.has(S)){const M=t[0]+a*w,k=t[1]+a*L,A=Math.hypot(w,L)*a>=110&&Math.hypot(w,L)*a<=540?c([M,k],a*.72):null;f.set(S,A)}return f.get(S)}const g=[],x=new Set;function d(w,L){const S=w*512+L;if(r.has(S))return r.get(S);const[M,k,A]=m(w,L),C=l.length/3,j=Math.sin(w*31.377+L*97.17)*12133,z=j-Math.floor(j);l.push(M,k+8+2*z,A),g.push(k);const R=new ee(n[Math.floor(z*n.length)]).multiplyScalar(.72+.35*z);return u.push(R.r,R.g,R.b),r.set(S,C),C}function p(w,L){const S=Math.min(w,L)*65536+Math.max(w,L);o.delete(S)||o.set(S,[w,L])}for(let w=-s;w<s;w++)for(let L=-s;L<s;L++){if(!m(w,L)||!m(w+1,L)||!m(w+1,L+1)||!m(w,L+1)||!m(w+.5,L+.5))continue;const S=d(w,L),M=d(w,L+1),k=d(w+1,L+1),A=d(w+1,L);x.add(w*512+L),h.push(S,M,k,S,k,A),p(S,M),p(M,k),p(k,A),p(A,S)}if(!h.length)return null;const v=h.length/6,b=new Set;for(const[w,L]of o.values())b.add(w),b.add(L);for(const w of b){const L=l[w*3+1]-g[w];l[w*3+1]=g[w]+1.3+(L-8)*1.35}if(i)for(const w of x)[1,-1,512,-512,511,-511,513,-513].every(L=>x.has(w+L))&&i.add(w);for(const[w,L]of o.values()){const S=l.length/3;for(const M of[w,L])l.push(l[3*M],g[M]-1,l[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(k=>k*.32));h.push(L,w,S,L,S,S+1)}const y=new Ee;return y.setAttribute("position",new he(l,3)),y.setAttribute("color",new he(u,3)),y.setIndex(h),y.computeVertexNormals(),y.userData.cells=v,y}function lf([t,e],c,n,i){const a=n?16:10;return i.has(Math.floor((t-c[0])/a)*512+Math.floor((e-c[1])/a))}function cf(t){const e=Math.sqrt(t),c=new Map;function n(a){const s=Math.floor(a[0]/e)*65536+Math.floor(a[1]/e),f=c.get(s);f?f.push(a):c.set(s,[a])}function i([a,s],f){const r=Math.floor(a/e),o=Math.floor(s/e);for(let l=r-1;l<=r+1;l++)for(let u=o-1;u<=o+1;u++){const h=c.get(l*65536+u);if(h){for(const m of h)if((a-m[0])**2+(s-m[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const Bn=480,Ls=32;function Hi(t,e){const c=[0];for(let n=e;n<t&&n<=Bn;n+=e)c.push(n);for(let n=Bn+Ls;n<t&&n<=2080;n+=Ls)c.push(n);return c.push(t),[...c.slice(1).reverse().map(n=>-n),...c]}function As(t,e,c,n){if(!t?.length)return null;const i=Hi(2112,n),a=i.length,s=new Uint8Array(a*a),f=r=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;i[u]<=r?o=u:l=u}return o};for(const r of t){const o=Array.from({length:a},()=>[]);for(const l of[r.points,...r.holes||[]]){if(!l?.length)continue;let[u,h]=bn(l.at(-1),c,e);for(const m of l){const[g,x]=bn(m,c,e),d=Math.min(h,x),p=Math.max(h,x),v=b=>h===x?u:u+(g-u)*(b-h)/(x-h);for(let b=f(d),y=f(p);b<=y;b++){const w=i[b];d<=w&&w<p&&o[b].push(v(w));const L=h===x?u:v(Math.max(d,w)),S=h===x?g:v(Math.min(p,i[b+1]));if(Math.max(L,S)<i[0]||Math.min(L,S)>i.at(-1)||d>i.at(-1)||p<i[0])continue;const M=f(Math.min(L,S)),k=f(Math.max(L,S))+1;for(let A=M;A<=k;A++)s[b*a+A]=s[(b+1)*a+A]=1}u=g,h=x}}o.forEach((l,u)=>{l.sort((h,m)=>h-m);for(let h=1;h<l.length;h+=2){const m=f(l[h-1]),g=f(l[h]);for(let x=m;x<=g;x++)i[x]>=l[h-1]&&i[x]<=l[h]&&(s[u*a+x]=1)}})}return(r,o)=>!!s[f(o)*a+f(r)]}function ff(t){if(!t?.texture?.image||typeof document>"u")return null;const e=document.createElement("canvas"),c=256;try{e.width=e.height=c;const n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,c,c);const i=n.getImageData(0,0,c,c).data;return(a,s,f=!1)=>{const r=Math.floor((a-t.west)*c/(t.east-t.west)),o=Math.floor((t.north-s)*c/(t.north-t.south));if(r<0||r>=c||o<0||o>=c)return null;const l=4*(r+o*c),u=i[l],h=i[l+1],m=i[l+2];return i[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>m*1.15&&h-m>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>m*1.04&&h-m>4}}catch{return null}finally{e.width=e.height=0}}function oo(t,e){const c=new Map,n=f=>Math.floor(f/48);function i(f,r=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,m=-1/0;for(const[d,p]of f.points)l=Math.min(l,d),h=Math.max(h,d),u=Math.min(u,p),m=Math.max(m,p);const g=r+13,x={item:f,radius:r,road:o};for(let d=n(Math.max(l-g,t[0]-e));d<=n(Math.min(h+g,t[0]+e));d++)for(let p=n(Math.max(u-g,t[1]-e));p<=n(Math.min(m+g,t[1]+e));p++){const v=d*1e4+p;c.has(v)||c.set(v,[]),c.get(v).push(x)}}return{add:i,blocked:(f,r)=>c.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>te(o,f,!u)<(l+r+.65)**2),contains:f=>c.get(n(f[0])*1e4+n(f[1]))?.some(({item:r})=>te(r,f,!0)===0)}}function Ho(t,e=li,c=!1){const n=new In({color:t,side:e});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${c?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function uf(t,e){const c=Ho(16777215,li,!0),n=c.onBeforeCompile,i=Ii();return c.userData.crownLayer=!0,e&&(c.defines={...c.defines,WINTER_STAND:1}),c.addEventListener("dispose",()=>i.dispose()),c.customProgramCacheKey=()=>(t?"horizon-ridge-v4":"horizon-crowns-v5")+(e?"-winter":""),c.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:t||3200},t&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},c}function hf({data:t,nearPoles:e=[],terrain:c,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:r,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!t||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const m=h>0||o?.capabilities?.maxTextureSize<2048,g=t.full||t,x=[...g.roads||t.roads||[],...t.distantRoads||[]],d=(t.forestLots||[]).filter(Z=>Z?.points?.length),p=[...new Set([...g.land||[],...t.land||[]])],v=[...p.filter(Z=>Z.kind==="wood"&&Z.points?.length),...d],b=[...g.buildings||t.buildings||[],...t.extra||[],...t.distantBuildings||[]],y=!!(n?.connected&&typeof c?.elevation=="function"),w=y&&b.length>0||d.length>0,{add:L,blocked:S}=oo(a,y?1800:601),M=oo(a,y?1800:601);for(const Z of p)Z.kind==="field"&&M.add(Z,2);const k=(Z,pt)=>mi(t.coverGrid,Z,pt)||M.blocked(Z,pt);for(const Z of b)L(Z);for(const Z of[...p,...t.distantBeach||[],...c?.coast||[]])(!Z.kind||Z.kind==="water"||Z.kind==="beach"||Z.ocean)&&L(Z,3);for(const Z of x)L(Z,(Z.width||5)/2,!0);const A=Z=>bn(Z,i,a),C=([Z,pt])=>Math.hypot(Z-a[0],pt-a[1]),j=(Z,pt,Ct=600,dt=140+pt)=>{if(C(Z)<dt||C(Z)>Ct-pt||Za(t,Z)||S(Z,pt))return;const[it,T]=A(Z);if(Math.abs(it)<s/2+pt+15&&Math.abs(T)<f/2+pt+15)return;const rt=n?.(it,T)??0;if(Number.isFinite(rt))return[it,rt,T]},z=new Yn,R=[],U=[],_=[],V=[],E=[];z.name="원경 · 수목과 전주 위치 추정",z.position.set(s/2,0,f/2),z.scale.x=-1,z.userData.siteBackdrop=!0;let X=419;const H=()=>(X=X*16807%2147483647)/2147483647,N=ff(r?.far),q=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],lt=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],nt=[],ft=([Z,pt])=>{const Ct=Math.sin(Z*2.41+pt*5.83)*10427.47,dt=Ct-Math.floor(Ct),it=dt<.46+.21*Math.cos(Z/28)+.19*Math.sin(pt/35);nt.push(Math.abs(Math.floor(Ct))%2,Number(it),dt);const T=it?lt:q;return{isConifer:it,color:new ee(T[Math.floor(H()*T.length)]).multiplyScalar(.82+H()*.2)}},bt=m?w?880:245:w?3e3:680,wt=oo(a,y?1800:601),ht=oo(a,y?1800:601);for(const Z of v){wt.add(Z);for(const pt of Z.holes||[])ht.add({points:pt})}for(const Z of p)Z.kind==="grass"&&ht.add(Z);const Pt=(Z,pt)=>{if(!n)return 0;const[Ct,dt]=A([Z,pt]),it=n(Ct+12,dt),T=n(Ct-12,dt),rt=n(Ct,dt+12),gt=n(Ct,dt-12);return[it,T,rt,gt].every(Number.isFinite)?Math.hypot(it-T,rt-gt)/24:0},vt=(Z,pt)=>{if(!n)return 0;const[Ct,dt]=A([Z,pt]),it=n(Ct,dt);return Number.isFinite(it)?it:0},et=(Z,pt,Ct=!1)=>{const dt=[Z,pt];if(wt.contains(dt))return!0;if(ht.contains(dt))return!1;if(rn(t.coverGrid,Z,pt)>.5)return!0;if(rn(t.coverGrid,Z,pt,"grass")>.5)return!1;const it=!Ct&&Pt(Z,pt)>=.12;return N?.(Z,pt,it)??(w&&it&&vt(Z,pt)>12&&rn(t.coverGrid,Z,pt,"field")<.3)},Mt={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},G=new Set;if(y&&(v.length||t.coverGrid?.length||N)){const Z=rf({offset:a,light:m,interior:G,palette:[...lt,...q],locate(pt,Ct){const[dt,it]=pt;if(!(!wt.contains(pt)&&(ht.contains(pt)||rn(t.coverGrid,dt,it,"grass")>.5||!(rn(t.coverGrid,dt,it)>.55||N?.(dt,it,!0)&&Pt(dt,it)>.15)))&&!(k(pt,Ct)||ht.blocked(pt,Ct)))return j(pt,Ct,600,100)}});if(Z){const pt=Ho(16777215,yn);pt.vertexColors=!0;const Ct=pt.onBeforeCompile;pt.customProgramCacheKey=()=>"forest-mass-2",pt.onBeforeCompile=dt=>{Ct(dt),dt.uniforms.forestRange={value:Mt[u]??Mt.clear},dt.vertexShader=`varying vec3 forestPosition;
`+dt.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),dt.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+dt.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Rt(new Ie(Z,pt),"산림 수관")}}const xt=w?24:9,tt=cf(xt);function Ft(Z,pt=600,Ct=!1){if(E.length>=bt||!Ct&&G.size&&lf(Z,a,m,G))return;const dt=pt>600&&C(Z)>480,it=Ct?1.38+.55*H():(dt?2.75:2.15)+H()*(dt?2.45:2.1),T=j(Z,it,pt);if(!T||k(Z,it*1.06)||tt.crowded(Z,pt>600?xt:9))return;E.push(Z),tt.add(Z);const{isConifer:rt,color:gt}=ft(Z),[I,F,Y]=T,K=it*(rt?2.8+H()*1.35:2.3+H()*1.35),ct=H()*Math.PI*2;R.push([I,F+K*.5,Y,it*(rt?1.82:2.12),K,1,ct,gt]),pt<=600&&U.push([I,F+K*.17-.3,Y,.2,K*.35+.6,.2,ct,4932411])}if(y&&(N||t.coverGrid?.length||v.length)){const Z=m?84:160,pt=Math.floor(bt*.8),Ct=[];for(let dt=0;dt<Z;dt++){const it=dt*(m?31:61)%Z*2*Math.PI/Z,T=Math.cos(it),rt=Math.sin(it);let gt=-1/0,I;const F=[];for(let Y=180;Y<1740;Y+=m?60:32){const K=[a[0]+Y*T,a[1]+Y*rt];if(!et(...K)||k(K,6))continue;const ct=j(K,6,1800);if(!ct)continue;const ut=(ct[1]+10)/Y;ut>gt&&(gt=ut,I=K),w&&Y<1580&&ct[1]>8&&F.length<11&&Pt(...K)>=.105&&F.push(K)}I&&Ct.push({i:dt,c:T,s:rt,centre:I,bands:F.filter(Y=>Y!==I)})}for(let dt=0;dt<=11&&E.length<pt;dt++)for(const{i:it,c:T,s:rt,centre:gt,bands:I}of Ct){if(E.length>=pt)break;if(dt>I.length)continue;const F=dt===0?gt:I[(it+dt-1)%I.length],Y=F===gt?m?3:6:m?1:2;for(let K=0;K<Y&&E.length<pt;K++){const ct=(K-(Y-1)/2)*6.9+2*Math.sin(K*5+it),ut=H()*12-6;let Lt=[F[0]-rt*ct+T*ut,F[1]+T*ct+rt*ut];if(!et(...Lt)||k(Lt,6))continue;let St=j(Lt,6,1800);if(!St)continue;if(dt>0&&wt.contains(Lt)){const qt=((it+K+dt)%2?1:-1)*(9+ut*.48),Kt=[Lt[0]+T*qt,Lt[1]+rt*qt],fe=wt.contains(Kt)&&!k(Kt,6)&&j(Kt,6,1800);fe&&Math.abs(fe[1]-St[1])<7&&(Lt=Kt,St=fe)}const{isConifer:zt,color:jt}=ft(Lt),[Dt,Nt,mt]=St,kt=11.5+H()*10;R.push([Dt,Nt+kt*.45,mt,(zt?7.8:9.4)+H()*2.8,kt,1,0,jt]),E.push(Lt),tt.add(Lt)}}}const At=E.length,It={left:640},Bt=Ra(x).map(Z=>Ri(Z,null,It));if(v.length||t.coverGrid?.length||N){const Z=Math.min(bt,E.length+(m?32:96)),pt=(it,T)=>et(it,T,!0),Ct=[];for(const it of Bt){if(it.bridge||it.tunnel||it.ramp||it.motorroad||!(it.width>=2&&it.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(it.roadClass))continue;let T=6;for(let rt=1;rt<it.points.length;rt++){const[gt,I]=it.points[rt-1],F=it.points[rt][0]-gt,Y=it.points[rt][1]-I,K=Math.hypot(F,Y);if(K>0&&K<2e3){for(;T<K;T+=11)for(const ct of[-1,1]){const ut=ct*(it.width/2+5.7),Lt=[gt+(T*F-ut*Y)/K,I+(T*Y+ut*F)/K],St=C(Lt);St>142&&St<480&&Ct.push({p:Lt,dist:St,ux:F/K,uy:Y/K})}T-=K}}}let dt=0;for(const{p:it,ux:T,uy:rt}of Ct.sort((gt,I)=>gt.dist-I.dist)){if(E.length>=Z||++dt>1200)break;const[gt,I]=it;pt(gt,I)&&pt(gt-2*T,I-2*rt)&&pt(gt+2*T,I+2*rt)&&Ft(it,600,!0)}}const Gt=w?3800:2300;if(N||v.length||t.coverGrid?.length)for(let Z=0;Z<Gt&&E.length<bt;Z++){const pt=Z*2.39996323,Ct=145+450*H(),dt=a[0]+Ct*Math.cos(pt),it=a[1]+Ct*Math.sin(pt);if(!et(dt,it))continue;const T=4+Math.floor((w?10:9)*H());for(let rt=0;rt<T;rt++){const gt=dt+H()*34-17,I=it+H()*24-12;et(gt,I)&&Ft([gt,I])}}if(w)for(let Z=0;Z<5400&&E.length<bt;Z++){const pt=(Z+317)*2.39996323,Ct=220+1360*Math.sqrt(H()),dt=a[0]+Ct*Math.cos(pt),it=a[1]+Ct*Math.sin(pt);if(Pt(dt,it)<.1||vt(dt,it)<=8||!et(dt,it))continue;const T=2+Math.floor(4*H());for(let rt=0;rt<T&&E.length<bt;rt++){const gt=dt+H()*36-18,I=it+H()*36-18;Pt(gt,I)>=.095&&et(gt,I)&&Ft([gt,I],1650)}}const Ot=oo(a,601);E.forEach((Z,pt)=>{C(Z)<=606&&Ot.add({points:[Z,Z]},R[pt][3]/2,!0)});const Qt=(Z,pt)=>{if(Ot.blocked(Z,pt))return;const Ct=j(Z,pt,600,0);return Ct&&{y:Ct[1]}};for(const Z of Bt){if(V.length>=(m?28:70))break;const pt=Z.width||5;if(Z.bridge||Z.tunnel||Z.ramp||Z.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(Z.roadClass)||pt<2||pt>17||!Z.points?.length)continue;let Ct=bi,dt=0,it;for(let T=1;T<Z.points.length;T++){const[rt,gt]=Z.points[T-1],I=Z.points[T][0]-rt,F=Z.points[T][1]-gt,Y=Math.hypot(I,F);if(Y>0&&Y<3e3){for(;Ct<Y&&!(V.length>=(m?28:70));Ct+=ln,dt+=ln){const K=yi(pt),ct=[rt+(Ct*I-K*F)/Y,gt+(Ct*F+K*I)/Y];if(C(ct)+Qn<=Oo){const kt=e.find(Kt=>Kt.sign===1&&Kt.width===pt&&Kt.roadClass===Z.roadClass&&Math.hypot(Kt.en[0]-ct[0],Kt.en[1]-ct[1])<.01);if(!kt){it=null;continue}const qt={...kt,station:dt,near:!0};it&&!it.near&&Qo(it,qt,Qt,U,4),it=qt;continue}const ut=j(ct,Qn,600,0);if(!ut||V.some(kt=>Math.hypot(kt[0]-ct[0],kt[1]-ct[1])<28))continue;V.push(ct);const[Lt,St,zt]=ut,jt=10.9+.9*Math.sin(ct[0]+ct[1]),Dt=Math.PI/2-Math.atan2(F,I)-i*Math.PI/180;_.push([Lt,St+jt*.5-.35,zt,.34,jt+.7,.34,Dt,7960171]),U.push([Lt,St+jt-.6,zt,2.3,.22,.22,Dt,5262920]);const Nt=[-.91,-.49,.49,.91].map(kt=>[Lt+Math.cos(Dt)*kt,St+jt-.37,zt-Math.sin(Dt)*kt,.13,.24,.13,0,7831413]);U.push(...Nt);const mt={station:dt,angle:Dt,sign:1,en:ct,top:St+jt-.25,studs:Nt};Qo(it,mt,Qt,U,4),it=mt}Ct-=Y}}}function Rt(Z,pt){Z.name=pt,Z.userData.siteBackdrop=Z.userData.__noGtao=!0;const Ct=Z.material.userData.crownLayer?R.reduce((dt,it)=>Math.max(dt,it[1]),-1/0)+190:56;Z.onBeforeRender=(dt,it,T)=>{Z.geometry.setDrawRange(0,T.matrixWorld.elements[13]>=Ct?0:1/0)},z.add(Z)}function Xt(Z,pt,Ct,dt=Ho(16777215)){const it=new Gn(pt,dt,Z.length),T=new Xa,rt=new ee;Z.forEach(([gt,I,F,Y,K,ct,ut,Lt],St)=>{T.position.set(gt,I,F),T.scale.set(Y,K,ct),Z[St][9]?T.quaternion.copy(Z[St][9]):T.rotation.set(0,ut,0),T.updateMatrix(),it.setMatrixAt(St,T.matrix),it.setColorAt(St,rt.set(Lt))}),Rt(it,Ct)}if(R.length){const Z=new Kn;Z.setAttribute("stand",new ci(new Float32Array(nt),3)),Xt(R,Z,"원경 수관",uf(y?Mt[u]??Mt.clear:0,l==="winter"))}_.length&&Xt(_,new Ua(.5,.5,1,16),"원경 전주 몸통"),U.length&&Xt(U,new ja,"원경 줄기와 전주");const Jt=new Set([...t.buildings||[],...t.extra||[],...n?.connected?t.distantBuildings||[]:[]]),_t=[];for(const Z of b){if(_t.length>(m?3500:9600))break;if(Jt.has(Z)||!(Z.height>0&&Z.height<=650)||!Z.points?.length||Z.points.some(T=>C(T)<140||C(T)>600))continue;const pt=tn(Z,A,96);if(!pt)continue;const Ct=pt.rings.flat(),dt=Ct.map(([T,rt])=>n?.(T,rt)??0),it=dt.reduce((T,rt)=>T+rt,0)/dt.length+Number(Z.height);if(!(!Number.isFinite(it)||Math.max(...dt)>=it)){for(const T of pt.faces)for(const rt of T)_t.push(Ct[rt][0],it,Ct[rt][1]);for(const T of pt.rings)for(let rt=0;rt<T.length;rt++){const[gt,I]=T[rt],[F,Y]=T.at(rt-1),K=Math.min(n?.(gt,I)??0,n?.(F,Y)??0)-.5;_t.push(gt,K,I,gt,it,I,F,it,Y,gt,K,I,F,it,Y,F,K,Y)}Jt.add(Z)}}if(_t.length){const Z=new Ee;Z.setAttribute("position",new he(_t,3)),Z.computeVertexNormals(),Rt(new Ie(Z,Ho(10328718,yn)),"원경 미표시 건물")}return z.children.length?(z.userData.detailCounts={trees:E.length,poles:V.length,ridgeTrees:At},{group:z,dispose(){z.removeFromParent();for(const Z of z.children)Z.dispose?.(),Z.geometry.dispose(),Z.material.dispose();z.clear()}}):null}function df(t,e,c,n,i){const a=new Map,s=new Map,f=new Map,r=i?1:-1;for(let u=0;u<e.length/3;u++){const h=r*e[3*u],m=-e[3*u+1],g=e[3*u+2];for(const x of t)g>x.h&&x.contains(h,m)&&a.set(u,Math.min(a.get(u)??1/0,x.h))}if(!a.size)return n;const o=[],l=(u,h,m)=>{if(e[3*u+2]===m)return u;if(e[3*h+2]===m)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,x=u+","+h;if(g.has(x))return g.get(x);const d=u===h?0:(m-e[3*u+2])/(e[3*h+2]-e[3*u+2]),p=(b,y,w)=>b[y*u+w]*(1-d)+b[y*h+w]*d,v=e.length/3;return e.push(p(e,3,0),p(e,3,1),m),c.push(p(c,2,0),p(c,2,1)),g.set(x,v),v};for(let u=0;u<n.length;u+=3){const h=n[u],m=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(m)&&!a.has(g)){o.push(h,m,g);continue}const x=Math.min(a.get(h)??1/0,a.get(m)??1/0,a.get(g)??1/0),d=[h,m,g],p=[],v=[];for(let b=0;b<3;b++){const y=d[b],w=d[(b+1)%3],L=e[3*y+2]-x,S=e[3*w+2]-x;if(L<=0&&p.push(y),L>=0&&v.push(l(y,y,x)),L*S<0){const M=l(y,w,x);p.push(M),v.push(M)}}for(const b of[p,v])for(let y=2;y<b.length;y++)o.push(b[0],b[y-1],b[y])}return o}function pf(t,e,c,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[l,u]of e[0])i=Math.min(i,l),a=Math.max(a,l),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=Bn-n)return;const r={points:e[0],holes:e.slice(1)},o=(l,u)=>l>=i&&l<=a&&u>=s&&u<=f&&te(r,[l,u],!0)===0;for(let l=Math.ceil(i/n)*n;l<=a;l+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(t(l,u)>c-.1&&o(l,u)){(t.caps??=[]).push({h:c-.1,contains:o});return}}const Ke=256;let Cs;function mf(){const t=new Uint8Array(Ke*Ke*4);let e=2917;const c=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<t.length;n+=4)t[n]=48+c()*19,t[n+1]=c()*255,t[n+2]=90+c()*90,t[n+3]=255;for(let n=0;n<540;n++){const i=c()*Ke,a=c()*Ke,s=4+c()*9,f=115+c()*112,r=40+155*c();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(i-s);l<=i+s;l++){const u=(l-i)/s,h=(o-a)/s,m=u*u+h*h;if(m>.9+c()*.19)continue;const g=4*((o+Ke)%Ke*Ke+(l+Ke)%Ke),x=f*(.54+.38*Math.sqrt(Math.max(0,1-m))-.24*u+.18*h)*(.82+c()*.25);t[g]=Math.min(255,x),t[g+2]=r}}return t}function _i(){Cs??=mf();const t=new Dn(Cs,Ke,Ke);return t.wrapS=t.wrapT=ho,t.generateMipmaps=!0,t.minFilter=En,t.magFilter=Je,t.needsUpdate=!0,t}const zs={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ni(t,e){const c=new Ae(1,1,1);if(t.userData.leafSeason={value:1},t.userData.applySeason=({season:a,weather:s})=>{t.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,c.fromArray(zs[a]||zs.summer),s==="snow"?c.lerp(new Ae(1.16,1.18,1.22),.42):s==="rain"&&c.multiplyScalar(.83)},!e)return c;const n=_i(),i=e.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:c},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},c}const Vi=1520,Ye=1024,ao=Ye/Vi,va=new WeakMap;function gf(t){const e=new Uint8Array(Ye*Ye);let c=18e5;for(const{points:n,width:i}of t){const a=Math.min(18,Math.max(.65,i*ao*.5));for(let s=1;s<n.length;s++){let[f,r]=n[s-1],[o,l]=n[s];const u=Math.abs(o-f)<Math.abs(l-r);u&&([f,r]=[r,f],[o,l]=[l,o]),f>o&&([f,r,o,l]=[o,l,f,r]);const h=(o-f)*ao,m=(l-r)*ao;if(!(h>0))continue;const g=h*h+m*m;f=f*ao+(Ye-1)/2,r=r*ao+(Ye-1)/2;const x=Math.max(0,Math.ceil(f-a-1)),d=Math.min(Ye-1,f+h+a+1);for(let p=x;p<=d;p++){const v=r+m*Math.min(1,Math.max(0,(p-f)/h)),b=(a+1)*1.415,y=Math.max(0,Math.ceil(v-b)),w=Math.min(Ye-1,v+b);for(let L=y;L<=w;L++){if(--c<0)return null;const S=Math.max(0,Math.min(1,((p-f)*h+(L-r)*m)/g)),M=Math.sqrt((p-f-h*S)**2+(L-r-m*S)**2),k=u?p*Ye+L:L*Ye+p;e[k]=Math.max(e[k],Math.min(255,Math.round(255*(a+.5-M))))}}}}return e}function xf(t){if(!t?.length)return null;va.has(t)||va.set(t,gf(t));const e=va.get(t);if(!e)return null;const c=new Dn(e,Ye,Ye,fi);return c.generateMipmaps=!0,c.minFilter=En,c.magFilter=Je,c.needsUpdate=!0,c}function vf(t,{data:e,bearing:c=180,offset:n=[0,0]}){const i=t.attributes.position,a=new Uint8Array(i.count*3),s=c*Math.PI/180,f=Math.cos(s),r=Math.sin(s),o=e?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),h=i.getY(l),m=n[0]+u*f+h*r,g=n[1]-u*r+h*f;a[3*l]=Math.round(rn(o,m,g)*255),a[3*l+1]=Math.round(rn(o,m,g,"field")*255),a[3*l+2]=Math.round(rn(o,m,g,"grass")*255)}t.setAttribute("siteCover",new $n(a,3,!0))}function bf(t){const e=t.attributes.position,c=new Uint8Array(e.count).fill(255),n=t.siteGridCount??e.count;let i=1;for(;i<n&&e.getX(i)===e.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),r=s%i,o=e.getZ(s),l=e.getX(s),u=e.getY(s);let h=0;for(let m=-1;m<=1;m+=2){let g=0,x=0;for(let d=0;d<3;d++){const v=m*(d===0?1:d===1?3:8),b=s+v*i,y=s+v;f+v>=0&&f+v<a&&(g=Math.max(g,(e.getZ(b)-o)/Math.abs(e.getX(b)-l))),r+v>=0&&r+v<i&&(x=Math.max(x,(e.getZ(y)-o)/Math.abs(e.getY(y)-u)))}h+=Math.min(1,g)+Math.min(1,x)}c[s]=Math.round(255*(1-.23*h))}}t.setAttribute("siteSky",new $n(c,1,!0))}const Ps={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},js={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},yf=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,wf=`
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
    float street=texture2D(siteRoad,en/${Vi}.+.5).r;
    float tail=smoothstep(${$e-12}.,${$e}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Dr}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Er).toFixed(3)};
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
`;function Mf(t,{w:e,d:c,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:r="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:m=[0,0]}){const g=t.material,x=g.clone();bf(a);const d=xf(i?.distantRoads),p=_i(),v=h*Math.PI/180,b=new Float32Array([Math.cos(v),Math.sin(v),...m]),y=k=>{const A=new ee(k);return f==="snow"&&A.lerp(new ee(14937070),.81),f==="rain"&&A.multiplyScalar(.62),o&&A.multiply(new ee(3687519)),{value:A}},[w,L,S,M]=(Ps[r]||Ps.summer).map(y);return x.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",x.onBeforeCompile=function(k,A){g.onBeforeCompile.call(this,k,A),Object.assign(k.uniforms,{siteRoad:{value:d},sitePaving:y(7567226),siteShore:{value:s||null},siteSand:y(14929832),siteGrid:{value:b},siteFoliage:{value:p},siteNoise:{value:n},sitePad:{value:new cn(e/2,c/2)},siteSunDir:u||{value:new Ae(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:L,siteGrass:S,siteSoil:M,siteHaze:{value:new ee(gi(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:js[f]??js.clear}}),k.vertexShader=yf+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=wf+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},t.material=x,()=>{t.material===x&&(g.map=x.map,t.material=g),d?.dispose(),p.dispose(),x.dispose()}}function Sf(t,e,c){const n=t.indexOf(0),i=e.indexOf(0),a=e.length;let s,f;const r={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===f||(s=o,f=l,r.minimum=-1/0,r.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return r;const u=o<0?-1:1,h=l<0?-1:1;let m=n-(o<0?1:0),g=i-(l<0?1:0),x=0;function d(p,v){r.minimum=Math.max(r.minimum,(v-.2)/p+1.7),p===1&&(r.ground=v)}for(;m>=0&&m+1<t.length&&g>=0&&g+1<a;){const p=o===0?1/0:t[o>0?m+1:m]/o,v=l===0?1/0:e[l>0?g+1:g]/l,b=Math.min(p,v,1),y=t[m+1]-t[m],w=e[g+1]-e[g],L=m*a+g,S=c.getZ(L),M=c.getZ(L+a+1),k=o/y-l/w;if(k!==0){const z=(t[m]/y-e[g]/w)/k;z>x&&z<b&&d(z,S+(M-S)*(o*z-t[m])/y)}const A=(o*b-t[m])/y,C=(l*b-e[g])/w,j=c.getZ(L+(A>C?a:1));if(d(b,S*(1-Math.max(A,C))+j*Math.abs(A-C)+M*Math.min(A,C)),b===1)break;p<=v&&(m+=u),v<=p&&(g+=h),x=b}return r}}const me=16,so=t=>t<=0?0:t>=1?1:t*t*(3-2*t);function kf({terrain:t,bearing:e=180,offset:c=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof t?.elevation!="function")return null;const f=t.elevation(...c);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let L=1/0,S=1/0,M=-1/0,k=-1/0;for(const[A,C]of w.points)L=Math.min(L,A),M=Math.max(M,A),k=Math.max(k,C),S=Math.min(S,C);return{a:w,l:L-44,b:S-44,r:M+44,t:k+44}}),o=e*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?Bn/me:16,m=2*h+1,g=new Float32Array(m*m),x=s?As(t.coast,c,e,me):null,d=s&&t.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,p=As(d,c,e,me);let v=0;function b(w,L){const S=Math.hypot(w,L);if(S>=2064||x?.(w,L))return 0;const M=c[0]-w*l-L*u,k=c[1]+w*u-L*l,A=Math.max(Math.abs(w)-n/2,Math.abs(L)-i/2);let C=so((A-me)/32);if(s&&(C*=so((2064-S)/220)),p?.(w,L)&&(C*=.12),s||(C*=so((243-S)/55)*so((224-Math.max(Math.abs(M),Math.abs(k)))/45)),!C)return 0;for(const{a:_,l:V,b:E,r:X,t:H}of r){if(M<V||M>X||k<E||k>H)continue;const N=Math.sqrt(te(_,[M,k],!0));if(C=Math.min(C,so((N-23)/21)),C===0)break}if(!C)return 0;const j=S>2e3?2e3/S:1,z=c[0]+(M-c[0])*j,R=c[1]+(k-c[1])*j,U=t.edgeWeight?.(z,R)??1;return U?((t.surfaceElevation??t.elevation)(z,R)-f)*U*C:0}for(let w=-h;w<=h;w++)for(let L=-h;L<=h;L++){const S=b(w*me,L*me);if(!Number.isFinite(S))return null;g[(w+h)*m+L+h]=S,v=Math.max(v,Math.abs(S))}if(s&&v>=6&&sf({grid:g,step:me,extent:h,span:m,data:a,offset:c,bearing:e,w:n,d:i,protectedAt:(w,L)=>{if(x?.(w,L)||p?.(w,L))return!0;const S=[c[0]-w*l-L*u,c[1]+w*u-L*l];return r.some(({a:M})=>te(M,S,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&te(M,S,!0)===0)}}),!s&&v<.25)return null;function y(w,L){if(s&&Math.max(Math.abs(w),Math.abs(L))>=Bn){const R=b(w,L);return Number.isFinite(R)?R:0}const S=w/me+h,M=L/me+h,k=Math.floor(S),A=Math.floor(M);if(k<0||k>=m-1||A<0||A>=m-1)return 0;const C=S-k,j=M-A,z=k*m+A;return(1-Math.max(C,j))*g[z]+Math.min(C,j)*g[z+m+1]+(C>j?(C-j)*g[z+m]:(j-C)*g[z+1])}return s&&(y.connected=!0,y.limitRoof=(w,L)=>pf(y,w,L,me)),y}function Yo(t,e,c,n,i){let a=Math.min(t(e,c),t(n,i));t.connected&&Math.max(Math.abs(e),Math.abs(c),Math.abs(n),Math.abs(i))>=Bn&&(a=Math.min(a,t((e+n)/2,(c+i)/2)));for(let s=0;s<3;s++){const f=s===0?e:s===1?c:e-c,r=s===0?n:s===1?i:n-i,o=Math.max(f,r);for(let l=(Math.floor(Math.min(f,r)/me)+1)*me;l<o;l+=me){const u=(l-f)/(r-f);a=Math.min(a,t(e+(n-e)*u,c+(i-c)*u))}}return a}function $o(t,e){if(!e)return;const c=Object.entries(t.attributes).filter(([r])=>r!=="normal"),n=c.map(()=>[]),i=t.attributes.position,a=r=>c.flatMap(([,o])=>Array.from(o.array.subarray(r*o.itemSize,(r+1)*o.itemSize))),s=r=>{let o=0;for(let l=0;l<c.length;l++){const u=c[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?r[o]+e(r[0],r[2]):r[o])}};function f(r,o){if(o===3){for(let v=2;v<r.length;v++)s(r[0]),s(r[v-1]),s(r[v]);return}const l=v=>o===0?v[0]:o===1?v[2]:v[0]-v[2];let u=1/0,h=-1/0;for(const v of r)u=Math.min(u,l(v)),h=Math.max(h,l(v));const m=Math.round((u+h)/(2*me))*me;if(m<=u+1e-5||m>=h-1e-5)return f(r,o+1);const g=[],x=[];let d=r.at(-1),p=l(d)-m;for(const v of r){const b=l(v)-m;if(p*b<0){const y=p/(p-b),w=d.map((L,S)=>L+(v[S]-L)*y);g.push(w),x.push(w)}b<=0&&g.push(v),b>=0&&x.push(v),d=v,p=b}g.length>=3&&f(g,o),x.length>=3&&f(x,o)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);c.forEach(([r,o],l)=>t.setAttribute(r,new $n(new o.array.constructor(n[l]),o.itemSize,o.normalized))),t.deleteAttribute("normal"),t.computeVertexNormals()}function Lf(t){const e=t.attributes.position.array,c=t.index.array,n=new Float32Array(e.length);for(let a=0;a<c.length;a+=3){const s=3*c[a],f=3*c[a+1],r=3*c[a+2],o=e[r]-e[f],l=e[r+1]-e[f+1],u=e[r+2]-e[f+2],h=e[s]-e[f],m=e[s+1]-e[f+1],g=e[s+2]-e[f+2],x=l*g-u*m,d=u*h-o*g,p=o*m-l*h;for(let v=a;v<a+3;v++){const b=3*c[v];n[b]+=x,n[b+1]+=d,n[b+2]+=p}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],r=n[a+2],o=1/(Math.sqrt(s*s+f*f+r*r)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=r*o}const i=new $n(n,3);i.needsUpdate=!0,t.setAttribute("normal",i)}function ts(t,e,c=!1,n=!1){const{width:i,height:a}=t.parameters,s=e.connected?Bn/me:16,f=b=>{if(e.connected)return Hi(n?Math.max(b/2,2112):b/2,me);const y=[-b/2];for(let w=-s;w<=s;w++)Math.abs(w*me)<b/2&&y.push(w*me);return y.push(b/2),y},r=f(i),o=f(a),l=[],u=[],h=[],m=o.length;function g(b,y){const w=c?b:-b,L=-y,S=l.length/3;return l.push(w,L,e(b,y)),u.push(w/i+.5,L/a+.5),S}for(const b of r)for(const y of o)g(b,y);function x(b,y,w){c?h.push(b,w,y):h.push(b,y,w)}for(let b=0;b<r.length-1;b++)for(let y=0;y<m-1;y++){const w=b*m+y,L=w+m,S=w+m+1,M=w+1,k=r[b],A=o[y],C=r[b+1],j=o[y+1];if(C-k===me&&j-A===me||Math.max(Math.abs(k),Math.abs(A),Math.abs(C),Math.abs(j))>s*me){x(w,L,S),x(w,S,M);continue}const z=me*(Math.floor(k/me)-Math.floor(A/me));if(k-j>=z||C-A<=z){x(w,L,S),x(w,S,M);continue}const R=[[w,k,A],[L,C,A],[S,C,j],[M,k,j]],U=[],_=[];for(let V=0;V<4;V++){const[E,X,H]=R[V],[,N,q]=R[(V+1)%4],lt=X-H-z,nt=N-q-z;if(lt>=0&&U.push(E),lt<=0&&_.push(E),lt*nt<0){const ft=g(X+(N-X)*lt/(lt-nt),H+(q-H)*lt/(lt-nt));U.push(ft),_.push(ft)}}for(const V of[U,_])for(let E=2;E<V.length;E++)x(V[0],V[E-1],V[E])}const d=new Ee,p=l.length/3,v=e.caps?df(e.caps,l,u,h,c):h;return v!==h&&(d.siteGridCount=p),d.setAttribute("position",new he(l,3)),d.setAttribute("uv",new he(u,2)),d.setIndex(v),Lf(d),d.parameters={...t.parameters},n&&!c&&(d.orbitSurface=Sf(r,o,d.attributes.position)),d}function Af(t,e,c){if(!e)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,r=ts(f,e,!1,!!s.userData.reviewGround);let o;e.connected&&s.userData.reviewGround&&c?.grain&&s.material?.isMeshBasicMaterial&&(vf(r,c),o=Mf(s,{...c,geometry:r})),n.set(s,{original:f,placed:r,reset:o}),s.geometry=r}const a=s=>i(s.child);return t.traverse(i),t.addEventListener("childadded",a),()=>{t.removeEventListener("childadded",a);for(const[s,{original:f,placed:r,reset:o}]of n)o?.(),s.geometry===r&&(s.geometry=f),r.dispose();n.clear()}}function Us(t){if(!t?.texture?.image||typeof document>"u")return null;const e=256,c=document.createElement("canvas");try{c.width=c.height=e;const n=c.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,e,e);const i=n.getImageData(0,0,e,e).data;return(a,s,f=!1)=>{const r=Math.floor(e*(a-t.west)/(t.east-t.west)),o=Math.floor(e*(t.north-s)/(t.north-t.south));if(!(r>=0&&o>=0&&r<e&&o<e))return null;const l=4*(r+o*e),u=i[l],h=i[l+1],m=i[l+2];return i[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>m*1.16&&h-m>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>m*1.05&&h-m>4}}catch{return null}finally{c.width=c.height=0}}const ro=t=>t?.points?.length&&t.points.every(e=>e?.length===2&&e.every(Number.isFinite)),ba=(t,e,c)=>[...new Set([...t||[],...e||[],...c||[]])].filter(ro),Mn=Oo;function Cf({data:t,terrain:e,level:c,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:r,season:o,layout:l,sun:u,weather:h,night:m}={}){if(!t||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,x=Ji(g),d=r?.capabilities?.maxTextureSize??4096;if(x<2||d<1024)return null;const p=x===2||d<2048,v=p?6:12,b=p?28:64,y=I=>bn(I,n,i),w=c||l?.level||(()=>0),L=t.full||t,S=(t.roads||[]).filter(ro),{visual:M}=Ha({...t,roads:S,full:t.full&&{...L,roads:L.roads||S}}),k=ji(M,y,a,s,i),A=ba(L.buildings,t.buildings,t.extra),C=ba(L.land,t.land,t.distantBeach),j=(t.forestLots||[]).filter(ro),z=[...C.filter(I=>I.kind==="wood"),...j],R=C.filter(I=>I.kind==="field"),U=(I,F)=>{if(!c&&!l?.level)return 0;const Y=w(I+4,F),K=w(I-4,F),ct=w(I,F+4),ut=w(I,F-4);return[Y,K,ct,ut].every(Number.isFinite)?Math.hypot(Y-K,ct-ut)/8:0};let _=j.length>0;if(!_&&(c||l?.level))for(let I=0;I<16;I++){const F=I*Math.PI/8;if(U(85*Math.cos(F),85*Math.sin(F))>=.14){_=!0;break}}const V=p?_?108:38:_||z.length?320:180,E=[],X=[],H=[],N=[],q=[];function lt(I,F=0,Y=!0,K=!1){let ct=1/0,ut=-1/0,Lt=1/0,St=-1/0;for(const[Dt,Nt]of I.points)ct=Math.min(ct,Dt),ut=Math.max(ut,Dt),Lt=Math.min(Lt,Nt),St=Math.max(St,Nt);const[zt,jt]=i;zt<ct-Mn-F||zt>ut+Mn+F||jt<Lt-Mn-F||jt>St+Mn+F||E.push({row:I,l:ct-F,r:ut+F,b:Lt-F,t:St+F,pad:F,closed:Y,fence:K})}for(const I of[...A,...(t.distantBuildings||[]).filter(ro)])lt(I,.45);for(const I of[...C,...(e?.coast||[]).filter(ro)])(!I.kind||I.ocean||["water","beach"].includes(I.kind))&&lt(I,1);for(const I of ba(L.roads,M.roads,t.distantRoads))lt(I,(I.width||5)/2+.45,!1);for(const I of k)lt({points:[I.a,I.b]},I.width/2+.22,!1,I.kind==="fence");for(const I of t.gates||[])lt({points:[I]},2.5,!1);for(const I of t.gaps||[])lt({points:[[I.west,I.north],[I.east,I.north],[I.east,I.south],[I.west,I.south]]});l?.group?.traverse?.(I=>{for(const F of I.userData.treeShadows||[])X.push(F)});function nt(I,F,Y=!1,K=!1,ct=null){const[ut,Lt]=I,[St,zt]=y(I);if(Math.hypot(St,zt)+F>Mn||Math.max(Math.abs(ut),Math.abs(Lt))+F>$e||Math.abs(St)<a/2+15+F&&Math.abs(zt)<s/2+15+F)return;for(const kt of E){if(ut+F<kt.l||ut-F>kt.r||Lt+F<kt.b||Lt-F>kt.t||Y&&kt.fence)continue;if((kt.row.points.length===1?(ut-kt.row.points[0][0])**2+(Lt-kt.row.points[0][1])**2:te(kt.row,I,kt.closed))<=(kt.pad+F)**2)return}const jt=K?.61:1;if(X.some(kt=>kt!==ct&&(kt.x-St)**2+(kt.z-zt)**2<((kt.r+F)*jt+(K?0:.28))**2))return;const Dt=w(St,zt);if(!Number.isFinite(Dt))return;const Nt=K?1.35:.65,mt=K?.35:.1;for(const[kt,qt]of[[F,0],[0,F],[-F,0],[0,-F]]){const Kt=w(St+kt,zt+qt);if(!Number.isFinite(Kt)||Math.abs(Kt-Dt)>F*Nt+mt)return}return{x:St,y:Dt,z:zt,r:F,phase:ut*2.137+Lt*4.711}}let ft=0;const bt=k.filter(I=>I.kind==="fence").sort((I,F)=>{const Y=((I.a[0]+I.b[0])*.5-i[0])**2+((I.a[1]+I.b[1])*.5-i[1])**2,K=((F.a[0]+F.b[0])*.5-i[0])**2+((F.a[1]+F.b[1])*.5-i[1])**2;return Y-K}),wt=p?2.4:2;for(const I of bt){if(ft>=b)break;const[F,Y]=I.a,K=I.b[0]-F,ct=I.b[1]-Y,ut=Math.hypot(K,ct),Lt=Math.max(1,Math.ceil(ut/wt)),St=I.height??1.4,zt=I.agri?.075:.095,jt=I.agri?4020292:5988711,Dt=I.agri?6060131:9212568;for(let Nt=0;Nt<=Lt&&ft<b;Nt++){const mt=nt([F+K*Nt/Lt,Y+ct*Nt/Lt],.12,!0);if(!mt)continue;const{x:kt,y:qt,z:Kt}=mt;X.push(mt),ft++,N.push([kt,qt+St*.5-.11,Kt,zt,St+.22,zt,0,jt],[kt,qt+St+.02,Kt,zt*1.34,.06,zt*1.34,0,Dt])}}const ht=(I,F)=>I[0]-F[0]||I[1]-F[1],Pt=Ra(S);let vt=Pt;Pt.length===S.length?M.roads!==S&&(vt=Ra(M.roads)):Pt.some(I=>I.points.length>2)&&(vt=Ha({roads:Pt}).visual.roads);const et=[],Mt=[];for(const I of vt){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!["minor","service","tertiary","secondary"].includes(I.roadClass)||!(I.width>=2&&I.width<=14)||H.length>=v)continue;let F=bi,Y=0,K;const ct=I.points.reduce((ut,Lt,St,zt)=>St?ut+Math.hypot(Lt[0]-zt[St-1][0],Lt[1]-zt[St-1][1]):0,0);for(let ut=1;ut<I.points.length&&H.length<v;ut++){const[Lt,St]=I.points[ut-1],zt=I.points[ut][0]-Lt,jt=I.points[ut][1]-St,Dt=Math.hypot(zt,jt);if(Dt>0&&Dt<2e3){for(;F<Dt&&H.length<v;F+=ln){if(Y+F<4||ct-Y-F<4||F<4&&ut>1&&!Fa(I.points[ut-2],I.points[ut-1],I.points[ut])||Dt-F<4&&ut+1<I.points.length&&!Fa(I.points[ut-1],I.points[ut],I.points[ut+1]))continue;const Nt=Y+F,mt=-Math.atan2(jt,zt)-n*Math.PI/180+Math.PI/2,kt=ie=>[Lt+(F*zt-ie*jt)/Dt,St+(F*jt+ie*zt)/Dt],qt=yi(I.width),Kt=kt(qt);if(Math.hypot(Kt[0]-i[0],Kt[1]-i[1])+Qn>Mn)continue;const fe=K?.sign===-1&&Math.abs(Nt-K.station-ln)<.01;for(let ie=fe?-1:0;ie<=1;ie++){const se=ie===0?1:-1,P=se===1?Kt:kt(-qt),B=nt(P,Qn);if(!B||H.some(J=>Math.hypot(J.x-B.x,J.z-B.z)<23))continue;const{x:W,y:ot,z:st}=B,D=8.65+.36*Math.sin(W+st);if(ie<0&&!Qo(K,{sign:se,station:Nt,angle:mt,en:P,top:ot+D-.13},(J,$)=>nt(J,$,!1,!1,K.pos),null))continue;H.push(B),N.push([W,ot+D/2-.3,st,.21,D+.6,.21,0,10328462,!0],[W,ot+D-.43,st,2.15,.13,.13,mt,7169886]);for(const J of[-.91,-.49,.49,.91])N.push([W+Math.cos(mt)*J,ot+D-.25,st-Math.sin(mt)*J,.11,.24,.11,0,7831413]);const O={pos:B,en:P,sign:se,angle:mt,width:I.width,roadClass:I.roadClass,station:Nt,top:ot+D-.13,studs:N.slice(-4)};if(Qo(K,O,(J,$)=>nt(J,$,!1,!1,K.pos),N)&&et.push({points:[K.en,P],bottom:Math.min(K.top,O.top)-.62}),K=O,Mt.push(O),se===1&&Math.hypot(W,st)>Oo-ln-Qn)for(const J of[-ln,ln]){if(O.station+J<0||O.station+J>ct)continue;const $=[P[0]+J*zt/Dt,P[1]+J*jt/Dt],[at,yt]=y($);if(Math.hypot(at,yt)+Qn<=Oo)continue;const Ut=w(at,yt);Number.isFinite(Ut)&&et.push({points:[P,$],bottom:Math.min(O.top,Ut+9.75)-.62})}X.push(B);break}}Y+=Dt,F-=Dt}}}const G=Us(f?.near),xt=Us(f?.far),tt=(I,F,Y=!1)=>G?.(I,F,Y)??xt?.(I,F,Y),Ft=(I,F)=>I.some(Y=>te(Y,F,!0)===0),At=C.filter(I=>I.kind==="grass").concat(z.flatMap(I=>(I.holes||[]).map(F=>({points:F}))));let It=13791;const Bt=()=>(It=It*16807%2147483647)/2147483647;function Gt(I,F,Y=!1,K=!1){if(!K&&(mi(t.coverGrid,I,F)||R.some(ut=>te(ut,I,!0)<=F*F)))return;const ct=nt(I,F,!1,Y);if(ct){for(const ut of et)if(te(ut,I,!1)<(F+1.1)**2&&(ct.cap=Math.min(ct.cap??1/0,ut.bottom-ct.y-1.85),ct.cap<2))return;return ct}}function Ot(I,F=!1){X.push(I);const{x:Y,y:K,z:ct,r:ut}=I,Lt=F?.58+ut*(.64+.46*Bt()):.48+ut*(.55+.5*Bt()),St=F?ut*(.76+.22*Bt()):ut*(.72+.28*Bt());q.push([Y,K-.15,ct,ut,Lt,St,Bt()*6.283,new ee(.72+.24*Bt(),.75+.22*Bt(),.7+.22*Bt()),F?1:0,null,I.cap,I.phase])}const Qt=oa(t),Rt=Qt!=="rural"||!!G,Xt=[],Jt=[[2,0],[-2,0],[0,2],[0,-2]];for(const I of Rt?vt:[]){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!(I.width>=2&&I.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(I.roadClass))continue;const F=[];let Y=6;for(let K=1;K<I.points.length;K++){const[ct,ut]=I.points[K-1],Lt=I.points[K][0]-ct,St=I.points[K][1]-ut,zt=Math.hypot(Lt,St);if(zt>0&&zt<2e3){for(;Y<zt;Y+=11){const jt=Y;for(const Dt of[-1,1]){const Nt=Dt*(I.width/2+3.1),mt=[ct+(jt*Lt-Nt*St)/zt,ut+(jt*St+Nt*Lt)/zt],kt=Math.hypot(mt[0]-i[0],mt[1]-i[1]);kt<Mn&&F.push({p:mt,dist:kt,tangent:[Lt/zt,St/zt]})}}Y-=zt}}F.sort((K,ct)=>K.dist-ct.dist||ht(K.p,ct.p)),F.forEach((K,ct)=>Xt.push({...K,rank:ct}))}for(const{p:I,tangent:F}of Xt.sort((Y,K)=>Y.rank-K.rank||Y.dist-K.dist||ht(Y.p,K.p))){if(q.length>=(p?16:32))break;let Y=I;if(Qt!=="industrial"&&G&&G(...I)!==null){let ut=-1;for(const Lt of[0,-2,2,-4,4]){const St=[I[0]+Lt*F[0],I[1]+Lt*F[1]];if(!G(...St)||Ft(R,St))continue;let zt=0,jt=0;for(const[Nt,mt]of Jt)G(St[0]+Nt,St[1]+mt)&&zt++,G(St[0]+Nt*2.6,St[1]+mt*2.6)&&jt++;if(zt<3||jt===4||Qt==="rural"&&jt>=3||[-5,-3,3,5].every(Nt=>G(St[0]+Nt*F[0],St[1]+Nt*F[1])))continue;const Dt=zt-jt*.45-Math.abs(Lt)*.09;Dt>ut&&(Y=St,ut=Dt)}if(ut<0)continue}else if(Qt==="rural")continue;if(Ft(R,Y))continue;const K=1.32+Bt()*1.15;if(Qt==="industrial"&&!(tt(...Y)&&Jt.filter(([ut,Lt])=>tt(Y[0]+ut,Y[1]+Lt)).length>=3))continue;const ct=Gt(Y,K);!ct||q.some(([ut,,Lt])=>Math.hypot(ct.x-ut,ct.z-Lt)<8)||Ot(ct,!1)}const _t=q.length;let Z=0;const pt=Math.min(V-q.length,p?24:84);for(const I of Fl(R,i,Mn,pt,F=>Gt(F,1.18,!1,!0))){const F=Gt(I,1.18,!1,!0);if(F&&(F.cap=Math.min(F.cap??1/0,3.1+.42*Math.sin(F.phase)),Ot(F),++Z>=pt))break}const Ct=p?_?920:380:_||z.length?2600:1100;if(G||xt||z.length||t.coverGrid?.length||_)for(let I=0;I<Ct&&q.length<V;I++){const F=I*2.399963,Y=16+116*Math.sqrt(Bt()),K=i[0]+Y*Math.cos(F),ct=i[1]+Y*Math.sin(F),ut=[K,ct],[Lt,St]=y(ut),zt=U(Lt,St)>=.15,jt=Ft(z,ut);if(!jt&&Ft(At,ut))continue;const Dt=jt||rn(t.coverGrid,K,ct)>=.52;if(!Dt&&rn(t.coverGrid,K,ct,"grass")>.5)continue;if(!Dt){if(zt&&!G&&!xt){if(A.some(mt=>te(mt,ut,!0)<225))continue}else if(!tt(K,ct,zt)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([mt,kt])=>tt(K+mt,ct+kt,zt)).length<(zt?2:3))continue}const Nt=Gt(ut,1.25+(Dt?2.85:2.35)*Bt(),Dt||zt);Nt&&Ot(Nt,Bt()<(zt||Ft(j,ut)?.54:.44))}if(!q.length&&!N.length)return null;const dt=new Yn,it=new Xa,T=new ee;dt.name="근경 식생·도로변 시설",dt.userData.siteBackdrop=!0,dt.userData.counts={trees:q.length,roadside:_t,poles:H.length,posts:ft},Z&&(dt.userData.counts.orchardTrees=Z),dt.position.set(a/2,0,s/2),dt.scale.x=-1;function rt(I,F,Y,K){const ct=new Gn(F,Y,K.length);ct.name=I,ct.receiveShadow=!0,ct.userData.siteBackdrop=ct.userData.__noGtao=!0,K.forEach(([ut,Lt,St,zt,jt,Dt,Nt,mt],kt)=>{it.position.set(ut,Lt,St),it.scale.set(zt,jt,Dt),K[kt][9]?it.quaternion.copy(K[kt][9]):it.rotation.set(0,Nt,0),it.updateMatrix(),ct.setMatrixAt(kt,it.matrix),ct.setColorAt(kt,T.set(mt))}),F.morphAttributes.position&&(K.forEach((ut,Lt)=>ct.setMorphAt(Lt,{morphTargetInfluences:[ut[8]?1:0]})),ct.morphTexture.needsUpdate=!0),dt.add(ct)}N.length&&rt("도로변 전주·울타리 기둥",_l(N),new In,N);let gt;if(q.length){const I=Ni(dt,null);dt.userData.applySeason({season:o});const F=[],Y=[q.filter(K=>!K[8]),q.filter(K=>K[8]===1)];for(let K=0;K<2&&K<q.length;K++){const ct=Y[K];if(!ct.length)continue;const ut=K===1,Lt=Lc(ut,p);let St=0;for(let jt=1;jt<Lt.pos.length;jt+=3)St=Math.max(St,Lt.pos[jt]);for(const jt of ct)jt[10]&&(jt[4]=Math.min(jt[4],jt[10]/St)),F.push({x:jt[0],z:jt[2],r:jt[3],h:St*jt[4],evergreen:ut,phase:jt[11]});Na(dt,"근경 수목",Lt,I,ut?"pine":"broad");const zt=dt.children.at(-1);dt.remove(zt),zt.geometry.setAttribute("treePhase",new ci(Float32Array.from(ct,jt=>jt[11]),1)),rt(zt.name,zt.geometry,zt.material,ct)}if(delete dt.userData.treeShadows,r?.domElement&&(gt=Ei([],F,w)),gt){if(c||l?.level){const K=gt.mesh.geometry;gt.mesh.geometry=ts(K,w,!0),K.dispose()}gt.mesh.name="근경 수목 그림자",gt.paint(h,m,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),dt.add(gt.mesh)}}return{group:dt,poleEnds:Mt,dispose(){dt.removeFromParent(),gt&&(dt.remove(gt.mesh),gt.dispose(),gt=null);for(const I of dt.children)I.dispose(),I.geometry.dispose(),I.material.dispose();dt.clear()}}}const Ta=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],lo=512,ya=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,zf=`
precision highp float;
uniform sampler2D nearMap;
uniform vec2 texel;
uniform vec2 castNeutral;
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

  // [2026-12-21 주변환경 1차] B1-② 밝기 분산은 원본으로 두고, 재질 판정에 넘기는 색만 청록을 뺀다.
  vec3 judged = meanRgb;
  judged.g = clamp(judged.g - castNeutral.x, 0.0, 1.0);
  judged.b = clamp(judged.b - (castNeutral.x - castNeutral.y), 0.0, 1.0);
  outColorOsc = vec4(judged, clamp(osc * 8.0, 0.0, 1.0));
  outTensor = vec4(
    0.5 + 0.5 * clamp(linTensor.x * 10.0, -1.0, 1.0),
    0.5 + 0.5 * clamp(linTensor.y * 10.0, -1.0, 1.0),
    clamp(gradMag * 10.0, 0.0, 1.0),
    clamp(microStd * 8.0, 0.0, 1.0)
  );
}`,Pf=`
precision highp float;
uniform sampler2D featA, featB;
uniform vec2 stepUv;
in vec2 vUv;
layout(location = 0) out vec4 outWeightA;
layout(location = 1) out vec4 outWeightB;

void main() {
  // [2026-12-21 주변환경 1차] B1-② featA.rgb 는 청록을 뺀 색이다. 풀·흙 판정은 이 색으로 한다.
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
}`,jf=`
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
}`;function Fs(t,e){const c=new ui(t,e,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of c.textures)n.minFilter=Je,n.magFilter=Je,n.wrapS=Vo,n.wrapT=Vo,n.generateMipmaps=!1;return c}function Uf(t,e,c=[0,0]){const n=e?.image;if(!t?.render||!n?.width||!n?.height)return null;const i=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),s=Fs(i,a),f=Fs(i,a),r=new Ee;r.setAttribute("position",new he([-1,-1,0,3,-1,0,-1,3,0],3));const o=new wr(-1,1,1,-1,0,1),l=new Mr,u=new Ie(r,null);u.frustumCulled=!1,l.add(u);const h=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:zf,uniforms:{nearMap:{value:e},texel:{value:new cn(1/n.width,1/n.height)},castNeutral:{value:new cn(c[0]||0,c[1]||0)}},depthTest:!1,depthWrite:!1}),m=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:Pf,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new cn(1/i,1/a)}},depthTest:!1,depthWrite:!1}),g=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:jf,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new cn(1/i,0)}},depthTest:!1,depthWrite:!1}),x=t.getRenderTarget(),d=t.autoClear;try{t.autoClear=!1,u.material=h,t.setRenderTarget(f),t.render(l,o),u.material=m,t.setRenderTarget(s),t.render(l,o),u.material=g,t.setRenderTarget(f),t.render(l,o),g.uniforms.srcA.value=f.textures[0],g.uniforms.srcB.value=f.textures[1],g.uniforms.axisStep.value.set(0,1/a),t.setRenderTarget(s),t.render(l,o)}catch{return s.dispose(),null}finally{t.setRenderTarget(x),t.autoClear=d,f.dispose(),h.dispose(),m.dispose(),g.dispose(),r.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:i,height:a,bytes:i*a*4*2,dispose(){s.dispose()}}}const Ff=`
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
};`;async function Rf(t,e,c){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Ff],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{c?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(n)},r=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(c?.aborted){r();return}c?.addEventListener("abort",r,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:t,size:e})})}async function If(t,e,c){const n=e*e*4,i=new Uint8Array(n*t.length),a=document.createElement("canvas");a.width=a.height=e;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<t.length;f++){const r=await fetch(t[f],{mode:"same-origin",credentials:"omit",signal:c});if(!r.ok)throw new Error("material");const o=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(c.aborted||o.width!==e||o.height!==e)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,e,e).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function Bf(t,e){const n=globalThis.location?.href??"http://127.0.0.1/",i=Ta.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Rf(i,lo,t)??await If(i,lo,t),s=new Sr(a,lo,lo,Ta.length);return s.wrapS=s.wrapT=ho,s.generateMipmaps=!0,s.minFilter=En,s.magFilter=Je,s.anisotropy=e,s.needsUpdate=!0,s}function Df(t,e,c,n,i=[0,0]){const a=t.domElement;let s,f=!1,r=e;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ae(...n.dir).normalize()}};let l=!1,u=!1,h=null,m=Array.isArray(i)?i:[0,0];function g(b){u||(r=b,!(f||!b?.near?.texture)&&(h?.dispose(),h=Uf(t,b.near.texture,m),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}g(e);async function x(){const b=s=new AbortController,{signal:y}=b,w=setTimeout(()=>b.abort(),14e3);try{const L=t.capabilities.getMaxAnisotropy?.()||1,S=await Bf(y,L);if(u||y.aborted)throw S.dispose(),new Error("aborted");o.scanDetail.value=S,o.scanReady.value=1,a.dataset.groundDetail=`${lo}x${Ta.length}`,c()}catch{!u&&!f&&s===b&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(w)}}function d(){s?.abort(),s=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,l&&delete a.dataset.groundDetail,l=!1}function p(){f=!0,d()}function v(){if(!(!f||u)){f=!1;try{g(r)}catch{h=null}c()}}return a.addEventListener?.("webglcontextlost",p),a.addEventListener?.("webglcontextrestored",v),{uniforms:o,setCast(b){m=Array.isArray(b)?b:[0,0]},updateAtlas(b){g(b)},consider(b){l||u||f||Math.abs(b.position.y)>260&&b.matrixWorld.elements[9]>.7||(l=!0,a.dataset.groundDetail="loading",x())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",p),a.removeEventListener?.("webglcontextrestored",v),r=null,d()}}}const Rs=`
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

 // 논(5)·밭 이랑(6): 배각 텐서의 반각 한 방향으로만 맞춘다.
 // 방향이 약한 곳은 등방 패치로 돌아가 줄무늬를 만들지 않는다.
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
  // [2026-12-21 주변환경 1차] B2-① 배각(dir2)의 반각 한 방향만. rotA·rotB 두 장을 겹치지 않는다. 탭 2→1.
  float theta = 0.5 * atan(dir2.y, dir2.x);
  float ct = cos(theta), st = sin(theta);
  mat2 rot = mat2(ct, st, -st, ct);
  vec3 sA = textureGrad(scanDetail, vec3(rot * p + vec2(0.13, 0.29) * layer, layer), rot * dx, rot * dy).rgb;
  vec3 aligned = vec3(sA.x - 0.5, (sA.yz - 0.5) * 2.0 * rot);
  float foot = max(length(dx), length(dy));
  float mipComp = 1.0 + 0.34 * smoothstep(0.0025, 0.020, foot) * (1.0 - smoothstep(0.07, 0.16, foot));
  aligned *= mipComp;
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

 float groundFinish(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint, out vec3 tint, bool parcelRows) {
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

  // A metre-wide filter can bleed grass back into the yard after its
  // aerial colour was corrected. Retain mapped cover and green peaks.
  float peakRatio = (photoSrgb.g - max(photoSrgb.r,photoSrgb.b)) / max(.20,photoSrgb.g);
  float spill = w4 * (1. - max(max(landHint.x,landHint.y),smoothstep(.028,.085,peakRatio)));
  float lightSurface = smoothstep(.40,.60,dot(photoSrgb,vec3(.2126,.7152,.0722)));
  w4 -= spill;
  w0 += spill * (1. - lightSurface);
  w1 += spill * lightSurface;

  // 상대 반사색만 보정한다. 포장은 중립, 흙·자갈은 따뜻하게.
  // [2026-12-21 주변환경 1차·총괄 검수] 청록은 앞 단계(roadCast)에서 이미 뺐으므로 녹색 피크 판정은 그대로 둔다 — 지도 농지로만 좁히면 실제 잔디밭 초록까지 꺼진다(site-ground-detail-7 시험).
  float greenPeak = smoothstep(0.012, 0.065, photoSrgb.g - max(photoSrgb.r, photoSrgb.b));
  float plants = max(greenPeak, max(landHint.x, landHint.y));
  tint = vec3(1.) + w2 * vec3(.16,-.03,-.20) + w3 * vec3(.03,0.,-.04)
       + plants * (w4 * vec3(-.13,.08,-.28) + (w5+w6) * vec3(.02,.05,-.26));
  // Only boost confirmed soil layers with a warm red-brown source. Do not turn dry fields green.
  float ochre=smoothstep(.035,.115,photoSrgb.r-photoSrgb.g)*smoothstep(.02,.095,photoSrgb.g-photoSrgb.b)
    *clamp(w2+landHint.y*(w5+w6),0.,1.);
  tint=mix(tint,vec3(1.29,.96,.67),ochre);
  tint /= dot(tint,vec3(.2126,.7152,.0722));

  // The cover shader already supplies one row axis per agricultural
  // parcel. Retain crop colours but use soil microrelief underneath:
  // a second directional atlas creates crossed rows at walking height.
  if(parcelRows){
    w2 += w5 + w6;
    w5 = 0.0;
    w6 = 0.0;
  }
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
  return 1.0 + (detailAcc.x * 1.05 + deltaShade * 0.52)*(1.+.24*ochre);
 }

 float computeGroundGrain(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint) {
  vec3 tint;
  return groundFinish(en,uvN,photoSrgb,landHint,tint,false);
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
`;async function Ef(t){const e="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:c},n]=await Promise.all([tr(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(e,{signal:t,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||t.aborted)return null;const i=await n.arrayBuffer();if(t.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:r}=new c().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Dn(a,s,f,ii,r);return o.colorSpace=kr,o.wrapS=ho,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=En,o.magFilter=Je,o.needsUpdate=!0,new po({side:hi,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Is(t,e){return!!t&&!!e&&(!e.day||e.day==="now")&&!e.night&&(e.weather??"clear")==="clear"&&Number.isFinite(t.alt)&&t.alt>0&&t.alt<90&&t.dir?.length===3&&[t.dir[0],t.dir[1],t.dir[2]].every(Number.isFinite)&&t.dir[1]>0&&Math.hypot(t.dir[0],t.dir[2])>0}function Hf({skyScene:t,renderer:e,wake:c}){const n=t?.children.find(p=>p.isMesh&&p.geometry?.type==="SphereGeometry"),i=e?.domElement;let a=0,s=null,f=null,r=null,o=null,l,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function m(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",m);function g(){if(!r){const p=o=new AbortController;l=setTimeout(()=>p.abort(),12e3),r=Ef(p.signal).then(v=>v&&(u||p.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(l))}return r}async function x(p,v=p){const b=s?.uniforms??n?.material?.uniforms,y=b?.night?.value||(b?.cover?.value??0)>.5;if(u||y||!n||i?.dataset?.aerial!=="active"||!Is(p,v))return h(),!1;const w=++a,L=n.material,S=f||await g();if(!S||u||w!==a||i.dataset.aerial!=="active"||n.material!==L||!Is(p,v))return!1;L!==S&&(s=L);const M=S.uniforms;return M.horizon.value.copy(s.uniforms?.horizon?.value??new ee(12374749)),M.yaw.value=609.5/1024-Math.atan2(p.dir[2],p.dir[0])/(2*Math.PI),M.targetAlt.value=p.alt*Math.PI/180,n.material=S,c?.(),!0}function d(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",m),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=o=null)}return{show:x,pause:h,dispose:d}}const Bs=[60,80],_o=`smoothstep(${Bs[0]}.,${Bs[1]}.,length(blendView))`,wa=new WeakMap;function Ti(t){return wa.has(t)||wa.set(t,{value:0}),wa.get(t)}function Ds(t,e=0){Ti(t).value=Number.isFinite(e)&&e>=40&&e<=70?e:0}function _f(t,e,c,n,i){const a=new Map;function s(r){const o=e?.__neoTexCache?.near,l=r?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=l.clone(),h=r.geometry.parameters,m=r.position,g=({position:x})=>new Ae((x.x-m.x)/h.width,(x.z-m.z)/h.height,Math.max(x.y,2)/h.width);u.color.setHex(n?11780828:c==="rain"?7702166:c==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(x,d){l.onBeforeCompile.call(this,x,d),x.uniforms.yardAerialRadius=Ti(t),x.vertexShader=`varying vec3 blendView;
`+x.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(x.uniforms.yardKey={value:g(i[0])},x.uniforms.yardFill={value:g(i[1])},x.uniforms.yardRatio={value:new cn(1,h.height/h.width)}),x.fragmentShader=x.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${_o};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=l),u.dispose()})}for(const r of t.children)s(r);const f=r=>s(r.child);return t.addEventListener("childadded",f),()=>{t.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const Wa=Math.PI/180,Nf=2*Math.PI*6378137,Vf=Math.atan(Math.sinh(Math.PI))/Wa,Tf=19,Wf=(t,e)=>(t%e+e)%e,xn=t=>({mode:"base",reason:t,near:[],far:[],tiles:[]});function Gf(t,e){const c=2**e;return{n:c,step:t.metres/c,x:t.x*c,y:t.y*c}}function Of(t,e,c){const{c:n,s:i}=t;return[-e*n+c*i,-e*i-c*n]}function Wi(t,e){return!!t&&!!e&&t.z===e.z&&t.x===e.x&&t.y===e.y}function Qf(t,e){return Wi(t,e)?[0,0,1]:!e||e.z!==t.z-1||e.x!==Math.floor(t.x/2)||e.y!==Math.floor(t.y/2)?null:[t.x%2/2,t.y%2/2,.5]}function Gi(t,e,[c,n,i]){return{...t,source:{z:e.z,x:e.x,y:e.y},uv:[[c,n],[c+i,n],[c+i,n+i],[c,n+i]]}}function Es(t,e,c,n,i){const{x:a,y:s,n:f,step:r}=Gf(t,e),o=n/r,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),m=Math.min(f,Math.ceil(s+o)),g=u-l,x=m-h;if(g<1||x<1||g>f||g*x>i)return null;const d=(b,y)=>Of(t,(b-a)*r,(s-y)*r),p=[];for(let b=h;b<m;b++)for(let y=l;y<u;y++){const w={z:e,x:Wf(y,f),y:b},L=[d(y,b),d(y+1,b),d(y+1,b+1),d(y,b+1)];p.push(Gi({tile:w,col:y-l,row:b-h,inner:c,outer:n,corners:L},w,[0,0,1]))}const v={z:e,columns:g,rows:x,metresPerTile:r,west:(l-a)*r,north:(s-h)*r,corners:[d(l,h),d(u,h),d(u,m),d(l,m)]};return{cells:p,bounds:v}}function Zf(t={}){const{origin:e,offset:c=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=t||{},{longitude:r,latitude:o}=e||{};if(!Array.isArray(c)||c.length!==2||![r,o,n,i,a,...c].every(Number.isFinite)||Math.abs(r)>180||Math.abs(o)>Vf||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return xn("invalid");const l=o*Wa,u=n%360*Wa,h=Nf*Math.cos(l),m={metres:h,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+c[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-c[1]/h};if(Math.abs(c[0])>h/2||a>=h/2||m.y-a/h<0||m.y+a/h>1)return xn("extent");const g=Es(m,Tf,0,i,f);if(!g)return xn("budget");const x=g.cells;for(let d=s;d>=16;d--){const p=Es(m,d,i,a,f-x.length);if(!p)continue;const v=p.cells;return{mode:"aerial",reason:null,frame:m,nearRadius:i,farRadius:a,farZoom:d,near:x,far:v,nearGrid:g.bounds,farGrid:p.bounds,tiles:[...x,...v].map(b=>b.tile)}}return xn("budget")}function qf(t,e){if(t?.mode!=="aerial")return xn(t?.reason||"invalid");const c=e?.tiles;if(!Array.isArray(c)||c.length!==t.tiles.length)return xn("incomplete");const n=[...t.near,...t.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=c[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return xn("missing");if(!Wi(s.tile,f.tile))return xn("mismatch");const r=Qf(s.tile,f.source);if(!r)return xn("mismatch");i.push(Gi(s,f.source,r))}return{...t,near:i.slice(0,t.near.length),far:i.slice(t.near.length)}}function Xf(t){if(!Number.isInteger(t)||t<0||!Number.isSafeInteger(2**t))throw new RangeError("Invalid zoom");return 2**t}function Kf({z:t,x:e,y:c}){const n=Xf(t);if(![e,c].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:t,x:e,y:c}}const mn=({z:t,x:e,y:c})=>[t,c,e].join("/"),Mo=({z:t,x:e,y:c})=>({z:t-1,x:Math.floor(e/2),y:Math.floor(c/2)});function aa(t){try{t?.close()}catch{return!1}}async function Yf(t,e,c,n){const i=await e(t,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await c(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(aa(f),null):f}function $f(t,e,c){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){aa(o);return}a=!0,clearTimeout(r),c.delete(f),n(o)}function f(){s(null),i.abort()}const r=setTimeout(f,e.timeoutMs);c.add(f),Yf(t,e.fetchImpl,e.decode,i.signal).then(s,()=>s(null))})}function Jf(t,e,c){c.users++;const n=t.z!==e.z,i=c.image.width/(n?2:1),a=c.image.height/(n?2:1);let s=!1;return{tile:t,source:e,sw:i,sh:a,sx:n?t.x%2*i:0,sy:n?t.y%2*a:0,get bitmap(){return s?null:c.image},release(){s||(s=!0,--c.users===0&&(aa(c.image),c.image=null))}}}function t0({urlFor:t,fetchImpl:e,decode:c=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:e,decode:c,timeoutMs:n},s=new Set;let f=0;function r(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,m){return new Promise((g,x)=>{function d(){s.delete(p),g(null)}function p(){m.delete(d),f++,h().then(g,x).finally(()=>{f--,r()})}s.add(p),m.add(d),r()})}async function l(h,{signal:m,requireComplete:g=!1}={}){const x=Array.from(h,Kf),d=new Set;let p=!1;const v=new Map,b=new Map,y=()=>{for(const k of d)k();d.clear()};function w(){if(m?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function L(k,A){if(!t||!e||m?.aborted)return null;let C;try{C=t({...k,path:mn(k)})}catch{return null}if(!C)return null;for(let j=0;j<A&&!p&&!m?.aborted;j++){const z=await $f(C,a,d);if(z)return{image:z,users:0}}return null}async function S(k){const A=Mo(k),C=mn(A);return v.has(C)||v.set(C,o(()=>L(A,1),d).then(j=>(b.set(C,j),j))),v.get(C)}async function M(k,A,C=!1){const j=[];for(const U of k){const _=mn(U);b.has(_)||(b.set(_,null),j.push(U))}let z=0;async function R(){for(;z<j.length&&!p&&!m?.aborted;){const U=j[z++],_=await o(()=>L(U,A),d);b.set(mn(U),_),C&&!_&&!p&&!m?.aborted&&(!U.z||!await S(U))&&(p=!0,y())}}await Promise.all(Array.from({length:Math.min(i,j.length)},R)),w()}w(),m?.addEventListener("abort",y,{once:!0});try{const k=new Set(x.map(mn)),A=g&&!x.some(z=>z.z>0&&k.has(mn(Mo(z))));if(await M(x,3,A),p)return{tiles:x.map(()=>null),release(){}};const C=x.filter(z=>z.z>0&&!b.get(mn(z)));C.length&&await M(C.map(Mo),1),w();const j=x.map(z=>{const R=b.get(mn(z))||!z.z?z:Mo(z),U=b.get(mn(R));return U?Jf(z,R,U):null});return{tiles:j,release(){for(const z of j)z?.release()}}}finally{m?.removeEventListener("abort",y);for(const k of b.values())k&&!k.users&&aa(k.image);b.clear()}}async function u(h,m){return(await l([h],m)).tiles[0]}return{loadTile:u,loadTiles:l}}const e0=t0({urlFor:({path:t})=>gr({path:t}),fetchImpl:(...t)=>globalThis.fetch(...t)}),Tn=256;function So(t){if(t?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function n0(t){const e=[];function c(){t?.removeEventListener("abort",c);for(const n of e.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:e,dispose:c}}function o0(t,e,c,n=.35){const i=new Uint8ClampedArray(t),a=e*4,s=1+4*n;for(let f=1;f<c-1;f++)for(let r=1;r<e-1;r++){const o=f*a+r*4;for(let l=0;l<3;l++){const u=o+l;t[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return t}function Hs(t,e,c,n,[i,a],s,f=!1){const r=document.createElement("canvas");r.width=t.columns*Tn,r.height=t.rows*Tn;try{const o=r.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let m=0;m<e.length;m++){const{col:g,row:x}=e[m],{bitmap:d,sx:p,sy:v,sw:b,sh:y}=c[n+m];o.drawImage(d,p,v,b,y,g*Tn,x*Tn,Tn,Tn)}if(f){const m=o.getImageData(0,0,r.width,r.height);o0(m.data,r.width,r.height),o.putImageData(m,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new uo(r);s.push(l),l.colorSpace=mo,l.flipY=!1;const u=t.west+i,h=t.north+a;return{texture:l,west:u,north:h,east:u+t.columns*t.metresPerTile,south:h-t.rows*t.metresPerTile}}catch(o){throw r.width=r.height=0,o}}async function a0({pin:t,offset:e=[0,0],bearing:c=180,signal:n}={}){if(So(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Zf({origin:t,offset:e,bearing:c,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...e],{textures:s,dispose:f}=n0(n);let r,o=!1;try{r=await e0.loadTiles(i.tiles,{signal:n,requireComplete:!0}),So(n);const l=qf(i,r);if(l.mode!=="aerial")return null;const u=Hs(l.nearGrid,l.near,r.tiles,0,a,s,!0),h=Hs(l.farGrid,l.far,r.tiles,l.near.length,a,s);return So(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if(So(n),l?.name==="AbortError")throw l;return null}finally{r?.release(),o||f()}}const _s=3;function s0({radius:t=50,w:e,d:c,offset:n=[0,0],bearing:i=180}){if(![t,e,c,i,...n].every(Number.isFinite)||n.length!==2||e<=0||c<=0||t<40||t>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:t,inner:t-_s,outer:t+_s,x:e/2,z:c/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function i0(t,e){if(t?.complete!==!0)throw Error("incomplete atlas");const c=!!(t.near||t.far),n=c?t.near:t,i=c?t.far:t;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(e.east-i.west,i.east-e.east,e.north-i.south,i.north-e.north)<e.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function r0(t,{near:e,far:c}){const n=i=>new An(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new cn(t.x,t.z)},blendGrid:{value:new An(t.c,t.s,t.east,t.north)},blendNearBounds:{value:n(e)},blendFarBounds:{value:n(c)},blendRange:{value:new cn(t.inner,t.outer)},blendNear:{value:e.texture},blendFar:{value:c.texture}}}function ko(t,e,c){const n=t.indexOf(e);if(n<0||t.indexOf(e,n+1)>=0)throw Error("unsupported shader");return t.replace(e,e+`
`+c)}function l0(t,e,c){const n=t.clone(),i=e==="ground"&&!!c.hallBoxes,a=!!c.scanReady&&["road","parking","ground","cover"].includes(e);return n.userData={...t.userData},n.customProgramCacheKey=()=>t.customProgramCacheKey()+"|grid-blend-v18:"+e+a+i,n.onBeforeCompile=function(s,f){if(t.onBeforeCompile.call(this,s,f),(e==="cover"||e==="parking")&&!s.fragmentShader.includes("주변환경 1차")&&s.fragmentShader.includes("#include <color_fragment>")&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${Bi};`)),i&&Object.assign(s.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new An(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(s.uniforms,c),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+ko(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),e==="road"||e==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Rs:""}
   `+ko(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${_o};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${e==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(e==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+ko(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${_o});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Rs:""}
   ${i?Pl:`uniform vec2 roadCast;
`}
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
  `+ko(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${_o};
     // 항공사진은 가까운 곳에서도 그대로 보인다(사장님 2026-12-17 「푸르딩딩하게 뭉개진거」).
     // 예전엔 카메라 60~80m 안에서 사진을 끄고 7m 크기로 흐린 색(밉 4.6)만 써서 큰 네모 모자이크가 났다.
     // 사진을 끄는 곳은 우리 건물 바닥 둘레 2.5m 뿐이다. 지도 녹지·주차장 면(cover)도 같다.
     float siteFar=${e==="ground"||e==="cover"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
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
     ${e==="ground"&&s.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${e==="ground"&&s.fragmentShader.includes("float mappedSand=0.;")?`
      // Keep the aerial footprint but restore fine sand relief at walking height.
      float sandDetail=mappedSand*(1.-smoothstep(18.,70.,length(blendView)));
      fBlend*=1.-.57*sandDetail;
     `:""}
     vec3 photoSrgb=linearToOutputTexel(sampleBlend).rgb;
     // [2026-12-21 주변환경 1차] B1-② 청록 중화는 40~65m에서 0이 되지 않는다. 원경은 약 0.34까지 남긴다.
     vec3 photoRaw=photoSrgb;
     float farKeep=mix(1.,.34,smoothstep(48.,640.,length(blendView)));
     photoSrgb.g=clamp(photoSrgb.g-roadCast.x*farKeep,0.,1.);
     photoSrgb.b=clamp(photoSrgb.b-(roadCast.x-roadCast.y)*farKeep,0.,1.);
     ${i?`
     float paintHint;
     float yardGround=detailBlend;
     ${s.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     // [2026-12-22 주변환경 5a-4] 저해상도 덩어리 지도를 선형 보간으로 읽어 매끄럽게 누르고 횡단보도·정지선·주차선은 수정 전 밝기를 그대로 유지한다.
     float blobMapVal=0.,blobWeight=0.,paintLift=0.;
     vec3 paveSrgb=photoSrgb;
     vec2 castFull=vec2(roadCast.x,roadCast.x-roadCast.y);
     vec2 castShift=castFull*farKeep;
     yardApplyBlob(enBlend,photoSrgb,castFull*(1.-farKeep),blendView,yardGround,blobMapVal,blobWeight,paveSrgb);
     // 맞추기는 보정 전 색(눌린 흰 얼룩 자리도 주변 포장 색과 같은 청록 중화를 받도록 rawForHint 에 반영).
     vec3 rawForHint=blobWeight>.001?mix(photoRaw,vec3(paveSrgb.r,clamp(paveSrgb.g+castShift.x,0.,1.),clamp(paveSrgb.b+castShift.y,0.,1.)),blobWeight):photoRaw;
     float yardMix=pavementHint(enBlend,rawForHint,blendView,paintHint)*yardGround;
     paintHint*=1.-smoothstep(.06,.32,blobMapVal);
     // Use the local average of the same aerial image. Do not infer a
     // crosswalk from white pixels or draw new markings on the parcel.
     if(paintHint*yardGround>.001){
      vec3 coarse=linearToOutputTexel(textureLod(blendNear,uvN,2.)).rgb;
      float edge=dot(photoRaw-coarse,vec3(.2126,.7152,.0722));
      paintLift=smoothstep(.025,.19,edge)*.456*paintHint*yardGround;
      photoSrgb=mix(photoSrgb,max(photoSrgb,vec3(.96)),paintLift);
     }
     if(blobWeight>.001){
      photoSrgb=mix(photoSrgb,paveSrgb,blobWeight);
     }
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${e==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     // [2026-12-21 주변환경 1차] B2-① 항공사진이 보이면(fBlend>=0.55) 인조 이랑을 끈다. 한 방향만 남긴다.
     if(enKind.z>1.5 && fBlend<0.55){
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

      vec2 landHint=${e==="ground"&&s.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":e==="cover"&&s.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,photoSrgb,landHint,tint,
        ${e==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"});
      // [2026-12-21 주변환경 1차] B1-② 재질 당김도 40~65m에서 끊지 않는다. 청록 빼기는 위의 farKeep.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*farKeep;
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      // [2026-12-21 주변환경 1차] B1-② 지도 수면은 별도 메쉬. 이 바닥에서 파랑을 보호하지 않는다.
      float strength=mix(.30,.86,teal)*(1.-smoothstep(.68,.88,y));
      // [2026-12-22 주변환경 5a] 눌린 흰 얼룩 자리는 가중치 맵의 옛 흰색 분류가 흙·자갈 포장 톤을 회색으로 탈색하지 않게 하고 바닥 골재 결은 그대로 살린다.
      float amount=nearWeight*closeMix*strength*scanWeightsReady${i?"*(1.-blobWeight)":""};
      // 답의 청회색 수면은 건조한 고랑과 녹색 보정을 억제한다. 물을 새로 만들지 않는다.
      ${e==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
      if(enKind.z>2.5&&enKind.z<3.5){
        float flood=smoothstep(.035,.115,photoSrgb.b-photoSrgb.r)
          *(1.-smoothstep(.04,.12,abs(photoSrgb.g-photoSrgb.b)))*smoothstep(.17,.36,y);
        grain=mix(grain,1.,flood*.88);
        amount*=1.-flood;
      }`:""}
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${i?"grain=mix(grain,1.,.72*paintLift);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function c0({ground:t,group:e,options:c,atlas:n,detail:i,verify:a}){const s=s0(c);if(!t?.isMesh||!e?.isGroup||!t.userData.reviewGround)throw Error("no existing surface");const f=i0(n,s),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ae(.49,.72,.49)}}:null,o={...r0(s,f),...r,...i?.uniforms},l=[],u=Array.isArray(c.roadCast)?c.roadCast:Ka(f.near,c.yardRoads,c.offset||[0,0]);o.roadCast={value:new cn(u[0]||0,u[1]||0)};let h=null;if(c.yards?.length){const p=c.yards.map(y=>new An(...y));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const v=Ul(c.yardEdges,c.offset||[0,0]),b=v.map(y=>new An(...y));for(;b.length<8;)b.push(new An(1e4,1e4,0,0));o.yardEdges={value:b},h=zl(f.near,{hallBoxes:c.yards.slice(0,8),yardEdges:v,roadCast:u}),o.yardBlobMap={value:h?.texture??null},o.yardBlobBounds={value:h?.boundsVector??new An(0,0,0,0)},o.yardBlobReady={value:h?1:0}}const m=t.onBeforeRender;let g=!1;function x(){if(!g){g=!0,h?.dispose(),h=null,t.onBeforeRender=m;for(const{mesh:p,material:v,mat:b}of l)p.material===b&&(p===t&&(v.map=b.map),p.material=v),b.dispose()}}function d(p,v){const{material:b}=p;if(Array.isArray(b)||p.isInstancedMesh)throw Error("unsupported surface");const y=l0(b,v,o);l.push({mesh:p,material:b,mat:y})}try{d(t,"ground"),e.traverse(p=>{if(!p.isMesh)return;const v=p.geometry.attributes;if(v.roadInfo)d(p,"road");else if(v.parking)d(p,"parking");else{if(v.edge)return;v.cover?d(p,"cover"):p.name==="지도 해변"?d(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&d(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(t.onBeforeRender=function(p,v,b,...y){m?.call(this,p,v,b,...y),i.consider(b)}),{restore:x}}catch(p){throw x(),p}}let Ns="";function f0(t,e,c,n){return[n&&t?.getShaderInfoLog?.(n),c&&t?.getShaderInfoLog?.(c),e&&t?.getProgramInfoLog?.(e)].map(a=>(a||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function u0(t,e,c){const n=t.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new ui(2,2),a=t.getRenderTarget(),s=t.debug,f=s.onShaderError,r=s.checkShaderErrors;let o=!0;try{return s.onShaderError=(l,u,h,m)=>{o=!1,Ns=f0(l,u,h,m)},s.checkShaderErrors=!0,t.setRenderTarget(i),t.render(e,c),o||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",Ns),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{t.setRenderTarget(a),s.checkShaderErrors=r,s.onShaderError=f,i.dispose()}}function Lo(t=180){const n=Math.PI/180,i=(135-t)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function h0(t){return(t.buildings||[]).filter(c=>Number(c.height)>=40).length>=3||!t.buildings?.length?40:50}const Ao=new WeakMap;function d0(t,e,c){let n=Ao.get(t);if(n?.key!==e){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=a0({...c,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:e,controller:a,pending:f},Ao.set(t,n)}const i=n.owner={};return{key:e,pending:n.pending,release(){n.owner!==i||Ao.get(t)!==n||(Ao.delete(t),n.controller.abort())}}}function p0({scene:t,skyScene:e,camera:c,renderer:n,w:i,d:a},s,f){const r=n.domElement;let o,l,u,h,m,g=0;function x(M){!r?.dataset||r.dataset.aerial===M||(r.dataset.aerial=M,r.dispatchEvent(new Event("neo-aerial")))}function d(){m?.dispose(),m=null,o?.release(),o=null}let p;function v(M,k,A,C,j){try{M.nature=Cf({...k,w:i,d:a,level:A.level,atlas:j,renderer:n,sun:C,layout:A}),M.nature&&t.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const z=hf({...k,nearPoles:M.nature?.poleEnds,w:i,d:a,level:A.level,atlas:j,renderer:n,sun:C});z&&(z.group.name="site-horizon-belt",t.add(z.group),M.horizon=z)}catch{M.horizon=null}}function b(){p?.nature?.dispose(),p?.horizon?.dispose(),p=null}function y(M,k){b(),!(!M?.data||!k||M.regional||l)&&(p={},v(p,M,k,M.sun))}function w(){b(),++g,Ds(t),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),x("off")}function L(){w(),h?.dispose(),h=null,u=null,m?.dispose(),m=null;const M=o;o=null,M&&queueMicrotask(M.release)}function S(M,k,A){b();const{pin:C,offset:j=[0,0],bearing:z=180,data:R}=M;if(!k||!R||!C||M.regional||!is(globalThis.location)){L(),y(M,k);return}if(u===M){y(M,k),x("fallback");return}u=null;const U=[C.latitude,C.longitude,...j].join("/"),_=++g;U!==o?.key&&(d(),o=d0(r,U,{pin:C,offset:j,bearing:z})),x("loading"),o.pending.then(V=>{if(_===g){try{if(!V||!is(globalThis.location)){u=M,d(),y(M,k),x("fallback"),f();return}const E=n.capabilities.getMaxAnisotropy?.()||1;for(const q of[V.near?.texture,V.far?.texture])q&&q.anisotropy!==E&&(q.anisotropy=E,q.needsUpdate=!0);const X={w:i,d:a,bearing:z,offset:j,radius:h0(R),yardEdges:R.walkFronts,yardRoads:R.roads,yards:bl(R.buildings,j)};X.roadCast=Ka(V.near,R.roads,j);const H=!M.day||M.day==="now"?Lo(z):M.sun;m?(m.setCast?.(X.roadCast),m.updateAtlas?.(V)):m=Df(n,V,f,H?.dir?H:Lo(z),X.roadCast),H?.dir&&m.uniforms.scanLight.value.set(...H.dir).normalize(),l={layer:c0({ground:s,group:k.group,options:X,atlas:V,detail:m,verify:()=>u0(n,t,c)}),layout:k},v(l,M,k,H,V),k.setAerial(!0,V,X.roadCast),Ds(t,X.radius),(!M.day||M.day==="now")&&A(Lo(z)),x("active"),h??=Hf({skyScene:e,renderer:n,wake:f}),h.show(Lo(z),M).catch(()=>h?.pause())}catch{const E=!!l;L(),u=M,E&&A(M.sun),y(M,k),x("fallback")}f()}})}return{pause:w,show:S,showVector:y,dispose:L}}const co={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Vs={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function m0(t,e){const c=new AbortController,{signal:n}=c,i={url:t,texture:null,dispose(){c.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(t,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,e?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const r=new zr(f);r.flipY=!1,r.colorSpace=mo,r.wrapS=ho,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const Ma={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function g0(t){return()=>(t=t*16807%2147483647)/2147483647}function x0(t){const e=Uint8Array.from({length:16384},()=>t()*256),c=new Dn(e,128,128,fi);return c.wrapS=c.wrapT=ho,c.generateMipmaps=!0,c.magFilter=Je,c.minFilter=En,c.needsUpdate=!0,c}const Oi=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function v0({profile:t,weather:e,night:c,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:r,join:o}){return new po({side:hi,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:c},cover:{value:t.clouds},lightDir:{value:r},sky:{value:c?new ee(529970):new ee(n.sky).lerp(s.value,t.clouds*.83)},autumn:{value:n===co.autumn},photoWeight:{value:i||e==="fog"?0:e==="rain"||e==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Oi}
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
      }`})}function b0(t,e,c,n){const i=t.material,a=t.material=i.clone();return a.blending=Ar,a.blendSrcAlpha=Cr,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=e,s.uniforms.siteGrain=c,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,t.material=i,a.dispose()}}function y0({w:t,d:e,h:c,size:n,weather:i,night:a,grain:s,haze:f,time:r}){const o=new Ie(new Kn(n*14,n*14),new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:r,height:{value:c},size:{value:n},halfSize:{value:new cn(t/2,e/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Oi}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(t/2,.039,e/2),o}function w0({size:t,w:e,d:c,h:n,weather:i,random:a,time:s,renderer:f,night:r}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let d=0;d<u;d++){const p=d*l*3;h[p]=a()-.5,h[p+1]=a(),h[p+2]=a()-.5,o||h.copyWithin(p+3,p,p+3)}const m=new Ee;m.setAttribute("position",new $n(h,3));const g=new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:r},size:{value:t},room:{value:new Ae(e/2+.35,n+.45,c/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),x=o?new Pr(m,g):new jr(m,g);return x.name=o?"site-snow":"site-rain",x.position.set(e/2,0,c/2),x.renderOrder=6,x.frustumCulled=!1,x}function M0(t){const e=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(t(),.83)*45,a=t()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+t()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||e.set([r,r,r,255],((f+o)*96+s+l)*4)}const c=new Dn(e,96,96);return c.generateMipmaps=!0,c.magFilter=Je,c.minFilter=En,c.needsUpdate=!0,c}function S0({group:t,w:e,d:c,size:n,season:i,random:a,weather:s},f,r){const o=di.clamp(n*.5,10,19)+6.5,l=i===co.winter;for(const u of[-1,0,1]){const h=new Yn;h.name="site-trees",h.position.set(e/2+u*(e/2+o),0,u?c/2:c+o),h.rotation.y=u*Math.PI/2,t.add(h),f.push({line:h,side:u});const m=(u?c:e)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(m/5.8))),x=new Gn(new Ua(.64,1,1,6),new In({color:6508610}),g*9),d=new Gn(new Ua(1,1,.085,16),new In({color:s==="snow"?14213869:6577746}),g),p=new Gn(new Kn,new In({map:r,alphaTest:.43,side:yn}),g*99),v=new Gn(new Kn(5,5),new po({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);v.renderOrder=2,h.add(x,d,p,v);const b=new Xa,y=new Ae(0,1,0),w=new ee,L=(S,M,k,A)=>{const C=k.clone().sub(M);b.position.lerpVectors(M,k,.5),b.scale.set(A,C.length(),A),b.quaternion.setFromUnitVectors(y,C.normalize()),b.updateMatrix(),x.setMatrixAt(S,b.matrix)};for(let S=0;S<g;S++){const M=m*((S+.38+a()*.24)/g-.5),k=a()*3.1,A=3.9+a()*2.7,C=new Ae(M,0,k),j=i.leaves[(S+u+1)%i.leaves.length];b.position.set(M,.043,k),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),d.setMatrixAt(S,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),v.setMatrixAt(S,b.matrix),L(9*S,C,new Ae(M,A*.93,k),A*.018);for(let z=0;z<9;z++){const R=z*2.4+M,U=.45+z*.062,_=A*(l?(1-U)*.29:(1-U)*.41),V=new Ae(M+_*Math.cos(R),A*U,k+_*Math.sin(R));z<8&&L(9*S+z+1,new Ae(M,A*(U-.21),k),V,A*.006);for(let E=0;E<11;E++){b.position.copy(V),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,E*1.76,a()-.5);const X=A*(.19+a()*.13)*(l?1.3-U*.84:1);b.scale.set(X,X*(l?.75:1),1),b.updateMatrix();const H=S*99+z*11+E;p.setMatrixAt(H,b.matrix),w.setHex(j).multiplyScalar(.69+a()*.46+U*.31),s==="snow"&&w.lerp(new ee(15134450),E%3===0?.47:.12),p.setColorAt(H,w)}}}}}function k0({scene:t,skyScene:e,camera:c,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:r}){const o=t.userData.__neoBounds?.topH||s||4,l=Math.max(i,a,o,8),u=e?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=t.children.find(S=>S.userData.reviewGround),m=h?.material,g=t.children.find(S=>S.material?.isShadowMaterial)?.material,x={value:0};let d=null,p=0,v=null;function b(){v?.dispose(),v=null}function y(){if(!d)return;const{group:S,sky:M,original:k,lights:A,grain:C,foliage:j}=d;t.remove(S),t.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),m&&m.color.copy(k.ground),g&&(g.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:z,color:R,intensity:U}of A)z.color.copy(R),z.intensity=U;S.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.material?.dispose(),z.geometry?.dispose()}),M?.dispose(),C.value.dispose(),j?.dispose(),d=null}function w(S){if(!d)return!1;const{animated:M,original:k,sky:A,sides:C}=d,j=v?.texture,z=j&&A&&!A.uniforms.strip.value;if(A&&(A.uniforms.photo.value=j||k.sky.map,A.uniforms.withPhoto.value=!!k.sky.map,A.uniforms.strip.value=!!j),c){const R=c.position,U=R.x-i/2,_=R.z-a/2,V=Math.hypot(U,R.y-o*.4,_);if(k.resetPaving&&!d.mapped&&(d.join.value=Math.min(.087,Math.abs(R.y)/(l*5.75))),n&&d.darkMap){const E=di.smoothstep(V/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*E)}t.fog.near=Math.max(l*.06,V-l*.89),t.fog.far=t.fog.near+d.range*Math.max(l,d.minSpan);for(const{line:E,side:X}of C)E.visible=R.y>o+9||(X?X*U:_)<Math.hypot(U,_)*.25}if(M){const R=performance.now();x.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(R-p)/1e3)),p=R}return M||!!z}function L(S){if(y(),!S){v&&queueMicrotask(()=>{d||b()});return}const{weather:M="clear",night:k=!1,mapped:A=!1}=S,C=Object.hasOwn(Ma,M)?Ma[M]:Ma.clear,j=Object.hasOwn(co,S.season)?co[S.season]:co.summer,z=g0(32873),R=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,U={sky:u?.material,fog:t.fog,ground:m?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},_=[f,r].filter(Boolean).map(vt=>({light:vt,color:vt.color.clone(),intensity:vt.intensity})),V=f?f.position.clone().sub(f.target.position).normalize():new Ae(.5,.8,-.3).normalize(),E=new Yn,X=[];E.name="site-atmosphere";const H={value:x0(z)},N={value:new ee(gi(M,k))},q=N.value.clone();if(!A&&M!=="fog"){const vt=k?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;q.lerp(new ee(vt),.89)}const lt={value:0};!A&&M!=="fog"&&u&&m?.isMeshBasicMaterial&&c&&(U.resetPaving=b0(h,lt,H,M==="snow"));const nt={size:l,w:i,d:a,h:o,season:j,profile:C,weather:M,night:k,mapped:A,group:E,renderer:n,random:z,time:x,grain:H,haze:N,horizon:q,lightDir:V,join:lt},ft=u?v0(nt):null,bt=ft&&!k&&!A&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Vs,S.season)?Vs[S.season]:null;(v?.url||null)!==bt&&(b(),bt&&(v=m0(bt,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const wt=A||bt?null:M0(z),ht=S.data?.distantBuildings?.length?M==="clear"?91:104:42;d={original:U,group:E,sky:ft,mapped:A,darkMap:k&&A,grain:H,foliage:wt,lights:_,sides:X,join:lt,range:C.range,animated:R,minSpan:M==="fog"?10:A?ht:17},u&&(u.material=ft),t.fog=new Lr(q,0,l*C.range),n&&(n.toneMappingExposure=U.exposure*(k?.205:M==="rain"?.73:1)),d.relight=()=>{f&&V.copy(f.position).sub(f.target.position).normalize();for(const{light:vt}of _)vt.intensity*=k?.52:C.sunlight,vt.color.lerp(new ee(k?9418736:j.sun),k?1:.55)},d.relight(),m&&h.material.color.multiply(new ee(k?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),g&&(g.opacity*=k?.44:C.sunlight),wt&&S0(nt,X,wt);const Pt=[];if(k){const vt=Math.max(9,Math.min(35,l*.86)),et=new ls(16766639,vt*vt*3.42,vt*3.6,2);et.position.set(i*.72,o*1.45,-vt);const Mt=new ls(9812976,vt*vt*1.9,vt*3.6,2);Mt.position.set(-vt*1.1,o*1.55,a*.91),A&&(et.position.set(i*.76+vt*.25,o*1.6,-vt*.8),Mt.position.set(-vt*.76,o*1.68,a+vt*.63),et.intensity*=1.58,Mt.intensity*=2.12),Pt.push(et,Mt),E.add(et,Mt)}A&&(U.resetPaving=_f(t,n,M,k,Pt)),(M==="rain"||M==="snow")&&E.add(y0(nt)),(M==="rain"||M==="snow")&&E.add(w0(nt)),E.traverse(vt=>{vt.userData.siteBackdrop=!0,vt.userData.__noGtao=!0}),t.add(E),p=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:L,update:w,relight:()=>d?.relight(),get grain(){return d?.grain.value},dispose(){y(),b()}}}const Ts={sorentoMQ4:[5,"fork"],sportageNQ5:[5,"swept"],santafeMX5:[4,"blade"],grandeurGN7:[10,"fork"],avanteCN7:[5,"blade"],carnivalKA4:[6,"swept"],rayTAM:[4,"fork"],morningJA:[8,"blade"],soulSK3:[5,"fan"],stariaUS4:[6,"fan"],porter2:[6,"steel"],porter2Box:[6,"steel"]};function L0(t,e){const[c,n]=Ts[e]||Ts.sorentoMQ4,i=Math.PI*2,a="#14171d",s="#2c313c",f="#7a8090",r="#eef0f4",o=(d,...p)=>(p.forEach((v,b)=>d.addColorStop(b/(p.length-1),v)),d);function l(d,p,v=0,b=0){t.beginPath(),t.arc(v,b,d,0,i),t.fillStyle=p,t.fill()}function u(d,p,v=1){t.beginPath(),t.arc(0,0,d,0,i),t.strokeStyle=p,t.lineWidth=v,t.stroke()}function h(d,p){t.save();for(let v=0;v<d;v++)p(),t.rotate(i/d);t.restore()}function m(d,p){const v=new Path2D(d);t.fillStyle=p,t.fill(v)}t.save(),t.translate(80,80),l(80,o(t.createRadialGradient(0,0,54,0,0,80),a,s,a,s,a,"black")),u(61,a,1.5),u(72,"rgba(255,255,255,.055)",1.2),h(68,()=>{t.fillStyle="rgba(0,0,0,.35)",t.fillRect(-1,-79,2,4)});const g=o(t.createLinearGradient(-47,-32,41,38),f,r,"#9aa0ab",s,"#c3c8d2",r,f);l(56,g),l(53,a),u(51,f),l(42,o(t.createLinearGradient(-29,-26,27,29),a,f,s,a,f));for(let d=29;d<42;d+=3)u(d,"rgba(0,0,0,.27)");if(l(23,a),m("M-36 -18 Q-46 0 -36 18 L-28 14 L-26 -12 Z",s),n==="steel")l(48,g),u(36,f,3),h(6,()=>{l(7,r,0,-35),l(7,a,0,-36)}),l(27,s),l(24,g);else{const d={fork:["M-6 -8 L-6 -27 L-13 -53 L-5 -53 L0 -30 L5 -53 L13 -53 L6 -27 L6 -8Z","M-5 -10 L-4 -29 L-12 -52 L-8 -52 L1 -26 L1 -10Z M2 -25 L7 -52 L11 -52 Z"],swept:["M-8 -9 L-5 -39 L-15 -50 L4 -54 L9 -36 L2 -10Z","M-6 -12 L-3 -39 L-12 -50 L0 -52 L3 -40 L-1 -10Z"],blade:["M-7 -8 L-12 -50 L9 -53 L6 -12Z","M-5 -11 L-10 -49 L7 -52 L3 -36 L0 -12Z"],fan:["M-9 -10 L-17 -48 L4 -53 L14 -49 L5 -36 L4 -10Z","M-7 -12 L-14 -47 L-4 -51 L0 -30 L9 -48 L12 -47 L2 -25 L1 -12Z"]}[n];h(c,()=>{m(d[0],a),m(d[1],o(t.createLinearGradient(-8,-51,8,-10),r,f,"#c3c8d2",r,f))})}const x=n==="steel"?6:e==="rayTAM"||e==="morningJA"?4:5;l(15,a),u(14,f),h(x,()=>{l(2.3,"black",0,-10),l(1.7,g,0,-10)}),l(7,g),l(5,s),l(55,o(t.createLinearGradient(0,-53,0,53),"rgba(255,255,255,.14)","transparent","rgba(0,0,0,.27)","transparent")),t.restore()}function A0(t,e,c){const n=e==="porter2"||e==="porter2Box",i=n||e==="stariaUS4"||e==="rayTAM",a=e==="grandeurGN7"||e==="avanteCN7",s="#14171d",f="#1c2028",r="#2c313c",o="#4a5162",l="#7a8090",u=(d,p,...v)=>{const b=t.createLinearGradient(0,d,0,d+p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b};function h(d,p,v,b=1){const y=new Path2D(d);p&&(t.fillStyle=p,t.fill(y)),v&&(t.lineWidth=b,t.strokeStyle=v,t.stroke(y))}function m(d,p,v,b,y){t.fillStyle=y,t.fillRect(d,p,v,b)}function g(d,p,v){t.save(),t.translate(d,p),t.scale(v,v),m(-13,21,3,19,o),m(10,21,3,19,o),h("M-28 23 Q-26 0 -21 0 Q0 -5 21 0 Q26 0 28 23 Q27 29 21 29 H-21 Q-27 29 -28 23",u(-3,31,o,r,f,s),s),h("M-57 106 L-49 53 Q-46 34 -27 34 H27 Q46 34 49 53 L57 106Z",u(33,60,o,r,s),s),h("M-35 37 Q-26 46 -29 97 H29 Q26 46 35 37",f,s),t.restore()}if(t.save(),t.beginPath(),t.rect(0,0,400,160),t.clip(),m(0,0,400,160,u(0,160,s,r,f,s)),e!=="porter2Box"||c){t.save(),t.translate(200,i?28:40);const d=n?.81:e==="stariaUS4"?.52:a?.71:.65;t.scale(d,i?1:.78),h("M-163 74 L-138 7 Q-136 -4 0 -4 Q136 -4 138 7 L163 74Z",u(0,78,r,o,l,r),s,6),t.restore()}for(const d of[1,-1])t.save(),d<0&&(t.translate(400,0),t.scale(-1,1)),h("M3 105 L14 22 L55 40 L67 88Z",u(25,81,r,l,o),f,6),h("M62 92 L51 37 L75 44 L84 82Z",o,r,5),h("M0 0 H32 L9 135 H0Z",s),t.restore();if(!n)for(const d of[135,200,265])g(d,72,.6);const x=n?104:a?83:94;for(const d of[200-x,200+x])g(d,i?43:37,i?.87:1.06);if(c){g(200,83,.84),h("M0 114 Q200 101 400 114 V160 H0Z",u(108,39,r,s)),m(0,0,400,160,"rgba(20,23,29,.45)");for(let d=24;d<141;d+=11)h("M8 "+d+" q192 8 384 0",null,"rgba(154,160,171,.32)",.75);m(149,a?118:6,102,7,s),m(155,a?119:7,90,5,"#d64541"),a||h("M171 148 L277 134 M218 139 L350 129",null,s,5)}else{t.save(),t.translate(200+x,i?111:101),h("M-36 0 A36 28 0 1 1 36 0 A36 28 0 1 1 -36 0",null,s,7),h("M-35 -5 Q0 -1 35 -5 L12 5 L7 20 H-7 L-12 5Z",s),t.restore(),h("M0 99 Q145 114 241 101 Q297 78 341 101 L400 99 V160 H0Z",u(95,52,o,r,f,s),f,2),m(190,0,20,23,s),h("M168 20 Q200 16 232 20 L227 32 H173Z",s,r),m(0,0,400,160,u(0,162,"rgba(20,23,29,.72)","rgba(26,31,46,.20)","rgba(20,23,29,.32)"));for(const d of[15,191])t.save(),t.translate(d,0),h("M20 156 L122 141 M59 146 L176 139",null,s,5),h("M61 144 L176 137",null,o,1),t.restore()}if(h("M0 0 H400 V160 H0Z",null,s,10),c&&(e==="stariaUS4"||e==="soulSK3"))for(const d of[0,1]){if(t.save(),d&&(t.translate(400,0),t.scale(-1,1)),m(0,0,31,160,s),e==="stariaUS4")for(let p=46;p<160;p+=10)m(8,p,17,7,"#d64541"),m(12,p+1,9,3,"#ef6b67");else h("M9 4L12 116Q14 144 75 159",null,"#d64541",11);t.restore()}t.restore()}function C0(t,e,c){t.save(),t.beginPath(),t.rect(0,0,1e3,400),t.clip(),t.lineJoin="round";const n=(d,p,...v)=>{const b=t.createLinearGradient(0,d,0,p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b},i="#14171d",a="#ffffff",s="#4a5162",f=n(20,181,"#7b8290","#1a1f2e","#14171d","#4a5162","#14171d"),r=n(305,390,"#2c313c","#c3c8d2","#7a8090","#2c313c"),o=(d,p,v,b,y)=>{t.fillStyle=y,t.fillRect(d,p,v,b)};function l(d,p,v=0){const b=new Path2D(d);return v?(t.lineWidth=v,t.strokeStyle=p,t.stroke(b)):(t.fillStyle=p,t.fill(b)),b}function u(d){t.save(),d(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function h(d){o(360,d-6,280,65,i),o(368,d,264,53,n(d,d+53,"#c3c8d2","#e4e6ea","#c3c8d2")),o(368,d,10,53,"#4a5162")}function m(d,p,v,b){for(let y=0;y<b;y++)o(d,p+y*16,v,4,"#2c313c")}function g(d,p,v){for(let b=0;b<3;b++){const y=p+b*(v+5);o(d,y,v+11,v,i),o(d+3,y+2,v+5,v-4,n(y,y+v,"#2c313c","#c3c8d2","#4a5162","#14171d")),o(d+7,y+v*.4,v-3,v*.25,a)}}function x(d,p){t.save(),t.clip(l(d,i));for(let v=0;v<6;v++){const b=29+v*29;for(let y=80+v%2*p/2;y<940;y+=p){const w=y+p*.5;l("M"+y+" "+b+"l7 9h"+(p-17)+"l7 -9",s,4),o(w-6,b+8,12,2,"#8f96a3")}}t.restore(),l(d,"#1a1f2e",6)}if(o(0,0,1e3,400,n(0,400,"#ffffff24","#ffffff00","#202c3a19","#ffffff12","#00000055")),o(0,361,1e3,39,i),e==="santafeMX5")l("M0 17H1000L923 143H77Z",f),o(196,27,608,103,i),m(199,34,602,6),o(213,70,574,17,"#9aa0ab"),o(213,73,574,8,a),o(464,51,72,55,i),o(115,205,770,62,i),o(206,316,588,73,i),m(215,323,570,4),u(()=>{o(87,30,170,97,f);for(const d of[94,218])o(d,35,32,86,"#c3c8d2"),o(d+4,38,24,80,a);o(119,68,107,21,a),o(78,202,92,159,i),o(83,211,4,144,s),o(170,265,61,94,c),o(0,344,76,18,i),o(0,366,206,17,r)}),h(247);else if(e==="sportageNQ5"){l("M0 4L190 40L500 58L810 40L1000 4L945 204L888 204L832 159L605 165L550 155H450L395 165L168 159L112 204H55Z",i);for(let d=160;d<846;d+=30)o(d,65,20,89,f),o(d,68,4,80,"#7b8290"),o(d,101,24,7,i);l("M0 331H104L164 223H246V266H754V223H836L896 331H1000V400H0Z",i),m(248,282,504,5),u(()=>{l("M15 20L201 59L148 73L125 188H65L55 83Z",f),g(81,76,29),l("M193 61L23 23L63 84L71 189",a,12),l("M105 341L167 231L238 233V345Z",s),l("M128 332L176 252H213V332Z",i),o(164,306,39,13,a),o(0,355,240,19,"#2c313c")}),h(181)}else e==="carnivalKA4"?(x("M159 29H841V115Q841 163 777 166H639L606 151H394L361 166H223Q159 163 159 115Z",52),l("M0 340Q97 260 198 254H802Q903 260 1000 340V400H0Z",i),o(0,353,1e3,31,r),m(161,268,678,5),u(()=>{l("M0 10L186 27L148 56V171L72 185L60 75Z",f),l("M5 16L270 33L86 39L78 172",a,10),g(95,54,31),l("M32 345L137 295L143 346Z",c),o(168,301,72,20,s),o(174,305,60,9,a)}),h(189)):(x("M123 33H877L824 149Q815 165 788 165H629L597 151H403L371 165H212Q185 165 176 149Z",37),l("M0 345H148L171 249Q176 232 212 232H788Q824 232 829 249L852 345H1000V400H0Z",i),m(189,245,622,7),u(()=>{l("M0 9L287 29L126 51L119 170L57 190L38 67Z",f),g(66,58,30),l("M277 35L19 20L50 59L57 180",a,11),l("M38 241L78 258L96 351H37Z",i),l("M50 260L57 338",s,5)}),l("M155 341H252L280 362H720L748 341H845V384H155Z",r),h(230));t.restore()}function z0(t,e,c){const n=t;n.save(),n.lineJoin="round";function i(g,x,...d){const p=n.createLinearGradient(0,g,0,g+x);return d.forEach((v,b)=>p.addColorStop(b/(d.length-1),v)),p}function a(g,x,d,p=2){const v=new Path2D(g);x&&(n.fillStyle=x,n.fill(v)),d&&(n.strokeStyle=d,n.lineWidth=p,n.stroke(v))}function s(g,x,d,p,v){n.fillStyle=v,n.fillRect(g,x,d,p)}function f(g){n.save(),g(),n.translate(1e3,0),n.scale(-1,1),g(),n.restore()}const r="#14171d",o="#c3c8d2",l="#f6f5f2",u=(g,x)=>i(g,x,"#7a8090",l,"#9aa0ab","#2c313c","#e4e6ea");function h(g){n.save(),n.translate(500,g),n.scale(.83,.83),a("M-49 0C-49 -28 49 -28 49 0C49 28 -49 28 -49 0Z",u(-22,44),"#4a5162",3),a("M-42 0C-42 -23 42 -23 42 0C42 23 -42 23 -42 0Z","#2c313c"),a("M-30 14L-12 -15L-4 -15L-9 -6Q2 0 18 -14L27 -14L11 14L2 15L7 4Q-5 -2 -23 14Z",u(-15,30)),n.restore()}function m(g,x,d){s(491-x/2,g-8,x+18,d+16,r),s(500-x/2,g,x,d,i(g,d,"#c3c8d2","#eef0f4","#c3c8d2")),s(500-x/2,g,11,d,"#4a5162")}if(s(0,0,1e3,400,i(0,400,"#29334633","#ffffff30","#8998a117","#ffffff28","#0c101744")),e==="stariaUS4"){a("M15 5Q500 30 985 5L976 22Q500 50 24 22Z",r),a("M23 9Q500 34 977 9L970 17Q500 44 30 17Z",l),h(65),a("M46 121Q51 95 98 96Q500 88 902 96Q949 95 954 121Q970 210 954 301Q950 338 906 340Q500 355 94 340Q50 338 46 301Q30 210 46 121Z",i(95,250,"#2c313c","#14171d","#14171d"),r,6),n.beginPath();for(let g=0;g<7;g++)for(let x=0;x<17-g%2;x++){const d=197+36*x+18*(g%2),p=110+21*g;n.moveTo(d,p),n.lineTo(d+29,p+7),n.lineTo(d+22,p+14),n.lineTo(d+4,p+6),n.closePath()}n.fillStyle=i(110,140,"#7a8090","#2c313c","#1c2028"),n.fill(),f(()=>{a("M67 127Q71 109 94 109H163Q179 109 179 126V307Q179 323 163 323H99Q66 323 64 289Z",i(110,213,"#4a5162","#14171d","#1c2028"),"#14171d",5);for(let g=0;g<2;g++)for(let x=0;x<3;x++){const d=78+g*45,p=122+x*40;s(d,p,40,36,r),s(d+5,p+3,30,27,u(p,33)),s(d+10,p+8,20,15,"#2c313c")}s(77,253,88,6,"#4a5162"),s(82,269,76,23,"#14171d")}),a("M40 400L65 375Q79 363 120 364Q500 379 880 364Q921 363 935 375L960 400Z",r),a("M88 370Q500 387 912 370L940 388Q500 405 60 388Z",u(370,29)),m(247,258,61)}else{a("M0 35Q500 56 1000 35",null,"#3c465269",4),a("M170 112Q500 130 830 112L806 159Q500 167 194 159Z",i(110,50,"#2c394750","#fff0")),a("M170 111Q500 129 830 111",null,"#4a5162",4),a("M186 242Q500 253 814 242",null,"#1a1f2e",8),a("M0 225L188 238M812 238L1000 225",null,"#4a5162",4),a("M0 236Q500 264 1000 236V400H0Z",c),s(0,253,1e3,147,i(253,147,"#ffffff44","#56637a12","#20263260")),a("M63 272L180 280Q212 281 235 317H765Q788 281 820 280L937 272Q954 278 943 333Q934 362 855 364L790 367L760 381Q500 394 240 381L210 367L145 364Q66 362 57 333Q46 278 63 272Z",r);for(let g=330;g<380;g+=14)s(224,g,552,4,"#4a5162");f(()=>{a("M40 226Q25 137 56 65Q65 50 92 55Q166 65 183 111Q202 155 197 233Z",u(55,178),"#2c313c",6),a("M56 105Q61 48 98 65Q152 74 171 111Z",i(65,46,l,o,l),r,3),a("M56 122L176 127L185 169L51 164Z",i(123,43,"#2c313c","#c3c8d2","#f6f5f2","#4a5162")),a("M52 174L186 179L187 222L52 217Z",u(174,50),"#4a5162");for(let g=0;g<8;g++)s(59+g*16,181,4,32,"#ffffff83");s(57,180,29,31,"#f59a48"),a("M75 289L166 295Q195 298 202 347L98 340Q74 339 75 289Z",u(291,55),"#4a5162",4);for(let g=90;g<180;g+=20)s(g,303,6,27,"#fff9")}),h(163),m(268,290,58)}n.restore()}function P0(t,e,c){const n="#14171d",i="#4a5162",a="#eef0f4";t.save(),t.lineJoin="round";function s(d,p,...v){const b=t.createLinearGradient(0,d,0,d+p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b}const f=(d,p)=>s(d,p,"#8f96a3","#2c313c","#14171d","#4a5162","#1c2028"),r=(d,p)=>s(d,p,"#7a8090","#f6f5f2","#7b8290","#2c313c","#c3c8d2");function o(d,p,v,b=3){const y=new Path2D(d);return p&&(t.fillStyle=p,t.fill(y)),v&&(t.strokeStyle=v,t.lineWidth=b,t.stroke(y)),y}const l=(d,p,v)=>o(d,null,p,v);function u(d,p,v,b,y){t.fillStyle=y,t.fillRect(d,p,v,b)}function h(d){d(),t.save(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function m(d,p=280){const v=p*.207;u(495-p/2,d-5,p+10,v+11,n),u(500-p/2,d,p,v,s(d,v,"#c3c8d2","#f6f5f2","#c3c8d2")),u(501-p/2,d+1,p*.043,v-2,"#4a5162")}function g(d,p,v,b,y){t.save(),t.clip(o(d,n,i,4)),t.beginPath();for(let w=0;p<v;p+=b*.55,w++)for(let L=w%2?b*.5:0;L<1e3;L+=b)t.moveTo(L-b*.43,p),t.lineTo(L,p+b*.35),t.lineTo(L+b*.43,p),t.lineTo(L,p+b*.15),t.closePath();t.fillStyle=y,t.fill(),t.restore()}function x(d,p,v){for(t.save(),t.clip(o(d,n,i,5));p<v;p+=22)u(0,p,1e3,8,s(p,8,"#4a5162","#14171d"));t.restore()}if(u(0,0,1e3,400,s(0,400,"#ffffff22","#2331461a","#ffffff1f","#11172244")),e==="rayTAM"){o("M85 42 H915 L932 151 Q926 190 824 199 Q500 211 176 199 Q74 190 68 151 Z",n),o("M158 50 H362 L382 59 H618 L638 50 H842 L840 141 Q835 178 803 180 H647 L628 169 H372 L353 180 H197 Q165 178 160 141 Z",c);for(let d=76;d<164;d+=19)u(184,d,632,4,"#35435822"),u(184,d+4,632,2,"#ffffff60");h(()=>{o("M41 11 L163 33 L190 55 L158 81 L160 145 L182 188 L60 165 Q40 157 41 141 Z",f(12,168),n,6),l("M46 23 L166 47 L144 66 L148 151 L59 134",a,8);for(let d=0;d<3;d++)u(60+d*29,62+d*4,22,47,r(61,56));u(66,115,70,10,"#7b8290")}),x("M93 400 V352 Q93 297 150 297 H850 Q907 297 907 352 V400 Z",310,398),h(()=>u(110,318,35,82,f(319,80))),u(165,374,670,26,r(374,26)),m(249,323)}else e==="morningJA"?(o("M38 21 L238 56 H762 L962 21 L881 97 L757 103 H243 L119 97 Z",f(28,80)),l("M244 65 H342 L359 72 H641 L658 65 H756",r(60,15),8),x("M133 351 V267 L231 183 Q244 167 295 167 H705 Q756 167 769 183 L867 267 V351 L799 366 H201 Z",179,362),o("M160 246 L201 208 H799 L840 246 L794 276 H206 Z",f(206,72)),h(()=>{o("M39 15 L243 57 L240 95 H164 L130 149 L55 170 L39 151 Z",n),l("M225 61 L56 26 V152 L92 144",a,9);for(let d=0;d<3;d++)u(74,47+32*d,45,27,r(47+32*d,27)),u(82,54+32*d,22,10,a);o("M18 205 L50 239 L52 332 L140 345 L168 364 L26 344 Z",n),o("M136 269 L191 283 V351 H136 Z",f(271,80),i),l("M165 288 V339",r(290,49),10)}),m(220,317)):e==="soulSK3"?(l("M155 50 H845",i,8),g("M111 330 L219 204 H781 L889 330 L820 379 H180 Z",198,382,35,"#4a5162"),l("M210 382 H790","#b45309",8),h(()=>{o("M20 9 Q66 23 280 36 L368 51 L241 74 L100 69 Q34 67 20 9 Z",f(13,62),n),l("M41 28 Q142 45 273 46 L333 52",a,8);for(let d=0;d<5;d++)u(72+26*d,47,15,13,r(45,15));o("M48 139 Q49 115 87 115 H274 L253 150 H207 L130 244 H47 Z",n),o("M56 128 H166 L139 208 H57 Z",f(130,79)),u(65,139,75,16,r(137,22)),u(68,191,52,10,"#9aa0ab"),o("M285 115 H488 V151 H270 Z",n)}),m(225)):e==="avanteCN7"?(l("M25 0 Q94 52 206 62 Q500 74 794 62 Q906 52 975 0","#1a1f2e",7),g("M94 128 Q500 174 906 128 L812 253 Q500 271 188 253 Z",132,270,68,"#2c313c"),x("M123 303 L203 277 H797 L877 303 L776 359 H224 Z",284,357),h(()=>{o("M8 33 L196 107 L500 119 V156 L188 153 L109 182 L22 117 Z",f(45,124)),l("M16 52 L174 114 L500 122",a,9),l("M36 89 L158 134",r(85,50),10),o("M4 149 L183 264 L72 231 L14 204 Z",n),o("M39 222 L130 259 L65 321 Z",i),l("M82 340 L140 298 L246 350","#18263770",8)}),m(207)):e==="grandeurGN7"&&(l("M5 17 Q500 44 995 17",n,24),l("M8 22 Q500 49 992 22",a,10),g("M44 93 Q42 77 79 78 Q500 126 921 78 Q958 77 956 93 V231 Q956 271 921 271 Q500 292 79 271 Q44 271 44 231 Z",72,285,44,"#7a8090"),g("M35 282 Q500 317 965 282 L996 337 L895 348 L828 377 H172 L105 348 L4 337 Z",280,375,44,"#7a8090"),h(()=>{o("M47 110 Q49 89 79 89 L177 100 Q203 104 203 132 V234 Q203 265 180 267 L85 260 Q47 259 47 225 Z",f(90,170),r(90,170),6);for(let d=0;d<2;d++)u(67,113+d*46,112,36,r(113+d*46,36)),u(75,118+d*46,95,18,a)}),m(212));t.restore()}const fo={sorentoMQ4:[.62,.034,.146,.598,.774,.545,.085,.15,.593,.745,.688,.604,.254,.455],sportageNQ5:[.61,.047,.198,.576,.765,.506,.081,.205,.568,.735,.681,.602,.254,.432],santafeMX5:[.66,.018,.064,.633,.765,.576,.038,.075,.618,.744,.64,.607,.218,.466],carnivalKA4:[.62,.027,.097,.607,.815,.505,.038,.104,.598,.79,.621,.57,.275,.49],grandeurGN7:[.57,.12,.35,.56,.773,.473,.194,.344,.546,.74,.68,.64,.298,.457],avanteCN7:[.59,.102,.39,.562,.785,.439,.197,.354,.557,.755,.707,.643,.304,.466],rayTAM:[.6,.022,.083,.687,.877,.505,.05,.088,.675,.843,.574,.548,.234,.48],morningJA:[.62,.05,.183,.597,.823,.515,.094,.195,.586,.795,.67,.607,.237,.458],soulSK3:[.625,.028,.098,.601,.791,.524,.058,.12,.59,.769,.674,.616,.22,.451],stariaUS4:[.497,.006,.042,.568,.872,.475,.051,.079,.558,.847,.569,.559,.312,.537],porter2:[.62,.618,.652,.87,.975,.559,.647,.664,.855,.946,.66,.611,0,.705]};fo.porter2Box=fo.porter2;function j0(t){return fo[t]}function U0(){const t=new Map,e=4,c=512;function n(a,s){const f=a+":"+s;return t.has(f)||t.set(f,{id:a,paint:s,n:t.size}),t.get(f).n}function i(a){const s=c*Math.min(e,t.size),f=340*Math.ceil(t.size/e);for(let h=0;h<a.length;h+=2)a[h]/=s,a[h+1]=1-a[h+1]/f;if(typeof document>"u"||typeof Path2D>"u")return null;const r=document.createElement("canvas"),o=t.size<=2?1.5:1;r.width=s*o,r.height=f*o;const l=r.getContext("2d");if(!l?.fillRect)return null;l.scale(o,o),l.fillStyle="#fff",l.fillRect(0,0,s,f);for(const{id:h,paint:m,n:g}of t.values()){const x="#"+m.toString(16).padStart(6,"0"),d=(p,v,b,y,w,L,S)=>{l.save(),l.translate(g%e*c+p,Math.floor(g/e)*340+v),l.scale(b/w,y/L),l.beginPath(),l.rect(0,0,w,L),l.clip(),l.fillStyle=x,l.fillRect(0,0,w,L),S(l,h,x),l.restore()};d(6,4,312,110,1e3,400,/porter|staria/.test(h)?z0:/sorento|sportage|santafe|carnival/.test(h)?C0:P0),d(6,120,500,126,1e3,400,F0),h.startsWith("porter")||d(326,4,180,110,1e3,400,R0);for(const p of[!1,!0])d(p?214:6,252,200,84,400,160,()=>A0(l,h,p));d(422,252,84,84,160,160,L0)}const u=new uo(r);return u.colorSpace=mo,u.anisotropy=2,u}return{slot:n,texture:i}}function F0(t,e,c){const[,,,,,,n,i,a,s,f,r,o,l]=fo[e].map((R,U)=>U===10||U===11?400*(1-R):1e3*R),u=e.startsWith("porter"),h=/grandeur|avante/.test(e),m=/santafe|ray|staria|porter/.test(e),g="#14171d",x="#c3c8d2",d=/staria|carnival/.test(e),p=(R,U,_,V=2)=>{const E=new Path2D(R);return U&&(t.fillStyle=U,t.fill(E)),_&&(t.strokeStyle=_,t.lineWidth=V,t.stroke(E)),E};function v(R,U,..._){const V=t.createLinearGradient(0,R,0,U);return _.forEach((E,X)=>V.addColorStop(X/(_.length-1),E)),V}const b=e==="stariaUS4",y=e==="carnivalKA4",w=e==="rayTAM",L=v(310,348,"#4a5162","#eef0f4","#7a8090","#2c313c");t.lineJoin="round",t.fillStyle=v(r-22,365,"#fff0","#fff3","#0001","#0000","#1a1f2e19","#0002","#fff2","#0004"),t.fillRect(0,r-22,1e3,400-r);const S=u?624:12;p("M"+S+" "+(f+17)+" Q454 "+(r+8)+" 982 "+(r+12)+" L789 "+(r+19)+"Z","#fff6"),p("M"+S+" "+(f+18)+" Q500 "+(r+18)+" 952 "+(r+12),null,"#0002",2),u||(p("M206 305 Q500 299 815 272 L751 313 L266 324Z",v(270,325,"#0000","#0001","#fff3")),p("M17 323L312 321 Q549 322 931 308 L980 365H0Z",b||h||w?"#0001":g),p("M258 325 Q490 324 757 312 L727 322 L278 334Z",L),p("M288 341L727 332",null,"#0006",4)),e==="avanteCN7"&&p("M195 135L500 307L811 163L445 258Z","#24354626"),e==="sportageNQ5"&&p("M150 291L610 287L816 227L668 297Z","#0002");const M=h?24:m?22:25,k=h?"M"+n+" "+f+" Q"+(i-35)+" 34 "+(i+28)+" 28":"M"+n+" "+f+" L"+i+" "+(M+9)+" Q"+(i+4)+" "+M+" "+(i+21)+" "+M,A=e==="stariaUS4"?"M62 172 Q51 168 55 135 L71 55 Q74 38 98 38 L504 38 C610 36 690 93 822 149 Q850 167 822 176 L62 172Z":k+" Q"+(i+a)/2+" "+(h?5:M-6)+" "+(a-17)+" "+(M+4)+" Q"+a+" "+(M+6)+" "+(a+18)+" "+(M+16)+" L"+s+" "+r+" Q"+l+" "+(r+5)+" "+n+" "+f+"Z",C=p(A,v(22,r,"#14171d","#2c313c","#4a5162","#2c313c","#14171d"),h||d?x:g,5);t.save(),t.clip(C);const j=u?[747]:d?[164,369,l+72]:[o+46,l+65];for(const R of j){const U=b?72:u?56:h?48:58;t.save(),t.translate(R,U),p("M-33 150L-26 49Q-25 35 -11 35H18Q39 35 46 66L78 139Z","#14171d80"),p("M-15 37L-17 9Q-17 1 -8 1H13Q22 2 23 10L25 28Q24 34 18 34Z","#14171d88"),p("M-14 5Q0 -1 16 4L22 23",null,"#fff1",3),t.restore()}p("M"+(s-54)+" "+(r-1)+" l-22 -31 m-4 11l23 -20",null,"#14171d90",6),p("M0 27Q422 -4 861 11L819 84Q547 68 247 106L0 98Z","#ffffff10"),p("M0 80L245 25H378L70 121H0Z","#ffffff09"),p("M0 20L911 15L750 24H112Z","#fff2");for(const R of[l,o]){if(!R)continue;const U=b?5:R===o?d?16:10:11,_=b?0:R===l?-12:h?38:e==="carnivalKA4"?20:-18;p("M"+(R-U)+" 200 l"+_+" -195 h"+U*2+" l"+-_+" 195Z",R===o&&e==="carnivalKA4"?x:g)}t.restore(),e==="grandeurGN7"&&p("M196 123L280 44L264 126Z",g,x,4),e==="avanteCN7"&&p("M192 118L342 38L262 123Z",g,"#4a5162",3),(e==="sorentoMQ4"||e==="sportageNQ5")&&p("M"+n+" "+f+"l24 -26 1 23L"+s+" "+r,null,x,4),e==="carnivalKA4"&&p("M38 149L99 28L299 32L264 143L214 102L257 128L266 42L107 37Z",x),e==="carnivalKA4"&&p("M30 "+(f+29)+"L"+(l-49)+" "+(r+28),null,g,4),b&&(p("M69 28L493 26 Q613 21 798 130 Q622 34 492 36L69 35Z","#0003"),p("M72 177Q633 183 823 179L745 187L600 185Z","#fff6"),p("M54 195H306Q335 196 362 204L84 205Z","#0002"),p("M45 174L805 179",null,g,4),p("M45 194H419L463 188H498",null,"#0004",4),p("M0 26 L26 24 L22 231 H0Z",g),p("M0 100L14 97 L12 213H0Z","#d64541"),p("M316 55L316 156H459V55Z",null,"#fff2",3)),w&&p("M49 111L85 149L218 168L299 167L160 192L72 181Z","#0002"),e==="soulSK3"&&p("M0 21L180 39L128 60L18 58Z",g),e==="morningJA"&&p("M211 293L487 283L732 209L543 286Z","#fff4"),u&&(p("M612 27L641 66L639 178L614 198Z","#0004"),p("M924 168h44v8h-44Z","#e67e22"),p("M644 211Q766 236 943 214L906 241L705 258Z","#0001"),p("M641 318H739L725 343H629Z",g));const z=u?[n-5,s]:[o||225,l,s];for(const R of z){const U=u?R:b?R===s?744:R===o?313:R:R===s?R-33:R===l?R:R+67,_=b?174:f+(r-f)*(R-n)/(s-n),V="M"+R+" "+_+" Q"+(R-3)+" 232 "+U+" 317";if(t.save(),t.translate(2,0),p(V,null,"#fff4",2),t.restore(),p(V,null,"#14171d99",2),R===s)continue;const E=d&&R===o?l-56:R+14;t.save(),t.translate(E,b?203:y?r+21:_+20),t.lineCap="round",u?(p("M4 0V25",null,g,11),p("M6 1V20",null,"#7a8090",3)):(p("M-4 2Q2 -12 20 -9Q36 -9 40 2Q35 12 17 12Q1 12 -4 2",v(-10,12,"#0001","#0006","#0002","#fff6")),p("M1 2H34",null,"#14171d99",8),p("M0 0H34",null,h||d?x:c,6),p("M2 -2H31",null,"#fffb",2),p("M27 -2V3",null,"#0006",2)),t.restore()}if(!u){if(e==="santafeMX5"||e==="sportageNQ5"||e==="sorentoMQ4")for(const R of e==="sportageNQ5"?[219,807]:[220,810])p("M"+(R-100)+" 337 l15 -81 38 -46 97 0 40 46 12 81",null,g,18);w||e==="soulSK3"||e==="morningJA"?(p("M0 114Q63 134 52 175L0 222Z","#d64541"),p("M0 149L49 157L39 169L0 166Z",x)):b||p("M0 "+f+"l"+(h?92:52)+" -3 -17 14 -35 7H0Z","#d64541"),e==="stariaUS4"&&p("M885 194L996 204L998 216L911 209Z","#4a5162"),p("M1000 "+(400-fo[e][5]*400)+"l-71 -9 18 15 53 7Z","#7a8090")}}function R0(t,e){const c="#14171d",n="#d64541",i="#ef6b67",a=(h,m,g,x,d)=>{t.fillStyle=d,t.fillRect(h,m,g,x)},s=/grandeur|avante|sportage|carnival|morning|santafe/.test(e),f=e==="santafeMX5",r=f?212:e==="grandeurGN7"?23:42;if(e==="stariaUS4"){a(0,0,1e3,19,c);for(const h of[0,930]){a(h,0,70,187,c);for(let m=4;m<182;m+=16)a(h+7,m,55,10,n);a(h+7,96,55,37,"#c3c8d2")}a(327,27,346,84,"#2c313c"),a(359,36,282,61,"#eef0f4"),a(0,293,1e3,7,"#0003"),a(0,365,1e3,35,c);return}const o=/sorento|ray|soul|staria/.test(e),l=t.createLinearGradient(0,0,0,400);if(l.addColorStop(0,"#0003"),l.addColorStop(.2,"#fff1"),l.addColorStop(.69,"#0002"),l.addColorStop(.75,"#fff2"),l.addColorStop(1,"#0005"),a(0,0,1e3,400,l),a(0,340,1e3,58,c),a(123,355,754,16,"#7a8090"),s){const h=e==="grandeurGN7"?12:26;a(0,r,1e3,h,c),a(15,r+3,970,h*.45,n)}e==="rayTAM"&&a(0,24,1e3,29,c),e==="soulSK3"&&a(0,0,1e3,53,c);for(const h of[0,1]){if(t.save(),h&&(t.translate(1e3,0),t.scale(-1,1)),e==="grandeurGN7")a(0,326,156,12,n);else if(e==="sportageNQ5"||e==="avanteCN7"){const m=new Path2D("M0 12L262 44L155 89L28 141Z");t.fillStyle=c,t.fill(m),t.fillStyle=n,t.fill(new Path2D("M0 19L260 48L70 59L20 109Z"))}else e==="soulSK3"?(t.fillStyle=c,t.fill(new Path2D("M0 0L80 0L236 63L500 78V105L169 89L0 27Z")),t.strokeStyle=n,t.lineWidth=17,t.stroke(new Path2D("M10 4Q60 61 186 75"))):o?(a(12,0,87,207,c),a(24,5,24,183,n),a(31,8,7,170,i),e==="sorentoMQ4"&&a(63,10,20,162,n),a(23,148,66,10,"#e4e6ea")):(a(0,r,190,57,c),a(12,r+9,165,29,n),a(18,r+11,153,6,i),f&&(a(26,r+3,16,45,i),a(136,r+3,16,45,i)),/carnival|morning/.test(e)&&a(20,r,18,106,n));a(42,310,96,14,n),a(123,96,3,188,"#24263190"),t.restore()}a(448,96,104,9,"#7b8290");const u=f||e==="carnivalKA4"||e==="rayTAM"?119:e==="grandeurGN7"?245:169;a(341,u-9,318,78,"#12182180"),a(367,u,266,57,"#eef0f4")}const Ga=[["sorentoMQ4","suv",108830,4815,1900,1695,2815,377,930,[.041,.121,.601,.755,1010,126,48,.441,.253]],["sportageNQ5","suv",82945,4685,1865,1660,2755,363,905,[.066,.166,.582,.749,1020,149,75,.429,.244]],["santafeMX5","suv",57889,4830,1900,1720,2815,382,910,[.021,.056,.615,.757,1015,98,32,.454,.222]],["grandeurGN7","sedan",71775,5035,1880,1460,2895,352,950,[.126,.339,.554,.752,955,164,91,.464,.268]],["avanteCN7","sedan",79335,4710,1825,1420,2720,321,910,[.144,.356,.553,.775,938,167,100,.456,0]],["carnivalKA4","mpv",78218,5155,1995,1775,3090,373,935,[.025,.082,.635,.795,1030,105,46,.487,.276]],["rayTAM","hatch",48654,3595,1595,1700,2520,291,675,[.024,.061,.648,.837,931,75,43,.473,.225]],["morningJA","hatch",15500,3595,1595,1485,2400,285,695,[.048,.143,.575,.789,912,137,70,.456,0]],["soulSK3","hatch",4200,4195,1800,1600,2600,327,865,[.032,.083,.584,.762,1006,120,47,.443,.248]],["stariaUS4","van",1,5255,1995,1990,3275,352,945,[.017,.057,.69,.924,871,124,87,.514,.295]],["porter2","truck",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],["porter2Box","box",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]]].map(([t,e,c,n,i,a,s,f,r,o])=>({id:t,kind:e,weight:c,dimensions:[n,i,a,f].map(l=>l/1e3),wheelbase:s/1e3,over:r/1e3,roof:o})),I0=Ga.slice(0,9);function B0({model:t,length:e,width:c},n,i){const a=Ga.find(r=>r.id===t);if(a)return a;if(n>=22216&&!(e<4.4||c<1.55))return Ga[n<25909?10:n<26528?9:11];const s=I0.filter(r=>{const o=r.dimensions[0];return e<3.8&&c<1.9?o<4.2:!(e<4.4&&o>5||e>4.7&&o<4.3)});let f=i*s.reduce((r,o)=>r+o.weight,0);for(const r of s)if((f-=r.weight)<0)return r;return s[0]}function Sa(t){return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}function D0(t){const{x:e,z:c,roof:n}=t,i=t.seed??Math.imul(Math.round(e*2),73856093)^Math.imul(Math.round(c*2),19349663),a=B0(t,Sa(i)*26677,Sa(i^233980));let s=15330022;if(n){const[f,,r]=n,o=Math.max(...n),l=Math.min(...n);o-l<36?s=l>165?l>205?16053488:14869732:o<65?2238255:o>148?11843770:7502208:s=f>r?10366518:2641527}return{...a,paint:s,variant:Sa(i^35420)>.5}}function E0(t,e){if(!t.length)return null;const c=U0(),n=[],i=[],a=[],s=[],f=[],r=[],o=new Map,l=1514272,u=4738645,h=11647685,m=10554649;for(const p of t.slice(0,24)){let At=function([D,O,J],$,at=0,yt=0,Ut=0){n.push(yt,Ut),s.push(at),o.has($)||o.set($,new ee($));const Ht=o.get($);return a.push(Ht.r,Ht.g,Ht.b),i.push(v+y*D-w*J,tt+O+G*D+xt*J,b+w*D+y*J),i.length/3-1},It=function(D,O,J,$,at){const yt=At(D,at);At(O,at),At(J,at),At($,at),f.push(yt,yt+1,yt+2,yt,yt+2,yt+3)},Bt=function(D,O,J,$,at){return[[O,D,-$+at],[O+at,D,-$],[J-at,D,-$],[J,D,-$+at],[J,D,$-at],[J-at,D,$],[O+at,D,$],[O,D,$-at]]},zt=function(D,O,J=C){St.push([D,O,J])},ie=function(D,O,J){return Kt.map($=>{const at=D>=_t&&D<=Z,yt=at?(D-_t)/(Z-_t):(Jt-D)/(Jt-Xt),Ut=at?.092*(1-$*$)*Math.sin(Math.PI*yt):0,Ht=D===I?(1-I)*j*.79*(1-$**4):0,Et=[it(D)+Ht+Ut+ut(D,O,$),O+fe($),qt(D,O)*$];return J===F?At(Et,Y,2,Ot+(at?100:308)+(at?-$:$)*100,Qt+252+yt*84):At(Et,C,1)})},P=function(D,O,J,$,at,yt){It([D,O,J-at],[D,O+$,J-at],[D,O+$,J+at],[D,O,J+at],yt)},B=function(D,O,J,$,at,yt){It([O,$,D],[J,$,D],[J,at,D],[O,at,D],yt)},W=function(D,O,J,$,at,yt){for(const Ut of[-1,1])B(Ut*at,D,O,J,$,yt);for(const Ut of[D,O])P(Ut,J,0,$-J,at,yt);It([D,$,-at],[O,$,-at],[O,$,at],[D,$,at],yt)};const{x:v,z:b,c:y,s:w,mapped:L}=p,{id:S,wheelbase:M,over:k,kind:A,paint:C,dimensions:[j,z,R,U],variant:_}=D0(p),V=R,E=A==="truck"||A==="box",X=A==="van",H=A==="sedan",N=j/2,q=z/2,lt=M/2,nt=q-.095,ft=N-k,bt=ft-M,wt=(D,O)=>e?.(v+y*D-w*O,b+w*D+y*O)??0,ht=wt(ft,nt),Pt=wt(ft,-nt),vt=wt(bt,nt),et=wt(bt,-nt),Mt=(ht+Pt+vt+et)/4,G=(ht+Pt-vt-et)/(4*lt),xt=(ht+vt-Pt-et)/(4*nt);if(Math.abs(ht+et-Pt-vt)>.08||Math.abs(wt(ft-lt,0)-Mt)>.055||!Number.isFinite(Mt+G+xt)||Math.hypot(G,xt)>.14)continue;const tt=Mt-G*(ft-lt)+(L?.076:0);r.push({id:S,kind:A,paint:C,x:v,z:b,c:y,s:w,base:tt});const Ft=r.length<=8,Gt=c.slot(S,C),Ot=Gt%4*512+6,Qt=Math.floor(Gt/4)*340,[Rt,Xt,Jt,_t,Z,pt,,,,,Ct,dt]=j0(S),it=D=>j*D-N,T=it(Xt),rt=V*dt,gt=E?Xt:0,I=1-(X?.073:E?.024:H?.061:.049),F=_?2570055:2306112,Y=16777215,K=new ee(C).multiplyScalar(.48).getHex(),ct=S==="santafeMX5"||S==="rayTAM"?.038:X?.107:H?.122:.084,ut=(D,O,J)=>{const $=Math.max(0,1-(D-gt)*j/(X?.86:.56)),at=Math.abs(J);return E?0:$*$*((X?.159:ct*.86)*at**5+(X?.066:.042)*at*at+.078*Math.max(0,.46-O)**2)},Lt=V-(H?.056:.043),St=[];E||(zt(0,V*(Rt-.034)),Ft&&zt(Xt*.54,V*(Rt-.006))),zt(Xt,V*Rt);const jt=(D,O,J,$)=>D+(O-D)*J+$*Math.sin(J*Math.PI);for(const D of Ft?[.25,.55,.84,1]:[.47,1])zt(Xt+(Jt-Xt)*D,jt(V*Rt,Lt-.043,D,H?.052:.032),E?C:F);for(const D of Ft?[.12,.32,.52,.71,.87,1]:[.44,1])zt(Jt+(_t-Jt)*D,Lt-.043+.045*Math.sin(Math.PI*D));const Dt=V*(X?.625:E?.595:H?.625:.605);for(const D of Ft?[.14,.42,.72,1]:[.42,1])zt(_t+(Z-_t)*D,jt(Lt-.043,Dt,D,X?.132:H?.062:.038),F);for(const D of Ft?[.28,.75,1]:[1])zt(Z+(I-Z)*D,jt(Dt,V*pt,D,H?.021:.012));const Nt=E?.26:H?.155:X?.207:.194,mt=(D,O,J=!1)=>{for(let $=1;$<D.length;$++){const at=J?O:D,yt=J?D:O;f.push(at[$-1],yt[$-1],yt[$],at[$-1],yt[$],at[$])}},kt=Ft?[0,.09,.18,.34,.48,.59,.68,.82,.935,1]:[0,.18,.48,.68,.86,1],qt=(D,O)=>{const J=V*(Ct+(dt-Ct)*D),$=H?.201:E?.085:X?.179:S==="santafeMX5"?.112:.157,at=Math.max(0,(O-J)/(V-J)),yt=Math.max(0,(J-O)/(J-Nt)),Ut=$*(.32*at+.68*at**2)+.038*yt**3+.018*Math.exp(-(((yt-.48)/.22)**2)),Ht=(X?.029:.023)*Math.pow(Math.abs(2*D-1),2);return q-Ut-Ht-ct*Math.max(0,1-(D-gt)*j/.47)**2};for(const D of[-1,1]){let O;for(const[J,$]of St){const at=kt.map(yt=>{const Ut=Nt+($-Nt)*yt;return At([it(J)+ut(J,Ut,1),Ut,D*qt(J,Ut)],Y,1,Ot+J*500,Qt+120+126*(1-Ut/V))});O&&mt(O,at,D<0),O=at}}const Kt=Ft?[-1,-.945,-.848,-.69,-.39,0,.39,.69,.848,.945,1]:[-1,-.85,-.54,0,.54,.85,1],fe=D=>.044*(1-.38*D*D-.62*D**6);let se;for(let D=1;D<St.length;D++){const[O,J,$]=St[D];(!se||St[D-1][2]!==$)&&(se=ie(St[D-1][0],St[D-1][1],$));const at=ie(O,J,$);mt(se,at,!0),se=at}for(const D of[!0,!1]){const[O,J]=D?St.at(-1):St[0];let $;for(const at of kt){const yt=Nt+(J-Nt)*at,Ut=Kt.map(Ht=>{const Et=D?(1-O)*j*(1-Ht**4)*(at===1?.79:at===0?.64:.92+.08*Math.sin(at*Math.PI)):ut(O,yt,Ht)+(E?0:.05*(1-Ht*Ht)*Math.sin(Math.PI*2*at)**2);return At([it(O)+Et,yt+fe(Ht)*at,qt(O,yt)*Ht],!D&&E?C:Y,1,!D&&E?0:Ot+(D?156*(1+Ht):320+90*(1+Ht)),D?Qt+4+110*(1-at):E?0:Qt+4+110*(1-at))});$&&mt($,Ut,!D),$=Ut}}if(E){if(W(-N+.05,T,.26,.48,q-.12,l),W(-N+.23,T-.19,.44,.81,q-.26,u),A==="box")W(-N,T-.025,.78,2.38,q-.01,C);else{W(-N,T-.025,.78,.895,q-.01,C);for(const D of[-1,1])B(D*(q-.01),-N,T-.025,.89,1.13,C);P(-N,.88,0,.25,q-.01,C)}if(A==="box"){let D;for(const[O,J,$]of[[T,2.34,.745],[T+.34,2.31,.725],[T+.71,2.17,.688],[T+1.01,1.94,.648]]){const at=[[-$,1.912],[-$,J-.04],[-$+.08,J],[0,J+.024],[$-.08,J],[$,J-.04],[$,1.912]].map(([yt,Ut])=>At([O,Ut,yt],C,1));D&&mt(D,at,!0),D=at}for(const O of[-1,1]){const J=O*q;for(const $ of[.78,2.34])B(J,-N,T-.025,$,$+.04,h);for(const $ of[-N,-N+.74,T-.89,T-.08])B(J,$,$+.042,.78,2.38,u);for(const $ of[.93,1.54,2.17])B(J+O*.005,-N+.7,-N+.82,$,$+.066,h);B(J,T-.98,T-.94,1.02,1.64,u)}for(const O of[-q+.07,0,q-.07])P(-N-.006,.79,O,1.58,.022,u)}else for(const D of[-1,1]){for(const O of[.815,1.035])B(q*D,-N,T-.02,O,O+.025,K);for(const O of[-N+.04,-N+1.35,T-.12])B(q*D,O,O+.05,.81,1.12,h)}if(A==="truck"){const D=T-.025;W(-N+.018,D,.889,.905,q-.027,u);for(const O of[-1,1]){const J=O*(q-.041);It([-N,.9,J],[D,.9,J],[D,1.13,J],[-N,1.13,J],K),It([-N,1.13,J],[D,1.13,J],[D,1.13,J+O*.033],[-N,1.13,J+O*.033],C),B(J,-N+.12,D-.12,.62,.705,h)}P(-N+.025,.9,0,.23,q-.04,C)}}if(A==="truck"){const D=O=>{const J=(O-V*Rt)/(Lt-.043-V*Rt);return T+(it(Jt)-T)*J-.044};It([D(1.31),1.31,-.61],[D(1.31),1.31,.61],[D(1.787),1.787,.61],[D(1.787),1.787,-.61],F);for(let O=-1;O<=1;O++)P(D(1.31)-.008,1.32,O*.28,.46,.018,C);for(let O=-2;O<=2;O++)P(-N-.008,.812,O*.347,.29,.017,h)}It([-N+.12,Nt,-q+.09],[N-.13,Nt,-q+.09],[N-.13,Nt,q-.09],[-N+.12,Nt,q-.09],l);for(const D of[-1,1]){const O=D*(qt(Z,Dt)-.12);if(It([it(Z)+.016,Dt+.023,O],[it(Z)-.012,Dt+.047,O],[it(Z)-.026,Dt+.063,0],[it(Z)+.006,Dt+.051,0],l),A==="suv"||A==="mpv"){const J=D*(q-.238),$=at=>[it(Jt+(_t-Jt)*at),Lt-.002+.046*Math.sin(Math.PI*at),J];for(const at of[0,.25,.5,.75]){const yt=$(at),Ut=$(at+.25);It(yt,Ut,[Ut[0],Ut[1]-.04,J],[yt[0],yt[1]-.04,J],u),It(yt,Ut,[Ut[0],Ut[1],J-D*.034],[yt[0],yt[1],J-D*.034],h)}}}E&&P(-N-.009,.36,0,.108,.213,14212058);for(const D of[-1,1]){E&&(P(-N-.012,.36,D*(q-.31),.125,.161,m),P(-N-.017,.378,D*(q-.27),.085,.047,h),P(-N-.017,.373,D*(q-.19),.102,.031,16095816));const O=it(Z)-(E?.14:X?.56:.24),J=rt+.04,$=(Et,Tt,Yt)=>[O+Et,J+Tt,D*(q+Yt)];It($(-.05,0,-.1),$(.05,0,-.1),$(.04,.08,.098),$(-.04,.08,.098),l);const at=[[-.035,0],[.122,.006],[.155,.071],[.128,.122],[.003,.134],[-.035,.095]],yt=(Et,Tt)=>at.map(([Yt,ae])=>At($(Et,ae*(E?1.7:1),Yt),Tt)),Ut=yt(-.041,l),Ht=yt(.039,E||X?l:C);mt([...Ut,Ut[0]],[...Ht,Ht[0]]);for(const[Et,Tt]of[[Ut,u],[Ht,E||X?l:C]]){const Yt=At($(Et===Ut?-.042:.081,E?.11:.07,.06),Tt);for(let ae=0;ae<6;ae++)f.push(Et[ae],Et[(ae+1)%6],Yt)}for(const Et of[bt,ft]){const Tt=E&&Et===bt?.257:U,Yt=Ft?20:12,ae=(Vt,ce,de,Me,ve=Yt)=>Array.from({length:ve},(we,Ce)=>{const Ge=Ce*Math.PI*2/Yt,He=Math.cos(Ge),en=Math.sin(Ge),nn=[Et+He*Vt*Tt,Tt+en*Vt*Tt,D*(q+ce-.016)];return Me?At(nn,Y,Me,Ot+458+He*de*40,Qt+294-en*de*40):At(nn,l)});let ge=ae(1,-.202,0,0);const ye=(Vt,ce,de,Me)=>{const ve=ae(Vt,ce,de,Me);mt(ge.concat(ge[0]),ve.concat(ve[0]),D<0),ge=ve};ye(1,.002,0,0),ge=ae(1,.002,1,3),Ft&&ye(.9,.023,.9,3),ye(.69,.022,.69,3),Ft&&ye(.55,.008,.55,3);const pe=At([Et,Tt,D*(q+.01)],Y,3,Ot+458,Qt+294);for(let Vt=0;Vt<Yt;Vt++)f.push(pe,ge[Vt],ge[(Vt+1)%Yt]);if(!E||Et===ft){const Vt=ae(1.105,.004,0,0,Yt/2+1),ce=ae(1,.003,0,0,Yt/2+1);mt(Vt,ce,D<0)}}}const ot=Bt(.012,-N+.154,N-.175,q-.048,.31),st=At([0,.012,0],1053205);for(let D=0;D<8;D++)f.push(st,At(ot[D],3356476),At(ot[(D+1)%8],3356476))}if(!i.length)return null;const g=new Ee;g.setAttribute("position",new he(i,3)),g.setAttribute("color",new he(a,3)),g.setAttribute("carFinish",new he(s,1));const x=c.texture(n);g.setAttribute("uv",new he(n,2)),g.setIndex(f),g.computeVertexNormals();const d=new Ie(g,new ea({map:x,vertexColors:!0,roughness:.39,side:yn}));return x&&d.material.addEventListener("dispose",()=>x.dispose()),d.material.onBeforeCompile=p=>{p.vertexShader=`attribute float carFinish; varying float vCarFinish;
`+p.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCarFinish=carFinish;`),p.fragmentShader=`varying float vCarFinish;
`+p.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        vec4 vehiclePaint=texture2D(map,vMapUv);
        if(vMapUv.x>0.)diffuseColor*=vehiclePaint;
      #endif
    `).replace("#include <opaque_fragment>",`
      if(vCarFinish>.5 && dot(vViewPosition,vViewPosition)<3844.){
        vec3 rayCar=normalize(vViewPosition);
        vec3 reflCar=inverseTransformDirection(reflect(-rayCar,normal),viewMatrix);
        float upCar=reflCar.y;
        float edgeCar=pow(1.-clamp(dot(normal,rayCar),0.,1.),3.);
        float horizonCar=1.-smoothstep(.015,.19,abs(upCar-.11));
        float skyCar=smoothstep(.00,.20,upCar);
        vec3 tintCar=mix(vec3(.035,.043,.048),vec3(.35,.49,.64),skyCar);
        tintCar+=horizonCar*vec3(.37,.39,.41);
        float nearCar=1.-smoothstep(24.,62.,length(vViewPosition));
        if(vCarFinish>2.5){
          outgoingLight+=tintCar*(.025+.31*diffuseColor.r)*nearCar;
        }else if(vCarFinish>1.5){
          float cloudCar=smoothstep(.38,.82,sin(reflCar.z*15.+upCar*11.)*.28+sin(reflCar.x*9.-upCar*18.)*.24+.36);
          outgoingLight=outgoingLight*.83+tintCar*(.054+.21*edgeCar+.10*cloudCar)*nearCar+vec3(.004,.006,.009);
        }else{
          float clearCoat=.042+.19*edgeCar;
          float glint=pow(max(dot(reflCar,vec3(.42,.81,.405)),0.),64.);
          outgoingLight=outgoingLight*(.86+.13*skyCar)+
            (tintCar*clearCoat+vec3(.39,.37,.34)*glint)*nearCar;
        }
      }
      #include <opaque_fragment>`)},d.name="항공 주차 차량 추정",d.userData.siteBackdrop=!0,d.receiveShadow=!0,d.userData.count=r.length,d.userData.vehicles=r,d}const Se=384;function H0(t,[e,c]){if(!t?.texture?.image||typeof document>"u")return null;const n=document.createElement("canvas"),{west:i,east:a,south:s,north:f}=t;try{n.width=n.height=Se;const r=n.getContext("2d",{willReadFrequently:!0});return r.drawImage(t.texture.image,192+2*(i-e),192+2*(c-f),2*(a-i),2*(f-s)),{rgba:r.getImageData(0,0,Se,Se).data,e,n:c,at(l,u){const h=Math.floor(192+2*(l-e)),m=Math.floor(192+2*(c-u));return h>=0&&m>=0&&h<Se&&m<Se?4*(m*Se+h):-1}}}catch{return null}finally{n.width=n.height=0}}function _0(t,e,[c,n],[i,a]){if(!t||e.width<4.5||e.width>8||e.lanes||e.oneway||e.paintFlow==="one-way"||e.bridge||e.tunnel||e.ramp||!["minor","residential","unclassified","tertiary"].includes(e.roadClass)||e.service||e.tracktype||e.surface&&!["asphalt","concrete","paved"].includes(e.surface)||Ja(e).lanes||e.highway==="living_street"||e.subclass==="living_street")return!1;const s=Math.hypot(i-c,a-n);if(s<9||s>120)return!1;const f=(i-c)/s,r=(a-n)/s,o=t.rgba,l=u=>u<0||o[u+3]<250?-999:Math.min(o[u],o[u+1])-o[u+2];for(const u of[0,.5,-.5]){let h=0;for(let m=0;m<12;m++){const g=s*(m+.5)/12,x=c+g*f-u*r,d=n+g*r+u*f,p=t.at(x,d),v=t.at(x-r,d+f),b=t.at(x+r,d-f),y=l(v),w=l(b);if(p<0||Math.abs(y)>=24||Math.abs(w)>=24)continue;const L=o[p+1]-Math.max(o[v+1],o[b+1]);if(l(p)<80&&L<30)continue;const S=o[p]-o[p+1];S>=0&&S<62&&l(p)>2*S&&l(p)>Math.max(18,Math.max(y,w)+14)&&o[p]>100&&h++}if(h>=9)return!0}return!1}function N0(t,e,c,n,i){if(!t)return[];const a=e.parking||[],s=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(d=>["water","field","wood","park","grass","beach"].includes(d.kind)),...e.forestLots||[]],f=e.full?.roads||e.roads,{rgba:r,e:o,n:l}=t,u=[],h=new Uint8Array(Se*Se);for(let d=0;d<h.length;d++){const p=d*4,v=r[p],b=r[p+1],y=r[p+2];if(r[p+3]!==255)continue;const w=Math.max(v,b,y),L=Math.min(v,b,y);L>165&&w-L<36?h[d]=1:w<65&&w-L<25?h[d]=2:L>=120&&w<178&&w-L<23?h[d]=3:y>90&&y-v>35&&y-b>16?h[d]=4:v>110&&v-b>47&&v-y>36&&(h[d]=5)}const m=new Int32Array(h.length);for(let d=0;d<h.length&&u.length<96;d++){if(!h[d])continue;const p=h[d];h[d]=0,m[0]=d;let v=1;for(let nt=0;nt<v;nt++){const ft=m[nt];for(let bt=0;bt<4;bt++){const wt=ft+(bt===0?1:bt===1?-1:bt===2?Se:-Se);h[wt]===p&&Math.abs(wt%Se-ft%Se)<=1&&(m[v++]=wt,h[wt]=0)}}if(v<15||v>45)continue;let b=0,y=0;for(let nt=0;nt<v;nt++)b+=m[nt]%Se,y+=Math.floor(m[nt]/Se);if(b/=v,y/=v,!m.subarray(0,v).includes(Math.round(y)*Se+Math.round(b)))continue;let w=0,L=0,S=0;for(let nt=0;nt<v;nt++){const ft=m[nt]%Se-b,bt=y-Math.floor(m[nt]/Se);w+=ft*ft,L+=bt*bt,S+=ft*bt}const M=Math.atan2(2*S,w-L)/2,k=Math.cos(M),A=Math.sin(M);let C=0,j=0;for(let nt=0;nt<v;nt++){const ft=m[nt]%Se-b,bt=y-Math.floor(m[nt]/Se);C=Math.max(C,Math.abs(k*ft+A*bt)),j=Math.max(j,Math.abs(k*bt-A*ft))}if(C+=.5,j+=.5,C<2.8||C>5.2||j<1.2||j>2.35||C<1.7*j||v<.58*4*C*j)continue;const z=o+(b+.5-192)/2,R=l-(y+.5-192)/2,U=[z,R],_=Math.hypot(z-o,R-l);if(_>88)continue;const V=a.some(nt=>te(nt,U,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([ft,bt])=>te(nt,[z+ft*k-bt*A,R+ft*A+bt*k],!0)===0));if(!V){if(a.some(ft=>te(ft,U,!0)<9)||v<.66*4*C*j)continue;let nt=0;for(const ft of[-3,3])for(const bt of[-.8,0,.8]){const wt=t.at(z+ft*k-bt*A,R+ft*A+bt*k),ht=Math.max(r[wt],r[wt+1],r[wt+2]),Pt=Math.min(r[wt],r[wt+1],r[wt+2]);wt>=0&&r[wt+3]===255&&Pt>42&&ht<162&&ht-Pt<30&&nt++}if(nt<4)continue}const E=nt=>Array.from(m.subarray(0,v),ft=>r[4*ft+nt]).sort((ft,bt)=>ft-bt)[v>>1],X=[E(0),E(1),E(2)];if(p!==1){let nt=0;for(const ft of[-1,1])for(const bt of[-1,0,1]){const wt=ft*(j*.5+.55),ht=t.at(z+bt*k-wt*A,R+bt*A+wt*k);if(ht<0||r[ht+3]!==255)continue;const Pt=X[1]-r[ht+1];(p===2?Pt<-34:p===3?Pt>32:Math.max(...X.map((vt,et)=>Math.abs(vt-r[ht+et])))>44)&&nt++}if(nt<5)continue}const[H,N]=c(U),[q,lt]=c([z+k,R+A]);Math.abs(H)<n/2+3&&Math.abs(N)<i/2+3||s.some(nt=>nt.points?.length&&te(nt,U,!0)<6.25)||f.some(nt=>te(nt,U,!1)<((nt.width||5)/2+2.5)**2)||u.push({x:H,z:N,c:q-H,s:lt-N,dist:_,mapped:V,roof:X,length:C,width:j,seed:Math.imul(Math.round(z*2),73856093)^Math.imul(Math.round(R*2),19349663)})}const g=[],x=new Set;for(const d of u){let p,v;for(const b of u){if(d.mapped!==b.mapped)continue;const y=b.x-d.x,w=b.z-d.z,L=Math.abs(w*d.c-y*d.s);L<2.1||L>3.8||Math.abs(y*d.c+w*d.s)>1.1||Math.abs(d.c*b.s-d.s*b.c)>.22||(w*d.c-y*d.s<0?p=b:v=b)}(d.mapped&&(p||v)||p&&v)&&(x.add(d),p&&x.add(p),v&&x.add(v))}for(const d of[...x].sort((p,v)=>p.dist-v.dist))if(g.some(p=>Math.abs((p.x-d.x)*d.c+(p.z-d.z)*d.s)<4.7&&Math.abs((p.z-d.z)*d.c-(p.x-d.x)*d.s)<2.1)||g.push(d),g.length===24)break;return g}function V0(t,e,c,n,i){return!n||i||!t.official||t.industrial===!1||t.building||t.holes?.length||t.landmark||t.sign||t.size||t.residential||t.levels||t.housingFloors||t.roofEvidence||t.registryHeight||t.explicitHeight||t.estimated!==!0||t.floors!==1||t.height!==3||t.useGroup&&t.useGroup!=="unknown"||e<240||c<17||e/c<6?0:xi(e,c>=30||e>=420?"warehouse":"factory")}function T0(t,e,c,n,i){const a=(o,l)=>-t(o,l);a.connected=!0;let s=-1/0,f=1/0;for(const o of e)for(let l=0;l<o.length;l++){const u=o.at(l-1),h=o[l];s=Math.max(s,-Yo(a,...u,...h)),i&&(f=Math.min(f,Yo(t,...u,...h)))}const r=i?Math.min(c,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):c;return Math.max(r,s-n+.23)}function W0(t,e,c){return!t.estimated||t.registryHeight||t.explicitHeight||t.size||t.roofEvidence||t.levels||t.housingFloors||t.residential||t.holes?.length||t.landmark||t.sign||t.industrial===!1||t.building||t.useGroup&&t.useGroup!=="unknown"?e:!t.official&&!t.floors&&c>=4e3&&e===8?xi(c,"warehouse"):t.official?t.floors===2&&e===6&&c>=420?7.5:t.floors!==1||e!==3?e:c<100?4:c<400?5.5:7:e}const le=200;function G0(t){if(t.length<180||t.length>2800||t.some(d=>d%le===0||d%le===le-1||d<le||d>=le*(le-1)))return null;let e;for(let d=0;d<90;d+=2){const p=d*Math.PI/180,v=Math.cos(p),b=Math.sin(p);let y=1/0,w=-1/0,L=1/0,S=-1/0;for(const C of t){const j=C%le+.5,z=Math.floor(C/le)+.5,R=j*v+z*b,U=z*v-j*b;y=Math.min(y,R),w=Math.max(w,R),L=Math.min(L,U),S=Math.max(S,U)}const M=w-y+1,k=S-L+1,A=M*k;(!e||A<e.area)&&(e={c:v,s:b,w:M,d:k,area:A,u:(y+w)/2,v:(L+S)/2})}if(t.length<e.area*.7||Math.min(e.w,e.d)<9||Math.max(e.w,e.d)>75)return null;const{w:c,d:n,c:i,s:a,u:s,v:f}=e,r=new Uint16Array(Math.ceil(c)),o=new Uint16Array(Math.ceil(n));for(const d of t){const p=d%le+.5,v=Math.floor(d/le)+.5;r[Math.floor(p*i+v*a-s+c/2)]++,o[Math.floor(v*i-p*a-f+n/2)]++}function l(d,p){let v=0,b=d.length;for(;v<b&&d[v]<p*.55;)v++;for(;b>v&&d[b-1]<p*.55;)b--;return[v,b]}const[u,h]=l(r,n),[m,g]=l(o,c);if(h-u<9||g-m<9||(h-u)*(g-m)<170)return null;let x=0;e.u+=(u+h-c)/2,e.v+=(m+g-n)/2,e.w=h-u,e.d=g-m;for(const d of t){const p=d%le+.5,v=Math.floor(d/le)+.5;Math.abs(p*i+v*a-e.u)<=e.w/2&&Math.abs(v*i-p*a-e.v)<=e.d/2&&x++}return x<.89*e.w*e.d||x<.9*t.length?null:e}function O0(t,e=[0,0]){if(t?.length!==4*le*le)return[];const c=new Uint8Array(le*le),n=[];for(let i=0;i<c.length;i++){const a=i*4,s=t[a],f=t[a+1],r=t[a+2];t[a+3]===255&&s>=122&&f>=135&&r>=135&&f>=s-8&&r>=f-12&&r-s<65&&(c[i]=1)}for(let i=0;i<c.length;i++){let g=function(y,w){const[L,S]=m(y,w);if(L<0||S<0||L>=le||S>=le)return NaN;const M=(Math.floor(S)*le+Math.floor(L))*4;return t[M+3]===255?(t[M]+t[M+1]+t[M+2])/3:NaN};if(!c[i])continue;c[i]=0;const a=[i];for(let y=0;y<a.length;y++){const w=a[y];for(const L of[w-le,w+le,w-1,w+1])!c[L]||Math.abs(w%le-L%le)>1||(c[L]=0,a.push(L))}const s=G0(a);if(!s)continue;const{c:f,s:r,w:o,d:l,u,v:h}=s,m=(y,w)=>[(u+y)*f-(h+w)*r,(u+y)*r+(h+w)*f];let x=0,d=0;for(const y of[-1,1])for(const w of[!0,!1]){let L=0,S=0;for(let M=-5;M<=5;M++){const k=j=>w?g(y*(o/2+j),l*M/13):g(o*M/13,y*(l/2+j)),A=k(-2),C=k(2);A-C>30&&L++,C<90&&A-C>55&&S++}L>=8&&x++,S>=7&&d++}if(x<3||!d)continue;const p=(y,w)=>{const[L,S]=m(y,w);return[e[0]+L-le/2,e[1]+le/2-S]},v=(o-1)/2,b=(l-1)/2;n.push({area:a.length,points:[p(-v,-b),p(v,-b),p(v,b),p(-v,b)],c:f,s:r,l:v,h:b,centre:p(0,0)})}return n}function Q0(t,e,c){const n=[],i=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...e.parking||[],...e.forestLots||[]];for(const{area:a,points:s,c:f,s:r,l:o,h:l,centre:[u,h]}of t){if(Math.hypot(u-c[0],h-c[1])>85||4*o*l<180||!e.buildings.some(d=>d.industrial===!0&&d.points?.length&&te(d,[u,h],!0)<6400))continue;const m=([d,p])=>[(d-u)*f-(p-h)*r,(d-u)*r+(p-h)*f];if(i.some(d=>d.points?.length&&Xn(d.points.map(m),o*2,l*2))||(e.full?.roads||e.roads).some(d=>{const p=No(d)+.5;return d.points.some((v,b)=>b&&ta(m(d.points[b-1]),m(v),o+p,l+p))}))continue;const g=Hr(s,[],a);if(g<=3)continue;const x={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(x),i.push(x),n.length===3)break}return n}function Z0(t,e,c){if(!t?.texture?.image||typeof document>"u"||!e.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=le;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:r}=t;i.drawImage(t.texture.image,a-c[0]+le/2,c[1]-s+le/2,f-a,s-r);const o=O0(i.getImageData(0,0,le,le).data,c);return Q0(o,e,c)}catch{return[]}finally{n.width=n.height=0}}function Ws(t){const e=t.points.map(n=>n[0]),c=t.points.map(n=>n[1]);return{block:t,x0:Math.min(...e),x1:Math.max(...e),y0:Math.min(...c),y1:Math.max(...c),area:Math.abs(We(t.points))/2}}function q0(t,e){const c=t.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(Ws),n=new Set;if(!c.length)return n;for(const i of t){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=Ws(i);if(!(a.area>0))continue;let s=null;for(const f of c){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const r=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(r<.65*o))try{const u=go.intersection([i.points],[f.block.points]).reduce((h,[m,...g])=>h+Math.abs(We(m))/2-g.reduce((x,d)=>x+Math.abs(We(d))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&e(s)&&n.add(i)}return n}function Qi(t,e,c,n=!1){if(t.length!==4||![3,4,5,9,10,11].includes(e))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=t.map((u,h)=>i(u,t[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&e===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,m]=t[u],g=t[(u+1)%4],x=t[(u+3)%4];if(Math.abs((g[0]-h)*(x[0]-h)+(g[1]-m)*(x[1]-m))>f*a[u]*a[(u+3)%4])return null}const r=a[0]<a[1]?0:1,o=e===3?1.65:e===9?2.5:e===10?1.35:e===11?2.25:2.8,l=e===3?.21:e===9?.24:e===10?.15:e===11?.14:.075;return{i:r,rise:Math.min(o,c*(e>=9?.3:.28),a[r]*l)}}function Co(t,e,c){let n=!1;for(let i=0,a=t.length-1;i<t.length;a=i++){const[s,f]=t[i],[r,o]=t[a];f>c!=o>c&&e<(r-s)*(c-f)/(o-f)+s&&(n=!n)}return n}function X0(t,e,c,n){const i=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[t,Math.max(0,Math.min(255,e-i)),Math.max(0,Math.min(255,c-(i-a)))]}function ka(t){if(!t.length)return 0;const e=t.slice().sort((n,i)=>n-i),c=e.length>>1;return e.length%2?e[c]:(e[c-1]+e[c])/2}function Gs(t){if(t.length<5)return t;const e=t.map(i=>i.l).sort((i,a)=>i-a),c=e[Math.floor(e.length*.2)],n=t.filter(i=>i.l>=c);return n.length>=5?n:t}function Os(t){return new ee().setRGB(ka(t.map(e=>e.r))/255,ka(t.map(e=>e.g))/255,ka(t.map(e=>e.b))/255,"srgb")}function K0(t,e,c,n,i){if(!Co(t,c,n)||e.some(a=>Co(a,c,n)))return 0;if(!(i>0))return 2;for(const[a,s]of[[i,0],[-i,0],[0,i],[0,-i]])if(!Co(t,c+a,n+s)||e.some(f=>Co(f,c+a,n+s)))return 1;return 2}function Y0({points:t,holes:e=[]},c,n=[0,0]){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[M,k]of t)i=Math.min(i,M),a=Math.max(a,M),s=Math.min(s,k),f=Math.max(f,k);const r=Math.min(Math.max(a-i,0),Math.max(f-s,0)),o=Math.min(1.2,Math.max(.35,r*.12)),l=[],u=[],h=[];let m=0,g=0,x=0,d=0,p=0,v=0,b=0,y=0,w;for(let M=1;M<8;M++)for(let k=1;k<8;k++){const A=i+(a-i)*M/8,C=s+(f-s)*k/8,j=K0(t,e,A,C,o);if(!j)continue;m++;const z=M>=3&&M<=5&&k>=3&&k<=5;z&&g++;const R=c(A,C);if(!R)continue;const[U,_,V]=X0(R[0],R[1],R[2],n),E={r:U,g:_,b:V,l:.2126*U+.7152*_+.0722*V};if(_>U*1.2&&_>V*1.2){z&&x++,d++,p+=U,v+=_,b+=V,y+=U*U+_*_+V*V,h.push(E),ArrayBuffer.isView(R)&&(w??=new Map,w.has(R.buffer)||w.set(R.buffer,new Set),w.get(R.buffer).add(R.byteOffset));continue}(j===2?l:u).push(E)}if(d>=16&&d>=.82*m&&g>=4&&x>=.75*g&&(!w||[...w.values()].some(M=>M.size>=12))){const M=p/d,k=v/d,A=b/d;if(y/d-M*M-k*k-A*A<=432)return Os(Gs(h))}const L=l.length>=5?l:l.concat(u),S=Gs(L);return S.length<5?null:Os(S)}function Qs(t){if(!t)return null;try{return $0(t)}catch{return null}}function $0({texture:t,west:e,east:c,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(t.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,o)=>{const l=Math.floor((r-e)*512/(c-e)),u=Math.floor((n-o)*512/(n-i)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function J0(t,e,c=[0,0]){let n;if(e){const i=Qs(e.near),a=Qs(e.far);(i||a)&&(n=(s,f)=>i?.(s,f)??a?.(s,f))}for(const i of t){if(i.far)continue;const a=i.mesh.geometry.attributes.color;for(const s of i.parts){if(!s.roof)continue;const{block:f,end:r,original:o}=s.roof,l=n&&Y0(f,n,c),u=l?o.clone().lerp(l,.87):o;for(let h=s.start;h<r;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function tu([t,e,c,n],i,a,s){const f=(g,x)=>Math.hypot(x[0]-g[0],x[2]-g[2]),r=(f(t,e)+f(n,c))/2,o=Math.min(8,Math.max(1,Math.round(r/7))),l=Math.max(1,Math.round((f(t,n)+f(e,c))/3)),u=8,h=(g,x,d,p,v)=>[g[0]+d*(x[0]-g[0]),g[1]+p,g[2]+d*(x[2]-g[2]),v,d*o,-3,g[6]],m=[];for(let g=0;g<o;g++){const x=(g+.5)/o,d=h(t,e,x,0,0),p=h(n,c,x,0,l);let v,b;for(let y=0;y<=u;y++){const w=(g+y/u)/o,L=i*(1-(2*y/u-1)**2),S=h(t,e,w,L,0),M=h(n,c,w,L,l);y&&(a(v,S,M,b),m.push([v,d,S],[b,M,p])),v=S,b=M}}s(m)}function eu(t,e,c,n){const i=[],a=new Set;if(!e?.length)return a;for(const s of t){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const r=Qi(f,Zt.greenhouse,s.height,!0);if(!r)continue;const[o,l]=f[r.i],[u,h]=f[(r.i+1)%4],[m,g]=f[(r.i+3)%4],[x,d]=f[(r.i+2)%4],p=(Math.hypot(u-o,h-l)+Math.hypot(x-m,d-g))/2,v=(m-o+x-u)/2,b=(g-l+d-h)/2,y=Math.hypot(v,b);if(p<4||p>10||y<16||y<2.8*p||c?.some(S=>f.some(M=>te(S,M,!0)===0))||Ci(s,s.height,e)!==Zt.barn)continue;const[w,L]=f.reduce(([S,M],[k,A])=>[S+k/4,M+A/4],[0,0]);i.push({block:s,cx:w,cy:L,w:p,l:y,dx:v/y,dy:b/y})}for(const s of i){let f,r;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,m=Math.abs(h)-(o.w+s.w)/2;m<-.1||m>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:r=o)}if(f&&r)for(const o of[f,s,r])a.add(o.block)}return a}function nu(t,e){let c=1/0,n;for(let i=0;i<t.length;i++){const a=t.at(i-1),s=t[i],f=s[0]-a[0],r=s[1]-a[1],o=Math.hypot(f,r);if(o<3)continue;const l=-r/o,u=f/o,h=(a[0]+s[0])/2,m=(a[1]+s[1])/2,g=x=>{x<c&&(c=x,n={a,b:s,i,x:h,z:m,nx:l,nz:u,width:o})};g(200-Math.min(o,100));for(const[x,d,p,v,b]of e){if(Math.abs(h-x)>80+Math.abs(p)||Math.abs(m-d)>80+Math.abs(v))continue;const y=Math.min(1,Math.max(0,((h-x)*p+(m-d)*v)*b)),w=x+y*p-h,L=d+y*v-m,S=Math.hypot(w,L),M=(l*w+u*L)/S;S<70&&M>.45&&g(S+14*(1-M)-Math.min(20,o)*.28)}}return n}function ou(t,e){const c=[];for(const n of t){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(e);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],r=i[a][0]-s,o=i[a][1]-f,l=r*r+o*o;if(l>.01&&c.push([s,f,r,o,1/l]),c.length>=1200)return c}}return c}const Fe=[255,255,255],zo=[32,34,39],Zs=[102,46,145],au=[155,203,58],Fn=[11,66,130],gn=[255,194,23],su=[0,109,86],La=[203,39,47],iu=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Fe,Zs,1.05,[[0,.16,Zs],[.84,.16,au]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Fe,1.02,[[0,.1,Fn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Fe,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,su],[.67,.26,La]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,zo,gn,1,[[.89,.11,gn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,gn,Fn,1.08,[[0,.15,Fn],[.85,.15,Fn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,La,Fe,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,gn,Fe,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Fn,Fe,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,zo,gn,1,[[.86,.14,gn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Fe,1,[[.88,.12,La]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,zo,gn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,zo,Fe,1.08,[[.93,.07,gn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Fe,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Fe,1.12,[[0,.12,gn]],"left"],["bank",/^신한은행/,[18,75,173],Fe,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Fe,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Fe,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Fe,Fn,1,[[0,.085,Fn]],"center"]],qs=t=>"rgb("+t.join(",")+")";function ru(t,e){for(const[c,n,i,a,s,f,r]of iu){if(e!==c&&!(e==="store"&&c==="convenience"))continue;const o=n.exec(t);if(!o)continue;const l=t.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:a,height:s,stripes:f,layout:r}}}function lu(t,e,c,n){const{title:i,branch:a,board:s,letter:f,stripes:r,layout:o}=e,l=(x,d,p,v,b)=>{t.fillStyle=qs(x),t.fillRect(d,p,v,b)};l(s,0,0,c,n);for(const[x,d,p]of r)l(p,0,n*x,c,n*d);const u=o==="left",h=o==="plate",m=a?.54:h?.79:.84,g=u?c*.08:a?c*.36:c*.5;h&&l(Fe,.08*c,0,.84*c,n),t.textAlign=u?"left":"center",t.font="bold "+.68*n+"px sans-serif",t.fillStyle=qs(f),t.fillText(i,g,n*.51,c*m),a&&(t.font="bold "+.34*n+"px sans-serif",t.textAlign="right",t.fillText(a,c*.89,n*.54,c*.245))}function Xs(t){return/pharmacy|약국/.test(t)?"#3a1716":/bank|은행/.test(t)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(t)?"#173326":/convenience|supermarket|편의점|마트/.test(t)?"#4a5162":/cafe|restaurant|카페|음식/.test(t)?"#3a2614":"#1c2028"}function cu({a:t,b:e,nx:c,nz:n,height:i,levels:a,base:s=0,owner:f,shops:r,project:o},l){const u=Math.hypot(e[0]-t[0],e[1]-t[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const m=new Map;for(const g of r){const{name:x,kind:d,floor:p=1}=g;if(!Number.isInteger(p)||p<1||p>a||typeof x!="string"||!x.trim())continue;m.has(p)||m.set(p,new Map);let v=1/0;if(o&&g.point?.every(Number.isFinite)){const[b,y]=o(g.point);v=(b-t[0])*n-(y-t[1])*c}m.get(p).set(x,{name:x,kind:d,along:v})}for(const[g,x]of m){const d=g>1,p=.86*u/x.size;let v=0;const b=[...x.values()];o&&b.sort((y,w)=>y.along-w.along||y.name.localeCompare(w.name,"ko"));for(const{name:y,kind:w}of b){const L=d?null:ru(y,w),S=d?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,L?.height??.28*h)),M=s+(d?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(v+++.5)/x.size;l.push({profile:L,owner:f,name:y,kind:w,glass:d,nx:c,nz:n,y:M,h:S,w:p*.96,x:t[0]+(e[0]-t[0])*k+c*.065,z:t[1]+(e[1]-t[1])*k+n*.065})}}}function fu(t,{profile:e,name:c,kind:n,glass:i,w:a,h:s},f,r,o,l){if(t.save(),t.translate(f,r),t.scale(o/a,l/s),e){lu(t,e,a,s),t.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(t.fillStyle=Xs(n),t.fillRect(0,0,a,s),t.fillStyle="#ffffff25",t.fillRect(0,0,a,.06*s),u&&(t.fillStyle="#f6f5f2",t.fillRect(0,0,u,s),t.font="bold "+.75*s+"px sans-serif",t.fillStyle=Xs(n),t.fillText("약",u/2,s/2)));const h=(a-u)*.89,m=(a+u)/2;t.font="bold "+.68*s+"px sans-serif",t.fillStyle="#ffffff",i&&(t.lineWidth=s*.075,t.strokeStyle="#14171d",t.lineJoin="round",t.strokeText(c,m,s/2,h)),t.fillText(c,m,s/2,h),t.restore()}const Po=()=>{};function uu(t,e){if(!globalThis.document||!e?.length)return Po;const c=[];for(const b of e)b.shops?.length&&cu(b,c);if(!c.length)return Po;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(c.length/6)),a=Math.ceil(c.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Po;n.width=i*s,n.height=a*f;const r=n.getContext("2d");if(!r)return Po;r.textAlign="center",r.textBaseline="middle";const o=[],l=[],u=[];c.forEach((b,y)=>{const{x:w,y:L,z:S,nx:M,nz:k,w:A,h:C}=b,j=y%i*s+3,z=Math.floor(y/i)*f+3;fu(r,b,j,z,s-6,f-6);for(const[U,_]of[[0,0],[1,0],[1,1],[0,1]]){const V=(U-.5)*A;o.push(w+k*V,L+(_-.5)*C,S-M*V),l.push((j+(t.scale.x<0?1-U:U)*(s-6))/n.width,1-(z+(1-_)*(f-6))/n.height)}const R=y*4;u.push(R,R+1,R+2,R,R+2,R+3)});const h=new Ee;h.setAttribute("position",new he(o,3)),h.setAttribute("uv",new he(l,2)),h.setIndex(u);const m=new uo(n);m.colorSpace=mo,m.anisotropy=4;const g=new qa({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),x=new Ie(h,g);x.name="지도 상호 · 간판과 유리 글자",x.userData.siteBackdrop=x.userData.__noGtao=!0,t.add(x);let d=!1;function p(){if(d)return;let b=0;const y=h.index;for(let w=0;w<c.length;w++)c[w].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(w*6,w*6+6),b),b+=6);y.needsUpdate=!0,h.setDrawRange(0,b),x.visible=b>0}p();function v(){d||(d=!0,t.remove(x),h.dispose(),g.dispose(),m.dispose())}return v.sync=p,v}function hu(t,e,c,n,i,a,s){const f=i-c,r=s-n;let[o,l]=t.at(-1);for(const[u,h]of t){const m=u-o,g=h-l,x=f*g-r*m;if(Math.abs(x)>1e-8){const d=((o-c)*g-(l-n)*m)/x;if(d>0&&d<1&&1.2+d*(a-1.2)<e+.25){const p=((o-c)*r-(l-n)*f)/x;if(p>=0&&p<=1)return!0}}o=u,l=h}return!1}function Ks({mesh:t,parts:e},c,n,i,a,s){let f=!1,r=0;for(const h of e){const m=s||!c.some(([g,x])=>h.rings.some(d=>hu(d,h.H,g,x,n,i,a)));m&&r++,h.mesh.visible!==m&&(h.mesh.visible=m,f=!0)}if(!f)return!1;if(t.visible=r>0,!r)return!0;const o=t.geometry;if(r===e.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,m=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new $n(m,1).setUsage(Ur))}const l=o.index;let u=0;for(const h of e)if(h.mesh.visible)for(let m=h.start;m<h.end;m++)l.array[u++]=m;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const Ys=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function du(t){const e=new Map,c=[];function n(i,a,s){const f=i,r=a==="ipark2021";if(e.has(f))return e.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=r?l:512,o.height=r?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const m=new uo(o);m.colorSpace=mo,m.anisotropy=4;const g=new qa({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(e.set(f,g),Ys.has(a)&&globalThis.Image){const x=new Image;x.onload=()=>{if(!e.has(f))return;const d=a==="ipark2021"?500/x.naturalWidth:1.14,p=x.naturalWidth*d,v=x.naturalHeight*d;if(u.clearRect(-256,-l/2,512,l),u.drawImage(x,-p/2,-v/2,p,v),r){const b=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>b,g.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},g.needsUpdate=!0}g.userData.mark=a,m.needsUpdate=!0,t?.()},x.src=Ys.get(a),g.addEventListener("dispose",()=>{x.onload=null})}return g}return{add(i,a,s,f,r,o,l,u,h){if(!globalThis.document||!s)return;const m=Math.hypot(o,l);if(Ko(m)<6)return;const g=h?.mark,x=n(s,g,h?.inverse);if(!x)return;const d=g==="ipark2021"?4:g==="raemian2021"?.75:.25,p=.5+(h?.stripe??.24)*.5,v=u*(h?.signHeight??.78),b=Math.min(m*(2-2*p-.09),d===4?2.3:g?7.6:9.6,(u-v-.55)*2/d);if(b<=0)return;const y=new Ie(new Kn(b,b*d),x);y.name="단지 외벽 · "+s,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*p-l*.07/m,v+(a.base||0),r+l*p+o*.07/m),y.rotation.y=-Math.atan2(l,o),y.scale.x=-1,c.push({owner:a,mesh:y}),i.add(y)},show(i){for(const{mesh:a,owner:s}of c)a.visible=s.mesh.visible;for(const a of e.values())a.opacity=i?.48:.95},dispose(){for(const i of e.values())i.map.dispose(),i.dispose();e.clear()}}}const pu=900,jo=.72,$s=12;function mu(t){const e=t.length,c=t.map(([f,r],o)=>{const[l,u]=t[(o+1)%e],h=Math.hypot(l-f,u-r);return{x:f,z:r,l:h,dx:(l-f)/h,dz:(u-r)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<e;f++){const r=c.at(f-1),o=c[f],l=1+r.dx*o.dx+r.dz*o.dz;if(l<.22)return null;const u=(r.dz+o.dz)/l,h=-(r.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const m of c){if(m===r||m===o)continue;const g=o.x-m.x,x=o.z-m.z,d=Math.max(0,Math.min(m.l,g*m.dx+x*m.dz));n=Math.min(n,Math.hypot(g-d*m.dx,x-d*m.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:c,inner:a.map(([f,r],o)=>[c[o].x+s*f,c[o].z+s*r])}:null}function gu(t){const e=t.reduce((s,f)=>s+f.x,0)/t.length,c=t.reduce((s,f)=>s+f.z,0)/t.length;let n=null,i=-1/0;function a(s,f){let r=!1,o=1/0;for(const u of t){const h=s-u.x,m=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+m*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,m-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<m*u.dx/u.dz&&(r=!r)}const l=Math.min(o,6)-.06*Math.hypot(s-e,f-c);r&&o>4.16&&l>i+1e-6&&(i=l,n=[s,f])}a(e,c);for(const s of t)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function xu({ring:t,H:e,U:c,V:n,shell:i,roof:a,quad:s,budget:f}){const r=t.length,o=2*r;if(r>36||o>f)return null;const l=mu(t);if(!l)return null;const{inner:u,edges:h}=l,m=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),x=([M,k])=>{const A=M-t[0][0],C=k-t[0][1];return[M,e+jo,k,(A*c+C*n)/4,(-A*n+C*c)/4,-1]},d=([M,k],A)=>[M,e+A,k];for(let M=0,k=r-1;M<r;k=M++)s(x(t[k]),x(t[M]),x(u[M]),x(u[k]),g),s(d(u[M],0),d(u[k],0),d(u[k],jo),d(u[M],jo),m);const p={rise:jo,quads:o};if(e<24||f-o<$s)return p;const v=gu(h);if(!v)return p;const b=(M,k,A,C=!1)=>[v[0]+M*c-k*n,e+A,v[1]+M*n+k*c,M/3,k/3,C?-1:0],y=(M,k,A=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,j])=>b(C*(2.45+k),j*(1.65+k),M,A)),w=y(.035,0),L=y(1.93,0),S=y(2.12,.09);s(...y(.035,.29),m);for(let M=0,k=3;M<4;k=M++)s(w[k],w[M],L[M],L[k],i),s(L[k],L[M],S[M],S[k],m);s(...y(2.12,.09,!0),g);for(const M of[-1.68,1.68])s(b(-1.5,M,.93),b(-.1,M,.93),b(-.1,M,1.52),b(-1.5,M,1.52),m);return p.quads+=$s,p}const Zi=new Set(["trunk","primary","secondary","tertiary"]),vu=new Set(["minor","residential","unclassified","service"]),bu=new Set(["minor","residential","unclassified"]),yu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),wu=new Set(["school","university","college","kindergarten","civic","government","public"]),Mu=new Set(["school","kindergarten","hospital","civic"]),Su=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,sa=t=>Array.isArray(t)&&Number.isFinite(t[0])&&Number.isFinite(t[1]),vn=t=>!!t&&t!=="no"&&t!=="0",ia=t=>vn(t.bridge)||vn(t.tunnel)||t.brunnel==="bridge"||t.brunnel==="tunnel"||t.location==="underground"||t.layer!=null&&Number(t.layer)!==0;function ku(t){const e=Zi.has(t.roadClass)&&t.roadClass!=="trunk"||t.roadClass==="trunk"&&!vn(t.motorroad);return(e||vu.has(t.roadClass))&&!vn(t.ramp)&&!vn(t.motorroad)&&!ia(t)&&!/^grade[2-5]$/.test(t.tracktype)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40&&(t.surface==="asphalt"||e&&t.width>=6&&(!t.surface||t.surface==="paved"))}function Js(t){return!t?.roadClass||vn(t.ramp)||vn(t.motorroad)||ia(t)||!(Number.isFinite(t.width)&&t.width>=5.5&&t.width<=40)||!Zi.has(t.roadClass)&&!bu.has(t.roadClass)?!1:Ja(t).centerline}function Lu(t){return yu.has(t?.roadClass)&&!vn(t.ramp)&&!vn(t.motorroad)&&!ia(t)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40}function Au(t,e){const c=t?.points;if(![1,2,3].includes(t?.kind)||ia(t)||!Array.isArray(c)||c.length<2||c.length>48||!c.every(sa))return;const n=c.map(e),[i,a]=n[0],[s,f]=n.at(-1),r=Math.hypot(s-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const o=(s-i)/r,l=(f-a)/r;let u=0;for(const[h,m]of n){const g=(h-i)*o+(m-a)*l;if(g<u-.06||Math.abs((h-i)*l-(m-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:l,length:r,kind:t.kind,half:t.kind===3?2.5:1.7}}function Oa(t,e,c=ku){const n=[];for(const i of t.roads){if(!i||!c(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(sa))continue;const a=i.points.map(e),s=i.width/2,f=Fi(a,s+.45),r=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[m,g]=a[l],x=Math.hypot(m-u,g-h);if(!Number.isFinite(x)||x<.01)continue;const d=(m-u)/x,p=(g-h)/x,v={x:u,z:h,dx:d,dz:p,len:x,start:o,r:s,line:i,edges:r,p:f[l-1],q:f[l]};r.push(v),n.push(v),o+=x}}return n}function Cu(t,e){const c=[];for(const n of e){const i=n.dz*t.dx-n.dx*t.dz;if(Math.abs(i)<.86)continue;const a=t.x-n.x,s=t.z-n.z,f=(s*t.dx-a*t.dz)/i;if(f<-.001||f>n.len+.001)continue;const r=(s*n.dx-a*n.dz)/i,o=r*Math.abs(i),l=(t.length-r)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(c.some(x=>x.e.line===n.line&&Math.abs(x.at-u)<.01))continue;if(c.length>=4)return[];const h=n.r-.42,m=-Math.min(h,(i>0?o:l)-.12),g=Math.min(h,(i>0?l:o)-.12);g-m<2||c.push({e:n,at:u,s:r,lo:m,hi:g,skew:(n.dx*t.dx+n.dz*t.dz)/i})}return c.sort((n,i)=>n.s-i.s),c.some((n,i)=>i&&n.s-c[i-1].s<n.e.r+c[i-1].e.r-.1)?[]:c}function qi(t,{e,at:c,lo:n,hi:i,skew:a},s,f,r){const o=Math.min(t.half,e.r*.88),l=t.kind===1?[[-o,-o+.14],[o-.14,o]]:t.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=t.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,m=t.kind===1?0:.245*h,g=[];let x=1/0,d=-1/0;for(let p=0;p<u;p++){const v=n+p*h+m,b=n+(p+1)*h-m,y=c+(v+b)*a*.5,w=t.kind===1?(b-v)*a*.5:0;for(const[L,S]of l){const M=y+L,k=y+S,A=M-Math.abs(w),C=k+Math.abs(w);if(x=Math.min(x,A),d=Math.max(d,C),A<0||C>e.edges.at(-1).start+e.edges.at(-1).len)return;for(const j of e.edges){if(j.start>=C)break;if(j.start+j.len<=A)continue;if(j.dx*e.dx+j.dz*e.dz<.955||g.length>=r)return;const z=(U,_)=>{const V=Math.min(1,Math.max(0,(U-j.start)/j.len)),E=(j.p?.[0]??j.dz)*(1-V)+(j.q?.[0]??j.dz)*V,X=(j.p?.[1]??-j.dx)*(1-V)+(j.q?.[1]??-j.dx)*V;return[j.x+j.dx*j.len*V+_*E,.132,j.z+j.dz*j.len*V+_*X]},R=[z(M+w,b),z(M-w,v),z(k-w,v),z(k+w,b)];if(![0,2].some(U=>R.every(_=>_[U]>(U===0?s:f)/2+.35)||R.every(_=>_[U]<-(U===0?s:f)/2-.35)))return;g.push(R)}}}return g.length?{pieces:g,start:x,end:d}:null}function Aa(t,e,c){const n=Math.max(0,Math.min(t.len,(e-t.x)*t.dx+(c-t.z)*t.dz));return(t.x+t.dx*n-e)**2+(t.z+t.dz*n-c)**2}function ti(t,e){if(!Array.isArray(t)||t.length<3||!t.every(sa))return null;let c=0,n=0;for(const i of t){const[a,s]=e(i);c+=a,n+=s}return[c/t.length,n/t.length]}function zu(t,e,c,n,i,a,s,f,r){const o=Oa(t,e,Js);if(!o.length||s.length>=f)return;const l=Oa(t,e,Lu),u=new Map;for(const v of o)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const h=[...u.values()];function m(v,b,y){if(s.length>=f||b<2.4||b>v.total-2.4)return!1;const w=i.get(v.line)||[];if(w.some(([N,q])=>b>N-y&&b<q+y))return!1;const L=v.edges.find(N=>b>=N.start&&b<=N.start+N.len);if(!L||L.r<2.75)return!1;const S=b-L.start,M=L.x+L.dx*S,k=L.z+L.dz*S;if(r.some(N=>{const q=Math.hypot(N[0]-M,N[1]-k),lt=N.length>=4?Math.abs(N[2]*L.dx+N[3]*L.dz)>.7:!0;return q<(lt?10.5:4.8)}))return!1;const A=-L.dz,C=L.dx,j=L.r+1.2,z=M-A*j,R=k-C*j,U=M+A*j,_=k+C*j;if(ta([z,R],[U,_],c/2+.45,n/2+.45))return!1;for(const N of l){if(N.line===v.line)continue;const q=(N.r+1.05)**2;if(Aa(N,M,k)<q||Aa(N,M-A*(L.r*.7),k-C*(L.r*.7))<q||Aa(N,M+A*(L.r*.7),k+C*(L.r*.7))<q)return!1}const V={x:z,z:R,dx:A,dz:C,length:j*2,kind:2,half:1.65},E=L.r-.42;if(E*2<2)return!1;const X={e:L,at:b,s:j,lo:-E,hi:E,skew:0},H=qi(V,X,c,n,f-s.length);return!H||w.some(([N,q])=>N<H.end+.1&&q>H.start-.1)?!1:(w.push([H.start-.1,H.end+.1]),i.set(v.line,w),r.push([M,k,L.dx,L.dz]),a&&Mi(a,V,X),s.push(...H.pieces),!0)}function g(v,b,y){let w=1/0,L=0;for(const S of v.edges){const M=Math.max(0,Math.min(S.len,(b-S.x)*S.dx+(y-S.z)*S.dz)),k=(S.x+S.dx*M-b)**2+(S.z+S.dz*M-y)**2;k<w&&(w=k,L=S.start+M)}return{dist:Math.sqrt(w),station:L}}const x=[];for(const v of[...t.buildings||[],...t.extra||[]]){if(!wu.has(v?.building))continue;const b=ti(v.points,e);b&&x.push(b)}for(const v of t.places||[])sa(v?.point)&&(v.category?Mu.has(v.category):Su.test(String(v.name||"").trim()))&&x.push(e(v.point));x.sort((v,b)=>v[0]*v[0]+v[1]*v[1]-b[0]*b[0]-b[1]*b[1]);for(const[v,b]of x){if(s.length>=f)break;let y=null,w=null;for(const L of h){const S=g(L,v,b);S.dist<=48&&(!w||S.dist<w.dist)&&(y=L,w=S)}if(y){for(const L of[0,-5.5,5.5,-11,11])if(m(y,w.station+L,26))break}}const d=[];for(const v of h)for(const b of v.edges)for(const y of l){if(y.line===v.line||!Js(y.line))continue;const w=b.dx*y.dz-b.dz*y.dx,L=Math.abs(w);if(L<.34)continue;const S=y.x-b.x,M=y.z-b.z,k=(S*y.dz-M*y.dx)/w,A=(S*b.dz-M*b.dx)/w;if(k<-y.r*.85||k>b.len+y.r*.85||A<-b.r*.85||A>y.len+b.r*.85)continue;const C=b.start+Math.max(0,Math.min(b.len,k)),j=b.x+b.dx*Math.max(0,Math.min(b.len,k)),z=b.z+b.dz*Math.max(0,Math.min(b.len,k));if(d.some(H=>H.chain===v&&Math.abs(H.at-C)<22))continue;const R=Math.abs(b.dx*y.dx+b.dz*y.dz),U=(y.r+b.r*R)/L+3.4,_=y.start+A,V=y.edges.at(-1).start+y.edges.at(-1).len-_,E=_>b.r+8&&V>b.r+8&&y.edges.every(H=>H.start+H.len<=_-b.r-8||H.start>=_+b.r+8||y.dx*H.dx+y.dz*H.dz>.995),X=b.r>=4.25&&y.r>=3.75&&C>U+8&&v.total-C>U+8&&E;d.push({chain:v,at:C,ix:j,iz:z,setback:U,fourWay:X,d2:j*j+z*z})}d.sort((v,b)=>v.d2-b.d2);for(const v of d){if(s.length>=f)break;const b=[v.at-v.setback,v.at+v.setback].map(w=>{const L=v.chain.edges.find(k=>w>=k.start&&w<=k.start+k.len),S=L?L.x+L.dx*(w-L.start):v.ix,M=L?L.z+L.dz*(w-L.start):v.iz;return{st:w,d2:S*S+M*M}}).sort((w,L)=>w.d2-L.d2);let y=0;for(const{st:w}of b)if(m(v.chain,w,24)&&(y++,!v.fourWay||y>=2))break}const p=[];for(const v of t.buildings||[]){if(!v||v.industrial)continue;const b=ti(v.points,e);b&&h.some(y=>g(y,b[0],b[1]).dist<=45)&&p.push(b)}if(p.length>=5){const v=new Uint8Array(p.length),b=[];for(let y=0;y<p.length;y++){if(v[y])continue;const w=[p[y]];v[y]=1;for(let L=y+1;L<p.length;L++)!v[L]&&Math.hypot(p[L][0]-p[y][0],p[L][1]-p[y][1])<=38&&(v[L]=1,w.push(p[L]));if(w.length>=5){const L=w.reduce((M,k)=>M+k[0],0)/w.length,S=w.reduce((M,k)=>M+k[1],0)/w.length;b.push([L,S])}}b.sort((y,w)=>y[0]*y[0]+y[1]*y[1]-w[0]*w[0]-w[1]*w[1]);for(const[y,w]of b){if(s.length>=f)break;let L=null,S=null;for(const M of h){const k=g(M,y,w);k.dist<=45&&(!S||k.dist<S.dist)&&(L=M,S=k)}if(L){for(const M of[0,-6,6,-12,12])if(m(L,S.station+M,38))break}}}}function Pu(t,e,c,n,i=new Map,a){if(!t?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,o=[];if(Array.isArray(t.crossings)&&t.crossings.length){const l=Oa(t,e);if(l.length){let u=18e4;const h=new Map;for(const g of t.crossings){const x=Au(g,e);if(!x)continue;const d=x.x+x.dx*x.length,p=x.z+x.dz*x.length;if(ta([x.x,x.z],[d,p],c/2+.35,n/2+.35))continue;const v=[x.x.toFixed(3)+","+x.z.toFixed(3),d.toFixed(3)+","+p.toFixed(3)].sort().join("/");(h.get(v)?.kind??0)>=x.kind||(x.distance=Math.hypot(x.x+d,x.z+p)/2,h.set(v,x))}const m=[...h.values()].sort((g,x)=>g.distance-x.distance||x.kind-g.kind);for(const g of m.slice(0,192)){if((u-=l.length)<0||f.length>=s)break;for(const x of Cu(g,l)){const d=x.e.line,p=r.get(d)||[];if((u-=x.e.edges.length*(g.kind===1?2:Math.ceil(x.e.r*2.3)*(g.kind===3?2:1)))<0)break;const v=qi(g,x,c,n,s-f.length);if(!v||p.some(([y,w])=>y<v.end+.1&&w>v.start-.1))continue;p.push([v.start-.1,v.end+.1]),r.set(d,p);const b=x.at-x.e.start;o.push([x.e.x+x.e.dx*b,x.e.z+x.e.dz*b,x.e.dx,x.e.dz]),a&&Mi(a,g,x),f.push(...v.pieces)}}}}zu(t,e,c,n,r,a,f,s,o);for(const[l,u]of r)i.set(l,[...i.get(l)||[],...u].sort((h,m)=>h[0]-m[0]));return f}const ju=new ee(5398890),Uu=new ee(12502728),Ca=new ee(3752776),Uo=.12,Wn=.24,Fo=.31;function Fu(t,e,c,n,i,a=ju){const s=[];for(const[h,m]of t){const g=s.at(-1);if(!g){s.push({x:h,z:m,along:0});continue}const x=h-g.x,d=m-g.z,p=Math.hypot(x,d);p<.01||(g.n=[d/p,-x/p],s.push({x:h,z:m,along:g.along+p}))}if(s.length<2)return;const f=s.at(-1).along,r=Math.min(1.5,f/3),o=[],l=[],u=e+.45;for(let h=0;h<s.length;h++){const m=s[h],g=s[h-1]?.n||m.n,x=m.n||g,d=g[0]*x[0]+g[1]*x[1];m.nx=d<-.5?x[0]:(g[0]+x[0])/(1+d),m.nz=d<-.5?x[1]:(g[1]+x[1])/(1+d),o.push([m.x-m.nx*e,m.z-m.nz*e]),l.push([m.x+m.nx*e,m.z+m.nz*e])}i.push({pts:o.concat(l.reverse()),H:Wn});for(let h=1;h<s.length;h++){const m=s[h-1],g=s[h],x=g.along-m.along,d=(v,b,y,w=0,L=0)=>{const S=(v-m.along)/x,M=Math.max(0,Math.min(1,v/r,(f-v)/r));return[m.x+(g.x-m.x)*S+b*(m.nx+(g.nx-m.nx)*S),y===0?0:Uo+(y-Uo)*M,m.z+(g.z-m.z)*S+b*(m.nz+(g.nz-m.nz)*S),b,v,w,L]},p=v=>n(d(v,-u,Uo),d(v,u,Uo),d(v,u,0),d(v,-u,0),Ca);h===1&&p(0),h===s.length-1&&p(f);for(const[v,b,y]of Ui(c,m.along,x)){let w=m.along+v*x;const L=m.along+b*x;for(const S of[r,f-r,L])if(!(S<=w||S>L)){n(d(w,e,Wn,e,y),d(w,-e,Wn,e,y),d(S,-e,Wn,e,y),d(S,e,Wn,e,y),a);for(const M of[-1,1]){const k=(A,C,j,z,R)=>n(d(w,A*M,C),d(S,A*M,C),d(S,j*M,z),d(w,j*M,z),R);k(e,Wn,e+.12,Fo,Ca),k(e+.12,Fo,u,Fo,Uu),k(u,Fo,u,0,Ca)}w=S}}}}const Ru=`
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
`;function Iu(){const t=new In({side:yn}),e={value:0},c={value:0};return t.customProgramCacheKey=()=>"site-street-edge-9",t.userData.weather=n=>{e.value=+(n==="rain"),c.value=+(n==="snow")},t.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:e,edgeSnow:c}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Ru)},t}function ei(t,e,c){if(!t.length)return null;const n=[],i=[];let a=0,s=0;function f(h,m,g){for(const x of[h,m,g])n.push(x[0],x[1],x[2]),i.push(x[3],x[4],x[5],x[6])}function r(h,m,g,x){f(h,m,g),f(g,x,h)}const o=e([0,0]);for(const{a:h,b:m,width:g,kind:x,height:d,agri:p,stone:v,residential:b,dropA:y,dropB:w,side:L,normalA:S,normalB:M,bands:k,backLimit:A}of t){let ft=function(et,Mt,G,xt,tt,Ft){const At=Gt=>[[-G,xt],[-G,tt],[G,tt],[G,xt]].map(([Ot,Qt])=>{const Rt=nt(Gt,Ot,Qt);return Rt[6]=Ft,Rt}),It=At(et),Bt=At(Mt);for(let Gt=0;Gt<4;Gt++){const Ot=(Gt+1)%4;r(It[Gt],It[Ot],Bt[Ot],Bt[Gt])}r(...It),r(...Bt.reverse())},vt=function(et){X?X!==2&&r(...et):(r(et[0],et[1],et[3],et[6]),f(et[1],et[2],et[3]),r(et[3],et[4],et[5],et[6]))};const[C,j]=e(h),[z,R]=e(m),U=Math.hypot(z-C,R-j),_=(z-C)/U,V=(R-j)/U,E=g*.5,X=x==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[x],H=X===2?p?-(d??1.5):d??1.31:E,N=et=>{if(!et)return[-V,_];const Mt=e(et);return[Mt[0]-o[0],Mt[1]-o[1]]},q=N(S),lt=N(M),nt=(et,Mt,G)=>{const xt=et/U,tt=q[0]*(1-xt)+lt[0]*xt,Ft=q[1]*(1-xt)+lt[1]*xt;return[C+_*et+tt*Mt,G,j+V*et+Ft*Mt,et,X?G:Mt*L,H,X]};if(X?s+=U:a+=U,x==="guardrail"){const et=Math.max(1,Math.ceil(U/5));for(let Mt=0;Mt<et;Mt++)ft(U*Mt/et,U*(Mt+1)/et,.065,.45,.77,7);for(let Mt=.2;Mt<U;Mt+=2.5)ft(Math.max(0,Mt-.065),Math.min(U,Mt+.065),.055,-.35,.83,7);continue}if(x==="retaining"){const et=d??2,Mt=c?Math.min(1.65,Math.max(1.05,et*.45)):et,G=c?-1.25:-.45,xt=Math.max(1,Math.ceil(U/4));for(let tt=0;tt<xt;tt++){const Ft=U*tt/xt,At=U*(tt+1)/xt;if(v){ft(Ft,At,.24,G,Mt,10);continue}ft(Ft,At,.15,G,Mt,8),ft(Ft,At,.175,Mt,Mt+.08,9)}continue}if(x==="block"){const et=d??1.18;if(ft(0,U,.105,0,et,4),ft(0,U,.125,et,et+.06,6),et>=1.3&&U>=2.4){const Mt=Math.max(1,Math.round(U/3.2));for(let G=0;G<=Mt;G++){const xt=.18+(U-.36)*G/Mt;ft(xt-.16,xt+.16,.16,0,et+.12,5),ft(xt-.19,xt+.19,.19,et+.12,et+.18,6)}}continue}if(b){const et=x==="hedge",Mt=d!=null?d-.085:et?1.1:x==="wall"?1.44:1.03;if(ft(0,U,et?.23:.135,0,Mt,4),ft(0,U,et?.27:.175,Mt,Mt+.085,6),d==null&&U>=.5){const G=Math.max(1,Math.round((U-.5)/4.2));for(let xt=0;xt<=G;xt++){const tt=.25+(U-.5)*xt/G;if(xt&&U<1.05)break;ft(tt-.206,tt+.206,.206,0,Mt+.24,5),ft(tt-.245,tt+.245,.245,Mt+.24,Mt+.34,6)}}if(!et)continue}const bt=k?.length?Tl(k,U):null,wt=et=>{const Mt=x==="hedge",G=x==="fence",xt=Math.min(1,y?et:1,w?U-et:1);if(!X){const Bt=bt?.depth(et)??0,Gt=A??E,Ot=Math.min(xt,1-Bt),Qt=.126+.144*Ot,Rt=[nt(et,(-E-.15)*L,.06),nt(et,(-E-.15)*L,Qt-.022),nt(et,(-E-.127)*L,Qt),nt(et,(-E-.025)*L,Qt),nt(et,-E*L,.126+.124*Ot),nt(et,Gt*L,.126+.124*xt),nt(et,Gt*L,.06)];if(Bt)for(const Xt of Rt)Xt[6]=-Bt;return Rt}const tt=Mt?(b?1.49:.94)+.055*Math.sin((C+j+et)*1.7):d??1.31,Ft=Mt?(b?.22:E)*(.81+.07*Math.sin(C+3*et+j)):E;if(G)return[nt(et,0,0),nt(et,0,tt)];const At=b?1.185:0,It=b?.2:E;return[nt(et,-It,At),nt(et,-Ft,tt),nt(et,Ft,tt),nt(et,It,At)]},ht=[0];if(x==="hedge")for(let et=1.6;et<U-.25;et+=1.6)ht.push(et);if(!X){const et=Math.min(1,U/2);y&&ht.push(et),w&&U-et>ht.at(-1)&&ht.push(U-et)}if(bt){ht.push(...bt.rows),ht.sort((et,Mt)=>et-Mt);for(let et=ht.length-1;et>0;et--)ht[et]-ht[et-1]<.001&&ht.splice(et,1)}ht.push(U);let Pt=wt(0);S||vt(Pt);for(const et of ht.slice(1)){const Mt=wt(et);for(let G=1;G<Mt.length;G++)r(Pt[G-1],Pt[G],Mt[G],Mt[G-1]);Pt=Mt}M||vt(Pt)}const l=new Ee;l.setAttribute("position",new he(n,3)),l.setAttribute("edge",new he(i,4)),c?$o(l,c):l.computeVertexNormals();const u=new Ie(l,Iu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Bu(t,e,c,n,i,a){const s=t.flat(),f=new Map,r=u=>[...s[u],0];function o(u,h){const m=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(m))return f.get(m);const g=s[u].map((p,v)=>(p+s[h][v])/2);let x=1/0;for(const p of t)x=Math.min(x,Pa(p,g,!0).min);const d=[...g,Math.sqrt(x)];return f.set(m,d),d}function l(u,h,m){for(const[g,x,d]of[u,h,m])n.push(g,c,x),i.push(.105,.109,.102),a.push(d)}for(const[u,h,m]of e){if(s.length>192){l([...s[u],.4],[...s[m],.4],[...s[h],.4]);continue}const g=o(u,m),x=o(m,h),d=o(h,u);l(r(u),g,d),l(g,r(m),x),l(d,x,r(h)),l(g,x,d)}}function Du(t,e){t.geometry.setAttribute("bankDistance",new he(e,1)),t.material.onBeforeCompile=c=>{c.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),c.fragmentShader=`varying vec3 creek;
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
      `+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
roughnessFactor=mix(.56,.96,bank);`)}}const Sn=.06,ni={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Eu={beach:Sn+.001,estate:Sn-.02,field:Sn-.002,grass:Sn,park:Sn+.002,wood:Sn+.004,water:Sn+.006};function Jo([t,e],c){let n=!1;for(let i=0,a=c.length-1;i<c.length;a=i++){const[s,f]=c[a],[r,o]=c[i];f>e!=o>e&&t<s+(r-s)*(e-f)/(o-f)&&(n=!n)}return n}function Zn([t,e],c,n,i=!0){for(let a=i?0:1,s=i?c.length-1:0;a<c.length;s=a++){const[f,r]=c[s],o=c[a][0]-f,l=c[a][1]-r,u=Math.max(0,Math.min(1,((t-f)*o+(e-r)*l)/(o*o+l*l||1)));if((t-f-o*u)**2+(e-r-l*u)**2<n*n)return!0}return!1}function Ro(t,{points:e,holes:c},n){return Zn(t,e,n)||Jo(t,e)&&!c?.some(i=>i?.length>=3&&Jo(t,i)&&!Zn(t,i,n))}function Io(t,e,c,n,i,a){if(!c.length)return;const s=new Ee;s.setAttribute("position",new he(c,3)),s.setAttribute("color",new he(n,3)),s.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:i,side:yn}),r=new Ie(s,f);r.name=e,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,t.add(r)}function Hu(t){const e=t.filter(i=>i.kind==="park"&&i.points?.length);if(e.length<2||e.length>32)return e;const c=e.map(i=>tn(i,a=>a,2048)?.rings).filter(Boolean);if(c.length<2||c.flat(2).length>4096)return e;const n=i=>Math.round(i*1e6)/1e6;try{return go.union(...c.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return e}}function Xi([t]){const e=t.map(n=>n[0]),c=t.map(n=>n[1]);return[Math.min(...e),Math.min(...c),Math.max(...e),Math.max(...c)]}function _u(t,e){const[c,n,i,a]=Xi(t.rings),s=e.filter(({box:[f,r,o,l]})=>f<i&&r<a&&o>c&&l>n);if(!s.length)return[t];try{return go.difference(t.rings,...s.map(f=>f.rings)).map(([f,...r])=>tn({points:f,holes:r},o=>o,8192)).filter(Boolean)}catch{return[t]}}function Nu(t,e,c,n){const{rings:i}=t;if(!Xn(i[0],c,n,i.slice(1)))return[t];if(e!=="ocean"&&e!=="beach"&&e!=="park"&&e!=="field"&&e!=="wood"&&e!=="estate")return[];const a=c/2+.4,s=n/2+.4;try{return go.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([r,...o])=>tn({points:r,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Ln=t=>{const e=Math.sin(t*23.121)*43151.341;return e-Math.floor(e)};function*Vu(t,e,c=!1){const n=t.points.map(l=>l[0]),i=t.points.map(l=>l[1]),a=c&&t.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),r=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const h=Math.round(l*487+u),m=[l+Ln(h)*2*s-s,u+Ln(h+1)*2*s-s];t.kind==="park"||t.kind==="wood"||t.kind==="estate"?o.push({seed:h,p:m,d:(m[0]-e[0])**2+(m[1]-e[1])**2}):yield{seed:h,p:m}}if(t.kind==="wood")yield*o.sort((l,u)=>Ln(l.seed+31)-Ln(u.seed+31));else if(t.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Ln(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Tu({data:t,edges:e=[],bearing:c=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:r=!1}){const o=new Yn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(t.forestLots||[]).filter(G=>G?.points?.length);if(!t?.land?.length&&!t?.estates?.length&&!l.length)return o;const u=G=>bn(G,c,n),h=[],m=[],g=[],x=[],d=[],p=[],v=[],b=[],y=[],w=[],L=[],S=[],M=[],k=[],A=c*Math.PI/180,C=Math.cos(A),j=Math.sin(A),z=[],R=(t.full?.land||t.land||[]).filter(G=>G.kind==="water"&&G.points?.length),U=Hu(t.land||[]).sort((G,xt)=>te(G,n,!0)-te(xt,n,!0)),_=(t.estates||[]).filter(G=>G.points.length<=512).sort((G,xt)=>te(G,n,!0)-te(xt,n,!0)).slice(0,20).map(G=>({...G,kind:"estate"})),V=(t.land||[]).filter(G=>G.kind==="field"&&G.points?.length).map(G=>tn(G,u,2048)).filter(Boolean).map(({rings:G})=>({rings:G,box:Xi(G)}));for(const G of[...U,...(t.land||[]).filter(xt=>xt.kind!=="park"),..._]){if(s&&G.kind==="beach"||!Object.hasOwn(ni,G.kind)||!G.points?.length)continue;const xt=tn(G,u,2048);if(!xt)continue;const tt=G.kind==="water"&&G.ocean===!0;let Ft=Nu(xt,tt?"ocean":G.kind,i,a);if(tt&&v.push(G),r&&G.kind==="wood"&&t.coverGrid?.some(Ot=>G.points.every(([Qt,Rt])=>Qt>=Ot.west-.01&&Qt<=Ot.east+.01&&Rt>=Ot.south-.01&&Rt<=Ot.north+.01))){Ft.length&&z.push(G);continue}if(G.kind==="wood"&&V.length&&(Ft=Ft.flatMap(Ot=>_u(Ot,V))),!Ft.length)continue;const At=G.kind==="water",It=new ee(G.jimok==="답"?9672540:G.jimok==="과"?9279574:ni[G.kind]),Bt=Eu[G.kind]+(G.kind==="field"&&G.jimok?.003:0),Gt=G.kind==="field"?G.rowNormal??pi(G.points):null;for(const{rings:Ot,faces:Qt}of Ft){if(At&&G.channel){Bu(Ot,Qt,Bt,S,M,k);continue}const Rt=Ot.flat();for(const[Xt,Jt,_t]of Qt)for(const Z of[Xt,_t,Jt]){const[pt,Ct]=Rt[Z];if(tt){d.push(pt,Bt,Ct),p.push(n[0]-C*pt-j*Ct,n[1]+j*pt-C*Ct);continue}if(G.kind==="beach"){g.push(pt,Bt,Ct),x.push(It.r,It.g,It.b);continue}if(!At){const dt=n[0]-C*pt-j*Ct,it=n[1]+j*pt-C*Ct;m.push(dt,it,G.kind==="estate"?-1:Gt?G.jimok==="답"?3:G.jimok==="과"?4:2:G.kind==="wood"?1:0),h.push(Gt?dt*Gt[0]+it*Gt[1]:0)}(At?w:b).push(pt,Bt,Ct),(At?L:y).push(It.r,It.g,It.b)}}(G.kind==="wood"||G.kind==="park"||G.kind==="estate")&&z.push(G)}for(const G of l)z.push(G);const E=()=>{Io(o,"지도 녹지",b,y,.96);const G=o.getObjectByName("지도 녹지");return G&&G.geometry.setAttribute("cover",new he(m,3)),G&&G.geometry.setAttribute("rowPhase",new he(h,1)),Ni(o,G)};if(Io(o,"지도 수면",w,L,.34),Io(o,"지도 수로",S,M,.56),S.length&&Du(o.children.at(-1),k),g.length){Io(o,"지도 해변",g,x,1);const G=o.children.at(-1).material;G.onBeforeCompile=xt=>{xt.vertexShader=`varying vec2 sandPoint;
`+xt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),xt.fragmentShader=`varying vec2 sandPoint;
`+xt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(d.length){const G=new Ee;G.setAttribute("position",new he(d,3)),G.setAttribute("uv",new he(p,2));const xt=new Ie(G,_r(o,v,s));xt.name="지도 바다 · 해안선",xt.userData.siteBackdrop=xt.userData.__noGtao=!0,o.add(xt)}if(!z.length)return E(),o;const X=new Set,H=_a(),N=_a(),q=t.full||t,lt=e.map(G=>({points:[G.a,G.b],radius:G.width/2})),nt=(t.buildings||[]).filter(G=>G.residential&&G.sign&&G.height>=18),ft=[...q.buildings||[],...t.extra||[]],bt=(q.land||[]).filter(G=>G.points?.length),wt=[...new Set([...bt,...t.land||[]])].filter(G=>G.kind==="field"&&G.points?.length);let ht=0;const Pt=!!(r||l.length),vt=Pt?220:96;let et=z.filter(G=>G.kind==="wood").length;for(const G of z){const xt=G.kind==="estate",tt=G.kind==="park",Ft=tt?48:xt?96:vt;let At=Ft;if(G.kind==="wood"&&(At=X.size+Math.ceil((Ft-X.size)/Math.max(1,et)),et--),!(X.size>=At))for(const{p:It,seed:Bt}of Vu(G,n,Pt)){if(X.size>=At)break;const Gt=tt?1.68+Ln(Bt+2)*1.2:xt?1.72+Ln(Bt+2)*1.28:1.8+Ln(Bt+2)*1.55;if(xt){if(ht>=48)break;if(!nt.some(Rt=>{const Xt=te(Rt,It,!0);return Xt>16&&Xt<361})||bt.some(Rt=>Ro(It,Rt,Gt)))continue}if(X.has(Bt)||!Jo(It,G.points)||Zn(It,G.points,Gt)||G.holes?.some(Rt=>Jo(It,Rt)||Zn(It,Rt,Gt))||wt.some(Rt=>Ro(It,Rt,Gt))||R.some(Rt=>Ro(It,Rt,Gt))||ft.some(Rt=>Ro(It,Rt,Gt))||lt.some(Rt=>Zn(It,Rt.points,Rt.radius+(xt?Gt:.4),!1))||q.roads?.some(Rt=>Zn(It,Rt.points,Gt+(Rt.width||5)/2+.5,!1)))continue;const[Ot,Qt]=u(It);if(!(Math.abs(Ot)<i/2+Gt+1&&Math.abs(Qt)<a/2+Gt+1)){if(X.add(Bt),xt){ht++;const[Rt,Xt]=It,Jt=(_t,Z)=>{const pt=Rt+Z*Gt*Math.cos(_t),Ct=Xt+Z*Gt*Math.sin(_t),[dt,it]=u([pt,Ct]);b.push(dt,Sn-.008,it),y.push(.14,.21,.075),m.push(pt,Ct,-2-Z),h.push(0)};for(let _t=0;_t<10;_t++)Jt(0,0),Jt((_t+1)*Math.PI/5,1),Jt(_t*Math.PI/5,1)}Sc(tt||r&&!xt?H:N,Ot,Qt,Gt,Bt,c*Math.PI/180,G.kind==="wood",f?.(Ot,Qt)??0)}}}const Mt=E();return Na(o,"공원 조경 · 위치 추정",H,Mt),Na(o,"수림 표현 · 위치 추정",N,Mt),o}const Wu=.076;function Gu(t){let e=0,c=1,n=0;for(let i=0,a=t.length-1;i<t.length;a=i++){const s=t[i][0]-t[a][0],f=t[i][1]-t[a][1],r=Math.hypot(s,f);if(r>e){e=r;const o=s<0||s===0&&f<0?-1:1;c=s*o/r,n=f*o/r}}return[c,n]}function Qa(t){let e=1/0,c=1/0,n=-1/0,i=-1/0;for(const[a,s]of t)e=Math.min(e,a),n=Math.max(n,a),c=Math.min(c,s),i=Math.max(i,s);return[e,c,n,i]}function Ou(t,e,c,n,i){const{rings:a}=t,[s,f,r,o]=Qa(a[0]),l=[];if(e>0&&c>0&&Xn(a[0],e,c,a.slice(1))){const u=e/2+.4,h=c/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=r||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=s||u.l>=r||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[t];try{return go.difference(a,...l).map(([h,...m])=>tn({points:h,holes:m},g=>g,2048)).filter(Boolean)}catch{return[t]}}const Qu=`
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
`;function Zu(){const t={value:0},e={value:0},c={value:0},n=new ea({color:4671820,roughness:.95,side:yn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{t.value=+!!i?.night,e.value=+(i?.weather==="rain"),c.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:t,siteWet:e,siteSnow:c}),i.vertexShader=`attribute vec4 parking;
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
      ${Qu}
    `)},n}function qu({data:t,project:e,w:c=0,d:n=0,level:i}){if(!t)return null;const a=(Array.isArray(t.parking)?t.parking:[]).filter(p=>Array.isArray(p?.points)&&p.points.length>=3);if(!a.length)return null;const s=[...t.buildings||[],...t.extra||[]],f=[];for(const p of s){if(!p?.points?.length||p.size)continue;const v=tn(p,e,512);if(!v)continue;const[b,y,w,L]=Qa(v.rings[0]);f.push({rings:v.rings,l:b-.2,b:y-.2,r:w+.2,t:L+.2})}const r=[],o=[],l=[];let u=0,h=0;const m=new Set;for(const p of a.slice(0,64)){const v=tn(p,e,2048);if(!v)continue;const b=v.rings[0],y=Math.abs(We(b))/2;if(y<28)continue;const[w,L,S,M]=Qa(b),k=[Math.round((w+S)*2),Math.round((L+M)*2),Math.round(y/4)].join(":");if(m.has(k))continue;m.add(k);let[A,C]=Gu(b),j=-C,z=A,R=1/0,U=-1/0,_=1/0,V=-1/0;for(const[ht,Pt]of b){const vt=ht*A+Pt*C,et=ht*j+Pt*z;R=Math.min(R,vt),U=Math.max(U,vt),_=Math.min(_,et),V=Math.max(V,et)}if(V-_>U-R){[A,C,j,z]=[j,z,-A,-C],R=1/0,U=-1/0,_=1/0,V=-1/0;for(const[ht,Pt]of b){const vt=ht*A+Pt*C,et=ht*j+Pt*z;R=Math.min(R,vt),U=Math.max(U,vt),_=Math.min(_,et),V=Math.max(V,et)}}const E=U-R,X=V-_,H=(R+U)*.5,N=(_+V)*.5,q=Math.max(0,E*.5-1.05),lt=Math.max(0,X*.5-1.05),nt=X>=13.5&&E>=5.5?2:X>=6.2&&E>=5?1:0,ft=nt===2?lt:nt===1?-lt:0,wt=Ou(v,c,n,f,l).filter(ht=>Math.abs(We(ht.rings[0]))/2>=18);if(wt.length){l.push({rings:v.rings,l:w,b:L,r:S,t:M}),u++;for(const ht of wt)h+=Math.abs(We(ht.rings[0]))/2;for(const ht of wt){const Pt=ht.rings.flat();for(const[vt,et,Mt]of ht.faces)for(const G of[vt,Mt,et]){const[xt,tt]=Pt[G],Ft=xt*A+tt*C-H,At=xt*j+tt*z-N;r.push(xt,Wu,tt),o.push(Ft,At,q,ft)}}}}if(!r.length)return null;const g=new Ee;g.setAttribute("position",new he(r,3)),g.setAttribute("parking",new he(o,4)),i?$o(g,i):g.computeVertexNormals();const x=Zu(),d=new Ie(g,x);return d.name="지도 주차장",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),d.receiveShadow=!0,d}function Xu({data:t,bearing:e=180,offset:c=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const r=kf({terrain:a,data:t,bearing:e,offset:c,w:n,d:i,connected:s}),o=new Yn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=e*Math.PI/180,u=Math.cos(l),h=Math.sin(l),m=T=>bn(T,e,c),g=of(),x=[],d=du(f);let p=!1,v=!1;const b=[];function y(){if(d.show(p),v)for(const T of b)T.visible=!1}const w=r?.connected?Nr(t,a):null,{visual:L,junctions:S}=Ha(t),M=new Map,k=Pu(L,m,n,i,S,M),A=[],C=ji(L,m,n,i,c,M,a,A),j=Tu({data:L,edges:C,bearing:e,offset:c,w:n,d:i,shore:w,level:r,continuous:!!r?.connected});if(o.add(j),r)for(const T of j.children)(T.name==="지도 녹지"||T.name==="지도 해변"||T.name==="지도 수로")&&$o(T.geometry,r);const z=qu({data:L,project:m,w:n,d:i,level:r});z&&o.add(z);const R=new Map,U=[],_=new Map;function V(T){return R.has(T)||R.set(T,{pos:[],rgb:[],attr:[]}),R.get(T)}function E(T,rt,gt,I,F){for(const Y of[rt,gt,I])T.pos.push(Y[0],Y[1],Y[2]),T.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)T.rgb.push(F.r,F.g,F.b)}function X(T,rt,gt,I,F,Y){E(T,rt,gt,I,Y),E(T,I,F,rt,Y)}let H=pu,N=0,q=0,lt=0,nt=0,ft=0;const bt=t.extra?[...t.buildings,...t.extra]:t.buildings,wt=q0(bt,T=>{const rt=tn(T,m);if(!rt)return!1;const{rings:gt}=rt;return!Xn(gt[0],n,i,gt.slice(1))||!T.size&&rs(gt,n,i)}),ht=oa(t),Pt=(t.land||[]).filter(T=>T.kind==="field"&&T.points?.length&&["전","답","과"].includes(T.jimok)),vt=Rr(bt,t.shops),et=eu(bt,Pt,t.industrialZones,vt),Mt=ou(t.roads||[],m),G=[],xt=r?.connected?t.distantBuildings:null;let tt=0;function Ft(T,rt){for(let gt=0;gt<T.length+(rt?.length||0);gt++){const I=gt>=T.length,F=I?rt[gt-T.length]:T[gt];if(!I&&wt.has(F))continue;const Y=tn(F,m);if(!Y)continue;const{rings:K,faces:ct}=Y;if(Xn(K[0],n,i,K.slice(1))){if(F.roofEvidence)continue;if(I||F.size||!rs(K,n,i)){!I&&!F.size&&lt++;continue}}const ut=K[0].reduce(([$t,ne],[re,ue])=>[$t+re,ne+ue],[0,0]),Lt=vt.get(F),St=Lt?.length&&!F.residential&&!F.industrial,zt=F.estimated&&!F.explicitHeight&&!F.registryHeight&&F.floors&&F.height===F.floors*3,jt=!F.building&&F.landmark?.category==="school"&&!F.residential&&F.industrial!==!0&&(!F.useGroup||["school","unknown"].includes(F.useGroup)),Dt=F.building==="house"?2.8:F.building==="greenhouse"?3.1:F.building==="barn"?3.8:F.building==="religious"?4.2:jt||F.building==="school"?3.6:St||F.building==="retail"?3.5:3;let mt=F.industrial&&F.floors===1&&F.estimated&&!F.registryHeight&&!F.explicitHeight?Math.max(6,F.height):zt?Dt*F.floors:Math.min(I?650:400,Math.max(2,Number(F.height)||7));const kt=V(F.roofEvidence?"aerial-halls":I?"skyline":Math.round(Math.atan2(ut[0],ut[1])*12/Math.PI));let qt=r?r(ut[0]/K[0].length,ut[1]/K[0].length):0;const Kt=K[0],fe=Kt.reduce(($t,ne,re)=>{const ue=Kt[(re+1)%Kt.length];return Math.max($t,Math.hypot(ne[0]-ue[0],ne[1]-ue[1]))},0),ie=Math.abs(We(K[0]))/2,se=!!(t?.industrialZones?.length&&F.points?.length&&t.industrialZones.some($t=>te($t,F.points[0],!0)===0)),P=!I&&r?.connected&&V0(F,ie,fe,se||ht==="industrial",St);P&&(mt=P);const B={mesh:{visible:!0},start:kt.pos.length/3,rings:K,H:mt+qt,base:qt};(kt.parts??=[]).push(B),!I&&!F.roofEvidence&&_.set(F,B);const{kind:W,seed:ot,pitch:st,levels:D,ux:O,uy:J,shell:$,roof:at,accent:yt,design:Ut,hall:Ht}=tf(F.points,mt,F);B.use=St?Zt.shop:Zl(F,mt,{kind:W,levels:D,hall:Ht,district:ht,area:ie,span:fe,inIndustrialZone:se,crops:I?null:Pt}),jt&&(B.use===Zt.factory||B.use===Zt.warehouse)&&(B.use=Zt.school);const Et=B.use===Zt.barn&&et.has(F);Et&&(B.use=Zt.greenhouse);const Tt=!!Ut||!!F.levels||!!F.sign&&F.residential===!0&&mt>=18,Yt=B.use===Zt.house&&Ql(F);B.brickHouse=Yt;const{shell:ae,roof:ge}=$c(B.use,ot,$,at,Tt,Yt);if(B.use===Zt.other&&F.official&&F.useGroup==="office"&&!Tt&&(B.wallPaint=12),r?.connected&&!I&&!F.size&&!F.roofEvidence&&(B.use===Zt.factory||B.use===Zt.warehouse||jt&&B.use===Zt.school)){!jt&&(se||ht==="industrial")&&(mt=W0(F,mt,ie));const $t=F.estimated&&!F.explicitHeight&&!F.registryHeight&&(F.floors===1||F.floors===2)&&mt>=4&&!F.holes?.length;qt=T0(r,K,qt,mt,$t),B.hallPlinth=!0,B.base=qt,B.H=qt+mt}const ye=I?null:nu(K[0],Mt);Lt&&ye&&!F.industrial&&!F.residential&&G.push({...ye,project:m,base:qt,height:mt-.23,levels:D,shops:Lt,owner:B});const pe=new ee(ae),Vt=new ee(ge),ce=pe.clone().multiplyScalar(.68),de=K.flat(),Me=W===4||B.use===Zt.factory||B.use===Zt.warehouse||B.use===Zt.barn,ve=-O*u+J*h,we=-O*h-J*u,Ce=$t=>{const[ne,re]=de[$t],ue=ne-de[0][0],Re=re-de[0][1];return[ne,mt,re,(ue*ve+Re*we)/(Me?.72:3.6),(-ue*we+Re*ve)/5,Me?-2:-1,ot]},Ge=F.estimated!==!1,He=[Zt.house,Zt.factory,Zt.warehouse,Zt.religious,Zt.greenhouse,Zt.barn].includes(B.use),en=F.roofFallback===!0,nn=!!(F.registryHeight||F.explicitHeight);let xe=(Et||F.roof!=="flat"||en)&&(Et||F.industrial||F.building||en&&He||r?.connected&&(Ht>0||He))&&!I&&!F.size&&Ge&&K.length===1&&(D<=2||B.use===Zt.religious&&D<=3)&&Qi(de,B.use,mt,Et);if(xe&&nn&&(Et||B.use===Zt.greenhouse)&&(xe=null),xe&&nn){const $t=Math.min(xe.rise,Math.max(0,mt-2));$t<.15?xe=null:(xe={...xe,rise:$t},mt-=$t)}const fn=!!(xe&&nn),Cn=xe&&B.use===Zt.greenhouse&&D===1&&(Et||!F.roof);if(Cn){if(r){const ne=(re,ue)=>-r(re,ue);ne.connected=r.connected;for(let re=0;re<de.length;re++)qt=Math.max(qt,-Yo(ne,...de.at(re-1),...de[re]));B.base=qt,B.H=qt+mt}const $t=[0,1,2,3].map(ne=>Ce((ne+xe.i)%4));tu($t,xe.rise,(...ne)=>X(kt,...ne,Vt),ne=>{B.H+=xe.rise,fn&&(B.H=qt+mt+xe.rise),B.roof={block:F,end:kt.pos.length/3,original:Vt};for(const re of ne)E(kt,...re.map(ue=>ue.slice(0,3)),pe)})}else if(xe){const[$t,ne,re,ue]=[0,1,2,3].map(Le=>Ce((Le+xe.i)%4)),Re=(Le,wn)=>Le.map((Hn,Oe)=>Oe===1?mt+xe.rise:(Hn+wn[Oe])/2),ze=Re($t,ne),Pe=Re(re,ue);X(kt,$t,ze,Pe,ue,Vt),X(kt,ze,ne,re,Pe,Vt),B.H+=xe.rise,fn&&(B.H=qt+mt+xe.rise),B.roof={block:F,end:kt.pos.length/3,original:Vt};const oe=Le=>Le.slice(0,3);E(kt,oe($t),oe(ne),oe(ze),pe),E(kt,oe(re),oe(ue),oe(Pe),pe)}else{!I&&!F.size&&!F.roofEvidence&&(B.use===Zt.factory||B.use===Zt.warehouse)&&r?.limitRoof?.(K,qt+mt);for(const[$t,ne,re]of ct)E(kt,Ce($t),Ce(re),Ce(ne),Vt);!I&&!F.size&&(B.roof={block:F,end:kt.pos.length/3,original:Vt})}const zn=!I&&F.residential&&mt>=18&&K.length===1&&H>0&&xu({ring:K[0],H:mt,U:ve,V:we,shell:pe,roof:Vt,quad:(...$t)=>X(kt,...$t),budget:H});if(zn&&(H-=zn.quads),!I)for(const $t of K)x.push({pts:$t,H:mt,owner:B});const ra=!I&&F.sign?Ec(K[0],ve,we):null;for(const $t of K)for(let ne=0,re=$t.length-1;ne<$t.length;re=ne++){const[ue,Re]=$t[re],[ze,Pe]=[$t[ne][0]-ue,$t[ne][1]-Re],oe=Math.hypot(ze,Pe);if(oe<1e-6)continue;const Le=$t===K[0]&&ne===ye?.i,wn=B.use===Zt.factory||B.use===Zt.warehouse||B.use===Zt.barn,Hn=Mt.length||!Ht?Le:$t===K[0]&&ze*ve+Pe*we<-.8*Ht,Oe=(F.industrial===!0||["factory","warehouse","barn"].includes(F.building)||(se||ht==="industrial")&&!F.residential&&oe>=9)&&!F.holes?.length,un=(mt-.23)/Math.max(1,D),Qe=wn&&Hn&&!I&&oe>=6&&mt>=3&&(D===1&&Ht>0||Oe&&D<=2&&un>=2.7),on=wn?4.6:B.use===Zt.greenhouse?3.2:B.use===Zt.shop?3.3:B.use===Zt.religious?3.8:3.55,Pn=I?Math.max(1,Math.round(oe/st)):Qe?Math.max(oe>=6?3:1,2*Math.floor(oe/on/2)+1):B.use===Zt.house?Le?Math.min(4,Math.max(1,Math.round(oe/4.2))):Math.max(1,Math.min(2,Math.floor(oe/6.5))):Math.max(1,Math.round(oe/(Le?on:on*1.4))),jn=Qe?6+Math.min(.86,4.2/un):W+.1+.8*((ot+(ne+1)*.61803398875)%1),Un=(Be,Ze,_n)=>[ue+Be*ze,Ze,Re+Be*Pe,Be*Pn-(Qe||Le&&B.use===Zt.shop?Math.floor(Pn/2):0),Ze*D/(I?mt:mt-.23),_n,ot],hn=(Be,Ze,_n,Jn)=>X(kt,Un(0,Be,Jn),Un(1,Be,Jn),Un(1,Ze,Jn),Un(0,Ze,Jn),_n);if(!I&&(F.levels||F.sign&&mt>=18)&&$t===K[0]){const Be=new ee(yt??7049602),Ze=new ee(10197902),_n=Ko(oe);if(_n<16&&(!F.housingFloors||Math.abs(ze*ve+Pe*we)<oe*.4)){if(hn(0,3,Ze,0),hn(3,mt-.23,pe,0),ra?.has(ne)){const Ue=o.children.length;d.add(o,B,F.sign,ue,Re,ze,Pe,mt,Ut),o.children.length>Ue&&b.push(o.children[Ue])}const an=(Ue,Xe)=>[ue+Ue*ze-Pe*.04/oe,Xe,Re+Ue*Pe+ze*.04/oe],je=Ut?.stripe??.24,qe=mt*(Ut?.rise??1)-.23,dn=(Ue,Xe,to,sn,Nn)=>X(kt,an(Ue,to),an(Xe,to),an(Xe,sn),an(Ue,sn),Nn);dn(.025,je,3,qe,Be),Ut&&(dn(je+.01,je+.027,3,mt-.23,ce),dn(.86,.98,3,Math.min(.39*mt,15),Be),.13*mt>3&&dn(je+.027,.86,3,Math.min(.13*mt,5.5),Ze))}else if(_n<6)hn(0,mt-.23,pe,oe>=2.1?jn:0);else{const an=Math.max(1,Math.round((oe+1e-9)/12)),je=(qe,dn,Ue,Xe)=>[ue+qe*ze-Ue*Pe/oe,dn,Re+qe*Pe+Ue*ze/oe,qe*an*3,dn*D/(mt-.23),Xe,ot];for(let qe=0;qe<an;qe++){const dn=qe/an,Ue=(qe+1/3)/an,Xe=(qe+1)/an,to=(sn,Nn,es,ns,Ki,xo)=>X(kt,je(sn,es,Nn,xo),je(ns,es,Nn,xo),je(ns,mt-.23,Nn,xo),je(sn,mt-.23,Nn,xo),Ki);to(dn,0,0,Ue,Be,jn),to(Ue,.57,0,Xe,pe,jn);for(const sn of[Ue,Xe])X(kt,je(sn,0,0,0),je(sn,0,.57,0),je(sn,mt-.23,.57,0),je(sn,mt-.23,0,0),ce);X(kt,je(Ue,mt-.23,0,0),je(Xe,mt-.23,0,0),je(Xe,mt-.23,.57,0),je(Ue,mt-.23,.57,0),Vt)}}}else{const Be=F.residential&&mt>=18&&Ko(oe)<=16&&Math.abs(ze*ve+Pe*we)<.2*oe,Ze=!I&&!Be&&oe>2&&mt>=2.6&&mt<3.5&&B.use!==Zt.other&&(!Ht||B.use===Zt.house||B.use===Zt.shop||B.use===Zt.greenhouse||B.use===Zt.barn);Ze&&(B.low??=[]).push(kt.pos.length/3),(Le||Qe)&&(B.front??=[]).push(kt.pos.length/3),hn(0,I?mt:mt-.23,pe,!Be&&oe>2&&(mt>=3.5||(Ht>0||Ze)&&!I)?jn:0)}I||(zn?hn(mt-.23,mt+zn.rise,pe,0):hn(mt-.23,mt,ce,0))}if(r){for(let $t=B.start*3+1;$t<kt.pos.length;$t+=3)kt.pos[$t]+=qt;for(const $t of K)for(let ne=0;ne<$t.length;ne++){const[re,ue]=$t.at(ne-1),[Re,ze]=$t[ne],Pe=Math.ceil(Math.hypot(Re-re,ze-ue)/(I?16:6));let oe=re,Le=ue;for(let wn=1;wn<=Pe;wn++){const Hn=wn/Pe,Oe=re+(Re-re)*Hn,un=ue+(ze-ue)*Hn,Qe=Yo(r,oe,Le,Oe,un)-.2;if(Qe<qt-.2){const on=Cn||B.hallPlinth?Math.max(Qe,qt-.32):Qe;if(X(kt,[oe,on,Le],[Oe,on,un],[Oe,qt,un],[oe,qt,Le],ce),on>Qe){const Pn=(jn,Un,hn)=>[jn,Un,hn,Math.hypot(jn-re,hn-ue),on-Un,0,-1];X(kt,Pn(oe,Qe,Le),Pn(Oe,Qe,un),Pn(Oe,on,un),Pn(oe,on,Le),ce)}}oe=Oe,Le=un}}}B.end=kt.pos.length/3,!F.roofEvidence&&(I?tt++:F.size?q++:N++)}}Ft(bt,xt);const At=V("roads");for(const T of t.roads){const rt=No(T);let gt;for(const I of T.points){const F=m(I);if(gt&&ta(gt,F,n/2+rt,i/2+rt)){T.bridge===!0?ft++:nt++;break}gt=F}}const It=[];for(const T of L.roads){const{paving:rt,curb:gt,margin:I}=g.startRoad(T,At.pos.length/3),F=T.points.map(m),Y=No(T);if(T.bridge===!0){Fu(F,Y,S.get(T),(...ut)=>X(At,...ut),x,rt);continue}const K=Fi(F,Y+I);let ct=0;for(let ut=1;ut<F.length;ut++){const[Lt,St]=F[ut-1],[zt,jt]=F[ut],Dt=zt-Lt,Nt=jt-St,mt=Math.hypot(Dt,Nt);if(mt<.01)continue;const kt=(Kt,fe,ie,se=0,P=0)=>{const B=K[ut-1],W=K[ut],ot=Nt/mt,st=-Dt/mt;return[Lt+Dt*Kt+fe*((B?.[0]??ot)*(1-Kt)+(W?.[0]??ot)*Kt),ie,St+Nt*Kt+fe*((B?.[1]??st)*(1-Kt)+(W?.[1]??st)*Kt),fe,ct+mt*Kt,se,P]},qt=T.roadClass==="path"?.106:.12;for(const[Kt,fe,ie]of[[Y+I,.087,gt],[Y,qt,rt]]){const se=Kt===Y?Y:0;for(const[P,B,W]of se?Ui(S.get(T),ct,mt):[[0,1,0]]){if(W&&se&&mt*(B-P)>=9&&T.width>=4.5&&T.width<=8&&!T.lanes){const ot=T.points[ut-1],st=T.points[ut],D=O=>[ot[0]+O*(st[0]-ot[0]),ot[1]+O*(st[1]-ot[1])];It.push({first:At.pos.length/3,line:T,a:D(P),b:D(B)})}X(At,kt(P,Kt,fe,se,W),kt(P,-Kt,fe,se,W),kt(B,-Kt,fe,se,W),kt(B,Kt,fe,se,W),ie)}for(const P of ut===1?[0,1]:[1]){if(K[ut-1+P])continue;const B=W=>[Lt+Dt*P+Kt*Math.cos(W*Math.PI/6),fe-.009,St+Nt*P+Kt*Math.sin(W*Math.PI/6)];for(let W=0;W<12;W++)E(At,kt(P,0,fe-.009),B(W),B(W+1),ie)}}ct+=mt}}for(const{line:T,tris:rt}of mc(L.roads,m)){const{paving:gt}=g.startRoad({...T,lanes:1,width:3},At.pos.length/3);for(const[I,F,Y]of rt)E(At,I,F,Y,gt)}if(k.length){g.startRoad({surface:"asphalt"},At.pos.length/3);const T=new ee(15329503);for(const[rt,gt,I,F]of k)X(At,rt,gt,I,F,T)}function Bt(){for(const[T,rt]of R){if(!rt.pos.length)continue;const gt=new Ee;if(gt.setAttribute("position",new he(rt.pos,3)),gt.setAttribute("color",new he(rt.rgb,3)),gt.computeVertexNormals(),gt.setAttribute("street",new he(rt.attr,4)),T!=="roads"){const F=new Uint8Array(rt.pos.length/3);for(const Y of rt.parts){const K=Y.brickHouse?80:0;F.fill((Y.wallPaint??Y.use)+K,Y.start,Y.end);for(const ct of Y.low||[])F.fill(Y.use+20+K,ct,ct+6);for(const ct of Y.front||[])F.fill(F[ct]+40,ct,ct+6)}gt.setAttribute("facadeUse",new ri(F,1))}T==="roads"&&(g.bindRoads(gt),r&&$o(gt,r));const I=new Ie(gt,T==="roads"?g.road:g.wall);I.userData.siteBackdrop=!0,I.userData.__noGtao=!0,I.receiveShadow=!0,o.add(I),rt.mesh=I,T==="skyline"&&(I.name="원경 건물"),T!=="roads"&&U.push({mesh:I,parts:rt.parts,far:T==="skyline",outside:!1})}R.clear()}Bt();const Gt=U.length,Ot=x.length,Qt=ei(C,m,r);Qt&&o.add(Qt);const Rt=ei(A,m,r);Rt&&(Rt.visible=!1,Rt.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Rt));const Xt=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Jt=$e-Math.max(Math.abs(c[0]),Math.abs(c[1]));let _t,Z,pt;function Ct(T){if(pt===T)return;pt=T;const rt=H0(T,c),gt=At.mesh?.geometry.attributes.roadInfo;let I=!1,F=0;if(gt)for(const Y of It){const K=rt&&_0(rt,Y.line,Y.a,Y.b);if(K&&F++,!!K!=!!Y.active){Y.active=!!K,I=!0;for(let ct=Y.first;ct<Y.first+6;ct++)gt.setXYZ(ct,gt.getX(ct),K?2:0,K?1:0)}}I&&(gt.needsUpdate=!0),Z&&(Z.removeFromParent(),Z.geometry.dispose(),Z.material.dispose(),Z=null),rt&&(Z=E0(N0(rt,t,m,n,i),r)),Z&&o.add(Z),o.userData.aerialPaint=F,o.userData.aerialCars=Z?.userData.count||0}const dt=Ei(x,j.userData.treeShadows,r);if(dt&&r){const T=dt.mesh.geometry;dt.mesh.geometry=ts(T,r,!0),T.dispose()}dt&&o.add(dt.mesh);const it=uu(o,G);return{group:o,shore:w,count:N,distantCount:tt,illustrated:q,omitted:lt,cutRoads:nt,cutBridges:ft,walls:x,level:r,setAerial(T,rt,gt){const I=U.splice(Gt);for(const{mesh:Y}of I)Y.removeFromParent(),Y.geometry.dispose();if(x.length=Ot,T&&ht==="industrial"&&rt?.near){const Y=Z0(rt.near,t,c);Y.length&&(Ft(Y,null),Bt())}o.userData.inferredHalls=U[Gt]?.parts.length||0,(I.length||o.userData.inferredHalls)&&(_t=null,dt?.refresh());const F=T&&rt?.near?Array.isArray(gt)?gt:Ka(rt.near,t.roads,c):[0,0];J0(U,T?rt:null,F),Ct(T?rt?.near:null),g.setAerial(T),v=T===!0,y()},baseAt:(T,rt,gt)=>_.get(T)?.base??r?.(rt,gt)??0,displayed:T=>!!_.get(T)?.mesh?.visible,lighting(T){j.userData.applyWater?.(T),j.userData.applySeason?.(T),z?.material.userData.apply?.(T),Qt?.material.userData.weather(T.weather),Rt?.material.userData.weather(T.weather),g.apply(T),p=T.night;const rt=T.sun;dt?.paint(T.weather,T.night,rt?.dir?{dir:[-rt.dir[0],rt.dir[1],rt.dir[2]]}:rt,T.season)},update(T,rt=!1){Rt&&(Rt.visible=rt);const gt=n/2-T.position.x,I=T.position.z-i/2,F=T.position.y;if(!_t||_t.x!==gt||_t.z!==I||_t.h!==F||_t.walking!==rt){_t={x:gt,h:F,z:I,walking:rt};let Y=!1;for(const K of U)if(K.far){const ct=Math.max(Math.hypot(gt,I),Math.hypot(n,i)/2)>=Jt;(ct||K.outside)&&Ks(K,Xt,gt,F,I,rt),K.outside=ct}else Ks(K,Xt,gt,F,I,rt)&&(Y=!0);Y&&(it.sync?.(),dt?.refresh())}y()},dispose(){o.removeFromParent(),dt?.dispose(),j.removeFromParent();for(const T of j.children)T.geometry.dispose(),T.material.dispose();it();for(const T of o.children)T.geometry.dispose();Z?.material.dispose(),pt=null,z?.material.dispose(),Qt?.material.dispose(),Rt?.material.dispose(),d.dispose(),g.dispose(),w?.dispose()}}}function Ku(t,e){if(!t?.sun||!e?.sun)return!1;const c=t.sun,n=e.sun;if(c.alt!==n.alt||c.az!==n.az||!c.dir||!n.dir||c.dir.length!==n.dir.length||c.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(t);return i.length===Object.keys(e).length&&i.every(a=>a==="sun"||Object.hasOwn(e,a)&&Object.is(t[a],e[a]))}function l1(t,e,c,n){const{scene:i,camera:a,w:s,d:f}=t;let r,o,l,u,h,m;const g=i.children.find(z=>z.userData.reviewGround),x=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,d=i.children.filter(z=>z.userData.yardStripe),p=new Set,v={value:null},b=[-.55,.64,.53],y=x?p0(t,g,n):null;let w=null,L=null;function S(){if(!(!o?.group.visible||!m))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function M(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function k(){if(M(),!!l){y?.pause(),e.walkSurface=null,e.siteSolids=null,m?.(),m=null,h?.apply(null),r?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const z of p)z.visible=!0;p.clear()}}function A(){if(l){if(o){o.group.visible=!0;for(const R of d)R.visible&&(p.add(R),R.visible=!1);o.update(a,!!(e.fp?.on||e.fp?.trans)),o.lighting(l);const z=new Map;for(const{pts:R,owner:U}of o.walls||[])z.has(U)||z.set(U,[]),z.get(U).push(R.map(([_,V])=>[s/2-_,f/2+V]));e.siteSolids=[...z.values()]}if(u&&(u.visible=!0),r.apply({...l,mapped:!!o}),v.value=l.sun?.dir||b,o?.level&&!m&&(m=Af(i,o.level,{...l,w:s,d:f,groundSun:v,grain:r.grain,shore:o.shore})),m){const z=o.level,R=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);e.walkSurface={cx:s/2,cz:f/2,radius:R,height(U,_){const V=s/2-U,E=_-f/2,X=R/Math.max(R,Math.hypot(V,E));return z(V*X,E*X)}}}h.apply(l),m?y?.show(l,o,z=>{const R={...l,sun:z};e.siteSun=z?.alt>0?z:null,c(e.siteSun?"현장":"기본"),o.lighting(R),r.relight(),v.value=z?.dir||b}):(y?.dispose(),y?.showVector(l,o)),n()}}function C(z,R=!1){if(R&&Ku(l,z)||!z&&!l)return;if(k(),(!z?.data||l?.data!==z.data||l?.terrain!==z.terrain||l?.bearing!==z.bearing||l?.offset!==z.offset)&&(o?.dispose(),o=null),(!u||!z||l?.terrain!==z.terrain||l?.offset!==z.offset||l?.bearing!==z.bearing||l?.data!==z.data||l?.season!==z.season||l?.weather!==z.weather||l?.night!==z.night)&&(u?.dispose(),u=null),l=e.siteContext=z,!l){y?.dispose(),c("기본");return}try{r??=k0(t),h??=xr(t),z.data&&!o&&(o=Xu({...z,w:s,d:f,connected:x,wake:n}),i.add(o.group)),z.terrain&&!u&&(u=Vr({...z,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),e.siteSun=z.sun?.alt>0?z.sun:null,c(e.siteSun?"현장":"기본"),A()}catch(_){throw k(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=e.siteContext=null,c("기본"),_}}function j(){k(),y?.dispose(),u?.dispose(),u=null,r?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,r=null,l=null}return e.siteContext&&C(e.siteContext),{beforeFrame(z){return L=z,n(),()=>{L===z&&(L=null)}},apply:C,suspend:k,resume:A,dispose:j,active:()=>!!l,clearOrbit(){const z=S();z&&Number.isFinite(z.minimum)&&(a.position.y=Math.max(a.position.y,z.minimum))},finishBuildingTap(){e.tx=null,e.on=!1},onBuilding:(z,R)=>!!o?.group.visible&&al(t,e,z,R,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const z=L;if(z&&(L=null,z(),!l))return!1;if(o&&!e.fp?.on&&!e.fp?.trans&&a.position.y>40){const R=w&&a.near===w.near?w.base:a.near,U=a.position.y-(S()?.ground??0),_=Math.max(R,Math.min(12,U/32));_!==a.near&&(a.near=_,a.updateProjectionMatrix(),w={base:R,near:_})}else M();return o?.update(a,!!(e.fp?.on||e.fp?.trans)),o&&Gr(t.renderer.domElement,a,l.bearing),ol(t,l,o,e.fp?.on||e.fp?.trans),!!r.update()||!!z}}}const Bo=(t,e,c)=>Math.max(e,Math.min(c,t));function Yu({data:t,bearing:e=180,offset:c=[0,0]},n,i,a){const s=S=>bn(S,e,c),f=[];for(const S of t.extra?[...t.buildings,...t.extra]:t.buildings){const M=vr(S,s);if(!M||Xn(M[0],n,i,M.slice(1)))continue;const k=Math.sqrt(te(S,c,!0)),A=Bo(S.height||5,2,400);let C=0,j=0;for(const z of M[0])C+=z[0],j+=z[1];f.push({distance:k,height:A,angle:Math.atan2(C,j)})}f.sort((S,M)=>S.distance-M.distance);const r=t.roads.map(S=>Math.sqrt(te(S,c,!1))).sort((S,M)=>S-M),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,m=r.length?Math.min(r[0]+9,l.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(m,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let x=Math.PI-.58,d=-1/0;for(let S=0;S<12;S++){const M=Math.PI-.58+S*Math.PI/6;let k=0;for(const A of l){const C=Math.cos(M-A.angle);k+=(C>.65?-3:-C)/(1+A.distance/50)}k>d&&(d=k,x=M)}const p=na({data:t,bearing:e,offset:c},n,i).filter(S=>S.kind!=="road"&&S.distance<100),v=p.filter((S,M)=>p.findIndex(k=>k.name===S.name)===M).slice(0,3);let b=g;if(v.length){let S=0,M=0;for(const k of v){const A=k.height>20?1.85:1;S+=A*k.x/k.distance,M+=A*k.z/k.distance,b=Math.max(b,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,M)>.45&&(x=Math.atan2(-S,-M))}const y=v.length&&t.extra?.length?1.06:Bo(.84+u*.002,.84,1.04),w=a>=1.8,L=Math.max(b*2/Bo(a,.42,1.22),Math.hypot(n,i)*(w?1.85:1.55)/Bo(a,.42,1));return{rx:y,ry:x,span:L,vx9:w?-.15:0,vy9:w?.087:0}}function c1(t,e,c,n,i){if(!t?.data)return!1;const{rx:a,ry:s,span:f,vx9:r,vy9:o}=Yu(t,e,c,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:r,vy9:o};if(!i(l))return!1;const h=2*(Math.hypot(n.position.x-e/2,n.position.z-c/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/h)})}export{r1 as Controls,c1 as moveOverview,l1 as siteView};
