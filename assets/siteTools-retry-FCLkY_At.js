const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as ye,bT as Et,j as R,cD as Co,cG as Fs,e as Is,r as Es,_ as Ls}from"./index-aFKlnW1-.js";import{V as Qe,I as Ao,D as an,y as Tt,L as zt,B as pt,F as Ge,ay as Lt,x as Nt,M as rt,f as Be,az as $a,m as $n,t as qo,r as nn,s as Xo,R as Mn,aA as Za,ah as sn,b as Pt,J as rn,X as jo,aw as _s,ao as Qt,ap as Yo,O as Vs,o as Ts,aB as io,aC as ro,aD as Ns,W as Ja,w as oa,k as Ws,aE as Os,S as kn,a9 as Qa,n as Zn,ar as aa,aF as Gs,aG as sa,C as Hs,aH as qs,T as Xs,a5 as es,aI as Ys,a2 as Ks,aJ as $s}from"./vendor-three-CKwYLB-a.js";import{n as Jn,f as Zs,s as pn,l as ia,t as Bt,a as _t,b as Js,i as Ko,c as Qs}from"./siteSources-retry-Ohojc517.js";import{bM as ei,bN as jn,bO as ti,bP as lo,bQ as ni,bR as oi,bS as ts,bT as ns,bU as ra,bV as ai,bW as si,bX as ii,bY as ri,bZ as os,b_ as la,b$ as li,c0 as ca,c1 as ci,c2 as fi,c3 as ui,c4 as di,c5 as hi,c6 as $o,c7 as Ne,c8 as ht,c9 as Vt,ca as pi,cb as fa,cc as Zo,cd as Qn,ce as mi,cf as ua,cg as gi,ch as vi}from"./usePreviewWarm-TKsJZvN4.js";import{l as co,a as xi,b as bi,h as as,s as yi,c as wi,d as Rt,e as Mi,m as ki,t as Si}from"./siteEnvironment-retry-BKTafWLc.js";import{b as da}from"./siteLocator-retry-oQ42Pynf.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-CgQnFADT.js";function zi(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const Wn=new WeakMap;function ss(e,t){e.style.setProperty("--north",t+"deg")}function Ci(e,t){const s=Wn.get(e)||{};return s.node=t,Wn.set(e,s),s.angle!=null&&ss(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ai(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(zi(s,o[0],o[2])*10)/10;let a=Wn.get(e);a||Wn.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ss(a.node,i))}const tn=new WeakMap,at=new Qe,ji=135;function Ui(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Pi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Bi(e){const t=tn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ha(e){const t=tn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Ri(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};tn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},l=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=l(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},c=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",c,!0)),tn.get(e)===o&&tn.delete(e)}}function Di(e,t,s,o,i=16){const a=new Set,l=[];for(const f of e){const{name:r,half:n}=f;let{x:c,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),y=Math.min(Math.max(28,d+2),s-6);c=Math.max(p,Math.min(g,c)),u=Math.max(y,Math.min(s-6,u))}else if(c<n+5||c>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,y,v])=>c+n>p&&c-n<y&&u>g&&u-d<v))continue;if(!l.some(p=>Math.abs(c-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(l.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),l.length>=i))break}}return l}function Fi([e,t,s],[o,i,a],l){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:c,owner:u}of l){const d=u?.H??c;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const y=p-h,v=g-m,b=f*v-r*y;if(Math.abs(b)>1e-8){const w=((h-e)*v-(m-s)*y)/b;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*r-(m-s)*f)/b;if(M>=0&&M<=1)return!0}}h=p,m=g}}return!1}function Ii(e,t,s){const[o,i,a,l]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,l+4]}function Ei(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}const pa=new WeakMap;function Li(e){let t=pa.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);pa.set(e,t)}return t}function _i([e,t,s],[o,i,a],l,f=2.5){const r=o-e,n=a-s,c=Math.hypot(r,n);if(c<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of l||[]){const{pts:g,H:y,owner:v}=p,[b,w,M,z]=Li(p);if(M<u||b>d||z<h||w>m)continue;const k=v?.H??y;if(k<=Math.min(t,i)||v?.mesh?.visible===!1||Ei(g,e,s))continue;let[x,S]=g.at(-1);for(const[C,A]of g){const U=C-x,j=A-S,D=r*j-n*U;if(Math.abs(D)>1e-8){const P=((x-e)*j-(S-s)*U)/D;if(P*c>f&&P<.98&&t+P*(i-t)<k){const O=((x-e)*n-(S-s)*r)/D;if(O>=0&&O<=1)return!0}}x=C,S=A}}return!1}function Vi([e,t,s],[o,i,a],l,f,r){let n=.01,c=.99;const u=[[e,o,0,l],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let y=(m-d)/g,v=(p-d)/g;if(y>v&&([y,v]=[v,y]),n=Math.max(n,y),c=Math.min(c,v),n>=c)return!1}return!0}function Ti(e,t,s,o,i,a,l){let f=1/0,r=1/0,n=-1/0,c=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(at.set(w,M,z).project(e),at.z<-1||at.z>1)continue;u++;const k=(at.x+1)*i/2,x=(1-at.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),r=Math.min(r,x),c=Math.max(c,x)}at.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(at.x+1)*i/2,h=(1-at.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/l,h-22/l,d+24/l,h+20/l];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/l,n-f+14/l)),y=Math.min(p,Math.max(40/l,c-r+12/l)),v=(f+n)/2,b=(r+c)/2;return[v-g/2,b-y/2,v+g/2,b+y/2]}function Ni({renderer:e,camera:t,w:s,d:o,h:i,scene:a},l,f,r){const n=e.domElement,c=tn.get(n);if(!c)return;const{host:u}=c,d=!!r;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(c.expanded||"");if(c.signature===h&&c.layout===f&&c.width===n.width&&c.height===n.height)return;c.layout!==f&&(c.places=Jn(l,s,o),c.nodeSizes.clear()),(c.width!==n.width||c.height!==n.height)&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const y=u.getBoundingClientRect(),v=!!globalThis.__rot90,b=y[v?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const W of w){const X=W.dataset?.place;X&&M.set(X,W)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Ti(t,s,o,k,p,g,b));const x=u.parentElement?.querySelector?.(".ns-stamp");x&&x.offsetWidth>0&&z.push([x.offsetLeft-6,x.offsetTop-5,x.offsetLeft+x.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const W=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],J=(y.width||p)*.85,re=(y.height||g)*.85,pe=new Set,le=we=>{if(!we||pe.has(we)||we===u||we===n||we===x||we.contains?.(u)||we.contains?.(n))return;pe.add(we);const ge=we.getBoundingClientRect?.();ge&&ge.width>0&&ge.height>0&&(ge.width<J||ge.height<re)&&W.push(Ii(y,ge,v))};for(const we of Y)le(we);for(const we of[n?.parentElement,n?.parentElement?.parentElement])for(const ge of we?.children||[]){const ce=ge.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(y.width||p)*.55&&ce.height<(y.height||g)*.35&&le(ge)}c.blockedCache=W,c.blockedAt=S}const C=[...z.map(W=>W.map(X=>X*b)),...c.blockedCache],A=[s/2-t.position.x,t.position.y,t.position.z-o/2],U=[t.position.x,t.position.y,t.position.z],j=c.expanded?[...c.places.filter(W=>W.name===c.expanded),...c.places.filter(W=>W.name!==c.expanded)]:c.places,D=[];for(const W of j){if(d&&W.kind==="road")continue;const X=f.baseAt?.(W.block,W.x,W.z)??0;if(W.kind==="road"&&Fi([W.x,X+1,W.z],A,f.walls)||W.block&&!f.displayed(W.block))continue;const Y=M.get(W.name);if(!Y)continue;let J=c.nodeSizes.get(Y);J||(J={w:Y.offsetWidth||64,h:Y.offsetHeight||26},c.nodeSizes.set(Y,J));const re=c.expanded===W.name,pe=d?[Math.min(Math.max(W.height*.45,3.8),8.5),Math.max(3.6,W.height+1)]:W.height>14?[W.height+1.2,W.height*.55,W.height*.25]:[W.height>0?W.height+(W.kind==="park"?4:1.2):W.kind==="park"?4:W.kind==="road"?1:3.5];for(const[le,we]of[[W.x,W.z],...W.near?[W.near]:[]]){const ge=s/2-le,ce=o/2+we;for(const ze of pe){const L=ze+X,I=Math.hypot(ge-t.position.x,L-t.position.y,ce-t.position.z);if(d&&I>ji||(d||t.position.y<k+6)&&Vi(U,[ge,L,ce],s,k,o)||(at.set(ge,L,ce).project(t),at.z>1||at.z<-1))continue;const ee=(1+at.x)*p/2,ie=(1-at.y)*g/2;if(!re&&(ee<0||ee>p||ie<0||ie>g)||_i([le,L,we],A,f.walls,d?2.5:15))continue;const ve=W.kind==="road"?1:Ui(I,d,re),_=J.w*b*ve/2,oe=J.h*b*ve;D.push({...W,node:Y,x:ee*b,y:ie*b,half:_,boxH:oe,scaleFactor:ve,camDist:I,expanded:re})}}}const P=Pi(p*b,g*b,d),O=Di(D,p*b,g*b,C,P),N=new Map;for(const W of O)N.set(W.node,W);const q=[];for(const W of w){const X=N.get(W);if(!X){W.style.visibility="hidden";continue}W.style.visibility="visible";const Y=Math.round(X.x/b*2)/2,J=Math.round(X.y/b*2)/2,re=X.scaleFactor??1;W.style.transform=re===1?`translate(${Y}px,${J}px) translate(-50%, -100%)`:`translate(${Y}px,${J}px) translate(-50%, -100%) scale(${re})`;const pe=X.expanded||X.camDist<=140?1:Math.max(.86,Math.round((1-(X.camDist-140)*.14/450)*100)/100);if(W.style.opacity=pe===1?"":String(pe),!v&&Number.isFinite(y.left)&&Number.isFinite(y.top))q.push({name:X.name,kind:X.kind,left:y.left+X.x-X.half,right:y.left+X.x+X.half,top:y.top+X.y-X.boxH,bottom:y.top+X.y});else if(v&&typeof W.getBoundingClientRect=="function"){const le=W.getBoundingClientRect();q.push({name:X.name,kind:X.kind,left:le.left,right:le.right,top:le.top,bottom:le.bottom})}}c.visibleRects=q}function Wi({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:l},f,r,n,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Qe;let y=1/0,v=-1/0,b=1/0,w=-1/0;for(const k of[0,s])for(const x of[0,p])for(const S of[0,o]){if(g.set(k,x,S).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(c?g.y:g.x))/2,A=d+m*(1+(c?g.x:-g.y))/2;y=Math.min(y,C),v=Math.max(v,C),b=Math.min(b,A),w=Math.max(w,A)}if(v-y>h*.46||w-b>m*.46)return!1;const M=(r-(y+v)/2)/Math.max(22,(v-y)*.55),z=(n-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&l?.(r,n)!==!1}function Oi(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const c=t();!c||n.target!==c.element||!c.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:c,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){l(n);const c=o;if(i(),!c||!n.isPrimary||n.button!==0||n.timeStamp-c.time>420)return;const u=t();u===c.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:l,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,c]of Object.entries(r))e.addEventListener(n,c,{capture:!0,passive:!0});return()=>{i();for(const[n,c]of Object.entries(r))e.removeEventListener(n,c,!0)}}const Gi={spring:"04",summer:"07",autumn:"10",winter:"01"},Hi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Yt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:l,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+Gi[i]+"-15",n=a==="now"?s.slice(11,16):a,c=d=>ei({...o,date:r,time:d,bearing:l});let u=c(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Hi(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function qi(e,t,s,o=globalThis){let i=!1,a,l,f;const r=()=>{i||(i=!0,a?.(),l!==void 0&&o.clearTimeout(l),t=s=a=l=f=null)},n=c=>{if(i)return;const u=s;r(),u(c)};return e.then(c=>{if(i)return;const u=t();if(!c.detail||!u?.beforeFrame||o.document?.hidden)return n(c);f=c,c.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),l=o.setTimeout(()=>n(f),100)}),r}const Xi={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Yi(e,t,s,o,i){const a=e[t-1],l=e[t];let f=a[0]+s*(l[0]-a[0]),r=a[1]+s*(l[1]-a[1]),n=0;for(let c=i>0?t:t-1;c>=0&&c<e.length&&n<o;c+=i){const[u,d]=e[c],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function Ki({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>Yi(e.points,t,s/o,50,m),l=a(-1),f=a(1),r=l.length+f.length,n=f.x-l.x,c=f.y-l.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,c)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(l.x,l.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function $i(e,t,s){const o=Zs(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Xi[i.surface],i.lanes&&i.lanes+"차로",a,Ki(o,s)].filter(Boolean).join(" · ")}const Zi={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},On={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},st=[0,0];function Gn(e,t){return R.jsxs(R.Fragment,{children:[e&&R.jsxs("span",{children:[R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&R.jsxs("span",{children:[R.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",R.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Ji({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=ye.useState(!1);ye.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=ye.useRef(null);Et.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),c=n.parentElement,d=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=c.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const y=(p.bottom-g+8)*c.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},m=new ResizeObserver(h);return m.observe(c),m.observe(d),h(),()=>m.disconnect()},[o]),ye.useEffect(()=>{const n=l.current;let c;const u=()=>{clearTimeout(c),n.open&&(c=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(c),n.removeEventListener("toggle",u)}},[]),ye.useEffect(()=>{function n(c){const u=l.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return R.jsx("div",{className:"ns-origin",children:R.jsxs("details",{ref:l,className:s?"ns-attention":void 0,children:[R.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),R.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&R.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),R.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+On[e.forecast.weather]:On[e.weather]+" 예시"]}),t,R.jsx("strong",{children:"자료 출처"}),R.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&R.jsxs("span",{children:[R.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",R.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",R.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&R.jsxs("span",{children:[R.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",R.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&R.jsxs(R.Fragment,{children:[" · ",R.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&R.jsx(os,{}),e.osm&&!f&&R.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Gn(f,e.forecast),e.terrain?.partial&&R.jsx("span",{children:"지형 일부 누락"}),e.terrain&&R.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Qi({canvas:e,action:t,onPress:s}){const o=ye.useRef(null),[i,a]=ye.useState(null);return Et.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(l.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(l,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),Et.useLayoutEffect(()=>i?Ci(e,o.current):void 0,[e,i]),i&&Co.createPortal(R.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:s,children:R.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,f)=>R.jsx("b",{style:{"--turn":f*90+"deg"},children:R.jsx("i",{children:l})},l)),R.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[R.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),R.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function er({category:e}){switch(e){case"station":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),R.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),R.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return R.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[R.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),R.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return R.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:R.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function tr({canvas:e,state:t,dimensions:s,onWake:o}){const i=ye.useRef(null),[a,l]=ye.useState(null),f=a?.data===t?.data?a?.name:null,r=ye.useRef(t?.data),n=ye.useRef(o);Et.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),Et.useLayoutEffect(()=>Ri(e,i.current,{onExpand:d=>l(d?{data:r.current,name:d}:null)}),[e]),Is(!!f,()=>{ha(e),l(null)},{esc:!0}),Et.useLayoutEffect(()=>{f||ha(e),Bi(e),n.current?.()},[e,f,t,s]);const c=ye.useMemo(()=>Jn(t,...s),[t,s]),u=ye.useMemo(()=>c.filter((d,h)=>c.findIndex(m=>m.name===d.name)===h),[c]);return R.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return R.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:R.jsxs(R.Fragment,{children:[R.jsx(er,{category:d.category}),R.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?R.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?R.jsx("small",{children:d.range}):null]})},d.name)})})}function nr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[l,f]=i,r=ye.useMemo(()=>ts(e,o,t,l,f),[e,o,t,l,f]),n=ye.useMemo(()=>ns(e,a,t),[e,a,t]),c=di(e),u=e.roads.filter(v=>v.bridge),[d,h]=ye.useState(null),m=hi(e,o,t,l,f),p=v=>v.map(([b,w])=>b+","+-w).join(" "),g=ye.useRef(null),y=v=>{const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if($o(e,w))return h(e);h(null),s(w)};return R.jsxs(R.Fragment,{children:[R.jsxs("div",{className:"ns-plan",children:[R.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:v,east:b,north:w,south:M},z)=>R.jsx("rect",{x:v,y:-w,width:b-v,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((v,b)=>R.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((v,b)=>!v.bridge&&R.jsx("polyline",{points:p(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&R.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,b)=>R.jsx("polyline",{points:p(v.points),strokeWidth:v.width+1.8,stroke:da.edge},"edge"+b)),u.map((v,b)=>R.jsx("polyline",{"data-bridge":"",points:p(v.points),strokeWidth:v.width,stroke:da.deck},"deck"+b))]}),e.buildings.map((v,b)=>R.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),R.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[R.jsx("rect",{x:-l/2,y:-f/2,width:l,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),R.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),R.jsx("circle",{r:"2",fill:"white"})]}),R.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[R.jsx("text",{x:"110",y:"-69",children:"↑ N"}),R.jsx("text",{x:"-120",y:"70",children:"50 m"}),R.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),R.jsx("div",{className:"ns-credit",children:Gn(!0,!1)})]}),(r.building||r.road||r.bridge)&&R.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&R.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),R.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&R.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&R.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),R.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),R.jsxs("div",{className:"nr-row",children:[R.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),R.jsx("button",{type:"button",onClick:()=>{h(null),s(st)},children:"중심 복원"})]})]})}function qf({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:l,hidden:f,close:r,clearRef:n,onLight:c,photoMode:u}){const[d,h]=ye.useState(""),[m,p]=ye.useState([]),[g,y]=ye.useState(jn),v=!!g.city&&!d.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=ye.useRef(null);ye.useEffect(()=>()=>w.current?.abort(),[l,o]);const[M,z]=ye.useState(null),[k,x]=ye.useState(null),[S,C]=ye.useState(st),[A,U]=ye.useState(null),j=ye.useMemo(()=>ti(k,S),[k,S]),[D,P]=ye.useState("now"),[O,N]=ye.useState("now"),[q,W]=ye.useState("clear"),[X,Y]=ye.useState(null),[J,re]=ye.useState(!0),pe=ye.useMemo(()=>pn(j,S,X),[j,S,X]),le=pe??X??180,we=ye.useMemo(()=>$i(j,S,M),[j,S,M]),[ge,ce]=ye.useState(null),[ze,L]=ye.useState(""),[I,ee]=ye.useState(""),[ie,ve]=ye.useState(null),[_,oe]=ye.useState(null),[E,Q]=ye.useState(null),V=ye.useRef(null),T=ye.useRef(null),F=ye.useRef(null),[K,$]=ye.useState(!1);Et.useImperativeHandle(t,()=>ne);function ae(Z,me=_){const xe=Z.read();Z.overview(me)&&(F.current||(F.current=xe),$(!0))}function ue(Z){return!F.current||!Z?.move(F.current)?!1:(F.current=null,$(!1),!0)}ye.useEffect(()=>{if(!(!K||f||u||!_?.data))return Oi(window,()=>a.current?.review,ue)},[a,K,f,u,_?.data]);const se=()=>a.current?.review,B=lo.address||!!o,G=()=>{w.current?.abort(),V.current?.abort(),V.current=null,ee("")};function de(){ue(se()),G(),oe(null),Q(null),se()?.site.apply(null)}ye.useEffect(()=>{if(!_?.data)return;const Z=a.current?.review?.element;if(!Z)return;const me=()=>{const xe=a.current?.review;xe?.element===Z&&Q(xe.site.summary())};return Z.addEventListener("neo-site-layout",me),me(),()=>Z.removeEventListener("neo-site-layout",me)},[a,_?.data]),ye.useEffect(()=>{n.current=de}),ye.useEffect(()=>{u&&ue(a.current?.review)},[a,u]),ye.useEffect(()=>()=>{n.current=null,V.current?.abort()},[n]);function fe(Z){H(),h(Z),w.current=li(Z,g,o,me=>{!me[0].exact&&(!me[0].regional||me[0].lot)&&p(me)})}function H(){de(),Y(null),U(null),p([]),x(null),z(null),C(st),ce(null),L("")}function te(Z){H(),U(Z),g.province||h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6))}async function he(Z,me){G();const xe=new AbortController;V.current=xe,ee(Z),L("");try{const Le=await me(xe.signal);xe.signal.aborted||Le()}catch(Le){xe.signal.aborted||L(Le instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Le.message||"지금은 불러올 수 없습니다.")}finally{V.current===xe&&G()}}async function ne(Z,me,xe,Le,Re,Fe){s?.();const je={...Z,bearing:pn(Z.data)??180,season:"now",day:"now",offset:st,weather:"clear"},nt=await ni(se,Re,xt=>xt.site.apply(Yt(je)));if(Re.aborted||!nt)return;const{pin:fn,regional:un}=je;(je.data?.extra?.length||je.data?.places?.length&&Jn(je,...nt.dimensions).some(xt=>xt.kind!=="road"&&xt.distance<100))&&ae(nt,je),Fe&&e?.(Fe),y(xe),Y(null),C(st),h(xe.province?Le:me||fn.latitude.toFixed(6)+", "+fn.longitude.toFixed(6)),U({...fn,addressPin:je.addressPin,regional:un,osm:je.osm,officialAddress:je.officialAddress}),re(!un),x(je.data),z(je.terrain),ce(je.forecast),oe(je),Q(nt.site.summary()),c(nt.light()),L(un?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":je.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":je.data?!je.detail&&!je.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ke(){if(H(),y(jn),h(""),!navigator.geolocation)return L("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");he("위치 확인 중",async()=>{const Z=await new Promise((Le,Re)=>navigator.geolocation.getCurrentPosition(Le,()=>Re(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),me=ca(Z.coords.latitude+", "+Z.coords.longitude);if(!me)throw new Error("국내 위치만 지원합니다.");const xe=ci(me,Z.coords.accuracy);return()=>{xe.exact?(U(xe),h(me.latitude+", "+me.longitude)):p([xe]),L(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ce(Z){const me=Z||d;T.current?.querySelector('input[type="search"]')?.blur();const xe=!g.province&&ca(me,{allowCenter:!1});if(xe)return te(xe);H(),he("주소 찾는 중",async Le=>{const Re=await fi(me,Le,o,g),[Fe]=Re;if(Re.length===1&&!Fe.confirmPlace&&!Fe.regional&&!Fe.missingRoads?.length&&(Fe.source!=="Esri_KR"||Fe.singleBuilding)){const je=await co(Fe,Le,D==="now"&&O==="now"&&q==="clear",!0,!0);return()=>{U(Fe),x(je.data),re(!0),z(je.terrain),ce(je.forecast),Ae({...je,offset:st,bearing:pn(je.data)??180,season:D,day:O,weather:q})}}return()=>{p(Re),Re.length?Re[0].warning&&!(Re[0].lot&&Re[0].verifyOnMap)?L(Re[0].warning):Re[0].regional&&!v&&L("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):L("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function be(Z){ve(null),he("현장 이동 중",async me=>{const xe=await co(Z,me,D==="now"&&O==="now"&&q==="clear",!0,!0);return()=>{U(Z),re(!0),C(st),x(xe.data),z(xe.terrain),ce(xe.forecast),y(jn),p([]),h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6)),Ae({...xe,offset:st,bearing:X??pn(xe.data)??180,season:D,day:O,weather:q})}})}function Se(){he("주변 지도 읽는 중",async Z=>{const[me,xe]=await Promise.allSettled([xi(A,Z),bi(A,{signal:Z})]);if(me.status==="rejected")throw me.reason;const Le=me.value,Re=[];return ui(Le)?(xe.status==="rejected"&&Re.push("먼 지형은 불러오지 못했습니다."),()=>{x(Le),z(xe.value||null),re(!0),C(st),S!==st&&ce(null),L(Re.join(" "))}):()=>L(Le.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Me=A&&oi(A,S);function Ue(){de(),ce(null),he("예보 확인 중",async Z=>{const me=await ia(Me,{signal:Z,accepted:!0});return()=>{ce(me),N("now"),P("now")}})}ye.useEffect(()=>{l||G()},[l]);function Ve(){if(!A&&(d.trim()||g.province||m.length)){if(!m.length)return Ce();const me=T.current?.querySelector(".ns-options");me?.scrollIntoView({block:"nearest"}),me?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!k&&!ge&&!_)return he("선택한 현장 불러오는 중",async me=>{const xe=await co(A,me,A.regional||D==="now"&&O==="now"&&q==="clear",!1,!0);return()=>{x(xe.data),re(!A.regional),z(xe.terrain),ce(xe.forecast),Ae({...xe,osm:xe.osm||A.osm,offset:st,bearing:pn(xe.data,st,X)??X??180,season:D,day:O,weather:q})}});if(ge&&ge.expiresAt<=Date.now())return ce(null),L("예보가 만료되었습니다. 다시 조회해 주세요.");const Z={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:la(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:Me||{latitude:36.8,longitude:127},bearing:le,season:D,day:O,weather:q,data:J?j:null,terrain:J?M:null,offset:S,forecast:ge};_?.detail&&Z.data&&_.data===Z.data&&_.offset===Z.offset&&_.pin?.latitude===Z.pin.latitude&&_.pin?.longitude===Z.pin.longitude&&_.forecast===Z.forecast&&_.terrain===Z.terrain&&_.season===Z.season&&_.day===Z.day&&_.weather===Z.weather&&(Z.detail=_.detail),Ae(Z)}function Ae(Z){const me=se();if(!me)return L("3D 화면을 준비 중입니다.");try{const xe=Yt(Z);me.site.apply(xe),Z.data&&(!_?.data||K&&(Z.data!==_.data||Z.offset!==_.offset||Z.bearing!==_.bearing))&&ae(me,Z),Z.data||ue(me),oe(Z),Q(me.site.summary()),c(me.light()),Z.detail&&V.current&&(V.current=null,ee("")),r()}catch{de(),L("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ye.useEffect(()=>{if(!_?.detail||l)return;let Z=!1;const me=qi(_.detail,()=>a.current?.review?.site,({forecast:xe,terrain:Le,data:Re=_.data,detail:Fe=null})=>{if(Z||!a.current?.review)return;const je={..._,detail:Fe,forecast:xe,terrain:Le,data:Re};try{a.current.review.site.apply(Yt(je),!0),Re!==_.data&&(x(Re),Q(a.current.review.site.summary())),ce(xe),z(Le),oe(je),Fe||L(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const nt={..._,detail:Fe};a.current.review.site.apply(Yt(nt)),oe(nt),L(Fe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Z=!0,me()}},[a,_,l]),ye.useEffect(()=>{if(!_)return;const Z=new AbortController;let me=!1;async function xe(){if(!(document.hidden||me||Z.signal.aborted)){me=!0;try{let Re=_;if(_.forecast)try{const Fe=await ia(_.pin,{signal:Z.signal,accepted:!0});if(Z.signal.aborted)return;(Fe.time!==_.forecast.time||Fe.expiresAt!==_.forecast.expiresAt)&&(Re={..._,forecast:Fe},oe(Re),ce(je=>je===_.forecast?Fe:je))}catch{if(Z.signal.aborted)return;if(ce(null),_.data){const Fe={..._,forecast:null};a.current?.review?.site.apply(Yt(Fe)),oe(Fe),L("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else ue(a.current?.review),oe(null),a.current?.review?.site.apply(null),L("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Re.day==="now"||Re!==_)&&a.current?.review?.site.apply(Yt(Re),!0)}catch{ue(a.current?.review),oe(null),L("현장을 다시 적용해 주세요.")}finally{me=!1}}}const Le=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Le),Z.abort(),document.removeEventListener("visibilitychange",xe)}},[a,_]);const Ee=(Z,me,xe,Le)=>R.jsx("div",{className:"ns-choices",role:"group","aria-label":Z,children:Object.entries(me).map(([Re,Fe])=>R.jsx("button",{type:"button","aria-pressed":String(xe)===Re,onClick:()=>Le(Re),children:Fe},Re))}),[He,$e]=se()?.dimensions||[],ln=ye.useMemo(()=>_?.data?.full&&He&&$e?ts(_.data,_.bearing,_.offset,He,$e):null,[_,He,$e]),Wt=E?.cutRoads||ln?.road,vt=E?.omitted||ln?.building,tt=E?.cutBridges||ln?.bridge,oo=tt?Wt?"도로·교량":"교량":"도로",ao=ye.useMemo(()=>ns(_?.data,_?.addressPin,_?.offset),[_]),cn=se()?.bounds(),Ot=!!(_&&A&&!u&&!_.regional&&!f&&!I);return ye.useEffect(()=>(ra(Ot?()=>ve([{..._.pin,label:"현재 현장",addressPin:_.addressPin,osm:_.osm,officialAddress:_.officialAddress}]):null),()=>ra(null)),[Ot,_]),R.jsxs(R.Fragment,{children:[ie&&_&&!f&&R.jsx(ai,{api:a,bearing:_.bearing,points:ie,initialIndex:0,onPick:be,onClose:()=>ve(null)}),_?.data?.places?.length>0&&!u&&cn&&se().element.parentElement&&Co.createPortal(R.jsx(tr,{canvas:se().element,state:_,dimensions:se().dimensions,onWake:()=>se()?.site?.wake?.()}),se().element.parentElement),_&&!f&&cn&&se().element.parentElement&&Co.createPortal(R.jsxs("div",{className:"ns-stamp","data-bearing":_.bearing,"data-buildings":_.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,cn.width-24)+"px"},children:[_.data&&!u&&R.jsx(Qi,{canvas:se().element,action:K?"내 건물 확대":"주변 조감도",onPress:()=>K?ue(se()):ae(se())}),R.jsxs(Ji,{canvas:se().element,shown:_,overlap:!!(Wt||tt||vt),children:[_.data?.missing||_.data?.truncated||!_.data&&_.emptyMap?R.jsx("span",{className:"ns-risk",children:_.emptyMap?"지도 자료 없음":_.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Wt||tt||vt?R.jsx("span",{className:"ns-risk",children:Wt||tt?oo+" 겹침 가능 · "+(vt?"건물 겹침 가능":tt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ao?R.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),se().element.parentElement),l&&R.jsxs("div",{className:"ns-editor",ref:T,children:[R.jsxs("div",{className:"nr-row",children:[R.jsx("b",{children:"현장 위치"}),_?.data&&!u&&R.jsx("button",{type:"button",onClick:()=>{K?ue(se()):ae(se()),r()},children:K?"내 건물 확대":"주변 조감도"}),R.jsx("button",{type:"button",onClick:ke,children:"내 위치"})]}),R.jsx(si,{region:g,onChange:Z=>{H(),y(Z),h("")}}),R.jsxs("div",{className:"ns-search",children:[R.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:ii(g),onKeyDown:Z=>{Z.key==="Enter"&&!Z.nativeEvent.isComposing&&(d.trim()||v)&&!I&&(Z.preventDefault(),Ce())},onChange:Z=>fe(Z.target.value)}),R.jsx(Fs,{label:"주소",disabled:!!I,onText:fe},JSON.stringify([g.province,g.city,g.town,I,d])),!b&&R.jsx("button",{type:"button",disabled:!d.trim()&&!v||!!I,onClick:()=>Ce(),children:v?"지도":B?"검색":"위치 설정"})]}),m.length>0&&R.jsx(ri,{api:a,bearing:X,openMap:v&&m[0]?.regional,points:m,onPick:te,onDirect:be,editor:!0,onAlternate:Z=>{const me=g.town&&(!/[읍면]$/.test(g.town)||g.village)?Z.number:Z.address;h(me),Ce(me)}}),(g.province||m[0]?.regional||A?.regional)&&R.jsx(os,{}),m[0]?.source==="OpenStreetMap"&&Gn(!0,!1),R.jsxs("details",{children:[R.jsx("summary",{children:"주소로 위치 찾기"}),R.jsx("small",{children:lo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),R.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),R.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),R.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Z=>{const me=Z.target.files[0];me&&(H(),i(null),he("주소록 확인 중",async()=>{if(me.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await me.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),L("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),A&&R.jsxs(R.Fragment,{children:[R.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),R.jsxs("div",{className:"nr-grid two",children:[!A.regional&&R.jsx("button",{type:"button",disabled:!!I,onClick:Se,children:"주변 지도 보기"}),lo.weather&&R.jsx("button",{type:"button",disabled:!!I,onClick:Ue,children:"현재 예보 조회"})]})]}),I&&R.jsx("div",{role:"status",children:I}),ze&&R.jsx("div",{role:"status",className:"ns-notice",children:ze}),k&&R.jsxs(R.Fragment,{children:[He&&$e?R.jsx(nr,{addressPin:la(A),data:j,offset:S,setOffset:Z=>{G(),ce(null),C(Z)},bearing:le,dimensions:[He,$e]}):R.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&R.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",R.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),R.jsxs("label",{children:[R.jsx("input",{type:"checkbox",checked:J,onChange:Z=>re(Z.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),R.jsxs("b",{children:["건물 정면",pe!=null&&" · 도로 평행 "+Math.round(le*10)%3600/10+"°"]}),R.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[pe!=null&&R.jsx("button",{type:"button","aria-pressed":X==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Z,me)=>R.jsx("button",{type:"button","aria-pressed":(pe==null?le:X)===me*90,onClick:()=>Y(me*90),children:Z},Z))]}),we&&R.jsx("small",{className:"ns-street",children:we}),k&&pe==null&&R.jsxs("label",{children:["도로 방향 미확인 · ",le,"° ",R.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:le,onChange:Z=>Y(+Z.target.value)})]}),R.jsx("b",{children:"계절과 시간"}),Ee("계절",{now:"현재",...Zi},D,Z=>{P(Z),ce(null)}),Ee("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,N),R.jsx("b",{children:"날씨"}),Ee("날씨",On,ge?"":q,Z=>{W(Z),ce(null)}),ge&&R.jsxs("div",{className:"ns-forecast",children:[R.jsxs("b",{children:[On[ge.weather]," · ",ge.temperature," °C · 풍속 ",ge.wind," m/s"]}),R.jsxs("small",{children:[ge.time.replace("T"," ")," 한국 시각부터 ",ge.periodHours,"시간 예보 · 강수량 ",ge.precipitation,"mm"]}),Gn(!1,!0)]}),R.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",J&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),E&&_?.data===j&&J&&_.bearing===le&&_.offset===S&&R.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",E.buildings,"개",E.illustrated?" · 대장 면적 기반 배치 추정 "+E.illustrated+"개":""," · 겹친 윤곽 ",E.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",E.cutRoads,"곳",E.cutBridges?" · 교량 "+E.cutBridges+"곳":""]}),R.jsxs("div",{className:"ns-actions",children:[R.jsx("button",{type:"button",onClick:()=>{H(),y(jn),i(null),h(""),N("now"),P("now"),W("clear"),c(se()?.light()),r()},children:"기본 복원"}),R.jsx("button",{type:"button",disabled:!!I,onClick:Ve,children:"3D에 적용"})]})]})]})}const mn=(e,t)=>e[0]-t[0]||e[1]-t[1],wt=e=>e[0]+","+e[1],or=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1];return o*a+i*l>0&&Math.abs(o*l-i*a)<1e-7},ar=Math.tan(Math.PI/8);function Uo(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1],f=o*a+i*l;return f>0&&Math.abs(o*l-i*a)<=f*ar}const sr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Po(e){return is(e)}const ir=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function rr(e,t){return!ir.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function lr(e){if(e.roads.length<2)return e;const t=new Map;if(is(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,l=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),l.push(r)):l.push(f)}return l}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function is(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||mn(d,u))&&n.push(u)}if(n.length<2)continue;const c={...r,points:n,sourceRoad:r};o.push(c);for(const u of[0,n.length-1]){const d=wt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:c,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(wt(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const c of n.points)i.get(wt(c))?.some(u=>u.row.bridge)&&i.delete(wt(c))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,c]=r;if(n.row===c.row||!sr(n.row,c.row)||t&&!rr(n.row,c.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Uo(u(n),n.row.points[n.i],u(c))&&a.set(wt(n.row.points[n.i]),r)}const l=new Set,f=[];for(const r of o){if(l.has(r))continue;const n=a.has(wt(r.points[0]));if(n&&a.has(wt(r.points.at(-1)))||t&&!n&&!a.has(wt(r.points.at(-1))))continue;const c=[];let u=r,d=n;const h=[];for(;u&&!l.has(u);){l.add(u),c.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const y of p){const v=h.at(-1),b=h.at(-2);v&&!mn(v,y)||(b&&or(b,v,y)&&Math.hypot(y[0]-b[0],y[1]-b[1])<2e3&&h.pop(),h.push(y))}const g=a.get(wt(p.at(-1)))?.find(y=>y.row!==u);u=g?.row,d=!!g?.i}mn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(c.length>1)for(const p of c)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)l.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>mn(r.points[0],n.points[0])||mn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function cr(e){if(!e.some(i=>i[8]))return new Ao;const t=new Ao(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),l=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(l));if(!f)continue;const r=Math.hypot(a,l);s.setX(i,f*a/r),s.setZ(i,f*l/r),o.getY(i)||o.setXYZ(i,a/r,0,l/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function rs(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),l=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||l.push({c:t,side:f,at:r,half:a})}l.length&&e.set(s.line,l)}function fr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:l,normalB:f,side:r,width:n}=e,c=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(b,w=c)=>b.map((M,z)=>M-r*(n/2+.15)*w[z]),d=u(i,l),h=u(a,f),[m,p]=s(d),[g,y]=s(h),v=[];for(const b of t){if(b.side!==r)continue;const{c:w,at:M,half:z}=b,k=(g-m)*w.dz-(y-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(g-m,y-p)||Math.abs(k)<.01)continue;const x=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(g-m)*x)*w.dx+(p-w.z+(y-p)*x)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=x*o,A=z*o/Math.abs(k);if(C+A+1.2<0||C-A-1.2>o)continue;const U=d.map((P,O)=>P+(h[O]-P)*x),j=(h[0]-d[0])/o,D=(h[1]-d[1])/o;v.push({lo:C-A,hi:C+A,point:U,tx:j,tz:D})}return v}function ur(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:l,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(l,f);for(let n=1;n<e.points.length;n++){const[c,u]=e.points[n-1],d=e.points[n][0]-c,h=e.points[n][1]-u,m=d*f-h*l;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-c)*f-(a[1]-u)*l)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-c)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function dr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const l of[i-1.2,i,a,a+1.2])l>.001&&l<t-.001&&s.push(l);function o(i){let a=0;for(const{lo:l,hi:f}of e)a=Math.max(a,1-Math.max(l-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const Pe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),hr=new Set(["school","university","kindergarten","college"]),pr=new Set(["civic","government","public","hospital","train_station"]),mr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),ls=new Set(["greenhouse","glasshouse"]),cs=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),fs=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),us=new Set(["retail","supermarket","commercial","office","hotel"]),Bo=new Set(["factory","industrial","manufacture"]),Ro=new Set(["warehouse","hangar","shed"]);function gr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Bt(e))/2,span:t}}function ds(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,l=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=gr(d?.points),g=Number(d?.height)||0,y=Number(d?.floors||d?.levels||d?.housingFloors)||0,v=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(b=>Ne(b,d.points[0],!0)===0);(g>=16||y>=5)&&r++,d?.industrial===!0||Bo.has(h)||Ro.has(h)||!d?.residential&&(v||!h&&y<=3&&(!g||g<=15)&&(p>=20&&m>=240||(y===1||!y&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):ls.has(h)||cs.has(h)?(a++,n+=m):fs.has(h)||d?.residential&&y>0&&y<=3?(l++,n+=m):us.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(l+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&l>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function vr(e,t,{kind:s,levels:o,hall:i,district:a,area:l=0,span:f=0,inIndustrialZone:r=!1}={}){const n=Pe,c=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(ls.has(c))return n.greenhouse;if(cs.has(c))return n.barn;if(mr.has(c))return n.religious;if(hr.has(c))return n.school;if(pr.has(c))return n.civic;if(e.industrial===!0)return Ro.has(c)?n.warehouse:Bo.has(c)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(c==="apartments")return n.apartment;if(fs.has(c))return n.house;if(c==="office"||c==="hotel")return o<=4?n.shop:n.other;if(us.has(c))return n.shop;if(c==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Ro.has(c))return n.warehouse;if(Bo.has(c))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||l>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&l>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const hs=new Set(["primary","secondary","tertiary"]),ps=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),xr=new Set(["asphalt","paved"]),br=new Set(["driveway","parking_aisle","alley"]),yr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Hn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),xn=e=>e!=null&&!["no","false","0"].includes(String(e));function wr(e){return e.frontage===!1?!1:(hs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!xn(e.bridge)&&!xn(e.tunnel)&&!e.tracktype&&!xn(e.ramp)&&!xn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ps.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Do(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function fo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?Do(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Do(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Mr(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(Hn))continue;let a=0,l=0;for(const[n,c]of i)a+=n,l+=c;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=yr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,l/i.length,r])}return t}function kr(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))Hn(s?.point)&&t.push(s.point);return t}function Sr({a:e,dx:t,dy:s,length:o},i,a){let l=0,f=0;for(const[r,n,c]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++l>=3)return!0;c&&f++}}return!!(l>=2&&(f>=1||a.some(([r,n])=>{const c=r-e[0],u=n-e[1],d=c*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*c)<=48})))}function zr({line:e,a:t,dx:s,dy:o,length:i},a,l){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||br.has(e.service)||e.surface&&!xr.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[c,u,d]of a){const h=c-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||l.some(([c,u])=>{const d=c-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Cr(e,t){const{line:s,a:o,dx:i,dy:a,length:l}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const c=n.a[0]-o[0],u=n.a[1]-o[1],d=c*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(l,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((m+p)*.5-d)/(h-d),v=i*u-a*c+y*n.length*(i*n.dy-a*n.dx),b=(s.width+n.line.width)*.5;if(Math.abs(v)<b*.55||Math.abs(v)>b+10)continue;const w=v>0?1:2;if(g){const M=r;if(r={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<l-1e-8)continue}f|=w}return f}function Ar(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function jr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Mr(t),o=kr(e.shops),i=ds(e)==="urban",a=[],l=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!wr(u)||!Array.isArray(u.points))continue;const d=fo(u,1),h=fo(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=xn(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!Hn(p)||!Hn(g))continue;const y=g[0]-p[0],v=g[1]-p[1],b=Math.hypot(y,v);b>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:y/b,dy:v/b,length:b})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:y}=u,v=d.lanes>=4&&d.width>=10&&(ps.has(d.surface)||!d.surface&&i),b=hs.has(d.roadClass)&&d.width>=5&&(v||Sr(u,s,o)),w=i&&zr(u,s,o);if(!y&&!b&&!w)continue;const M=Cr(u,a),z=d.width>=10||d.lanes>=4?2.4:!y&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||fo(d,k)===!1)continue;const x=Do(d,k)??z,S=k*(d.width*.5+x*.5+.15),C=([j,D])=>[j-g*S,D+p*S],A={a:C(h),b:C(m),width:x,owner:d,side:k},U=c.get(k);if(U?.line===d&&Ar(U,{...u,edge:A},S),c.set(k,{...u,edge:A}),l.push(A),l.length===384)return l}}return l}const ma=e=>Number.isFinite(e)&&Math.abs(e)<=ht+.01,Ur=e=>Array.isArray(e)&&e.length===2&&ma(e[0])&&ma(e[1]),Jo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Ur),uo=e=>Jo(e,3)&&Math.abs(Bt(e))>2,ho=(e,t)=>Array.isArray(e)?e.slice(0,t):[],qn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Fo=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Pr({latitude:e,longitude:t}={}){const s=[[0,-ht],[0,ht],[1,-ht],[1,ht]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,l=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(l)-l)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,l])=>Math.abs(o[a]-l)<.05&&Math.abs(i[a]-l)<.05)}function Tn(e,t,s,o){const i=qn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,l=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*l,r=u=>(u[0]-t[0])*l-(u[1]-t[1])*a,n=f(e.a),c=f(e.b);return Math.min(n,c)>=-1.5&&Math.max(n,c)<=i+1.5&&Math.abs(n-c)>=.96*qn(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Br(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const f=Fo(l.a,l.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Tn(l,d,m,8)}))continue;const c=Ne(r,f,!0);if(c<.25||c>64)continue;i.every(d=>!Jo(d?.points,2)||(a-=d.points.length,a<0)?!1:Ne(d,f,!1)>(Math.sqrt(c)+(d.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function Rr(e){const t=[],s=Pr(e?.origin||{}),o=new Set;let i=1600;function a(n,c,u,d=!1,h,m=!1,p=!1){const g=qn(n,c);if(g<.5||g>i||t.length>=160||s(n,c))return;const y=[n,c].map(v=>v.map(b=>Math.round(b*10)).join(",")).sort().join("/");o.has(y)||(o.add(y),i-=g,t.push({a:n.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of ho(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!Jo(n.points,2)))for(let c=1;c<n.points.length;c++){if(n.inferred){const u=n.points[c-1],d=n.points[c];if(s(u,d)||t.some(h=>Tn(h,u,d,1.6)||Tn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[c-1],n.points[c],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=ho(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!uo(n.points))return!1;const c=n.housingFloors??n.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Bt(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Br(e,t,l,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of ho(e.estates,20)){if(!uo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:c,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(uo))continue;const d=u.reduce((m,p)=>m+p.length,c.length),h=m=>(r-=d,r>=0&&Ne(n,m,!0)===0);if(!l.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<c.length;m++){const p=c[m],g=c[(m+1)%c.length],y=qn(p,g);if(s(p,g))continue;for(const x of f)!x.residential&&Tn(x,p,g,1.5)&&(x.residential=!0);if(y<6||t.length>=160||i<.5)continue;const v=(g[0]-p[0])/y,b=(g[1]-p[1])/y,w=x=>(x[0]-p[0])*v+(x[1]-p[1])*b,M=x=>Math.abs((x[0]-p[0])*b-(x[1]-p[1])*v)<1.5;if(t.some(x=>M(x.a)&&M(x.b)&&Math.min(w(x.a),w(x.b))<y&&Math.max(w(x.a),w(x.b))>0))continue;const z=Math.ceil(y/32),k=Math.min(3,y*.2)/y;for(let x=0;x<z&&(a(Fo(p,g,x/z+k),Fo(p,g,(x+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));x++);}}return t}const Dr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),ga=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),va=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Fr(e,t,s,o,i,a){const l=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],c=Math.hypot(r,n);if(c<.4||Math.abs((r*o+n*i)/c)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(c*c))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=l)return!0}return!1}function Ir(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const l=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=l*l+f*f;if(r<.01)continue;const n=((o-a.a[0])*l+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Er(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let l=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||l<4)break;if(!f||f.bridge||f.tunnel||!Dr.has(f.roadClass)||ga.has(f.highway)||ga.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let c=1;c<f.points.length&&a.length<96&&l>=4;c++){const u=f.points[c-1],d=f.points[c];if(!va(u)||!va(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,y=m/p,v=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-y*b,M=g*b,z=[];for(let k=0;k<v;k++){const x=k/v,S=(k+1)/v,C=(x+S)*.5,A=u[0]+h*C,U=u[1]+m*C;if(Math.max(Math.abs(A),Math.abs(U))>ht-4)continue;const j=Ir(s,f,b,A,U),D=i(A+w*n,U+M*n),P=i(A+w*(n+j+4.5),U+M*(n+j+4.5)),O=i(A+w*(n+j+9),U+M*(n+j+9));if(![D,P,O].every(Number.isFinite))continue;const N=O-D,q=P-D;let W=null,X=0,Y=0;if(N>=2&&q>=.65?(W="retaining",X=n+(j>0?j+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(N*10)/10))):N<=-2&&q<=-.65&&j===0&&(W="guardrail",X=n+.36,Y=.83),!W)continue;const J=A+w*X,re=U+M*X;if(Fr(o,J,re,g,y,2.4))continue;const pe=z[z.length-1];pe&&pe.kind===W&&Math.abs(pe.offsetDist-X)<.35&&Math.abs(pe.t1-x)<1e-6?(pe.t1=S,pe.height=Math.max(pe.height,Y)):z.push({t0:x,t1:S,kind:W,offsetDist:X,height:Y})}for(const k of z){if(a.length>=96||l<4)break;const x=(k.t1-k.t0)*p;if(x<4)continue;const S=Math.min(x,l),C=k.t0+S/p,A=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],U=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];l-=S,a.push({a:A,b:U,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function ms(e,t,s,o,i=[0,0],a,l=null){const f=jr(e),r=Rr(e),n=[],c=l?Er(e,l,f,r):[];if(!f.length&&!r.length&&!c.length)return n;const u=(x,S)=>x&&x[0]*x[0]+x[1]*x[1]>4/3?Math.hypot(...x)*(S/2+.15):0,d=f.reduce((x,S)=>Math.max(x,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=x=>Math.floor(x/14),p=e.full||e;let g=42e3,y=12e5;function v(x,S,C=!1,A=!1,U=!1,j=!1){const D=x.points;if(!D?.length)return;let P=1/0,O=1/0,N=-1/0,q=-1/0;for(const[Y,J]of D)P=Math.min(P,Y),N=Math.max(N,Y),O=Math.min(O,J),q=Math.max(q,J);const W=S+d,X={row:x,r:S,closed:C,gate:A,building:U,road:j,cost:D.length+(x.holes||[]).reduce((Y,J)=>Y+J.length,0)};for(let Y=m(P-W);Y<=m(N+W);Y++)for(let J=m(O-W);J<=m(q+W);J++){if(--g<0)return;const re=Y*100+J;h.has(re)||h.set(re,[]),h.get(re).push(X)}}for(const x of p.roads||[])x.bridge||v(x,Math.min(20,x.width/2||2.5)+.33,!1,!1,!1,!0);for(const x of p.buildings||[])v(x,.32,!0,!1,!0);for(const x of e.extra||[])v(x,.32,!0,!1,!0);for(const x of p.land||[])["water","beach"].includes(x.kind)&&v(x,.3,!0);for(const x of e.gates||[])v({points:[x]},2.5,!1,!0);const b=new Set;for(const x of e.roads||[])!x.bridge&&Ne(x,i,!1)<(x.width/2)**2&&b.add(x);const w=(x,S,C,A,U,j=!1,D="walk",P=S)=>{const[O,N]=t(x);if(Math.max(Math.abs(x[0]),Math.abs(x[1]))+S>ht||$o(e,x)||!b.has(C)&&Math.abs(O)<s/2+S+1&&Math.abs(N)<o/2+S+1)return!1;const q=D==="guardrail"||D==="retaining";for(const{row:W,r:X,closed:Y,gate:J,building:re,road:pe,cost:le}of h.get(m(x[0])*100+m(x[1]))||[]){if(W===C||J&&D==="walk"||j&&re)continue;if((y-=le)<0)return!1;const we=J?(W.points[0][0]-x[0])**2+(W.points[0][1]-x[1])**2:Ne(W,x,Y),ge=q&&pe?Math.max(.5,X-.33+P+.08):X+S;if(we<ge*ge&&!(U.length&&ur(W,A,U)))return!1}return!0},M=(x,S,C,A,U,j,D,P)=>{if(w(x,S,j,D,P))return C;if(!w(x,S,j,D,P,!0))return 0;const O=x[0]-A*(C*.5+.15),N=x[1]-U*(C*.5+.15),q=(h.get(m(x[0])*100+m(x[1]))||[]).filter(X=>X.building);for(const X of q)if((y-=X.cost)<0||Ne(X.row,[O,N],!0)<.22*.22)return 0;const W=[C,1.5,1.15,.85].filter((X,Y,J)=>X<=C&&(Y===0||J[Y-1]-X>.05));e:for(const X of W){const Y=(X+.15)*.5,J=O+A*Y,re=N+U*Y;for(const pe of q){if((y-=pe.cost)<0)return 0;if(Ne(pe.row,[J,re],!0)<(Y+.12)**2)continue e}return X}return 0};let z=9e3;function k(x){const{a:S,b:C,owner:A,kind:U="walk",residential:j,side:D,normalA:P,normalB:O}=x,N=x.width??(U==="hedge"?.76:j?.5:.24),q=C[0]-S[0],W=C[1]-S[1],X=Math.hypot(q,W);if(!(X>.05))return;const Y=Math.ceil(X/1.25),J=ie=>[S[0]+q*ie/Y,S[1]+W*ie/Y],re=U==="walk"?-W/X*(D||1):0,pe=U==="walk"?q/X*(D||1):0,le=U==="walk"&&A?fr(x,a?.get(A),t,X):[],we=Math.hypot(N/2,X/(2*Y)),ge=u(P,N),ce=u(O,N),ze=ge&&!w(S,ge,A,0,le,!1,U,N/2),L=ce&&!w(C,ce,A,X,le,!1,U,N/2);let I=-1,ee=N;for(let ie=0;ie<=Y;ie++){if(--z<0||y<0||g<0||n.length>=420)return;const _=ie<Y&&!(ie===0&&ze)&&!(ie===Y-1&&L)?U==="walk"?M(J(ie+.5),we,N,re,pe,A,(ie+.5)*X/Y,le):w(J(ie+.5),we,A,(ie+.5)*X/Y,le,!1,U,N/2)?N:0:0;if(_>0)I<0?(I=ie,ee=_):_<ee&&(ee=_);else if(I>=0){if((ie-I)*X/Y>=Math.min(X,U==="retaining"?4.8:U==="guardrail"?3.2:U==="walk"?1.6:.8)){const oe={a:J(I),b:J(ie),kind:U,width:N,...x.height!=null?{height:x.height}:{},...x.agri?{agri:!0}:{},...x.stone?{stone:!0}:{},residential:j,side:D,dropA:I>0,dropB:ie<Y,...U==="walk"&&ee<N-1e-6?{backLimit:ee-N*.5}:{},normalA:I===0?P:null,normalB:ie===Y?O:null},E=I*X/Y;if(le.length&&(oe.bands=le.filter(Q=>Q.hi+1.2>E&&Q.lo-1.2<ie*X/Y).map(Q=>({lo:Q.lo-E,hi:Q.hi-E}))),U==="walk"&&(oe.normalA||oe.normalB)){const Q=K=>K?(q*K[0]+W*K[1])/X:0,V=D*(Q(oe.normalB)-Q(oe.normalA)),T=(ie-I)*X/Y,F=oe.backLimit??N/2;T+Math.min((-N/2-.15)*V,F*V)>.001?n.push(oe):V<0&&oe.dropA!==oe.dropB&&!oe.bands?.length&&(oe.backLimit=Math.min(F,(T-.02)/-V),n.push(oe))}else n.push(oe)}I=-1,ee=N}}}for(const x of f)k(x);for(const{a:x,b:S,width:C}of n)v({points:[x,S]},C/2);for(const x of r)k(x);for(const x of c)k(x);return n}const po=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function xa(e,t){const s=[],o=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,c]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-c);h<.01||(s.push({line:a,x:n,z:c,u,v:d,start:f,length:h,r:l,dx:(u-n)/h,dz:(d-c)/h,left:Math.min(n,u)-l,right:Math.max(n,u)+l,low:Math.min(c,d)-l,high:Math.max(c,d)+l}),f+=h)}}function i(a,l,f,r,n){const c=a.r>=po(a.line);if(!c&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(l,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const y=t.get(a.line)||[];y.push([m,p]),t.set(a.line,y)}if(!c)return;const g=o.get(a.line)||[];if(d>18){let y=Math.max(-l,-d),v=Math.min(a.length-l,d);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+l*a.dx-f.x)*f.dx+(a.z+l*a.dz-f.z)*f.dz,M=a.r*r+.55,z=(-M-w)/b,k=(f.length+M-w)/b,x=(-.55-w)*b,S=(f.length+.55-w)*b,C=(f.r+.55)*r;y=Math.max(y,Math.min(z,k),Math.min(x,S)-C),v=Math.min(v,Math.max(z,k),Math.max(x,S)+C)}v>y&&(m=Math.min(m,a.start+l+y),p=Math.max(p,a.start+l+v))}g.push([m,p]),o.set(a.line,g)}s.sort((a,l)=>a.left-l.left);for(let a=0;a<s.length;a++){const l=s[a];for(let f=a+1;f<s.length&&s[f].left<=l.right;f++){const r=s[f];if(l.line===r.line||l.high<r.low||l.low>r.high||l.r<po(l.line)&&r.r<po(r.line)&&!t||l.line.bridge===!0!=(r.line.bridge===!0))continue;const n=l.dx*r.dz-l.dz*r.dx,c=Math.abs(n);if(c<.14)continue;const u=r.x-l.x,d=r.z-l.z,h=(u*r.dz-d*r.dx)/n,m=(u*l.dz-d*l.dx)/n,p=r.r+(l.line.roadClass&&r.line.roadClass?1.2:0),g=l.r+(l.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>l.length+p||m<-g||m>r.length+g)continue;const y=Math.abs(l.dx*r.dx+l.dz*r.dz);i(l,h,r,c,y),i(r,m,l,c,y)}}for(const a of o.values())a.sort((l,f)=>l[0]-f[0]);return o}const Io=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Lr=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function _r(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const l=(a?.width||0)/2;if(!(!a||a.bridge===!0||Io.has(a.roadClass)||!(l>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[c,u]=a.points[f],d=Math.hypot(c-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(c-r)/d,dy:(u-n)/d,len:d,r:l})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const l=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Io.has(a.roadClass)||!(f>=1.25)||!Array.isArray(l)||l.length<2)return a;let r=null;for(const c of[0,l.length-1]){const u=l[c],d=l[c===0?1:c-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,y=m/p;let v=!1,b=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,x=M.y+M.dy*z,S=Math.hypot(k-u[0],x-u[1]);if(S<=.05){v=!0;break}if(S>M.r+1.8)continue;const C=g*M.dy-y*M.dx;if(Math.abs(C)<.24)continue;const U=M.x-u[0],j=M.y-u[1],D=(U*M.dy-j*M.dx)/C,P=(U*y-j*g)/C,O=M.r+Math.max(2.4,f*.8);if(D<=0||D>O||P<-.8||P>M.len+.8)continue;const N=Math.max(0,Math.min(M.len,P)),q=D+Math.abs(P-N);q<w&&(w=q,b=[M.x+M.dx*N,M.y+M.dy*N])}!v&&b&&(r??=l.map(M=>[M[0],M[1]]),r[c]=b)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function Vr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Io.has(f.roadClass)||Lr.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let c=1;c<n.length;c++){const[u,d]=n[c-1],[h,m]=n[c],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const c=s[n];if(r.line===c.line)continue;const u=r.dx*c.dz-r.dz*c.dx;if(Math.abs(u)<.32)continue;const h=c.x-r.x,m=c.z-r.z,p=(h*c.dz-m*c.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-c.r*.6||p>r.len+c.r*.6||g<-r.r*.6||g>c.len+r.r*.6)continue;const y=r.x+r.dx*Math.max(0,Math.min(r.len,p)),v=r.z+r.dz*Math.max(0,Math.min(r.len,p)),b=y*y+v*v;if(a&&b>a.distance)continue;const w=Math.round(y*2)+":"+Math.round(v*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:g}),c.len-g>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-g}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,x)=>k.ang-x.ang);for(let k=0;k<z.length;k++){const x=z[k],S=z[(k+1)%z.length];if(x.line===S.line)continue;let C=S.ang-x.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const A=Math.round(x.ang*20)+":"+Math.round(S.ang*20);if(M?.corners.has(A))continue;const U=Math.sin(C),j=Math.cos(C),D=(S.r+x.r*j)/U,P=(x.r+S.r*j)/U,O=Math.min(4.6,Math.max(1.8,Math.min(x.r,S.r)*.9)),N=O/Math.tan(C/2);if(D+N>x.avail+1.2||P+N>S.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const _ of o.values())(!a||_.distance>a.distance)&&(a=_);const q=[-x.dz,x.dx],W=y+x.dx*D+q[0]*x.r,X=v+x.dz*D+q[1]*x.r,Y=W+x.dx*N,J=X+x.dz*N,re=W+S.dx*N,pe=X+S.dz*N,le=Y+q[0]*O,we=J+q[1]*O,ge=Math.atan2(J-we,Y-le);let ce=Math.atan2(pe-we,re-le)-ge;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const ze=4,L=[];for(let _=0;_<=ze;_++){const oe=ge+ce*_/ze;L.push([le+Math.cos(oe)*O,we+Math.sin(oe)*O])}const I=W+(y-W)*.12,ee=X+(v-X)*.12,ie=x.r<=S.r?x.line:S.line,ve=[];for(let _=0;_<ze;_++)ve.push([[I,.1192,ee],[L[_][0],.1192,L[_][1]],[L[_+1][0],.1192,L[_+1][1]]]);M.corners.set(A,{line:ie,tris:ve})}}}}const l=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(l.length+f.corners.size<=i&&l.push(...f.corners.values()),l.length===i)break;return l}function gs(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,l]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(l-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function vs(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],l=e[o-1],f=e[o+1],r=i-l[0],n=a-l[1],c=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(c,u);if(Math.min(d,h)<.01)continue;const m=1+(r*c+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*c)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+c/h)/m])}return s}const Tr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Nr(e,t,s){const o=e.points;if(e.bridge||!Tr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const l=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[c,u]=n,d=c-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-c,p=o[r+1][1]-u,g=Math.hypot(d,h),y=Math.hypot(m,p);f+=g;const v=Math.atan2(d*p-h*m,d*m+h*p),b=Math.abs(v);if(b<.045||b>1.96||Math.min(g,y)<.85){l.push(n);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(g,y)/w,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=M*w,k=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||k>s.left||t?.some(([j,D])=>j<f+z&&D>f-z)){l.push(n);continue}const x=d/g,S=h/g,C=Math.sign(v),A=c-x*z,U=u-S*z;l.push([A,U]);for(let j=1;j<k;j++){const D=b*j/k,P=M*Math.sin(D),O=C*M*(1-Math.cos(D));l.push([A+x*P-S*O,U+S*P+x*O])}l.push([c+z*m/y,u+z*p/y]),s.left-=k}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function Eo(e){const t=lr(e),s=new Map,o=_r(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,l=xa(i.roads,a),f={left:640},r=i.roads.map((c,u)=>{const d=Nr(c,a.get(c),f);return d!==c&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:l};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(c=>s.get(c)||c)}),{visual:n,junctions:xa(r)}}const It=1024,mo=It/2;let ba;function Wr(){const e=new Uint8Array(It*It*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let l=function(n,c,u,d,h,m){const p=Math.cos(h),g=Math.sin(h),y=Math.ceil(Math.abs(p*u)+Math.abs(g*d)),v=Math.ceil(Math.abs(g*u)+Math.abs(p*d)),b=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(c)-v);M<=Math.min(mo-5,c+v);M++){const z=M-c;for(let k=Math.max(4,Math.floor(n)-y);k<=Math.min(mo-5,n+y);k++){const x=k-n,S=p*x+g*z,C=p*z-g*x;if(S*S*b+C*C*w>1)continue;const A=(a+M*It+k)*4;m&&M>(i?54:88)?(e[A]=Math.min(225,Math.max(e[A],m*(C>0?1.04:.84))),e[A+2]=255):m||(e[A+1]=255),e[A+3]=255}}},f=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;if(l(n+p*.5,c+g*.5,d*.56,h,u,0),n+=p,c+=g,m>0){const y=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let v=-1;v<=1;v++){const b=u+y+v*(.48+s()*.6),w=v===0?.75+s()*.12:.55+s()*.24;f(n-v*v*p*.19,c-v*v*g*.19,b,d*w,h*.7,m-1)}}if(m<=2){const y=76+s()*66+.035*c;for(let v=0;v<(m?9:19);v++){const b=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;l(n+Math.cos(b)*w,c+Math.sin(b)*w,M,M*(.34+.28*s()),b+s()*.8,y*(.58+s()*.58))}}},r=function(n,c,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;l(n+p*.5,c+g*.5,d*.55,h,u,0);const y=n+p,v=c+g;if(m>0){const b=m>=3?3:2;for(let w=0;w<b;w++){const M=(w+.35)/b,z=n+p*M,k=c+g*M;for(const x of[-1,1]){const S=u+x*(.72+.28*s())+(s()-.5)*.18;r(z,k,S,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}r(y,v,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const b=68+s()*58+.032*v,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),x=5.5+s()*6.5;l(y+Math.cos(z)*k,v+Math.sin(z)*k,x,x*(.14+.09*s()),z,b*(.54+s()*.54))}}};const i=o>=2,a=mo*((o&1)+(o>>1)*It);if(i){r(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])r(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function xs(){ba??=Wr();const e=new an(ba,It,It);return e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=zt,e.needsUpdate=!0,e}const Or=new Be(7231815),Gr=new Be(7886916),Hr=[4877107,5798203,4152878,5337399].map(e=>new Be(e)),qr=[3694395,4549955,3167542].map(e=>new Be(e)),go=2*Math.PI,Lo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function _o(e,t,s,o,i,a,l,f=0,r=null){const{pos:n,rgb:c,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(l?.46:.24)&&r!==!1,y=g?qr:Hr,v=y[Math.floor(p()*y.length)],b=g?Gr:Or,w=o*(g?3.35+.75*p():2.78+.82*p()),M=a+go*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:g});function z(C,A,U,j,D,P,O,N,q,W,X){return n.push(t+C,f+A,s+U),u.push(j,D,P),c.push(O.r*N,O.g*N,O.b*N),d.push(q,W,X),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const x=n.length/3,S=g?w*.82:w*.68;for(let C=0;C<6;C++){const A=M+C*go/6,U=Math.cos(A),j=Math.sin(A);z(.072*o*U,0,.072*o*j,U,0,j,b,.52,C,0,-1),z((g?.018:.022)*o*U,S,(g?.018:.022)*o*j,U,0,j,b,.82,C,S,-1);const D=x+C*2,P=x+(C+1)%6*2;h.push(D,D+1,P,D+1,P+1,P)}for(let C=0;C<10;C++){const A=M+2.39996*C,U=Math.cos(A),j=Math.sin(A),D=C/9,P=g?w*(.18+.54*D):w*(.245+.21*D),O=g?.76*(1-.74*D)+.05:.72*(1-D)+.13*p(),N=o*Math.sqrt(Math.max(.04,1-O*O))*(g?.62*(1-.42*D):.92),q=g?Math.min(w*1.02,P+w*(.28-.08*D)+.06*w*(p()-.5)):w*(.7+.31*D+.19*(p()-.5)),W=o*O;if(C<5){const J=n.length/3;for(let re=0;re<3;re++){const pe=A+go*re/3,le=Math.cos(pe),we=Math.sin(pe);z(o*.042*le,P,o*.042*we,le,0,we,b,.66,re,P,-1)}z(U*W*.72,P+(q-P)*.72,j*W*.72,U,0,j,b,.72,1,q,-1),h.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const X=(g?2:0)+Math.floor(p()*2),Y=(l?.78:.86)*(.72+.28*p());k(n.length/3);for(const[J,re]of[[-1,0],[1,0],[1,1],[-1,1]]){const pe=g&&re>0?.52:1,le=U*W*re-j*N*J*pe,we=j*W*re+U*N*J*pe,ge=(X%2+.5+.496*J)*.5,ce=(Math.floor(X/2)+.004+.992*re)*.5,ze=Math.min(.92,Y*(.34+.48*re+.12*D));z(le,P+(q-P)*re,we,U*.82-j*J,-.12+.78*re,j*.82+U*J,v,ze,ge,ce,g?1:0)}}}function Vo(e,t,s,o){if(!s.pos.length)return;const i=new pt;for(const[r,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new Ge(n,3));i.setIndex(s.index);const a=new Lt({side:Nt,vertexColors:!0}),l=xs();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:o},r.uniforms.sprays={value:l},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new rt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const Xr={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Yr=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Kr=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),$r=new Set(["motorway","trunk","primary","secondary","tertiary"]),Zr=new Set(["driveway","parking_aisle","alley"]);function bs(e={}){const t=e.roadClass,s=t==="track",o=Kr.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,l]=Xr[Yr.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=$r.has(t),c=e.oneway===!1,u=e.oneway===!0||!c&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Zr.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let y=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?y=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?y=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):y=2));const v=y?u?2:1:0;return{surface:a,base:l,natural:f,track:s,walk:o,lanes:y,flow:v,centerline:y>=2&&v===1,edgeLine:y>=2&&(d>=5||n)}}function Jr(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:l,flow:f}=bs(e),r=new Be(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,c=n<.45?r.clone().multiplyScalar(.69):new Be(8948104);return{paving:r,curb:c,margin:n,info:[t,l,f,a?2:i?1:0]}}function Qr(){const e=[];return{startRoad(t,s){const o=Jr(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:l}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(l,r*4)}t.setAttribute("roadInfo",new $a(o,4)),e.length=0}}}const el=`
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
`,tl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],nl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ol(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=tl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,l,f,r]=s[0];return{id:o,shell:i,accent:a,roof:l,stripe:f,signHeight:r,rise:1,...nl.get(t)}}function Xn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function al(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[a],r=e[i][0]-l,n=e[i][1]-f,c=Math.hypot(r,n),u=Xn(c);if(u<6||u>=16||Math.abs(r*t+n*s)>=c*.4)continue;const d=Math.sign(r*s-n*t),h=d*((l+r*.5)*t+(f+n*.5)*s)+c*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const sl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],il=[8424592,9606806,7572872,8750981,9605258],it=e=>e-Math.floor(e),ya=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],wa=[11779783,14209472,5600922,10661817,6587043],rl=[4023178,5858672,8359062,4287326],ll=[9656905,8281418,10252884],cl=[14275267,13353131,13816524],fl=[4936024,8277308,4152954,7107191],ul=[12696496,11183257,7764865,9335139,11906721],dl=[7830913,8685704,7173241],hl=[13813942,13221545,10841435],pl=[6187891,7886410],ml=[9195843,8214346,12170151],gl=[4935767,7030846],vl=[13025975,11647681,10331821],xl=[4023174,4287317,8014911];function bl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(it(t*17.31)*f.length))],l=f=>f[Math.min(f.length-1,Math.floor(it(t*11.73)*f.length))];if(e===Pe.factory||e===Pe.warehouse){const f=e===Pe.warehouse?Math.floor(it(t*13.7)*4):Math.floor(it(t*17.31)*wa.length);return{shell:wa[f],roof:l(rl)}}if(e===Pe.house){const f=it(t*3.7)<.52;return{shell:a(f?ll:cl),roof:l(fl)}}return e===Pe.shop?{shell:a(ul),roof:l(dl)}:e===Pe.school?{shell:a(hl),roof:l(pl)}:e===Pe.religious?{shell:a(ml),roof:l(gl)}:e===Pe.greenhouse?{shell:13293272,roof:12372686}:e===Pe.barn?{shell:a(vl),roof:l(xl)}:e===Pe.civic?{shell:a([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:s,roof:o}}const To=1e-9,ys=e=>e>=17-To;function yl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!ys(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;l=Math.min(l,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const c=f-l,u=n-r;return u>=8-To&&o>=c*.85-To&&Math.abs(Bt(e))>=1.8*c*u?o:0}function wl(e,t,s){let o=1/0,i=1/0,a=0,l=1,f=0;for(let g=0,y=e.length-1;g<e.length;y=g++){const[v,b]=e[g],w=v-e[y][0],M=b-e[y][1];o=Math.min(o,v),i=Math.min(i,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,x=w*k/z,S=M*k/z;(z>a||x>l||x===l&&S>f)&&(a=z,l=x||0,f=S||0)}const r=it(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=it(r*23.37),c=yl(e,s,t,a,l,f),u=s?.residential?5:c?4:s?.floors?1:t<10&&ys(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(it(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:il[Math.floor(it(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*it(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const y=ol(s.sign);if(y)return{kind:u,seed:it(g*.61803398875),pitch:3.8,levels:p,ux:l,uy:f,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[v,b,w]=ya[g%ya.length];return{kind:u,seed:it(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:v,accent:b,ux:l,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:l,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:sl[u-1][d],ux:l,uy:f,hall:c}}const Ml=`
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
`;function Sl(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new Xo({vertexColors:!0,side:Nt,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
          #include <opaque_fragment>`))},r},a=i(!0),l=i(!1);return{road:a,wall:l,...Qr(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function ws(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const l=new $n(i),f=new qo({map:l,transparent:!0,depthWrite:!1,color:924456}),r=new rt(new nn(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",c;function u(d,h,m,p){c=[d,h,m,p];const[g,y,v]=m?.dir||[.42,.76,-.35],b=-g/Math.max(y,.26),w=-v/Math.max(y,.26),M=[b.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:x}of e){if(x?.mesh?.visible===!1)continue;const S=b*k,C=w*k;for(let A=0,U=z.length-1;A<z.length;U=A++){const[j,D]=z[U],[P,O]=z[A];(P-j)*C-(O-D)*S<=0||(a.moveTo(j,D),a.lineTo(P,O),a.lineTo(P+S,O+C),a.lineTo(j+S,D+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:x,h:S,evergreen:C}of t){const A=b*S*.66,U=w*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let j=0;j<5;j++){const D=j*2.4+z,P=j?.43*x:0;a.beginPath(),a.arc(z+A*(.83+.09*j)+P*Math.cos(D),k+U*(.83+.09*j)+P*Math.sin(D),x*(j?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[x,S]of z)a.lineTo(x,S);a.closePath();for(const[x,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=S,a.stroke()}l.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){c&&(n="",u(...c))},dispose(){r.geometry.dispose(),f.dispose(),l.dispose()}}}const ut=256;let Ma;function zl(){const e=new Uint8Array(ut*ut*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*ut,a=s()*ut,l=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-l);n<=a+l;n++)for(let c=Math.floor(i-l);c<=i+l;c++){const u=(c-i)/l,d=(n-a)/l,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+ut)%ut*ut+(c+ut)%ut),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Ms(){Ma??=zl();const e=new an(Ma,ut,ut);return e.wrapS=e.wrapT=Mn,e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=zt,e.needsUpdate=!0,e}const ka={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ks(e,t){const s=new Qe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(ka[a]||ka.summer),l==="snow"?s.lerp(new Qe(1.16,1.18,1.22),.42):l==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Ms(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Ss=1520,dt=1024,gn=dt/Ss,vo=new WeakMap;function Cl(e){const t=new Uint8Array(dt*dt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*gn*.5));for(let l=1;l<o.length;l++){let[f,r]=o[l-1],[n,c]=o[l];const u=Math.abs(n-f)<Math.abs(c-r);u&&([f,r]=[r,f],[n,c]=[c,n]),f>n&&([f,r,n,c]=[n,c,f,r]);const d=(n-f)*gn,h=(c-r)*gn;if(!(d>0))continue;const m=d*d+h*h;f=f*gn+(dt-1)/2,r=r*gn+(dt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(dt-1,f+d+a+1);for(let y=p;y<=g;y++){const v=r+h*Math.min(1,Math.max(0,(y-f)/d)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(v-b)),M=Math.min(dt-1,v+b);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((y-f)*d+(z-r)*h)/m)),x=Math.sqrt((y-f-d*k)**2+(z-r-h*k)**2),S=u?y*dt+z:z*dt+y;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Al(e){if(!e?.length)return null;vo.has(e)||vo.set(e,Cl(e));const t=vo.get(e);if(!t)return null;const s=new an(t,dt,dt,Za);return s.generateMipmaps=!0,s.minFilter=Tt,s.magFilter=zt,s.needsUpdate=!0,s}function jl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),l=s*Math.PI/180,f=Math.cos(l),r=Math.sin(l),n=t?.coverGrid;if(n)for(let c=0;c<i.count;c++){const u=i.getX(c),d=i.getY(c),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*c]=Math.round(_t(n,h,m)*255),a[3*c+1]=Math.round(_t(n,h,m,"field")*255),a[3*c+2]=Math.round(_t(n,h,m,"grass")*255)}e.setAttribute("siteCover",new sn(a,3,!0))}function Ul(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const l=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),c=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const y=d*(p===0?1:p===1?3:8),v=a+y*o,b=a+y;l+y>=0&&l+y<i&&(h=Math.max(h,(t.getZ(v)-r)/Math.abs(t.getX(v)-n))),f+y>=0&&f+y<o&&(m=Math.max(m,(t.getZ(b)-r)/Math.abs(t.getY(b)-c)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new sn(s,1,!0))}const Sa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},za={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Pl=`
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
`;function Rl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:l,weather:f="clear",season:r="summer",night:n,sun:c,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Ul(a);const g=Al(i?.distantRoads),y=Ms(),v=d*Math.PI/180,b=new Float32Array([Math.cos(v),Math.sin(v),...h]),w=S=>{const C=new Be(S);return f==="snow"&&C.lerp(new Be(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Be(3687519)),{value:C}},[M,z,k,x]=(Sa[r]||Sa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:l||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:y},siteNoise:{value:o},sitePad:{value:new Pt(t/2,s/2)},siteSunDir:u||{value:new Qe(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:x,siteHaze:{value:new Be(as(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:za[f]??za.clear}}),S.vertexShader=Pl+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Bl+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),y.dispose(),p.dispose()}}const on=480,Ca=32;function zs(e,t){const s=[0];for(let o=t;o<e&&o<=on;o+=t)s.push(o);for(let o=on+Ca;o<e&&o<=2080;o+=Ca)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Aa(e,t,s,o){if(!e?.length)return null;const i=zs(2112,o),a=i.length,l=new Uint8Array(a*a),f=r=>{let n=0,c=a-1;for(;c-n>1;){const u=n+c>>1;i[u]<=r?n=u:c=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const c of[r.points,...r.holes||[]]){if(!c?.length)continue;let[u,d]=Vt(c.at(-1),s,t);for(const h of c){const[m,p]=Vt(h,s,t),g=Math.min(d,p),y=Math.max(d,p),v=b=>d===p?u:u+(m-u)*(b-d)/(p-d);for(let b=f(g),w=f(y);b<=w;b++){const M=i[b];g<=M&&M<y&&n[b].push(v(M));const z=d===p?u:v(Math.max(g,M)),k=d===p?m:v(Math.min(y,i[b+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||g>i.at(-1)||y<i[0])continue;const x=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=x;C<=S;C++)l[b*a+C]=l[(b+1)*a+C]=1}u=m,d=p}}n.forEach((c,u)=>{c.sort((d,h)=>d-h);for(let d=1;d<c.length;d+=2){const h=f(c[d-1]),m=f(c[d]);for(let p=h;p<=m;p++)i[p]>=c[d-1]&&i[p]<=c[d]&&(l[u*a+p]=1)}})}return(r,n)=>!!l[f(n)*a+f(r)]}function Dl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,l,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-l)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return!1;const c=4*(r+n*s),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function Fl(e,t){const s=new Map,o=l=>Math.floor(l/48);function i(l,f=0,r=!1){if(!l.points?.length)return;let n=1/0,c=1/0,u=-1/0,d=-1/0;for(const[p,g]of l.points)n=Math.min(n,p),u=Math.max(u,p),c=Math.min(c,g),d=Math.max(d,g);const h=f+5,m={item:l,radius:f,road:r};for(let p=o(Math.max(n-h,e[0]-t));p<=o(Math.min(u+h,e[0]+t));p++)for(let g=o(Math.max(c-h,e[1]-t));g<=o(Math.min(d+h,e[1]+t));g++){const y=p*1e4+g;s.has(y)||s.set(y,[]),s.get(y).push(m)}}return{add:i,blocked:(l,f)=>s.get(o(l[0])*1e4+o(l[1]))?.some(({item:r,radius:n,road:c})=>Ne(r,l,!c)<(n+f+.65)**2)}}function No(e,t=_s){const s=new Lt({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function Il(e){const t=No(16777215),s=t.onBeforeCompile,o=xs();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},t}function El({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a=0,d:l=0,atlas:f,renderer:r,season:n,weather:c}={}){const u=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||u>=2||r?.capabilities?.maxTextureSize<1024)return null;const d=u>0||r?.capabilities?.maxTextureSize<2048,h=e.full||e,m=[...h.roads||e.roads||[],...e.distantRoads||[]],p=(e.forestLots||[]).filter(E=>E?.points?.length),g=h.land||e.land||[],y=[...g.filter(E=>E.kind==="wood"&&E.points?.length),...p],v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],b=!!(s?.connected&&typeof t?.elevation=="function"),w=b&&v.length>0||p.length>0,{add:M,blocked:z}=Fl(i,b?1800:601);for(const E of v)M(E);for(const E of[...g,...e.distantBeach||[],...t?.coast||[]])(!E.kind||E.kind==="water"||E.kind==="beach"||E.ocean)&&M(E,3);for(const E of m)M(E,(E.width||5)/2,!0);const k=E=>Vt(E,o,i),x=([E,Q])=>Math.hypot(E-i[0],Q-i[1]),S=(E,Q,V=600)=>{if(x(E)<140+Q||x(E)>V-Q||$o(e,E)||z(E,Q))return;const[T,F]=k(E);if(Math.abs(T)<a/2+Q+15&&Math.abs(F)<l/2+Q+15)return;const K=s?.(T,F)??0;if(Number.isFinite(K))return[T,K,F]},C=new rn,A=[],U=[],j=[],D=[],P=[];C.name="원경 · 수목과 전주 위치 추정",C.position.set(a/2,0,l/2),C.scale.x=-1,C.userData.siteBackdrop=!0;let O=419;const N=()=>(O=O*16807%2147483647)/2147483647,q=Dl(f?.far),W=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],X=[3826754,4550988,3365435,4880208],Y=()=>{const E=Math.floor(A.length/2)%2===1,Q=E?X:W;return{isConifer:E,color:new Be(Q[Math.floor(N()*Q.length)]).multiplyScalar(.82+N()*.2)}},J=d?w?880:245:w?3e3:680,re=f?.far,pe=(E,Q)=>!!(re&&E>=re.west&&E<=re.east&&Q>=re.south&&Q<=re.north),le=(E,Q)=>{if(!s)return 0;const[V,T]=k([E,Q]),F=s(V+12,T),K=s(V-12,T),$=s(V,T+12),ae=s(V,T-12);return[F,K,$,ae].every(Number.isFinite)?Math.hypot(F-K,$-ae)/24:0},we=(E,Q)=>{if(!s)return 0;const[V,T]=k([E,Q]),F=s(V,T);return Number.isFinite(F)?F:0},ge=(E,Q)=>{const V=le(E,Q)>=.12;return!!(_t(e.coverGrid,E,Q)>.5||q?.(E,Q,V)||Math.max(Math.abs(E),Math.abs(Q))<620&&y.some(T=>Ne(T,[E,Q],!0)===0)||w&&!pe(E,Q)&&V&&we(E,Q)>12&&_t(e.coverGrid,E,Q,"field")<.3)},ce=w?24:9;function ze(E,Q=600){if(P.length>=J)return;const V=Q>600&&x(E)>480,T=(V?2.75:2.15)+N()*(V?2.45:2.1),F=S(E,T,Q);if(!F||P.some(de=>(E[0]-de[0])**2+(E[1]-de[1])**2<(Q>600?ce:9)))return;P.push(E);const{isConifer:K,color:$}=Y(),[ae,ue,se]=F,B=T*(K?2.8+N()*1.35:2.3+N()*1.35),G=N()*Math.PI*2;A.push([ae,ue+B*.5,se,T*(K?1.82:2.12),B,1,G,$]),Q<=600&&U.push([ae,ue+B*.17-.3,se,.2,B*.35+.6,.2,G,4932411])}if(b&&(q||e.coverGrid?.length||p.length)){const E=d?84:160;for(let Q=0;Q<E;Q++){const V=Q*2*Math.PI/E,T=Math.cos(V),F=Math.sin(V);let K=-1/0,$;const ae=[];for(let se=180;se<1740;se+=d?60:32){const B=[i[0]+se*T,i[1]+se*F];if(!ge(...B))continue;const G=S(B,6,1800);if(!G)continue;const de=(G[1]+10)/se;de>K&&(K=de,$=B),w&&se<1580&&G[1]>8&&ae.length<11&&le(...B)>=.105&&ae.push(B)}const ue=$?[$,...ae]:ae;for(const se of ue){const B=se===$?d?3:4:d?1:2;for(let G=0;G<B&&P.length<J;G++){const de=(G-(B-1)/2)*8,fe=N()*10-5,H=[se[0]-F*de+T*fe,se[1]+T*de+F*fe];if(!ge(...H))continue;const te=S(H,6,1800);if(!te)continue;const{isConifer:he,color:ne}=Y(),[ke,Ce,be]=te,Se=11.5+N()*10;A.push([ke,Ce+Se*.45,be,(he?7.8:9.4)+N()*2.8,Se,1,0,ne]),P.push(H)}}}}const L=P.length,I=w?3800:2300;if(q||y.length||e.coverGrid?.length)for(let E=0;E<I&&P.length<J;E++){const Q=E*2.39996323,V=145+450*N(),T=i[0]+V*Math.cos(Q),F=i[1]+V*Math.sin(Q);if(!ge(T,F))continue;const K=3+Math.floor((w?9:7)*N());for(let $=0;$<K;$++){const ae=T+N()*34-17,ue=F+N()*24-12;ge(ae,ue)&&ze([ae,ue])}}if(w)for(let E=0;E<5400&&P.length<J;E++){const Q=(E+317)*2.39996323,V=220+1360*Math.sqrt(N()),T=i[0]+V*Math.cos(Q),F=i[1]+V*Math.sin(Q);if(le(T,F)<.1||we(T,F)<=8||!ge(T,F))continue;const K=2+Math.floor(4*N());for(let $=0;$<K&&P.length<J;$++){const ae=T+N()*36-18,ue=F+N()*36-18;le(ae,ue)>=.095&&ge(ae,ue)&&ze([ae,ue],1650)}}for(const E of Po(m)){if(D.length>=(d?28:70))break;const Q=E.width||5;if(E.bridge||E.tunnel||["motorway","trunk","path"].includes(E.roadClass)||Q<3||Q>17||!E.points?.length)continue;let V=18+N()*16;for(let T=1;T<E.points.length;T++){const[F,K]=E.points[T-1],$=E.points[T][0]-F,ae=E.points[T][1]-K,ue=Math.hypot($,ae);if(ue>0&&ue<3e3){for(;V<ue&&!(D.length>=(d?28:70));V+=37+N()*8){const se=Q/2+2.35,B=[F+(V*$-se*ae)/ue,K+(V*ae+se*$)/ue],G=S(B,1.23);if(!G||D.some(ne=>Math.hypot(ne[0]-B[0],ne[1]-B[1])<28))continue;D.push(B);const[de,fe,H]=G,te=10+N()*1.8,he=Math.PI/2-Math.atan2(ae,$)-o*Math.PI/180;j.push([de,fe+te*.5-.35,H,.34,te+.7,.34,he,7960171]),U.push([de,fe+te-.6,H,2.3,.22,.22,he,5262920])}V-=ue}}}function ee(E,Q){E.name=Q,E.userData.siteBackdrop=E.userData.__noGtao=!0,E.onBeforeRender=(V,T,F)=>{E.geometry.setDrawRange(0,F.matrixWorld.elements[13]>=56?0:1/0)},C.add(E)}function ie(E,Q,V,T=No(16777215)){const F=new Qt(Q,T,E.length),K=new Yo,$=new Be;E.forEach(([ae,ue,se,B,G,de,fe,H],te)=>{K.position.set(ae,ue,se),K.scale.set(B,G,de),K.rotation.y=fe,K.updateMatrix(),F.setMatrixAt(te,K.matrix),F.setColorAt(te,$.set(H))}),ee(F,V)}const ve={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};A.length&&ie(A,new nn,"원경 수관",Il(b?ve[c]??ve.clear:0)),j.length&&ie(j,new jo(.5,.5,1,16),"원경 전주 몸통"),U.length&&ie(U,new Ao,"원경 줄기와 전주");const _=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),oe=[];for(const E of v){if(oe.length>(d?3500:9600))break;if(_.has(E)||!(E.height>0&&E.height<=650)||!E.points?.length||E.points.some(K=>x(K)<140||x(K)>600))continue;const Q=Rt(E,k,96);if(!Q)continue;const V=Q.rings.flat(),T=V.map(([K,$])=>s?.(K,$)??0),F=T.reduce((K,$)=>K+$,0)/T.length+Number(E.height);if(!(!Number.isFinite(F)||Math.max(...T)>=F)){for(const K of Q.faces)for(const $ of K)oe.push(V[$][0],F,V[$][1]);for(const K of Q.rings)for(let $=0;$<K.length;$++){const[ae,ue]=K[$],[se,B]=K.at($-1),G=Math.min(s?.(ae,ue)??0,s?.(se,B)??0)-.5;oe.push(ae,G,ue,ae,F,ue,se,F,B,ae,G,ue,se,F,B,se,G,B)}_.add(E)}}if(oe.length){const E=new pt;E.setAttribute("position",new Ge(oe,3)),E.computeVertexNormals(),ee(new rt(E,No(10328718,Nt)),"원경 미표시 건물")}return C.children.length?(C.userData.detailCounts={trees:P.length,poles:D.length,ridgeTrees:L},{group:C,dispose(){C.removeFromParent();for(const E of C.children)E.dispose?.(),E.geometry.dispose(),E.material.dispose();C.clear()}}):null}function Ll(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let l,f;const r={minimum:-1/0,ground:0};return(n,c)=>{if(n===l&&c===f||(l=n,f=c,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(c)))return r;const u=n<0?-1:1,d=c<0?-1:1;let h=o-(n<0?1:0),m=i-(c<0?1:0),p=0;function g(y,v){r.minimum=Math.max(r.minimum,(v-.2)/y+1.7),y===1&&(r.ground=v)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const y=n===0?1/0:e[n>0?h+1:h]/n,v=c===0?1/0:t[c>0?m+1:m]/c,b=Math.min(y,v,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),x=s.getZ(z+a+1),S=n/w-c/M;if(S!==0){const j=(e[h]/w-t[m]/M)/S;j>p&&j<b&&g(j,k+(x-k)*(n*j-e[h])/w)}const C=(n*b-e[h])/w,A=(c*b-t[m])/M,U=s.getZ(z+(C>A?a:1));if(g(b,k*(1-Math.max(C,A))+U*Math.abs(C-A)+x*Math.min(C,A)),b===1)break;y<=v&&(h+=u),v<=y&&(m+=d),p=b}return r}}const Te=16,vn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function _l({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,x=-1/0,S=-1/0;for(const[C,A]of M.points)z=Math.min(z,C),x=Math.max(x,C),S=Math.max(S,A),k=Math.min(k,A);return{a:M,l:z-44,b:k-44,r:x+44,t:S+44}}),n=t*Math.PI/180,c=Math.cos(n),u=Math.sin(n),d=l?on/Te:16,h=2*d+1,m=new Float32Array(h*h),p=l?Aa(e.coast,s,t,Te):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,y=Aa(g,s,t,Te);let v=0;function b(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const x=s[0]-M*c-z*u,S=s[1]+M*u-z*c,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let A=vn((C-Te)/32);if(l&&(A*=vn((2064-k)/220)),y?.(M,z)&&(A*=.12),l||(A*=vn((243-k)/55)*vn((224-Math.max(Math.abs(x),Math.abs(S)))/45)),!A)return 0;for(const{a:O,l:N,b:q,r:W,t:X}of r){if(x<N||x>W||S<q||S>X)continue;const Y=Math.sqrt(Ne(O,[x,S],!0));if(A=Math.min(A,vn((Y-23)/21)),A===0)break}if(!A)return 0;const U=k>2e3?2e3/k:1,j=s[0]+(x-s[0])*U,D=s[1]+(S-s[1])*U,P=e.edgeWeight?.(j,D)??1;return P?((e.surfaceElevation??e.elevation)(j,D)-f)*P*A:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=b(M*Te,z*Te);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,v=Math.max(v,Math.abs(k))}if(!l&&v<.25)return null;function w(M,z){if(l&&Math.max(Math.abs(M),Math.abs(z))>=on){const D=b(M,z);return Number.isFinite(D)?D:0}const k=M/Te+d,x=z/Te+d,S=Math.floor(k),C=Math.floor(x);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const A=k-S,U=x-C,j=S*h+C;return(1-Math.max(A,U))*m[j]+Math.min(A,U)*m[j+h+1]+(A>U?(A-U)*m[j+h]:(U-A)*m[j+1])}return l&&(w.connected=!0),w}function Vl(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=on&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let l=0;l<3;l++){const f=l===0?t:l===1?s:t-s,r=l===0?o:l===1?i:o-i,n=Math.max(f,r);for(let c=(Math.floor(Math.min(f,r)/Te)+1)*Te;c<n;c+=Te){const u=(c-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function Yn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),l=r=>{let n=0;for(let c=0;c<s.length;c++){const u=s[c][1].itemSize;for(let d=0;d<u;d++,n++)o[c].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let v=2;v<r.length;v++)l(r[0]),l(r[v-1]),l(r[v]);return}const c=v=>n===0?v[0]:n===1?v[2]:v[0]-v[2];let u=1/0,d=-1/0;for(const v of r)u=Math.min(u,c(v)),d=Math.max(d,c(v));const h=Math.round((u+d)/(2*Te))*Te;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),y=c(g)-h;for(const v of r){const b=c(v)-h;if(y*b<0){const w=y/(y-b),M=g.map((z,k)=>z+(v[k]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(v),b>=0&&p.push(v),g=v,y=b}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],c)=>e.setAttribute(r,new sn(new n.array.constructor(o[c]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Tl(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const l=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],c=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[l]-t[f],h=t[l+1]-t[f+1],m=t[l+2]-t[f+2],p=c*m-u*h,g=u*d-n*m,y=n*h-c*d;for(let v=a;v<a+3;v++){const b=3*s[v];o[b]+=p,o[b+1]+=g,o[b+2]+=y}}for(let a=0;a<o.length;a+=3){const l=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(l*l+f*f+r*r)||1);o[a]=l*n,o[a+1]=f*n,o[a+2]=r*n}const i=new sn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Qo(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,l=t.connected?on/Te:16,f=y=>{if(t.connected)return zs(o?Math.max(y/2,2112):y/2,Te);const v=[-y/2];for(let b=-l;b<=l;b++)Math.abs(b*Te)<y/2&&v.push(b*Te);return v.push(y/2),v},r=f(i),n=f(a),c=[],u=[],d=[],h=n.length;function m(y,v){const b=s?y:-y,w=-v,M=c.length/3;return c.push(b,w,t(y,v)),u.push(b/i+.5,w/a+.5),M}for(const y of r)for(const v of n)m(y,v);function p(y,v,b){s?d.push(y,b,v):d.push(y,v,b)}for(let y=0;y<r.length-1;y++)for(let v=0;v<h-1;v++){const b=y*h+v,w=b+h,M=b+h+1,z=b+1,k=r[y],x=n[v],S=r[y+1],C=n[v+1];if(S-k===Te&&C-x===Te||Math.max(Math.abs(k),Math.abs(x),Math.abs(S),Math.abs(C))>l*Te){p(b,w,M),p(b,M,z);continue}const A=Te*(Math.floor(k/Te)-Math.floor(x/Te));if(k-C>=A||S-x<=A){p(b,w,M),p(b,M,z);continue}const U=[[b,k,x],[w,S,x],[M,S,C],[z,k,C]],j=[],D=[];for(let P=0;P<4;P++){const[O,N,q]=U[P],[,W,X]=U[(P+1)%4],Y=N-q-A,J=W-X-A;if(Y>=0&&j.push(O),Y<=0&&D.push(O),Y*J<0){const re=m(N+(W-N)*Y/(Y-J),q+(X-q)*Y/(Y-J));j.push(re),D.push(re)}}for(const P of[j,D])for(let O=2;O<P.length;O++)p(P[0],P[O-1],P[O])}const g=new pt;return g.setAttribute("position",new Ge(c,3)),g.setAttribute("uv",new Ge(u,2)),g.setIndex(d),Tl(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Ll(r,n,g.attributes.position)),g}function Nl(e,t,s){if(!t)return;const o=new Map;function i(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const f=l.geometry,r=Qo(f,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&s?.grain&&l.material?.isMeshBasicMaterial&&(jl(r,s),n=Rl(l,{...s,geometry:r})),o.set(l,{original:f,placed:r,reset:n}),l.geometry=r}const a=l=>i(l.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:f,placed:r,reset:n}]of o)n?.(),l.geometry===r&&(l.geometry=f),r.dispose();o.clear()}}function ja(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,l,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const c=4*(r+n*t),u=i[c],d=i[c+1],h=i[c+2];return i[c+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const bn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),xo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(bn),Kt=135;function Wl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:l,atlas:f,renderer:r,season:n,layout:c,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&l>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Es(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const y=p===2||g<2048,v=y?6:12,b=y?28:64,w=B=>Vt(B,o,i),M=s||c?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(bn),{visual:x}=Eo({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=ms(x,w,a,l,i),C=xo(z.buildings,e.buildings,e.extra),A=xo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(bn),j=[...A.filter(B=>B.kind==="wood"),...U],D=A.filter(B=>B.kind==="field"),P=(B,G)=>{if(!s&&!c?.level)return 0;const de=M(B+4,G),fe=M(B-4,G),H=M(B,G+4),te=M(B,G-4);return[de,fe,H,te].every(Number.isFinite)?Math.hypot(de-fe,H-te)/8:0};let O=U.length>0;if(!O&&(s||c?.level))for(let B=0;B<16;B++){const G=B*Math.PI/8;if(P(85*Math.cos(G),85*Math.sin(G))>=.14){O=!0;break}}const N=y?O?108:38:O||j.length?320:180,q=[],W=[],X=[],Y=[],J=[];function re(B,G=0,de=!0,fe=!1){let H=1/0,te=-1/0,he=1/0,ne=-1/0;for(const[be,Se]of B.points)H=Math.min(H,be),te=Math.max(te,be),he=Math.min(he,Se),ne=Math.max(ne,Se);const[ke,Ce]=i;ke<H-Kt-G||ke>te+Kt+G||Ce<he-Kt-G||Ce>ne+Kt+G||q.push({row:B,l:H-G,r:te+G,b:he-G,t:ne+G,pad:G,closed:de,fence:fe})}for(const B of[...C,...(e.distantBuildings||[]).filter(bn)])re(B,.45);for(const B of[...A,...(t?.coast||[]).filter(bn)])(!B.kind||B.ocean||["water","beach"].includes(B.kind))&&re(B,1);for(const B of xo(z.roads,x.roads,e.distantRoads))re(B,(B.width||5)/2+.45,!1);for(const B of S)re({points:[B.a,B.b]},B.width/2+.22,!1,B.kind==="fence");for(const B of e.gates||[])re({points:[B]},2.5,!1);for(const B of e.gaps||[])re({points:[[B.west,B.north],[B.east,B.north],[B.east,B.south],[B.west,B.south]]});c?.group?.traverse?.(B=>{for(const G of B.userData.treeShadows||[])W.push(G)});function pe(B,G,de=!1,fe=!1){const[H,te]=B,[he,ne]=w(B);if(Math.hypot(he,ne)+G>Kt||Math.max(Math.abs(H),Math.abs(te))+G>ht||Math.abs(he)<a/2+15+G&&Math.abs(ne)<l/2+15+G)return;for(const Me of q){if(H+G<Me.l||H-G>Me.r||te+G<Me.b||te-G>Me.t||de&&Me.fence)continue;if((Me.row.points.length===1?(H-Me.row.points[0][0])**2+(te-Me.row.points[0][1])**2:Ne(Me.row,B,Me.closed))<=(Me.pad+G)**2)return}const ke=fe?.68:1;if(W.some(Me=>(Me.x-he)**2+(Me.z-ne)**2<((Me.r+G)*ke+(fe?0:.28))**2))return;const Ce=M(he,ne);if(!Number.isFinite(Ce))return;const be=fe?1.35:.65,Se=fe?.35:.1;for(const[Me,Ue]of[[G,0],[0,G],[-G,0],[0,-G]]){const Ve=M(he+Me,ne+Ue);if(!Number.isFinite(Ve)||Math.abs(Ve-Ce)>G*be+Se)return}return{x:he,y:Ce,z:ne,r:G}}let le=0;const we=S.filter(B=>B.kind==="fence").sort((B,G)=>{const de=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2,fe=((G.a[0]+G.b[0])*.5-i[0])**2+((G.a[1]+G.b[1])*.5-i[1])**2;return de-fe}),ge=y?2.4:2;for(const B of we){if(le>=b)break;const[G,de]=B.a,fe=B.b[0]-G,H=B.b[1]-de,te=Math.hypot(fe,H),he=Math.max(1,Math.ceil(te/ge)),ne=B.height??1.4,ke=B.agri?.075:.095,Ce=B.agri?4020292:5988711,be=B.agri?6060131:9212568;for(let Se=0;Se<=he&&le<b;Se++){const Me=pe([G+fe*Se/he,de+H*Se/he],.12,!0);if(!Me)continue;const{x:Ue,y:Ve,z:Ae}=Me;W.push(Me),le++,Y.push([Ue,Ve+ne*.5-.11,Ae,ke,ne+.22,ke,0,Ce],[Ue,Ve+ne+.02,Ae,ke*1.34,.06,ke*1.34,0,be])}}const ce=(B,G)=>B[0]-G[0]||B[1]-G[1],ze=Po(k);let L=ze;ze.length===k.length?x.roads!==k&&(L=Po(x.roads)):ze.some(B=>B.points.length>2)&&(L=Eo({roads:ze}).visual.roads);for(const B of L){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!["minor","service","tertiary","secondary"].includes(B.roadClass)||!(B.width>=2&&B.width<=14)||X.length>=v)continue;let G=14,de=0;const fe=B.points.reduce((H,te,he,ne)=>he?H+Math.hypot(te[0]-ne[he-1][0],te[1]-ne[he-1][1]):0,0);for(let H=1;H<B.points.length&&X.length<v;H++){const[te,he]=B.points[H-1],ne=B.points[H][0]-te,ke=B.points[H][1]-he,Ce=Math.hypot(ne,ke);if(Ce>0&&Ce<2e3){for(;G<Ce&&X.length<v;G+=34)if(!(de+G<4||fe-de-G<4)&&!(G<4&&H>1&&!Uo(B.points[H-2],B.points[H-1],B.points[H]))&&!(Ce-G<4&&H+1<B.points.length&&!Uo(B.points[H-1],B.points[H],B.points[H+1])))for(const be of[1,-1]){const Se=be*(B.width/2+(B.width<=6?2.1:4.6)),Me=pe([te+(G*ne-Se*ke)/Ce,he+(G*ke+Se*ne)/Ce],1.24);if(!Me||X.some($e=>Math.hypot($e.x-Me.x,$e.z-Me.z)<23))continue;const{x:Ue,y:Ve,z:Ae}=Me,Ee=8.65+.36*Math.sin(Ue+Ae),He=-Math.atan2(ke,ne)-o*Math.PI/180+Math.PI/2;W.push(Me),X.push(Me),Y.push([Ue,Ve+Ee/2-.3,Ae,.21,Ee+.6,.21,0,10328462,!0],[Ue,Ve+Ee-.43,Ae,2.15,.13,.13,He,7169886]);for(const $e of[-.91,-.49,.49,.91])Y.push([Ue+Math.cos(He)*$e,Ve+Ee-.25,Ae-Math.sin(He)*$e,.11,.24,.11,0,7831413]);break}de+=Ce,G-=Ce}}}const I=ja(f?.near),ee=ja(f?.far),ie=(B,G,de=!1)=>I?.(B,G,de)??ee?.(B,G,de),ve=(B,G)=>B.some(de=>Ne(de,G,!0)===0);let _=13791;const oe=()=>(_=_*16807%2147483647)/2147483647;function E(B,G,de=!1){if(!(_t(e.coverGrid,...B,"field")>.4||D.some(fe=>Ne(fe,B,!0)<=G*G)))return pe(B,G,!1,de)}function Q(B,G=!1){W.push(B);const{x:de,y:fe,z:H,r:te}=B,he=G?.58+te*(.64+.46*oe()):.48+te*(.55+.5*oe()),ne=G?te*(.76+.22*oe()):te*(.72+.28*oe());J.push([de,fe-.15,H,te,he,ne,oe()*6.283,new Be(.72+.24*oe(),.75+.22*oe(),.7+.22*oe()),G?1:0])}const V=[];for(const B of L){if(B.bridge||B.tunnel||B.ramp||B.motorroad||!(B.width>=2&&B.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(B.roadClass))continue;const G=[];let de=6;for(let fe=1;fe<B.points.length;fe++){const[H,te]=B.points[fe-1],he=B.points[fe][0]-H,ne=B.points[fe][1]-te,ke=Math.hypot(he,ne);if(ke>0&&ke<2e3){for(;de<ke;de+=11){const Ce=de;for(const be of[-1,1]){const Se=be*(B.width/2+3.1),Me=[H+(Ce*he-Se*ne)/ke,te+(Ce*ne+Se*he)/ke],Ue=Math.hypot(Me[0]-i[0],Me[1]-i[1]);Ue<Kt&&G.push({p:Me,dist:Ue})}}de-=ke}}G.sort((fe,H)=>fe.dist-H.dist||ce(fe.p,H.p)),G.forEach((fe,H)=>V.push({...fe,rank:H}))}for(const{p:B}of V.sort((G,de)=>G.rank-de.rank||G.dist-de.dist||ce(G.p,de.p))){if(J.length>=(y?16:32))break;if(ve(D,B))continue;const G=E(B,1.32+oe()*1.15);!G||J.some(([de,,fe])=>Math.hypot(G.x-de,G.z-fe)<8)||Q(G,J.length%4===1)}const T=J.length,F=y?O?920:380:O||j.length?2600:1100;if(I||ee||j.length||e.coverGrid?.length||O)for(let B=0;B<F&&J.length<N;B++){const G=B*2.399963,de=16+116*Math.sqrt(oe()),fe=i[0]+de*Math.cos(G),H=i[1]+de*Math.sin(G),te=[fe,H],[he,ne]=w(te),ke=P(he,ne)>=.15,Ce=_t(e.coverGrid,fe,H)>=.52||ve(j,te);if(!Ce){if(ke&&!I&&!ee){if(C.some(Se=>Ne(Se,te,!0)<225))continue}else if(!ie(fe,H,ke)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Se,Me])=>ie(fe+Se,H+Me,ke)).length<(ke?2:3))continue}const be=E(te,1.25+2.35*oe(),Ce||ke);be&&Q(be,oe()<(ke||ve(U,te)?.54:.44))}if(!J.length&&!Y.length)return null;const K=new rn,$=new Yo,ae=new Be;K.name="근경 식생·도로변 시설",K.userData.siteBackdrop=!0,K.userData.counts={trees:J.length,roadside:T,poles:X.length,posts:le},K.position.set(a/2,0,l/2),K.scale.x=-1;function ue(B,G,de,fe){const H=new Qt(G,de,fe.length);H.name=B,H.receiveShadow=!0,H.userData.siteBackdrop=H.userData.__noGtao=!0,fe.forEach(([te,he,ne,ke,Ce,be,Se,Me],Ue)=>{$.position.set(te,he,ne),$.scale.set(ke,Ce,be),$.rotation.y=Se,$.updateMatrix(),H.setMatrixAt(Ue,$.matrix),H.setColorAt(Ue,ae.set(Me))}),G.morphAttributes.position&&(fe.forEach((te,he)=>H.setMorphAt(he,{morphTargetInfluences:[te[8]?1:0]})),H.morphTexture.needsUpdate=!0),K.add(H)}Y.length&&ue("도로변 전주·울타리 기둥",cr(Y),new Lt,Y);let se;if(J.length){const B=ks(K,null);K.userData.applySeason({season:n});const G=[],de=[J.filter(fe=>!fe[8]),J.filter(fe=>fe[8]===1)];(!de[0].length||!de[1].length)&&(de[0]=J.filter((fe,H)=>H%2===0),de[1]=J.filter((fe,H)=>H%2===1));for(let fe=0;fe<2&&fe<J.length;fe++){const H=de[fe];if(!H.length)continue;const te=fe===1,he=Lo();_o(he,0,0,te?.76:.68,te?47:89,0,!0,0,te);const ne=te?5:6;for(let be=0;be<ne;be++){const Se=be*2.4+fe,Me=te?.48-.055*be:.38+.13*Math.sin(5*be+fe),Ue=te?.42+.34*be:1.04+.23*Math.cos(be*3+fe),Ve=he.pos.length;_o(he,0,0,Me,21+be*3,Se,!0,Ue,te);for(let Ae=Ve;Ae<he.pos.length;Ae+=3){const Ee=te?Math.max(0,.84-Me-.08*be):.97-Me,He=Math.min(1,Math.max(0,(he.pos[Ae+1]-Ue)*1.5))*Ee;he.pos[Ae]+=He*Math.cos(Se),he.pos[Ae+2]+=He*Math.sin(Se)}}let ke=0;for(let be=1;be<he.pos.length;be+=3)ke=Math.max(ke,he.pos[be]);for(const be of H)G.push({x:be[0],z:be[2],r:be[3],h:ke*be[4],evergreen:te});Vo(K,"근경 수목",he,B);const Ce=K.children.at(-1);K.remove(Ce),ue(Ce.name,Ce.geometry,Ce.material,H)}if(delete K.userData.treeShadows,r?.domElement&&(se=ws([],G)),se){if(s){const fe=se.mesh.geometry;se.mesh.geometry=Qo(fe,s,!0),fe.dispose()}se.mesh.name="근경 수목 그림자",se.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),K.add(se.mesh)}}return{group:K,dispose(){K.removeFromParent(),se&&(K.remove(se.mesh),se.dispose(),se=null);for(const B of K.children)B.dispose(),B.geometry.dispose(),B.material.dispose();K.clear()}}}const Wo=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],yn=512,bo=`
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
}`;function Ua(e,t){const s=new Ja(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=zt,o.magFilter=zt,o.wrapS=oa,o.wrapT=oa,o.generateMipmaps=!1;return s}function ql(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ua(o,i),l=Ua(o,i),f=new pt;f.setAttribute("position",new Ge([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Vs(-1,1,1,-1,0,1),n=new Ts,c=new rt(f,null);c.frustumCulled=!1,n.add(c);const u=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Ol,uniforms:{nearMap:{value:t},texel:{value:new Pt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Gl,uniforms:{featA:{value:l.textures[0]},featB:{value:l.textures[1]},stepUv:{value:new Pt(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new io({glslVersion:ro,vertexShader:bo,fragmentShader:Hl,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Pt(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,c.material=u,e.setRenderTarget(l),e.render(n,r),c.material=d,e.setRenderTarget(a),e.render(n,r),c.material=h,e.setRenderTarget(l),e.render(n,r),h.uniforms.srcA.value=l.textures[0],h.uniforms.srcB.value=l.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,l.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const Xl=`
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
};`;async function Yl(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([Xl],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,l)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),l(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function Kl(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const l=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");l.drawImage(n,0,0),i.set(l.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function $l(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Wo.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await Yl(i,yn,e)??await Kl(i,yn,e),l=new Ns(a,yn,yn,Wo.length);return l.wrapS=l.wrapT=Mn,l.generateMipmaps=!0,l.minFilter=Tt,l.magFilter=zt,l.anisotropy=t,l.needsUpdate=!0,l}function Zl(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:l}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Qe(...o.dir).normalize()}};let r=!1,n=!1,c=null;function u(h){n||!h?.near?.texture||(c?.dispose(),c=ql(e,h.near.texture),f.scanWeightA.value=c?.weightA??null,f.scanWeightB.value=c?.weightB??null,f.scanWeightsReady.value=c?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await $l(l,m);if(n||l.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${yn}x${Wo.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,c?.dispose(),c=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const Pa=`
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
`;async function Jl(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([Ls(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:l,height:f,type:r}=new s().parse(i);if(l!==1024||f!==512||a.length!==4*l*f)return null;const n=new an(a,l,f,Ws,r);return n.colorSpace=Os,n.wrapS=Mn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Tt,n.magFilter=zt,n.needsUpdate=!0,new kn({side:Qa,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Be},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ba(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Ql({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,l=null,f=null,r=null,n=null,c,u=!1;function d(){a++,l&&o.material===f&&(o.material=l),l=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const y=n=new AbortController;c=setTimeout(()=>y.abort(),12e3),r=Jl(y.signal).then(v=>v&&(u||y.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(c))}return r}async function p(y,v=y){const b=l?.uniforms??o?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!Ba(y,v))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!Ba(y,v))return!1;z!==k&&(l=z);const x=k.uniforms;return x.horizon.value.copy(l.uniforms?.horizon?.value??new Be(12374749)),x.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),x.targetAlt.value=y.alt*Math.PI/180,o.material=k,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(c),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const Ra=[60,80],Nn=`smoothstep(${Ra[0]}.,${Ra[1]}.,length(blendView))`,yo=new WeakMap;function Cs(e){return yo.has(e)||yo.set(e,{value:0}),yo.get(e)}function Da(e,t=0){Cs(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ec(e,t,s,o,i){const a=new Map;function l(r){const n=t?.__neoTexCache?.near,c=r?.material;if(!n||c?.map!==n||!c.isMeshBasicMaterial||!c.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=c.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Qe((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){c.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=Cs(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Pt(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=c),u.dispose()})}for(const r of e.children)l(r);const f=r=>l(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const Oo=Math.PI/180,tc=2*Math.PI*6378137,nc=Math.atan(Math.sinh(Math.PI))/Oo,oc=19,ac=(e,t)=>(e%t+t)%t,kt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function sc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function ic(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function As(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function rc(e,t){return As(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function js(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Fa(e,t,s,o,i){const{x:a,y:l,n:f,step:r}=sc(e,t),n=o/r,c=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(l-n)),h=Math.min(f,Math.ceil(l+n)),m=u-c,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(b,w)=>ic(e,(b-a)*r,(l-w)*r),y=[];for(let b=d;b<h;b++)for(let w=c;w<u;w++){const M={z:t,x:ac(w,f),y:b},z=[g(w,b),g(w+1,b),g(w+1,b+1),g(w,b+1)];y.push(js({tile:M,col:w-c,row:b-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const v={z:t,columns:m,rows:p,metresPerTile:r,west:(c-a)*r,north:(l-d)*r,corners:[g(c,d),g(u,d),g(u,h),g(c,h)]};return{cells:y,bounds:v}}function lc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:l=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>nc||!(i>0&&a>i)||![16,17].includes(l)||!Number.isSafeInteger(f)||f<0)return kt("invalid");const c=n*Oo,u=o%360*Oo,d=tc*Math.cos(c),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return kt("extent");const m=Fa(h,oc,0,i,f);if(!m)return kt("budget");const p=m.cells;for(let g=l;g>=16;g--){const y=Fa(h,g,i,a,f-p.length);if(!y)continue;const v=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:v,nearGrid:m.bounds,farGrid:y.bounds,tiles:[...p,...v].map(b=>b.tile)}}return kt("budget")}function cc(e,t){if(e?.mode!=="aerial")return kt(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return kt("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const l=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return kt("missing");if(!As(l.tile,f.tile))return kt("mismatch");const r=rc(l.tile,f.source);if(!r)return kt("mismatch");i.push(js(l,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function fc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function uc({z:e,x:t,y:s}){const o=fc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const $t=({z:e,x:t,y:s})=>[e,s,t].join("/"),Ia=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function eo(e){try{e?.close()}catch{return!1}}async function dc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await i.blob();if(o.aborted||!(l?.size>=1024))return null;const f=await s(l,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(eo(f),null):f}function hc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function l(n){if(a){eo(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){l(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),dc(e,t.fetchImpl,t.decode,i.signal).then(l,()=>l(null))})}function pc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return l?null:s.image},release(){l||(l=!0,--s.users===0&&(eo(s.image),s.image=null))}}}function mc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},l=new Set;let f=0;function r(){for(;f<i&&l.size;){const d=l.values().next().value;l.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){l.delete(y),m(null)}function y(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}l.add(y),h.add(g),r()})}async function c(d,{signal:h}={}){const m=Array.from(d,uc),p=new Set,g=new Map,y=()=>{for(const M of p)M();p.clear()};function v(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function b(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:$t(M)})}catch{return null}if(!k)return null;for(let x=0;x<z&&!h?.aborted;x++){const S=await hc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const A=$t(C);g.has(A)||(g.set(A,null),k.push(C))}let x=0;async function S(){for(;x<k.length&&!h?.aborted;){const C=k[x++],A=await n(()=>b(C,z),p);g.set($t(C),A)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),v()}v(),h?.addEventListener("abort",y,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!g.get($t(k)));M.length&&await w(M.map(Ia),1),v();const z=m.map(k=>{const x=g.get($t(k))||!k.z?k:Ia(k),S=g.get($t(x));return S?pc(k,x,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",y);for(const M of g.values())M&&!M.users&&eo(M.image);g.clear()}}async function u(d,h){return(await c([d],h)).tiles[0]}return{loadTile:u,loadTiles:c}}const gc=mc({urlFor:({path:e})=>pi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Zt=256;function Un(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function vc(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function xc(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,l=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let c=0;c<3;c++){const u=n+c;e[u]=l*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Ea(e,t,s,o,[i,a],l,f=!1){const r=document.createElement("canvas");r.width=e.columns*Zt,r.height=e.rows*Zt;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:y,sy:v,sw:b,sh:w}=s[o+h];n.drawImage(g,y,v,b,w,m*Zt,p*Zt,Zt,Zt)}if(f){const h=n.getImageData(0,0,r.width,r.height);xc(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const c=new $n(r);l.push(c),c.colorSpace=Zn,c.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:c,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function bc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(Un(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=lc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:f}=vc(o);let r,n=!1;try{r=await gc.loadTiles(i.tiles,{signal:o}),Un(o);const c=cc(i,r);if(c.mode!=="aerial")return null;const u=Ea(c.nearGrid,c.near,r.tiles,0,a,l,!0),d=Ea(c.farGrid,c.far,r.tiles,c.near.length,a,l);return Un(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(c){if(Un(o),c?.name==="AbortError")throw c;return null}finally{r?.release(),n||f()}}const La=3;function yc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-La,outer:e+La,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function wc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Mc(e,{near:t,far:s}){const o=i=>new aa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Pt(e.x,e.z)},blendGrid:{value:new aa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Pt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Pn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function kc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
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
  `)},o}function Sc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const l=yc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=wc(o,l),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Qe(.49,.72,.49)}}:null,n={...Mc(l,f),...r,...i?.uniforms},c=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:y}of c)p.material===y&&(p===e&&(g.map=y.map),p.material=g),y.dispose()}}function m(p,g){const{material:y}=p;if(Array.isArray(y)||p.isInstancedMesh)throw Error("unsupported surface");const v=kc(y,g,n);c.push({mesh:p,material:y,mat:v})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,y,...v){u?.call(this,p,g,y,...v),i.consider(y)}),{restore:h}}catch(p){throw h(),p}}function zc(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let c=0;;c++){const u=o.getError();if(u===o.NO_ERROR)break;if(c>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new Ja(2,2),a=e.getRenderTarget(),l=e.debug,f=l.onShaderError,r=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=r,l.onShaderError=f,i.dispose()}}function Bn(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Cc(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Rn=new WeakMap;function Ac(e,t,s){let o=Rn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),f=bc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:a,pending:f},Rn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Rn.get(e)!==o||(Rn.delete(e),o.controller.abort())}}}function jc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},l,f){const r=o.domElement;let n,c,u,d,h,m=0;function p(w){!r?.dataset||r.dataset.aerial===w||(r.dataset.aerial=w,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function y(){++m,Da(e),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function v(){y(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function b(w,M,z){const{pin:k,offset:x=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!fa(globalThis.location)){v();return}if(u===w){p("fallback");return}u=null;const A=[k.latitude,k.longitude,...x].join("/"),U=++m;A!==n?.key&&(g(),n=Ac(r,A,{pin:k,offset:x,bearing:S})),p("loading"),n.pending.then(j=>{if(U===m){try{if(!j||!fa(globalThis.location)){u=w,g(),p("fallback");return}const D=o.capabilities.getMaxAnisotropy?.()||1;for(const q of[j.near?.texture,j.far?.texture])q&&q.anisotropy!==D&&(q.anisotropy=D,q.needsUpdate=!0);const P={w:i,d:a,bearing:S,offset:x,radius:Cc(C)},O=!w.day||w.day==="now"?Bn(S):w.sun;h?h.updateAtlas?.(j):h=Zl(o,j,f,O?.dir?O:Bn(S)),O?.dir&&h.uniforms.scanLight.value.set(...O.dir).normalize(),c={layer:Sc({ground:l,group:M.group,options:P,atlas:j,detail:h,verify:()=>zc(o,e,s)}),layout:M};try{const q=El({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:O});q&&(q.group.name="site-horizon-belt",e.add(q.group),c.horizon=q)}catch{c.horizon=null}try{c.nature=Wl({...w,w:i,d:a,level:M.level,atlas:j,renderer:o,sun:O,layout:M}),c.nature&&e.add(c.nature.group)}catch{c.nature?.dispose(),c.nature=null}M.setAerial(!0,j),Da(e,P.radius),(!w.day||w.day==="now")&&z(Bn(S)),p("active"),d??=Ql({skyScene:t,renderer:o,wake:f}),d.show(Bn(S),w).catch(()=>d?.pause())}catch{const D=!!c;v(),u=w,D&&z(w.sun),p("fallback")}f()}})}return{pause:y,show:b,dispose:v}}const wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},_a={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Uc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const l=await a.blob();if(o.aborted)return;const f=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new Xs(f);r.flipY=!1,r.colorSpace=Zn,r.wrapS=Mn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const wo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Pc(e){return()=>(e=e*16807%2147483647)/2147483647}function Bc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new an(t,128,128,Za);return s.wrapS=s.wrapT=Mn,s.generateMipmaps=!0,s.magFilter=zt,s.minFilter=Tt,s.needsUpdate=!0,s}const Us=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Rc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:l,horizon:f,lightDir:r,join:n}){return new kn({side:Qa,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new Be(529970):new Be(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function Dc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=Hs,a.blendSrcAlpha=qs,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,f){i.onBeforeCompile.call(this,l,f),l.uniforms.siteJoin=t,l.uniforms.siteGrain=s,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Fc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:l,haze:f,time:r}){const n=new rt(new nn(o*14,o*14),new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Pt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Ic({size:e,w:t,d:s,h:o,weather:i,random:a,time:l,renderer:f,night:r}){const n=i==="snow",c=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*c*3);for(let g=0;g<u;g++){const y=g*c*3;d[y]=a()-.5,d[y+1]=a(),d[y+2]=a()-.5,n||d.copyWithin(y+3,y,y+3)}const h=new pt;h.setAttribute("position",new sn(d,3));const m=new kn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Qe(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new Ys(h,m):new Ks(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function Ec(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let c=-2;c<=2;c++)n*n+c*c>2||t.set([r,r,r,255],((f+n)*96+l+c)*4)}const s=new an(t,96,96);return s.generateMipmaps=!0,s.magFilter=zt,s.minFilter=Tt,s.needsUpdate=!0,s}function Lc({group:e,w:t,d:s,size:o,season:i,random:a,weather:l},f,r){const n=es.clamp(o*.5,10,19)+6.5,c=i===wn.winter;for(const u of[-1,0,1]){const d=new rn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new Qt(new jo(.64,1,1,6),new Lt({color:6508610}),m*9),g=new Qt(new jo(1,1,.085,16),new Lt({color:l==="snow"?14213869:6577746}),m),y=new Qt(new nn,new Lt({map:r,alphaTest:.43,side:Nt}),m*99),v=new Qt(new nn(5,5),new kn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);v.renderOrder=2,d.add(p,g,y,v);const b=new Yo,w=new Qe(0,1,0),M=new Be,z=(k,x,S,C)=>{const A=S.clone().sub(x);b.position.lerpVectors(x,S,.5),b.scale.set(C,A.length(),C),b.quaternion.setFromUnitVectors(w,A.normalize()),b.updateMatrix(),p.setMatrixAt(k,b.matrix)};for(let k=0;k<m;k++){const x=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,A=new Qe(x,0,S),U=i.leaves[(k+u+1)%i.leaves.length];b.position.set(x,.043,S),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(k,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),v.setMatrixAt(k,b.matrix),z(9*k,A,new Qe(x,C*.93,S),C*.018);for(let j=0;j<9;j++){const D=j*2.4+x,P=.45+j*.062,O=C*(c?(1-P)*.29:(1-P)*.41),N=new Qe(x+O*Math.cos(D),C*P,S+O*Math.sin(D));j<8&&z(9*k+j+1,new Qe(x,C*(P-.21),S),N,C*.006);for(let q=0;q<11;q++){b.position.copy(N),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,q*1.76,a()-.5);const W=C*(.19+a()*.13)*(c?1.3-P*.84:1);b.scale.set(W,W*(c?.75:1),1),b.updateMatrix();const X=k*99+j*11+q;y.setMatrixAt(X,b.matrix),M.setHex(U).multiplyScalar(.69+a()*.46+P*.31),l==="snow"&&M.lerp(new Be(15134450),q%3===0?.47:.12),y.setColorAt(X,M)}}}}}function _c({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:l,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||l||4,c=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let g=null,y=0,v=null;function b(){v?.dispose(),v=null}function w(){if(!g)return;const{group:k,sky:x,original:S,lights:C,grain:A,foliage:U}=g;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:j,color:D,intensity:P}of C)j.color.copy(D),j.intensity=P;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),x?.dispose(),A.value.dispose(),U?.dispose(),g=null}function M(k){if(!g)return!1;const{animated:x,original:S,sky:C,sides:A}=g,U=v?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!U),s){const D=s.position,P=D.x-i/2,O=D.z-a/2,N=Math.hypot(P,D.y-n*.4,O);if(S.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),o&&g.darkMap){const q=es.smoothstep(N/c,3,13);o.toneMappingExposure=S.exposure*(.235+.067*q)}e.fog.near=Math.max(c*.06,N-c*.89),e.fog.far=e.fog.near+g.range*Math.max(c,g.minSpan);for(const{line:q,side:W}of A)q.visible=D.y>n+9||(W?W*P:O)<Math.hypot(P,O)*.25}if(x){const D=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(D-y)/1e3)),y=D}return x||!!j}function z(k){if(w(),!k){v&&queueMicrotask(()=>{g||b()});return}const{weather:x="clear",night:S=!1,mapped:C=!1}=k,A=Object.hasOwn(wo,x)?wo[x]:wo.clear,U=Object.hasOwn(wn,k.season)?wn[k.season]:wn.summer,j=Pc(32873),D=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,P={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},O=[f,r].filter(Boolean).map(L=>({light:L,color:L.color.clone(),intensity:L.intensity})),N=f?f.position.clone().sub(f.target.position).normalize():new Qe(.5,.8,-.3).normalize(),q=new rn,W=[];q.name="site-atmosphere";const X={value:Bc(j)},Y={value:new Be(as(x,S))},J=Y.value.clone();if(!C&&x!=="fog"){const L=S?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;J.lerp(new Be(L),.89)}const re={value:0};!C&&x!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(P.resetPaving=Dc(d,re,X,x==="snow"));const pe={size:c,w:i,d:a,h:n,season:U,profile:A,weather:x,night:S,mapped:C,group:q,renderer:o,random:j,time:p,grain:X,haze:Y,horizon:J,lightDir:N,join:re},le=u?Rc(pe):null,we=le&&!S&&!C&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(_a,k.season)?_a[k.season]:null;(v?.url||null)!==we&&(b(),we&&(v=Uc(we,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const ge=C||we?null:Ec(j),ce=k.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:P,group:q,sky:le,mapped:C,darkMap:S&&C,grain:X,foliage:ge,lights:O,sides:W,join:re,range:A.range,animated:D,minSpan:x==="fog"?10:C?ce:17},u&&(u.material=le),e.fog=new Gs(J,0,c*A.range),o&&(o.toneMappingExposure=P.exposure*(S?.205:x==="rain"?.73:1)),g.relight=()=>{f&&N.copy(f.position).sub(f.target.position).normalize();for(const{light:L}of O)L.intensity*=S?.52:A.sunlight,L.color.lerp(new Be(S?9418736:U.sun),S?1:.55)},g.relight(),h&&d.material.color.multiply(new Be(S?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:A.sunlight),ge&&Lc(pe,W,ge);const ze=[];if(S){const L=Math.max(9,Math.min(35,c*.86)),I=new sa(16766639,L*L*3.42,L*3.6,2);I.position.set(i*.72,n*1.45,-L);const ee=new sa(9812976,L*L*1.9,L*3.6,2);ee.position.set(-L*1.1,n*1.55,a*.91),C&&(I.position.set(i*.76+L*.25,n*1.6,-L*.8),ee.position.set(-L*.76,n*1.68,a+L*.63),I.intensity*=1.58,ee.intensity*=2.12),ze.push(I,ee),q.add(I,ee)}C&&(P.resetPaving=ec(e,o,x,S,ze)),(x==="rain"||x==="snow")&&q.add(Fc(pe)),(x==="rain"||x==="snow")&&q.add(Ic(pe)),q.traverse(L=>{L.userData.siteBackdrop=!0,L.userData.__noGtao=!0}),e.add(q),y=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),b()}}}function Vc(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),l=e[i],f=l[0]-a[0],r=l[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const c=-r/n,u=f/n,d=(a[0]+l[0])/2,h=(a[1]+l[1])/2,m=p=>{p<s&&(s=p,o={a,b:l,i,x:d,z:h,nx:c,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,y,v,b]of t){if(Math.abs(d-p)>80+Math.abs(y)||Math.abs(h-g)>80+Math.abs(v))continue;const w=Math.min(1,Math.max(0,((d-p)*y+(h-g)*v)*b)),M=p+w*y-d,z=g+w*v-h,k=Math.hypot(M,z),x=(c*M+u*z)/k;k<70&&x>.45&&m(k+14*(1-x)-Math.min(20,n)*.28)}}return o}function Tc(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[l,f]=i[a-1],r=i[a][0]-l,n=i[a][1]-f,c=r*r+n*n;if(c>.01&&s.push([l,f,r,n,1/c]),s.length>=1200)return s}}return s}const Je=[255,255,255],Dn=[32,34,39],Va=[102,46,145],Nc=[155,203,58],Ft=[11,66,130],Mt=[255,194,23],Wc=[0,109,86],Mo=[203,39,47],Oc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Je,Va,1.05,[[0,.16,Va],[.84,.16,Nc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Je,1.02,[[0,.1,Ft],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Je,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Wc],[.67,.26,Mo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Dn,Mt,1,[[.89,.11,Mt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Mt,Ft,1.08,[[0,.15,Ft],[.85,.15,Ft]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Mo,Je,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Mt,Je,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Ft,Je,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Dn,Mt,1,[[.86,.14,Mt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Je,1,[[.88,.12,Mo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Dn,Mt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Dn,Je,1.08,[[.93,.07,Mt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Je,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Je,1.12,[[0,.12,Mt]],"left"],["bank",/^신한은행/,[18,75,173],Je,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Je,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Je,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Je,Ft,1,[[0,.085,Ft]],"center"]],Ta=e=>"rgb("+e.join(",")+")";function Gc(e,t){for(const[s,o,i,a,l,f,r]of Oc){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const c=e.slice(n[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:n[0],branch:c,board:i,letter:a,height:l,stripes:f,layout:r}}}function Hc(e,t,s,o){const{title:i,branch:a,board:l,letter:f,stripes:r,layout:n}=t,c=(p,g,y,v,b)=>{e.fillStyle=Ta(p),e.fillRect(g,y,v,b)};c(l,0,0,s,o);for(const[p,g,y]of r)c(y,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&c(Je,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Ta(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Na(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function qc({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:l=0,owner:f,shops:r,project:n},c){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:y=1}=m;if(!Number.isInteger(y)||y<1||y>a||typeof p!="string"||!p.trim())continue;h.has(y)||h.set(y,new Map);let v=1/0;if(n&&m.point?.every(Number.isFinite)){const[b,w]=n(m.point);v=(b-e[0])*o-(w-e[1])*s}h.get(y).set(p,{name:p,kind:g,along:v})}for(const[m,p]of h){const g=m>1,y=.86*u/p.size;let v=0;const b=[...p.values()];n&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=g?null:Gc(w,M),k=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),x=l+(g?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(v+++.5)/p.size;c.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:o,y:x,h:k,w:y*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function Xc(e,{profile:t,name:s,kind:o,glass:i,w:a,h:l},f,r,n,c){if(e.save(),e.translate(f,r),e.scale(n/a,c/l),t){Hc(e,t,a,l),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*l?l:0;i||(e.fillStyle=Na(o),e.fillRect(0,0,a,l),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*l),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=Na(o),e.fillText("약",u/2,l/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,l/2,d)),e.fillText(s,h,l/2,d),e.restore()}const Fn=()=>{};function Yc(e,t){if(!globalThis.document||!t?.length)return Fn;const s=[];for(const b of t)b.shops?.length&&qc(b,s);if(!s.length)return Fn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),l=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Fn;o.width=i*l,o.height=a*f;const r=o.getContext("2d");if(!r)return Fn;r.textAlign="center",r.textBaseline="middle";const n=[],c=[],u=[];s.forEach((b,w)=>{const{x:M,y:z,z:k,nx:x,nz:S,w:C,h:A}=b,U=w%i*l+3,j=Math.floor(w/i)*f+3;Xc(r,b,U,j,l-6,f-6);for(const[P,O]of[[0,0],[1,0],[1,1],[0,1]]){const N=(P-.5)*C;n.push(M+S*N,z+(O-.5)*A,k-x*N),c.push((U+(e.scale.x<0?1-P:P)*(l-6))/o.width,1-(j+(1-O)*(f-6))/o.height)}const D=w*4;u.push(D,D+1,D+2,D,D+2,D+3)});const d=new pt;d.setAttribute("position",new Ge(n,3)),d.setAttribute("uv",new Ge(c,2)),d.setIndex(u);const h=new $n(o);h.colorSpace=Zn,h.anisotropy=4;const m=new qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new rt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function y(){if(g)return;let b=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,d.setDrawRange(0,b),p.visible=b>0}y();function v(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return v.sync=y,v}function Kc(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,c]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-c)*(d[1]-c))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,l=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(l,s*(t>=9?.3:.28),i[a]*f)}}function Wa(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-l)*(s-f)/(n-f)+l&&(o=!o)}return o}function $c({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,l=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),l=Math.max(l,M);let f=0,r=0,n=0,c=0,u=0,d=0,h=0,m=0,p=0,g=0,y=0,v=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(l-a)*M/8;if(!Wa(e,z,k)||t.some(j=>Wa(j,z,k)))continue;u++;const x=w>=3&&w<=5&&M>=3&&M<=5;x&&d++;const S=s(z,k);if(!S)continue;const[C,A,U]=S;if(!(Math.max(C,A,U)<38)){if(A>C*1.2&&A>U*1.2){x&&h++,m++,p+=C,g+=A,y+=U,v+=C*C+A*A+U*U,ArrayBuffer.isView(S)&&(b??=new Map,b.has(S.buffer)||b.set(S.buffer,new Set),b.get(S.buffer).add(S.byteOffset));continue}r+=C,n+=A,c+=U,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=y/m;if(v/m-w*w-M*M-z*z<=432)return new Be().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Be().setRGB(r/(255*f),n/(255*f),c/(255*f),"srgb")}function Oa(e){if(!e)return null;try{return Zc(e)}catch{return null}}function Zc({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const f=l.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const c=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function Jc(e,t){let s;if(t){const o=Oa(t.near),i=Oa(t.far);(o||i)&&(s=(a,l)=>o?.(a,l)??i?.(a,l))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:l,end:f,original:r}=a.roof,n=s&&$c(l,s),c=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,c.r,c.g,c.b)}i.needsUpdate=!0}}function Qc(e,t,s,o,i,a,l){const f=i-s,r=l-o;let[n,c]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-c,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(c-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const y=((n-s)*r-(c-o)*f)/p;if(y>=0&&y<=1)return!0}}n=u,c=d}return!1}function Ga({mesh:e,parts:t},s,o,i,a,l){let f=!1,r=0;for(const d of t){const h=l||!s.some(([m,p])=>d.rings.some(g=>Qc(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new sn(h,1).setUsage($s))}const c=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)c.array[u++]=h;return c.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ha=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ef(e){const t=new Map,s=[];function o(i,a,l){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),c=a==="raemian2021"?384:128;n.width=r?c:512,n.height=r?512:c;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new $n(n);h.colorSpace=Zn,h.anisotropy=4;const m=new qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ha.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,y=p.naturalWidth*g,v=p.naturalHeight*g;if(u.clearRect(-256,-c/2,512,c),u.drawImage(p,-y/2,-v/2,y,v),r){const b=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ha.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,l,f,r,n,c,u,d){if(!globalThis.document||!l)return;const h=Math.hypot(n,c);if(Xn(h)<6)return;const m=d?.mark,p=o(l,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,y=.5+(d?.stripe??.24)*.5,v=u*(d?.signHeight??.78),b=Math.min(h*(2-2*y-.09),g===4?2.3:m?7.6:9.6,(u-v-.55)*2/g);if(b<=0)return;const w=new rt(new nn(b,b*g),p);w.name="단지 외벽 · "+l,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*y-c*.07/h,v+(a.base||0),r+c*y+n*.07/h),w.rotation.y=-Math.atan2(c,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:l}of s)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const tf=900,In=.72,qa=12;function nf(e){const t=e.length,s=e.map(([f,r],n)=>{const[c,u]=e[(n+1)%t],d=Math.hypot(c-f,u-r);return{x:f,z:r,l:d,dx:(c-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],c=1+r.dx*n.dx+r.dz*n.dz;if(c<.22)return null;const u=(r.dz+n.dz)/c,d=-(r.dx+n.dx)/c;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const l=Math.min(.26,.41*o/i);return l>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+l*f,s[n].z+l*r])}:null}function of(e){const t=e.reduce((l,f)=>l+f.x,0)/e.length,s=e.reduce((l,f)=>l+f.z,0)/e.length;let o=null,i=-1/0;function a(l,f){let r=!1,n=1/0;for(const u of e){const d=l-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const c=Math.min(n,6)-.06*Math.hypot(l-t,f-s);r&&n>4.16&&c>i+1e-6&&(i=c,o=[l,f])}a(t,s);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function af({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:l,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const c=nf(e);if(!c)return null;const{inner:u,edges:d}=c,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([x,S])=>{const C=x-e[0][0],A=S-e[0][1];return[x,t+In,S,(C*s+A*o)/4,(-C*o+A*s)/4,-1]},g=([x,S],C)=>[x,t+C,S];for(let x=0,S=r-1;x<r;S=x++)l(p(e[S]),p(e[x]),p(u[x]),p(u[S]),m),l(g(u[x],0),g(u[S],0),g(u[S],In),g(u[x],In),h);const y={rise:In,quads:n};if(t<24||f-n<qa)return y;const v=of(d);if(!v)return y;const b=(x,S,C,A=!1)=>[v[0]+x*s-S*o,t+C,v[1]+x*o+S*s,x/3,S/3,A?-1:0],w=(x,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,U])=>b(A*(2.45+S),U*(1.65+S),x,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);l(...w(.035,.29),h);for(let x=0,S=3;x<4;S=x++)l(M[S],M[x],z[x],z[S],i),l(z[S],z[x],k[x],k[S],h);l(...w(2.12,.09,!0),m);for(const x of[-1.68,1.68])l(b(-1.5,x,.93),b(-.1,x,.93),b(-.1,x,1.52),b(-1.5,x,1.52),h);return y.quads+=qa,y}const Ps=new Set(["trunk","primary","secondary","tertiary"]),sf=new Set(["minor","residential","unclassified","service"]),rf=new Set(["minor","residential","unclassified"]),lf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),cf=new Set(["school","university","college","kindergarten","civic","government","public"]),ff=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,to=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),St=e=>!!e&&e!=="no"&&e!=="0",no=e=>St(e.bridge)||St(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function uf(e){const t=Ps.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!St(e.motorroad);return(t||sf.has(e.roadClass))&&!St(e.ramp)&&!St(e.motorroad)&&!no(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Xa(e){return!e?.roadClass||St(e.ramp)||St(e.motorroad)||no(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ps.has(e.roadClass)&&!rf.has(e.roadClass)?!1:bs(e).centerline}function df(e){return lf.has(e?.roadClass)&&!St(e.ramp)&&!St(e.motorroad)&&!no(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function hf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||no(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(to))return;const o=s.map(t),[i,a]=o[0],[l,f]=o.at(-1),r=Math.hypot(l-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(l-i)/r,c=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*c;if(m<u-.06||Math.abs((d-i)*c-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:c,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Go(e,t,s=uf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(to))continue;const a=i.points.map(t),l=i.width/2,f=vs(a,l+.45),r=[];let n=0;for(let c=1;c<a.length;c++){const[u,d]=a[c-1],[h,m]=a[c],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,y=(m-d)/p,v={x:u,z:d,dx:g,dz:y,len:p,start:n,r:l,line:i,edges:r,p:f[c-1],q:f[c]};r.push(v),o.push(v),n+=p}}return o}function pf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,l=e.z-o.z,f=(l*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(l*o.dx-a*o.dz)/i,n=r*Math.abs(i),c=(e.length-r)*Math.abs(i);if(Math.min(n,c)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:c)-.12),m=Math.min(d,(i>0?c:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Bs(e,{e:t,at:s,lo:o,hi:i,skew:a},l,f,r){const n=Math.min(e.half,t.r*.88),c=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let y=0;y<u;y++){const v=o+y*d+h,b=o+(y+1)*d-h,w=s+(v+b)*a*.5,M=e.kind===1?(b-v)*a*.5:0;for(const[z,k]of c){const x=w+z,S=w+k,C=x-Math.abs(M),A=S+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=A)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=r)return;const j=(P,O)=>{const N=Math.min(1,Math.max(0,(P-U.start)/U.len)),q=(U.p?.[0]??U.dz)*(1-N)+(U.q?.[0]??U.dz)*N,W=(U.p?.[1]??-U.dx)*(1-N)+(U.q?.[1]??-U.dx)*N;return[U.x+U.dx*U.len*N+O*q,.132,U.z+U.dz*U.len*N+O*W]},D=[j(x+M,b),j(x-M,v),j(S-M,v),j(S+M,b)];if(![0,2].some(P=>D.every(O=>O[P]>(P===0?l:f)/2+.35)||D.every(O=>O[P]<-(P===0?l:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:p,end:g}:null}function ko(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function Ya(e,t){if(!Array.isArray(e)||e.length<3||!e.every(to))return null;let s=0,o=0;for(const i of e){const[a,l]=t(i);s+=a,o+=l}return[s/e.length,o/e.length]}function mf(e,t,s,o,i,a,l,f,r){const n=Go(e,t,Xa);if(!n.length||l.length>=f)return;const c=Go(e,t,df),u=new Map;for(const v of n)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const d=[...u.values()];function h(v,b,w){if(l.length>=f||b<2.4||b>v.total-2.4)return!1;const M=i.get(v.line)||[];if(M.some(([Y,J])=>b>Y-w&&b<J+w))return!1;const z=v.edges.find(Y=>b>=Y.start&&b<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=b-z.start,x=z.x+z.dx*k,S=z.z+z.dz*k;if(r.some(Y=>{const J=Math.hypot(Y[0]-x,Y[1]-S),re=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return J<(re?10.5:4.8)}))return!1;const C=-z.dz,A=z.dx,U=z.r+1.2,j=x-C*U,D=S-A*U,P=x+C*U,O=S+A*U;if(Zo([j,D],[P,O],s/2+.45,o/2+.45))return!1;for(const Y of c){if(Y.line===v.line)continue;const J=(Y.r+1.05)**2;if(ko(Y,x,S)<J||ko(Y,x-C*(z.r*.7),S-A*(z.r*.7))<J||ko(Y,x+C*(z.r*.7),S+A*(z.r*.7))<J)return!1}const N={x:j,z:D,dx:C,dz:A,length:U*2,kind:2,half:1.65},q=z.r-.42;if(q*2<2)return!1;const W={e:z,at:b,s:U,lo:-q,hi:q,skew:0},X=Bs(N,W,s,o,f-l.length);return!X||M.some(([Y,J])=>Y<X.end+.1&&J>X.start-.1)?!1:(M.push([X.start-.1,X.end+.1]),i.set(v.line,M),r.push([x,S,z.dx,z.dz]),a&&rs(a,N,W),l.push(...X.pieces),!0)}function m(v,b,w){let M=1/0,z=0;for(const k of v.edges){const x=Math.max(0,Math.min(k.len,(b-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*x-b)**2+(k.z+k.dz*x-w)**2;S<M&&(M=S,z=k.start+x)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const v of[...e.buildings||[],...e.extra||[]]){if(!cf.has(v?.building))continue;const b=Ya(v.points,t);b&&p.push(b)}for(const v of e.places||[])to(v?.point)&&(v.kind==="civic"||ff.test(String(v.name||"")))&&p.push(t(v.point));p.sort((v,b)=>v[0]*v[0]+v[1]*v[1]-b[0]*b[0]-b[1]*b[1]);for(const[v,b]of p){if(l.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,v,b);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const g=[];for(const v of d)for(const b of v.edges)for(const w of c){if(w.line===v.line||!Xa(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-b.x,x=w.z-b.z,S=(k*w.dz-x*w.dx)/M,C=(k*b.dz-x*b.dx)/M;if(S<-w.r*.85||S>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const A=b.start+Math.max(0,Math.min(b.len,S)),U=b.x+b.dx*Math.max(0,Math.min(b.len,S)),j=b.z+b.dz*Math.max(0,Math.min(b.len,S));if(g.some(N=>N.chain===v&&Math.abs(N.at-A)<22))continue;const D=Math.abs(b.dx*w.dx+b.dz*w.dz),P=(w.r+b.r*D)/z+3.4,O=b.r>=4.25&&w.r>=3.75&&A>P+8&&v.total-A>P+8&&C>b.r+8&&w.len-C>b.r+8;g.push({chain:v,at:A,ix:U,iz:j,setback:P,fourWay:O,d2:U*U+j*j})}g.sort((v,b)=>v.d2-b.d2);for(const v of g){if(l.length>=f)break;const b=[v.at-v.setback,v.at+v.setback].map(M=>{const z=v.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):v.ix,x=z?z.z+z.dz*(M-z.start):v.iz;return{st:M,d2:k*k+x*x}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(h(v.chain,M,24)&&(w++,!v.fourWay||w>=2))break}const y=[];for(const v of e.buildings||[]){if(!v||v.industrial)continue;const b=Ya(v.points,t);b&&d.some(w=>m(w,b[0],b[1]).dist<=45)&&y.push(b)}if(y.length>=5){const v=new Uint8Array(y.length),b=[];for(let w=0;w<y.length;w++){if(v[w])continue;const M=[y[w]];v[w]=1;for(let z=w+1;z<y.length;z++)!v[z]&&Math.hypot(y[z][0]-y[w][0],y[z][1]-y[w][1])<=38&&(v[z]=1,M.push(y[z]));if(M.length>=5){const z=M.reduce((x,S)=>x+S[0],0)/M.length,k=M.reduce((x,S)=>x+S[1],0)/M.length;b.push([z,k])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(l.length>=f)break;let z=null,k=null;for(const x of d){const S=m(x,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=x,k=S)}if(z){for(const x of[0,-6,6,-12,12])if(h(z,k.station+x,38))break}}}}function gf(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const l=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const c=Go(e,t);if(c.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=hf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,y=p.z+p.dz*p.length;if(Zo([p.x,p.z],[g,y],s/2+.35,o/2+.35))continue;const v=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+y.toFixed(3)].sort().join("/");(d.get(v)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+y)/2,d.set(v,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=c.length)<0||f.length>=l)break;for(const p of pf(m,c)){const g=p.e.line,y=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const v=Bs(m,p,s,o,l-f.length);if(!v||y.some(([w,M])=>w<v.end+.1&&M>v.start-.1))continue;y.push([v.start-.1,v.end+.1]),r.set(g,y);const b=p.at-p.e.start;n.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&rs(a,m,p),f.push(...v.pieces)}}}}mf(e,t,s,o,r,a,f,l,n);for(const[c,u]of r)i.set(c,[...i.get(c)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const vf=new Be(5398890),xf=new Be(12502728),So=new Be(3752776),En=.12,Jt=.24,Ln=.31;function bf(e,t,s,o,i,a=vf){const l=[];for(const[d,h]of e){const m=l.at(-1);if(!m){l.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,y=Math.hypot(p,g);y<.01||(m.n=[g/y,-p/y],l.push({x:d,z:h,along:m.along+y}))}if(l.length<2)return;const f=l.at(-1).along,r=Math.min(1.5,f/3),n=[],c=[],u=t+.45;for(let d=0;d<l.length;d++){const h=l[d],m=l[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),c.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(c.reverse()),H:Jt});for(let d=1;d<l.length;d++){const h=l[d-1],m=l[d],p=m.along-h.along,g=(v,b,w,M=0,z=0)=>{const k=(v-h.along)/p,x=Math.max(0,Math.min(1,v/r,(f-v)/r));return[h.x+(m.x-h.x)*k+b*(h.nx+(m.nx-h.nx)*k),w===0?0:En+(w-En)*x,h.z+(m.z-h.z)*k+b*(h.nz+(m.nz-h.nz)*k),b,v,M,z]},y=v=>o(g(v,-u,En),g(v,u,En),g(v,u,0),g(v,-u,0),So);d===1&&y(0),d===l.length-1&&y(f);for(const[v,b,w]of gs(s,h.along,p)){let M=h.along+v*p;const z=h.along+b*p;for(const k of[r,f-r,z])if(!(k<=M||k>z)){o(g(M,t,Jt,t,w),g(M,-t,Jt,t,w),g(k,-t,Jt,t,w),g(k,t,Jt,t,w),a);for(const x of[-1,1]){const S=(C,A,U,j,D)=>o(g(M,C*x,A),g(k,C*x,A),g(k,U*x,j),g(M,U*x,j),D);S(t,Jt,t+.12,Ln,So),S(t+.12,Ln,u,Ln,xf),S(u,Ln,u,0,So)}M=k}}}}const yf=`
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
`+yf)},e}function Mf(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,l=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:y,stone:v,residential:b,dropA:w,dropB:M,side:z,normalA:k,normalB:x,bands:S,backLimit:C}of e){let le=function(I,ee,ie,ve,_,oe){const E=T=>[[-ie,ve],[-ie,_],[ie,_],[ie,ve]].map(([F,K])=>{const $=pe(T,F,K);return $[6]=oe,$}),Q=E(I),V=E(ee);for(let T=0;T<4;T++){const F=(T+1)%4;r(Q[T],Q[F],V[F],V[T])}r(...Q),r(...V.reverse())},L=function(I){W?W!==2&&r(...I):(r(I[0],I[1],I[3],I[6]),f(I[1],I[2],I[3]),r(I[3],I[4],I[5],I[6]))};const[A,U]=t(d),[j,D]=t(h),P=Math.hypot(j-A,D-U),O=(j-A)/P,N=(D-U)/P,q=m*.5,W=p==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],X=W===2?y?-(g??1.5):g??1.31:q,Y=I=>{if(!I)return[-N,O];const ee=t(I);return[ee[0]-n[0],ee[1]-n[1]]},J=Y(k),re=Y(x),pe=(I,ee,ie)=>{const ve=I/P,_=J[0]*(1-ve)+re[0]*ve,oe=J[1]*(1-ve)+re[1]*ve;return[A+O*I+_*ee,ie,U+N*I+oe*ee,I,W?ie:ee*z,X,W]};if(W?l+=P:a+=P,p==="guardrail"){const I=Math.max(1,Math.ceil(P/5));for(let ee=0;ee<I;ee++)le(P*ee/I,P*(ee+1)/I,.065,.45,.77,7);for(let ee=.2;ee<P;ee+=2.5)le(Math.max(0,ee-.065),Math.min(P,ee+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const I=g??2,ee=s?Math.min(1.65,Math.max(1.05,I*.45)):I,ie=s?-1.25:-.45,ve=Math.max(1,Math.ceil(P/4));for(let _=0;_<ve;_++){const oe=P*_/ve,E=P*(_+1)/ve;if(v){le(oe,E,.24,ie,ee,10);continue}le(oe,E,.15,ie,ee,8),le(oe,E,.175,ee,ee+.08,9)}continue}if(p==="block"){const I=g??1.18;if(le(0,P,.105,0,I,4),le(0,P,.125,I,I+.06,6),I>=1.3&&P>=2.4){const ee=Math.max(1,Math.round(P/3.2));for(let ie=0;ie<=ee;ie++){const ve=.18+(P-.36)*ie/ee;le(ve-.16,ve+.16,.16,0,I+.12,5),le(ve-.19,ve+.19,.19,I+.12,I+.18,6)}}continue}if(b){const I=p==="hedge",ee=g!=null?g-.085:I?1.1:p==="wall"?1.44:1.03;if(le(0,P,I?.23:.135,0,ee,4),le(0,P,I?.27:.175,ee,ee+.085,6),g==null&&P>=.5){const ie=Math.max(1,Math.round((P-.5)/4.2));for(let ve=0;ve<=ie;ve++){const _=.25+(P-.5)*ve/ie;if(ve&&P<1.05)break;le(_-.206,_+.206,.206,0,ee+.24,5),le(_-.245,_+.245,.245,ee+.24,ee+.34,6)}}if(!I)continue}const we=S?.length?dr(S,P):null,ge=I=>{const ee=p==="hedge",ie=p==="fence",ve=Math.min(1,w?I:1,M?P-I:1);if(!W){const V=we?.depth(I)??0,T=C??q,F=Math.min(ve,1-V),K=.126+.144*F,$=[pe(I,(-q-.15)*z,.06),pe(I,(-q-.15)*z,K-.022),pe(I,(-q-.127)*z,K),pe(I,(-q-.025)*z,K),pe(I,-q*z,.126+.124*F),pe(I,T*z,.126+.124*ve),pe(I,T*z,.06)];if(V)for(const ae of $)ae[6]=-V;return $}const _=ee?(b?1.49:.94)+.055*Math.sin((A+U+I)*1.7):g??1.31,oe=ee?(b?.22:q)*(.81+.07*Math.sin(A+3*I+U)):q;if(ie)return[pe(I,0,0),pe(I,0,_)];const E=b?1.185:0,Q=b?.2:q;return[pe(I,-Q,E),pe(I,-oe,_),pe(I,oe,_),pe(I,Q,E)]},ce=[0];if(p==="hedge")for(let I=1.6;I<P-.25;I+=1.6)ce.push(I);if(!W){const I=Math.min(1,P/2);w&&ce.push(I),M&&P-I>ce.at(-1)&&ce.push(P-I)}if(we){ce.push(...we.rows),ce.sort((I,ee)=>I-ee);for(let I=ce.length-1;I>0;I--)ce[I]-ce[I-1]<.001&&ce.splice(I,1)}ce.push(P);let ze=ge(0);k||L(ze);for(const I of ce.slice(1)){const ee=ge(I);for(let ie=1;ie<ee.length;ie++)r(ze[ie-1],ze[ie],ee[ie],ee[ie-1]);ze=ee}x||L(ze)}const c=new pt;c.setAttribute("position",new Ge(o,3)),c.setAttribute("edge",new Ge(i,4)),s?Yn(c,s):c.computeVertexNormals();const u=new rt(c,wf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),u.receiveShadow=!0,u}const jt=.06,Ka={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},kf={beach:jt+.001,estate:jt-.02,field:jt-.002,grass:jt,park:jt+.002,wood:jt+.004,water:jt+.006};function Kn([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[l,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<l+(r-l)*(t-f)/(n-f)&&(o=!o)}return o}function en([e,t],s,o,i=!0){for(let a=i?0:1,l=i?s.length-1:0;a<s.length;l=a++){const[f,r]=s[l],n=s[a][0]-f,c=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*c)/(n*n+c*c||1)));if((e-f-n*u)**2+(t-r-c*u)**2<o*o)return!0}return!1}function zo(e,{points:t,holes:s},o){return en(e,t,o)||Kn(e,t)&&!s?.some(i=>i?.length>=3&&Kn(e,i)&&!en(e,i,o))}function _n(e,t,s,o,i,a){if(!s.length)return;const l=new pt;l.setAttribute("position",new Ge(s,3)),l.setAttribute("color",new Ge(o,3)),l.computeVertexNormals();const f=new Xo({vertexColors:!0,roughness:i,side:Nt}),r=new rt(l,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Sf(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>Rt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return Ko.union(...s.map(i=>i.map(a=>a.map(([l,f])=>[o(l),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function zf(e,t,s,o){const{rings:i}=e;if(!Qn(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,l=o/2+.4;try{return Ko.difference(i,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([r,...n])=>Rt({points:r,holes:n},c=>c,2048)).filter(Boolean)}catch{return[]}}const Ut=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Cf(e,t,s=!1){const o=e.points.map(c=>c[0]),i=e.points.map(c=>c[1]),a=s&&e.kind==="wood"?6.5:9,l=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let c=Math.floor(Math.min(...o)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(c*487+u),h=[c+Ut(d)*2*l-l,u+Ut(d+1)*2*l-l];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((c,u)=>Ut(c.seed+31)-Ut(u.seed+31));else if(e.kind==="estate"){for(const c of n)c.rank=Math.sqrt(c.d)+Ut(c.seed+15)*83;yield*n.sort((c,u)=>c.rank-u.rank)}else yield*n.sort((c,u)=>c.d-u.d)}function Af({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:l,level:f,continuous:r=!1}){const n=new rn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const c=(e.forestLots||[]).filter(L=>L?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!c.length)return n;const u=L=>Vt(L,s,o),d=[],h=[],m=[],p=[],g=[],y=[],v=[],b=[],w=[],M=[],z=[],k=[],x=[],S=s*Math.PI/180,C=Math.cos(S),A=Math.sin(S),U=[],j=(e.full?.land||e.land||[]).filter(L=>L.kind==="water"&&L.points?.length),D=Sf(e.land||[]).sort((L,I)=>Ne(L,o,!0)-Ne(I,o,!0)),P=(e.estates||[]).filter(L=>L.points.length<=512).sort((L,I)=>Ne(L,o,!0)-Ne(I,o,!0)).slice(0,20).map(L=>({...L,kind:"estate"}));for(const L of[...D,...(e.land||[]).filter(I=>I.kind!=="park"),...P]){if(l&&L.kind==="beach"||!Object.hasOwn(Ka,L.kind)||!L.points?.length)continue;const I=Rt(L,u,2048);if(!I)continue;const ee=L.kind==="water"&&L.ocean===!0,ie=zf(I,ee?"ocean":L.kind,i,a);if(ee&&v.push(L),r&&L.kind==="wood"&&e.coverGrid?.some(Q=>L.points.every(([V,T])=>V>=Q.west-.01&&V<=Q.east+.01&&T>=Q.south-.01&&T<=Q.north+.01))){ie.length&&U.push(L);continue}if(!ie.length)continue;const ve=L.kind==="water",_=new Be(Ka[L.kind]),oe=kf[L.kind],E=L.kind==="field"?L.rowNormal??Js(L.points):null;for(const{rings:Q,faces:V}of ie){const T=Q.flat();for(const[F,K,$]of V)for(const ae of[F,$,K]){const[ue,se]=T[ae];if(ee){g.push(ue,oe,se),y.push(o[0]-C*ue-A*se,o[1]+A*ue-C*se);continue}if(L.kind==="beach"){m.push(ue,oe,se),p.push(_.r,_.g,_.b);continue}if(ve&&L.channel){k.push(ue,oe,se),x.push(_.r,_.g,_.b);continue}if(!ve){const B=o[0]-C*ue-A*se,G=o[1]+A*ue-C*se;h.push(B,G,L.kind==="estate"?-1:E?2:L.kind==="wood"?1:0),d.push(E?B*E[0]+G*E[1]:0)}(ve?M:b).push(ue,oe,se),(ve?z:w).push(_.r,_.g,_.b)}}(L.kind==="wood"||L.kind==="park"||L.kind==="estate")&&U.push(L)}for(const L of c)U.push(L);const O=()=>{_n(n,"지도 녹지",b,w,.96);const L=n.getObjectByName("지도 녹지");return L&&L.geometry.setAttribute("cover",new Ge(h,3)),L&&L.geometry.setAttribute("rowPhase",new Ge(d,1)),ks(n,L)};if(_n(n,"지도 수면",M,z,.34),_n(n,"지도 수로",k,x,.34),m.length){_n(n,"지도 해변",m,p,1);const L=n.children.at(-1).material;L.onBeforeCompile=I=>{I.vertexShader=`varying vec2 sandPoint;
`+I.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),I.fragmentShader=`varying vec2 sandPoint;
`+I.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const L=new pt;L.setAttribute("position",new Ge(g,3)),L.setAttribute("uv",new Ge(y,2));const I=new rt(L,Mi(n,v,l));I.name="지도 바다 · 해안선",I.userData.siteBackdrop=I.userData.__noGtao=!0,n.add(I)}if(!U.length)return O(),n;const N=new Set,q=Lo(),W=Lo(),X=e.full||e,Y=t.map(L=>({points:[L.a,L.b],radius:L.width/2})),J=(e.buildings||[]).filter(L=>L.residential&&L.sign&&L.height>=18),re=[...X.buildings||[],...e.extra||[]],pe=(X.land||[]).filter(L=>L.points?.length);let le=0;const we=!!(r||c.length),ge=we?220:96;let ce=U.filter(L=>L.kind==="wood").length;for(const L of U){const I=L.kind==="estate",ee=L.kind==="park",ie=ee?48:I?96:ge;let ve=ie;if(L.kind==="wood"&&(ve=N.size+Math.ceil((ie-N.size)/Math.max(1,ce)),ce--),!(N.size>=ve))for(const{p:_,seed:oe}of Cf(L,o,we)){if(N.size>=ve)break;const E=ee?1.68+Ut(oe+2)*1.2:I?1.72+Ut(oe+2)*1.28:1.8+Ut(oe+2)*1.55;if(I){if(le>=48)break;if(!J.some(T=>{const F=Ne(T,_,!0);return F>16&&F<361})||pe.some(T=>zo(_,T,E)))continue}if(N.has(oe)||!Kn(_,L.points)||en(_,L.points,E)||L.holes?.some(T=>Kn(_,T)||en(_,T,E))||j.some(T=>zo(_,T,E))||re.some(T=>zo(_,T,E))||Y.some(T=>en(_,T.points,T.radius+(I?E:.4),!1))||X.roads?.some(T=>en(_,T.points,E+(T.width||5)/2+.5,!1)))continue;const[Q,V]=u(_);if(!(Math.abs(Q)<i/2+E+1&&Math.abs(V)<a/2+E+1)){if(N.add(oe),I){le++;const[T,F]=_,K=($,ae)=>{const ue=T+ae*E*Math.cos($),se=F+ae*E*Math.sin($),[B,G]=u([ue,se]);b.push(B,jt-.008,G),w.push(.14,.21,.075),h.push(ue,se,-2-ae),d.push(0)};for(let $=0;$<10;$++)K(0,0),K(($+1)*Math.PI/5,1),K($*Math.PI/5,1)}_o(ee||r&&!I?q:W,Q,V,E,oe,s*Math.PI/180,L.kind==="wood",f?.(Q,V)??0)}}}const ze=O();return Vo(n,"공원 조경 · 위치 추정",q,ze),Vo(n,"수림 표현 · 위치 추정",W,ze),n}const jf=.076;function Uf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const l=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(l,f);if(r>t){t=r;const n=l<0||l===0&&f<0?-1:1;s=l*n/r,o=f*n/r}}return[s,o]}function Ho(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,l]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,l),i=Math.max(i,l);return[t,s,o,i]}function Pf(e,t,s,o,i){const{rings:a}=e,[l,f,r,n]=Ho(a[0]),c=[];if(t>0&&s>0&&Qn(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;c.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);for(const u of i)u.r<=l||u.l>=r||u.t<=f||u.b>=n||c.push(u.rings);if(!c.length)return[e];try{return Ko.difference(a,...c).map(([d,...h])=>Rt({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Bf=`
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
`;function Rf(){const e={value:0},t={value:0},s={value:0},o=new Xo({color:4671820,roughness:.95,side:Nt});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
    `)},o}function Df({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!a.length)return null;const l=[...e.buildings||[],...e.extra||[]],f=[];for(const y of l){if(!y?.points?.length||y.size)continue;const v=Rt(y,t,512);if(!v)continue;const[b,w,M,z]=Ho(v.rings[0]);f.push({rings:v.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const r=[],n=[],c=[];let u=0,d=0;const h=new Set;for(const y of a.slice(0,64)){const v=Rt(y,t,2048);if(!v)continue;const b=v.rings[0],w=Math.abs(Bt(b))/2;if(w<28)continue;const[M,z,k,x]=Ho(b),S=[Math.round((M+k)*2),Math.round((z+x)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,A]=Uf(b),U=-A,j=C,D=1/0,P=-1/0,O=1/0,N=-1/0;for(const[ce,ze]of b){const L=ce*C+ze*A,I=ce*U+ze*j;D=Math.min(D,L),P=Math.max(P,L),O=Math.min(O,I),N=Math.max(N,I)}if(N-O>P-D){[C,A,U,j]=[U,j,-C,-A],D=1/0,P=-1/0,O=1/0,N=-1/0;for(const[ce,ze]of b){const L=ce*C+ze*A,I=ce*U+ze*j;D=Math.min(D,L),P=Math.max(P,L),O=Math.min(O,I),N=Math.max(N,I)}}const q=P-D,W=N-O,X=(D+P)*.5,Y=(O+N)*.5,J=Math.max(0,q*.5-1.05),re=Math.max(0,W*.5-1.05),pe=W>=13.5&&q>=5.5?2:W>=6.2&&q>=5?1:0,le=pe===2?re:pe===1?-re:0,ge=Pf(v,s,o,f,c).filter(ce=>Math.abs(Bt(ce.rings[0]))/2>=18);if(ge.length){c.push({rings:v.rings,l:M,b:z,r:k,t:x}),u++;for(const ce of ge)d+=Math.abs(Bt(ce.rings[0]))/2;for(const ce of ge){const ze=ce.rings.flat();for(const[L,I,ee]of ce.faces)for(const ie of[L,ee,I]){const[ve,_]=ze[ie],oe=ve*C+_*A-X,E=ve*U+_*j-Y;r.push(ve,jf,_),n.push(oe,E,J,le)}}}}if(!r.length)return null;const m=new pt;m.setAttribute("position",new Ge(r,3)),m.setAttribute("parking",new Ge(n,4)),i?Yn(m,i):m.computeVertexNormals();const p=Rf(),g=new rt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function Ff({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:l=!1,wake:f}){const r=_l({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:l}),n=new rn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const c=t*Math.PI/180,u=Math.cos(c),d=Math.sin(c),h=V=>Vt(V,t,s),m=Sl(),p=[],g=ef(f);let y=!1,v=!1;const b=[];function w(){if(g.show(y),v)for(const V of b)V.visible=!1}const M=r?.connected?ki(e,a):null,{visual:z,junctions:k}=Eo(e),x=new Map,S=gf(z,h,o,i,k,x),C=ms(z,h,o,i,s,x,a),A=Af({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:r,continuous:!!r?.connected});if(n.add(A),r)for(const V of A.children)(V.name==="지도 녹지"||V.name==="지도 해변"||V.name==="지도 수로")&&Yn(V.geometry,r);const U=Df({data:z,project:h,w:o,d:i,level:r});U&&n.add(U);const j=new Map,D=[],P=new Map;function O(V){return j.has(V)||j.set(V,{pos:[],rgb:[],attr:[]}),j.get(V)}function N(V,T,F,K,$){for(const ae of[T,F,K])V.pos.push(ae[0],ae[1],ae[2]),V.attr.push(ae[3]||0,ae[4]||0,ae[5]||0,ae[6]||0);for(let ae=0;ae<3;ae++)V.rgb.push($.r,$.g,$.b)}function q(V,T,F,K,$,ae){N(V,T,F,K,ae),N(V,K,$,T,ae)}let W=tf,X=0,Y=0,J=0,re=0,pe=0;const le=e.extra?[...e.buildings,...e.extra]:e.buildings,we=ds(e),ge=Qs(le,e.shops),ce=Tc(e.roads||[],h),ze=[],L=r?.connected?e.distantBuildings:null;let I=0;for(let V=0;V<le.length+(L?.length||0);V++){const T=V>=le.length,F=T?L[V-le.length]:le[V],K=Rt(F,h);if(!K)continue;const{rings:$,faces:ae}=K;if(Qn($[0],o,i,$.slice(1))&&(T||F.size||!mi($,o,i))){!T&&!F.size&&J++;continue}const ue=$[0].reduce(([De,_e],[Oe,We])=>[De+Oe,_e+We],[0,0]),se=ge.get(F),B=se?.length&&!F.residential&&!F.industrial,G=F.estimated&&!F.explicitHeight&&!F.registryHeight&&F.floors&&F.height===F.floors*3,de=F.building==="house"?2.8:F.building==="greenhouse"?3.1:F.building==="barn"?3.8:F.building==="religious"?4.2:F.building==="school"?3.6:B||F.building==="retail"?3.5:3,H=F.industrial&&F.floors===1&&F.estimated&&!F.registryHeight&&!F.explicitHeight?Math.max(6,F.height):G?de*F.floors:Math.min(T?650:400,Math.max(2,Number(F.height)||7)),te=O(T?"skyline":Math.round(Math.atan2(ue[0],ue[1])*12/Math.PI)),he=r?r(ue[0]/$[0].length,ue[1]/$[0].length):0,ne={mesh:{visible:!0},start:te.pos.length/3,rings:$,H:H+he,base:he};(te.parts??=[]).push(ne),T||P.set(F,ne);const ke=$[0],Ce=ke.reduce((De,_e,Oe)=>{const We=ke[(Oe+1)%ke.length];return Math.max(De,Math.hypot(_e[0]-We[0],_e[1]-We[1]))},0),be=Math.abs(Bt($[0]))/2,Se=!!(e?.industrialZones?.length&&F.points?.length&&e.industrialZones.some(De=>Ne(De,F.points[0],!0)===0)),{kind:Me,seed:Ue,pitch:Ve,levels:Ae,ux:Ee,uy:He,shell:$e,roof:ln,accent:Wt,design:vt,hall:tt}=wl(F.points,H,F);ne.use=B?Pe.shop:vr(F,H,{kind:Me,levels:Ae,hall:tt,district:we,area:be,span:Ce,inIndustrialZone:Se});const oo=!!vt||!!F.levels||!!F.sign&&F.residential===!0&&H>=18,{shell:ao,roof:cn}=bl(ne.use,Ue,$e,ln,oo),Ot=T?null:Vc($[0],ce);se&&Ot&&!F.industrial&&!F.residential&&ze.push({...Ot,project:h,base:he,height:H-.23,levels:Ae,shops:se,owner:ne});const Z=new Be(ao),me=new Be(cn),xe=Z.clone().multiplyScalar(.68),Le=$.flat(),Re=Me===4||ne.use===Pe.factory||ne.use===Pe.warehouse||ne.use===Pe.barn,Fe=-Ee*u+He*d,je=-Ee*d-He*u,nt=De=>{const[_e,Oe]=Le[De],We=_e-Le[0][0],et=Oe-Le[0][1];return[_e,H,Oe,(We*Fe+et*je)/(Re?.72:3.6),(-We*je+et*Fe)/5,Re?-2:-1,Ue]},fn=F.estimated!==!1,un=[Pe.house,Pe.factory,Pe.warehouse,Pe.religious,Pe.greenhouse,Pe.barn].includes(ne.use),xt=F.roof!=="flat"&&(F.industrial||F.building||r?.connected&&(tt>0||un))&&!T&&!F.size&&!F.registryHeight&&!F.explicitHeight&&fn&&$.length===1&&(Ae<=2||ne.use===Pe.religious&&Ae<=3)&&Kc(Le,ne.use,H);if(xt){const[De,_e,Oe,We]=[0,1,2,3].map(Ze=>nt((Ze+xt.i)%4)),et=(Ze,Ct)=>Ze.map((Gt,bt)=>bt===1?H+xt.rise:(Gt+Ct[bt])/2),qe=et(De,_e),Xe=et(Oe,We);q(te,De,qe,Xe,We,me),q(te,qe,_e,Oe,Xe,me),ne.H+=xt.rise,ne.roof={block:F,end:te.pos.length/3,original:me};const Ie=Ze=>Ze.slice(0,3);N(te,Ie(De),Ie(_e),Ie(qe),Z),N(te,Ie(Oe),Ie(We),Ie(Xe),Z)}else{for(const[De,_e,Oe]of ae)N(te,nt(De),nt(Oe),nt(_e),me);!T&&!F.size&&(ne.roof={block:F,end:te.pos.length/3,original:me})}const Sn=!T&&F.residential&&H>=18&&$.length===1&&W>0&&af({ring:$[0],H,U:Fe,V:je,shell:Z,roof:me,quad:(...De)=>q(te,...De),budget:W});if(Sn&&(W-=Sn.quads),!T)for(const De of $)p.push({pts:De,H,owner:ne});const Rs=!T&&F.sign?al($[0],Fe,je):null;for(const De of $)for(let _e=0,Oe=De.length-1;_e<De.length;Oe=_e++){const[We,et]=De[Oe],[qe,Xe]=[De[_e][0]-We,De[_e][1]-et],Ie=Math.hypot(qe,Xe);if(Ie<1e-6)continue;const Ze=De===$[0]&&_e===Ot?.i,Ct=ne.use===Pe.factory||ne.use===Pe.warehouse||ne.use===Pe.barn,Gt=ce.length||!tt?Ze:De===$[0]&&qe*Fe+Xe*je<-.8*tt,bt=(F.industrial===!0||["factory","warehouse","barn"].includes(F.building)||(Se||we==="industrial")&&!F.residential&&Ie>=9)&&!F.holes?.length,Dt=(H-.23)/Math.max(1,Ae),At=Ct&&Gt&&!T&&Ie>=6&&H>=3&&(Ae===1&&tt>0||bt&&Ae<=2&&Dt>=2.7),so=Ct?4.6:ne.use===Pe.greenhouse?3.2:ne.use===Pe.shop?3.3:ne.use===Pe.religious?3.8:3.55,ea=T?Math.max(1,Math.round(Ie/Ve)):At?Math.max(Ie>=6?3:1,2*Math.floor(Ie/so/2)+1):ne.use===Pe.house?Ze?Math.min(4,Math.max(1,Math.round(Ie/4.2))):Math.max(1,Math.min(2,Math.floor(Ie/6.5))):Math.max(1,Math.round(Ie/(Ze?so:so*1.4))),zn=At?6+Math.min(.86,4.2/Dt):Me+.1+.8*((Ue+(_e+1)*.61803398875)%1),Cn=(ot,lt,qt)=>[We+ot*qe,lt,et+ot*Xe,ot*ea-(At||Ze&&ne.use===Pe.shop?Math.floor(ea/2):0),lt*Ae/(T?H:H-.23),qt,Ue],Ht=(ot,lt,qt,dn)=>q(te,Cn(0,ot,dn),Cn(1,ot,dn),Cn(1,lt,dn),Cn(0,lt,dn),qt);if(!T&&(F.levels||F.sign&&H>=18)&&De===$[0]){const ot=new Be(Wt??7049602),lt=new Be(10197902),qt=Xn(Ie);if(qt<16&&(!F.housingFloors||Math.abs(qe*Fe+Xe*je)<Ie*.4)){if(Ht(0,3,lt,0),Ht(3,H-.23,Z,0),Rs?.has(_e)){const Ke=n.children.length;g.add(n,ne,F.sign,We,et,qe,Xe,H,vt),n.children.length>Ke&&b.push(n.children[Ke])}const mt=(Ke,ft)=>[We+Ke*qe-Xe*.04/Ie,ft,et+Ke*Xe+qe*.04/Ie],Ye=vt?.stripe??.24,ct=H*(vt?.rise??1)-.23,yt=(Ke,ft,hn,gt,Xt)=>q(te,mt(Ke,hn),mt(ft,hn),mt(ft,gt),mt(Ke,gt),Xt);yt(.025,Ye,3,ct,ot),vt&&(yt(Ye+.01,Ye+.027,3,H-.23,xe),yt(.86,.98,3,Math.min(.39*H,15),ot),.13*H>3&&yt(Ye+.027,.86,3,Math.min(.13*H,5.5),lt))}else if(qt<6)Ht(0,H-.23,Z,Ie>=2.1?zn:0);else{const mt=Math.max(1,Math.round((Ie+1e-9)/12)),Ye=(ct,yt,Ke,ft)=>[We+ct*qe-Ke*Xe/Ie,yt,et+ct*Xe+Ke*qe/Ie,ct*mt*3,yt*Ae/(H-.23),ft,Ue];for(let ct=0;ct<mt;ct++){const yt=ct/mt,Ke=(ct+1/3)/mt,ft=(ct+1)/mt,hn=(gt,Xt,ta,na,Ds,An)=>q(te,Ye(gt,ta,Xt,An),Ye(na,ta,Xt,An),Ye(na,H-.23,Xt,An),Ye(gt,H-.23,Xt,An),Ds);hn(yt,0,0,Ke,ot,zn),hn(Ke,.57,0,ft,Z,zn);for(const gt of[Ke,ft])q(te,Ye(gt,0,0,0),Ye(gt,0,.57,0),Ye(gt,H-.23,.57,0),Ye(gt,H-.23,0,0),xe);q(te,Ye(Ke,H-.23,0,0),Ye(ft,H-.23,0,0),Ye(ft,H-.23,.57,0),Ye(Ke,H-.23,.57,0),me)}}}else{const ot=F.residential&&H>=18&&Xn(Ie)<=16&&Math.abs(qe*Fe+Xe*je)<.2*Ie,lt=!T&&!ot&&Ie>2&&H>=2.6&&H<3.5&&ne.use!==Pe.other&&(!tt||ne.use===Pe.house||ne.use===Pe.shop||ne.use===Pe.greenhouse||ne.use===Pe.barn);lt&&(ne.low??=[]).push(te.pos.length/3),(Ze||At)&&(ne.front??=[]).push(te.pos.length/3),Ht(0,T?H:H-.23,Z,!ot&&Ie>2&&(H>=3.5||(tt>0||lt)&&!T)?zn:0)}T||(Sn?Ht(H-.23,H+Sn.rise,Z,0):Ht(H-.23,H,xe,0))}if(r){for(let De=ne.start*3+1;De<te.pos.length;De+=3)te.pos[De]+=he;for(const De of $)for(let _e=0;_e<De.length;_e++){const[Oe,We]=De.at(_e-1),[et,qe]=De[_e],Xe=Math.ceil(Math.hypot(et-Oe,qe-We)/(T?16:6));let Ie=Oe,Ze=We;for(let Ct=1;Ct<=Xe;Ct++){const Gt=Ct/Xe,bt=Oe+(et-Oe)*Gt,Dt=We+(qe-We)*Gt,At=Vl(r,Ie,Ze,bt,Dt)-.2;At<he-.2&&q(te,[Ie,At,Ze],[bt,At,Dt],[bt,he,Dt],[Ie,he,Ze],xe),Ie=bt,Ze=Dt}}}ne.end=te.pos.length/3,T?I++:F.size?Y++:X++}const ee=O("roads");for(const V of e.roads){const T=ua(V);let F;for(const K of V.points){const $=h(K);if(F&&Zo(F,$,o/2+T,i/2+T)){V.bridge===!0?pe++:re++;break}F=$}}for(const V of z.roads){const{paving:T,curb:F,margin:K}=m.startRoad(V,ee.pos.length/3),$=V.points.map(h),ae=ua(V);if(V.bridge===!0){bf($,ae,k.get(V),(...B)=>q(ee,...B),p,T);continue}const ue=vs($,ae+K);let se=0;for(let B=1;B<$.length;B++){const[G,de]=$[B-1],[fe,H]=$[B],te=fe-G,he=H-de,ne=Math.hypot(te,he);if(ne<.01)continue;const ke=(be,Se,Me,Ue=0,Ve=0)=>{const Ae=ue[B-1],Ee=ue[B],He=he/ne,$e=-te/ne;return[G+te*be+Se*((Ae?.[0]??He)*(1-be)+(Ee?.[0]??He)*be),Me,de+he*be+Se*((Ae?.[1]??$e)*(1-be)+(Ee?.[1]??$e)*be),Se,se+ne*be,Ue,Ve]},Ce=V.roadClass==="path"?.106:.12;for(const[be,Se,Me]of[[ae+K,.087,F],[ae,Ce,T]]){const Ue=be===ae?ae:0;for(const[Ve,Ae,Ee]of Ue?gs(k.get(V),se,ne):[[0,1,0]])q(ee,ke(Ve,be,Se,Ue,Ee),ke(Ve,-be,Se,Ue,Ee),ke(Ae,-be,Se,Ue,Ee),ke(Ae,be,Se,Ue,Ee),Me);for(const Ve of B===1?[0,1]:[1]){if(ue[B-1+Ve])continue;const Ae=Ee=>[G+te*Ve+be*Math.cos(Ee*Math.PI/6),Se-.009,de+he*Ve+be*Math.sin(Ee*Math.PI/6)];for(let Ee=0;Ee<12;Ee++)N(ee,ke(Ve,0,Se-.009),Ae(Ee),Ae(Ee+1),Me)}}se+=ne}}for(const{line:V,tris:T}of Vr(z.roads,h)){const{paving:F}=m.startRoad({...V,lanes:1,width:3},ee.pos.length/3);for(const[K,$,ae]of T)N(ee,K,$,ae,F)}if(S.length){m.startRoad({surface:"asphalt"},ee.pos.length/3);const V=new Be(15329503);for(const[T,F,K,$]of S)q(ee,T,F,K,$,V)}for(const[V,T]of j){if(!T.pos.length)continue;const F=new pt;if(F.setAttribute("position",new Ge(T.pos,3)),F.setAttribute("color",new Ge(T.rgb,3)),F.computeVertexNormals(),F.setAttribute("street",new Ge(T.attr,4)),V!=="roads"){const $=new Uint8Array(T.pos.length/3);for(const ae of T.parts){$.fill(ae.use,ae.start,ae.end);for(const ue of ae.low||[])$.fill(ae.use+20,ue,ue+6);for(const ue of ae.front||[])$.fill($[ue]+40,ue,ue+6)}F.setAttribute("facadeUse",new $a($,1))}V==="roads"&&(m.bindRoads(F),r&&Yn(F,r));const K=new rt(F,V==="roads"?m.road:m.wall);K.userData.siteBackdrop=!0,K.userData.__noGtao=!0,K.receiveShadow=!0,n.add(K),T.mesh=K,V==="skyline"&&(K.name="원경 건물"),V!=="roads"&&D.push({mesh:K,parts:T.parts,far:V==="skyline",outside:!1})}const ie=Mf(C,h,r);ie&&n.add(ie);const ve=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],_=ht-Math.max(Math.abs(s[0]),Math.abs(s[1]));let oe;const E=ws(p,A.userData.treeShadows);if(E&&r){const V=E.mesh.geometry;E.mesh.geometry=Qo(V,r,!0),V.dispose()}E&&n.add(E.mesh);const Q=Yc(n,ze);return{group:n,shore:M,count:X,distantCount:I,illustrated:Y,omitted:J,cutRoads:re,cutBridges:pe,walls:p,level:r,setAerial(V,T){Jc(D,V?T:null),m.setAerial(V),v=V===!0,w()},baseAt:(V,T,F)=>P.get(V)?.base??r?.(T,F)??0,displayed:V=>!!P.get(V)?.mesh?.visible,lighting(V){A.userData.applyWater?.(V),A.userData.applySeason?.(V),U?.material.userData.apply?.(V),ie?.material.userData.weather(V.weather),m.apply(V),y=V.night;const T=V.sun;E?.paint(V.weather,V.night,T?.dir?{dir:[-T.dir[0],T.dir[1],T.dir[2]]}:T,V.season)},update(V,T=!1){const F=o/2-V.position.x,K=V.position.z-i/2,$=V.position.y;if(!oe||oe.x!==F||oe.z!==K||oe.h!==$||oe.walking!==T){oe={x:F,h:$,z:K,walking:T};let ae=!1;for(const ue of D)if(ue.far){const se=Math.max(Math.hypot(F,K),Math.hypot(o,i)/2)>=_;(se||ue.outside)&&Ga(ue,ve,F,$,K,T),ue.outside=se}else Ga(ue,ve,F,$,K,T)&&(ae=!0);ae&&(Q.sync?.(),E?.refresh())}w()},dispose(){n.removeFromParent(),E?.dispose(),A.removeFromParent();for(const V of A.children)V.geometry.dispose(),V.material.dispose();Q();for(const V of n.children)V.geometry.dispose();U?.material.dispose(),ie?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function If(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,l)=>a!==o.dir[l]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Xf(e,t,s,o){const{scene:i,camera:a,w:l,d:f}=e;let r,n,c,u,d,h;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(j=>j.userData.yardStripe),y=new Set,v={value:null},b=[-.55,.64,.53],w=p?jc(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-f/2)}function x(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(x(),!!c){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const j of y)j.visible=!0;y.clear()}}function C(){if(c){if(n){n.group.visible=!0;for(const D of g)D.visible&&(y.add(D),D.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(c);const j=new Map;for(const{pts:D,owner:P}of n.walls||[])j.has(P)||j.set(P,[]),j.get(P).push(D.map(([O,N])=>[l/2-O,f/2+N]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),r.apply({...c,mapped:!!n}),v.value=c.sun?.dir||b,n?.level&&!h&&(h=Nl(i,n.level,{...c,w:l,d:f,groundSun:v,grain:r.grain,shore:n.shore})),h){const j=n.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:f/2,radius:D,height(P,O){const N=l/2-P,q=O-f/2,W=D/Math.max(D,Math.hypot(N,q));return j(N*W,q*W)}}}d.apply(c),h?w?.show(c,n,j=>{const D={...c,sun:j};t.siteSun=j?.alt>0?j:null,s(t.siteSun?"현장":"기본"),n.lighting(D),r.relight(),v.value=j?.dir||b}):w?.dispose(),o()}}function A(j,D=!1){if(D&&If(c,j)||!j&&!c)return;if(S(),(!j?.data||c?.data!==j.data||c?.terrain!==j.terrain||c?.bearing!==j.bearing||c?.offset!==j.offset)&&(n?.dispose(),n=null),(!u||!j||c?.terrain!==j.terrain||c?.offset!==j.offset||c?.bearing!==j.bearing||c?.data!==j.data||c?.season!==j.season||c?.weather!==j.weather||c?.night!==j.night)&&(u?.dispose(),u=null),c=t.siteContext=j,!c){w?.dispose(),s("기본");return}try{r??=_c(e),d??=gi(e),j.data&&!n&&(n=Ff({...j,w:l,d:f,connected:p,wake:o}),i.add(n.group)),j.terrain&&!u&&(u=Si({...j,w:l,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(O){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,c=t.siteContext=null,s("기본"),O}}function U(){S(),w?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,c=null}return t.siteContext&&A(t.siteContext),{beforeFrame(j){return z=j,o(),()=>{z===j&&(z=null)}},apply:A,suspend:S,resume:C,dispose:U,active:()=>!!c,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,D)=>!!n?.group.visible&&Wi(e,t,j,D,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!c))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const D=M&&a.near===M.near?M.base:a.near,P=a.position.y-(k()?.ground??0),O=Math.max(D,Math.min(12,P/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),M={base:D,near:O})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ai(e.renderer.domElement,a,c.bearing),Ni(e,c,n,t.fp?.on||t.fp?.trans),!!r.update()||!!j}}}const Vn=(e,t,s)=>Math.max(t,Math.min(s,e));function Ef({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const l=k=>Vt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=vi(k,l);if(!x||Qn(x[0],o,i,x.slice(1)))continue;const S=Math.sqrt(Ne(k,s,!0)),C=Vn(k.height||5,2,400);let A=0,U=0;for(const j of x[0])A+=j[0],U+=j[1];f.push({distance:S,height:C,angle:Math.atan2(A,U)})}f.sort((k,x)=>k.distance-x.distance);const r=e.roads.map(k=>Math.sqrt(Ne(k,s,!1))).sort((k,x)=>k-x),n=Math.max(o,i),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),d=c[0]?.distance||0,h=r.length?Math.min(r[0]+9,c.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(c.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let k=0;k<12;k++){const x=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const A=Math.cos(x-C.angle);S+=(A>.65?-3:-A)/(1+C.distance/50)}S>g&&(g=S,p=x)}const y=Jn({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),v=y.filter((k,x)=>y.findIndex(S=>S.name===k.name)===x).slice(0,3);let b=m;if(v.length){let k=0,x=0;for(const S of v){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,x+=C*S.z/S.distance,b=Math.max(b,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,x)>.45&&(p=Math.atan2(-k,-x))}const w=v.length&&e.extra?.length?1.06:Vn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/Vn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Vn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Yf(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:l,span:f,vx9:r,vy9:n}=Ef(e,t,s,o.aspect),c={rx:a,ry:-l,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(c))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...c,dk9:Math.max(1.5,f/d)})}export{qf as Controls,Yf as moveOverview,Xf as siteView};
