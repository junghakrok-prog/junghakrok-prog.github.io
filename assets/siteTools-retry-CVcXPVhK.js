const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-BgVb8PEj.js","./vendor-three-CKwYLB-a.js"])))=>i.map(i=>d[i]);
import{d as Ce,bT as $t,j as D,cD as Ro,cG as Xs,e as Ys,r as Ks,_ as $s}from"./index-DzUHdIgw.js";import{V as Je,al as Zs,I as Do,D as mn,y as Qt,L as Lt,B as Mt,F as Ye,ay as Zt,x as en,M as dt,f as Le,az as os,m as so,t as Qo,r as hn,s as ea,R as Bn,aA as as,ah as gn,b as Tt,J as vn,X as Fo,aw as ss,ao as cn,ap as ta,O as Js,o as Qs,aB as po,aC as mo,aD as ei,W as is,w as ca,k as ti,aE as ni,S as Rn,a9 as rs,n as io,ar as fa,aF as oi,aG as ua,C as ai,aH as si,T as ii,a5 as ls,aI as ri,a2 as li,aJ as ci}from"./vendor-three-CKwYLB-a.js";import{n as ro,f as fi,s as Mn,l as da,t as Wt,a as Ot,b as cs,c as ui,i as lo,d as di}from"./siteSources-retry-xsLsHeB_.js";import{bM as hi,bN as In,bO as pi,bP as go,bQ as mi,bR as gi,bS as fs,bT as us,bU as ha,bV as vi,bW as xi,bX as bi,bY as yi,bZ as ds,b_ as pa,b$ as wi,c0 as ma,c1 as Mi,c2 as ki,c3 as Si,c4 as zi,c5 as Ci,c6 as na,c7 as He,c8 as wt,c9 as Jt,ca as Ai,cb as ga,cc as oa,cd as co,ce as ji,cf as va,cg as Ui,ch as Pi}from"./usePreviewWarm-6_KOFPVb.js";import{l as vo,a as Bi,b as Ri,h as hs,s as Di,c as Fi,d as At,e as Ii,m as Ei,t as Li}from"./siteEnvironment-retry-CVhYd49-.js";import{b as xa}from"./siteLocator-retry-CO_iNDRm.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-B-zVaO3F.js";function _i(e,t,s){const o=e*Math.PI/180,i=Math.sin(o),a=Math.cos(o);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const $n=new WeakMap;function ps(e,t){e.style.setProperty("--north",t+"deg")}function Vi(e,t){const s=$n.get(e)||{};return s.node=t,$n.set(e,s),s.angle!=null&&ps(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Ni(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,i=Math.round(_i(s,o[0],o[2])*10)/10;let a=$n.get(e);a||$n.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&ps(a.node,i))}const dn=new WeakMap,ct=new Je,Ti=135;function Wi(e,t=!1,s=!1){return s?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Oi(e,t,s=!1){return s?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Gi(e){const t=dn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function ba(e){const t=dn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Hi(e,t,s={}){const o={host:t,expanded:null,onExpand:s.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};dn.set(e,o);let i=null;const a=u=>{o.expanded!==u&&(o.expanded=u,o.signature="",o.nodeSizes.clear(),o.onExpand?.(u))},c=(u,d)=>{for(let h=o.visibleRects.length-1;h>=0;h--){const m=o.visibleRects[h];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&d>=m.top-6&&d<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},r=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},n=u=>{const d=i;if(i=null,!d||d.id!==u.pointerId||u.timeStamp-d.t>500||o.host?.hidden)return;const h=c(u.clientX,u.clientY);h?(a(o.expanded===h?null:h),u.stopImmediatePropagation?.(),u.stopPropagation?.()):o.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",r,{capture:!0,passive:!0}),e.addEventListener("pointerup",n,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",r,!0),e.removeEventListener("pointerup",n,!0),e.removeEventListener("pointercancel",l,!0)),dn.get(e)===o&&dn.delete(e)}}function qi(e,t,s,o,i=16){const a=new Set,c=[];for(const f of e){const{name:r,half:n}=f;let{x:l,y:u}=f;const d=f.boxH??30,h=f.gapY??(f.boxH!=null?Math.max(22,d+4):34),m=r.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>s+24)continue;const p=Math.min(n+6,t/2),g=Math.max(t-n-6,t/2),y=Math.min(Math.max(28,d+2),s-6);l=Math.max(p,Math.min(g,l)),u=Math.max(y,Math.min(s-6,u))}else if(l<n+5||l>t-n-5||u<Math.max(28,d+2)||u>s-6||o.some(([p,g,y,v])=>l+n>p&&l-n<y&&u>g&&u-d<v))continue;if(!c.some(p=>Math.abs(l-p.x)<n+p.half+6&&Math.abs(u-p.y)<Math.max(h,p.gapY??34))&&(c.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(m),c.length>=i))break}}return c}function Xi([e,t,s],[o,i,a],c){const f=o-e,r=a-s;if(i<.75*Math.hypot(f,r))return!0;for(const{pts:n,H:l,owner:u}of c){const d=u?.H??l;if(d<=Math.min(t,i)||!u?.mesh?.visible)continue;let[h,m]=n.at(-1);for(const[p,g]of n){const y=p-h,v=g-m,b=f*v-r*y;if(Math.abs(b)>1e-8){const w=((h-e)*v-(m-s)*y)/b;if(w>0&&w<1&&t+w*(i-t)<d){const M=((h-e)*r-(m-s)*f)/b;if(M>=0&&M<=1)return!0}}h=p,m=g}}return!1}function Yi(e,t,s){const[o,i,a,c]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,i-4,a+4,c+4]}function Ki(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-c)*(s-f)/(n-f)+c&&(o=!o)}return o}const ya=new WeakMap;function $i(e){let t=ya.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[s,o]of e.pts)t[0]=Math.min(t[0],s),t[1]=Math.min(t[1],o),t[2]=Math.max(t[2],s),t[3]=Math.max(t[3],o);ya.set(e,t)}return t}function Zi([e,t,s],[o,i,a],c,f=2.5){const r=o-e,n=a-s,l=Math.hypot(r,n);if(l<4)return!1;const u=Math.min(e,o),d=Math.max(e,o),h=Math.min(s,a),m=Math.max(s,a);for(const p of c||[]){const{pts:g,H:y,owner:v}=p,[b,w,M,z]=$i(p);if(M<u||b>d||z<h||w>m)continue;const k=v?.H??y;if(k<=Math.min(t,i)||v?.mesh?.visible===!1||Ki(g,e,s))continue;let[x,S]=g.at(-1);for(const[C,j]of g){const P=C-x,A=j-S,E=r*A-n*P;if(Math.abs(E)>1e-8){const R=((x-e)*A-(S-s)*P)/E;if(R*l>f&&R<.98&&t+R*(i-t)<k){const O=((x-e)*n-(S-s)*r)/E;if(O>=0&&O<=1)return!0}}x=C,S=j}}return!1}function Ji([e,t,s],[o,i,a],c,f,r){let n=.01,l=.99;const u=[[e,o,0,c],[t,i,0,f],[s,a,0,r]];for(const[d,h,m,p]of u){const g=h-d;if(Math.abs(g)<1e-8){if(d<=m||d>=p)return!1;continue}let y=(m-d)/g,v=(p-d)/g;if(y>v&&([y,v]=[v,y]),n=Math.max(n,y),l=Math.min(l,v),n>=l)return!1}return!0}function Qi(e,t,s,o,i,a,c){let f=1/0,r=1/0,n=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const M of[0,o])for(const z of[0,s]){if(ct.set(w,M,z).project(e),ct.z<-1||ct.z>1)continue;u++;const k=(ct.x+1)*i/2,x=(1-ct.y)*a/2;f=Math.min(f,k),n=Math.max(n,k),r=Math.min(r,x),l=Math.max(l,x)}ct.set(t/2,Math.min(2,o*.5),s/2).project(e);const d=(ct.x+1)*i/2,h=(1-ct.y)*a/2;if(u<4||!Number.isFinite(f))return[d-24/c,h-22/c,d+24/c,h+20/c];const m=i*.46,p=a*.44,g=Math.min(m,Math.max(44/c,n-f+14/c)),y=Math.min(p,Math.max(40/c,l-r+12/c)),v=(f+n)/2,b=(r+l)/2;return[v-g/2,b-y/2,v+g/2,b+y/2]}function er({renderer:e,camera:t,w:s,d:o,h:i,scene:a},c,f,r){const n=e.domElement,l=dn.get(n);if(!l)return;const{host:u}=l,d=!!r;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const h=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(d?1:0)+"|"+(l.expanded||"");if(l.signature===h&&l.layout===f&&l.width===n.width&&l.height===n.height)return;l.layout!==f&&(l.places=ro(c,s,o),l.nodeSizes.clear()),(l.width!==n.width||l.height!==n.height)&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:h,width:n.width,height:n.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const y=u.getBoundingClientRect(),v=!!globalThis.__rot90,b=y[v?"height":"width"]/p||1,w=[...u.children],M=new Map;for(const _ of w){const V=_.dataset?.place;V&&M.set(V,_)}const z=[],k=a?.userData?.__neoBounds?.topH||i||5;d||z.push(Qi(t,s,o,k,p,g,b));const x=u.parentElement?.querySelector?.(".ns-stamp");x&&x.offsetWidth>0&&z.push([x.offsetLeft-6,x.offsetTop-5,x.offsetLeft+x.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/b)],[0,g-42/b,p,g]);const S=typeof performance<"u"?performance.now():0;if(!l.blockedCache||S-l.blockedAt>220){const _=[],Y=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],Q=(y.width||p)*.85,ve=(y.height||g)*.85,me=new Set,fe=Ae=>{if(!Ae||me.has(Ae)||Ae===u||Ae===n||Ae===x||Ae.contains?.(u)||Ae.contains?.(n))return;me.add(Ae);const Me=Ae.getBoundingClientRect?.();Me&&Me.width>0&&Me.height>0&&(Me.width<Q||Me.height<ve)&&_.push(Yi(y,Me,v))};for(const Ae of Y)fe(Ae);for(const Ae of[n?.parentElement,n?.parentElement?.parentElement])for(const Me of Ae?.children||[]){const ce=Me.getBoundingClientRect?.();ce&&ce.width>0&&ce.height>0&&ce.width<(y.width||p)*.55&&ce.height<(y.height||g)*.35&&fe(Me)}l.blockedCache=_,l.blockedAt=S}const C=[...z.map(_=>_.map(V=>V*b)),...l.blockedCache],j=[s/2-t.position.x,t.position.y,t.position.z-o/2],P=[t.position.x,t.position.y,t.position.z],A=l.expanded?[...l.places.filter(_=>_.name===l.expanded),...l.places.filter(_=>_.name!==l.expanded)]:l.places,E=[];for(const _ of A){if(d&&_.kind==="road")continue;const V=f.baseAt?.(_.block,_.x,_.z)??0;if(_.kind==="road"&&Xi([_.x,V+1,_.z],j,f.walls)||_.block&&!f.displayed(_.block))continue;const Y=M.get(_.name);if(!Y)continue;let Q=l.nodeSizes.get(Y);Q||(Q={w:Y.offsetWidth||64,h:Y.offsetHeight||26},l.nodeSizes.set(Y,Q));const ve=l.expanded===_.name,me=d?[Math.min(Math.max(_.height*.45,3.8),8.5),Math.max(3.6,_.height+1)]:_.height>14?[_.height+1.2,_.height*.55,_.height*.25]:[_.height>0?_.height+(_.kind==="park"?4:1.2):_.kind==="park"?4:_.kind==="road"?1:3.5];for(const[fe,Ae]of[[_.x,_.z],..._.near?[_.near]:[]]){const Me=s/2-fe,ce=o/2+Ae;for(const Ue of me){const se=Ue+V,G=Math.hypot(Me-t.position.x,se-t.position.y,ce-t.position.z);if(d&&G>Ti||(d||t.position.y<k+6)&&Ji(P,[Me,se,ce],s,k,o)||(ct.set(Me,se,ce).project(t),ct.z>1||ct.z<-1))continue;const I=(1+ct.x)*p/2,ne=(1-ct.y)*g/2;if(!ve&&(I<0||I>p||ne<0||ne>g)||Zi([fe,se,Ae],j,f.walls,d?2.5:15))continue;const Se=_.kind==="road"?1:Wi(G,d,ve),N=Q.w*b*Se/2,ye=Q.h*b*Se;E.push({..._,node:Y,x:I*b,y:ne*b,half:N,boxH:ye,scaleFactor:Se,camDist:G,expanded:ve})}}}const R=Oi(p*b,g*b,d),O=qi(E,p*b,g*b,C,R),X=new Map;for(const _ of O)X.set(_.node,_);const L=[];for(const _ of w){const V=X.get(_);if(!V){_.style.visibility="hidden";continue}_.style.visibility="visible";const Y=Math.round(V.x/b*2)/2,Q=Math.round(V.y/b*2)/2,ve=V.scaleFactor??1;_.style.transform=ve===1?`translate(${Y}px,${Q}px) translate(-50%, -100%)`:`translate(${Y}px,${Q}px) translate(-50%, -100%) scale(${ve})`;const me=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(_.style.opacity=me===1?"":String(me),!v&&Number.isFinite(y.left)&&Number.isFinite(y.top))L.push({name:V.name,kind:V.kind,left:y.left+V.x-V.half,right:y.left+V.x+V.half,top:y.top+V.y-V.boxH,bottom:y.top+V.y});else if(v&&typeof _.getBoundingClientRect=="function"){const fe=_.getBoundingClientRect();L.push({name:V.name,kind:V.kind,left:fe.left,right:fe.right,top:fe.top,bottom:fe.bottom})}}l.visibleRects=L}function tr({camera:e,renderer:t,w:s,d:o,h:i,scene:a,canApproach:c},f,r,n,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:d,width:h,height:m}=t.domElement.getBoundingClientRect();if(!(h>0&&m>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,g=new Je;let y=1/0,v=-1/0,b=1/0,w=-1/0;for(const k of[0,s])for(const x of[0,p])for(const S of[0,o]){if(g.set(k,x,S).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+h*(1+(l?g.y:g.x))/2,j=d+m*(1+(l?g.x:-g.y))/2;y=Math.min(y,C),v=Math.max(v,C),b=Math.min(b,j),w=Math.max(w,j)}if(v-y>h*.46||w-b>m*.46)return!1;const M=(r-(y+v)/2)/Math.max(22,(v-y)*.55),z=(n-(b+w)/2)/Math.max(22,(w-b)*.55);return M*M+z*z<=1&&c?.(r,n)!==!1}function nr(e,t,s){let o;const i=()=>{o=null};function a(n){if(i(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const l=t();!l||n.target!==l.element||!l.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:l,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function c(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&i()}function f(n){c(n);const l=o;if(i(),!l||!n.isPrimary||n.button!==0||n.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&n.target===u.element&&u.site.onBuilding(n.clientX,n.clientY)&&s(u)&&u.site.finishBuildingTap()}const r={pointerdown:a,pointermove:c,pointerup:f,pointercancel:i,wheel:i,blur:n=>{n.target===e&&i()},resize:i};for(const[n,l]of Object.entries(r))e.addEventListener(n,l,{capture:!0,passive:!0});return()=>{i();for(const[n,l]of Object.entries(r))e.removeEventListener(n,l,!0)}}const or={spring:"04",summer:"07",autumn:"10",winter:"01"},ar=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function an(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:i,day:a,bearing:c,forecast:f}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+or[i]+"-15",n=a==="now"?s.slice(11,16):a,l=d=>hi({...o,date:r,time:d,bearing:c});let u=l(n>"17:00"?"17:00":n);return u&&u.alt<=0&&n<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?ar(+r.slice(5,7)):i,weather:f?.weather||e.weather}}function sr(e,t,s,o=globalThis){let i=!1,a,c,f;const r=()=>{i||(i=!0,a?.(),c!==void 0&&o.clearTimeout(c),t=s=a=c=f=null)},n=l=>{if(i)return;const u=s;r(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||o.document?.hidden)return n(l);f=l,l.detail.then(d=>{i||n({...f,...d,detail:null})}),a=u.beforeFrame(()=>n(f)),c=o.setTimeout(()=>n(f),100)}),r}const ir={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function rr(e,t,s,o,i){const a=e[t-1],c=e[t];let f=a[0]+s*(c[0]-a[0]),r=a[1]+s*(c[1]-a[1]),n=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&n<o;l+=i){const[u,d]=e[l],h=Math.hypot(u-f,d-r);if(!h)continue;const m=Math.min(o-n,h);f+=(u-f)*m/h,r+=(d-r)*m/h,n+=m}return{x:f,y:r,length:n}}function lr({road:e,index:t,along:s,len:o},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=m=>rr(e.points,t,s/o,50,m),c=a(-1),f=a(1),r=c.length+f.length,n=f.x-c.x,l=f.y-c.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(n,l)<.9*r)return;const u=i.elevation(f.x,f.y)-i.elevation(c.x,c.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,r*.035))return;const d=Math.atan2(n*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(d)+8)%8]+"쪽 오르막 추정"}function cr(e,t,s){const o=fi(e,t);if(!o)return"";const i=o.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",ir[i.surface],i.lanes&&i.lanes+"차로",a,lr(o,s)].filter(Boolean).join(" · ")}const fr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Zn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ft=[0,0];function Jn(e,t){return D.jsxs(D.Fragment,{children:[e&&D.jsxs("span",{children:[D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&D.jsxs("span",{children:[D.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",D.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ur({shown:e,children:t,overlap:s,canvas:o}){const[i,a]=Ce.useState(!1);Ce.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const c=Ce.useRef(null);$t.useLayoutEffect(()=>{const n=c.current.closest(".ns-stamp"),l=n.parentElement,d=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!d)return;const h=()=>{const p=l.getBoundingClientRect(),g=d.getBoundingClientRect().top;if(!p.height)return;const y=(p.bottom-g+8)*l.offsetHeight/p.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},m=new ResizeObserver(h);return m.observe(l),m.observe(d),h(),()=>m.disconnect()},[o]),Ce.useEffect(()=>{const n=c.current;let l;const u=()=>{clearTimeout(l),n.open&&(l=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",u),()=>{clearTimeout(l),n.removeEventListener("toggle",u)}},[]),Ce.useEffect(()=>{function n(l){const u=c.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return D.jsx("div",{className:"ns-origin",children:D.jsxs("details",{ref:c,className:s?"ns-attention":void 0,children:[D.jsx("summary",{"aria-label":r,title:r,children:"ⓘ"}),D.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&D.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),D.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Zn[e.forecast.weather]:Zn[e.weather]+" 예시"]}),t,D.jsx("strong",{children:"자료 출처"}),D.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",D.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",D.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&D.jsxs("span",{children:[D.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",D.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&D.jsx(ds,{}),e.osm&&!f&&D.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Jn(f,e.forecast),e.terrain?.partial&&D.jsx("span",{children:"지형 일부 누락"}),e.terrain&&D.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function dr({canvas:e,action:t,onPress:s}){const o=Ce.useRef(null),[i,a]=Ce.useState(null);return $t.useLayoutEffect(()=>{const c=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(c.querySelector(".ns-dial-slot"));f();const r=new MutationObserver(f);return r.observe(c,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),$t.useLayoutEffect(()=>i?Vi(e,o.current):void 0,[e,i]),i&&Ro.createPortal(D.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:c=>c.stopPropagation(),onClick:s,children:D.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((c,f)=>D.jsx("b",{style:{"--turn":f*90+"deg"},children:D.jsx("i",{children:c})},c)),D.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[D.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),D.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function hr({category:e}){switch(e){case"station":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),D.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),D.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return D.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[D.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),D.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return D.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:D.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function pr({canvas:e,state:t,dimensions:s,onWake:o}){const i=Ce.useRef(null),[a,c]=Ce.useState(null),f=a?.data===t?.data?a?.name:null,r=Ce.useRef(t?.data),n=Ce.useRef(o);$t.useLayoutEffect(()=>{r.current=t?.data,n.current=o}),$t.useLayoutEffect(()=>Hi(e,i.current,{onExpand:d=>c(d?{data:r.current,name:d}:null)}),[e]),Ys(!!f,()=>{ba(e),c(null)},{esc:!0}),$t.useLayoutEffect(()=>{f||ba(e),Gi(e),n.current?.()},[e,f,t,s]);const l=Ce.useMemo(()=>ro(t,...s),[t,s]),u=Ce.useMemo(()=>l.filter((d,h)=>l.findIndex(m=>m.name===d.name)===h),[l]);return D.jsx("div",{className:"ns-places",ref:i,children:u.map(d=>{const h=d.kind==="road",m=!h&&f===d.name;return D.jsx("span",{"data-place":d.name,"data-kind":d.kind,"data-cat":d.category,"data-expanded":m?"true":void 0,children:h?d.name:D.jsxs(D.Fragment,{children:[D.jsx(hr,{category:d.category}),D.jsx("em",{className:"ns-place-name",children:m?d.name:d.shortName||d.name}),m?D.jsxs("small",{children:[d.categoryLabel,d.range?" · "+d.range:""]}):!d.truncated&&d.range?D.jsx("small",{children:d.range}):null]})},d.name)})})}function mr({data:e,offset:t,setOffset:s,bearing:o,dimensions:i,addressPin:a}){const[c,f]=i,r=Ce.useMemo(()=>fs(e,o,t,c,f),[e,o,t,c,f]),n=Ce.useMemo(()=>us(e,a,t),[e,a,t]),l=zi(e),u=e.roads.filter(v=>v.bridge),[d,h]=Ce.useState(null),m=Ci(e,o,t,c,f),p=v=>v.map(([b,w])=>b+","+-w).join(" "),g=Ce.useRef(null),y=v=>{const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(na(e,w))return h(e);h(null),s(w)};return D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"ns-plan",children:[D.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:v,east:b,north:w,south:M},z)=>D.jsx("rect",{x:v,y:-w,width:b-v,height:w-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((v,b)=>D.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((v,b)=>!v.bridge&&D.jsx("polyline",{points:p(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&D.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,b)=>D.jsx("polyline",{points:p(v.points),strokeWidth:v.width+1.8,stroke:xa.edge},"edge"+b)),u.map((v,b)=>D.jsx("polyline",{"data-bridge":"",points:p(v.points),strokeWidth:v.width,stroke:xa.deck},"deck"+b))]}),e.buildings.map((v,b)=>D.jsx("path",{d:[v.points,...v.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),D.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[D.jsx("rect",{x:-c/2,y:-f/2,width:c,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),D.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),D.jsx("circle",{r:"2",fill:"white"})]}),D.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[D.jsx("text",{x:"110",y:"-69",children:"↑ N"}),D.jsx("text",{x:"-120",y:"70",children:"50 m"}),D.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),D.jsx("div",{className:"ns-credit",children:Jn(!0,!1)})]}),(r.building||r.road||r.bridge)&&D.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&D.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),D.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&D.jsxs("small",{className:"ns-coverage",role:"status",children:[d===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&D.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),D.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),D.jsxs("div",{className:"nr-row",children:[D.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),D.jsx("button",{type:"button",onClick:()=>{h(null),s(ft)},children:"중심 복원"})]})]})}function au({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:i,api:a,active:c,hidden:f,close:r,clearRef:n,onLight:l,photoMode:u}){const[d,h]=Ce.useState(""),[m,p]=Ce.useState([]),[g,y]=Ce.useState(In),v=!!g.city&&!d.trim(),b=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=Ce.useRef(null);Ce.useEffect(()=>()=>w.current?.abort(),[c,o]);const[M,z]=Ce.useState(null),[k,x]=Ce.useState(null),[S,C]=Ce.useState(ft),[j,P]=Ce.useState(null),A=Ce.useMemo(()=>pi(k,S),[k,S]),[E,R]=Ce.useState("now"),[O,X]=Ce.useState("now"),[L,_]=Ce.useState("clear"),[V,Y]=Ce.useState(null),[Q,ve]=Ce.useState(!0),me=Ce.useMemo(()=>Mn(A,S,V),[A,S,V]),fe=me??V??180,Ae=Ce.useMemo(()=>cr(A,S,M),[A,S,M]),[Me,ce]=Ce.useState(null),[Ue,se]=Ce.useState(""),[G,I]=Ce.useState(""),[ne,Se]=Ce.useState(null),[N,ye]=Ce.useState(null),[be,Pe]=Ce.useState(null),T=Ce.useRef(null),ee=Ce.useRef(null),H=Ce.useRef(null),[le,ue]=Ce.useState(!1);$t.useImperativeHandle(t,()=>W);function F(Z,pe=N){const we=Z.read();Z.overview(pe)&&(H.current||(H.current=we),ue(!0))}function q(Z){return!H.current||!Z?.move(H.current)?!1:(H.current=null,ue(!1),!0)}Ce.useEffect(()=>{if(!(!le||f||u||!N?.data))return nr(window,()=>a.current?.review,q)},[a,le,f,u,N?.data]);const ie=()=>a.current?.review,xe=go.address||!!o,te=()=>{w.current?.abort(),T.current?.abort(),T.current=null,I("")};function re(){q(ie()),te(),ye(null),Pe(null),ie()?.site.apply(null)}Ce.useEffect(()=>{if(!N?.data)return;const Z=a.current?.review?.element;if(!Z)return;const pe=()=>{const we=a.current?.review;we?.element===Z&&Pe(we.site.summary())};return Z.addEventListener("neo-site-layout",pe),pe(),()=>Z.removeEventListener("neo-site-layout",pe)},[a,N?.data]),Ce.useEffect(()=>{n.current=re}),Ce.useEffect(()=>{u&&q(a.current?.review)},[a,u]),Ce.useEffect(()=>()=>{n.current=null,T.current?.abort()},[n]);function U(Z){B(),h(Z),w.current=wi(Z,g,o,pe=>{!pe[0].exact&&(!pe[0].regional||pe[0].lot)&&p(pe)})}function B(){re(),Y(null),P(null),p([]),x(null),z(null),C(ft),ce(null),se("")}function $(Z){B(),P(Z),g.province||h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6))}async function K(Z,pe){te();const we=new AbortController;T.current=we,I(Z),se("");try{const Te=await pe(we.signal);we.signal.aborted||Te()}catch(Te){we.signal.aborted||se(Te instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Te.message||"지금은 불러올 수 없습니다.")}finally{T.current===we&&te()}}async function W(Z,pe,we,Te,Ve,Ne){s?.();const Be={...Z,bearing:Mn(Z.data)??180,season:"now",day:"now",offset:ft,weather:"clear"},st=await mi(ie,Ve,rt=>rt.site.apply(an(Be)));if(Ve.aborted||!st)return;const{pin:xn,regional:bn}=Be;(Be.data?.extra?.length||Be.data?.places?.length&&ro(Be,...st.dimensions).some(rt=>rt.kind!=="road"&&rt.distance<100))&&F(st,Be),Ne&&e?.(Ne),y(we),Y(null),C(ft),h(we.province?Te:pe||xn.latitude.toFixed(6)+", "+xn.longitude.toFixed(6)),P({...xn,addressPin:Be.addressPin,regional:bn,osm:Be.osm,officialAddress:Be.officialAddress}),ve(!bn),x(Be.data),z(Be.terrain),ce(Be.forecast),ye(Be),Pe(st.site.summary()),l(st.light()),se(bn?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Be.data?!Be.detail&&!Be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function J(){if(B(),y(In),h(""),!navigator.geolocation)return se("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");K("위치 확인 중",async()=>{const Z=await new Promise((Te,Ve)=>navigator.geolocation.getCurrentPosition(Te,()=>Ve(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),pe=ma(Z.coords.latitude+", "+Z.coords.longitude);if(!pe)throw new Error("국내 위치만 지원합니다.");const we=Mi(pe,Z.coords.accuracy);return()=>{we.exact?(P(we),h(pe.latitude+", "+pe.longitude)):p([we]),se(we.label+" · 지도에서 위치를 확인해 주세요.")}})}function ae(Z){const pe=Z||d;ee.current?.querySelector('input[type="search"]')?.blur();const we=!g.province&&ma(pe,{allowCenter:!1});if(we)return $(we);B(),K("주소 찾는 중",async Te=>{const Ve=await ki(pe,Te,o,g),[Ne]=Ve;if(Ve.length===1&&!Ne.confirmPlace&&!Ne.regional&&!Ne.missingRoads?.length&&(Ne.source!=="Esri_KR"||Ne.singleBuilding)){const Be=await vo(Ne,Te,E==="now"&&O==="now"&&L==="clear",!0,!0);return()=>{P(Ne),x(Be.data),ve(!0),z(Be.terrain),ce(Be.forecast),ke({...Be,offset:ft,bearing:Mn(Be.data)??180,season:E,day:O,weather:L})}}return()=>{p(Ve),Ve.length?Ve[0].warning&&!(Ve[0].lot&&Ve[0].verifyOnMap)?se(Ve[0].warning):Ve[0].regional&&!v&&se("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):se("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function de(Z){Se(null),K("현장 이동 중",async pe=>{const we=await vo(Z,pe,E==="now"&&O==="now"&&L==="clear",!0,!0);return()=>{P(Z),ve(!0),C(ft),x(we.data),z(we.terrain),ce(we.forecast),y(In),p([]),h(Z.label||Z.latitude.toFixed(6)+", "+Z.longitude.toFixed(6)),ke({...we,offset:ft,bearing:V??Mn(we.data)??180,season:E,day:O,weather:L})}})}function ge(){K("주변 지도 읽는 중",async Z=>{const[pe,we]=await Promise.allSettled([Bi(j,Z),Ri(j,{signal:Z})]);if(pe.status==="rejected")throw pe.reason;const Te=pe.value,Ve=[];return Si(Te)?(we.status==="rejected"&&Ve.push("먼 지형은 불러오지 못했습니다."),()=>{x(Te),z(we.value||null),ve(!0),C(ft),S!==ft&&ce(null),se(Ve.join(" "))}):()=>se(Te.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const oe=j&&gi(j,S);function ze(){re(),ce(null),K("예보 확인 중",async Z=>{const pe=await da(oe,{signal:Z,accepted:!0});return()=>{ce(pe),X("now"),R("now")}})}Ce.useEffect(()=>{c||te()},[c]);function je(){if(!j&&(d.trim()||g.province||m.length)){if(!m.length)return ae();const pe=ee.current?.querySelector(".ns-options");pe?.scrollIntoView({block:"nearest"}),pe?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!k&&!Me&&!N)return K("선택한 현장 불러오는 중",async pe=>{const we=await vo(j,pe,j.regional||E==="now"&&O==="now"&&L==="clear",!1,!0);return()=>{x(we.data),ve(!j.regional),z(we.terrain),ce(we.forecast),ke({...we,osm:we.osm||j.osm,offset:ft,bearing:Mn(we.data,ft,V)??V??180,season:E,day:O,weather:L})}});if(Me&&Me.expiresAt<=Date.now())return ce(null),se("예보가 만료되었습니다. 다시 조회해 주세요.");const Z={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:pa(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:oe||{latitude:36.8,longitude:127},bearing:fe,season:E,day:O,weather:L,data:Q?A:null,terrain:Q?M:null,offset:S,forecast:Me};N?.detail&&Z.data&&N.data===Z.data&&N.offset===Z.offset&&N.pin?.latitude===Z.pin.latitude&&N.pin?.longitude===Z.pin.longitude&&N.forecast===Z.forecast&&N.terrain===Z.terrain&&N.season===Z.season&&N.day===Z.day&&N.weather===Z.weather&&(Z.detail=N.detail),ke(Z)}function ke(Z){const pe=ie();if(!pe)return se("3D 화면을 준비 중입니다.");try{const we=an(Z);pe.site.apply(we),Z.data&&(!N?.data||le&&(Z.data!==N.data||Z.offset!==N.offset||Z.bearing!==N.bearing))&&F(pe,Z),Z.data||q(pe),ye(Z),Pe(pe.site.summary()),l(pe.light()),Z.detail&&T.current&&(T.current=null,I("")),r()}catch{re(),se("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ce.useEffect(()=>{if(!N?.detail||c)return;let Z=!1;const pe=sr(N.detail,()=>a.current?.review?.site,({forecast:we,terrain:Te,data:Ve=N.data,detail:Ne=null})=>{if(Z||!a.current?.review)return;const Be={...N,detail:Ne,forecast:we,terrain:Te,data:Ve};try{a.current.review.site.apply(an(Be),!0),Ve!==N.data&&(x(Ve),Pe(a.current.review.site.summary())),ce(we),z(Te),ye(Be),Ne||se(we?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...N,detail:Ne};a.current.review.site.apply(an(st)),ye(st),se(Ne?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Z=!0,pe()}},[a,N,c]),Ce.useEffect(()=>{if(!N)return;const Z=new AbortController;let pe=!1;async function we(){if(!(document.hidden||pe||Z.signal.aborted)){pe=!0;try{let Ve=N;if(N.forecast)try{const Ne=await da(N.pin,{signal:Z.signal,accepted:!0});if(Z.signal.aborted)return;(Ne.time!==N.forecast.time||Ne.expiresAt!==N.forecast.expiresAt)&&(Ve={...N,forecast:Ne},ye(Ve),ce(Be=>Be===N.forecast?Ne:Be))}catch{if(Z.signal.aborted)return;if(ce(null),N.data){const Ne={...N,forecast:null};a.current?.review?.site.apply(an(Ne)),ye(Ne),se("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else q(a.current?.review),ye(null),a.current?.review?.site.apply(null),se("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Ve.day==="now"||Ve!==N)&&a.current?.review?.site.apply(an(Ve),!0)}catch{q(a.current?.review),ye(null),se("현장을 다시 적용해 주세요.")}finally{pe=!1}}}const Te=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),()=>{clearInterval(Te),Z.abort(),document.removeEventListener("visibilitychange",we)}},[a,N]);const he=(Z,pe,we,Te)=>D.jsx("div",{className:"ns-choices",role:"group","aria-label":Z,children:Object.entries(pe).map(([Ve,Ne])=>D.jsx("button",{type:"button","aria-pressed":String(we)===Ve,onClick:()=>Te(Ve),children:Ne},Ve))}),[_e,Fe]=ie()?.dimensions||[],Ke=Ce.useMemo(()=>N?.data?.full&&_e&&Fe?fs(N.data,N.bearing,N.offset,_e,Fe):null,[N,_e,Fe]),Oe=be?.cutRoads||Ke?.road,$e=be?.omitted||Ke?.building,Xe=be?.cutBridges||Ke?.bridge,ht=Xe?Oe?"도로·교량":"교량":"도로",ot=Ce.useMemo(()=>us(N?.data,N?.addressPin,N?.offset),[N]),kt=ie()?.bounds(),jt=!!(N&&j&&!u&&!N.regional&&!f&&!G);return Ce.useEffect(()=>(ha(jt?()=>Se([{...N.pin,label:"현재 현장",addressPin:N.addressPin,osm:N.osm,officialAddress:N.officialAddress}]):null),()=>ha(null)),[jt,N]),D.jsxs(D.Fragment,{children:[ne&&N&&!f&&D.jsx(vi,{api:a,bearing:N.bearing,points:ne,initialIndex:0,onPick:de,onClose:()=>Se(null)}),N?.data?.places?.length>0&&!u&&kt&&ie().element.parentElement&&Ro.createPortal(D.jsx(pr,{canvas:ie().element,state:N,dimensions:ie().dimensions,onWake:()=>ie()?.site?.wake?.()}),ie().element.parentElement),N&&!f&&kt&&ie().element.parentElement&&Ro.createPortal(D.jsxs("div",{className:"ns-stamp","data-bearing":N.bearing,"data-buildings":N.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,kt.width-24)+"px"},children:[N.data&&!u&&D.jsx(dr,{canvas:ie().element,action:le?"내 건물 확대":"주변 조감도",onPress:()=>le?q(ie()):F(ie())}),D.jsxs(ur,{canvas:ie().element,shown:N,overlap:!!(Oe||Xe||$e),children:[N.data?.missing||N.data?.truncated||!N.data&&N.emptyMap?D.jsx("span",{className:"ns-risk",children:N.emptyMap?"지도 자료 없음":N.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Oe||Xe||$e?D.jsx("span",{className:"ns-risk",children:Oe||Xe?ht+" 겹침 가능 · "+($e?"건물 겹침 가능":Xe?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ot?D.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ie().element.parentElement),c&&D.jsxs("div",{className:"ns-editor",ref:ee,children:[D.jsxs("div",{className:"nr-row",children:[D.jsx("b",{children:"현장 위치"}),N?.data&&!u&&D.jsx("button",{type:"button",onClick:()=>{le?q(ie()):F(ie()),r()},children:le?"내 건물 확대":"주변 조감도"}),D.jsx("button",{type:"button",onClick:J,children:"내 위치"})]}),D.jsx(xi,{region:g,onChange:Z=>{B(),y(Z),h("")}}),D.jsxs("div",{className:"ns-search",children:[D.jsx("input",{type:"search","aria-label":"현장 상세주소",value:d,maxLength:4096,autoComplete:"off",placeholder:bi(g),onKeyDown:Z=>{Z.key==="Enter"&&!Z.nativeEvent.isComposing&&(d.trim()||v)&&!G&&(Z.preventDefault(),ae())},onChange:Z=>U(Z.target.value)}),D.jsx(Xs,{label:"주소",disabled:!!G,onText:U},JSON.stringify([g.province,g.city,g.town,G,d])),!b&&D.jsx("button",{type:"button",disabled:!d.trim()&&!v||!!G,onClick:()=>ae(),children:v?"지도":xe?"검색":"위치 설정"})]}),m.length>0&&D.jsx(yi,{api:a,bearing:V,openMap:v&&m[0]?.regional,points:m,onPick:$,onDirect:de,editor:!0,onAlternate:Z=>{const pe=g.town&&(!/[읍면]$/.test(g.town)||g.village)?Z.number:Z.address;h(pe),ae(pe)}}),(g.province||m[0]?.regional||j?.regional)&&D.jsx(ds,{}),m[0]?.source==="OpenStreetMap"&&Jn(!0,!1),D.jsxs("details",{children:[D.jsx("summary",{children:"주소로 위치 찾기"}),D.jsx("small",{children:go.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),D.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),D.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),D.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Z=>{const pe=Z.target.files[0];pe&&(B(),i(null),K("주소록 확인 중",async()=>{if(pe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const we=JSON.parse(await pe.text());if(!Array.isArray(we)||!we.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(we),se("주소록 "+we.length+"건을 열었습니다.")}}))}})]}),j&&D.jsxs(D.Fragment,{children:[D.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),D.jsxs("div",{className:"nr-grid two",children:[!j.regional&&D.jsx("button",{type:"button",disabled:!!G,onClick:ge,children:"주변 지도 보기"}),go.weather&&D.jsx("button",{type:"button",disabled:!!G,onClick:ze,children:"현재 예보 조회"})]})]}),G&&D.jsx("div",{role:"status",children:G}),Ue&&D.jsx("div",{role:"status",className:"ns-notice",children:Ue}),k&&D.jsxs(D.Fragment,{children:[_e&&Fe?D.jsx(mr,{addressPin:pa(j),data:A,offset:S,setOffset:Z=>{te(),ce(null),C(Z)},bearing:fe,dimensions:[_e,Fe]}):D.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&D.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),D.jsxs("label",{children:[D.jsx("input",{type:"checkbox",checked:Q,onChange:Z=>ve(Z.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),D.jsxs("b",{children:["건물 정면",me!=null&&" · 도로 평행 "+Math.round(fe*10)%3600/10+"°"]}),D.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[me!=null&&D.jsx("button",{type:"button","aria-pressed":V==null,onClick:()=>Y(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Z,pe)=>D.jsx("button",{type:"button","aria-pressed":(me==null?fe:V)===pe*90,onClick:()=>Y(pe*90),children:Z},Z))]}),Ae&&D.jsx("small",{className:"ns-street",children:Ae}),k&&me==null&&D.jsxs("label",{children:["도로 방향 미확인 · ",fe,"° ",D.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:fe,onChange:Z=>Y(+Z.target.value)})]}),D.jsx("b",{children:"계절과 시간"}),he("계절",{now:"현재",...fr},E,Z=>{R(Z),ce(null)}),he("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,X),D.jsx("b",{children:"날씨"}),he("날씨",Zn,Me?"":L,Z=>{_(Z),ce(null)}),Me&&D.jsxs("div",{className:"ns-forecast",children:[D.jsxs("b",{children:[Zn[Me.weather]," · ",Me.temperature," °C · 풍속 ",Me.wind," m/s"]}),D.jsxs("small",{children:[Me.time.replace("T"," ")," 한국 시각부터 ",Me.periodHours,"시간 예보 · 강수량 ",Me.precipitation,"mm"]}),Jn(!1,!0)]}),D.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Q&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),be&&N?.data===A&&Q&&N.bearing===fe&&N.offset===S&&D.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",be.buildings,"개",be.illustrated?" · 대장 면적 기반 배치 추정 "+be.illustrated+"개":""," · 겹친 윤곽 ",be.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",be.cutRoads,"곳",be.cutBridges?" · 교량 "+be.cutBridges+"곳":""]}),D.jsxs("div",{className:"ns-actions",children:[D.jsx("button",{type:"button",onClick:()=>{B(),y(In),i(null),h(""),X("now"),R("now"),_("clear"),l(ie()?.light()),r()},children:"기본 복원"}),D.jsx("button",{type:"button",disabled:!!G,onClick:je,children:"3D에 적용"})]})]})]})}const ms=14,It=34,Qn=135,fn=1.24,gs=e=>e/2+(e<=6?2.1:4.6);function Io(e,t,s,o,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-It)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let c=2;c<=It-2;c++){const f=c/It,r=s(e.en.map((n,l)=>n+(t.en[l]-n)*f),1.14);if(!r||e.top+(t.top-e.top)*f-2.48*f*(1-f)-r.y<5)return}const a=new Je(0,1,0);for(let c=0;c<e.studs.length;c++){const f=e.studs[c],r=t.studs[c];let n=new Je(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,d=new Je(f[0]+(r[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(r[2]-f[2])*u),h=d.clone().sub(n),m=h.length(),p=new Zs().setFromUnitVectors(a,h.normalize()),g=d.clone().lerp(n,.5);o.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),n=d}}return!0}const kn=(e,t)=>e[0]-t[0]||e[1]-t[1],Rt=e=>e[0]+","+e[1],gr=(e,t,s)=>{const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],c=s[1]-t[1];return o*a+i*c>0&&Math.abs(o*c-i*a)<1e-7},vr=Math.tan(Math.PI/8);function Eo(e,t,s){const o=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],c=s[1]-t[1],f=o*a+i*c;return f>0&&Math.abs(o*c-i*a)<=f*vr}const xr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Lo(e){return vs(e)}const br=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function yr(e,t){return!br.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function wr(e){if(e.roads.length<2)return e;const t=new Map;if(vs(e.roads,t,e.full?.roads),!t.size)return e;function s(i){const a=new Set,c=[];for(const f of i){const r=t.get(f);r?a.has(r)||(a.add(r),c.push(r)):c.push(f)}return c}const o={...e,roads:s(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:s(e.full.roads)}),o}function vs(e,t,s){const o=[],i=new Map;for(const r of e){if(!r?.points?.length||!r.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const n=[];for(const u of r.points){const d=n.at(-1);(!d||kn(d,u))&&n.push(u)}if(n.length<2)continue;const l={...r,points:n,sourceRoad:r};o.push(l);for(const u of[0,n.length-1]){const d=Rt(n[u]);i.has(d)||i.set(d,[]),i.get(d).push({row:l,i:u})}}for(const{points:r}of o)for(let n=1;n<r.length-1;n++)i.delete(Rt(r[n]));if(s&&s.length>e.length){const r=new Set(e);for(const n of s)if(!r.has(n))for(const l of n.points)i.get(Rt(l))?.some(u=>u.row.bridge)&&i.delete(Rt(l))}const a=new Map;for(const r of i.values()){if(r.length!==2)continue;const[n,l]=r;if(n.row===l.row||!xr(n.row,l.row)||t&&!yr(n.row,l.row))continue;const u=({row:d,i:h})=>d.points[h?h-1:1];Eo(u(n),n.row.points[n.i],u(l))&&a.set(Rt(n.row.points[n.i]),r)}const c=new Set,f=[];for(const r of o){if(c.has(r))continue;const n=a.has(Rt(r.points[0]));if(n&&a.has(Rt(r.points.at(-1)))||t&&!n&&!a.has(Rt(r.points.at(-1))))continue;const l=[];let u=r,d=n;const h=[];for(;u&&!c.has(u);){c.add(u),l.push(u.sourceRoad);const p=d?u.points.slice().reverse():u.points;for(const y of p){const v=h.at(-1),b=h.at(-2);v&&!kn(v,y)||(b&&gr(b,v,y)&&Math.hypot(y[0]-b[0],y[1]-b[1])<2e3&&h.pop(),h.push(y))}const g=a.get(Rt(p.at(-1)))?.find(y=>y.row!==u);u=g?.row,d=!!g?.i}kn(h[0],h.at(-1))>0&&h.reverse();const m={...r.sourceRoad,points:h};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const r of o)c.has(r)||f.push(r.sourceRoad);return f.sort((r,n)=>kn(r.points[0],n.points[0])||kn(r.points.at(-1),n.points.at(-1))||r.width-n.width)}}function Mr(e){if(!e.some(i=>i[8]))return new Do;const t=new Do(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),c=s.getZ(i),f=Math.max(Math.abs(a),Math.abs(c));if(!f)continue;const r=Math.hypot(a,c);s.setX(i,f*a/r),s.setZ(i,f*c/r),o.getY(i)||o.setXYZ(i,a/r,0,c/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function xs(e,t,{e:s,s:o}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),c=e.get(s.line)||[];for(const f of[-1,1]){const r=o+f*s.r/i,n=Math.min(1.5,.38*s.r);r<-n||r>t.length+n||c.push({c:t,side:f,at:r,half:a})}c.length&&e.set(s.line,c)}function kr(e,t,s,o){if(!t?.length)return[];const{a:i,b:a,normalA:c,normalB:f,side:r,width:n}=e,l=[(i[1]-a[1])/o,(a[0]-i[0])/o],u=(b,w=l)=>b.map((M,z)=>M-r*(n/2+.15)*w[z]),d=u(i,c),h=u(a,f),[m,p]=s(d),[g,y]=s(h),v=[];for(const b of t){if(b.side!==r)continue;const{c:w,at:M,half:z}=b,k=(g-m)*w.dz-(y-p)*w.dx;if(Math.abs(k)<.76*Math.hypot(g-m,y-p)||Math.abs(k)<.01)continue;const x=((w.x-m)*w.dz-(w.z-p)*w.dx)/k,S=(m-w.x+(g-m)*x)*w.dx+(p-w.z+(y-p)*x)*w.dz;if(Math.abs(S-M)>1.6)continue;const C=x*o,j=z*o/Math.abs(k);if(C+j+1.2<0||C-j-1.2>o)continue;const P=d.map((R,O)=>R+(h[O]-R)*x),A=(h[0]-d[0])/o,E=(h[1]-d[1])/o;v.push({lo:C-j,hi:C+j,point:P,tx:A,tz:E})}return v}function Sr(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:i,point:a,tx:c,tz:f})=>{if(t<=o-1.2||t>=i+1.2)return!1;const r=Math.hypot(c,f);for(let n=1;n<e.points.length;n++){const[l,u]=e.points[n-1],d=e.points[n][0]-l,h=e.points[n][1]-u,m=d*f-h*c;if(!m||Math.abs(m)<.5*r*Math.hypot(d,h))continue;const p=((a[0]-l)*f-(a[1]-u)*c)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(d,h)>1.5)continue;const g=((a[0]-l)*h-(a[1]-u)*d)/m;if(Math.abs(g)<=(i-o)/2)return!0}return!1})}function zr(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const c of[i-1.2,i,a,a+1.2])c>.001&&c<t-.001&&s.push(c);function o(i){let a=0;for(const{lo:c,hi:f}of e)a=Math.max(a,1-Math.max(c-i,i-f,0)/1.2);return a}return{rows:s,depth:o}}const De=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Cr=new Set(["school","university","kindergarten","college"]),Ar=new Set(["civic","government","public","hospital","train_station"]),jr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),bs=new Set(["greenhouse","glasshouse"]),ys=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),ws=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Ms=new Set(["retail","supermarket","commercial","office","hotel"]),_o=new Set(["factory","industrial","manufacture"]),Vo=new Set(["warehouse","hangar","shed"]);function Ur(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let s=0,o=e.length-1;s<e.length;o=s++)t=Math.max(t,Math.hypot(e[s][0]-e[o][0],e[s][1]-e[o][1]));return{area:Math.abs(Wt(e))/2,span:t}}function ks(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const s=e.industrialZones||[];let o=0,i=0,a=0,c=0,f=e.shops?.length||0,r=0,n=0;for(const d of t){if(d?.size)continue;const h=d?.building,{area:m,span:p}=Ur(d?.points),g=Number(d?.height)||0,y=Number(d?.floors||d?.levels||d?.housingFloors)||0,v=s.length>0&&Array.isArray(d?.points)&&d.points.length>0&&s.some(b=>He(b,d.points[0],!0)===0);(g>=16||y>=5)&&r++,d?.industrial===!0||_o.has(h)||Vo.has(h)||!d?.residential&&(v||!h&&y<=3&&(!g||g<=15)&&(p>=20&&m>=240||(y===1||!y&&g>0&&g<=9.5)&&p>=18&&m>=200))&&d?.industrial!==!1?(o++,i+=m,n+=m):bs.has(h)||ys.has(h)?(a++,n+=m):ws.has(h)||d?.residential&&y>0&&y<=3?(c++,n+=m):Ms.has(h)?(f++,n+=m):(d?.residential||h==="apartments")&&(n+=m)}const u=(e.land||[]).some(d=>d?.kind==="field"||d?.kind==="wood")||e.forestLots?.length>0;return s.length>0&&o>=1||o>=3&&(o>=(c+f)*.35||i>=n*.4)||o>=2&&i>=1400&&f<=3&&r<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&c>=1)&&r<=2&&f<4?"rural":t.length>=3||f>0||r>0?"urban":null}function Pr(e,t,{kind:s,levels:o,hall:i,district:a,area:c=0,span:f=0,inIndustrialZone:r=!1}={}){const n=De,l=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(bs.has(l))return n.greenhouse;if(ys.has(l))return n.barn;if(jr.has(l))return n.religious;if(Cr.has(l))return n.school;if(Ar.has(l))return n.civic;if(e.industrial===!0)return Vo.has(l)?n.warehouse:_o.has(l)?n.factory:i>=32&&o===1?n.warehouse:n.factory;if(l==="apartments")return n.apartment;if(ws.has(l))return n.house;if(l==="office"||l==="hotel")return o<=4?n.shop:n.other;if(Ms.has(l))return n.shop;if(l==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return o>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Vo.has(l))return n.warehouse;if(_o.has(l))return n.factory;if(i>0&&o===1)return i>=32?n.warehouse:n.factory}return e.size?n.other:(r||a==="industrial")&&o<=4&&t<=18&&e.industrial!==!1?(f>=30||c>=420)&&o===1?n.warehouse:n.factory:a==="rural"?o===1&&f>=17&&c>=150&&e.industrial!==!1?n.warehouse:o<=2&&t<=9?n.house:o<=4?n.shop:n.other:a==="urban"?o<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&o>=2&&o<=5&&s!==5?n.shop:n.other}const Ss=new Set(["primary","secondary","tertiary"]),zs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Br=new Set(["asphalt","paved"]),Rr=new Set(["driveway","parking_aisle","alley"]),Dr=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),eo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),An=e=>e!=null&&!["no","false","0"].includes(String(e));function Fr(e){return e.frontage===!1?!1:(Ss.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!An(e.bridge)&&!An(e.tunnel)&&!e.tracktype&&!An(e.ramp)&&!An(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||zs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function No(e,t){const s=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(s)&&s>=.8&&s<=10?s:null}function xo(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?No(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&No(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Ir(e){const t=[],s=new Set;for(const o of e.slice(0,650)){if(!o||s.has(o))continue;s.add(o);const i=o.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(eo))continue;let a=0,c=0;for(const[n,l]of i)a+=n,c+=l;const f=Number(o.floors??o.levels??o.housingFloors)||0,r=Dr.has(o.building)||f>=3||Number(o.height)>=9;t.push([a/i.length,c/i.length,r])}return t}function Er(e){const t=[];if(!Array.isArray(e))return t;for(const s of e.slice(0,300))eo(s?.point)&&t.push(s.point);return t}function Lr({a:e,dx:t,dy:s,length:o},i,a){let c=0,f=0;for(const[r,n,l]of i){const u=r-e[0],d=n-e[1],h=u*t+d*s;if(h>=-30&&h<=o+30&&Math.abs(t*d-s*u)<=60){if(++c>=3)return!0;l&&f++}}return!!(c>=2&&(f>=1||a.some(([r,n])=>{const l=r-e[0],u=n-e[1],d=l*t+u*s;return d>=-25&&d<=o+25&&Math.abs(t*u-s*l)<=48})))}function _r({line:e,a:t,dx:s,dy:o,length:i},a,c){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||Rr.has(e.service)||e.surface&&!Br.has(e.surface)||a.length<6)return!1;let f=0,r=0,n=0;for(const[l,u,d]of a){const h=l-t[0],m=u-t[1],p=h*s+m*o,g=Math.abs(s*m-o*h);p>=-25&&p<=i+25&&g<=55&&(f++,d&&n++,p>=-18&&p<=i+18&&g<=36&&r++)}return!!(a.length>=10&&f>=6&&r>=3||f>=4&&r>=2&&(n>=2||c.some(([l,u])=>{const d=l-t[0],h=u-t[1],m=d*s+h*o;return m>=-25&&m<=i+25&&Math.abs(s*h-o*d)<=45})))}function Vr(e,t){const{line:s,a:o,dx:i,dy:a,length:c}=e;let f=0,r;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*i+n.dy*a)<.94)continue;const l=n.a[0]-o[0],u=n.a[1]-o[1],d=l*i+u*a,h=d+n.length*(n.dx*i+n.dy*a),m=Math.max(0,Math.min(d,h)),p=Math.min(c,Math.max(d,h));if(p<=m)continue;const g=p-m<Math.min(4,.6*c,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((m+p)*.5-d)/(h-d),v=i*u-a*l+y*n.length*(i*n.dy-a*n.dx),b=(s.width+n.line.width)*.5;if(Math.abs(v)<b*.55||Math.abs(v)>b+10)continue;const w=v>0?1:2;if(g){const M=r;if(r={q:n,side:w,span:p-m},!M||M.side!==w||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*i+n.dy*a)<1-1e-8||M.span+p-m<c-1e-8)continue}f|=w}return f}function Nr(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*i;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Tr(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],s=Ir(t),o=Er(e.shops),i=ks(e)==="urban",a=[],c=[];let f=2048;const r=[],n=[];for(const u of e.roads.slice(0,650)){if(!u||!Fr(u)||!Array.isArray(u.points))continue;const d=xo(u,1),h=xo(u,-1),m=d!==null||h!==null;(d||h?r:n).push({line:u,explicit:m})}for(const{line:u,explicit:d}of r.concat(n).slice(0,130)){const h=An(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!eo(p)||!eo(g))continue;const y=g[0]-p[0],v=g[1]-p[1],b=Math.hypot(y,v);b>=.05&&a.push({line:u,explicit:d,oneway:h,index:m,a:p,b:g,dx:y/b,dy:v/b,length:b})}}a.sort((u,d)=>Number(d.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:d,a:h,b:m,dx:p,dy:g,explicit:y}=u,v=d.lanes>=4&&d.width>=10&&(zs.has(d.surface)||!d.surface&&i),b=Ss.has(d.roadClass)&&d.width>=5&&(v||Lr(u,s,o)),w=i&&_r(u,s,o);if(!y&&!b&&!w)continue;const M=Vr(u,a),z=d.width>=10||d.lanes>=4?2.4:!y&&d.roadClass==="minor"&&d.width<8?1.6:2;for(const k of[1,-1]){if(M&(k>0?1:2)||xo(d,k)===!1)continue;const x=No(d,k)??z,S=k*(d.width*.5+x*.5+.15),C=([A,E])=>[A-g*S,E+p*S],j={a:C(h),b:C(m),width:x,owner:d,side:k},P=l.get(k);if(P?.line===d&&Nr(P,{...u,edge:j},S),l.set(k,{...u,edge:j}),c.push(j),c.length===384)return c}}return c}const wa=e=>Number.isFinite(e)&&Math.abs(e)<=wt+.01,Wr=e=>Array.isArray(e)&&e.length===2&&wa(e[0])&&wa(e[1]),aa=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Wr),bo=e=>aa(e,3)&&Math.abs(Wt(e))>2,yo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],to=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),To=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Or({latitude:e,longitude:t}={}){const s=[[0,-wt],[0,wt],[1,-wt],[1,wt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(o)/i,c=(t+180)*i/360,f=(1-Math.asinh(Math.tan(o))/Math.PI)*i/2;s.push([0,(Math.round(c)-c)*a],[1,(f-Math.round(f))*a])}return(o,i)=>s.some(([a,c])=>Math.abs(o[a]-c)<.05&&Math.abs(i[a]-c)<.05)}function Yn(e,t,s,o){const i=to(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,c=(s[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*c,r=u=>(u[0]-t[0])*c-(u[1]-t[1])*a,n=f(e.a),l=f(e.b);return Math.min(n,l)>=-1.5&&Math.max(n,l)<=i+1.5&&Math.abs(n-l)>=.96*to(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=o}function Gr(e,t,s,o){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const c of t){if(!["wall","fence"].includes(c.kind))continue;const f=To(c.a,c.b,.5);for(const r of s){const n=r.points;if(a-=n.length,a<0)return;if(r.holes?.length||!n.some((d,h)=>{const m=n[(h+1)%n.length];return!o(d,m)&&Yn(c,d,m,8)}))continue;const l=He(r,f,!0);if(l<.25||l>64)continue;i.every(d=>!aa(d?.points,2)||(a-=d.points.length,a<0)?!1:He(d,f,!1)>(Math.sqrt(l)+(d.width/2||2.5)+.5)**2)&&(c.residential=!0);break}}}function Hr(e){const t=[],s=Or(e?.origin||{}),o=new Set;let i=1600;function a(n,l,u,d=!1,h,m=!1,p=!1){const g=to(n,l);if(g<.5||g>i||t.length>=160||s(n,l))return;const y=[n,l].map(v=>v.map(b=>Math.round(b*10)).join(",")).sort().join("/");o.has(y)||(o.add(y),i-=g,t.push({a:n.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...d?{residential:!0}:{}}))}e:for(const n of yo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!aa(n.points,2)))for(let l=1;l<n.points.length;l++){if(n.inferred){const u=n.points[l-1],d=n.points[l];if(s(u,d)||t.some(h=>Yn(h,u,d,1.6)||Yn({a:u,b:d},h.a,h.b,1.6)))continue}if(a(n.points[l-1],n.points[l],n.kind,!1,n.height,n.agri,n.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const c=yo(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!bo(n.points))return!1;const l=n.housingFloors??n.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Wt(n.points))>=240});if(!c.length)return t;if(!e.estates?.length)return Gr(e,t,c,s),t;const f=t.filter(n=>["wall","fence"].includes(n.kind));let r=5e5;for(const n of yo(e.estates,20)){if(!bo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:l,holes:u=[]}=n;if(!Array.isArray(u)||u.length>16||!u.every(bo))continue;const d=u.reduce((m,p)=>m+p.length,l.length),h=m=>(r-=d,r>=0&&He(n,m,!0)===0);if(!c.some(m=>m.points.every(h))){if(r<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],y=to(p,g);if(s(p,g))continue;for(const x of f)!x.residential&&Yn(x,p,g,1.5)&&(x.residential=!0);if(y<6||t.length>=160||i<.5)continue;const v=(g[0]-p[0])/y,b=(g[1]-p[1])/y,w=x=>(x[0]-p[0])*v+(x[1]-p[1])*b,M=x=>Math.abs((x[0]-p[0])*b-(x[1]-p[1])*v)<1.5;if(t.some(x=>M(x.a)&&M(x.b)&&Math.min(w(x.a),w(x.b))<y&&Math.max(w(x.a),w(x.b))>0))continue;const z=Math.ceil(y/32),k=Math.min(3,y*.2)/y;for(let x=0;x<z&&(a(To(p,g,x/z+k),To(p,g,(x+1)/z-k),"hedge",!0),!(t.length>=160||i<.5));x++);}}return t}const qr=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ma=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ka=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Xr(e,t,s,o,i,a){const c=a*a;for(const f of e){const r=f.b[0]-f.a[0],n=f.b[1]-f.a[1],l=Math.hypot(r,n);if(l<.4||Math.abs((r*o+n*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*r+(s-f.a[1])*n)/(l*l))),d=f.a[0]+r*u-t,h=f.a[1]+n*u-s;if(d*d+h*h<=c)return!0}return!1}function Yr(e,t,s,o,i){for(const a of e){if(a.owner!==t||a.side!==s)continue;const c=a.b[0]-a.a[0],f=a.b[1]-a.a[1],r=c*c+f*f;if(r<.01)continue;const n=((o-a.a[0])*c+(i-a.a[1])*f)/r;if(n>=-.05&&n<=1.05)return a.width||2}return 0}function Kr(e,t,s=[],o=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let c=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||c<4)break;if(!f||f.bridge||f.tunnel||!qr.has(f.roadClass)||Ma.has(f.highway)||Ma.has(f.subclass))continue;const r=Number(f.width);if(!Number.isFinite(r)||r<3.5||r>40||!Array.isArray(f.points)||f.points.length<2)continue;const n=r*.5;for(let l=1;l<f.points.length&&a.length<96&&c>=4;l++){const u=f.points[l-1],d=f.points[l];if(!ka(u)||!ka(d))continue;const h=d[0]-u[0],m=d[1]-u[1],p=Math.hypot(h,m);if(p<3.5)continue;const g=h/p,y=m/p,v=Math.max(1,Math.ceil(p/6));for(const b of[1,-1]){const w=-y*b,M=g*b,z=[];for(let k=0;k<v;k++){const x=k/v,S=(k+1)/v,C=(x+S)*.5,j=u[0]+h*C,P=u[1]+m*C;if(Math.max(Math.abs(j),Math.abs(P))>wt-4)continue;const A=Yr(s,f,b,j,P),E=i(j+w*n,P+M*n),R=i(j+w*(n+A+4.5),P+M*(n+A+4.5)),O=i(j+w*(n+A+9),P+M*(n+A+9));if(![E,R,O].every(Number.isFinite))continue;const X=O-E,L=R-E;let _=null,V=0,Y=0;if(X>=2&&L>=.65?(_="retaining",V=n+(A>0?A+.42:.52),Y=Math.min(4.2,Math.max(2,Math.round(X*10)/10))):X<=-2&&L<=-.65&&A===0&&(_="guardrail",V=n+.36,Y=.83),!_)continue;const Q=j+w*V,ve=P+M*V;if(Xr(o,Q,ve,g,y,2.4))continue;const me=z[z.length-1];me&&me.kind===_&&Math.abs(me.offsetDist-V)<.35&&Math.abs(me.t1-x)<1e-6?(me.t1=S,me.height=Math.max(me.height,Y)):z.push({t0:x,t1:S,kind:_,offsetDist:V,height:Y})}for(const k of z){if(a.length>=96||c<4)break;const x=(k.t1-k.t0)*p;if(x<4)continue;const S=Math.min(x,c),C=k.t0+S/p,j=[u[0]+h*k.t0+w*k.offsetDist,u[1]+m*k.t0+M*k.offsetDist],P=[u[0]+h*C+w*k.offsetDist,u[1]+m*C+M*k.offsetDist];c-=S,a.push({a:j,b:P,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Cs(e,t,s,o,i=[0,0],a,c=null){const f=Tr(e),r=Hr(e),n=[],l=c?Kr(e,c,f,r):[];if(!f.length&&!r.length&&!l.length)return n;const u=(x,S)=>x&&x[0]*x[0]+x[1]*x[1]>4/3?Math.hypot(...x)*(S/2+.15):0,d=f.reduce((x,S)=>Math.max(x,S.width*.5+.75,u(S.normalA,S.width),u(S.normalB,S.width)),2),h=new Map,m=x=>Math.floor(x/14),p=e.full||e;let g=42e3,y=12e5;function v(x,S,C=!1,j=!1,P=!1,A=!1){const E=x.points;if(!E?.length)return;let R=1/0,O=1/0,X=-1/0,L=-1/0;for(const[Y,Q]of E)R=Math.min(R,Y),X=Math.max(X,Y),O=Math.min(O,Q),L=Math.max(L,Q);const _=S+d,V={row:x,r:S,closed:C,gate:j,building:P,road:A,cost:E.length+(x.holes||[]).reduce((Y,Q)=>Y+Q.length,0)};for(let Y=m(R-_);Y<=m(X+_);Y++)for(let Q=m(O-_);Q<=m(L+_);Q++){if(--g<0)return;const ve=Y*100+Q;h.has(ve)||h.set(ve,[]),h.get(ve).push(V)}}for(const x of p.roads||[])x.bridge||v(x,Math.min(20,x.width/2||2.5)+.33,!1,!1,!1,!0);for(const x of p.buildings||[])v(x,.32,!0,!1,!0);for(const x of e.extra||[])v(x,.32,!0,!1,!0);for(const x of p.land||[])["water","beach"].includes(x.kind)&&v(x,.3,!0);for(const x of e.gates||[])v({points:[x]},2.5,!1,!0);const b=new Set;for(const x of e.roads||[])!x.bridge&&He(x,i,!1)<(x.width/2)**2&&b.add(x);const w=(x,S,C,j,P,A=!1,E="walk",R=S)=>{const[O,X]=t(x);if(Math.max(Math.abs(x[0]),Math.abs(x[1]))+S>wt||na(e,x)||!b.has(C)&&Math.abs(O)<s/2+S+1&&Math.abs(X)<o/2+S+1)return!1;const L=E==="guardrail"||E==="retaining";for(const{row:_,r:V,closed:Y,gate:Q,building:ve,road:me,cost:fe}of h.get(m(x[0])*100+m(x[1]))||[]){if(_===C||Q&&E==="walk"||A&&ve)continue;if((y-=fe)<0)return!1;const Ae=Q?(_.points[0][0]-x[0])**2+(_.points[0][1]-x[1])**2:He(_,x,Y),Me=L&&me?Math.max(.5,V-.33+R+.08):V+S;if(Ae<Me*Me&&!(P.length&&Sr(_,j,P)))return!1}return!0},M=(x,S,C,j,P,A,E,R)=>{if(w(x,S,A,E,R))return C;if(!w(x,S,A,E,R,!0))return 0;const O=x[0]-j*(C*.5+.15),X=x[1]-P*(C*.5+.15),L=(h.get(m(x[0])*100+m(x[1]))||[]).filter(V=>V.building);for(const V of L)if((y-=V.cost)<0||He(V.row,[O,X],!0)<.22*.22)return 0;const _=[C,1.5,1.15,.85].filter((V,Y,Q)=>V<=C&&(Y===0||Q[Y-1]-V>.05));e:for(const V of _){const Y=(V+.15)*.5,Q=O+j*Y,ve=X+P*Y;for(const me of L){if((y-=me.cost)<0)return 0;if(He(me.row,[Q,ve],!0)<(Y+.12)**2)continue e}return V}return 0};let z=9e3;function k(x){const{a:S,b:C,owner:j,kind:P="walk",residential:A,side:E,normalA:R,normalB:O}=x,X=x.width??(P==="hedge"?.76:A?.5:.24),L=C[0]-S[0],_=C[1]-S[1],V=Math.hypot(L,_);if(!(V>.05))return;const Y=Math.ceil(V/1.25),Q=ne=>[S[0]+L*ne/Y,S[1]+_*ne/Y],ve=P==="walk"?-_/V*(E||1):0,me=P==="walk"?L/V*(E||1):0,fe=P==="walk"&&j?kr(x,a?.get(j),t,V):[],Ae=Math.hypot(X/2,V/(2*Y)),Me=u(R,X),ce=u(O,X),Ue=Me&&!w(S,Me,j,0,fe,!1,P,X/2),se=ce&&!w(C,ce,j,V,fe,!1,P,X/2);let G=-1,I=X;for(let ne=0;ne<=Y;ne++){if(--z<0||y<0||g<0||n.length>=420)return;const N=ne<Y&&!(ne===0&&Ue)&&!(ne===Y-1&&se)?P==="walk"?M(Q(ne+.5),Ae,X,ve,me,j,(ne+.5)*V/Y,fe):w(Q(ne+.5),Ae,j,(ne+.5)*V/Y,fe,!1,P,X/2)?X:0:0;if(N>0)G<0?(G=ne,I=N):N<I&&(I=N);else if(G>=0){if((ne-G)*V/Y>=Math.min(V,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const ye={a:Q(G),b:Q(ne),kind:P,width:X,...x.height!=null?{height:x.height}:{},...x.agri?{agri:!0}:{},...x.stone?{stone:!0}:{},residential:A,side:E,dropA:G>0,dropB:ne<Y,...P==="walk"&&I<X-1e-6?{backLimit:I-X*.5}:{},normalA:G===0?R:null,normalB:ne===Y?O:null},be=G*V/Y;if(fe.length&&(ye.bands=fe.filter(Pe=>Pe.hi+1.2>be&&Pe.lo-1.2<ne*V/Y).map(Pe=>({lo:Pe.lo-be,hi:Pe.hi-be}))),P==="walk"&&(ye.normalA||ye.normalB)){const Pe=le=>le?(L*le[0]+_*le[1])/V:0,T=E*(Pe(ye.normalB)-Pe(ye.normalA)),ee=(ne-G)*V/Y,H=ye.backLimit??X/2;ee+Math.min((-X/2-.15)*T,H*T)>.001?n.push(ye):T<0&&ye.dropA!==ye.dropB&&!ye.bands?.length&&(ye.backLimit=Math.min(H,(ee-.02)/-T),n.push(ye))}else n.push(ye)}G=-1,I=X}}}for(const x of f)k(x);for(const{a:x,b:S,width:C}of n)v({points:[x,S]},C/2);for(const x of r)k(x);for(const x of l)k(x);return n}const wo=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Sa(e,t){const s=[],o=new Map;for(const a of e){const c=a.width/2;if(!(c>=1.25))continue;let f=0;for(let r=1;r<a.points.length;r++){const[n,l]=a.points[r-1],[u,d]=a.points[r],h=Math.hypot(u-n,d-l);h<.01||(s.push({line:a,x:n,z:l,u,v:d,start:f,length:h,r:c,dx:(u-n)/h,dz:(d-l)/h,left:Math.min(n,u)-c,right:Math.max(n,u)+c,low:Math.min(l,d)-c,high:Math.max(l,d)+c}),f+=h)}}function i(a,c,f,r,n){const l=a.r>=wo(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(c,a.length)),d=(f.r+a.r*n+.55)/r,h=Math.min(18,d);let m=u-h,p=u+h;if(t&&a.r>=1.5){const y=t.get(a.line)||[];y.push([m,p]),t.set(a.line,y)}if(!l)return;const g=o.get(a.line)||[];if(d>18){let y=Math.max(-c,-d),v=Math.min(a.length-c,d);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const w=(a.x+c*a.dx-f.x)*f.dx+(a.z+c*a.dz-f.z)*f.dz,M=a.r*r+.55,z=(-M-w)/b,k=(f.length+M-w)/b,x=(-.55-w)*b,S=(f.length+.55-w)*b,C=(f.r+.55)*r;y=Math.max(y,Math.min(z,k),Math.min(x,S)-C),v=Math.min(v,Math.max(z,k),Math.max(x,S)+C)}v>y&&(m=Math.min(m,a.start+c+y),p=Math.max(p,a.start+c+v))}g.push([m,p]),o.set(a.line,g)}s.sort((a,c)=>a.left-c.left);for(let a=0;a<s.length;a++){const c=s[a];for(let f=a+1;f<s.length&&s[f].left<=c.right;f++){const r=s[f];if(c.line===r.line||c.high<r.low||c.low>r.high||c.r<wo(c.line)&&r.r<wo(r.line)&&!t||c.line.bridge===!0!=(r.line.bridge===!0))continue;const n=c.dx*r.dz-c.dz*r.dx,l=Math.abs(n);if(l<.14)continue;const u=r.x-c.x,d=r.z-c.z,h=(u*r.dz-d*r.dx)/n,m=(u*c.dz-d*c.dx)/n,p=r.r+(c.line.roadClass&&r.line.roadClass?1.2:0),g=c.r+(c.line.roadClass&&r.line.roadClass?1.2:0);if(h<-p||h>c.length+p||m<-g||m>r.length+g)continue;const y=Math.abs(c.dx*r.dx+c.dz*r.dz);i(c,h,r,l,y),i(r,m,c,l,y)}}for(const a of o.values())a.sort((c,f)=>c[0]-f[0]);return o}const Wo=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),$r=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Zr(e,t){if(!Array.isArray(e)||e.length<2)return e;const s=[];for(const a of e){const c=(a?.width||0)/2;if(!(!a||a.bridge===!0||Wo.has(a.roadClass)||!(c>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[r,n]=a.points[f-1],[l,u]=a.points[f],d=Math.hypot(l-r,u-n);d<.05||s.push({line:a,x:r,y:n,dx:(l-r)/d,dy:(u-n)/d,len:d,r:c})}}if(!s.length)return e;let o=!1;const i=e.map(a=>{const c=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Wo.has(a.roadClass)||!(f>=1.25)||!Array.isArray(c)||c.length<2)return a;let r=null;for(const l of[0,c.length-1]){const u=c[l],d=c[l===0?1:l-1],h=u[0]-d[0],m=u[1]-d[1],p=Math.hypot(h,m);if(p<.05)continue;const g=h/p,y=m/p;let v=!1,b=null,w=1/0;for(const M of s){if(M.line===a)continue;const z=Math.max(0,Math.min(M.len,(u[0]-M.x)*M.dx+(u[1]-M.y)*M.dy)),k=M.x+M.dx*z,x=M.y+M.dy*z,S=Math.hypot(k-u[0],x-u[1]);if(S<=.05){v=!0;break}if(S>M.r+1.8)continue;const C=g*M.dy-y*M.dx;if(Math.abs(C)<.24)continue;const P=M.x-u[0],A=M.y-u[1],E=(P*M.dy-A*M.dx)/C,R=(P*y-A*g)/C,O=M.r+Math.max(2.4,f*.8);if(E<=0||E>O||R<-.8||R>M.len+.8)continue;const X=Math.max(0,Math.min(M.len,R)),L=E+Math.abs(R-X);L<w&&(w=L,b=[M.x+M.dx*X,M.y+M.dy*X])}!v&&b&&(r??=c.map(M=>[M[0],M[1]]),r[l]=b)}if(!r)return a;o=!0;const n={...a,points:r};return t?.set(a,n),n});return o?i:e}function Jr(e,t){if(!Array.isArray(e)||e.length<2)return[];const s=[];for(const f of e){const r=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Wo.has(f.roadClass)||$r.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(r>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const n=f.points.map(t);for(let l=1;l<n.length;l++){const[u,d]=n[l-1],[h,m]=n[l],p=Math.hypot(h-u,m-d);p>=1.2&&s.push({line:f,x:u,z:d,u:h,v:m,len:p,r,dx:(h-u)/p,dz:(m-d)/p})}}if(s.length<2)return[];const o=new Map,i=72;let a=null;for(let f=0;f<s.length;f++){const r=s[f];for(let n=f+1;n<s.length;n++){const l=s[n];if(r.line===l.line)continue;const u=r.dx*l.dz-r.dz*l.dx;if(Math.abs(u)<.32)continue;const h=l.x-r.x,m=l.z-r.z,p=(h*l.dz-m*l.dx)/u,g=(h*r.dz-m*r.dx)/u;if(p<-l.r*.6||p>r.len+l.r*.6||g<-r.r*.6||g>l.len+r.r*.6)continue;const y=r.x+r.dx*Math.max(0,Math.min(r.len,p)),v=r.z+r.dz*Math.max(0,Math.min(r.len,p)),b=y*y+v*v;if(a&&b>a.distance)continue;const w=Math.round(y*2)+":"+Math.round(v*2);let M=o.get(w);const z=[];if(p>1.4&&z.push({line:r.line,dx:-r.dx,dz:-r.dz,r:r.r,avail:p}),r.len-p>1.4&&z.push({line:r.line,dx:r.dx,dz:r.dz,r:r.r,avail:r.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const k of z)k.ang=Math.atan2(k.dz,k.dx);z.sort((k,x)=>k.ang-x.ang);for(let k=0;k<z.length;k++){const x=z[k],S=z[(k+1)%z.length];if(x.line===S.line)continue;let C=S.ang-x.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const j=Math.round(x.ang*20)+":"+Math.round(S.ang*20);if(M?.corners.has(j))continue;const P=Math.sin(C),A=Math.cos(C),E=(S.r+x.r*A)/P,R=(x.r+S.r*A)/P,O=Math.min(4.6,Math.max(1.8,Math.min(x.r,S.r)*.9)),X=O/Math.tan(C/2);if(E+X>x.avail+1.2||R+X>S.avail+1.2)continue;if(!M&&(M={centre:w,distance:b,corners:new Map},o.set(w,M),o.size>i&&(o.delete(a.centre),a=null),o.size===i))for(const N of o.values())(!a||N.distance>a.distance)&&(a=N);const L=[-x.dz,x.dx],_=y+x.dx*E+L[0]*x.r,V=v+x.dz*E+L[1]*x.r,Y=_+x.dx*X,Q=V+x.dz*X,ve=_+S.dx*X,me=V+S.dz*X,fe=Y+L[0]*O,Ae=Q+L[1]*O,Me=Math.atan2(Q-Ae,Y-fe);let ce=Math.atan2(me-Ae,ve-fe)-Me;for(;ce>Math.PI;)ce-=Math.PI*2;for(;ce<-Math.PI;)ce+=Math.PI*2;const Ue=4,se=[];for(let N=0;N<=Ue;N++){const ye=Me+ce*N/Ue;se.push([fe+Math.cos(ye)*O,Ae+Math.sin(ye)*O])}const G=_+(y-_)*.12,I=V+(v-V)*.12,ne=x.r<=S.r?x.line:S.line,Se=[];for(let N=0;N<Ue;N++)Se.push([[G,.1192,I],[se[N][0],.1192,se[N][1]],[se[N+1][0],.1192,se[N+1][1]]]);M.corners.set(j,{line:ne,tris:Se})}}}}const c=[];for(const f of[...o.values()].sort((r,n)=>r.distance-n.distance))if(c.length+f.corners.size<=i&&c.push(...f.corners.values()),c.length===i)break;return c}function As(e,t,s){if(!e)return[[0,1,1]];const o=[];let i=0;for(const[a,c]of e){if(a>=t+s)break;const f=Math.max(0,(a-t)/s),r=Math.min(1,(c-t)/s);r<=i||(f>i&&o.push([i,f,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=r:o.push([Math.max(i,f),r,0]),i=r)}return i<1&&o.push([i,1,1]),o}function js(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[i,a]=e[o],c=e[o-1],f=e[o+1],r=i-c[0],n=a-c[1],l=f[0]-i,u=f[1]-a,d=Math.hypot(r,n),h=Math.hypot(l,u);if(Math.min(d,h)<.01)continue;const m=1+(r*l+n*u)/(d*h);m<.5||t*Math.abs(r*u-n*l)/(d*h*m)>.45*Math.min(d,h)||(s[o]=[(n/d+u/h)/m,-(r/d+l/h)/m])}return s}const Qr=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Us(e,t,s){const o=e.points;if(e.bridge||!Qr.has(e.roadClass)||o.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const c=[o[0]];let f=0;for(let r=1;r<o.length-1;r++){const n=o[r],[l,u]=n,d=l-o[r-1][0],h=u-o[r-1][1],m=o[r+1][0]-l,p=o[r+1][1]-u,g=Math.hypot(d,h),y=Math.hypot(m,p);f+=g;const v=Math.atan2(d*p-h*m,d*m+h*p),b=Math.abs(v);if(b<.045||b>1.96||Math.min(g,y)<.85){c.push(n);continue}const w=Math.tan(b/2),M=Math.min(Math.max(13,i*3.1),.43*Math.min(g,y)/w,Math.min(3.4,i*.29)/(1-Math.cos(b/2))),z=M*w,k=Math.max(3,Math.ceil(b/.063));if(M<a+3.2||k>s.left||t?.some(([A,E])=>A<f+z&&E>f-z)){c.push(n);continue}const x=d/g,S=h/g,C=Math.sign(v),j=l-x*z,P=u-S*z;c.push([j,P]);for(let A=1;A<k;A++){const E=b*A/k,R=M*Math.sin(E),O=C*M*(1-Math.cos(E));c.push([j+x*R-S*O,P+S*R+x*O])}c.push([l+z*m/y,u+z*p/y]),s.left-=k}return c.push(o.at(-1)),c.length===o.length?e:{...e,points:c}}function Oo(e){const t=wr(e),s=new Map,o=Zr(t.roads,s),i=o===t.roads?t:{...t,roads:o},a=new Map,c=Sa(i.roads,a),f={left:640},r=i.roads.map((l,u)=>{const d=Us(l,a.get(l),f);return d!==l&&s.set(t.roads[u],d),d});if(!s.size)return{visual:t,junctions:c};const n={...t,roads:r};return t.full&&(n.full={...t.full,roads:t.full.roads.map(l=>s.get(l)||l)}),{visual:n,junctions:Sa(r)}}const Kt=1024,Mo=Kt/2;let za;function el(){const e=new Uint8Array(Kt*Kt*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let c=function(n,l,u,d,h,m){const p=Math.cos(h),g=Math.sin(h),y=Math.ceil(Math.abs(p*u)+Math.abs(g*d)),v=Math.ceil(Math.abs(g*u)+Math.abs(p*d)),b=1/(u*u),w=1/(d*d);for(let M=Math.max(4,Math.floor(l)-v);M<=Math.min(Mo-5,l+v);M++){const z=M-l;for(let k=Math.max(4,Math.floor(n)-y);k<=Math.min(Mo-5,n+y);k++){const x=k-n,S=p*x+g*z,C=p*z-g*x;if(S*S*b+C*C*w>1)continue;const j=(a+M*Kt+k)*4;m&&M>(i?54:88)?(e[j]=Math.min(225,Math.max(e[j],m*(C>0?1.04:.84))),e[j+2]=255):m||(e[j+1]=255),e[j+3]=255}}},f=function(n,l,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;if(c(n+p*.5,l+g*.5,d*.56,h,u,0),n+=p,l+=g,m>0){const y=(s()-.5)*.52+(Math.PI/2-u)*.28;for(let v=-1;v<=1;v++){const b=u+y+v*(.48+s()*.6),w=v===0?.75+s()*.12:.55+s()*.24;f(n-v*v*p*.19,l-v*v*g*.19,b,d*w,h*.7,m-1)}}if(m<=2){const y=76+s()*66+.035*l;for(let v=0;v<(m?9:19);v++){const b=s()*6.283,w=Math.sqrt(s())*(m?16:27),M=3.2+s()*4.8;c(n+Math.cos(b)*w,l+Math.sin(b)*w,M,M*(.34+.28*s()),b+s()*.8,y*(.58+s()*.58))}}},r=function(n,l,u,d,h,m){const p=Math.cos(u)*d,g=Math.sin(u)*d;c(n+p*.5,l+g*.5,d*.55,h,u,0);const y=n+p,v=l+g;if(m>0){const b=m>=3?3:2;for(let w=0;w<b;w++){const M=(w+.35)/b,z=n+p*M,k=l+g*M;for(const x of[-1,1]){const S=u+x*(.72+.28*s())+(s()-.5)*.18;r(z,k,S,d*(.54-.12*M)*(1+.18*s()),h*.66,m-1)}}r(y,v,u+(s()-.5)*.16,d*(.64+.1*s()),h*.72,m-1)}if(m<=2){const b=68+s()*58+.032*v,w=m?14:26;for(let M=0;M<w;M++){const z=u+(s()-.5)*2.35,k=Math.sqrt(s())*(m?14:23),x=5.5+s()*6.5;c(y+Math.cos(z)*k,v+Math.sin(z)*k,x,x*(.14+.09*s()),z,b*(.54+s()*.54))}}};const i=o>=2,a=Mo*((o&1)+(o>>1)*Kt);if(i){r(256,10,1.57+(s()-.5)*.08,132,6.5,4);for(const n of[-1,1])r(256,52,1.57+n*(.78+.22*s()),92+s()*16,4.2,3)}else{f(256,6,1.57+(s()-.5)*.2,115,6,5);for(const n of[-1,1])f(256,56,1.57+n*(.64+.34*s()),85+s()*15,4,4)}}return e}function Ps(){za??=el();const e=new mn(za,Kt,Kt);return e.generateMipmaps=!0,e.minFilter=Qt,e.magFilter=Lt,e.needsUpdate=!0,e}const tl=new Le(7231815),nl=new Le(7886916),ol=[4877107,5798203,4152878,5337399].map(e=>new Le(e)),al=[3694395,4549955,3167542].map(e=>new Le(e)),ko=2*Math.PI,Go=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Ho(e,t,s,o,i,a,c,f=0,r=null){const{pos:n,rgb:l,norm:u,uv:d,index:h}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=r===!0||p()<(c?.46:.24)&&r!==!1,y=g?al:ol,v=y[Math.floor(p()*y.length)],b=g?nl:tl,w=o*(g?3.35+.75*p():2.78+.82*p()),M=a+ko*p();e.shadows.push({x:t,z:s,r:o,h:w,evergreen:g});function z(C,j,P,A,E,R,O,X,L,_,V){return n.push(t+C,f+j,s+P),u.push(A,E,R),l.push(O.r*X,O.g*X,O.b*X),d.push(L,_,V),n.length/3-1}function k(C){h.push(C,C+1,C+2,C+2,C+3,C)}const x=n.length/3,S=g?w*.82:w*.68;for(let C=0;C<6;C++){const j=M+C*ko/6,P=Math.cos(j),A=Math.sin(j);z(.072*o*P,0,.072*o*A,P,0,A,b,.52,C,0,-1),z((g?.018:.022)*o*P,S,(g?.018:.022)*o*A,P,0,A,b,.82,C,S,-1);const E=x+C*2,R=x+(C+1)%6*2;h.push(E,E+1,R,E+1,R+1,R)}for(let C=0;C<10;C++){const j=M+2.39996*C,P=Math.cos(j),A=Math.sin(j),E=C/9,R=g?w*(.18+.54*E):w*(.245+.21*E),O=g?.76*(1-.74*E)+.05:.72*(1-E)+.13*p(),X=o*Math.sqrt(Math.max(.04,1-O*O))*(g?.62*(1-.42*E):.92),L=g?Math.min(w*1.02,R+w*(.28-.08*E)+.06*w*(p()-.5)):w*(.7+.31*E+.19*(p()-.5)),_=o*O;if(C<5){const Q=n.length/3;for(let ve=0;ve<3;ve++){const me=j+ko*ve/3,fe=Math.cos(me),Ae=Math.sin(me);z(o*.042*fe,R,o*.042*Ae,fe,0,Ae,b,.66,ve,R,-1)}z(P*_*.72,R+(L-R)*.72,A*_*.72,P,0,A,b,.72,1,L,-1),h.push(Q,Q+1,Q+3,Q+1,Q+2,Q+3,Q+2,Q,Q+3)}const V=(g?2:0)+Math.floor(p()*2),Y=(c?.78:.86)*(.72+.28*p());k(n.length/3);for(const[Q,ve]of[[-1,0],[1,0],[1,1],[-1,1]]){const me=g&&ve>0?.52:1,fe=P*_*ve-A*X*Q*me,Ae=A*_*ve+P*X*Q*me,Me=(V%2+.5+.496*Q)*.5,ce=(Math.floor(V/2)+.004+.992*ve)*.5,Ue=Math.min(.92,Y*(.34+.48*ve+.12*E));z(fe,R+(L-R)*ve,Ae,P*.82-A*Q,-.12+.78*ve,A*.82+P*Q,v,Ue,Me,ce,g?1:0)}}}function qo(e,t,s,o){if(!s.pos.length)return;const i=new Mt;for(const[r,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new Ye(n,3));i.setIndex(s.index);const a=new Zt({side:en,vertexColors:!0}),c=Ps();a.addEventListener("dispose",()=>c.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v2",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:o},r.uniforms.sprays={value:c},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const f=new dt(i,a);f.name=t,f.receiveShadow=!0,f.userData.siteBackdrop=f.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(f)}const sl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},il=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),rl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),ll=new Set(["motorway","trunk","primary","secondary","tertiary"]),cl=new Set(["driveway","parking_aisle","alley"]);function Bs(e={}){const t=e.roadClass,s=t==="track",o=rl.has(t),i=s&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,c]=sl[il.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),r=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=ll.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),d=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||cl.has(e.service),m=a===1&&!(r>=2||(n||e.estimated===!1)&&d>=5.5)||a===2&&r<2,p=!!e.tracktype&&!n&&r<2,g=t==="service"&&r<2;let y=0;!f&&!o&&!s&&!h&&!m&&!p&&!g&&r!==1&&(r>=2?y=!n&&!u&&d>0&&d<4.5?0:r:(e.lanes==null||e.lanes===0)&&(d>=5.5||n&&!(d>0&&d<4.8))&&(e.estimated===!1?y=u?Math.min(8,Math.max(2,Math.round(d/3.5))):d<12.5?2:Math.min(12,Math.max(4,Math.round(d/3.5/2)*2)):y=2));const v=y?u?2:1:0;return{surface:a,base:c,natural:f,track:s,walk:o,lanes:y,flow:v,centerline:y>=2&&v===1,edgeLine:y>=2&&(d>=5||n)}}function fl(e){const{surface:t,base:s,natural:o,track:i,walk:a,lanes:c,flow:f}=Bs(e),r=new Le(s);t===0&&!e.surface&&(i||a)&&r.setHex(i?9012346:9737101);const n=o||a||i?.12:.45,l=n<.45?r.clone().multiplyScalar(.69):new Le(8948104);return{paving:r,curb:l,margin:n,info:[t,c,f,a?2:i?1:0]}}function ul(){const e=[];return{startRoad(t,s){const o=fl(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:c}=e[i],f=e[i+1]?.first??s;for(let r=a;r<f;r++)o.set(c,r*4)}t.setAttribute("roadInfo",new os(o,4)),e.length=0}}}const dl=`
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
`,hl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],pl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ml(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=hl.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,i,a,c,f,r]=s[0];return{id:o,shell:i,accent:a,roof:c,stripe:f,signHeight:r,rise:1,...pl.get(t)}}function no(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function gl(e,t,s){const o=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[a],r=e[i][0]-c,n=e[i][1]-f,l=Math.hypot(r,n),u=no(l);if(u<6||u>=16||Math.abs(r*t+n*s)>=l*.4)continue;const d=Math.sign(r*s-n*t),h=d*((c+r*.5)*t+(f+n*.5)*s)+l*.35;(!o.has(d)||o.get(d).score<h)&&o.set(d,{score:h,i})}return new Set([...o.values()].map(i=>i.i))}const vl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],xl=[8424592,9606806,7572872,8750981,9605258],ut=e=>e-Math.floor(e),Ca=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Aa=[11779783,14209472,5600922,10661817,6587043],bl=[4023178,5858672,8359062,4287326],yl=[9656905,8281418,10252884],wl=[14275267,13353131,13816524],Ml=[4936024,8277308,4152954,7107191],kl=[12696496,11183257,7764865,9335139,11906721],Sl=[7830913,8685704,7173241],zl=[13813942,13221545,10841435],Cl=[6187891,7886410],Al=[9195843,8214346,12170151],jl=[4935767,7030846],Ul=[13025975,11647681,10331821],Pl=[4023174,4287317,8014911];function Bl(e,t,s,o,i=!1){if(i)return{shell:s,roof:o};const a=f=>f[Math.min(f.length-1,Math.floor(ut(t*17.31)*f.length))],c=f=>f[Math.min(f.length-1,Math.floor(ut(t*11.73)*f.length))];if(e===De.factory||e===De.warehouse){const f=e===De.warehouse?Math.floor(ut(t*13.7)*4):Math.floor(ut(t*17.31)*Aa.length);return{shell:Aa[f],roof:c(bl)}}if(e===De.house){const f=ut(t*3.7)<.52;return{shell:a(f?yl:wl),roof:c(Ml)}}return e===De.shop?{shell:a(kl),roof:c(Sl)}:e===De.school?{shell:a(zl),roof:c(Cl)}:e===De.religious?{shell:a(Al),roof:c(jl)}:e===De.greenhouse?{shell:13293272,roof:12372686}:e===De.barn?{shell:a(Ul),roof:c(Pl)}:e===De.civic?{shell:a([12894391,11843772,12365730]),roof:c([7239808,8159877])}:{shell:s,roof:o}}const Xo=1e-9,Rs=e=>e>=17-Xo;function Rl(e,t,s,o,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Rs(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let c=1/0,f=-1/0,r=1/0,n=-1/0;for(const[d,h]of e){const m=d*i+h*a,p=h*i-d*a;c=Math.min(c,m),f=Math.max(f,m),r=Math.min(r,p),n=Math.max(n,p)}const l=f-c,u=n-r;return u>=8-Xo&&o>=l*.85-Xo&&Math.abs(Wt(e))>=1.8*l*u?o:0}function Dl(e,t,s){let o=1/0,i=1/0,a=0,c=1,f=0;for(let g=0,y=e.length-1;g<e.length;y=g++){const[v,b]=e[g],w=v-e[y][0],M=b-e[y][1];o=Math.min(o,v),i=Math.min(i,b);const z=Math.hypot(w,M);if(!z||z<a)continue;const k=w<0||w===0&&M<0?-1:1,x=w*k/z,S=M*k/z;(z>a||x>c||x===c&&S>f)&&(a=z,c=x||0,f=S||0)}const r=ut(Math.sin(Math.round(o*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),n=ut(r*23.37),l=Rl(e,s,t,a,c,f),u=s?.residential?5:l?4:s?.floors?1:t<10&&Rs(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,d=Math.floor(ut(r*13.51)*5),h=u===4||s?.industrial===!0?[6585223,9017241,8161685][d%3]:xl[Math.floor(ut(r*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*ut(r*41)),p=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const M of s.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const y=ml(s.sign);if(y)return{kind:u,seed:ut(g*.61803398875),pitch:3.8,levels:p,ux:c,uy:f,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[v,b,w]=Ca[g%Ca.length];return{kind:u,seed:ut(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:v,accent:b,ux:c,uy:f}}return s?.levels?{kind:u,seed:r,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:c,uy:f}:{kind:u,seed:r,pitch:m,levels:p,roof:h,shell:vl[u-1][d],ux:c,uy:f,hall:l}}const Fl=`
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
`,Il=`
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
`;function El(){const e={value:0},t={value:0},s={value:0},o={value:0},i=f=>{const r=new ea({vertexColors:!0,side:en,roughness:f?.98:.8});return r.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?dl:Fl)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Il}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),c=i(!1);return{road:a,wall:c,...ul(),setAerial(f){o.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),s.value=+(f.weather==="snow")},dispose(){a.dispose(),c.dispose()}}}function Ds(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const c=new so(i),f=new Qo({map:c,transparent:!0,depthWrite:!1,color:924456}),r=new dt(new hn(o,o),f);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let n="",l;function u(d,h,m,p){l=[d,h,m,p];const[g,y,v]=m?.dir||[.42,.76,-.35],b=-g/Math.max(y,.26),w=-v/Math.max(y,.26),M=[b.toFixed(2),w.toFixed(2),h,d,p].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:k,owner:x}of e){if(x?.mesh?.visible===!1)continue;const S=b*k,C=w*k;for(let j=0,P=z.length-1;j<z.length;P=j++){const[A,E]=z[P],[R,O]=z[j];(R-A)*C-(O-E)*S<=0||(a.moveTo(A,E),a.lineTo(R,O),a.lineTo(R+S,O+C),a.lineTo(A+S,E+C),a.closePath())}}a.fill();for(const{x:z,z:k,r:x,h:S,evergreen:C}of t){const j=b*S*.66,P=w*S*.66;if(!(Math.abs(z)>o/2+30||Math.abs(k)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,k,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:d==="clear"?.117:.057)*(p==="winter"&&!C?.3:1);for(let A=0;A<5;A++){const E=A*2.4+z,R=A?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+R*Math.cos(E),k+P*(.83+.09*A)+R*Math.sin(E),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:k}of e)if(k?.mesh?.visible!==!1){a.beginPath();for(const[x,S]of z)a.lineTo(x,S);a.closePath();for(const[x,S]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=S,a.stroke()}c.needsUpdate=!0}}return{mesh:r,paint:u,refresh(){l&&(n="",u(...l))},dispose(){r.geometry.dispose(),f.dispose(),c.dispose()}}}const bt=256;let ja;function Ll(){const e=new Uint8Array(bt*bt*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const i=s()*bt,a=s()*bt,c=4+s()*9,f=115+s()*112,r=40+155*s();for(let n=Math.floor(a-c);n<=a+c;n++)for(let l=Math.floor(i-c);l<=i+c;l++){const u=(l-i)/c,d=(n-a)/c,h=u*u+d*d;if(h>.9+s()*.19)continue;const m=4*((n+bt)%bt*bt+(l+bt)%bt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*u+.18*d)*(.82+s()*.25);e[m]=Math.min(255,p),e[m+2]=r}}return e}function Fs(){ja??=Ll();const e=new mn(ja,bt,bt);return e.wrapS=e.wrapT=Bn,e.generateMipmaps=!0,e.minFilter=Qt,e.magFilter=Lt,e.needsUpdate=!0,e}const Ua={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Is(e,t){const s=new Je(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:c})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(Ua[a]||Ua.summer),c==="snow"?s.lerp(new Je(1.16,1.18,1.22),.42):c==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=Fs(),i=t.material;return i.addEventListener("dispose",()=>o.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Es=1520,yt=1024,Sn=yt/Es,So=new WeakMap;function _l(e){const t=new Uint8Array(yt*yt);let s=18e5;for(const{points:o,width:i}of e){const a=Math.min(18,Math.max(.65,i*Sn*.5));for(let c=1;c<o.length;c++){let[f,r]=o[c-1],[n,l]=o[c];const u=Math.abs(n-f)<Math.abs(l-r);u&&([f,r]=[r,f],[n,l]=[l,n]),f>n&&([f,r,n,l]=[n,l,f,r]);const d=(n-f)*Sn,h=(l-r)*Sn;if(!(d>0))continue;const m=d*d+h*h;f=f*Sn+(yt-1)/2,r=r*Sn+(yt-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),g=Math.min(yt-1,f+d+a+1);for(let y=p;y<=g;y++){const v=r+h*Math.min(1,Math.max(0,(y-f)/d)),b=(a+1)*1.415,w=Math.max(0,Math.ceil(v-b)),M=Math.min(yt-1,v+b);for(let z=w;z<=M;z++){if(--s<0)return null;const k=Math.max(0,Math.min(1,((y-f)*d+(z-r)*h)/m)),x=Math.sqrt((y-f-d*k)**2+(z-r-h*k)**2),S=u?y*yt+z:z*yt+y;t[S]=Math.max(t[S],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Vl(e){if(!e?.length)return null;So.has(e)||So.set(e,_l(e));const t=So.get(e);if(!t)return null;const s=new mn(t,yt,yt,as);return s.generateMipmaps=!0,s.minFilter=Qt,s.magFilter=Lt,s.needsUpdate=!0,s}function Nl(e,{data:t,bearing:s=180,offset:o=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),c=s*Math.PI/180,f=Math.cos(c),r=Math.sin(c),n=t?.coverGrid;if(n)for(let l=0;l<i.count;l++){const u=i.getX(l),d=i.getY(l),h=o[0]+u*f+d*r,m=o[1]-u*r+d*f;a[3*l]=Math.round(Ot(n,h,m)*255),a[3*l+1]=Math.round(Ot(n,h,m,"field")*255),a[3*l+2]=Math.round(Ot(n,h,m,"grass")*255)}e.setAttribute("siteCover",new gn(a,3,!0))}function Tl(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const i=t.count/o;for(let a=0;a<t.count;a++){const c=Math.floor(a/o),f=a%o,r=t.getZ(a),n=t.getX(a),l=t.getY(a);let u=0;for(let d=-1;d<=1;d+=2){let h=0,m=0;for(let p=0;p<3;p++){const y=d*(p===0?1:p===1?3:8),v=a+y*o,b=a+y;c+y>=0&&c+y<i&&(h=Math.max(h,(t.getZ(v)-r)/Math.abs(t.getX(v)-n))),f+y>=0&&f+y<o&&(m=Math.max(m,(t.getZ(b)-r)/Math.abs(t.getY(b)-l)))}u+=Math.min(1,h)+Math.min(1,m)}s[a]=Math.round(255*(1-.23*u))}}e.setAttribute("siteSky",new gn(s,1,!0))}const Pa={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Ba={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Wl=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Ol=`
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
    float street=texture2D(siteRoad,en/${Es}.+.5).r;
    float tail=smoothstep(${wt-12}.,${wt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Di}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Fi).toFixed(3)};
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
`;function Gl(e,{w:t,d:s,grain:o,data:i,geometry:a,shore:c,weather:f="clear",season:r="summer",night:n,sun:l,groundSun:u,bearing:d=180,offset:h=[0,0]}){const m=e.material,p=m.clone();Tl(a);const g=Vl(i?.distantRoads),y=Fs(),v=d*Math.PI/180,b=new Float32Array([Math.cos(v),Math.sin(v),...h]),w=S=>{const C=new Le(S);return f==="snow"&&C.lerp(new Le(14937070),.81),f==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new Le(3687519)),{value:C}},[M,z,k,x]=(Pa[r]||Pa.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:c||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:y},siteNoise:{value:o},sitePad:{value:new Tt(t/2,s/2)},siteSunDir:u||{value:new Je(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:k,siteSoil:x,siteHaze:{value:new Le(hs(f,n))},siteContrast:{value:n?.12:f==="clear"?1:.38},siteVisibility:{value:Ba[f]??Ba.clear}}),S.vertexShader=Wl+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=Ol+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),y.dispose(),p.dispose()}}const pn=480,Ra=32;function Ls(e,t){const s=[0];for(let o=t;o<e&&o<=pn;o+=t)s.push(o);for(let o=pn+Ra;o<e&&o<=2080;o+=Ra)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function Da(e,t,s,o){if(!e?.length)return null;const i=Ls(2112,o),a=i.length,c=new Uint8Array(a*a),f=r=>{let n=0,l=a-1;for(;l-n>1;){const u=n+l>>1;i[u]<=r?n=u:l=u}return n};for(const r of e){const n=Array.from({length:a},()=>[]);for(const l of[r.points,...r.holes||[]]){if(!l?.length)continue;let[u,d]=Jt(l.at(-1),s,t);for(const h of l){const[m,p]=Jt(h,s,t),g=Math.min(d,p),y=Math.max(d,p),v=b=>d===p?u:u+(m-u)*(b-d)/(p-d);for(let b=f(g),w=f(y);b<=w;b++){const M=i[b];g<=M&&M<y&&n[b].push(v(M));const z=d===p?u:v(Math.max(g,M)),k=d===p?m:v(Math.min(y,i[b+1]));if(Math.max(z,k)<i[0]||Math.min(z,k)>i.at(-1)||g>i.at(-1)||y<i[0])continue;const x=f(Math.min(z,k)),S=f(Math.max(z,k))+1;for(let C=x;C<=S;C++)c[b*a+C]=c[(b+1)*a+C]=1}u=m,d=p}}n.forEach((l,u)=>{l.sort((d,h)=>d-h);for(let d=1;d<l.length;d+=2){const h=f(l[d-1]),m=f(l[d]);for(let p=h;p<=m;p++)i[p]>=l[d-1]&&i[p]<=l[d]&&(c[u*a+p]=1)}})}return(r,n)=>!!c[f(n)*a+f(r)]}function Hl(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const i=o.getImageData(0,0,s,s).data;return(a,c,f=!1)=>{const r=Math.floor((a-e.west)*s/(e.east-e.west)),n=Math.floor((e.north-c)*s/(e.north-e.south));if(r<0||r>=s||n<0||n>=s)return null;const l=4*(r+n*s),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?null:d>32&&d<154&&d>u*1.01&&d>h*1.15&&d-h>11?!0:f&&d>20&&d<106&&u<118&&d>=u*.87&&d>h*1.04&&d-h>4}}catch{return null}finally{t.width=t.height=0}}function zn(e,t){const s=new Map,o=f=>Math.floor(f/48);function i(f,r=0,n=!1){if(!f.points?.length)return;let l=1/0,u=1/0,d=-1/0,h=-1/0;for(const[g,y]of f.points)l=Math.min(l,g),d=Math.max(d,g),u=Math.min(u,y),h=Math.max(h,y);const m=r+5,p={item:f,radius:r,road:n};for(let g=o(Math.max(l-m,e[0]-t));g<=o(Math.min(d+m,e[0]+t));g++)for(let y=o(Math.max(u-m,e[1]-t));y<=o(Math.min(h+m,e[1]+t));y++){const v=g*1e4+y;s.has(v)||s.set(v,[]),s.get(v).push(p)}}return{add:i,blocked:(f,r)=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:n,radius:l,road:u})=>He(n,f,!u)<(l+r+.65)**2),contains:f=>s.get(o(f[0])*1e4+o(f[1]))?.some(({item:r})=>He(r,f,!0)===0)}}function Yo(e,t=ss,s=!1){const o=new Zt({color:e,side:t});return o.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${s?"crownWeight":"(1.-smoothstep(12.,56.,cameraPosition.y))"}*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},o.customProgramCacheKey=()=>"horizon-vegetation-1",o}function ql(e){const t=Yo(16777215,ss,!0),s=t.onBeforeCompile,o=Ps();return t.userData.crownLayer=!0,t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v3":"horizon-crowns-v4",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:o},i.uniforms.canopyRange={value:e||3200},e&&(i.fragmentShader=i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),i.fragmentShader=`uniform float canopyRange;
`+i.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),i.vertexShader=`varying float crownWeight; varying vec4 crownUV;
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
      float id=float(gl_InstanceID);
      crownUV=vec4(uv,mod(id,2.),mod(floor(id*.5),2.));
    `),i.fragmentShader=`uniform sampler2D crowns; varying float crownWeight; varying vec4 crownUV;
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
        reflectedLight.directDiffuse*=.80;`)},t}function Xl({data:e,nearPoles:t=[],terrain:s,level:o,bearing:i=180,offset:a=[0,0],w:c=0,d:f=0,atlas:r,renderer:n,season:l,weather:u}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||n?.capabilities?.maxTextureSize<1024)return null;const h=d>0||n?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(F=>F?.points?.length),y=[...new Set([...m.land||[],...e.land||[]])],v=[...y.filter(F=>F.kind==="wood"&&F.points?.length),...g],b=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(o?.connected&&typeof s?.elevation=="function"),M=w&&b.length>0||g.length>0,{add:z,blocked:k}=zn(a,w?1800:601),x=zn(a,w?1800:601);for(const F of y)F.kind==="field"&&x.add(F,2);const S=(F,q)=>cs(e.coverGrid,F,q)||x.blocked(F,q);for(const F of b)z(F);for(const F of[...y,...e.distantBeach||[],...s?.coast||[]])(!F.kind||F.kind==="water"||F.kind==="beach"||F.ocean)&&z(F,3);for(const F of p)z(F,(F.width||5)/2,!0);const C=F=>Jt(F,i,a),j=([F,q])=>Math.hypot(F-a[0],q-a[1]),P=(F,q,ie=600,xe=140+q)=>{if(j(F)<xe||j(F)>ie-q||na(e,F)||k(F,q))return;const[te,re]=C(F);if(Math.abs(te)<c/2+q+15&&Math.abs(re)<f/2+q+15)return;const U=o?.(te,re)??0;if(Number.isFinite(U))return[te,U,re]},A=new vn,E=[],R=[],O=[],X=[],L=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(c/2,0,f/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let _=419;const V=()=>(_=_*16807%2147483647)/2147483647,Y=Hl(r?.far),Q=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],ve=[3826754,4550988,3365435,4880208],me=()=>{const F=Math.floor(E.length/2)%2===1,q=F?ve:Q;return{isConifer:F,color:new Le(q[Math.floor(V()*q.length)]).multiplyScalar(.82+V()*.2)}},fe=h?M?880:245:M?3e3:680,Ae=zn(a,w?1800:601),Me=zn(a,w?1800:601);for(const F of v){Ae.add(F);for(const q of F.holes||[])Me.add({points:q})}for(const F of y)F.kind==="grass"&&Me.add(F);const ce=(F,q)=>{if(!o)return 0;const[ie,xe]=C([F,q]),te=o(ie+12,xe),re=o(ie-12,xe),U=o(ie,xe+12),B=o(ie,xe-12);return[te,re,U,B].every(Number.isFinite)?Math.hypot(te-re,U-B)/24:0},Ue=(F,q)=>{if(!o)return 0;const[ie,xe]=C([F,q]),te=o(ie,xe);return Number.isFinite(te)?te:0},se=(F,q,ie=!1)=>{const xe=[F,q];if(Ae.contains(xe))return!0;if(Me.contains(xe))return!1;if(Ot(e.coverGrid,F,q)>.5)return!0;if(Ot(e.coverGrid,F,q,"grass")>.5)return!1;const te=!ie&&ce(F,q)>=.12;return Y?.(F,q,te)??(M&&te&&Ue(F,q)>12&&Ot(e.coverGrid,F,q,"field")<.3)},G=M?24:9;function I(F,q=600,ie=!1){if(L.length>=fe)return;const xe=q>600&&j(F)>480,te=ie?1.38+.55*V():(xe?2.75:2.15)+V()*(xe?2.45:2.1),re=P(F,te,q);if(!re||S(F,te*1.06)||L.some(de=>(F[0]-de[0])**2+(F[1]-de[1])**2<(q>600?G:9)))return;L.push(F);const{isConifer:U,color:B}=me(),[$,K,W]=re,J=te*(U?2.8+V()*1.35:2.3+V()*1.35),ae=V()*Math.PI*2;E.push([$,K+J*.5,W,te*(U?1.82:2.12),J,1,ae,B]),q<=600&&R.push([$,K+J*.17-.3,W,.2,J*.35+.6,.2,ae,4932411])}if(w&&(Y||e.coverGrid?.length||v.length)){const F=h?84:160,q=Math.floor(fe*.8);for(let ie=0;ie<F&&L.length<q;ie++){const xe=ie*(h?31:61)%F*2*Math.PI/F,te=Math.cos(xe),re=Math.sin(xe);let U=-1/0,B;const $=[];for(let W=180;W<1740;W+=h?60:32){const J=[a[0]+W*te,a[1]+W*re];if(!se(...J)||S(J,6))continue;const ae=P(J,6,1800);if(!ae)continue;const de=(ae[1]+10)/W;de>U&&(U=de,B=J),M&&W<1580&&ae[1]>8&&$.length<11&&ce(...J)>=.105&&$.push(J)}const K=B?[B,...$]:$;for(const W of K){const J=W===B?h?3:4:h?1:2;for(let ae=0;ae<J&&L.length<q;ae++){const de=(ae-(J-1)/2)*8,ge=V()*10-5,oe=[W[0]-re*de+te*ge,W[1]+te*de+re*ge];if(!se(...oe)||S(oe,6))continue;const ze=P(oe,6,1800);if(!ze)continue;const{isConifer:je,color:ke}=me(),[he,_e,Fe]=ze,Ke=11.5+V()*10;E.push([he,_e+Ke*.45,Fe,(je?7.8:9.4)+V()*2.8,Ke,1,0,ke]),L.push(oe)}}}}const ne=L.length,Se={left:640},N=Lo(p).map(F=>Us(F,null,Se));if(v.length||e.coverGrid?.length||Y){const F=Math.min(fe,L.length+(h?32:96)),q=(te,re)=>se(te,re,!0),ie=[];for(const te of N){if(te.bridge||te.tunnel||te.ramp||te.motorroad||!(te.width>=2&&te.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(te.roadClass))continue;let re=6;for(let U=1;U<te.points.length;U++){const[B,$]=te.points[U-1],K=te.points[U][0]-B,W=te.points[U][1]-$,J=Math.hypot(K,W);if(J>0&&J<2e3){for(;re<J;re+=11)for(const ae of[-1,1]){const de=ae*(te.width/2+5.7),ge=[B+(re*K-de*W)/J,$+(re*W+de*K)/J],oe=j(ge);oe>142&&oe<480&&ie.push({p:ge,dist:oe,ux:K/J,uy:W/J})}re-=J}}}let xe=0;for(const{p:te,ux:re,uy:U}of ie.sort((B,$)=>B.dist-$.dist)){if(L.length>=F||++xe>1200)break;const[B,$]=te;q(B,$)&&q(B-2*re,$-2*U)&&q(B+2*re,$+2*U)&&I(te,600,!0)}}const ye=M?3800:2300;if(Y||v.length||e.coverGrid?.length)for(let F=0;F<ye&&L.length<fe;F++){const q=F*2.39996323,ie=145+450*V(),xe=a[0]+ie*Math.cos(q),te=a[1]+ie*Math.sin(q);if(!se(xe,te))continue;const re=3+Math.floor((M?9:7)*V());for(let U=0;U<re;U++){const B=xe+V()*34-17,$=te+V()*24-12;se(B,$)&&I([B,$])}}if(M)for(let F=0;F<5400&&L.length<fe;F++){const q=(F+317)*2.39996323,ie=220+1360*Math.sqrt(V()),xe=a[0]+ie*Math.cos(q),te=a[1]+ie*Math.sin(q);if(ce(xe,te)<.1||Ue(xe,te)<=8||!se(xe,te))continue;const re=2+Math.floor(4*V());for(let U=0;U<re&&L.length<fe;U++){const B=xe+V()*36-18,$=te+V()*36-18;ce(B,$)>=.095&&se(B,$)&&I([B,$],1650)}}const be=zn(a,601);L.forEach((F,q)=>{j(F)<=606&&be.add({points:[F,F]},E[q][3]/2,!0)});const Pe=(F,q)=>{if(be.blocked(F,q))return;const ie=P(F,q,600,0);return ie&&{y:ie[1]}};for(const F of N){if(X.length>=(h?28:70))break;const q=F.width||5;if(F.bridge||F.tunnel||F.ramp||F.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(F.roadClass)||q<2||q>17||!F.points?.length)continue;let ie=ms,xe=0,te;for(let re=1;re<F.points.length;re++){const[U,B]=F.points[re-1],$=F.points[re][0]-U,K=F.points[re][1]-B,W=Math.hypot($,K);if(W>0&&W<3e3){for(;ie<W&&!(X.length>=(h?28:70));ie+=It,xe+=It){const J=gs(q),ae=[U+(ie*$-J*K)/W,B+(ie*K+J*$)/W];if(j(ae)+fn<=Qn){const Fe=t.find(Oe=>Oe.sign===1&&Oe.width===q&&Oe.roadClass===F.roadClass&&Math.hypot(Oe.en[0]-ae[0],Oe.en[1]-ae[1])<.01);if(!Fe){te=null;continue}const Ke={...Fe,station:xe,near:!0};te&&!te.near&&Io(te,Ke,Pe,R,4),te=Ke;continue}const de=P(ae,fn,600,0);if(!de||X.some(Fe=>Math.hypot(Fe[0]-ae[0],Fe[1]-ae[1])<28))continue;X.push(ae);const[ge,oe,ze]=de,je=10.9+.9*Math.sin(ae[0]+ae[1]),ke=Math.PI/2-Math.atan2(K,$)-i*Math.PI/180;O.push([ge,oe+je*.5-.35,ze,.34,je+.7,.34,ke,7960171]),R.push([ge,oe+je-.6,ze,2.3,.22,.22,ke,5262920]);const he=[-.91,-.49,.49,.91].map(Fe=>[ge+Math.cos(ke)*Fe,oe+je-.37,ze-Math.sin(ke)*Fe,.13,.24,.13,0,7831413]);R.push(...he);const _e={station:xe,angle:ke,sign:1,en:ae,top:oe+je-.25,studs:he};Io(te,_e,Pe,R,4),te=_e}ie-=W}}}function T(F,q){F.name=q,F.userData.siteBackdrop=F.userData.__noGtao=!0;const ie=F.material.userData.crownLayer?E.reduce((xe,te)=>Math.max(xe,te[1]),-1/0)+190:56;F.onBeforeRender=(xe,te,re)=>{F.geometry.setDrawRange(0,re.matrixWorld.elements[13]>=ie?0:1/0)},A.add(F)}function ee(F,q,ie,xe=Yo(16777215)){const te=new cn(q,xe,F.length),re=new ta,U=new Le;F.forEach(([B,$,K,W,J,ae,de,ge],oe)=>{re.position.set(B,$,K),re.scale.set(W,J,ae),F[oe][9]?re.quaternion.copy(F[oe][9]):re.rotation.set(0,de,0),re.updateMatrix(),te.setMatrixAt(oe,re.matrix),te.setColorAt(oe,U.set(ge))}),T(te,ie)}const H={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};E.length&&ee(E,new hn,"원경 수관",ql(w?H[u]??H.clear:0)),O.length&&ee(O,new Fo(.5,.5,1,16),"원경 전주 몸통"),R.length&&ee(R,new Do,"원경 줄기와 전주");const le=new Set([...e.buildings||[],...e.extra||[],...o?.connected?e.distantBuildings||[]:[]]),ue=[];for(const F of b){if(ue.length>(h?3500:9600))break;if(le.has(F)||!(F.height>0&&F.height<=650)||!F.points?.length||F.points.some(re=>j(re)<140||j(re)>600))continue;const q=At(F,C,96);if(!q)continue;const ie=q.rings.flat(),xe=ie.map(([re,U])=>o?.(re,U)??0),te=xe.reduce((re,U)=>re+U,0)/xe.length+Number(F.height);if(!(!Number.isFinite(te)||Math.max(...xe)>=te)){for(const re of q.faces)for(const U of re)ue.push(ie[U][0],te,ie[U][1]);for(const re of q.rings)for(let U=0;U<re.length;U++){const[B,$]=re[U],[K,W]=re.at(U-1),J=Math.min(o?.(B,$)??0,o?.(K,W)??0)-.5;ue.push(B,J,$,B,te,$,K,te,W,B,J,$,K,te,W,K,J,W)}le.add(F)}}if(ue.length){const F=new Mt;F.setAttribute("position",new Ye(ue,3)),F.computeVertexNormals(),T(new dt(F,Yo(10328718,en)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:L.length,poles:X.length,ridgeTrees:ne},{group:A,dispose(){A.removeFromParent();for(const F of A.children)F.dispose?.(),F.geometry.dispose(),F.material.dispose();A.clear()}}):null}function Yl(e,t,s){const o=e.indexOf(0),i=t.indexOf(0),a=t.length;let c,f;const r={minimum:-1/0,ground:0};return(n,l)=>{if(n===c&&l===f||(c=n,f=l,r.minimum=-1/0,r.ground=0,o<0||i<0||!Number.isFinite(n)||!Number.isFinite(l)))return r;const u=n<0?-1:1,d=l<0?-1:1;let h=o-(n<0?1:0),m=i-(l<0?1:0),p=0;function g(y,v){r.minimum=Math.max(r.minimum,(v-.2)/y+1.7),y===1&&(r.ground=v)}for(;h>=0&&h+1<e.length&&m>=0&&m+1<a;){const y=n===0?1/0:e[n>0?h+1:h]/n,v=l===0?1/0:t[l>0?m+1:m]/l,b=Math.min(y,v,1),w=e[h+1]-e[h],M=t[m+1]-t[m],z=h*a+m,k=s.getZ(z),x=s.getZ(z+a+1),S=n/w-l/M;if(S!==0){const A=(e[h]/w-t[m]/M)/S;A>p&&A<b&&g(A,k+(x-k)*(n*A-e[h])/w)}const C=(n*b-e[h])/w,j=(l*b-t[m])/M,P=s.getZ(z+(C>j?a:1));if(g(b,k*(1-Math.max(C,j))+P*Math.abs(C-j)+x*Math.min(C,j)),b===1)break;y<=v&&(h+=u),v<=y&&(m+=d),p=b}return r}}const qe=16,Cn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Kl({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:i,data:a,connected:c=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...s);if(!Number.isFinite(f))return null;const r=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&!M.channel&&M.points?.length>2).map(M=>{let z=1/0,k=1/0,x=-1/0,S=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),x=Math.max(x,C),S=Math.max(S,j),k=Math.min(k,j);return{a:M,l:z-44,b:k-44,r:x+44,t:S+44}}),n=t*Math.PI/180,l=Math.cos(n),u=Math.sin(n),d=c?pn/qe:16,h=2*d+1,m=new Float32Array(h*h),p=c?Da(e.coast,s,t,qe):null,g=c&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,y=Da(g,s,t,qe);let v=0;function b(M,z){const k=Math.hypot(M,z);if(k>=2064||p?.(M,z))return 0;const x=s[0]-M*l-z*u,S=s[1]+M*u-z*l,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-i/2);let j=Cn((C-qe)/32);if(c&&(j*=Cn((2064-k)/220)),y?.(M,z)&&(j*=.12),c||(j*=Cn((243-k)/55)*Cn((224-Math.max(Math.abs(x),Math.abs(S)))/45)),!j)return 0;for(const{a:O,l:X,b:L,r:_,t:V}of r){if(x<X||x>_||S<L||S>V)continue;const Y=Math.sqrt(He(O,[x,S],!0));if(j=Math.min(j,Cn((Y-23)/21)),j===0)break}if(!j)return 0;const P=k>2e3?2e3/k:1,A=s[0]+(x-s[0])*P,E=s[1]+(S-s[1])*P,R=e.edgeWeight?.(A,E)??1;return R?((e.surfaceElevation??e.elevation)(A,E)-f)*R*j:0}for(let M=-d;M<=d;M++)for(let z=-d;z<=d;z++){const k=b(M*qe,z*qe);if(!Number.isFinite(k))return null;m[(M+d)*h+z+d]=k,v=Math.max(v,Math.abs(k))}if(!c&&v<.25)return null;function w(M,z){if(c&&Math.max(Math.abs(M),Math.abs(z))>=pn){const E=b(M,z);return Number.isFinite(E)?E:0}const k=M/qe+d,x=z/qe+d,S=Math.floor(k),C=Math.floor(x);if(S<0||S>=h-1||C<0||C>=h-1)return 0;const j=k-S,P=x-C,A=S*h+C;return(1-Math.max(j,P))*m[A]+Math.min(j,P)*m[A+h+1]+(j>P?(j-P)*m[A+h]:(P-j)*m[A+1])}return c&&(w.connected=!0),w}function Fa(e,t,s,o,i){let a=Math.min(e(t,s),e(o,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(i))>=pn&&(a=Math.min(a,e((t+o)/2,(s+i)/2)));for(let c=0;c<3;c++){const f=c===0?t:c===1?s:t-s,r=c===0?o:c===1?i:o-i,n=Math.max(f,r);for(let l=(Math.floor(Math.min(f,r)/qe)+1)*qe;l<n;l+=qe){const u=(l-f)/(r-f);a=Math.min(a,e(t+(o-t)*u,s+(i-s)*u))}}return a}function oo(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),o=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,n])=>Array.from(n.array.subarray(r*n.itemSize,(r+1)*n.itemSize))),c=r=>{let n=0;for(let l=0;l<s.length;l++){const u=s[l][1].itemSize;for(let d=0;d<u;d++,n++)o[l].push(n===1?r[n]+t(r[0],r[2]):r[n])}};function f(r,n){if(n===3){for(let v=2;v<r.length;v++)c(r[0]),c(r[v-1]),c(r[v]);return}const l=v=>n===0?v[0]:n===1?v[2]:v[0]-v[2];let u=1/0,d=-1/0;for(const v of r)u=Math.min(u,l(v)),d=Math.max(d,l(v));const h=Math.round((u+d)/(2*qe))*qe;if(h<=u+1e-5||h>=d-1e-5)return f(r,n+1);const m=[],p=[];let g=r.at(-1),y=l(g)-h;for(const v of r){const b=l(v)-h;if(y*b<0){const w=y/(y-b),M=g.map((z,k)=>z+(v[k]-z)*w);m.push(M),p.push(M)}b<=0&&m.push(v),b>=0&&p.push(v),g=v,y=b}m.length>=3&&f(m,n),p.length>=3&&f(p,n)}for(let r=0;r<i.count;r+=3)f([a(r),a(r+1),a(r+2)],0);s.forEach(([r,n],l)=>e.setAttribute(r,new gn(new n.array.constructor(o[l]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function $l(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const c=3*s[a],f=3*s[a+1],r=3*s[a+2],n=t[r]-t[f],l=t[r+1]-t[f+1],u=t[r+2]-t[f+2],d=t[c]-t[f],h=t[c+1]-t[f+1],m=t[c+2]-t[f+2],p=l*m-u*h,g=u*d-n*m,y=n*h-l*d;for(let v=a;v<a+3;v++){const b=3*s[v];o[b]+=p,o[b+1]+=g,o[b+2]+=y}}for(let a=0;a<o.length;a+=3){const c=o[a],f=o[a+1],r=o[a+2],n=1/(Math.sqrt(c*c+f*f+r*r)||1);o[a]=c*n,o[a+1]=f*n,o[a+2]=r*n}const i=new gn(o,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function sa(e,t,s=!1,o=!1){const{width:i,height:a}=e.parameters,c=t.connected?pn/qe:16,f=y=>{if(t.connected)return Ls(o?Math.max(y/2,2112):y/2,qe);const v=[-y/2];for(let b=-c;b<=c;b++)Math.abs(b*qe)<y/2&&v.push(b*qe);return v.push(y/2),v},r=f(i),n=f(a),l=[],u=[],d=[],h=n.length;function m(y,v){const b=s?y:-y,w=-v,M=l.length/3;return l.push(b,w,t(y,v)),u.push(b/i+.5,w/a+.5),M}for(const y of r)for(const v of n)m(y,v);function p(y,v,b){s?d.push(y,b,v):d.push(y,v,b)}for(let y=0;y<r.length-1;y++)for(let v=0;v<h-1;v++){const b=y*h+v,w=b+h,M=b+h+1,z=b+1,k=r[y],x=n[v],S=r[y+1],C=n[v+1];if(S-k===qe&&C-x===qe||Math.max(Math.abs(k),Math.abs(x),Math.abs(S),Math.abs(C))>c*qe){p(b,w,M),p(b,M,z);continue}const j=qe*(Math.floor(k/qe)-Math.floor(x/qe));if(k-C>=j||S-x<=j){p(b,w,M),p(b,M,z);continue}const P=[[b,k,x],[w,S,x],[M,S,C],[z,k,C]],A=[],E=[];for(let R=0;R<4;R++){const[O,X,L]=P[R],[,_,V]=P[(R+1)%4],Y=X-L-j,Q=_-V-j;if(Y>=0&&A.push(O),Y<=0&&E.push(O),Y*Q<0){const ve=m(X+(_-X)*Y/(Y-Q),L+(V-L)*Y/(Y-Q));A.push(ve),E.push(ve)}}for(const R of[A,E])for(let O=2;O<R.length;O++)p(R[0],R[O-1],R[O])}const g=new Mt;return g.setAttribute("position",new Ye(l,3)),g.setAttribute("uv",new Ye(u,2)),g.setIndex(d),$l(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=Yl(r,n,g.attributes.position)),g}function Zl(e,t,s){if(!t)return;const o=new Map;function i(c){if(!c?.isMesh||c.geometry.type!=="PlaneGeometry"||c.rotation.x!==-Math.PI/2||!c.userData.reviewGround&&!c.material.isShadowMaterial&&c.name!=="site-weather-ground"&&!(c.userData.siteBackdrop&&c.position.y===.025))return;const f=c.geometry,r=sa(f,t,!1,!!c.userData.reviewGround);let n;t.connected&&c.userData.reviewGround&&s?.grain&&c.material?.isMeshBasicMaterial&&(Nl(r,s),n=Gl(c,{...s,geometry:r})),o.set(c,{original:f,placed:r,reset:n}),c.geometry=r}const a=c=>i(c.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[c,{original:f,placed:r,reset:n}]of o)n?.(),c.geometry===r&&(c.geometry=f),r.dispose();o.clear()}}function Ia(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const i=o.getImageData(0,0,t,t).data;return(a,c,f=!1)=>{const r=Math.floor(t*(a-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-c)/(e.north-e.south));if(!(r>=0&&n>=0&&r<t&&n<t))return null;const l=4*(r+n*t),u=i[l],d=i[l+1],h=i[l+2];return i[l+3]<=200?!1:d>32&&d<152&&d>u*1.03&&d>h*1.16&&d-h>12?!0:f&&d>20&&d<105&&u<118&&d>=u*.88&&d>h*1.05&&d-h>4}}catch{return null}finally{s.width=s.height=0}}const jn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),zo=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(jn),Xt=Qn;function Jl({data:e,terrain:t,level:s,bearing:o=180,offset:i=[0,0],w:a,d:c,atlas:f,renderer:r,season:n,layout:l,sun:u,weather:d,night:h}={}){if(!e||!(a>0&&c>0)||!i.every(Number.isFinite)||!Number.isFinite(o))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Ks(m),g=r?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const y=p===2||g<2048,v=y?6:12,b=y?28:64,w=U=>Jt(U,o,i),M=s||l?.level||(()=>0),z=e.full||e,k=(e.roads||[]).filter(jn),{visual:x}=Oo({...e,roads:k,full:e.full&&{...z,roads:z.roads||k}}),S=Cs(x,w,a,c,i),C=zo(z.buildings,e.buildings,e.extra),j=zo(z.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(jn),A=[...j.filter(U=>U.kind==="wood"),...P],E=j.filter(U=>U.kind==="field"),R=(U,B)=>{if(!s&&!l?.level)return 0;const $=M(U+4,B),K=M(U-4,B),W=M(U,B+4),J=M(U,B-4);return[$,K,W,J].every(Number.isFinite)?Math.hypot($-K,W-J)/8:0};let O=P.length>0;if(!O&&(s||l?.level))for(let U=0;U<16;U++){const B=U*Math.PI/8;if(R(85*Math.cos(B),85*Math.sin(B))>=.14){O=!0;break}}const X=y?O?108:38:O||A.length?320:180,L=[],_=[],V=[],Y=[],Q=[];function ve(U,B=0,$=!0,K=!1){let W=1/0,J=-1/0,ae=1/0,de=-1/0;for(const[ze,je]of U.points)W=Math.min(W,ze),J=Math.max(J,ze),ae=Math.min(ae,je),de=Math.max(de,je);const[ge,oe]=i;ge<W-Xt-B||ge>J+Xt+B||oe<ae-Xt-B||oe>de+Xt+B||L.push({row:U,l:W-B,r:J+B,b:ae-B,t:de+B,pad:B,closed:$,fence:K})}for(const U of[...C,...(e.distantBuildings||[]).filter(jn)])ve(U,.45);for(const U of[...j,...(t?.coast||[]).filter(jn)])(!U.kind||U.ocean||["water","beach"].includes(U.kind))&&ve(U,1);for(const U of zo(z.roads,x.roads,e.distantRoads))ve(U,(U.width||5)/2+.45,!1);for(const U of S)ve({points:[U.a,U.b]},U.width/2+.22,!1,U.kind==="fence");for(const U of e.gates||[])ve({points:[U]},2.5,!1);for(const U of e.gaps||[])ve({points:[[U.west,U.north],[U.east,U.north],[U.east,U.south],[U.west,U.south]]});l?.group?.traverse?.(U=>{for(const B of U.userData.treeShadows||[])_.push(B)});function me(U,B,$=!1,K=!1,W=null){const[J,ae]=U,[de,ge]=w(U);if(Math.hypot(de,ge)+B>Xt||Math.max(Math.abs(J),Math.abs(ae))+B>wt||Math.abs(de)<a/2+15+B&&Math.abs(ge)<c/2+15+B)return;for(const he of L){if(J+B<he.l||J-B>he.r||ae+B<he.b||ae-B>he.t||$&&he.fence)continue;if((he.row.points.length===1?(J-he.row.points[0][0])**2+(ae-he.row.points[0][1])**2:He(he.row,U,he.closed))<=(he.pad+B)**2)return}const oe=K?.68:1;if(_.some(he=>he!==W&&(he.x-de)**2+(he.z-ge)**2<((he.r+B)*oe+(K?0:.28))**2))return;const ze=M(de,ge);if(!Number.isFinite(ze))return;const je=K?1.35:.65,ke=K?.35:.1;for(const[he,_e]of[[B,0],[0,B],[-B,0],[0,-B]]){const Fe=M(de+he,ge+_e);if(!Number.isFinite(Fe)||Math.abs(Fe-ze)>B*je+ke)return}return{x:de,y:ze,z:ge,r:B}}let fe=0;const Ae=S.filter(U=>U.kind==="fence").sort((U,B)=>{const $=((U.a[0]+U.b[0])*.5-i[0])**2+((U.a[1]+U.b[1])*.5-i[1])**2,K=((B.a[0]+B.b[0])*.5-i[0])**2+((B.a[1]+B.b[1])*.5-i[1])**2;return $-K}),Me=y?2.4:2;for(const U of Ae){if(fe>=b)break;const[B,$]=U.a,K=U.b[0]-B,W=U.b[1]-$,J=Math.hypot(K,W),ae=Math.max(1,Math.ceil(J/Me)),de=U.height??1.4,ge=U.agri?.075:.095,oe=U.agri?4020292:5988711,ze=U.agri?6060131:9212568;for(let je=0;je<=ae&&fe<b;je++){const ke=me([B+K*je/ae,$+W*je/ae],.12,!0);if(!ke)continue;const{x:he,y:_e,z:Fe}=ke;_.push(ke),fe++,Y.push([he,_e+de*.5-.11,Fe,ge,de+.22,ge,0,oe],[he,_e+de+.02,Fe,ge*1.34,.06,ge*1.34,0,ze])}}const ce=(U,B)=>U[0]-B[0]||U[1]-B[1],Ue=Lo(k);let se=Ue;Ue.length===k.length?x.roads!==k&&(se=Lo(x.roads)):Ue.some(U=>U.points.length>2)&&(se=Oo({roads:Ue}).visual.roads);const G=[],I=[];for(const U of se){if(U.bridge||U.tunnel||U.ramp||U.motorroad||!["minor","service","tertiary","secondary"].includes(U.roadClass)||!(U.width>=2&&U.width<=14)||V.length>=v)continue;let B=ms,$=0,K;const W=U.points.reduce((J,ae,de,ge)=>de?J+Math.hypot(ae[0]-ge[de-1][0],ae[1]-ge[de-1][1]):0,0);for(let J=1;J<U.points.length&&V.length<v;J++){const[ae,de]=U.points[J-1],ge=U.points[J][0]-ae,oe=U.points[J][1]-de,ze=Math.hypot(ge,oe);if(ze>0&&ze<2e3){for(;B<ze&&V.length<v;B+=It)if(!($+B<4||W-$-B<4)&&!(B<4&&J>1&&!Eo(U.points[J-2],U.points[J-1],U.points[J]))&&!(ze-B<4&&J+1<U.points.length&&!Eo(U.points[J-1],U.points[J],U.points[J+1])))for(const je of[1,-1]){const ke=je*gs(U.width),he=[ae+(B*ge-ke*oe)/ze,de+(B*oe+ke*ge)/ze];if(je===1&&Math.hypot(he[0]-i[0],he[1]-i[1])+fn>Xt)break;const _e=me(he,fn);if(!_e||V.some(ot=>Math.hypot(ot.x-_e.x,ot.z-_e.z)<23))continue;const{x:Fe,y:Ke,z:Oe}=_e,$e=8.65+.36*Math.sin(Fe+Oe),Xe=-Math.atan2(oe,ge)-o*Math.PI/180+Math.PI/2;V.push(_e),Y.push([Fe,Ke+$e/2-.3,Oe,.21,$e+.6,.21,0,10328462,!0],[Fe,Ke+$e-.43,Oe,2.15,.13,.13,Xe,7169886]);for(const ot of[-.91,-.49,.49,.91])Y.push([Fe+Math.cos(Xe)*ot,Ke+$e-.25,Oe-Math.sin(Xe)*ot,.11,.24,.11,0,7831413]);const ht={pos:_e,en:he,sign:je,angle:Xe,width:U.width,roadClass:U.roadClass,station:$+B,top:Ke+$e-.13,studs:Y.slice(-4)};if(Io(K,ht,(ot,kt)=>me(ot,kt,!1,!1,K.pos),Y)&&G.push({points:[K.en,he],bottom:Math.min(K.top,ht.top)-.62}),K=ht,I.push(ht),je===1&&Math.hypot(Fe,Oe)>Qn-It-fn)for(const ot of[-It,It]){if(ht.station+ot<0||ht.station+ot>W)continue;const kt=[he[0]+ot*ge/ze,he[1]+ot*oe/ze],[jt,Z]=w(kt);if(Math.hypot(jt,Z)+fn<=Qn)continue;const pe=M(jt,Z);Number.isFinite(pe)&&G.push({points:[he,kt],bottom:Math.min(ht.top,pe+9.75)-.62})}_.push(_e);break}$+=ze,B-=ze}}}const ne=Ia(f?.near),Se=Ia(f?.far),N=(U,B,$=!1)=>ne?.(U,B,$)??Se?.(U,B,$),ye=(U,B)=>U.some($=>He($,B,!0)===0),be=j.filter(U=>U.kind==="grass").concat(A.flatMap(U=>(U.holes||[]).map(B=>({points:B}))));let Pe=13791;const T=()=>(Pe=Pe*16807%2147483647)/2147483647;function ee(U,B,$=!1){if(cs(e.coverGrid,U,B)||E.some(W=>He(W,U,!0)<=B*B))return;const K=me(U,B,!1,$);if(K){for(const W of G)if(He(W,U,!1)<(B+1.1)**2&&(K.cap=Math.min(K.cap??1/0,W.bottom-K.y-1.85),K.cap<2))return;return K}}function H(U,B=!1){_.push(U);const{x:$,y:K,z:W,r:J}=U,ae=B?.58+J*(.64+.46*T()):.48+J*(.55+.5*T()),de=B?J*(.76+.22*T()):J*(.72+.28*T());Q.push([$,K-.15,W,J,ae,de,T()*6.283,new Le(.72+.24*T(),.75+.22*T(),.7+.22*T()),B?1:0,null,U.cap])}const le=[];for(const U of se){if(U.bridge||U.tunnel||U.ramp||U.motorroad||!(U.width>=2&&U.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(U.roadClass))continue;const B=[];let $=6;for(let K=1;K<U.points.length;K++){const[W,J]=U.points[K-1],ae=U.points[K][0]-W,de=U.points[K][1]-J,ge=Math.hypot(ae,de);if(ge>0&&ge<2e3){for(;$<ge;$+=11){const oe=$;for(const ze of[-1,1]){const je=ze*(U.width/2+3.1),ke=[W+(oe*ae-je*de)/ge,J+(oe*de+je*ae)/ge],he=Math.hypot(ke[0]-i[0],ke[1]-i[1]);he<Xt&&B.push({p:ke,dist:he})}}$-=ge}}B.sort((K,W)=>K.dist-W.dist||ce(K.p,W.p)),B.forEach((K,W)=>le.push({...K,rank:W}))}for(const{p:U}of le.sort((B,$)=>B.rank-$.rank||B.dist-$.dist||ce(B.p,$.p))){if(Q.length>=(y?16:32))break;if(ye(E,U))continue;const B=ee(U,1.32+T()*1.15);!B||Q.some(([$,,K])=>Math.hypot(B.x-$,B.z-K)<8)||H(B,Q.length%4===1)}const ue=Q.length,F=y?O?920:380:O||A.length?2600:1100;if(ne||Se||A.length||e.coverGrid?.length||O)for(let U=0;U<F&&Q.length<X;U++){const B=U*2.399963,$=16+116*Math.sqrt(T()),K=i[0]+$*Math.cos(B),W=i[1]+$*Math.sin(B),J=[K,W],[ae,de]=w(J),ge=R(ae,de)>=.15,oe=ye(A,J);if(!oe&&ye(be,J))continue;const ze=oe||Ot(e.coverGrid,K,W)>=.52;if(!ze&&Ot(e.coverGrid,K,W,"grass")>.5)continue;if(!ze){if(ge&&!ne&&!Se){if(C.some(ke=>He(ke,J,!0)<225))continue}else if(!N(K,W,ge)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([ke,he])=>N(K+ke,W+he,ge)).length<(ge?2:3))continue}const je=ee(J,1.25+2.35*T(),ze||ge);je&&H(je,T()<(ge||ye(P,J)?.54:.44))}if(!Q.length&&!Y.length)return null;const q=new vn,ie=new ta,xe=new Le;q.name="근경 식생·도로변 시설",q.userData.siteBackdrop=!0,q.userData.counts={trees:Q.length,roadside:ue,poles:V.length,posts:fe},q.position.set(a/2,0,c/2),q.scale.x=-1;function te(U,B,$,K){const W=new cn(B,$,K.length);W.name=U,W.receiveShadow=!0,W.userData.siteBackdrop=W.userData.__noGtao=!0,K.forEach(([J,ae,de,ge,oe,ze,je,ke],he)=>{ie.position.set(J,ae,de),ie.scale.set(ge,oe,ze),K[he][9]?ie.quaternion.copy(K[he][9]):ie.rotation.set(0,je,0),ie.updateMatrix(),W.setMatrixAt(he,ie.matrix),W.setColorAt(he,xe.set(ke))}),B.morphAttributes.position&&(K.forEach((J,ae)=>W.setMorphAt(ae,{morphTargetInfluences:[J[8]?1:0]})),W.morphTexture.needsUpdate=!0),q.add(W)}Y.length&&te("도로변 전주·울타리 기둥",Mr(Y),new Zt,Y);let re;if(Q.length){const U=Is(q,null);q.userData.applySeason({season:n});const B=[],$=[Q.filter(K=>!K[8]),Q.filter(K=>K[8]===1)];(!$[0].length||!$[1].length)&&($[0]=Q.filter((K,W)=>W%2===0),$[1]=Q.filter((K,W)=>W%2===1));for(let K=0;K<2&&K<Q.length;K++){const W=$[K];if(!W.length)continue;const J=K===1,ae=Go();if(Ho(ae,0,0,J?.76:.68,J?47:89,0,!0,0,J),!J)for(let oe=1;oe<ae.pos.length;oe+=3)ae.pos[oe]*=1.31;for(let oe=0;oe<6;oe++){const ze=oe*2.4+K,je=J?.47-.047*oe:.43+.045*Math.sin(5*oe+K),ke=J?.36+.24*oe:.69+.06*oe,he=ae.pos.length;Ho(ae,0,0,je,21+oe*3,ze,!0,ke,J);let _e=0;for(let Oe=he;Oe<ae.pos.length;Oe+=3)_e=Math.max(_e,ae.pos[Oe+1]-ke);const Fe=J?1.4+.21*oe:1.95+.12*Math.sin(oe*3)+.045*oe,Ke=J?.49-.06*oe:.47+.045*Math.cos(oe*4);for(let Oe=he;Oe<ae.pos.length;Oe+=3){const $e=(ae.pos[Oe+1]-ke)/_e,Xe=Ke*Math.min(1,$e*1.8);ae.pos[Oe]+=Xe*Math.cos(ze),ae.pos[Oe+1]=ke+(Fe-ke)*$e,ae.pos[Oe+2]+=Xe*Math.sin(ze)}}for(let oe=0;oe<ae.pos.length;oe+=3){const ze=ae.pos[oe+1],je=1/Math.max(1,Math.hypot(ae.pos[oe],ae.pos[oe+2]));if(ae.pos[oe]*=je,ae.pos[oe+2]*=je,ae.uv[oe+2]<0)continue;const ke=1.48+1.15*Math.min(1,ze/2.5);for(let he=0;he<3;he++)ae.rgb[oe+he]*=ke}let de=0;for(let oe=1;oe<ae.pos.length;oe+=3)de=Math.max(de,ae.pos[oe]);for(const oe of W)oe[10]&&(oe[4]=Math.min(oe[4],oe[10]/de)),B.push({x:oe[0],z:oe[2],r:oe[3],h:de*oe[4],evergreen:J});qo(q,"근경 수목",ae,U);const ge=q.children.at(-1);q.remove(ge),te(ge.name,ge.geometry,ge.material,W)}if(delete q.userData.treeShadows,r?.domElement&&(re=Ds([],B)),re){if(s){const K=re.mesh.geometry;re.mesh.geometry=sa(K,s,!0),K.dispose()}re.mesh.name="근경 수목 그림자",re.paint(d,h,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,n),q.add(re.mesh)}}return{group:q,poleEnds:I,dispose(){q.removeFromParent(),re&&(q.remove(re.mesh),re.dispose(),re=null);for(const U of q.children)U.dispose(),U.geometry.dispose(),U.material.dispose();q.clear()}}}const Ko=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Un=512,Co=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Ql=`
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
}`,ec=`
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
}`,tc=`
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
}`;function Ea(e,t){const s=new is(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const o of s.textures)o.minFilter=Lt,o.magFilter=Lt,o.wrapS=ca,o.wrapT=ca,o.generateMipmaps=!1;return s}function nc(e,t){const s=t?.image;if(!e?.render||!s?.width||!s?.height)return null;const o=Math.max(64,Math.min(1024,s.width>=512?s.width>>1:s.width)),i=Math.max(64,Math.min(1024,s.height>=512?s.height>>1:s.height)),a=Ea(o,i),c=Ea(o,i),f=new Mt;f.setAttribute("position",new Ye([-1,-1,0,3,-1,0,-1,3,0],3));const r=new Js(-1,1,1,-1,0,1),n=new Qs,l=new dt(f,null);l.frustumCulled=!1,n.add(l);const u=new po({glslVersion:mo,vertexShader:Co,fragmentShader:Ql,uniforms:{nearMap:{value:t},texel:{value:new Tt(1/s.width,1/s.height)}},depthTest:!1,depthWrite:!1}),d=new po({glslVersion:mo,vertexShader:Co,fragmentShader:ec,uniforms:{featA:{value:c.textures[0]},featB:{value:c.textures[1]},stepUv:{value:new Tt(1/o,1/i)}},depthTest:!1,depthWrite:!1}),h=new po({glslVersion:mo,vertexShader:Co,fragmentShader:tc,uniforms:{srcA:{value:a.textures[0]},srcB:{value:a.textures[1]},axisStep:{value:new Tt(1/o,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(c),e.render(n,r),l.material=d,e.setRenderTarget(a),e.render(n,r),l.material=h,e.setRenderTarget(c),e.render(n,r),h.uniforms.srcA.value=c.textures[0],h.uniforms.srcB.value=c.textures[1],h.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(a),e.render(n,r)}catch{return a.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,c.dispose(),u.dispose(),d.dispose(),h.dispose(),f.dispose()}return{weightA:a.textures[0],weightB:a.textures[1],width:o,height:i,bytes:o*i*4*2,dispose(){a.dispose()}}}const oc=`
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
};`;async function ac(e,t,s){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const o=URL.createObjectURL(new Blob([oc],{type:"text/javascript"})),i=new Worker(o);return new Promise((a,c)=>{const f=()=>{s?.removeEventListener("abort",r),i.terminate(),URL.revokeObjectURL(o)},r=()=>{f(),c(new DOMException("Aborted","AbortError"))};if(s?.aborted){r();return}s?.addEventListener("abort",r,{once:!0}),i.onmessage=n=>{f(),a(n.data?.ok?new Uint8Array(n.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function sc(e,t,s){const o=t*t*4,i=new Uint8Array(o*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const c=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const r=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:s});if(!r.ok)throw new Error("material");const n=await createImageBitmap(await r.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||n.width!==t||n.height!==t)throw new Error("material size");c.drawImage(n,0,0),i.set(c.getImageData(0,0,t,t).data,f*o)}finally{n.close()}}return i}finally{a.width=a.height=0}}async function ic(e,t){const o=globalThis.location?.href??"http://127.0.0.1/",i=Ko.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,o).href),a=await ac(i,Un,e)??await sc(i,Un,e),c=new ei(a,Un,Un,Ko.length);return c.wrapS=c.wrapT=Bn,c.generateMipmaps=!0,c.minFilter=Qt,c.magFilter=Lt,c.anisotropy=t,c.needsUpdate=!0,c}function rc(e,t,s,o){const i=e.domElement,a=new AbortController,{signal:c}=a,f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Je(...o.dir).normalize()}};let r=!1,n=!1,l=null;function u(h){n||!h?.near?.texture||(l?.dispose(),l=nc(e,h.near.texture),f.scanWeightA.value=l?.weightA??null,f.scanWeightB.value=l?.weightB??null,f.scanWeightsReady.value=l?1:0)}u(t);async function d(){const h=setTimeout(()=>a.abort(),14e3);try{const m=e.capabilities.getMaxAnisotropy?.()||1,p=await ic(c,m);if(n||c.aborted)throw p.dispose(),new Error("aborted");f.scanDetail.value=p,f.scanReady.value=1,i.dataset.groundDetail=`${Un}x${Ko.length}`,s()}catch{n||(i.dataset.groundDetail="fallback")}finally{clearTimeout(h)}}return{uniforms:f,updateAtlas(h){u(h)},consider(h){r||n||Math.abs(h.position.y)>260&&h.matrixWorld.elements[9]>.7||(r=!0,i.dataset.groundDetail="loading",d())},dispose(){n=!0,a.abort(),f.scanReady.value=0,f.scanWeightsReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,l?.dispose(),l=null,f.scanWeightA.value=null,f.scanWeightB.value=null,r&&delete i.dataset.groundDetail}}}const La=`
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
`;async function lc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([$s(()=>import("./HDRLoader-BgVb8PEj.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const i=await o.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:c,height:f,type:r}=new s().parse(i);if(c!==1024||f!==512||a.length!==4*c*f)return null;const n=new mn(a,c,f,ti,r);return n.colorSpace=ni,n.wrapS=Bn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Qt,n.magFilter=Lt,n.needsUpdate=!0,new Rn({side:rs,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Le},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function _a(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function cc({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,c=null,f=null,r=null,n=null,l,u=!1;function d(){a++,c&&o.material===f&&(o.material=c),c=null}function h(){i?.dataset?.aerial!=="active"&&d()}i?.addEventListener?.("neo-aerial",h);function m(){if(!r){const y=n=new AbortController;l=setTimeout(()=>y.abort(),12e3),r=lc(y.signal).then(v=>v&&(u||y.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(l))}return r}async function p(y,v=y){const b=c?.uniforms??o?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(u||w||!o||i?.dataset?.aerial!=="active"||!_a(y,v))return d(),!1;const M=++a,z=o.material,k=f||await m();if(!k||u||M!==a||i.dataset.aerial!=="active"||o.material!==z||!_a(y,v))return!1;z!==k&&(c=z);const x=k.uniforms;return x.horizon.value.copy(c.uniforms?.horizon?.value??new Le(12374749)),x.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),x.targetAlt.value=y.alt*Math.PI/180,o.material=k,s?.(),!0}function g(){u||(u=!0,d(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(l),n?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=r=n=null)}return{show:p,pause:d,dispose:g}}const Va=[60,80],Kn=`smoothstep(${Va[0]}.,${Va[1]}.,length(blendView))`,Ao=new WeakMap;function _s(e){return Ao.has(e)||Ao.set(e,{value:0}),Ao.get(e)}function Na(e,t=0){_s(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function fc(e,t,s,o,i){const a=new Map;function c(r){const n=t?.__neoTexCache?.near,l=r?.material;if(!n||l?.map!==n||!l.isMeshBasicMaterial||!l.transparent||!r.userData.siteBackdrop||a.has(r))return;const u=l.clone(),d=r.geometry.parameters,h=r.position,m=({position:p})=>new Je((p.x-h.x)/d.width,(p.z-h.z)/d.height,Math.max(p.y,2)/d.width);u.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(o),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=_s(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Tt(1,d.height/d.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
      `)},r.material=u,a.set(r,()=>{r.material===u&&(r.material=l),u.dispose()})}for(const r of e.children)c(r);const f=r=>c(r.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const r of a.values())r();a.clear()}}const $o=Math.PI/180,uc=2*Math.PI*6378137,dc=Math.atan(Math.sinh(Math.PI))/$o,hc=19,pc=(e,t)=>(e%t+t)%t,Ft=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function mc(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function gc(e,t,s){const{c:o,s:i}=e;return[-t*o+s*i,-t*i-s*o]}function Vs(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function vc(e,t){return Vs(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Ns(e,t,[s,o,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+i,o],[s+i,o+i],[s,o+i]]}}function Ta(e,t,s,o,i){const{x:a,y:c,n:f,step:r}=mc(e,t),n=o/r,l=Math.floor(a-n),u=Math.ceil(a+n),d=Math.max(0,Math.floor(c-n)),h=Math.min(f,Math.ceil(c+n)),m=u-l,p=h-d;if(m<1||p<1||m>f||m*p>i)return null;const g=(b,w)=>gc(e,(b-a)*r,(c-w)*r),y=[];for(let b=d;b<h;b++)for(let w=l;w<u;w++){const M={z:t,x:pc(w,f),y:b},z=[g(w,b),g(w+1,b),g(w+1,b+1),g(w,b+1)];y.push(Ns({tile:M,col:w-l,row:b-d,inner:s,outer:o,corners:z},M,[0,0,1]))}const v={z:t,columns:m,rows:p,metresPerTile:r,west:(l-a)*r,north:(c-d)*r,corners:[g(l,d),g(u,d),g(u,h),g(l,h)]};return{cells:y,bounds:v}}function xc(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:i=170,farRadius:a=920,farZoom:c=16,maxTiles:f=74}=e||{},{longitude:r,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![r,n,o,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(n)>dc||!(i>0&&a>i)||![16,17].includes(c)||!Number.isSafeInteger(f)||f<0)return Ft("invalid");const l=n*$o,u=o%360*$o,d=uc*Math.cos(l),h={metres:d,c:Math.cos(u),s:Math.sin(u),x:(r+180)/360+s[0]/d,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-s[1]/d};if(Math.abs(s[0])>d/2||a>=d/2||h.y-a/d<0||h.y+a/d>1)return Ft("extent");const m=Ta(h,hc,0,i,f);if(!m)return Ft("budget");const p=m.cells;for(let g=c;g>=16;g--){const y=Ta(h,g,i,a,f-p.length);if(!y)continue;const v=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:p,far:v,nearGrid:m.bounds,farGrid:y.bounds,tiles:[...p,...v].map(b=>b.tile)}}return Ft("budget")}function bc(e,t){if(e?.mode!=="aerial")return Ft(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return Ft("incomplete");const o=[...e.near,...e.far],i=[];for(let a=0;a<o.length;a++){const c=o[a],f=s[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Ft("missing");if(!Vs(c.tile,f.tile))return Ft("mismatch");const r=vc(c.tile,f.source);if(!r)return Ft("mismatch");i.push(Ns(c,f.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function yc(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function wc({z:e,x:t,y:s}){const o=yc(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const sn=({z:e,x:t,y:s})=>[e,s,t].join("/"),Wa=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function fo(e){try{e?.close()}catch{return!1}}async function Mc(e,t,s,o){const i=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(o.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const c=await i.blob();if(o.aborted||!(c?.size>=1024))return null;const f=await s(c,{signal:o});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(fo(f),null):f}function kc(e,t,s){return new Promise(o=>{const i=new AbortController;let a=!1;function c(n){if(a){fo(n);return}a=!0,clearTimeout(r),s.delete(f),o(n)}function f(){c(null),i.abort()}const r=setTimeout(f,t.timeoutMs);s.add(f),Mc(e,t.fetchImpl,t.decode,i.signal).then(c,()=>c(null))})}function Sc(e,t,s){s.users++;const o=e.z!==t.z,i=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let c=!1;return{tile:e,source:t,sw:i,sh:a,sx:o?e.x%2*i:0,sy:o?e.y%2*a:0,get bitmap(){return c?null:s.image},release(){c||(c=!0,--s.users===0&&(fo(s.image),s.image=null))}}}function zc({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},c=new Set;let f=0;function r(){for(;f<i&&c.size;){const d=c.values().next().value;c.delete(d),d()}}function n(d,h){return new Promise((m,p)=>{function g(){c.delete(y),m(null)}function y(){h.delete(g),f++,d().then(m,p).finally(()=>{f--,r()})}c.add(y),h.add(g),r()})}async function l(d,{signal:h}={}){const m=Array.from(d,wc),p=new Set,g=new Map,y=()=>{for(const M of p)M();p.clear()};function v(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function b(M,z){if(!e||!t||h?.aborted)return null;let k;try{k=e({...M,path:sn(M)})}catch{return null}if(!k)return null;for(let x=0;x<z&&!h?.aborted;x++){const S=await kc(k,a,p);if(S)return{image:S,users:0}}return null}async function w(M,z){const k=[];for(const C of M){const j=sn(C);g.has(j)||(g.set(j,null),k.push(C))}let x=0;async function S(){for(;x<k.length&&!h?.aborted;){const C=k[x++],j=await n(()=>b(C,z),p);g.set(sn(C),j)}}await Promise.all(Array.from({length:Math.min(i,k.length)},S)),v()}v(),h?.addEventListener("abort",y,{once:!0});try{await w(m,3);const M=m.filter(k=>k.z>0&&!g.get(sn(k)));M.length&&await w(M.map(Wa),1),v();const z=m.map(k=>{const x=g.get(sn(k))||!k.z?k:Wa(k),S=g.get(sn(x));return S?Sc(k,x,S):null});return{tiles:z,release(){for(const k of z)k?.release()}}}finally{h?.removeEventListener("abort",y);for(const M of g.values())M&&!M.users&&fo(M.image);g.clear()}}async function u(d,h){return(await l([d],h)).tiles[0]}return{loadTile:u,loadTiles:l}}const Cc=zc({urlFor:({path:e})=>Ai({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),rn=256;function En(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ac(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function jc(e,t,s,o=.35){const i=new Uint8ClampedArray(e),a=t*4,c=1+4*o;for(let f=1;f<s-1;f++)for(let r=1;r<t-1;r++){const n=f*a+r*4;for(let l=0;l<3;l++){const u=n+l;e[u]=c*i[u]-o*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function Oa(e,t,s,o,[i,a],c,f=!1){const r=document.createElement("canvas");r.width=e.columns*rn,r.height=e.rows*rn;try{const n=r.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:m,row:p}=t[h],{bitmap:g,sx:y,sy:v,sw:b,sh:w}=s[o+h];n.drawImage(g,y,v,b,w,m*rn,p*rn,rn,rn)}if(f){const h=n.getImageData(0,0,r.width,r.height);jc(h.data,r.width,r.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const l=new so(r);c.push(l),l.colorSpace=io,l.flipY=!1;const u=e.west+i,d=e.north+a;return{texture:l,west:u,north:d,east:u+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(n){throw r.width=r.height=0,n}}async function Uc({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if(En(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=xc({origin:e,offset:t,bearing:s,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:c,dispose:f}=Ac(o);let r,n=!1;try{r=await Cc.loadTiles(i.tiles,{signal:o}),En(o);const l=bc(i,r);if(l.mode!=="aerial")return null;const u=Oa(l.nearGrid,l.near,r.tiles,0,a,c,!0),d=Oa(l.farGrid,l.far,r.tiles,l.near.length,a,c);return En(o),o?.addEventListener("abort",f,{once:!0}),n=!0,{complete:!0,near:u,far:d,dispose:f}}catch(l){if(En(o),l?.name==="AbortError")throw l;return null}finally{r?.release(),n||f()}}const Ga=3;function Pc({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:i=180}){if(![e,t,s,i,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Ga,outer:e+Ga,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Bc(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,i=s?e.far:e;for(const a of[o,i]){const c=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(c?.width)||!Number.isInteger(c?.height)||c.width<1||c.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<i.west||o.east>i.east||o.north>i.north||o.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:i}}function Rc(e,{near:t,far:s}){const o=i=>new fa(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new fa(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function Ln(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Dc(e,t,s){const o=e.clone(),i=!!s.scanReady&&["road","parking","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v9:"+t+i,o.onBeforeCompile=function(a,c){if(e.onBeforeCompile.call(this,a,c),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Ln(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?La:""}
   `+Ln(a.fragmentShader,"#include <dithering_fragment>",`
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
`+Ln(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Kn});`);return}a.fragmentShader=`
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
  `+Ln(a.fragmentShader,"#include <dithering_fragment>",`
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
  `)},o}function Fc({ground:e,group:t,options:s,atlas:o,detail:i,verify:a}){const c=Pc(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=Bc(o,c),r=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Je(.49,.72,.49)}}:null,n={...Rc(c,f),...r,...i?.uniforms},l=[],u=e.onBeforeRender;let d=!1;function h(){if(!d){d=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:y}of l)p.material===y&&(p===e&&(g.map=y.map),p.material=g),y.dispose()}}function m(p,g){const{material:y}=p;if(Array.isArray(y)||p.isInstancedMesh)throw Error("unsupported surface");const v=Dc(y,g,n);l.push({mesh:p,material:y,mat:v})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,y,...v){u?.call(this,p,g,y,...v),i.consider(y)}),{restore:h}}catch(p){throw h(),p}}function Ic(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let l=0;;l++){const u=o.getError();if(u===o.NO_ERROR)break;if(l>=4||u!==o.INVALID_ENUM&&u!==o.INVALID_VALUE&&u!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const i=new is(2,2),a=e.getRenderTarget(),c=e.debug,f=c.onShaderError,r=c.checkShaderErrors;let n=!0;try{return c.onShaderError=()=>{n=!1},c.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),c.checkShaderErrors=r,c.onShaderError=f,i.dispose()}}function _n(e=180){const o=Math.PI/180,i=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*o),-Math.cos(i)*a]}}function Ec(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Vn=new WeakMap;function Lc(e,t,s){let o=Vn.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,c=setTimeout(()=>a.abort(),3e4),f=Uc({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(c));o={key:t,controller:a,pending:f},Vn.set(e,o)}const i=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==i||Vn.get(e)!==o||(Vn.delete(e),o.controller.abort())}}}function _c({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a},c,f){const r=o.domElement;let n,l,u,d,h,m=0;function p(w){!r?.dataset||r.dataset.aerial===w||(r.dataset.aerial=w,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function y(){++m,Na(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function v(){y(),d?.dispose(),d=null,u=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function b(w,M,z){const{pin:k,offset:x=[0,0],bearing:S=180,data:C}=w;if(!M||!C||!k||w.regional||!ga(globalThis.location)){v();return}if(u===w){p("fallback");return}u=null;const j=[k.latitude,k.longitude,...x].join("/"),P=++m;j!==n?.key&&(g(),n=Lc(r,j,{pin:k,offset:x,bearing:S})),p("loading"),n.pending.then(A=>{if(P===m){try{if(!A||!ga(globalThis.location)){u=w,g(),p("fallback");return}const E=o.capabilities.getMaxAnisotropy?.()||1;for(const L of[A.near?.texture,A.far?.texture])L&&L.anisotropy!==E&&(L.anisotropy=E,L.needsUpdate=!0);const R={w:i,d:a,bearing:S,offset:x,radius:Ec(C)},O=!w.day||w.day==="now"?_n(S):w.sun;h?h.updateAtlas?.(A):h=rc(o,A,f,O?.dir?O:_n(S)),O?.dir&&h.uniforms.scanLight.value.set(...O.dir).normalize(),l={layer:Fc({ground:c,group:M.group,options:R,atlas:A,detail:h,verify:()=>Ic(o,e,s)}),layout:M};try{l.nature=Jl({...w,w:i,d:a,level:M.level,atlas:A,renderer:o,sun:O,layout:M}),l.nature&&e.add(l.nature.group)}catch{l.nature?.dispose(),l.nature=null}try{const L=Xl({...w,nearPoles:l.nature?.poleEnds,w:i,d:a,level:M.level,atlas:A,renderer:o,sun:O});L&&(L.group.name="site-horizon-belt",e.add(L.group),l.horizon=L)}catch{l.horizon=null}M.setAerial(!0,A),Na(e,R.radius),(!w.day||w.day==="now")&&z(_n(S)),p("active"),d??=cc({skyScene:t,renderer:o,wake:f}),d.show(_n(S),w).catch(()=>d?.pause())}catch{const E=!!l;v(),u=w,E&&z(w.sun),p("fallback")}f()}})}return{pause:y,show:b,dispose:v}}const Pn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ha={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Vc(e,t){const s=new AbortController,{signal:o}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const c=await a.blob();if(o.aborted)return;const f=await createImageBitmap(c,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){f.close();return}const r=new ii(f);r.flipY=!1,r.colorSpace=io,r.wrapS=Bn,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const jo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Nc(e){return()=>(e=e*16807%2147483647)/2147483647}function Tc(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new mn(t,128,128,as);return s.wrapS=s.wrapT=Bn,s.generateMipmaps=!0,s.magFilter=Lt,s.minFilter=Qt,s.needsUpdate=!0,s}const Ts=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Wc({profile:e,weather:t,night:s,season:o,mapped:i,grain:a,haze:c,horizon:f,lightDir:r,join:n}){return new Rn({side:rs,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:c,horizon:{value:f},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new Le(529970):new Le(o.sky).lerp(c.value,e.clouds*.83)},autumn:{value:o===Pn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ts}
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
      }`})}function Oc(e,t,s,o){const i=e.material,a=e.material=i.clone();return a.blending=ai,a.blendSrcAlpha=si,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(c,f){i.onBeforeCompile.call(this,c,f),c.uniforms.siteJoin=t,c.uniforms.siteGrain=s,c.uniforms.siteSnow={value:o},c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Gc({w:e,d:t,h:s,size:o,weather:i,night:a,grain:c,haze:f,time:r}){const n=new dt(new hn(o*14,o*14),new Rn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:c,haze:f,time:r,height:{value:s},size:{value:o},halfSize:{value:new Tt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ts}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Hc({size:e,w:t,d:s,h:o,weather:i,random:a,time:c,renderer:f,night:r}){const n=i==="snow",l=n?1:2,u=(f?.domElement?.width<850?1900:3900)*(n?1:2),d=new Float32Array(u*l*3);for(let g=0;g<u;g++){const y=g*l*3;d[y]=a()-.5,d[y+1]=a(),d[y+2]=a()-.5,n||d.copyWithin(y+3,y,y+3)}const h=new Mt;h.setAttribute("position",new gn(d,3));const m=new Rn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:c,snow:{value:n},night:{value:r},size:{value:e},room:{value:new Je(t/2+.35,o+.45,s/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=n?new ri(h,m):new li(h,m);return p.name=n?"site-snow":"site-rain",p.position.set(t/2,0,s/2),p.renderOrder=6,p.frustumCulled=!1,p}function qc(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,c=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),r=72+e()*127+f*.51;for(let n=-2;n<=2;n++)for(let l=-2;l<=2;l++)n*n+l*l>2||t.set([r,r,r,255],((f+n)*96+c+l)*4)}const s=new mn(t,96,96);return s.generateMipmaps=!0,s.magFilter=Lt,s.minFilter=Qt,s.needsUpdate=!0,s}function Xc({group:e,w:t,d:s,size:o,season:i,random:a,weather:c},f,r){const n=ls.clamp(o*.5,10,19)+6.5,l=i===Pn.winter;for(const u of[-1,0,1]){const d=new vn;d.name="site-trees",d.position.set(t/2+u*(t/2+n),0,u?s/2:s+n),d.rotation.y=u*Math.PI/2,e.add(d),f.push({line:d,side:u});const h=(u?s:t)+n*1.4,m=Math.min(18,Math.max(3,Math.floor(h/5.8))),p=new cn(new Fo(.64,1,1,6),new Zt({color:6508610}),m*9),g=new cn(new Fo(1,1,.085,16),new Zt({color:c==="snow"?14213869:6577746}),m),y=new cn(new hn,new Zt({map:r,alphaTest:.43,side:en}),m*99),v=new cn(new hn(5,5),new Rn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);v.renderOrder=2,d.add(p,g,y,v);const b=new ta,w=new Je(0,1,0),M=new Le,z=(k,x,S,C)=>{const j=S.clone().sub(x);b.position.lerpVectors(x,S,.5),b.scale.set(C,j.length(),C),b.quaternion.setFromUnitVectors(w,j.normalize()),b.updateMatrix(),p.setMatrixAt(k,b.matrix)};for(let k=0;k<m;k++){const x=h*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,j=new Je(x,0,S),P=i.leaves[(k+u+1)%i.leaves.length];b.position.set(x,.043,S),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),g.setMatrixAt(k,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),v.setMatrixAt(k,b.matrix),z(9*k,j,new Je(x,C*.93,S),C*.018);for(let A=0;A<9;A++){const E=A*2.4+x,R=.45+A*.062,O=C*(l?(1-R)*.29:(1-R)*.41),X=new Je(x+O*Math.cos(E),C*R,S+O*Math.sin(E));A<8&&z(9*k+A+1,new Je(x,C*(R-.21),S),X,C*.006);for(let L=0;L<11;L++){b.position.copy(X),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,L*1.76,a()-.5);const _=C*(.19+a()*.13)*(l?1.3-R*.84:1);b.scale.set(_,_*(l?.75:1),1),b.updateMatrix();const V=k*99+A*11+L;y.setMatrixAt(V,b.matrix),M.setHex(P).multiplyScalar(.69+a()*.46+R*.31),c==="snow"&&M.lerp(new Le(15134450),L%3===0?.47:.12),y.setColorAt(V,M)}}}}}function Yc({scene:e,skyScene:t,camera:s,renderer:o,w:i,d:a,h:c,sun:f,sunRoof:r}){const n=e.userData.__neoBounds?.topH||c||4,l=Math.max(i,a,n,8),u=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),d=e.children.find(k=>k.userData.reviewGround),h=d?.material,m=e.children.find(k=>k.material?.isShadowMaterial)?.material,p={value:0};let g=null,y=0,v=null;function b(){v?.dispose(),v=null}function w(){if(!g)return;const{group:k,sky:x,original:S,lights:C,grain:j,foliage:P}=g;e.remove(k),e.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),h&&h.color.copy(S.ground),m&&(m.opacity=S.shadow),o&&(o.toneMappingExposure=S.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:E,intensity:R}of C)A.color.copy(E),A.intensity=R;k.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),j.value.dispose(),P?.dispose(),g=null}function M(k){if(!g)return!1;const{animated:x,original:S,sky:C,sides:j}=g,P=v?.texture,A=P&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=P||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!P),s){const E=s.position,R=E.x-i/2,O=E.z-a/2,X=Math.hypot(R,E.y-n*.4,O);if(S.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(E.y)/(l*5.75))),o&&g.darkMap){const L=ls.smoothstep(X/l,3,13);o.toneMappingExposure=S.exposure*(.235+.067*L)}e.fog.near=Math.max(l*.06,X-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:L,side:_}of j)L.visible=E.y>n+9||(_?_*R:O)<Math.hypot(R,O)*.25}if(x){const E=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(E-y)/1e3)),y=E}return x||!!A}function z(k){if(w(),!k){v&&queueMicrotask(()=>{g||b()});return}const{weather:x="clear",night:S=!1,mapped:C=!1}=k,j=Object.hasOwn(jo,x)?jo[x]:jo.clear,P=Object.hasOwn(Pn,k.season)?Pn[k.season]:Pn.summer,A=Nc(32873),E=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:u?.material,fog:e.fog,ground:h?.color.clone(),shadow:m?.opacity,exposure:o?.toneMappingExposure},O=[f,r].filter(Boolean).map(se=>({light:se,color:se.color.clone(),intensity:se.intensity})),X=f?f.position.clone().sub(f.target.position).normalize():new Je(.5,.8,-.3).normalize(),L=new vn,_=[];L.name="site-atmosphere";const V={value:Tc(A)},Y={value:new Le(hs(x,S))},Q=Y.value.clone();if(!C&&x!=="fog"){const se=S?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;Q.lerp(new Le(se),.89)}const ve={value:0};!C&&x!=="fog"&&u&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=Oc(d,ve,V,x==="snow"));const me={size:l,w:i,d:a,h:n,season:P,profile:j,weather:x,night:S,mapped:C,group:L,renderer:o,random:A,time:p,grain:V,haze:Y,horizon:Q,lightDir:X,join:ve},fe=u?Wc(me):null,Ae=fe&&!S&&!C&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ha,k.season)?Ha[k.season]:null;(v?.url||null)!==Ae&&(b(),Ae&&(v=Vc(Ae,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const Me=C||Ae?null:qc(A),ce=k.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:L,sky:fe,mapped:C,darkMap:S&&C,grain:V,foliage:Me,lights:O,sides:_,join:ve,range:j.range,animated:E,minSpan:x==="fog"?10:C?ce:17},u&&(u.material=fe),e.fog=new oi(Q,0,l*j.range),o&&(o.toneMappingExposure=R.exposure*(S?.205:x==="rain"?.73:1)),g.relight=()=>{f&&X.copy(f.position).sub(f.target.position).normalize();for(const{light:se}of O)se.intensity*=S?.52:j.sunlight,se.color.lerp(new Le(S?9418736:P.sun),S?1:.55)},g.relight(),h&&d.material.color.multiply(new Le(S?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:j.sunlight),Me&&Xc(me,_,Me);const Ue=[];if(S){const se=Math.max(9,Math.min(35,l*.86)),G=new ua(16766639,se*se*3.42,se*3.6,2);G.position.set(i*.72,n*1.45,-se);const I=new ua(9812976,se*se*1.9,se*3.6,2);I.position.set(-se*1.1,n*1.55,a*.91),C&&(G.position.set(i*.76+se*.25,n*1.6,-se*.8),I.position.set(-se*.76,n*1.68,a+se*.63),G.intensity*=1.58,I.intensity*=2.12),Ue.push(G,I),L.add(G,I)}C&&(R.resetPaving=fc(e,o,x,S,Ue)),(x==="rain"||x==="snow")&&L.add(Gc(me)),(x==="rain"||x==="snow")&&L.add(Hc(me)),L.traverse(se=>{se.userData.siteBackdrop=!0,se.userData.__noGtao=!0}),e.add(L),y=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),b()}}}function Kc([e,t,s,o],i,a,c){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),r=(f(e,t)+f(o,s))/2,n=Math.min(8,Math.max(1,Math.round(r/7))),l=Math.max(1,Math.round((f(e,o)+f(t,s))/3)),u=8,d=(m,p,g,y,v)=>[m[0]+g*(p[0]-m[0]),m[1]+y,m[2]+g*(p[2]-m[2]),v,g*n,-3,m[6]],h=[];for(let m=0;m<n;m++){const p=(m+.5)/n,g=d(e,t,p,0,0),y=d(o,s,p,0,l);let v,b;for(let w=0;w<=u;w++){const M=(m+w/u)/n,z=i*(1-(2*w/u-1)**2),k=d(e,t,M,z,0),x=d(o,s,M,z,l);w&&(a(v,k,x,b),h.push([v,g,k],[b,x,y])),v=k,b=x}}c(h)}function $c(e,t){let s=1/0,o;for(let i=0;i<e.length;i++){const a=e.at(i-1),c=e[i],f=c[0]-a[0],r=c[1]-a[1],n=Math.hypot(f,r);if(n<3)continue;const l=-r/n,u=f/n,d=(a[0]+c[0])/2,h=(a[1]+c[1])/2,m=p=>{p<s&&(s=p,o={a,b:c,i,x:d,z:h,nx:l,nz:u,width:n})};m(200-Math.min(n,100));for(const[p,g,y,v,b]of t){if(Math.abs(d-p)>80+Math.abs(y)||Math.abs(h-g)>80+Math.abs(v))continue;const w=Math.min(1,Math.max(0,((d-p)*y+(h-g)*v)*b)),M=p+w*y-d,z=g+w*v-h,k=Math.hypot(M,z),x=(l*M+u*z)/k;k<70&&x>.45&&m(k+14*(1-x)-Math.min(20,n)*.28)}}return o}function Zc(e,t){const s=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const i=o.points.map(t);for(let a=1;a<i.length;a++){const[c,f]=i[a-1],r=i[a][0]-c,n=i[a][1]-f,l=r*r+n*n;if(l>.01&&s.push([c,f,r,n,1/l]),s.length>=1200)return s}}return s}const at=[255,255,255],Nn=[32,34,39],qa=[102,46,145],Jc=[155,203,58],Yt=[11,66,130],Dt=[255,194,23],Qc=[0,109,86],Uo=[203,39,47],ef=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,at,qa,1.05,[[0,.16,qa],[.84,.16,Jc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],at,1.02,[[0,.1,Yt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,at,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Qc],[.67,.26,Uo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Nn,Dt,1,[[.89,.11,Dt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Dt,Yt,1.08,[[0,.15,Yt],[.85,.15,Yt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Uo,at,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Dt,at,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Yt,at,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Nn,Dt,1,[[.86,.14,Dt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],at,1,[[.88,.12,Uo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Nn,Dt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Nn,at,1.08,[[.93,.07,Dt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],at,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],at,1.12,[[0,.12,Dt]],"left"],["bank",/^신한은행/,[18,75,173],at,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],at,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],at,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,at,Yt,1,[[0,.085,Yt]],"center"]],Xa=e=>"rgb("+e.join(",")+")";function tf(e,t){for(const[s,o,i,a,c,f,r]of ef){if(t!==s&&!(t==="store"&&s==="convenience"))continue;const n=o.exec(e);if(!n)continue;const l=e.slice(n[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:n[0],branch:l,board:i,letter:a,height:c,stripes:f,layout:r}}}function nf(e,t,s,o){const{title:i,branch:a,board:c,letter:f,stripes:r,layout:n}=t,l=(p,g,y,v,b)=>{e.fillStyle=Xa(p),e.fillRect(g,y,v,b)};l(c,0,0,s,o);for(const[p,g,y]of r)l(y,0,o*p,s,o*g);const u=n==="left",d=n==="plate",h=a?.54:d?.79:.84,m=u?s*.08:a?s*.36:s*.5;d&&l(at,.08*s,0,.84*s,o),e.textAlign=u?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=Xa(f),e.fillText(i,m,o*.51,s*h),a&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(a,s*.89,o*.54,s*.245))}function Ya(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function of({a:e,b:t,nx:s,nz:o,height:i,levels:a,base:c=0,owner:f,shops:r,project:n},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),d=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(d)||d<1.8||!(u>=1))return;const h=new Map;for(const m of r){const{name:p,kind:g,floor:y=1}=m;if(!Number.isInteger(y)||y<1||y>a||typeof p!="string"||!p.trim())continue;h.has(y)||h.set(y,new Map);let v=1/0;if(n&&m.point?.every(Number.isFinite)){const[b,w]=n(m.point);v=(b-e[0])*o-(w-e[1])*s}h.get(y).set(p,{name:p,kind:g,along:v})}for(const[m,p]of h){const g=m>1,y=.86*u/p.size;let v=0;const b=[...p.values()];n&&b.sort((w,M)=>w.along-M.along||w.name.localeCompare(M.name,"ko"));for(const{name:w,kind:M}of b){const z=g?null:tf(w,M),k=g?Math.min(.95,.32*d):Math.max(.8,Math.min(1.2,z?.height??.28*d)),x=c+(g?(m-.46)*d:Math.min(d-.19-k/2,.81*d)),S=.07+.86*(v+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:M,glass:g,nx:s,nz:o,y:x,h:k,w:y*.96,x:e[0]+(t[0]-e[0])*S+s*.065,z:e[1]+(t[1]-e[1])*S+o*.065})}}}function af(e,{profile:t,name:s,kind:o,glass:i,w:a,h:c},f,r,n,l){if(e.save(),e.translate(f,r),e.scale(n/a,l/c),t){nf(e,t,a,c),e.restore();return}const u=!i&&/pharmacy|약국/.test(o)&&a>2*c?c:0;i||(e.fillStyle=Ya(o),e.fillRect(0,0,a,c),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*c),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,c),e.font="bold "+.75*c+"px sans-serif",e.fillStyle=Ya(o),e.fillText("약",u/2,c/2)));const d=(a-u)*.89,h=(a+u)/2;e.font="bold "+.68*c+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=c*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(s,h,c/2,d)),e.fillText(s,h,c/2,d),e.restore()}const Tn=()=>{};function sf(e,t){if(!globalThis.document||!t?.length)return Tn;const s=[];for(const b of t)b.shops?.length&&of(b,s);if(!s.length)return Tn;const o=document.createElement("canvas"),i=Math.ceil(Math.sqrt(s.length/6)),a=Math.ceil(s.length/i),c=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Tn;o.width=i*c,o.height=a*f;const r=o.getContext("2d");if(!r)return Tn;r.textAlign="center",r.textBaseline="middle";const n=[],l=[],u=[];s.forEach((b,w)=>{const{x:M,y:z,z:k,nx:x,nz:S,w:C,h:j}=b,P=w%i*c+3,A=Math.floor(w/i)*f+3;af(r,b,P,A,c-6,f-6);for(const[R,O]of[[0,0],[1,0],[1,1],[0,1]]){const X=(R-.5)*C;n.push(M+S*X,z+(O-.5)*j,k-x*X),l.push((P+(e.scale.x<0?1-R:R)*(c-6))/o.width,1-(A+(1-O)*(f-6))/o.height)}const E=w*4;u.push(E,E+1,E+2,E,E+2,E+3)});const d=new Mt;d.setAttribute("position",new Ye(n,3)),d.setAttribute("uv",new Ye(l,2)),d.setIndex(u);const h=new so(o);h.colorSpace=io,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new dt(d,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function y(){if(g)return;let b=0;const w=d.index;for(let M=0;M<s.length;M++)s[M].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(M*6,M*6+6),b),b+=6);w.needsUpdate=!0,d.setDrawRange(0,b),p.visible=b>0}y();function v(){g||(g=!0,e.remove(p),d.dispose(),m.dispose(),h.dispose())}return v.sync=y,v}function rf(e,t,s){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const o=(r,n)=>Math.hypot(r[0]-n[0],r[1]-n[1]),i=e.map((r,n)=>o(r,e[(n+1)%4]));if(Math.min(...i)<3)return null;for(let r=0;r<4;r++){const[n,l]=e[r],u=e[(r+1)%4],d=e[(r+3)%4];if(Math.abs((u[0]-n)*(d[0]-n)+(u[1]-l)*(d[1]-l))>.08*i[r]*i[(r+3)%4])return null}const a=i[0]<i[1]?0:1,c=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,f=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:a,rise:Math.min(c,s*(t>=9?.3:.28),i[a]*f)}}function Ka(e,t,s){let o=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[c,f]=e[i],[r,n]=e[a];f>s!=n>s&&t<(r-c)*(s-f)/(n-f)+c&&(o=!o)}return o}function lf({points:e,holes:t=[]},s){let o=1/0,i=-1/0,a=1/0,c=-1/0;for(const[w,M]of e)o=Math.min(o,w),i=Math.max(i,w),a=Math.min(a,M),c=Math.max(c,M);let f=0,r=0,n=0,l=0,u=0,d=0,h=0,m=0,p=0,g=0,y=0,v=0,b;for(let w=1;w<8;w++)for(let M=1;M<8;M++){const z=o+(i-o)*w/8,k=a+(c-a)*M/8;if(!Ka(e,z,k)||t.some(A=>Ka(A,z,k)))continue;u++;const x=w>=3&&w<=5&&M>=3&&M<=5;x&&d++;const S=s(z,k);if(!S)continue;const[C,j,P]=S;if(!(Math.max(C,j,P)<38)){if(j>C*1.2&&j>P*1.2){x&&h++,m++,p+=C,g+=j,y+=P,v+=C*C+j*j+P*P,ArrayBuffer.isView(S)&&(b??=new Map,b.has(S.buffer)||b.set(S.buffer,new Set),b.get(S.buffer).add(S.byteOffset));continue}r+=C,n+=j,l+=P,f++}}if(m>=16&&m>=.82*u&&d>=4&&h>=.75*d&&(!b||[...b.values()].some(w=>w.size>=12))){const w=p/m,M=g/m,z=y/m;if(v/m-w*w-M*M-z*z<=432)return new Le().setRGB(w/255,M/255,z/255,"srgb")}return f<5?null:new Le().setRGB(r/(255*f),n/(255*f),l/(255*f),"srgb")}function $a(e){if(!e)return null;try{return cf(e)}catch{return null}}function cf({texture:e,west:t,east:s,north:o,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const c=a.getContext("2d",{willReadFrequently:!0});c.drawImage(e.image,0,0,512,512);const f=c.getImageData(0,0,512,512).data;return a.width=a.height=0,(r,n)=>{const l=Math.floor((r-t)*512/(s-t)),u=Math.floor((o-n)*512/(o-i)),d=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[d+3]===255?f.subarray(d,d+3):null}}function ff(e,t){let s;if(t){const o=$a(t.near),i=$a(t.far);(o||i)&&(s=(a,c)=>o?.(a,c)??i?.(a,c))}for(const o of e){if(o.far)continue;const i=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:c,end:f,original:r}=a.roof,n=s&&lf(c,s),l=n?r.clone().lerp(n,.87):r;for(let u=a.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function uf(e,t,s,o,i,a,c){const f=i-s,r=c-o;let[n,l]=e.at(-1);for(const[u,d]of e){const h=u-n,m=d-l,p=f*m-r*h;if(Math.abs(p)>1e-8){const g=((n-s)*m-(l-o)*h)/p;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const y=((n-s)*r-(l-o)*f)/p;if(y>=0&&y<=1)return!0}}n=u,l=d}return!1}function Za({mesh:e,parts:t},s,o,i,a,c){let f=!1,r=0;for(const d of t){const h=c||!s.some(([m,p])=>d.rings.some(g=>uf(g,d.H,m,p,o,i,a)));h&&r++,d.mesh.visible!==h&&(d.mesh.visible=h,f=!0)}if(!f)return!1;if(e.visible=r>0,!r)return!0;const n=e.geometry;if(r===t.length&&!n.index)return!0;if(!n.index){const d=n.attributes.position.count,h=d<65535?new Uint16Array(d):new Uint32Array(d);n.setIndex(new gn(h,1).setUsage(ci))}const l=n.index;let u=0;for(const d of t)if(d.mesh.visible)for(let h=d.start;h<d.end;h++)l.array[u++]=h;return l.needsUpdate=!0,n.setDrawRange(0,u),!0}const Ja=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function df(e){const t=new Map,s=[];function o(i,a,c){const f=i,r=a==="ipark2021";if(t.has(f))return t.get(f);const n=document.createElement("canvas"),l=a==="raemian2021"?384:128;n.width=r?l:512,n.height=r?512:l;const u=n.getContext("2d");if(!u)return;u.translate(n.width/2,n.height/2),r&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const d=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+d+"px sans-serif",u.fillText(i,0,0);const h=new so(n);h.colorSpace=io,h.anisotropy=4;const m=new Qo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),Ja.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=a==="ipark2021"?500/p.naturalWidth:1.14,y=p.naturalWidth*g,v=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-y/2,-v/2,y,v),r){const b=c?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>b,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},m.needsUpdate=!0}m.userData.mark=a,h.needsUpdate=!0,e?.()},p.src=Ja.get(a),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,a,c,f,r,n,l,u,d){if(!globalThis.document||!c)return;const h=Math.hypot(n,l);if(no(h)<6)return;const m=d?.mark,p=o(c,m,d?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,y=.5+(d?.stripe??.24)*.5,v=u*(d?.signHeight??.78),b=Math.min(h*(2-2*y-.09),g===4?2.3:m?7.6:9.6,(u-v-.55)*2/g);if(b<=0)return;const w=new dt(new hn(b,b*g),p);w.name="단지 외벽 · "+c,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+n*y-l*.07/h,v+(a.base||0),r+l*y+n*.07/h),w.rotation.y=-Math.atan2(l,n),w.scale.x=-1,s.push({owner:a,mesh:w}),i.add(w)},show(i){for(const{mesh:a,owner:c}of s)a.visible=c.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const hf=900,Wn=.72,Qa=12;function pf(e){const t=e.length,s=e.map(([f,r],n)=>{const[l,u]=e[(n+1)%t],d=Math.hypot(l-f,u-r);return{x:f,z:r,l:d,dx:(l-f)/d,dz:(u-r)/d}});let o=1/0,i=1;const a=[];for(let f=0;f<t;f++){const r=s.at(f-1),n=s[f],l=1+r.dx*n.dx+r.dz*n.dz;if(l<.22)return null;const u=(r.dz+n.dz)/l,d=-(r.dx+n.dx)/l;i=Math.max(i,Math.hypot(u,d)),a.push([u,d]);for(const h of s){if(h===r||h===n)continue;const m=n.x-h.x,p=n.z-h.z,g=Math.max(0,Math.min(h.l,m*h.dx+p*h.dz));o=Math.min(o,Math.hypot(m-g*h.dx,p-g*h.dz))}}const c=Math.min(.26,.41*o/i);return c>=.075?{edges:s,inner:a.map(([f,r],n)=>[s[n].x+c*f,s[n].z+c*r])}:null}function mf(e){const t=e.reduce((c,f)=>c+f.x,0)/e.length,s=e.reduce((c,f)=>c+f.z,0)/e.length;let o=null,i=-1/0;function a(c,f){let r=!1,n=1/0;for(const u of e){const d=c-u.x,h=f-u.z,m=Math.max(0,Math.min(u.l,d*u.dx+h*u.dz));n=Math.min(n,Math.hypot(d-m*u.dx,h-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&d<h*u.dx/u.dz&&(r=!r)}const l=Math.min(n,6)-.06*Math.hypot(c-t,f-s);r&&n>4.16&&l>i+1e-6&&(i=l,o=[c,f])}a(t,s);for(const c of e)c.l>7&&a(c.x+c.dx*c.l/2+c.dz*4.6,c.z+c.dz*c.l/2-c.dx*4.6);return o}function gf({ring:e,H:t,U:s,V:o,shell:i,roof:a,quad:c,budget:f}){const r=e.length,n=2*r;if(r>36||n>f)return null;const l=pf(e);if(!l)return null;const{inner:u,edges:d}=l,h=a.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([x,S])=>{const C=x-e[0][0],j=S-e[0][1];return[x,t+Wn,S,(C*s+j*o)/4,(-C*o+j*s)/4,-1]},g=([x,S],C)=>[x,t+C,S];for(let x=0,S=r-1;x<r;S=x++)c(p(e[S]),p(e[x]),p(u[x]),p(u[S]),m),c(g(u[x],0),g(u[S],0),g(u[S],Wn),g(u[x],Wn),h);const y={rise:Wn,quads:n};if(t<24||f-n<Qa)return y;const v=mf(d);if(!v)return y;const b=(x,S,C,j=!1)=>[v[0]+x*s-S*o,t+C,v[1]+x*o+S*s,x/3,S/3,j?-1:0],w=(x,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,P])=>b(j*(2.45+S),P*(1.65+S),x,C)),M=w(.035,0),z=w(1.93,0),k=w(2.12,.09);c(...w(.035,.29),h);for(let x=0,S=3;x<4;S=x++)c(M[S],M[x],z[x],z[S],i),c(z[S],z[x],k[x],k[S],h);c(...w(2.12,.09,!0),m);for(const x of[-1.68,1.68])c(b(-1.5,x,.93),b(-.1,x,.93),b(-.1,x,1.52),b(-1.5,x,1.52),h);return y.quads+=Qa,y}const Ws=new Set(["trunk","primary","secondary","tertiary"]),vf=new Set(["minor","residential","unclassified","service"]),xf=new Set(["minor","residential","unclassified"]),bf=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),yf=new Set(["school","university","college","kindergarten","civic","government","public"]),wf=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,uo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Et=e=>!!e&&e!=="no"&&e!=="0",ho=e=>Et(e.bridge)||Et(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Mf(e){const t=Ws.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Et(e.motorroad);return(t||vf.has(e.roadClass))&&!Et(e.ramp)&&!Et(e.motorroad)&&!ho(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function es(e){return!e?.roadClass||Et(e.ramp)||Et(e.motorroad)||ho(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!Ws.has(e.roadClass)&&!xf.has(e.roadClass)?!1:Bs(e).centerline}function kf(e){return bf.has(e?.roadClass)&&!Et(e.ramp)&&!Et(e.motorroad)&&!ho(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Sf(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||ho(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(uo))return;const o=s.map(t),[i,a]=o[0],[c,f]=o.at(-1),r=Math.hypot(c-i,f-a);if(!Number.isFinite(r)||r<2||r>74)return;const n=(c-i)/r,l=(f-a)/r;let u=0;for(const[d,h]of o){const m=(d-i)*n+(h-a)*l;if(m<u-.06||Math.abs((d-i)*l-(h-a)*n)>.62)return;u=m}return{x:i,z:a,dx:n,dz:l,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Zo(e,t,s=Mf){const o=[];for(const i of e.roads){if(!i||!s(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(o.length+i.points.length>6144)return[];if(!i.points.every(uo))continue;const a=i.points.map(t),c=i.width/2,f=js(a,c+.45),r=[];let n=0;for(let l=1;l<a.length;l++){const[u,d]=a[l-1],[h,m]=a[l],p=Math.hypot(h-u,m-d);if(!Number.isFinite(p)||p<.01)continue;const g=(h-u)/p,y=(m-d)/p,v={x:u,z:d,dx:g,dz:y,len:p,start:n,r:c,line:i,edges:r,p:f[l-1],q:f[l]};r.push(v),o.push(v),n+=p}}return o}function zf(e,t){const s=[];for(const o of t){const i=o.dz*e.dx-o.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-o.x,c=e.z-o.z,f=(c*e.dx-a*e.dz)/i;if(f<-.001||f>o.len+.001)continue;const r=(c*o.dx-a*o.dz)/i,n=r*Math.abs(i),l=(e.length-r)*Math.abs(i);if(Math.min(n,l)<o.r*.48)continue;const u=o.start+Math.max(0,Math.min(f,o.len));if(s.some(p=>p.e.line===o.line&&Math.abs(p.at-u)<.01))continue;if(s.length>=4)return[];const d=o.r-.42,h=-Math.min(d,(i>0?n:l)-.12),m=Math.min(d,(i>0?l:n)-.12);m-h<2||s.push({e:o,at:u,s:r,lo:h,hi:m,skew:(o.dx*e.dx+o.dz*e.dz)/i})}return s.sort((o,i)=>o.s-i.s),s.some((o,i)=>i&&o.s-s[i-1].s<o.e.r+s[i-1].e.r-.1)?[]:s}function Os(e,{e:t,at:s,lo:o,hi:i,skew:a},c,f,r){const n=Math.min(e.half,t.r*.88),l=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],u=e.kind===1?1:Math.max(3,Math.round((i-o)/.92)),d=(i-o)/u,h=e.kind===1?0:.245*d,m=[];let p=1/0,g=-1/0;for(let y=0;y<u;y++){const v=o+y*d+h,b=o+(y+1)*d-h,w=s+(v+b)*a*.5,M=e.kind===1?(b-v)*a*.5:0;for(const[z,k]of l){const x=w+z,S=w+k,C=x-Math.abs(M),j=S+Math.abs(M);if(p=Math.min(p,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const P of t.edges){if(P.start>=j)break;if(P.start+P.len<=C)continue;if(P.dx*t.dx+P.dz*t.dz<.955||m.length>=r)return;const A=(R,O)=>{const X=Math.min(1,Math.max(0,(R-P.start)/P.len)),L=(P.p?.[0]??P.dz)*(1-X)+(P.q?.[0]??P.dz)*X,_=(P.p?.[1]??-P.dx)*(1-X)+(P.q?.[1]??-P.dx)*X;return[P.x+P.dx*P.len*X+O*L,.132,P.z+P.dz*P.len*X+O*_]},E=[A(x+M,b),A(x-M,v),A(S-M,v),A(S+M,b)];if(![0,2].some(R=>E.every(O=>O[R]>(R===0?c:f)/2+.35)||E.every(O=>O[R]<-(R===0?c:f)/2-.35)))return;m.push(E)}}}return m.length?{pieces:m,start:p,end:g}:null}function Po(e,t,s){const o=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(s-e.z)*e.dz));return(e.x+e.dx*o-t)**2+(e.z+e.dz*o-s)**2}function ts(e,t){if(!Array.isArray(e)||e.length<3||!e.every(uo))return null;let s=0,o=0;for(const i of e){const[a,c]=t(i);s+=a,o+=c}return[s/e.length,o/e.length]}function Cf(e,t,s,o,i,a,c,f,r){const n=Zo(e,t,es);if(!n.length||c.length>=f)return;const l=Zo(e,t,kf),u=new Map;for(const v of n)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const d=[...u.values()];function h(v,b,w){if(c.length>=f||b<2.4||b>v.total-2.4)return!1;const M=i.get(v.line)||[];if(M.some(([Y,Q])=>b>Y-w&&b<Q+w))return!1;const z=v.edges.find(Y=>b>=Y.start&&b<=Y.start+Y.len);if(!z||z.r<2.75)return!1;const k=b-z.start,x=z.x+z.dx*k,S=z.z+z.dz*k;if(r.some(Y=>{const Q=Math.hypot(Y[0]-x,Y[1]-S),ve=Y.length>=4?Math.abs(Y[2]*z.dx+Y[3]*z.dz)>.7:!0;return Q<(ve?10.5:4.8)}))return!1;const C=-z.dz,j=z.dx,P=z.r+1.2,A=x-C*P,E=S-j*P,R=x+C*P,O=S+j*P;if(oa([A,E],[R,O],s/2+.45,o/2+.45))return!1;for(const Y of l){if(Y.line===v.line)continue;const Q=(Y.r+1.05)**2;if(Po(Y,x,S)<Q||Po(Y,x-C*(z.r*.7),S-j*(z.r*.7))<Q||Po(Y,x+C*(z.r*.7),S+j*(z.r*.7))<Q)return!1}const X={x:A,z:E,dx:C,dz:j,length:P*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const _={e:z,at:b,s:P,lo:-L,hi:L,skew:0},V=Os(X,_,s,o,f-c.length);return!V||M.some(([Y,Q])=>Y<V.end+.1&&Q>V.start-.1)?!1:(M.push([V.start-.1,V.end+.1]),i.set(v.line,M),r.push([x,S,z.dx,z.dz]),a&&xs(a,X,_),c.push(...V.pieces),!0)}function m(v,b,w){let M=1/0,z=0;for(const k of v.edges){const x=Math.max(0,Math.min(k.len,(b-k.x)*k.dx+(w-k.z)*k.dz)),S=(k.x+k.dx*x-b)**2+(k.z+k.dz*x-w)**2;S<M&&(M=S,z=k.start+x)}return{dist:Math.sqrt(M),station:z}}const p=[];for(const v of[...e.buildings||[],...e.extra||[]]){if(!yf.has(v?.building))continue;const b=ts(v.points,t);b&&p.push(b)}for(const v of e.places||[])uo(v?.point)&&(v.kind==="civic"||wf.test(String(v.name||"")))&&p.push(t(v.point));p.sort((v,b)=>v[0]*v[0]+v[1]*v[1]-b[0]*b[0]-b[1]*b[1]);for(const[v,b]of p){if(c.length>=f)break;let w=null,M=null;for(const z of d){const k=m(z,v,b);k.dist<=48&&(!M||k.dist<M.dist)&&(w=z,M=k)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(h(w,M.station+z,26))break}}const g=[];for(const v of d)for(const b of v.edges)for(const w of l){if(w.line===v.line||!es(w.line))continue;const M=b.dx*w.dz-b.dz*w.dx,z=Math.abs(M);if(z<.34)continue;const k=w.x-b.x,x=w.z-b.z,S=(k*w.dz-x*w.dx)/M,C=(k*b.dz-x*b.dx)/M;if(S<-w.r*.85||S>b.len+w.r*.85||C<-b.r*.85||C>w.len+b.r*.85)continue;const j=b.start+Math.max(0,Math.min(b.len,S)),P=b.x+b.dx*Math.max(0,Math.min(b.len,S)),A=b.z+b.dz*Math.max(0,Math.min(b.len,S));if(g.some(X=>X.chain===v&&Math.abs(X.at-j)<22))continue;const E=Math.abs(b.dx*w.dx+b.dz*w.dz),R=(w.r+b.r*E)/z+3.4,O=b.r>=4.25&&w.r>=3.75&&j>R+8&&v.total-j>R+8&&C>b.r+8&&w.len-C>b.r+8;g.push({chain:v,at:j,ix:P,iz:A,setback:R,fourWay:O,d2:P*P+A*A})}g.sort((v,b)=>v.d2-b.d2);for(const v of g){if(c.length>=f)break;const b=[v.at-v.setback,v.at+v.setback].map(M=>{const z=v.chain.edges.find(S=>M>=S.start&&M<=S.start+S.len),k=z?z.x+z.dx*(M-z.start):v.ix,x=z?z.z+z.dz*(M-z.start):v.iz;return{st:M,d2:k*k+x*x}}).sort((M,z)=>M.d2-z.d2);let w=0;for(const{st:M}of b)if(h(v.chain,M,24)&&(w++,!v.fourWay||w>=2))break}const y=[];for(const v of e.buildings||[]){if(!v||v.industrial)continue;const b=ts(v.points,t);b&&d.some(w=>m(w,b[0],b[1]).dist<=45)&&y.push(b)}if(y.length>=5){const v=new Uint8Array(y.length),b=[];for(let w=0;w<y.length;w++){if(v[w])continue;const M=[y[w]];v[w]=1;for(let z=w+1;z<y.length;z++)!v[z]&&Math.hypot(y[z][0]-y[w][0],y[z][1]-y[w][1])<=38&&(v[z]=1,M.push(y[z]));if(M.length>=5){const z=M.reduce((x,S)=>x+S[0],0)/M.length,k=M.reduce((x,S)=>x+S[1],0)/M.length;b.push([z,k])}}b.sort((w,M)=>w[0]*w[0]+w[1]*w[1]-M[0]*M[0]-M[1]*M[1]);for(const[w,M]of b){if(c.length>=f)break;let z=null,k=null;for(const x of d){const S=m(x,w,M);S.dist<=45&&(!k||S.dist<k.dist)&&(z=x,k=S)}if(z){for(const x of[0,-6,6,-12,12])if(h(z,k.station+x,38))break}}}}function Af(e,t,s,o,i=new Map,a){if(!e?.roads?.length)return[];const c=globalThis.window?.__neoMemTier?176:416,f=[],r=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=Zo(e,t);if(l.length){let u=18e4;const d=new Map;for(const m of e.crossings){const p=Sf(m,t);if(!p)continue;const g=p.x+p.dx*p.length,y=p.z+p.dz*p.length;if(oa([p.x,p.z],[g,y],s/2+.35,o/2+.35))continue;const v=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+y.toFixed(3)].sort().join("/");(d.get(v)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+y)/2,d.set(v,p))}const h=[...d.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of h.slice(0,192)){if((u-=l.length)<0||f.length>=c)break;for(const p of zf(m,l)){const g=p.e.line,y=r.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const v=Os(m,p,s,o,c-f.length);if(!v||y.some(([w,M])=>w<v.end+.1&&M>v.start-.1))continue;y.push([v.start-.1,v.end+.1]),r.set(g,y);const b=p.at-p.e.start;n.push([p.e.x+p.e.dx*b,p.e.z+p.e.dz*b,p.e.dx,p.e.dz]),a&&xs(a,m,p),f.push(...v.pieces)}}}}Cf(e,t,s,o,r,a,f,c,n);for(const[l,u]of r)i.set(l,[...i.get(l)||[],...u].sort((d,h)=>d[0]-h[0]));return f}const jf=new Le(5398890),Uf=new Le(12502728),Bo=new Le(3752776),On=.12,ln=.24,Gn=.31;function Pf(e,t,s,o,i,a=jf){const c=[];for(const[d,h]of e){const m=c.at(-1);if(!m){c.push({x:d,z:h,along:0});continue}const p=d-m.x,g=h-m.z,y=Math.hypot(p,g);y<.01||(m.n=[g/y,-p/y],c.push({x:d,z:h,along:m.along+y}))}if(c.length<2)return;const f=c.at(-1).along,r=Math.min(1.5,f/3),n=[],l=[],u=t+.45;for(let d=0;d<c.length;d++){const h=c[d],m=c[d-1]?.n||h.n,p=h.n||m,g=m[0]*p[0]+m[1]*p[1];h.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),h.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),l.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:n.concat(l.reverse()),H:ln});for(let d=1;d<c.length;d++){const h=c[d-1],m=c[d],p=m.along-h.along,g=(v,b,w,M=0,z=0)=>{const k=(v-h.along)/p,x=Math.max(0,Math.min(1,v/r,(f-v)/r));return[h.x+(m.x-h.x)*k+b*(h.nx+(m.nx-h.nx)*k),w===0?0:On+(w-On)*x,h.z+(m.z-h.z)*k+b*(h.nz+(m.nz-h.nz)*k),b,v,M,z]},y=v=>o(g(v,-u,On),g(v,u,On),g(v,u,0),g(v,-u,0),Bo);d===1&&y(0),d===c.length-1&&y(f);for(const[v,b,w]of As(s,h.along,p)){let M=h.along+v*p;const z=h.along+b*p;for(const k of[r,f-r,z])if(!(k<=M||k>z)){o(g(M,t,ln,t,w),g(M,-t,ln,t,w),g(k,-t,ln,t,w),g(k,t,ln,t,w),a);for(const x of[-1,1]){const S=(C,j,P,A,E)=>o(g(M,C*x,j),g(k,C*x,j),g(k,P*x,A),g(M,P*x,A),E);S(t,ln,t+.12,Gn,Bo),S(t+.12,Gn,u,Gn,Uf),S(u,Gn,u,0,Bo)}M=k}}}}const Bf=`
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
`;function Rf(){const e=new Zt({side:en}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-8",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Bf)},e}function Df(e,t,s){if(!e.length)return null;const o=[],i=[];let a=0,c=0;function f(d,h,m){for(const p of[d,h,m])o.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function r(d,h,m,p){f(d,h,m),f(m,p,d)}const n=t([0,0]);for(const{a:d,b:h,width:m,kind:p,height:g,agri:y,stone:v,residential:b,dropA:w,dropB:M,side:z,normalA:k,normalB:x,bands:S,backLimit:C}of e){let fe=function(G,I,ne,Se,N,ye){const be=ee=>[[-ne,Se],[-ne,N],[ne,N],[ne,Se]].map(([H,le])=>{const ue=me(ee,H,le);return ue[6]=ye,ue}),Pe=be(G),T=be(I);for(let ee=0;ee<4;ee++){const H=(ee+1)%4;r(Pe[ee],Pe[H],T[H],T[ee])}r(...Pe),r(...T.reverse())},se=function(G){_?_!==2&&r(...G):(r(G[0],G[1],G[3],G[6]),f(G[1],G[2],G[3]),r(G[3],G[4],G[5],G[6]))};const[j,P]=t(d),[A,E]=t(h),R=Math.hypot(A-j,E-P),O=(A-j)/R,X=(E-P)/R,L=m*.5,_=p==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],V=_===2?y?-(g??1.5):g??1.31:L,Y=G=>{if(!G)return[-X,O];const I=t(G);return[I[0]-n[0],I[1]-n[1]]},Q=Y(k),ve=Y(x),me=(G,I,ne)=>{const Se=G/R,N=Q[0]*(1-Se)+ve[0]*Se,ye=Q[1]*(1-Se)+ve[1]*Se;return[j+O*G+N*I,ne,P+X*G+ye*I,G,_?ne:I*z,V,_]};if(_?c+=R:a+=R,p==="guardrail"){const G=Math.max(1,Math.ceil(R/5));for(let I=0;I<G;I++)fe(R*I/G,R*(I+1)/G,.065,.45,.77,7);for(let I=.2;I<R;I+=2.5)fe(Math.max(0,I-.065),Math.min(R,I+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const G=g??2,I=s?Math.min(1.65,Math.max(1.05,G*.45)):G,ne=s?-1.25:-.45,Se=Math.max(1,Math.ceil(R/4));for(let N=0;N<Se;N++){const ye=R*N/Se,be=R*(N+1)/Se;if(v){fe(ye,be,.24,ne,I,10);continue}fe(ye,be,.15,ne,I,8),fe(ye,be,.175,I,I+.08,9)}continue}if(p==="block"){const G=g??1.18;if(fe(0,R,.105,0,G,4),fe(0,R,.125,G,G+.06,6),G>=1.3&&R>=2.4){const I=Math.max(1,Math.round(R/3.2));for(let ne=0;ne<=I;ne++){const Se=.18+(R-.36)*ne/I;fe(Se-.16,Se+.16,.16,0,G+.12,5),fe(Se-.19,Se+.19,.19,G+.12,G+.18,6)}}continue}if(b){const G=p==="hedge",I=g!=null?g-.085:G?1.1:p==="wall"?1.44:1.03;if(fe(0,R,G?.23:.135,0,I,4),fe(0,R,G?.27:.175,I,I+.085,6),g==null&&R>=.5){const ne=Math.max(1,Math.round((R-.5)/4.2));for(let Se=0;Se<=ne;Se++){const N=.25+(R-.5)*Se/ne;if(Se&&R<1.05)break;fe(N-.206,N+.206,.206,0,I+.24,5),fe(N-.245,N+.245,.245,I+.24,I+.34,6)}}if(!G)continue}const Ae=S?.length?zr(S,R):null,Me=G=>{const I=p==="hedge",ne=p==="fence",Se=Math.min(1,w?G:1,M?R-G:1);if(!_){const T=Ae?.depth(G)??0,ee=C??L,H=Math.min(Se,1-T),le=.126+.144*H,ue=[me(G,(-L-.15)*z,.06),me(G,(-L-.15)*z,le-.022),me(G,(-L-.127)*z,le),me(G,(-L-.025)*z,le),me(G,-L*z,.126+.124*H),me(G,ee*z,.126+.124*Se),me(G,ee*z,.06)];if(T)for(const F of ue)F[6]=-T;return ue}const N=I?(b?1.49:.94)+.055*Math.sin((j+P+G)*1.7):g??1.31,ye=I?(b?.22:L)*(.81+.07*Math.sin(j+3*G+P)):L;if(ne)return[me(G,0,0),me(G,0,N)];const be=b?1.185:0,Pe=b?.2:L;return[me(G,-Pe,be),me(G,-ye,N),me(G,ye,N),me(G,Pe,be)]},ce=[0];if(p==="hedge")for(let G=1.6;G<R-.25;G+=1.6)ce.push(G);if(!_){const G=Math.min(1,R/2);w&&ce.push(G),M&&R-G>ce.at(-1)&&ce.push(R-G)}if(Ae){ce.push(...Ae.rows),ce.sort((G,I)=>G-I);for(let G=ce.length-1;G>0;G--)ce[G]-ce[G-1]<.001&&ce.splice(G,1)}ce.push(R);let Ue=Me(0);k||se(Ue);for(const G of ce.slice(1)){const I=Me(G);for(let ne=1;ne<I.length;ne++)r(Ue[ne-1],Ue[ne],I[ne],I[ne-1]);Ue=I}x||se(Ue)}const l=new Mt;l.setAttribute("position",new Ye(o,3)),l.setAttribute("edge",new Ye(i,4)),s?oo(l,s):l.computeVertexNormals();const u=new dt(l,Rf());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:c}),u.receiveShadow=!0,u}const Vt=.06,ns={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Ff={beach:Vt+.001,estate:Vt-.02,field:Vt-.002,grass:Vt,park:Vt+.002,wood:Vt+.004,water:Vt+.006};function ao([e,t],s){let o=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[c,f]=s[a],[r,n]=s[i];f>t!=n>t&&e<c+(r-c)*(t-f)/(n-f)&&(o=!o)}return o}function un([e,t],s,o,i=!0){for(let a=i?0:1,c=i?s.length-1:0;a<s.length;c=a++){const[f,r]=s[c],n=s[a][0]-f,l=s[a][1]-r,u=Math.max(0,Math.min(1,((e-f)*n+(t-r)*l)/(n*n+l*l||1)));if((e-f-n*u)**2+(t-r-l*u)**2<o*o)return!0}return!1}function Hn(e,{points:t,holes:s},o){return un(e,t,o)||ao(e,t)&&!s?.some(i=>i?.length>=3&&ao(e,i)&&!un(e,i,o))}function qn(e,t,s,o,i,a){if(!s.length)return;const c=new Mt;c.setAttribute("position",new Ye(s,3)),c.setAttribute("color",new Ye(o,3)),c.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:i,side:en}),r=new dt(c,f);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function If(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>At(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=i=>Math.round(i*1e6)/1e6;try{return lo.union(...s.map(i=>i.map(a=>a.map(([c,f])=>[o(c),o(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Gs([e]){const t=e.map(o=>o[0]),s=e.map(o=>o[1]);return[Math.min(...t),Math.min(...s),Math.max(...t),Math.max(...s)]}function Ef(e,t){const[s,o,i,a]=Gs(e.rings),c=t.filter(({box:[f,r,n,l]})=>f<i&&r<a&&n>s&&l>o);if(!c.length)return[e];try{return lo.difference(e.rings,...c.map(f=>f.rings)).map(([f,...r])=>At({points:f,holes:r},n=>n,8192)).filter(Boolean)}catch{return[e]}}function Lf(e,t,s,o){const{rings:i}=e;if(!co(i[0],s,o,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,c=o/2+.4;try{return lo.difference(i,[[[-a,-c],[a,-c],[a,c],[-a,c]]]).map(([r,...n])=>At({points:r,holes:n},l=>l,2048)).filter(Boolean)}catch{return[]}}const Nt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*_f(e,t,s=!1){const o=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=s&&e.kind==="wood"?6.5:9,c=a*.22,f=Math.max(...o),r=Math.max(...i),n=[];for(let l=Math.floor(Math.min(...o)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=r;u+=a){const d=Math.round(l*487+u),h=[l+Nt(d)*2*c-c,u+Nt(d+1)*2*c-c];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:d,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:d,p:h}}if(e.kind==="wood")yield*n.sort((l,u)=>Nt(l.seed+31)-Nt(u.seed+31));else if(e.kind==="estate"){for(const l of n)l.rank=Math.sqrt(l.d)+Nt(l.seed+15)*83;yield*n.sort((l,u)=>l.rank-u.rank)}else yield*n.sort((l,u)=>l.d-u.d)}function Vf({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:i,d:a,shore:c,level:f,continuous:r=!1}){const n=new vn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(I=>I?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return n;const u=I=>Jt(I,s,o),d=[],h=[],m=[],p=[],g=[],y=[],v=[],b=[],w=[],M=[],z=[],k=[],x=[],S=s*Math.PI/180,C=Math.cos(S),j=Math.sin(S),P=[],A=(e.full?.land||e.land||[]).filter(I=>I.kind==="water"&&I.points?.length),E=If(e.land||[]).sort((I,ne)=>He(I,o,!0)-He(ne,o,!0)),R=(e.estates||[]).filter(I=>I.points.length<=512).sort((I,ne)=>He(I,o,!0)-He(ne,o,!0)).slice(0,20).map(I=>({...I,kind:"estate"})),O=(e.land||[]).filter(I=>I.kind==="field"&&I.points?.length).map(I=>At(I,u,2048)).filter(Boolean).map(({rings:I})=>({rings:I,box:Gs(I)}));for(const I of[...E,...(e.land||[]).filter(ne=>ne.kind!=="park"),...R]){if(c&&I.kind==="beach"||!Object.hasOwn(ns,I.kind)||!I.points?.length)continue;const ne=At(I,u,2048);if(!ne)continue;const Se=I.kind==="water"&&I.ocean===!0;let N=Lf(ne,Se?"ocean":I.kind,i,a);if(Se&&v.push(I),r&&I.kind==="wood"&&e.coverGrid?.some(ee=>I.points.every(([H,le])=>H>=ee.west-.01&&H<=ee.east+.01&&le>=ee.south-.01&&le<=ee.north+.01))){N.length&&P.push(I);continue}if(I.kind==="wood"&&O.length&&(N=N.flatMap(ee=>Ef(ee,O))),!N.length)continue;const ye=I.kind==="water",be=new Le(ns[I.kind]),Pe=Ff[I.kind],T=I.kind==="field"?I.rowNormal??ui(I.points):null;for(const{rings:ee,faces:H}of N){const le=ee.flat();for(const[ue,F,q]of H)for(const ie of[ue,q,F]){const[xe,te]=le[ie];if(Se){g.push(xe,Pe,te),y.push(o[0]-C*xe-j*te,o[1]+j*xe-C*te);continue}if(I.kind==="beach"){m.push(xe,Pe,te),p.push(be.r,be.g,be.b);continue}if(ye&&I.channel){k.push(xe,Pe,te),x.push(be.r,be.g,be.b);continue}if(!ye){const re=o[0]-C*xe-j*te,U=o[1]+j*xe-C*te;h.push(re,U,I.kind==="estate"?-1:T?2:I.kind==="wood"?1:0),d.push(T?re*T[0]+U*T[1]:0)}(ye?M:b).push(xe,Pe,te),(ye?z:w).push(be.r,be.g,be.b)}}(I.kind==="wood"||I.kind==="park"||I.kind==="estate")&&P.push(I)}for(const I of l)P.push(I);const X=()=>{qn(n,"지도 녹지",b,w,.96);const I=n.getObjectByName("지도 녹지");return I&&I.geometry.setAttribute("cover",new Ye(h,3)),I&&I.geometry.setAttribute("rowPhase",new Ye(d,1)),Is(n,I)};if(qn(n,"지도 수면",M,z,.34),qn(n,"지도 수로",k,x,.34),m.length){qn(n,"지도 해변",m,p,1);const I=n.children.at(-1).material;I.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const I=new Mt;I.setAttribute("position",new Ye(g,3)),I.setAttribute("uv",new Ye(y,2));const ne=new dt(I,Ii(n,v,c));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,n.add(ne)}if(!P.length)return X(),n;const L=new Set,_=Go(),V=Go(),Y=e.full||e,Q=t.map(I=>({points:[I.a,I.b],radius:I.width/2})),ve=(e.buildings||[]).filter(I=>I.residential&&I.sign&&I.height>=18),me=[...Y.buildings||[],...e.extra||[]],fe=(Y.land||[]).filter(I=>I.points?.length),Ae=[...new Set([...fe,...e.land||[]])].filter(I=>I.kind==="field"&&I.points?.length);let Me=0;const ce=!!(r||l.length),Ue=ce?220:96;let se=P.filter(I=>I.kind==="wood").length;for(const I of P){const ne=I.kind==="estate",Se=I.kind==="park",N=Se?48:ne?96:Ue;let ye=N;if(I.kind==="wood"&&(ye=L.size+Math.ceil((N-L.size)/Math.max(1,se)),se--),!(L.size>=ye))for(const{p:be,seed:Pe}of _f(I,o,ce)){if(L.size>=ye)break;const T=Se?1.68+Nt(Pe+2)*1.2:ne?1.72+Nt(Pe+2)*1.28:1.8+Nt(Pe+2)*1.55;if(ne){if(Me>=48)break;if(!ve.some(le=>{const ue=He(le,be,!0);return ue>16&&ue<361})||fe.some(le=>Hn(be,le,T)))continue}if(L.has(Pe)||!ao(be,I.points)||un(be,I.points,T)||I.holes?.some(le=>ao(be,le)||un(be,le,T))||Ae.some(le=>Hn(be,le,T))||A.some(le=>Hn(be,le,T))||me.some(le=>Hn(be,le,T))||Q.some(le=>un(be,le.points,le.radius+(ne?T:.4),!1))||Y.roads?.some(le=>un(be,le.points,T+(le.width||5)/2+.5,!1)))continue;const[ee,H]=u(be);if(!(Math.abs(ee)<i/2+T+1&&Math.abs(H)<a/2+T+1)){if(L.add(Pe),ne){Me++;const[le,ue]=be,F=(q,ie)=>{const xe=le+ie*T*Math.cos(q),te=ue+ie*T*Math.sin(q),[re,U]=u([xe,te]);b.push(re,Vt-.008,U),w.push(.14,.21,.075),h.push(xe,te,-2-ie),d.push(0)};for(let q=0;q<10;q++)F(0,0),F((q+1)*Math.PI/5,1),F(q*Math.PI/5,1)}Ho(Se||r&&!ne?_:V,ee,H,T,Pe,s*Math.PI/180,I.kind==="wood",f?.(ee,H)??0)}}}const G=X();return qo(n,"공원 조경 · 위치 추정",_,G),qo(n,"수림 표현 · 위치 추정",V,G),n}const Nf=.076;function Tf(e){let t=0,s=1,o=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const c=e[i][0]-e[a][0],f=e[i][1]-e[a][1],r=Math.hypot(c,f);if(r>t){t=r;const n=c<0||c===0&&f<0?-1:1;s=c*n/r,o=f*n/r}}return[s,o]}function Jo(e){let t=1/0,s=1/0,o=-1/0,i=-1/0;for(const[a,c]of e)t=Math.min(t,a),o=Math.max(o,a),s=Math.min(s,c),i=Math.max(i,c);return[t,s,o,i]}function Wf(e,t,s,o,i){const{rings:a}=e,[c,f,r,n]=Jo(a[0]),l=[];if(t>0&&s>0&&co(a[0],t,s,a.slice(1))){const u=t/2+.4,d=s/2+.4;l.push([[[-u,-d],[u,-d],[u,d],[-u,d]]])}for(const u of o)u.r<=c||u.l>=r||u.t<=f||u.b>=n||l.push(u.rings);for(const u of i)u.r<=c||u.l>=r||u.t<=f||u.b>=n||l.push(u.rings);if(!l.length)return[e];try{return lo.difference(a,...l).map(([d,...h])=>At({points:d,holes:h},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Of=`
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
`;function Gf(){const e={value:0},t={value:0},s={value:0},o=new ea({color:4671820,roughness:.95,side:en});return o.customProgramCacheKey=()=>"site-parking-v1",o.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),s.value=+(i?.weather==="snow")},o.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:s}),i.vertexShader=`attribute vec4 parking;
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
      ${Of}
    `)},o}function Hf({data:e,project:t,w:s=0,d:o=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!a.length)return null;const c=[...e.buildings||[],...e.extra||[]],f=[];for(const y of c){if(!y?.points?.length||y.size)continue;const v=At(y,t,512);if(!v)continue;const[b,w,M,z]=Jo(v.rings[0]);f.push({rings:v.rings,l:b-.2,b:w-.2,r:M+.2,t:z+.2})}const r=[],n=[],l=[];let u=0,d=0;const h=new Set;for(const y of a.slice(0,64)){const v=At(y,t,2048);if(!v)continue;const b=v.rings[0],w=Math.abs(Wt(b))/2;if(w<28)continue;const[M,z,k,x]=Jo(b),S=[Math.round((M+k)*2),Math.round((z+x)*2),Math.round(w/4)].join(":");if(h.has(S))continue;h.add(S);let[C,j]=Tf(b),P=-j,A=C,E=1/0,R=-1/0,O=1/0,X=-1/0;for(const[ce,Ue]of b){const se=ce*C+Ue*j,G=ce*P+Ue*A;E=Math.min(E,se),R=Math.max(R,se),O=Math.min(O,G),X=Math.max(X,G)}if(X-O>R-E){[C,j,P,A]=[P,A,-C,-j],E=1/0,R=-1/0,O=1/0,X=-1/0;for(const[ce,Ue]of b){const se=ce*C+Ue*j,G=ce*P+Ue*A;E=Math.min(E,se),R=Math.max(R,se),O=Math.min(O,G),X=Math.max(X,G)}}const L=R-E,_=X-O,V=(E+R)*.5,Y=(O+X)*.5,Q=Math.max(0,L*.5-1.05),ve=Math.max(0,_*.5-1.05),me=_>=13.5&&L>=5.5?2:_>=6.2&&L>=5?1:0,fe=me===2?ve:me===1?-ve:0,Me=Wf(v,s,o,f,l).filter(ce=>Math.abs(Wt(ce.rings[0]))/2>=18);if(Me.length){l.push({rings:v.rings,l:M,b:z,r:k,t:x}),u++;for(const ce of Me)d+=Math.abs(Wt(ce.rings[0]))/2;for(const ce of Me){const Ue=ce.rings.flat();for(const[se,G,I]of ce.faces)for(const ne of[se,I,G]){const[Se,N]=Ue[ne],ye=Se*C+N*j-V,be=Se*P+N*A-Y;r.push(Se,Nf,N),n.push(ye,be,Q,fe)}}}}if(!r.length)return null;const m=new Mt;m.setAttribute("position",new Ye(r,3)),m.setAttribute("parking",new Ye(n,4)),i?oo(m,i):m.computeVertexNormals();const p=Gf(),g=new dt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(d)}),g.receiveShadow=!0,g}function qf({data:e,bearing:t=180,offset:s=[0,0],w:o,d:i,terrain:a,connected:c=!1,wake:f}){const r=Kl({terrain:a,data:e,bearing:t,offset:s,w:o,d:i,connected:c}),n=new vn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,i/2),n.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),d=Math.sin(l),h=T=>Jt(T,t,s),m=El(),p=[],g=df(f);let y=!1,v=!1;const b=[];function w(){if(g.show(y),v)for(const T of b)T.visible=!1}const M=r?.connected?Ei(e,a):null,{visual:z,junctions:k}=Oo(e),x=new Map,S=Af(z,h,o,i,k,x),C=Cs(z,h,o,i,s,x,a),j=Vf({data:z,edges:C,bearing:t,offset:s,w:o,d:i,shore:M,level:r,continuous:!!r?.connected});if(n.add(j),r)for(const T of j.children)(T.name==="지도 녹지"||T.name==="지도 해변"||T.name==="지도 수로")&&oo(T.geometry,r);const P=Hf({data:z,project:h,w:o,d:i,level:r});P&&n.add(P);const A=new Map,E=[],R=new Map;function O(T){return A.has(T)||A.set(T,{pos:[],rgb:[],attr:[]}),A.get(T)}function X(T,ee,H,le,ue){for(const F of[ee,H,le])T.pos.push(F[0],F[1],F[2]),T.attr.push(F[3]||0,F[4]||0,F[5]||0,F[6]||0);for(let F=0;F<3;F++)T.rgb.push(ue.r,ue.g,ue.b)}function L(T,ee,H,le,ue,F){X(T,ee,H,le,F),X(T,le,ue,ee,F)}let _=hf,V=0,Y=0,Q=0,ve=0,me=0;const fe=e.extra?[...e.buildings,...e.extra]:e.buildings,Ae=ks(e),Me=di(fe,e.shops),ce=Zc(e.roads||[],h),Ue=[],se=r?.connected?e.distantBuildings:null;let G=0;for(let T=0;T<fe.length+(se?.length||0);T++){const ee=T>=fe.length,H=ee?se[T-fe.length]:fe[T],le=At(H,h);if(!le)continue;const{rings:ue,faces:F}=le;if(co(ue[0],o,i,ue.slice(1))&&(ee||H.size||!ji(ue,o,i))){!ee&&!H.size&&Q++;continue}const q=ue[0].reduce(([Re,Ie],[We,Ge])=>[Re+We,Ie+Ge],[0,0]),ie=Me.get(H),xe=ie?.length&&!H.residential&&!H.industrial,te=H.estimated&&!H.explicitHeight&&!H.registryHeight&&H.floors&&H.height===H.floors*3,re=H.building==="house"?2.8:H.building==="greenhouse"?3.1:H.building==="barn"?3.8:H.building==="religious"?4.2:H.building==="school"?3.6:xe||H.building==="retail"?3.5:3,B=H.industrial&&H.floors===1&&H.estimated&&!H.registryHeight&&!H.explicitHeight?Math.max(6,H.height):te?re*H.floors:Math.min(ee?650:400,Math.max(2,Number(H.height)||7)),$=O(ee?"skyline":Math.round(Math.atan2(q[0],q[1])*12/Math.PI));let K=r?r(q[0]/ue[0].length,q[1]/ue[0].length):0;const W={mesh:{visible:!0},start:$.pos.length/3,rings:ue,H:B+K,base:K};($.parts??=[]).push(W),ee||R.set(H,W);const J=ue[0],ae=J.reduce((Re,Ie,We)=>{const Ge=J[(We+1)%J.length];return Math.max(Re,Math.hypot(Ie[0]-Ge[0],Ie[1]-Ge[1]))},0),de=Math.abs(Wt(ue[0]))/2,ge=!!(e?.industrialZones?.length&&H.points?.length&&e.industrialZones.some(Re=>He(Re,H.points[0],!0)===0)),{kind:oe,seed:ze,pitch:je,levels:ke,ux:he,uy:_e,shell:Fe,roof:Ke,accent:Oe,design:$e,hall:Xe}=Dl(H.points,B,H);W.use=xe?De.shop:Pr(H,B,{kind:oe,levels:ke,hall:Xe,district:Ae,area:de,span:ae,inIndustrialZone:ge});const ht=!!$e||!!H.levels||!!H.sign&&H.residential===!0&&B>=18,{shell:ot,roof:kt}=Bl(W.use,ze,Fe,Ke,ht),jt=ee?null:$c(ue[0],ce);ie&&jt&&!H.industrial&&!H.residential&&Ue.push({...jt,project:h,base:K,height:B-.23,levels:ke,shops:ie,owner:W});const Z=new Le(ot),pe=new Le(kt),we=Z.clone().multiplyScalar(.68),Te=ue.flat(),Ve=oe===4||W.use===De.factory||W.use===De.warehouse||W.use===De.barn,Ne=-he*u+_e*d,Be=-he*d-_e*u,st=Re=>{const[Ie,We]=Te[Re],Ge=Ie-Te[0][0],it=We-Te[0][1];return[Ie,B,We,(Ge*Ne+it*Be)/(Ve?.72:3.6),(-Ge*Be+it*Ne)/5,Ve?-2:-1,ze]},xn=H.estimated!==!1,bn=[De.house,De.factory,De.warehouse,De.religious,De.greenhouse,De.barn].includes(W.use),rt=H.roof!=="flat"&&(H.industrial||H.building||r?.connected&&(Xe>0||bn))&&!ee&&!H.size&&!H.registryHeight&&!H.explicitHeight&&xn&&ue.length===1&&(ke<=2||W.use===De.religious&&ke<=3)&&rf(Te,W.use,B),ia=rt&&W.use===De.greenhouse&&ke===1&&!H.roof;if(ia){if(r){const Ie=(We,Ge)=>-r(We,Ge);Ie.connected=r.connected;for(let We=0;We<Te.length;We++)K=Math.max(K,-Fa(Ie,...Te.at(We-1),...Te[We]));W.base=K,W.H=K+B}const Re=[0,1,2,3].map(Ie=>st((Ie+rt.i)%4));Kc(Re,rt.rise,(...Ie)=>L($,...Ie,pe),Ie=>{W.H+=rt.rise,W.roof={block:H,end:$.pos.length/3,original:pe};for(const We of Ie)X($,...We.map(Ge=>Ge.slice(0,3)),Z)})}else if(rt){const[Re,Ie,We,Ge]=[0,1,2,3].map(Ze=>st((Ze+rt.i)%4)),it=(Ze,_t)=>Ze.map((tn,pt)=>pt===1?B+rt.rise:(tn+_t[pt])/2),Qe=it(Re,Ie),et=it(We,Ge);L($,Re,Qe,et,Ge,pe),L($,Qe,Ie,We,et,pe),W.H+=rt.rise,W.roof={block:H,end:$.pos.length/3,original:pe};const Ee=Ze=>Ze.slice(0,3);X($,Ee(Re),Ee(Ie),Ee(Qe),Z),X($,Ee(We),Ee(Ge),Ee(et),Z)}else{for(const[Re,Ie,We]of F)X($,st(Re),st(We),st(Ie),pe);!ee&&!H.size&&(W.roof={block:H,end:$.pos.length/3,original:pe})}const Dn=!ee&&H.residential&&B>=18&&ue.length===1&&_>0&&gf({ring:ue[0],H:B,U:Ne,V:Be,shell:Z,roof:pe,quad:(...Re)=>L($,...Re),budget:_});if(Dn&&(_-=Dn.quads),!ee)for(const Re of ue)p.push({pts:Re,H:B,owner:W});const Hs=!ee&&H.sign?gl(ue[0],Ne,Be):null;for(const Re of ue)for(let Ie=0,We=Re.length-1;Ie<Re.length;We=Ie++){const[Ge,it]=Re[We],[Qe,et]=[Re[Ie][0]-Ge,Re[Ie][1]-it],Ee=Math.hypot(Qe,et);if(Ee<1e-6)continue;const Ze=Re===ue[0]&&Ie===jt?.i,_t=W.use===De.factory||W.use===De.warehouse||W.use===De.barn,tn=ce.length||!Xe?Ze:Re===ue[0]&&Qe*Ne+et*Be<-.8*Xe,pt=(H.industrial===!0||["factory","warehouse","barn"].includes(H.building)||(ge||Ae==="industrial")&&!H.residential&&Ee>=9)&&!H.holes?.length,Ut=(B-.23)/Math.max(1,ke),mt=_t&&tn&&!ee&&Ee>=6&&B>=3&&(ke===1&&Xe>0||pt&&ke<=2&&Ut>=2.7),St=_t?4.6:W.use===De.greenhouse?3.2:W.use===De.shop?3.3:W.use===De.religious?3.8:3.55,Gt=ee?Math.max(1,Math.round(Ee/je)):mt?Math.max(Ee>=6?3:1,2*Math.floor(Ee/St/2)+1):W.use===De.house?Ze?Math.min(4,Math.max(1,Math.round(Ee/4.2))):Math.max(1,Math.min(2,Math.floor(Ee/6.5))):Math.max(1,Math.round(Ee/(Ze?St:St*1.4))),Ht=mt?6+Math.min(.86,4.2/Ut):oe+.1+.8*((ze+(Ie+1)*.61803398875)%1),qt=(lt,gt,nn)=>[Ge+lt*Qe,gt,it+lt*et,lt*Gt-(mt||Ze&&W.use===De.shop?Math.floor(Gt/2):0),gt*ke/(ee?B:B-.23),nn,ze],Pt=(lt,gt,nn,yn)=>L($,qt(0,lt,yn),qt(1,lt,yn),qt(1,gt,yn),qt(0,gt,yn),nn);if(!ee&&(H.levels||H.sign&&B>=18)&&Re===ue[0]){const lt=new Le(Oe??7049602),gt=new Le(10197902),nn=no(Ee);if(nn<16&&(!H.housingFloors||Math.abs(Qe*Ne+et*Be)<Ee*.4)){if(Pt(0,3,gt,0),Pt(3,B-.23,Z,0),Hs?.has(Ie)){const nt=n.children.length;g.add(n,W,H.sign,Ge,it,Qe,et,B,$e),n.children.length>nt&&b.push(n.children[nt])}const zt=(nt,xt)=>[Ge+nt*Qe-et*.04/Ee,xt,it+nt*et+Qe*.04/Ee],tt=$e?.stripe??.24,vt=B*($e?.rise??1)-.23,Bt=(nt,xt,wn,Ct,on)=>L($,zt(nt,wn),zt(xt,wn),zt(xt,Ct),zt(nt,Ct),on);Bt(.025,tt,3,vt,lt),$e&&(Bt(tt+.01,tt+.027,3,B-.23,we),Bt(.86,.98,3,Math.min(.39*B,15),lt),.13*B>3&&Bt(tt+.027,.86,3,Math.min(.13*B,5.5),gt))}else if(nn<6)Pt(0,B-.23,Z,Ee>=2.1?Ht:0);else{const zt=Math.max(1,Math.round((Ee+1e-9)/12)),tt=(vt,Bt,nt,xt)=>[Ge+vt*Qe-nt*et/Ee,Bt,it+vt*et+nt*Qe/Ee,vt*zt*3,Bt*ke/(B-.23),xt,ze];for(let vt=0;vt<zt;vt++){const Bt=vt/zt,nt=(vt+1/3)/zt,xt=(vt+1)/zt,wn=(Ct,on,ra,la,qs,Fn)=>L($,tt(Ct,ra,on,Fn),tt(la,ra,on,Fn),tt(la,B-.23,on,Fn),tt(Ct,B-.23,on,Fn),qs);wn(Bt,0,0,nt,lt,Ht),wn(nt,.57,0,xt,Z,Ht);for(const Ct of[nt,xt])L($,tt(Ct,0,0,0),tt(Ct,0,.57,0),tt(Ct,B-.23,.57,0),tt(Ct,B-.23,0,0),we);L($,tt(nt,B-.23,0,0),tt(xt,B-.23,0,0),tt(xt,B-.23,.57,0),tt(nt,B-.23,.57,0),pe)}}}else{const lt=H.residential&&B>=18&&no(Ee)<=16&&Math.abs(Qe*Ne+et*Be)<.2*Ee,gt=!ee&&!lt&&Ee>2&&B>=2.6&&B<3.5&&W.use!==De.other&&(!Xe||W.use===De.house||W.use===De.shop||W.use===De.greenhouse||W.use===De.barn);gt&&(W.low??=[]).push($.pos.length/3),(Ze||mt)&&(W.front??=[]).push($.pos.length/3),Pt(0,ee?B:B-.23,Z,!lt&&Ee>2&&(B>=3.5||(Xe>0||gt)&&!ee)?Ht:0)}ee||(Dn?Pt(B-.23,B+Dn.rise,Z,0):Pt(B-.23,B,we,0))}if(r){for(let Re=W.start*3+1;Re<$.pos.length;Re+=3)$.pos[Re]+=K;for(const Re of ue)for(let Ie=0;Ie<Re.length;Ie++){const[We,Ge]=Re.at(Ie-1),[it,Qe]=Re[Ie],et=Math.ceil(Math.hypot(it-We,Qe-Ge)/(ee?16:6));let Ee=We,Ze=Ge;for(let _t=1;_t<=et;_t++){const tn=_t/et,pt=We+(it-We)*tn,Ut=Ge+(Qe-Ge)*tn,mt=Fa(r,Ee,Ze,pt,Ut)-.2;if(mt<K-.2){const St=ia?Math.max(mt,K-.32):mt;if(L($,[Ee,St,Ze],[pt,St,Ut],[pt,K,Ut],[Ee,K,Ze],we),St>mt){const Gt=(Ht,qt,Pt)=>[Ht,qt,Pt,Math.hypot(Ht-We,Pt-Ge),St-qt,0,-1];L($,Gt(Ee,mt,Ze),Gt(pt,mt,Ut),Gt(pt,St,Ut),Gt(Ee,St,Ze),we)}}Ee=pt,Ze=Ut}}}W.end=$.pos.length/3,ee?G++:H.size?Y++:V++}const I=O("roads");for(const T of e.roads){const ee=va(T);let H;for(const le of T.points){const ue=h(le);if(H&&oa(H,ue,o/2+ee,i/2+ee)){T.bridge===!0?me++:ve++;break}H=ue}}for(const T of z.roads){const{paving:ee,curb:H,margin:le}=m.startRoad(T,I.pos.length/3),ue=T.points.map(h),F=va(T);if(T.bridge===!0){Pf(ue,F,k.get(T),(...xe)=>L(I,...xe),p,ee);continue}const q=js(ue,F+le);let ie=0;for(let xe=1;xe<ue.length;xe++){const[te,re]=ue[xe-1],[U,B]=ue[xe],$=U-te,K=B-re,W=Math.hypot($,K);if(W<.01)continue;const J=(de,ge,oe,ze=0,je=0)=>{const ke=q[xe-1],he=q[xe],_e=K/W,Fe=-$/W;return[te+$*de+ge*((ke?.[0]??_e)*(1-de)+(he?.[0]??_e)*de),oe,re+K*de+ge*((ke?.[1]??Fe)*(1-de)+(he?.[1]??Fe)*de),ge,ie+W*de,ze,je]},ae=T.roadClass==="path"?.106:.12;for(const[de,ge,oe]of[[F+le,.087,H],[F,ae,ee]]){const ze=de===F?F:0;for(const[je,ke,he]of ze?As(k.get(T),ie,W):[[0,1,0]])L(I,J(je,de,ge,ze,he),J(je,-de,ge,ze,he),J(ke,-de,ge,ze,he),J(ke,de,ge,ze,he),oe);for(const je of xe===1?[0,1]:[1]){if(q[xe-1+je])continue;const ke=he=>[te+$*je+de*Math.cos(he*Math.PI/6),ge-.009,re+K*je+de*Math.sin(he*Math.PI/6)];for(let he=0;he<12;he++)X(I,J(je,0,ge-.009),ke(he),ke(he+1),oe)}}ie+=W}}for(const{line:T,tris:ee}of Jr(z.roads,h)){const{paving:H}=m.startRoad({...T,lanes:1,width:3},I.pos.length/3);for(const[le,ue,F]of ee)X(I,le,ue,F,H)}if(S.length){m.startRoad({surface:"asphalt"},I.pos.length/3);const T=new Le(15329503);for(const[ee,H,le,ue]of S)L(I,ee,H,le,ue,T)}for(const[T,ee]of A){if(!ee.pos.length)continue;const H=new Mt;if(H.setAttribute("position",new Ye(ee.pos,3)),H.setAttribute("color",new Ye(ee.rgb,3)),H.computeVertexNormals(),H.setAttribute("street",new Ye(ee.attr,4)),T!=="roads"){const ue=new Uint8Array(ee.pos.length/3);for(const F of ee.parts){ue.fill(F.use,F.start,F.end);for(const q of F.low||[])ue.fill(F.use+20,q,q+6);for(const q of F.front||[])ue.fill(ue[q]+40,q,q+6)}H.setAttribute("facadeUse",new os(ue,1))}T==="roads"&&(m.bindRoads(H),r&&oo(H,r));const le=new dt(H,T==="roads"?m.road:m.wall);le.userData.siteBackdrop=!0,le.userData.__noGtao=!0,le.receiveShadow=!0,n.add(le),ee.mesh=le,T==="skyline"&&(le.name="원경 건물"),T!=="roads"&&E.push({mesh:le,parts:ee.parts,far:T==="skyline",outside:!1})}const ne=Df(C,h,r);ne&&n.add(ne);const Se=[[0,0],[-o/2,-i/2],[o/2,-i/2],[-o/2,i/2],[o/2,i/2]],N=wt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let ye;const be=Ds(p,j.userData.treeShadows);if(be&&r){const T=be.mesh.geometry;be.mesh.geometry=sa(T,r,!0),T.dispose()}be&&n.add(be.mesh);const Pe=sf(n,Ue);return{group:n,shore:M,count:V,distantCount:G,illustrated:Y,omitted:Q,cutRoads:ve,cutBridges:me,walls:p,level:r,setAerial(T,ee){ff(E,T?ee:null),m.setAerial(T),v=T===!0,w()},baseAt:(T,ee,H)=>R.get(T)?.base??r?.(ee,H)??0,displayed:T=>!!R.get(T)?.mesh?.visible,lighting(T){j.userData.applyWater?.(T),j.userData.applySeason?.(T),P?.material.userData.apply?.(T),ne?.material.userData.weather(T.weather),m.apply(T),y=T.night;const ee=T.sun;be?.paint(T.weather,T.night,ee?.dir?{dir:[-ee.dir[0],ee.dir[1],ee.dir[2]]}:ee,T.season)},update(T,ee=!1){const H=o/2-T.position.x,le=T.position.z-i/2,ue=T.position.y;if(!ye||ye.x!==H||ye.z!==le||ye.h!==ue||ye.walking!==ee){ye={x:H,h:ue,z:le,walking:ee};let F=!1;for(const q of E)if(q.far){const ie=Math.max(Math.hypot(H,le),Math.hypot(o,i)/2)>=N;(ie||q.outside)&&Za(q,Se,H,ue,le,ee),q.outside=ie}else Za(q,Se,H,ue,le,ee)&&(F=!0);F&&(Pe.sync?.(),be?.refresh())}w()},dispose(){n.removeFromParent(),be?.dispose(),j.removeFromParent();for(const T of j.children)T.geometry.dispose(),T.material.dispose();Pe();for(const T of n.children)T.geometry.dispose();P?.material.dispose(),ne?.material.dispose(),g.dispose(),m.dispose(),M?.dispose()}}}function Xf(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,c)=>a!==o.dir[c]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function su(e,t,s,o){const{scene:i,camera:a,w:c,d:f}=e;let r,n,l,u,d,h;const m=i.children.find(A=>A.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(A=>A.userData.yardStripe),y=new Set,v={value:null},b=[-.55,.64,.53],w=p?_c(e,m,o):null;let M=null,z=null;function k(){if(!(!n?.group.visible||!h))return m?.geometry?.orbitSurface?.(c/2-a.position.x,a.position.z-f/2)}function x(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function S(){if(x(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,d?.apply(null),r?.apply(null),u&&(u.visible=!1),n&&(n.group.visible=!1);for(const A of y)A.visible=!0;y.clear()}}function C(){if(l){if(n){n.group.visible=!0;for(const E of g)E.visible&&(y.add(E),E.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(l);const A=new Map;for(const{pts:E,owner:R}of n.walls||[])A.has(R)||A.set(R,[]),A.get(R).push(E.map(([O,X])=>[c/2-O,f/2+X]));t.siteSolids=[...A.values()]}if(u&&(u.visible=!0),r.apply({...l,mapped:!!n}),v.value=l.sun?.dir||b,n?.level&&!h&&(h=Zl(i,n.level,{...l,w:c,d:f,groundSun:v,grain:r.grain,shore:n.shore})),h){const A=n.level,E=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:c/2,cz:f/2,radius:E,height(R,O){const X=c/2-R,L=O-f/2,_=E/Math.max(E,Math.hypot(X,L));return A(X*_,L*_)}}}d.apply(l),h?w?.show(l,n,A=>{const E={...l,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),n.lighting(E),r.relight(),v.value=A?.dir||b}):w?.dispose(),o()}}function j(A,E=!1){if(E&&Xf(l,A)||!A&&!l)return;if(S(),(!A?.data||l?.data!==A.data||l?.terrain!==A.terrain||l?.bearing!==A.bearing||l?.offset!==A.offset)&&(n?.dispose(),n=null),(!u||!A||l?.terrain!==A.terrain||l?.offset!==A.offset||l?.bearing!==A.bearing||l?.data!==A.data||l?.season!==A.season||l?.weather!==A.weather||l?.night!==A.night)&&(u?.dispose(),u=null),l=t.siteContext=A,!l){w?.dispose(),s("기본");return}try{r??=Yc(e),d??=Ui(e),A.data&&!n&&(n=qf({...A,w:c,d:f,connected:p,wake:o}),i.add(n.group)),A.terrain&&!u&&(u=Li({...A,w:c,d:f,waterOnly:!!n?.level?.connected,shore:n?.shore}),u&&i.add(u)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),C()}catch(O){throw S(),w?.dispose(),u?.dispose(),u=null,n?.dispose(),n=null,l=t.siteContext=null,s("기본"),O}}function P(){S(),w?.dispose(),u?.dispose(),u=null,r?.dispose(),n?.dispose(),d?.dispose(),d=null,n=null,r=null,l=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:S,resume:C,dispose:P,active:()=>!!l,clearOrbit(){const A=k();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,E)=>!!n?.group.visible&&tr(e,t,A,E,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!l))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const E=M&&a.near===M.near?M.base:a.near,R=a.position.y-(k()?.ground??0),O=Math.max(E,Math.min(12,R/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),M={base:E,near:O})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ni(e.renderer.domElement,a,l.bearing),er(e,l,n,t.fp?.on||t.fp?.trans),!!r.update()||!!A}}}const Xn=(e,t,s)=>Math.max(t,Math.min(s,e));function Yf({data:e,bearing:t=180,offset:s=[0,0]},o,i,a){const c=k=>Jt(k,t,s),f=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Pi(k,c);if(!x||co(x[0],o,i,x.slice(1)))continue;const S=Math.sqrt(He(k,s,!0)),C=Xn(k.height||5,2,400);let j=0,P=0;for(const A of x[0])j+=A[0],P+=A[1];f.push({distance:S,height:C,angle:Math.atan2(j,P)})}f.sort((k,x)=>k.distance-x.distance);const r=e.roads.map(k=>Math.sqrt(He(k,s,!1))).sort((k,x)=>k-x),n=Math.max(o,i),l=f.slice(0,4),u=Math.max(0,...l.map(k=>k.height)),d=l[0]?.distance||0,h=r.length?Math.min(r[0]+9,l.length?2*d+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,d+Math.min(35,14+u*.35),Math.min(1.8*d+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let k=0;k<12;k++){const x=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of l){const j=Math.cos(x-C.angle);S+=(j>.65?-3:-j)/(1+C.distance/50)}S>g&&(g=S,p=x)}const y=ro({data:e,bearing:t,offset:s},o,i).filter(k=>k.kind!=="road"&&k.distance<100),v=y.filter((k,x)=>y.findIndex(S=>S.name===k.name)===x).slice(0,3);let b=m;if(v.length){let k=0,x=0;for(const S of v){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,x+=C*S.z/S.distance,b=Math.max(b,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,x)>.45&&(p=Math.atan2(-k,-x))}const w=v.length&&e.extra?.length?1.06:Xn(.84+u*.002,.84,1.04),M=a>=1.8,z=Math.max(b*2/Xn(a,.42,1.22),Math.hypot(o,i)*(M?1.85:1.55)/Xn(a,.42,1));return{rx:w,ry:p,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function iu(e,t,s,o,i){if(!e?.data)return!1;const{rx:a,ry:c,span:f,vx9:r,vy9:n}=Yf(e,t,s,o.aspect),l={rx:a,ry:-c,zoom:.88,dk9:1,vx9:r,vy9:n};if(!i(l))return!1;const d=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/d)})}export{au as Controls,iu as moveOverview,su as siteView};
