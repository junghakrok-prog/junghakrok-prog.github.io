const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as ze,bT as fn,j as _,cD as Qo,cG as ji,e as Pi,r as Ui,_ as Bi}from"./index-zBMyj1Pr.js";import{bM as Ri,bN as Yn,bO as Fi,bP as Io,bQ as Ii,bR as Di,bS as Us,bT as Bs,bU as Da,bV as Ei,bW as Li,bX as _i,bY as Ni,bZ as Vi,b_ as Rs,b$ as Ea,c0 as Ti,c1 as La,c2 as Wi,c3 as Hi,c4 as Oi,c5 as Gi,c6 as qi,c7 as xa,c8 as Te,c9 as ea,ca as jt,cb as Xt,cc as ho,cd as Xi,ce as _a,cf as Sn,cg as zo,ch as Na,ci as Yi,cj as Ki}from"./usePreviewWarm-DepV7amI.js";import{V as ot,al as $i,I as ta,D as Cn,y as dn,L as Yt,B as yt,F as et,ay as un,x as en,M as mt,f as Ee,az as Fs,m as Co,t as ba,r as zn,s as ya,J as An,aw as Is,aA as Ds,X as na,ao as yn,ap as wa,R as Hn,aB as Es,ah as jn,b as Lt,O as Zi,o as Ji,aC as Do,aD as Eo,aE as Qi,W as Ls,w as Va,k as er,aF as tr,S as On,a9 as _s,n as Ao,ar as Tn,aG as nr,aH as Ta,C as or,aI as ar,T as sr,a5 as Ns,aJ as ir,a2 as rr,aK as lr}from"./vendor-three-Bqw9Q3Fk.js";import{n as jo,f as cr,s as Fn,l as Wa,a as Vs,t as bt,b as Dt,c as Ts,i as Gn,d as fr}from"./siteSources-retry-CzXQ5wq1.js";import{l as Lo,a as ur,b as hr,s as Pt,h as Ws,c as dr,d as pr,e as Hs,f as mr,g as gr,m as vr,t as xr}from"./siteEnvironment-retry-BK2dsYtk.js";import{b as Ha}from"./siteLocator-retry-CIok6yMk.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-CG1qGKZv.js";function br(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*r,a*t-i*r)*180/Math.PI}const po=new WeakMap;function Os(e,t){e.style.setProperty("--north",t+"deg")}function yr(e,t){const r=po.get(e)||{};return r.node=t,po.set(e,r),r.angle!=null&&Os(t,r.angle),()=>{r.node===t&&(r.node=null)}}function wr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(br(r,n[0],n[2])*10)/10;let a=po.get(e);a||po.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Os(a.node,i))}const kn=new WeakMap,pt=new ot,Mr=135;function kr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Sr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function zr(e){const t=kn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Oa(e){const t=kn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Cr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};kn.set(e,n);let i=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const g=n.visibleRects[d];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=s(u.clientX,u.clientY);d?(a(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),kn.get(e)===n&&kn.delete(e)}}function Ga(e,t,r,n,i=16){const a=new Set,s=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=c.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(l<-24||l>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),m=Math.max(t-o-6,t/2),x=Math.min(Math.max(28,h+2),r-6);l=Math.max(p,Math.min(m,l)),u=Math.max(x,Math.min(r-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,m,x,b])=>l+o>p&&l-o<x&&u>m&&u-h<b))continue;if(!s.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(s.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),a.add(g),s.length>=i))break}}return s}function Ar([e,t,r],[n,i,a],s){const f=n-e,c=a-r;if(i<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of s){const h=u?.H??l;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,g]=o.at(-1);for(const[p,m]of o){const x=p-d,b=m-g,v=f*b-c*x;if(Math.abs(v)>1e-8){const M=((d-e)*b-(g-r)*x)/v;if(M>0&&M<1&&t+M*(i-t)<h){const y=((d-e)*c-(g-r)*f)/v;if(y>=0&&y<=1)return!0}}d=p,g=m}}return!1}function jr(e,t,r){const[n,i,a,s]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,s+4]}function Pr(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}const qa=new WeakMap;function Ur(e){let t=qa.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);qa.set(e,t)}return t}function Br([e,t,r],[n,i,a],s,f=2.5){const c=n-e,o=a-r,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,a),g=Math.max(r,a);for(const p of s||[]){const{pts:m,H:x,owner:b}=p,[v,M,y,z]=Ur(p);if(y<u||v>h||z<d||M>g)continue;const S=b?.H??x;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||Pr(m,e,r))continue;let[w,k]=m.at(-1);for(const[A,P]of m){const U=A-w,j=P-k,R=c*j-o*U;if(Math.abs(R)>1e-8){const B=((w-e)*j-(k-r)*U)/R;if(B*l>f&&B<.98&&t+B*(i-t)<S){const E=((w-e)*o-(k-r)*c)/R;if(E>=0&&E<=1)return!0}}w=A,k=P}}return!1}function Rr([e,t,r],[n,i,a],s,f,c){let o=.01,l=.99;const u=[[e,n,0,s],[t,i,0,f],[r,a,0,c]];for(const[h,d,g,p]of u){const m=d-h;if(Math.abs(m)<1e-8){if(h<=g||h>=p)return!1;continue}let x=(g-h)/m,b=(p-h)/m;if(x>b&&([x,b]=[b,x]),o=Math.max(o,x),l=Math.min(l,b),o>=l)return!1}return!0}function Fr(e,t,r,n,i,a,s){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const M of[0,t])for(const y of[0,n])for(const z of[0,r]){if(pt.set(M,y,z).project(e),pt.z<-1||pt.z>1)continue;u++;const S=(pt.x+1)*i/2,w=(1-pt.y)*a/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,w),l=Math.max(l,w)}pt.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(pt.x+1)*i/2,d=(1-pt.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,d-22/s,h+24/s,d+20/s];const g=i*.46,p=a*.44,m=Math.min(g,Math.max(44/s,o-f+14/s)),x=Math.min(p,Math.max(40/s,l-c+12/s)),b=(f+o)/2,v=(c+l)/2;return[b-m/2,v-x/2,b+m/2,v+x/2]}function Ir({renderer:e,camera:t,w:r,d:n,h:i,scene:a},s,f,c){const o=e.domElement,l=kn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=jo(s,r,n),l.nodeSizes.clear());const g=l.width!==o.width||l.height!==o.height;l.walking!==h&&(l.walking=h,u.setAttribute?.("data-walking",String(h)),l.nodeSizes.clear(),l.blockedCache=null),g&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,m=u.clientHeight;if(!(p>0&&m>0))return;const x=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=x[b?"height":"width"]/p||1,M=[...u.children],y=new Map;for(const I of M){const W=I.dataset?.place;W&&y.set(W,I)}const z=[],S=a?.userData?.__neoBounds?.topH||i||5;h||z.push(Fr(t,r,n,S,p,m,v));const w=u.parentElement?.querySelector?.(".ns-stamp");w&&w.offsetWidth>0&&z.push([w.offsetLeft-6,w.offsetTop-5,w.offsetLeft+w.offsetWidth+6,m]),z.push([0,0,p,Math.min(m*.12,46/v)],[0,m-42/v,p,m]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const I=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],te=(x.width||p)*.85,ie=(x.height||m)*.85,ue=new Set,Me=ve=>{if(!ve||ue.has(ve)||ve===u||ve===o||ve===w||ve.contains?.(u)||ve.contains?.(o))return;ue.add(ve);const ae=ve.getBoundingClientRect?.();ae&&ae.width>0&&ae.height>0&&(ae.width<te||ae.height<ie)&&I.push(jr(x,ae,b))};for(const ve of q)Me(ve);for(const ve of[o?.parentElement,o?.parentElement?.parentElement])for(const ae of ve?.children||[]){const ke=ae.getBoundingClientRect?.();ke&&ke.width>0&&ke.height>0&&ke.width<(x.width||p)*.55&&ke.height<(x.height||m)*.35&&Me(ae)}l.blockedCache=I,l.blockedAt=k}const A=[...z.map(I=>I.map(W=>W*v)),...l.blockedCache],P=[r/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],j=l.expanded?[...l.places.filter(I=>I.name===l.expanded),...l.places.filter(I=>I.name!==l.expanded)]:l.places,R=[],B=[];for(const I of j){const W=h&&I.kind==="road",q=f.baseAt?.(I.block,I.x,I.z)??0;if(!h&&I.kind==="road"&&Ar([I.x,q+1,I.z],P,f.walls)||I.block&&!f.displayed(I.block))continue;const te=y.get(I.name);if(!te)continue;let ie=l.nodeSizes.get(te);ie||(ie={w:te.offsetWidth||64,h:te.offsetHeight||26},l.nodeSizes.set(te,ie));const ue=l.expanded===I.name,Me=W?[.06]:h?[Math.min(Math.max(I.height*.45,3.8),8.5),Math.max(3.6,I.height+1)]:I.height>14?[I.height+1.2,I.height*.55,I.height*.25]:[I.height>0?I.height+(I.kind==="park"?4:1.2):I.kind==="park"?4:I.kind==="road"?1:3.5];for(const[ve,ae]of W?I.walkPoints:[[I.x,I.z],...I.near?[I.near]:[]]){if(W){const X=Math.hypot(ve-P[0],ae-P[2]);if(X<3||X>28)continue}const ke=r/2-ve,ce=n/2+ae;for(const X of Me){const se=X+(W?f.baseAt?.(null,ve,ae)??0:q),H=Math.hypot(ke-t.position.x,se-t.position.y,ce-t.position.z);if(h&&H>Mr||(h||t.position.y<S+6)&&Rr(U,[ke,se,ce],r,S,n)||(pt.set(ke,se,ce).project(t),pt.z>1||pt.z<-1))continue;const ne=(1+pt.x)*p/2,G=(1-pt.y)*m/2;if(!ue&&(ne<0||ne>p||G<0||G>m)||Br([ve,se,ae],P,f.walls,W?0:h?2.5:15))continue;const Se=I.kind==="road"?1:kr(H,h,ue),be=ie.w*v*Se/2,Ae=ie.h*v*Se,ye={...I,node:te,x:ne*v,y:G*v,half:be,boxH:Ae,scaleFactor:Se,camDist:H,expanded:ue};W?(ye.y+=Ae/2,ye.score=Math.abs(ne/p-.5)+Math.abs(G/m-.68)+Math.abs(H-9)*.015,B.push(ye)):R.push(ye)}}}const E=Sr(p*v,m*v,h),N=Ga(R,p*v,m*v,A,E);if(B.length&&N.length<E){B.sort((W,q)=>W.score-q.score);const I=A.concat(N.map(W=>[W.x-W.half-6,W.y-W.boxH-6,W.x+W.half+6,W.y+6]));N.push(...Ga(B,p*v,m*v,I,1))}const L=new Map;for(const I of N)L.set(I.node,I);const O=[];for(const I of M){const W=L.get(I);if(!W){I.style.visibility="hidden";continue}I.style.visibility="visible";const q=Math.round(W.x/v*2)/2,te=Math.round(W.y/v*2)/2,ie=W.scaleFactor??1;I.style.transform=ie===1?`translate(${q}px,${te}px) translate(-50%, -100%)`:`translate(${q}px,${te}px) translate(-50%, -100%) scale(${ie})`;const ue=W.expanded||W.camDist<=140?1:Math.max(.86,Math.round((1-(W.camDist-140)*.14/450)*100)/100);if(I.style.opacity=ue===1?"":String(ue),!b&&Number.isFinite(x.left)&&Number.isFinite(x.top))O.push({name:W.name,kind:W.kind,left:x.left+W.x-W.half,right:x.left+W.x+W.half,top:x.top+W.y-W.boxH,bottom:x.top+W.y});else if(b&&typeof I.getBoundingClientRect=="function"){const Me=I.getBoundingClientRect();O.push({name:W.name,kind:W.kind,left:Me.left,right:Me.right,top:Me.top,bottom:Me.bottom})}}l.visibleRects=O}function Dr({camera:e,renderer:t,w:r,d:n,h:i,scene:a,canApproach:s},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:g}=t.domElement.getBoundingClientRect();if(!(d>0&&g>0))return!1;const p=a.userData.__neoBounds?.topH||i||4,m=new ot;let x=1/0,b=-1/0,v=1/0,M=-1/0;for(const S of[0,r])for(const w of[0,p])for(const k of[0,n]){if(m.set(S,w,k).project(e),!(m.z>=-1&&m.z<=1))return!1;const A=u+d*(1+(l?m.y:m.x))/2,P=h+g*(1+(l?m.x:-m.y))/2;x=Math.min(x,A),b=Math.max(b,A),v=Math.min(v,P),M=Math.max(M,P)}if(b-x>d*.46||M-v>g*.46)return!1;const y=(c-(x+b)/2)/Math.max(22,(b-x)*.55),z=(o-(v+M)/2)/Math.max(22,(M-v)*.55);return y*y+z*z<=1&&s?.(c,o)!==!1}function Er(e,t,r){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){s(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const c={pointerdown:a,pointermove:s,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const Lr={spring:"04",summer:"07",autumn:"10",winter:"01"},_r=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:s,forecast:f}=e,c=i==="now"?r.slice(0,10):r.slice(0,5)+Lr[i]+"-15",o=a==="now"?r.slice(11,16):a,l=h=>Ri({...n,date:c,time:h,bearing:s});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?_r(+c.slice(5,7)):i,weather:f?.weather||e.weather}}function Nr(e,t,r,n=globalThis){let i=!1,a,s,f;const c=()=>{i||(i=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=r=a=s=f=null)},o=l=>{if(i)return;const u=r;c(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{i||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),c}const Vr={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Tr(e,t,r,n,i){const a=e[t-1],s=e[t];let f=a[0]+r*(s[0]-a[0]),c=a[1]+r*(s[1]-a[1]),o=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&o<n;l+=i){const[u,h]=e[l],d=Math.hypot(u-f,h-c);if(!d)continue;const g=Math.min(n-o,d);f+=(u-f)*g/d,c+=(h-c)*g/d,o+=g}return{x:f,y:c,length:o}}function Wr({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=g=>Tr(e.points,t,r/n,50,g),s=a(-1),f=a(1),c=s.length+f.length,o=f.x-s.x,l=f.y-s.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=i.elevation(f.x,f.y)-i.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Hr(e,t,r){const n=cr(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Vr[i.surface],i.lanes&&i.lanes+"차로",a,Wr(n,r)].filter(Boolean).join(" · ")}const Or={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},mo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},vt=[0,0];function go(e,t){return _.jsxs(_.Fragment,{children:[e&&_.jsxs("span",{children:[_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&_.jsxs("span",{children:[_.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",_.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Gr({shown:e,children:t,overlap:r,canvas:n}){const[i,a]=ze.useState(!1);ze.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=ze.useRef(null);fn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),m=h.getBoundingClientRect().top;if(!p.height)return;const x=(p.bottom-m+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},g=new ResizeObserver(d);return g.observe(l),g.observe(h),d(),()=>g.disconnect()},[n]),ze.useEffect(()=>{const o=s.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),ze.useEffect(()=>{function o(l){const u=s.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return _.jsx("div",{className:"ns-origin",children:_.jsxs("details",{ref:s,className:r?"ns-attention":void 0,children:[_.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),_.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&_.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),_.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+mo[e.forecast.weather]:mo[e.weather]+" 예시"]}),t,_.jsx("strong",{children:"자료 출처"}),_.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",_.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",_.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&_.jsxs("span",{children:[_.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",_.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&_.jsx(Rs,{}),e.osm&&!f&&_.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),go(f,e.forecast),e.terrain?.partial&&_.jsx("span",{children:"지형 일부 누락"}),e.terrain&&_.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function qr({canvas:e,action:t,onPress:r}){const n=ze.useRef(null),[i,a]=ze.useState(null);return fn.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(s,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),fn.useLayoutEffect(()=>i?yr(e,n.current):void 0,[e,i]),i&&Qo.createPortal(_.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:r,children:_.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>_.jsx("b",{style:{"--turn":f*90+"deg"},children:_.jsx("i",{children:s})},s)),_.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[_.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),_.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function Xr({category:e}){switch(e){case"station":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),_.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),_.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),_.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Yr({canvas:e,state:t,dimensions:r,onWake:n}){const i=ze.useRef(null),[a,s]=ze.useState(null),f=a?.data===t?.data?a?.name:null,c=ze.useRef(t?.data),o=ze.useRef(n);fn.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),fn.useLayoutEffect(()=>Cr(e,i.current,{onExpand:h=>s(h?{data:c.current,name:h}:null)}),[e]),Pi(!!f,()=>{Oa(e),s(null)},{esc:!0}),fn.useLayoutEffect(()=>{f||Oa(e),zr(e),o.current?.()},[e,f,t,r]);const l=ze.useMemo(()=>jo(t,...r),[t,r]),u=ze.useMemo(()=>l.filter((h,d)=>l.findIndex(g=>g.name===h.name)===d),[l]);return _.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",g=!d&&f===h.name;return _.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:d?h.name:_.jsxs(_.Fragment,{children:[_.jsx(Xr,{category:h.category}),_.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?_.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?_.jsx("small",{children:h.range}):null]})},h.name)})})}function Kr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:a}){const[s,f]=i,c=ze.useMemo(()=>Us(e,n,t,s,f),[e,n,t,s,f]),o=ze.useMemo(()=>Bs(e,a,t),[e,a,t]),l=Gi(e),u=e.roads.filter(b=>b.bridge),[h,d]=ze.useState(null),g=qi(e,n,t,s,f),p=b=>b.map(([v,M])=>v+","+-M).join(" "),m=ze.useRef(null),x=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(m.current.getScreenCTM().inverse()),M=[Math.round(v.x),-Math.round(v.y)];if(xa(e,M))return d(e);d(null),r(M)};return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"ns-plan",children:[_.jsxs("svg",{ref:m,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:v,north:M,south:y},z)=>_.jsx("rect",{x:b,y:-M,width:v-b,height:M-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,v)=>_.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&_.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&_.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>_.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Ha.edge},"edge"+v)),u.map((b,v)=>_.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Ha.deck},"deck"+v))]}),e.buildings.map((b,v)=>_.jsx("path",{d:[b.points,...b.holes||[]].map(M=>"M"+p(M)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),_.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[_.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),_.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),_.jsx("circle",{r:"2",fill:"white"})]}),_.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[_.jsx("text",{x:"110",y:"-69",children:"↑ N"}),_.jsx("text",{x:"-120",y:"70",children:"50 m"}),_.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),_.jsx("div",{className:"ns-credit",children:go(!0,!1)})]}),(c.building||c.road||c.bridge)&&_.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&_.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),_.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&_.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&_.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),_.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),_.jsxs("div",{className:"nr-row",children:[_.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),_.jsx("button",{type:"button",onClick:()=>{d(null),r(vt)},children:"중심 복원"})]})]})}function hh({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:a,active:s,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,d]=ze.useState(""),[g,p]=ze.useState([]),[m,x]=ze.useState(Yn),b=!!m.city&&!h.trim(),v=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),M=ze.useRef(null);ze.useEffect(()=>()=>M.current?.abort(),[s,n]);const[y,z]=ze.useState(null),[S,w]=ze.useState(null),[k,A]=ze.useState(vt),[P,U]=ze.useState(null),j=ze.useMemo(()=>Fi(S,k),[S,k]),[R,B]=ze.useState("now"),[E,N]=ze.useState("now"),[L,O]=ze.useState("clear"),[I,W]=ze.useState(null),[q,te]=ze.useState(!0),ie=ze.useMemo(()=>Fn(j,k,I),[j,k,I]),ue=ie??I??180,Me=ze.useMemo(()=>Hr(j,k,y),[j,k,y]),[ve,ae]=ze.useState(null),[ke,ce]=ze.useState(""),[X,se]=ze.useState(""),[H,ne]=ze.useState(null),[G,Se]=ze.useState(null),[be,Ae]=ze.useState(null),ye=ze.useRef(null),Ue=ze.useRef(null),Re=ze.useRef(null),[Ie,Be]=ze.useState(!1);fn.useImperativeHandle(t,()=>K);function Qe(J,fe=G){const xe=J.read();J.overview(fe)&&(Re.current||(Re.current=xe),Be(!0))}function Ke(J){return!Re.current||!J?.move(Re.current)?!1:(Re.current=null,Be(!1),!0)}ze.useEffect(()=>{if(!(!Ie||f||u||!G?.data))return Er(window,()=>a.current?.review,Ke)},[a,Ie,f,u,G?.data]);const je=()=>a.current?.review,T=Io.address||!!n,D=()=>{M.current?.abort(),ye.current?.abort(),ye.current=null,se("")};function $(){Ke(je()),D(),Se(null),Ae(null),je()?.site.apply(null)}ze.useEffect(()=>{if(!G?.data)return;const J=a.current?.review?.element;if(!J)return;const fe=()=>{const xe=a.current?.review;xe?.element===J&&Ae(xe.site.summary())};return J.addEventListener("neo-site-layout",fe),fe(),()=>J.removeEventListener("neo-site-layout",fe)},[a,G?.data]),ze.useEffect(()=>{o.current=$}),ze.useEffect(()=>{u&&Ke(a.current?.review)},[a,u]),ze.useEffect(()=>()=>{o.current=null,ye.current?.abort()},[o]);function Z(J){V(),d(J),M.current=Ti(J,m,n,fe=>{!fe[0].exact&&(!fe[0].regional||fe[0].lot)&&p(fe)})}function V(){$(),W(null),U(null),p([]),w(null),z(null),A(vt),ae(null),ce("")}function C(J){V(),U(J),m.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function F(J,fe){D();const xe=new AbortController;ye.current=xe,se(J),ce("");try{const He=await fe(xe.signal);xe.signal.aborted||He()}catch(He){xe.signal.aborted||ce(He instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":He.message||"지금은 불러올 수 없습니다.")}finally{ye.current===xe&&D()}}async function K(J,fe,xe,He,Pe,Ne){r?.();const Ve={...J,bearing:Fn(J.data)??180,season:"now",day:"now",offset:vt,weather:"clear"},st=await Ii(je,Pe,tn=>tn.site.apply(vn(Ve)));if(Pe.aborted||!st)return;const{pin:ut,regional:Ut}=Ve;(Ve.data?.extra?.length||Ve.data?.places?.length&&jo(Ve,...st.dimensions).some(tn=>tn.kind!=="road"&&tn.distance<100))&&Qe(st,Ve),Ne&&e?.(Ne),x(xe),W(null),A(vt),d(xe.province?He:fe||ut.latitude.toFixed(6)+", "+ut.longitude.toFixed(6)),U({...ut,addressPin:Ve.addressPin,regional:Ut,osm:Ve.osm,officialAddress:Ve.officialAddress}),te(!Ut),w(Ve.data),z(Ve.terrain),ae(Ve.forecast),Se(Ve),Ae(st.site.summary()),l(st.light()),ce(Ut?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ve.data?!Ve.detail&&!Ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Y(){if(V(),x(Yn),d(""),!navigator.geolocation)return ce("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");F("위치 확인 중",async()=>{const J=await new Promise((He,Pe)=>navigator.geolocation.getCurrentPosition(He,()=>Pe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),fe=La(J.coords.latitude+", "+J.coords.longitude);if(!fe)throw new Error("국내 위치만 지원합니다.");const xe=Wi(fe,J.coords.accuracy);return()=>{xe.exact?(U(xe),d(fe.latitude+", "+fe.longitude)):p([xe]),ce(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Q(J){const fe=J||h;Ue.current?.querySelector('input[type="search"]')?.blur();const xe=!m.province&&La(fe,{allowCenter:!1});if(xe)return C(xe);V(),F("주소 찾는 중",async He=>{const Pe=await Hi(fe,He,n,m),[Ne]=Pe;if(Pe.length===1&&!Ne.confirmPlace&&!Ne.regional&&!Ne.missingRoads?.length&&(Ne.source!=="Esri_KR"||Ne.singleBuilding)){const Ve=await Lo(Ne,He,R==="now"&&E==="now"&&L==="clear",!0,!0);return()=>{U(Ne),w(Ve.data),te(!0),z(Ve.terrain),ae(Ve.forecast),we({...Ve,offset:vt,bearing:Fn(Ve.data)??180,season:R,day:E,weather:L})}}return()=>{p(Pe),Pe.length?Pe[0].warning&&!(Pe[0].lot&&Pe[0].verifyOnMap)?ce(Pe[0].warning):Pe[0].regional&&!b&&ce("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):ce("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ee(J){ne(null),F("현장 이동 중",async fe=>{const xe=await Lo(J,fe,R==="now"&&E==="now"&&L==="clear",!0,!0);return()=>{U(J),te(!0),A(vt),w(xe.data),z(xe.terrain),ae(xe.forecast),x(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),we({...xe,offset:vt,bearing:I??Fn(xe.data)??180,season:R,day:E,weather:L})}})}function re(){F("주변 지도 읽는 중",async J=>{const[fe,xe]=await Promise.allSettled([ur(P,J),hr(P,{signal:J})]);if(fe.status==="rejected")throw fe.reason;const He=fe.value,Pe=[];return Oi(He)?(xe.status==="rejected"&&Pe.push("먼 지형은 불러오지 못했습니다."),()=>{w(He),z(xe.value||null),te(!0),A(vt),k!==vt&&ae(null),ce(Pe.join(" "))}):()=>ce(He.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const de=P&&Di(P,k);function pe(){$(),ae(null),F("예보 확인 중",async J=>{const fe=await Wa(de,{signal:J,accepted:!0});return()=>{ae(fe),N("now"),B("now")}})}ze.useEffect(()=>{s||D()},[s]);function ge(){if(!P&&(h.trim()||m.province||g.length)){if(!g.length)return Q();const fe=Ue.current?.querySelector(".ns-options");fe?.scrollIntoView({block:"nearest"}),fe?.querySelector("button")?.focus({preventScroll:!0});return}if(P&&!S&&!ve&&!G)return F("선택한 현장 불러오는 중",async fe=>{const xe=await Lo(P,fe,P.regional||R==="now"&&E==="now"&&L==="clear",!1,!0);return()=>{w(xe.data),te(!P.regional),z(xe.terrain),ae(xe.forecast),we({...xe,osm:xe.osm||P.osm,offset:vt,bearing:Fn(xe.data,vt,I)??I??180,season:R,day:E,weather:L})}});if(ve&&ve.expiresAt<=Date.now())return ae(null),ce("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:P?.officialAddress||P?.source==="Esri_KR",addressPin:Ea(P),regional:!!P?.regional,osm:P?.osm||P?.source==="OpenStreetMap",pin:de||{latitude:36.8,longitude:127},bearing:ue,season:R,day:E,weather:L,data:q?j:null,terrain:q?y:null,offset:k,forecast:ve};G?.detail&&J.data&&G.data===J.data&&G.offset===J.offset&&G.pin?.latitude===J.pin.latitude&&G.pin?.longitude===J.pin.longitude&&G.forecast===J.forecast&&G.terrain===J.terrain&&G.season===J.season&&G.day===J.day&&G.weather===J.weather&&(J.detail=G.detail),we(J)}function we(J){const fe=je();if(!fe)return ce("3D 화면을 준비 중입니다.");try{const xe=vn(J);fe.site.apply(xe),J.data&&(!G?.data||Ie&&(J.data!==G.data||J.offset!==G.offset||J.bearing!==G.bearing))&&Qe(fe,J),J.data||Ke(fe),Se(J),Ae(fe.site.summary()),l(fe.light()),J.detail&&ye.current&&(ye.current=null,se("")),c()}catch{$(),ce("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ze.useEffect(()=>{if(!G?.detail||s)return;let J=!1;const fe=Nr(G.detail,()=>a.current?.review?.site,({forecast:xe,terrain:He,data:Pe=G.data,detail:Ne=null})=>{if(J||!a.current?.review)return;const Ve={...G,detail:Ne,forecast:xe,terrain:He,data:Pe};try{a.current.review.site.apply(vn(Ve),!0),Pe!==G.data&&(w(Pe),Ae(a.current.review.site.summary())),ae(xe),z(He),Se(Ve),Ne||ce(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...G,detail:Ne};a.current.review.site.apply(vn(st)),Se(st),ce(Ne?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,fe()}},[a,G,s]),ze.useEffect(()=>{if(!G)return;const J=new AbortController;let fe=!1;async function xe(){if(!(document.hidden||fe||J.signal.aborted)){fe=!0;try{let Pe=G;if(G.forecast)try{const Ne=await Wa(G.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Ne.time!==G.forecast.time||Ne.expiresAt!==G.forecast.expiresAt)&&(Pe={...G,forecast:Ne},Se(Pe),ae(Ve=>Ve===G.forecast?Ne:Ve))}catch{if(J.signal.aborted)return;if(ae(null),G.data){const Ne={...G,forecast:null};a.current?.review?.site.apply(vn(Ne)),Se(Ne),ce("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ke(a.current?.review),Se(null),a.current?.review?.site.apply(null),ce("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Pe.day==="now"||Pe!==G)&&a.current?.review?.site.apply(vn(Pe),!0)}catch{Ke(a.current?.review),Se(null),ce("현장을 다시 적용해 주세요.")}finally{fe=!1}}}const He=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(He),J.abort(),document.removeEventListener("visibilitychange",xe)}},[a,G]);const oe=(J,fe,xe,He)=>_.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(fe).map(([Pe,Ne])=>_.jsx("button",{type:"button","aria-pressed":String(xe)===Pe,onClick:()=>He(Pe),children:Ne},Pe))}),[me,he]=je()?.dimensions||[],De=ze.useMemo(()=>G?.data?.full&&me&&he?Us(G.data,G.bearing,G.offset,me,he):null,[G,me,he]),We=be?.cutRoads||De?.road,Ze=be?.omitted||De?.building,Oe=be?.cutBridges||De?.bridge,qe=Oe?We?"도로·교량":"교량":"도로",le=ze.useMemo(()=>Bs(G?.data,G?.addressPin,G?.offset),[G]),Ge=je()?.bounds(),at=!!(G&&P&&!u&&!G.regional&&!f&&!X);return ze.useEffect(()=>(Da(at?()=>ne([{...G.pin,label:"현재 현장",addressPin:G.addressPin,osm:G.osm,officialAddress:G.officialAddress}]):null),()=>Da(null)),[at,G]),_.jsxs(_.Fragment,{children:[H&&G&&!f&&_.jsx(Ei,{api:a,bearing:G.bearing,points:H,initialIndex:0,onPick:ee,onClose:()=>ne(null)}),G?.data?.places?.length>0&&!u&&Ge&&je().element.parentElement&&Qo.createPortal(_.jsx(Yr,{canvas:je().element,state:G,dimensions:je().dimensions,onWake:()=>je()?.site?.wake?.()}),je().element.parentElement),G&&!f&&Ge&&je().element.parentElement&&Qo.createPortal(_.jsxs("div",{className:"ns-stamp","data-bearing":G.bearing,"data-buildings":G.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ge.width-24)+"px"},children:[G.data&&!u&&_.jsx(qr,{canvas:je().element,action:Ie?"내 건물 확대":"주변 조감도",onPress:()=>Ie?Ke(je()):Qe(je())}),_.jsxs(Gr,{canvas:je().element,shown:G,overlap:!!(We||Oe||Ze),children:[G.data?.missing||G.data?.truncated||!G.data&&G.emptyMap?_.jsx("span",{className:"ns-risk",children:G.emptyMap?"지도 자료 없음":G.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,We||Oe||Ze?_.jsx("span",{className:"ns-risk",children:We||Oe?qe+" 겹침 가능 · "+(Ze?"건물 겹침 가능":Oe?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):le?_.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),je().element.parentElement),s&&_.jsxs("div",{className:"ns-editor",ref:Ue,children:[_.jsxs("div",{className:"nr-row",children:[_.jsx("b",{children:"현장 위치"}),G?.data&&!u&&_.jsx("button",{type:"button",onClick:()=>{Ie?Ke(je()):Qe(je()),c()},children:Ie?"내 건물 확대":"주변 조감도"}),_.jsx("button",{type:"button",onClick:Y,children:"내 위치"})]}),_.jsx(Li,{region:m,onChange:J=>{V(),x(J),d("")}}),_.jsxs("div",{className:"ns-search",children:[_.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:_i(m),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!X&&(J.preventDefault(),Q())},onChange:J=>Z(J.target.value)}),_.jsx(ji,{label:"주소",disabled:!!X,onText:J=>Z(Ni(J))},JSON.stringify([m.province,m.city,m.town,X,h])),!v&&_.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!X,onClick:()=>Q(),children:b?"지도":T?"검색":"위치 설정"})]}),g.length>0&&_.jsx(Vi,{api:a,bearing:I,openMap:b&&g[0]?.regional,points:g,onPick:C,onDirect:ee,editor:!0,onAlternate:J=>{const fe=m.town&&(!/[읍면]$/.test(m.town)||m.village)?J.number:J.address;d(fe),Q(fe)}}),(m.province||g[0]?.regional||P?.regional)&&_.jsx(Rs,{}),g[0]?.source==="OpenStreetMap"&&go(!0,!1),_.jsxs("details",{children:[_.jsx("summary",{children:"주소로 위치 찾기"}),_.jsx("small",{children:Io.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),_.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),_.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),_.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const fe=J.target.files[0];fe&&(V(),i(null),F("주소록 확인 중",async()=>{if(fe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await fe.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),ce("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),P&&_.jsxs(_.Fragment,{children:[_.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),_.jsxs("div",{className:"nr-grid two",children:[!P.regional&&_.jsx("button",{type:"button",disabled:!!X,onClick:re,children:"주변 지도 보기"}),Io.weather&&_.jsx("button",{type:"button",disabled:!!X,onClick:pe,children:"현재 예보 조회"})]})]}),X&&_.jsx("div",{role:"status",children:X}),ke&&_.jsx("div",{role:"status",className:"ns-notice",children:ke}),S&&_.jsxs(_.Fragment,{children:[me&&he?_.jsx(Kr,{addressPin:Ea(P),data:j,offset:k,setOffset:J=>{D(),ae(null),A(J)},bearing:ue,dimensions:[me,he]}):_.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&_.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:q,onChange:J=>te(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),_.jsxs("b",{children:["건물 정면",ie!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),_.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ie!=null&&_.jsx("button",{type:"button","aria-pressed":I==null,onClick:()=>W(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,fe)=>_.jsx("button",{type:"button","aria-pressed":(ie==null?ue:I)===fe*90,onClick:()=>W(fe*90),children:J},J))]}),Me&&_.jsx("small",{className:"ns-street",children:Me}),S&&ie==null&&_.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",_.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:J=>W(+J.target.value)})]}),_.jsx("b",{children:"계절과 시간"}),oe("계절",{now:"현재",...Or},R,J=>{B(J),ae(null)}),oe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},E,N),_.jsx("b",{children:"날씨"}),oe("날씨",mo,ve?"":L,J=>{O(J),ae(null)}),ve&&_.jsxs("div",{className:"ns-forecast",children:[_.jsxs("b",{children:[mo[ve.weather]," · ",ve.temperature," °C · 풍속 ",ve.wind," m/s"]}),_.jsxs("small",{children:[ve.time.replace("T"," ")," 한국 시각부터 ",ve.periodHours,"시간 예보 · 강수량 ",ve.precipitation,"mm"]}),go(!1,!0)]}),_.jsxs("small",{children:["한국 시각 기준 · ",P?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",q&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),be&&G?.data===j&&q&&G.bearing===ue&&G.offset===k&&_.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",be.buildings,"개",be.illustrated?" · 대장 면적 기반 배치 추정 "+be.illustrated+"개":""," · 겹친 윤곽 ",be.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",be.cutRoads,"곳",be.cutBridges?" · 교량 "+be.cutBridges+"곳":""]}),_.jsxs("div",{className:"ns-actions",children:[_.jsx("button",{type:"button",onClick:()=>{V(),x(Yn),i(null),d(""),N("now"),B("now"),O("clear"),l(je()?.light()),c()},children:"기본 복원"}),_.jsx("button",{type:"button",disabled:!!X,onClick:ge,children:"3D에 적용"})]})]})]})}function $r(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,c=-1/0;for(const l of i.points){if(!Number.isFinite(l?.[0])||!Number.isFinite(l?.[1])){a=NaN;break}a=Math.min(a,l[0]),s=Math.max(s,l[0]),f=Math.min(f,l[1]),c=Math.max(c,l[1])}if(!(s-a>=6&&c-f>=6&&s-a<=250&&c-f<=250))continue;const o=Math.hypot(Math.max(a-t,t-s,0),Math.max(f-r,r-c,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+c)/2,(s-a)/2,(c-f)/2]})}return n.sort((i,a)=>i.dist-a.dist).slice(0,8).map(i=>i.box)}const Zr=`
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
`;function Jr(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let c=1;c<f.points.length;c++){const[o,l]=f.points[c-1],u=f.points[c][0]-o,h=f.points[c][1]-l,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<d;g++){const p=(g+.5)/d,m=Math.floor(o+u*p-r[0]+80),x=Math.floor(r[1]-l-h*p+80);if(m<0||m>=160||x<0||x>=160)continue;const b=4*(160*x+m),v=e[b],M=e[b+1],y=e[b+2];e[b+3]!==255||M<55||M>175||Math.max(v,M,y)-Math.min(v,M,y)>36||n.set(b,[M-v,M-y])}}const i=[...n.values()];if(i.length<16)return[0,0];const[a,s]=[0,1].map(f=>i.map(c=>c[f]).sort((c,o)=>c-o)[Math.floor(i.length/2)]);return a<7||s<2||s>15||i.filter(([f,c])=>Math.abs(f-a)<=7&&Math.abs(c-s)<=5).length<i.length*.6?[0,0]:[a/255,s/255]}function Ma(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;return i.drawImage(e.texture.image,a-r[0]+80,r[1]-s+80,f-a,s-c),Jr(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Qr(e,t){const r=[];for(const i of e||[]){const{a,b:s}=i||{};if(i?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],c=s[1]-a[1];Math.hypot(f,c)<2||r.push([a[0],a[1],f,c])}const n=([i,a,s,f])=>Math.hypot(i+s/2-t[0],a+f/2-t[1]);return r.sort((i,a)=>n(i)-n(a)).slice(0,8)}function el(e,t,r,n,i){if(!(n>0))return[];const a=e.filter(g=>g.jimok==="과"&&g.points?.length>=3).map(g=>({a:g,d:Te(g,t,!0)})).filter(g=>g.d<r*r).sort((g,p)=>g.d-p.d),s=[];let f=3200;for(const{a:g}of a){const[p,m]=Vs(g.points),x=Math.hypot(p,m),b=p/x,v=m/x,M=([B,E])=>B*b+E*v,y=([B,E])=>E*b-B*v,z=B=>{const E=g.points.map(B),N=Math.min(...E),L=Math.max(...E);return[(N+L)/2,(L-N)/2]},[S,w]=z(M),[k,A]=z(y),P=Math.max(1.3-w,M(t)-S-r),U=Math.min(w-1.3,M(t)-S+r),j=Math.max(1.3-A,y(t)-k-r),R=Math.min(A-1.3,y(t)-k+r);for(let B=Math.ceil(P/5);B<=U/5&&f>0;B++)for(let E=Math.ceil(j/4);E<=R/4&&f>0;E++,f--){const N=[b*(S+B*5)-v*(k+E*4),v*(S+B*5)+b*(k+E*4)],L=Math.hypot(N[0]-t[0],N[1]-t[1]);if(L>r)continue;const O=ea(g.points,N,!0);!O.inside||O.min<1.69||g.holes?.some(I=>{const W=ea(I,N,!0);return W.inside||W.min<1.69})||s.push({p:N,d:L,plot:g,column:B})}if(!f)break}const c=s.sort((g,p)=>g.d-p.d);if(c.length<=n)return c.map(g=>g.p);const o=[];let l=0;for(;l<c.length&&o.length<Math.floor(n/3)&&l<n*5;){const{p:g}=c[l++];(!i||i(g))&&o.push(g)}if(c.splice(0,l),!c.length)return o;const u=Math.ceil(c.length/(n-o.length)),h=new Map;for(const{plot:g,column:p,p:m}of c){h.has(g)||h.set(g,new Map);const x=h.get(g);x.has(p)||x.set(p,[]),x.get(p).push(m)}const d=[];for(const g of h.values()){const p=Array.from(g.values()).flat(),m=Math.ceil(p.length/4);for(let x=0;x<m;x++){const b=x%u;d.push({rank:b+(x+.5)/m,points:p.slice(4*x,4*x+4)})}}return o.concat(d.sort((g,p)=>g.rank-p.rank).flatMap(g=>g.points)).slice(0,n*5)}const Gs=14,Et=34,vo=135,wn=1.24,qs=e=>e/2+(e<=6?2.1:4.6);function xo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Et)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let s=2;s<=Et-2;s++){const f=s/Et,c=r(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}if(n===null)return!0;const a=new ot(0,1,0);for(let s=0;s<e.studs.length;s++){const f=e.studs[s],c=t.studs[s];let o=new ot(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,h=new ot(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),d=h.clone().sub(o),g=d.length(),p=new $i().setFromUnitVectors(a,d.normalize()),m=h.clone().lerp(o,.5);n.push([m.x,m.y,m.z,.032,g,.032,0,2698545,!1,p]),o=h}}return!0}const In=(e,t)=>e[0]-t[0]||e[1]-t[1],Wt=e=>e[0]+","+e[1],tl=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1];return n*a+i*s>0&&Math.abs(n*s-i*a)<1e-7},nl=Math.tan(Math.PI/8);function oa(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],a=r[0]-t[0],s=r[1]-t[1],f=n*a+i*s;return f>0&&Math.abs(n*s-i*a)<=f*nl}const ol=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function aa(e){return Xs(e)}const al=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function sl(e,t){return!al.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function il(e){if(e.roads.length<2)return e;const t=new Map;if(Xs(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const a=new Set,s=[];for(const f of i){const c=t.get(f);c?a.has(c)||(a.add(c),s.push(c)):s.push(f)}return s}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function Xs(e,t,r){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||In(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Wt(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Wt(c[o]));if(r&&r.length>e.length){const c=new Set(e);for(const o of r)if(!c.has(o))for(const l of o.points)i.get(Wt(l))?.some(u=>u.row.bridge)&&i.delete(Wt(l))}const a=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!ol(o.row,l.row)||t&&!sl(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];oa(u(o),o.row.points[o.i],u(l))&&a.set(Wt(o.row.points[o.i]),c)}const s=new Set,f=[];for(const c of n){if(s.has(c))continue;const o=a.has(Wt(c.points[0]));if(o&&a.has(Wt(c.points.at(-1)))||t&&!o&&!a.has(Wt(c.points.at(-1))))continue;const l=[];let u=c,h=o;const d=[];for(;u&&!s.has(u);){s.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const x of p){const b=d.at(-1),v=d.at(-2);b&&!In(b,x)||(v&&tl(v,b,x)&&Math.hypot(x[0]-v[0],x[1]-v[1])<2e3&&d.pop(),d.push(x))}const m=a.get(Wt(p.at(-1)))?.find(x=>x.row!==u);u=m?.row,h=!!m?.i}In(d[0],d.at(-1))>0&&d.reverse();const g={...c.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,g)}else f.push(g)}if(!t){for(const c of n)s.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>In(c.points[0],o.points[0])||In(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function rl(e){if(!e.some(i=>i[8]))return new ta;const t=new ta(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const a=r.getX(i),s=r.getZ(i),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const c=Math.hypot(a,s);r.setX(i,f*a/c),r.setZ(i,f*s/c),n.getY(i)||n.setXYZ(i,a/c,0,s/c)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function Ys(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,a=Math.min(t.half,r.r*.88)*Math.abs(i),s=e.get(r.line)||[];for(const f of[-1,1]){const c=n+f*r.r/i,o=Math.min(1.5,.38*r.r);c<-o||c>t.length+o||s.push({c:t,side:f,at:c,half:a})}s.length&&e.set(r.line,s)}function ll(e,t,r,n){if(!t?.length)return[];const{a:i,b:a,normalA:s,normalB:f,side:c,width:o}=e,l=[(i[1]-a[1])/n,(a[0]-i[0])/n],u=(v,M=l)=>v.map((y,z)=>y-c*(o/2+.15)*M[z]),h=u(i,s),d=u(a,f),[g,p]=r(h),[m,x]=r(d),b=[];for(const v of t){if(v.side!==c)continue;const{c:M,at:y,half:z}=v,S=(m-g)*M.dz-(x-p)*M.dx;if(Math.abs(S)<.76*Math.hypot(m-g,x-p)||Math.abs(S)<.01)continue;const w=((M.x-g)*M.dz-(M.z-p)*M.dx)/S,k=(g-M.x+(m-g)*w)*M.dx+(p-M.z+(x-p)*w)*M.dz;if(Math.abs(k-y)>1.6)continue;const A=w*n,P=z*n/Math.abs(S);if(A+P+1.2<0||A-P-1.2>n)continue;const U=h.map((B,E)=>B+(d[E]-B)*w),j=(d[0]-h[0])/n,R=(d[1]-h[1])/n;b.push({lo:A-P,hi:A+P,point:U,tx:j,tz:R})}return b}function cl(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:a,tx:s,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(s,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,g=h*f-d*s;if(!g||Math.abs(g)<.5*c*Math.hypot(h,d))continue;const p=((a[0]-l)*f-(a[1]-u)*s)/g;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const m=((a[0]-l)*d-(a[1]-u)*h)/g;if(Math.abs(m)<=(i-n)/2)return!0}return!1})}function fl(e,t){const r=[];for(const{lo:i,hi:a}of e)for(const s of[i-1.2,i,a,a+1.2])s>.001&&s<t-.001&&r.push(s);function n(i){let a=0;for(const{lo:s,hi:f}of e)a=Math.max(a,1-Math.max(s-i,i-f,0)/1.2);return a}return{rows:r,depth:n}}const Ce=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),ul=new Set(["school","university","kindergarten","college"]),hl=new Set(["civic","government","public","hospital","train_station"]),dl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Ks=new Set(["greenhouse","glasshouse"]),$s=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),ka=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function pl(e){return ka.has(e?.building)||e?.useGroup==="house"}const Zs=new Set(["retail","supermarket","commercial","office","hotel"]),sa=new Set(["factory","industrial","manufacture"]),ia=new Set(["warehouse","hangar","shed"]);function Js(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(bt(e))/2,span:t}}function Sa(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,a=0,s=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:g,span:p}=Js(h?.points),m=Number(h?.height)||0,x=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(v=>Te(v,h.points[0],!0)===0);(m>=16||x>=5)&&c++,h?.industrial===!0||sa.has(d)||ia.has(d)||!h?.residential&&(b||!d&&x<=3&&(!m||m<=15)&&(p>=20&&g>=240||(x===1||!x&&m>0&&m<=9.5)&&p>=18&&g>=200))&&h?.industrial!==!1?(n++,i+=g,o+=g):Ks.has(d)||$s.has(d)?(a++,o+=g):ka.has(d)||h?.residential&&x>0&&x<=3?(s++,o+=g):Zs.has(d)?(f++,o+=g):(h?.residential||d==="apartments")&&(o+=g)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(s+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&c<=2?"industrial":(a>=1||u||t.length>=2&&t.length<30&&s>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Qs(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([s,f],[c,o])=>[s+c/n.length,f+o/n.length],[0,0]);if(!r.some(s=>Te(s,i,!0)===0&&n.every(([f,c])=>Te(s,[.8*f+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:s,area:f}=Js(n),c=f/s;if(s>=22&&c>=4&&c<=10&&s>=3.5*c&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[g,p]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(d-l)*(p-l))<.06*f}))return Ce.greenhouse}return Ce.barn}function ml(e,t,{kind:r,levels:n,hall:i,district:a,area:s=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=Ce,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(Ks.has(u))return l.greenhouse;if($s.has(u))return l.barn;if(dl.has(u))return l.religious;if(ul.has(u))return l.school;if(hl.has(u))return l.civic;if(e.industrial===!0)return ia.has(u)?l.warehouse:sa.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(ka.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Zs.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Qs(e,t,o);if(h)return h}if(e.industrial!==!1){if(ia.has(u))return l.warehouse;if(sa.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return e.size?l.other:(c||a==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||s>=420)&&n===1?l.warehouse:l.factory:a==="rural"?n===1&&f>=17&&s>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:a==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?l.shop:l.other}const ei=new Set(["primary","secondary","tertiary"]),ti=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),gl=new Set(["asphalt","paved"]),vl=new Set(["driveway","parking_aisle","alley"]),xl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),bo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function bl(e){return e.frontage===!1?!1:(ei.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ti.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function ra(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function _o(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?ra(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&ra(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function yl(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(bo))continue;let a=0,s=0;for(const[o,l]of i)a+=o,s+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=xl.has(n.building)||f>=3||Number(n.height)>=9;t.push([a/i.length,s/i.length,c])}return t}function wl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))bo(r?.point)&&t.push(r.point);return t}function Ml({a:e,dx:t,dy:r,length:n},i,a){let s=0,f=0;for(const[c,o,l]of i){const u=c-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++s>=3)return!0;l&&f++}}return!!(s>=2&&(f>=1||a.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*l)<=48})))}function kl({line:e,a:t,dx:r,dy:n,length:i},a,s){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||vl.has(e.service)||e.surface&&!gl.has(e.surface)||a.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of a){const d=l-t[0],g=u-t[1],p=d*r+g*n,m=Math.abs(r*g-n*d);p>=-25&&p<=i+25&&m<=55&&(f++,h&&o++,p>=-18&&p<=i+18&&m<=36&&c++)}return!!(a.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||s.some(([l,u])=>{const h=l-t[0],d=u-t[1],g=h*r+d*n;return g>=-25&&g<=i+25&&Math.abs(r*d-n*h)<=45})))}function Sl(e,t){const{line:r,a:n,dx:i,dy:a,length:s}=e;let f=0,c;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*i+u*a,d=h+o.length*(o.dx*i+o.dy*a),g=Math.max(0,Math.min(h,d)),p=Math.min(s,Math.max(h,d));if(p<=g)continue;const m=p-g<Math.min(4,.6*s,.6*o.length);if(m&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const x=((g+p)*.5-h)/(d-h),b=i*u-a*l+x*o.length*(i*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const M=b>0?1:2;if(m){const y=c;if(c={q:o,side:M,span:p-g},!y||y.side!==M||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||y.span+p-g<s-1e-8)continue}f|=M}return f}function zl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Cl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=yl(t),n=wl(e.shops),i=Sa(e)==="urban",a=[],s=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!bl(u)||!Array.isArray(u.points))continue;const h=_o(u,1),d=_o(u,-1),g=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const p=u.points[g-1],m=u.points[g];if(!bo(p)||!bo(m))continue;const x=m[0]-p[0],b=m[1]-p[1],v=Math.hypot(x,b);v>=.05&&a.push({line:u,explicit:h,oneway:d,index:g,a:p,b:m,dx:x/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of a){const{line:h,a:d,b:g,dx:p,dy:m,explicit:x}=u,b=h.lanes>=4&&h.width>=10&&(ti.has(h.surface)||!h.surface&&i),v=ei.has(h.roadClass)&&h.width>=5&&(b||Ml(u,r,n)),M=i&&kl(u,r,n);if(!x&&!v&&!M)continue;const y=Sl(u,a),z=h.width>=10||h.lanes>=4?2.4:!x&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(y&(S>0?1:2)||_o(h,S)===!1)continue;const w=ra(h,S)??z,k=S*(h.width*.5+w*.5+.15),A=([j,R])=>[j-m*k,R+p*k],P={a:A(d),b:A(g),width:w,owner:h,side:S},U=l.get(S);if(U?.line===h&&zl(U,{...u,edge:P},k),l.set(S,{...u,edge:P}),s.push(P),s.length===384)return s}}return s}const Xa=e=>Number.isFinite(e)&&Math.abs(e)<=jt+.01,Al=e=>Array.isArray(e)&&e.length===2&&Xa(e[0])&&Xa(e[1]),za=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Al),No=e=>za(e,3)&&Math.abs(bt(e))>2,Vo=(e,t)=>Array.isArray(e)?e.slice(0,t):[],yo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),la=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function jl({latitude:e,longitude:t}={}){const r=[[0,-jt],[0,jt],[1,-jt],[1,jt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,s=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,i)=>r.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(i[a]-s)<.05)}function co(e,t,r,n){const i=yo(t,r);if(i<2)return!1;const a=(r[0]-t[0])/i,s=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*a+(u[1]-t[1])*s,c=u=>(u[0]-t[0])*s-(u[1]-t[1])*a,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*yo(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function Pl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(!["wall","fence"].includes(s.kind))continue;const f=la(s.a,s.b,.5);for(const c of r){const o=c.points;if(a-=o.length,a<0)return;if(c.holes?.length||!o.some((h,d)=>{const g=o[(d+1)%o.length];return!n(h,g)&&co(s,h,g,8)}))continue;const l=Te(c,f,!0);if(l<.25||l>64)continue;i.every(h=>!za(h?.points,2)||(a-=h.points.length,a<0)?!1:Te(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function Ul(e){const t=[],r=jl(e?.origin||{}),n=new Set;let i=1600;function a(o,l,u,h=!1,d,g=!1,p=!1){const m=yo(o,l);if(m<.5||m>i||t.length>=160||r(o,l))return;const x=[o,l].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(x)||(n.add(x),i-=m,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of Vo(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!za(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(r(u,h)||t.some(d=>co(d,u,h,1.6)||co({a:u,b:h},d.a,d.b,1.6)))continue}if(a(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=Vo(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!No(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(bt(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return Pl(e,t,s,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of Vo(e.estates,20)){if(!No(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(No))continue;const h=u.reduce((g,p)=>g+p.length,l.length),d=g=>(c-=h,c>=0&&Te(o,g,!0)===0);if(!s.some(g=>g.points.every(d))){if(c<0)break;continue}for(let g=0;g<l.length;g++){const p=l[g],m=l[(g+1)%l.length],x=yo(p,m);if(r(p,m))continue;for(const w of f)!w.residential&&co(w,p,m,1.5)&&(w.residential=!0);if(x<6||t.length>=160||i<.5)continue;const b=(m[0]-p[0])/x,v=(m[1]-p[1])/x,M=w=>(w[0]-p[0])*b+(w[1]-p[1])*v,y=w=>Math.abs((w[0]-p[0])*v-(w[1]-p[1])*b)<1.5;if(t.some(w=>y(w.a)&&y(w.b)&&Math.min(M(w.a),M(w.b))<x&&Math.max(M(w.a),M(w.b))>0))continue;const z=Math.ceil(x/32),S=Math.min(3,x*.2)/x;for(let w=0;w<z&&(a(la(p,m,w/z+S),la(p,m,(w+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));w++);}}return t}const Bl=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ya=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Ka=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function Rl(e,t,r,n,i,a){const s=a*a;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(r-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=s)return!0}return!1}function Fl(e,t,r,n,i){for(const a of e){if(a.owner!==t||a.side!==r)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],c=s*s+f*f;if(c<.01)continue;const o=((n-a.a[0])*s+(i-a.a[1])*f)/c;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function Il(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const a=[];let s=1400;for(const f of e.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!Bl.has(f.roadClass)||Ya.has(f.highway)||Ya.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&a.length<96&&s>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Ka(u)||!Ka(h))continue;const d=h[0]-u[0],g=h[1]-u[1],p=Math.hypot(d,g);if(p<3.5)continue;const m=d/p,x=g/p,b=Math.max(1,Math.ceil(p/6));for(const v of[1,-1]){const M=-x*v,y=m*v,z=[];for(let S=0;S<b;S++){const w=S/b,k=(S+1)/b,A=(w+k)*.5,P=u[0]+d*A,U=u[1]+g*A;if(Math.max(Math.abs(P),Math.abs(U))>jt-4)continue;const j=Fl(r,f,v,P,U),R=i(P+M*o,U+y*o),B=i(P+M*(o+j+4.5),U+y*(o+j+4.5)),E=i(P+M*(o+j+9),U+y*(o+j+9));if(![R,B,E].every(Number.isFinite))continue;const N=E-R,L=B-R;let O=null,I=0,W=0;if(N>=2&&L>=.65?(O="retaining",I=o+(j>0?j+.42:.52),W=Math.min(4.2,Math.max(2,Math.round(N*10)/10))):N<=-2&&L<=-.65&&j===0&&(O="guardrail",I=o+.36,W=.83),!O)continue;const q=P+M*I,te=U+y*I;if(Rl(n,q,te,m,x,2.4))continue;const ie=z[z.length-1];ie&&ie.kind===O&&Math.abs(ie.offsetDist-I)<.35&&Math.abs(ie.t1-w)<1e-6?(ie.t1=k,ie.height=Math.max(ie.height,W)):z.push({t0:w,t1:k,kind:O,offsetDist:I,height:W})}for(const S of z){if(a.length>=96||s<4)break;const w=(S.t1-S.t0)*p;if(w<4)continue;const k=Math.min(w,s),A=S.t0+k/p,P=[u[0]+d*S.t0+M*S.offsetDist,u[1]+g*S.t0+y*S.offsetDist],U=[u[0]+d*A+M*S.offsetDist,u[1]+g*A+y*S.offsetDist];s-=k,a.push({a:P,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return a}function ni(e,t,r,n,i=[0,0],a,s=null,f=null){const c=Cl(e),o=Ul(e),l=[],u=s?Il(e,s,c,o):[];if(!c.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return l;const h=(k,A)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(A/2+.15):0,d=c.reduce((k,A)=>Math.max(k,A.width*.5+.75,h(A.normalA,A.width),h(A.normalB,A.width)),2),g=new Map,p=k=>Math.floor(k/14),m=e.full||e;let x=42e3,b=12e5;function v(k,A,P=!1,U=!1,j=!1,R=!1){const B=k.points;if(!B?.length)return;let E=1/0,N=1/0,L=-1/0,O=-1/0;for(const[q,te]of B)E=Math.min(E,q),L=Math.max(L,q),N=Math.min(N,te),O=Math.max(O,te);const I=A+d,W={row:k,r:A,closed:P,gate:U,building:j,road:R,cost:B.length+(k.holes||[]).reduce((q,te)=>q+te.length,0)};for(let q=p(E-I);q<=p(L+I);q++)for(let te=p(N-I);te<=p(O+I);te++){if(--x<0)return;const ie=q*100+te;g.has(ie)||g.set(ie,[]),g.get(ie).push(W)}}for(const k of m.roads||[])k.bridge||v(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of m.buildings||[])v(k,.32,!0,!1,!0);for(const k of e.extra||[])v(k,.32,!0,!1,!0);for(const k of m.land||[])["water","beach"].includes(k.kind)&&v(k,.3,!0);for(const k of e.gates||[])v({points:[k]},2.5,!1,!0);const M=new Set;for(const k of e.roads||[])!k.bridge&&Te(k,i,!1)<(k.width/2)**2&&M.add(k);const y=(k,A,P,U,j,R=!1,B="walk",E=A)=>{const[N,L]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+A>jt||xa(e,k)||!M.has(P)&&Math.abs(N)<r/2+A+1&&Math.abs(L)<n/2+A+1)return!1;const O=B==="guardrail"||B==="retaining";for(const{row:I,r:W,closed:q,gate:te,building:ie,road:ue,cost:Me}of g.get(p(k[0])*100+p(k[1]))||[]){if(I===P||te&&B==="walk"||R&&ie)continue;if((b-=Me)<0)return!1;const ve=te?(I.points[0][0]-k[0])**2+(I.points[0][1]-k[1])**2:Te(I,k,q),ae=O&&ue?Math.max(.5,W-.33+E+.08):W+A;if(ve<ae*ae&&!(j.length&&cl(I,U,j)))return!1}return!0},z=(k,A,P,U,j,R,B,E)=>{if(y(k,A,R,B,E))return P;if(!y(k,A,R,B,E,!0))return 0;const N=k[0]-U*(P*.5+.15),L=k[1]-j*(P*.5+.15),O=(g.get(p(k[0])*100+p(k[1]))||[]).filter(W=>W.building);for(const W of O)if((b-=W.cost)<0||Te(W.row,[N,L],!0)<.22*.22)return 0;const I=[P,1.5,1.15,.85].filter((W,q,te)=>W<=P&&(q===0||te[q-1]-W>.05));e:for(const W of I){const q=(W+.15)*.5,te=N+U*q,ie=L+j*q;for(const ue of O){if((b-=ue.cost)<0)return 0;if(Te(ue.row,[te,ie],!0)<(q+.12)**2)continue e}return W}return 0};let S=9e3;function w(k){const{a:A,b:P,owner:U,kind:j="walk",residential:R,side:B,normalA:E,normalB:N}=k,L=k.width??(j==="hedge"?.76:R?.5:.24),O=P[0]-A[0],I=P[1]-A[1],W=Math.hypot(O,I);if(!(W>.05))return;const q=Math.ceil(W/1.25),te=ne=>[A[0]+O*ne/q,A[1]+I*ne/q],ie=j==="walk"?-I/W*(B||1):0,ue=j==="walk"?O/W*(B||1):0,Me=j==="walk"&&U?ll(k,a?.get(U),t,W):[],ve=Math.hypot(L/2,W/(2*q)),ae=h(E,L),ke=h(N,L),ce=ae&&!y(A,ae,U,0,Me,!1,j,L/2),X=ke&&!y(P,ke,U,W,Me,!1,j,L/2);let se=-1,H=L;for(let ne=0;ne<=q;ne++){if(--S<0||b<0||x<0||l.length>=420)return;const Se=ne<q&&!(ne===0&&ce)&&!(ne===q-1&&X)?j==="walk"?z(te(ne+.5),ve,L,ie,ue,U,(ne+.5)*W/q,Me):y(te(ne+.5),ve,U,(ne+.5)*W/q,Me,!1,j,L/2)?L:0:0;if(Se>0)se<0?(se=ne,H=Se):Se<H&&(H=Se);else if(se>=0){if((ne-se)*W/q>=Math.min(W,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const be={a:te(se),b:te(ne),kind:j,width:L,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:R,side:B,dropA:se>0,dropB:ne<q,...j==="walk"&&H<L-1e-6?{backLimit:H-L*.5}:{},normalA:se===0?E:null,normalB:ne===q?N:null},Ae=se*W/q;if(Me.length&&(be.bands=Me.filter(ye=>ye.hi+1.2>Ae&&ye.lo-1.2<ne*W/q).map(ye=>({lo:ye.lo-Ae,hi:ye.hi-Ae}))),j==="walk"&&(be.normalA||be.normalB)){const ye=Be=>Be?(O*Be[0]+I*Be[1])/W:0,Ue=B*(ye(be.normalB)-ye(be.normalA)),Re=(ne-se)*W/q,Ie=be.backLimit??L/2;Re+Math.min((-L/2-.15)*Ue,Ie*Ue)>.001?l.push(be):Ue<0&&be.dropA!==be.dropB&&!be.bands?.length&&(be.backLimit=Math.min(Ie,(Re-.02)/-Ue),l.push(be))}else l.push(be)}se=-1,H=L}}}for(const k of c)w(k);for(const{a:k,b:A,width:P}of l)v({points:[k,A]},P/2);for(const k of o)w(k);for(const k of u)w(k);if(f&&e.walkFronts?.length){const k=l.length;for(const A of l)A.kind!=="walk"&&v({points:[A.a,A.b]},A.width/2+.25);for(const A of e.walkFronts)w(A);for(const A of l.splice(k))Math.hypot(A.a[0]-A.b[0],A.a[1]-A.b[1])>=2&&f.push(A)}return l}const To=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function $a(e,t){const r=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let c=1;c<a.points.length;c++){const[o,l]=a.points[c-1],[u,h]=a.points[c],d=Math.hypot(u-o,h-l);d<.01||(r.push({line:a,x:o,z:l,u,v:h,start:f,length:d,r:s,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(l,h)-s,high:Math.max(l,h)+s}),f+=d)}}function i(a,s,f,c,o){const l=a.r>=To(a.line);if(!l&&!(t&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/c,d=Math.min(18,h);let g=u-d,p=u+d;if(t&&a.r>=1.5){const x=t.get(a.line)||[];x.push([g,p]),t.set(a.line,x)}if(!l)return;const m=n.get(a.line)||[];if(h>18){let x=Math.max(-s,-h),b=Math.min(a.length-s,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const M=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,y=a.r*c+.55,z=(-y-M)/v,S=(f.length+y-M)/v,w=(-.55-M)*v,k=(f.length+.55-M)*v,A=(f.r+.55)*c;x=Math.max(x,Math.min(z,S),Math.min(w,k)-A),b=Math.min(b,Math.max(z,S),Math.max(w,k)+A)}b>x&&(g=Math.min(g,a.start+s+x),p=Math.max(p,a.start+s+b))}m.push([g,p]),n.set(a.line,m)}r.sort((a,s)=>a.left-s.left);for(let a=0;a<r.length;a++){const s=r[a];for(let f=a+1;f<r.length&&r[f].left<=s.right;f++){const c=r[f];if(s.line===c.line||s.high<c.low||s.low>c.high||s.r<To(s.line)&&c.r<To(c.line)&&!t||s.line.bridge===!0!=(c.line.bridge===!0))continue;const o=s.dx*c.dz-s.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-s.x,h=c.z-s.z,d=(u*c.dz-h*c.dx)/o,g=(u*s.dz-h*s.dx)/o,p=c.r+(s.line.roadClass&&c.line.roadClass?1.2:0),m=s.r+(s.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>s.length+p||g<-m||g>c.length+m)continue;const x=Math.abs(s.dx*c.dx+s.dz*c.dz);i(s,d,c,l,x),i(c,g,s,l,x)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const ca=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Dl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function El(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const a of e){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||ca.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[c,o]=a.points[f-1],[l,u]=a.points[f],h=Math.hypot(l-c,u-o);h<.05||r.push({line:a,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:s})}}if(!r.length)return e;let n=!1;const i=e.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||ca.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let c=null;for(const l of[0,s.length-1]){const u=s[l],h=s[l===0?1:l-1],d=u[0]-h[0],g=u[1]-h[1],p=Math.hypot(d,g);if(p<.05)continue;const m=d/p,x=g/p;let b=!1,v=null,M=1/0;for(const y of r){if(y.line===a)continue;const z=Math.max(0,Math.min(y.len,(u[0]-y.x)*y.dx+(u[1]-y.y)*y.dy)),S=y.x+y.dx*z,w=y.y+y.dy*z,k=Math.hypot(S-u[0],w-u[1]);if(k<=.05){b=!0;break}if(k>y.r+1.8)continue;const A=m*y.dy-x*y.dx;if(Math.abs(A)<.24)continue;const U=y.x-u[0],j=y.y-u[1],R=(U*y.dy-j*y.dx)/A,B=(U*x-j*m)/A,E=y.r+Math.max(2.4,f*.8);if(R<=0||R>E||B<-.8||B>y.len+.8)continue;const N=Math.max(0,Math.min(y.len,B)),L=R+Math.abs(B-N);L<M&&(M=L,v=[y.x+y.dx*N,y.y+y.dy*N])}!b&&v&&(c??=s.map(y=>[y[0],y[1]]),c[l]=v)}if(!c)return a;n=!0;const o={...a,points:c};return t?.set(a,o),o});return n?i:e}function Ll(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||ca.has(f.roadClass)||Dl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,g]=o[l],p=Math.hypot(d-u,g-h);p>=1.2&&r.push({line:f,x:u,z:h,u:d,v:g,len:p,r:c,dx:(d-u)/p,dz:(g-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let a=null;for(let f=0;f<r.length;f++){const c=r[f];for(let o=f+1;o<r.length;o++){const l=r[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-c.x,g=l.z-c.z,p=(d*l.dz-g*l.dx)/u,m=(d*c.dz-g*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||m<-c.r*.6||m>l.len+c.r*.6)continue;const x=c.x+c.dx*Math.max(0,Math.min(c.len,p)),b=c.z+c.dz*Math.max(0,Math.min(c.len,p)),v=x*x+b*b;if(a&&v>a.distance)continue;const M=Math.round(x*2)+":"+Math.round(b*2);let y=n.get(M);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),m>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:m}),l.len-m>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-m}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,w)=>S.ang-w.ang);for(let S=0;S<z.length;S++){const w=z[S],k=z[(S+1)%z.length];if(w.line===k.line)continue;let A=k.ang-w.ang;if(A<=0&&(A+=Math.PI*2),A<.48||A>2.62)continue;const P=Math.round(w.ang*20)+":"+Math.round(k.ang*20);if(y?.corners.has(P))continue;const U=Math.sin(A),j=Math.cos(A),R=(k.r+w.r*j)/U,B=(w.r+k.r*j)/U,E=Math.min(4.6,Math.max(1.8,Math.min(w.r,k.r)*.9)),N=E/Math.tan(A/2);if(R+N>w.avail+1.2||B+N>k.avail+1.2)continue;if(!y&&(y={centre:M,distance:v,corners:new Map},n.set(M,y),n.size>i&&(n.delete(a.centre),a=null),n.size===i))for(const G of n.values())(!a||G.distance>a.distance)&&(a=G);const L=[-w.dz,w.dx],O=x+w.dx*R+L[0]*w.r,I=b+w.dz*R+L[1]*w.r,W=O+w.dx*N,q=I+w.dz*N,te=O+k.dx*N,ie=I+k.dz*N,ue=W+L[0]*E,Me=q+L[1]*E,ve=Math.atan2(q-Me,W-ue);let ae=Math.atan2(ie-Me,te-ue)-ve;for(;ae>Math.PI;)ae-=Math.PI*2;for(;ae<-Math.PI;)ae+=Math.PI*2;const ke=4,ce=[];for(let G=0;G<=ke;G++){const Se=ve+ae*G/ke;ce.push([ue+Math.cos(Se)*E,Me+Math.sin(Se)*E])}const X=O+(x-O)*.12,se=I+(b-I)*.12,H=w.r<=k.r?w.line:k.line,ne=[];for(let G=0;G<ke;G++)ne.push([[X,.1192,se],[ce[G][0],.1192,ce[G][1]],[ce[G+1][0],.1192,ce[G+1][1]]]);y.corners.set(P,{line:H,tris:ne})}}}}const s=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(s.length+f.corners.size<=i&&s.push(...f.corners.values()),s.length===i)break;return s}function oi(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,s]of e){if(a>=t+r)break;const f=Math.max(0,(a-t)/r),c=Math.min(1,(s-t)/r);c<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,f),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function ai(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],s=e[n-1],f=e[n+1],c=i-s[0],o=a-s[1],l=f[0]-i,u=f[1]-a,h=Math.hypot(c,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const g=1+(c*l+o*u)/(h*d);g<.5||t*Math.abs(c*u-o*l)/(h*d*g)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/g,-(c/h+l/d)/g])}return r}const _l=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function si(e,t,r){const n=e.points;if(e.bridge||!_l.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const s=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],d=u-n[c-1][1],g=n[c+1][0]-l,p=n[c+1][1]-u,m=Math.hypot(h,d),x=Math.hypot(g,p);f+=m;const b=Math.atan2(h*p-d*g,h*g+d*p),v=Math.abs(b);if(v<.045||v>1.96||Math.min(m,x)<.85){s.push(o);continue}const M=Math.tan(v/2),y=Math.min(Math.max(13,i*3.1),.43*Math.min(m,x)/M,Math.min(3.4,i*.29)/(1-Math.cos(v/2))),z=y*M,S=Math.max(3,Math.ceil(v/.063));if(y<a+3.2||S>r.left||t?.some(([j,R])=>j<f+z&&R>f-z)){s.push(o);continue}const w=h/m,k=d/m,A=Math.sign(b),P=l-w*z,U=u-k*z;s.push([P,U]);for(let j=1;j<S;j++){const R=v*j/S,B=y*Math.sin(R),E=A*y*(1-Math.cos(R));s.push([P+w*B-k*E,U+k*B+w*E])}s.push([l+z*g/x,u+z*p/x]),r.left-=S}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function fa(e){const t=il(e),r=new Map,n=El(t.roads,r),i=n===t.roads?t:{...t,roads:n},a=new Map,s=$a(i.roads,a),f={left:640},c=i.roads.map((l,u)=>{const h=si(l,a.get(l),f);return h!==l&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:s};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>r.get(l)||l)}),{visual:o,junctions:$a(c)}}const Jt=1024,gt=Jt/2;let Nl,Vl;function Za(e=!1){const t=new Uint8Array(Jt*Jt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,h,d,g,p){const m=Math.cos(g),x=Math.sin(g),b=Math.ceil(Math.abs(m*h)+Math.abs(x*d)),v=Math.ceil(Math.abs(x*h)+Math.abs(m*d)),M=1/(h*h),y=1/(d*d);for(let z=Math.max(4,Math.floor(u)-v);z<=Math.min(gt-5,u+v);z++){const S=z-u;for(let w=Math.max(4,Math.floor(l)-b);w<=Math.min(gt-5,l+b);w++){const k=w-l,A=m*k+x*S,P=m*S-x*k;if(A*A*M+P*P*y>1||e&&p&&!a&&Math.abs(P)>d*(1-A*A*M))continue;const U=(s+z*Jt+w)*4;p&&z>(a?54:88)?(t[U]=Math.min(225,e?p*(P>0?1.18:.71):Math.max(t[U],p*(P>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,h,d,g,p){const m=Math.cos(h)*d,x=Math.sin(h)*d;if(f(l+m*.5,u+x*.5,d*.56,g,h,0),l+=m,u+=x,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const M=h+b+v*(.48+n()*.6),y=v===0?.75+n()*.12:.55+n()*.24;c(l-v*v*m*.19,u-v*v*x*.19,M,d*y,g*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let v=0;v<(p?9:19);v++){const M=n()*6.283,y=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(l+Math.cos(M)*y,u+Math.sin(M)*y,z,z*(.34+.28*n()),M+n()*.8,b*(.58+n()*.58))}}},o=function(l,u,h,d,g,p){const m=Math.cos(h)*d,x=Math.sin(h)*d;f(l+m*.5,u+x*.5,d*.55,g,h,0);const b=l+m,v=u+x;if(p>0){const M=p>=3?3:2;for(let y=0;y<M;y++){const z=(y+.35)/M,S=l+m*z,w=u+x*z;for(const k of[-1,1]){const A=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,w,A,d*(.54-.12*z)*(1+.18*n()),g*.66,p-1)}}o(b,v,h+(n()-.5)*.16,d*(.64+.1*n()),g*.72,p-1)}if(p<=2){const M=68+n()*58+.032*v,y=p?14:26;for(let z=0;z<y;z++){const S=h+(n()-.5)*2.35,w=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(b+Math.cos(S)*w,v+Math.sin(S)*w,k,k*(.14+.09*n()),S,M*(.54+n()*.54))}}};const a=i>=2,s=gt*((i&1)+(i>>1)*Jt);if(e){let l=function(h,d,g,p,m){const x=Math.cos(g)*p,b=Math.sin(g)*p;if(f(h+x*.5,d+b*.5,p*.53,.9+m*1.1,g,0),m)for(let v=-1;v<=1;v++){const M=v===0?1:.54+.36*n(),y=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);l(h+x*M,d+b*M,g+y,p*(v===0?.78:.63+.15*n()),m-1)}else{const v=85+n()*100,M=a?28:11;for(let y=0;y<M;y++){const z=y/M,S=g+(y%2?1:-1)*((a?.88-.55*z:.45)+.86*n()),w=a?9+14*n():10+11*n(),k=h+x*z+Math.cos(S)*w*.84,A=d+b*z+Math.sin(S)*w*.84;f(k,A,w,w*(a?.095:.38+.19*n()),S,v*(.65+.58*n()))}}};const u=a?i===2?.16:-.12:0;l(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])l(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(gt*gt);for(const u of[51,22,9,4]){const h=Math.ceil(gt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let p=0;p<gt;p++){const m=p/u,x=m%1;for(let b=0;b<gt;b++){const v=b/u,M=v%1,y=Math.floor(v)+Math.floor(m)*h;l[p*gt+b]+=g*((1-x)*((1-M)*d[y]+M*d[y+1])+x*((1-M)*d[y+h]+M*d[y+h+1]))}}}for(let u=0;u<gt;u++)for(let h=0;h<gt;h++){const d=(s+u*Jt+h)*4;if(!t[d+2])continue;const g=l[u*gt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+g*1.75)),g<-51&&(t[d+2]=0)}}}return t}function ii(e=!1){const t=e?Vl??=Za(!0):Nl??=Za(),r=new Cn(t,Jt,Jt);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Yt,r.needsUpdate=!0,r}const Tl=new Ee(7231815),Wl=new Ee(7886916),Hl=[4877107,5798203,4152878,5337399].map(e=>new Ee(e)),Ol=[3694395,4549955,3167542].map(e=>new Ee(e)),Wo=2*Math.PI,ua=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Gl(e,t,r,n,i,a,s,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let g=1021+((i+187009)%174659+174659)%174659;const p=()=>(g=g*16807%2147483647)/2147483647;p(),p(),p();const m=c===!0||p()<(s?.46:.24)&&c!==!1,x=m?Ol:Hl,b=x[Math.floor(p()*x.length)],v=m?Wl:Tl,M=n*(m?3.35+.75*p():2.78+.82*p()),y=a+Wo*p();e.shadows.push({x:t,z:r,r:n,h:M,evergreen:m});function z(A,P,U,j,R,B,E,N,L,O,I){return o.push(t+A,f+P,r+U),u.push(j,R,B),l.push(E.r*N,E.g*N,E.b*N),h.push(L,O,I),o.length/3-1}function S(A){d.push(A,A+1,A+2,A+2,A+3,A)}const w=o.length/3,k=m?M*.82:M*.68;for(let A=0;A<6;A++){const P=y+A*Wo/6,U=Math.cos(P),j=Math.sin(P);z(.072*n*U,0,.072*n*j,U,0,j,v,.52,A,0,-1),z((m?.018:.022)*n*U,k,(m?.018:.022)*n*j,U,0,j,v,.82,A,k,-1);const R=w+A*2,B=w+(A+1)%6*2;d.push(R,R+1,B,R+1,B+1,B)}for(let A=0;A<10;A++){const P=y+2.39996*A,U=Math.cos(P),j=Math.sin(P),R=A/9,B=m?M*(.18+.54*R):M*(.245+.21*R),E=m?.76*(1-.74*R)+.05:.72*(1-R)+.13*p(),N=n*Math.sqrt(Math.max(.04,1-E*E))*(m?.62*(1-.42*R):.92),L=m?Math.min(M*1.02,B+M*(.28-.08*R)+.06*M*(p()-.5)):M*(.7+.31*R+.19*(p()-.5)),O=n*E;if(A<5){const q=o.length/3;for(let te=0;te<3;te++){const ie=P+Wo*te/3,ue=Math.cos(ie),Me=Math.sin(ie);z(n*.042*ue,B,n*.042*Me,ue,0,Me,v,.66,te,B,-1)}z(U*O*.72,B+(L-B)*.72,j*O*.72,U,0,j,v,.72,1,L,-1),d.push(q,q+1,q+3,q+1,q+2,q+3,q+2,q,q+3)}const I=(m?2:0)+Math.floor(p()*2),W=(s?.78:.86)*(.72+.28*p());S(o.length/3);for(const[q,te]of[[-1,0],[1,0],[1,1],[-1,1]]){const ie=m&&te>0?.52:1,ue=U*O*te-j*N*q*ie,Me=j*O*te+U*N*q*ie,ve=(I%2+.5+.496*q)*.5,ae=(Math.floor(I/2)+.004+.992*te)*.5,ke=Math.min(.92,W*(.34+.48*te+.12*R));z(ue,B+(L-B)*te,Me,U*.82-j*q,-.12+.78*te,j*.82+U*q,b,ke,ve,ae,m?1:0)}}}const Ho=new Map;function ql(e,t){let r=Ho.get(t);r||(r={texture:ii(t),users:0},Ho.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(Ho.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function ha(e,t,r,n,i=null){if(!r.pos.length)return;const a=new yt;for(const[o,l]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new et(l,3));a.setIndex(r.index);const s=new un({side:en,vertexColors:!0}),f=ql(s,!!i);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new mt(a,s);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(c)}function Xl(e,t=!1){const r=ua();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,a=new Ee(e?7362117:6773584),s=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(m=>new Ee(m)),f=Math.PI*2,c=e?3.08:2.68;function o([m,x,b],v,M,y,z,S,w,k,A){const P=1/Math.max(1,Math.hypot(m,b));return r.pos.push(m*P,Math.min(c,x),b*P),r.norm.push(v,M,y),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(w,k,A),r.pos.length/3-1}function l([m,x,b],v,M,y){return[m+Math.cos(v)*M,x+y,b+Math.sin(v)*M]}function u(m,x,b,v,M=4){const y=Math.atan2(x[2]-m[2],x[0]-m[0]),z=Math.atan2(Math.hypot(x[2]-m[2],x[0]-m[0]),x[1]-m[1]),S=r.pos.length/3;for(let w=0;w<M;w++){const k=f*w/M,A=Math.cos(k),P=Math.sin(k),U=A*Math.cos(z)*Math.cos(y)-P*Math.sin(y),j=A*Math.cos(z)*Math.sin(y)+P*Math.cos(y),R=-A*Math.sin(z);for(const N of[m,x]){const L=N===m?b:v;o([N[0]+L*U,N[1]+L*R,N[2]+L*j],U,R,j,a,.68+N[1]*.12,w,N[1],-1)}const B=S+2*w,E=S+2*((w+1)%M);r.index.push(B,B+1,E,B+1,E+1,E)}}function h(m,x,b,v,M){const y=(e?2:0)+(i()<.5?0:1),z=s[Math.floor(i()*3)],S=c-m[1],w=l(m,x,b,Math.min(v,S*(.72+.27*i()))),k=(i()-.5)*Math.min(M*.48,Math.max(0,c-w[1])),A=r.pos.length/3;for(const[P,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=l(U?w:m,x+Math.PI/2,M*P,k*P),R=Math.cos(x)-Math.sin(x)*P*.74,B=Math.sin(x)+Math.cos(x)*P*.74,E=(.57+.69*j[1]/c)*(.67+.52*U);o(j,R,.23+.73*U,B,z,E,(y%2+.5+.494*P)*.5,(Math.floor(y/2)+.006+.988*U)*.5,e?1:0)}r.index.push(A,A+1,A+2,A,A+2,A+3)}const d=m=>[.038*Math.sin(m*6),m*c,.047*Math.sin(m*4)],g=e?t?18:29:t?12:16;let p=d(0);for(let m=0;m<g;m++){const x=m/(g-1),b=e?.22+.67*x:.235+.37*x,v=d(b),M=m*2.39996+.45*i(),y=U=>.065*Math.pow(1-U,.84)+.005;if(m===0){const U=d(.046),j=d(.12);u(p,U,.119,.078,9),u(U,j,.078,y(.12),9),u(j,v,y(.12),y(b),9)}else u(p,v,y(p[1]/c),y(b),5);p=v;const z=e?.13+.68*(1-x):.76*(1-.68*x)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*x,w=l(v,M,.49*z,S*.37),k=l(w,M+.6*(i()-.5),.4*z,S*.63),A=(e?.021:.037)*(1-.56*x);if(!t&&m<6){const U=l(v,M+.15*Math.sin(m*3.7),z*.23,S*.31);u(v,U,A*1.14,A*.84),u(U,w,A*.84,A*.68)}else u(v,w,A,A*.68);u(w,k,A*.72,A*.28,3);const P=t||e?2:3;for(let U=0;U<P;U++){const j=M+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),R=U===P-1?k:w,B=l(R,j,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(R,B,A*.42,.004,3);const E=.19+.24*i();if(e){const N=i(),L=.1+.21*N+.19*x;h(B,j,E*(1.12-.27*x),L,(.35-.15*x)*(.82+.32*N)),t||h(B,j+(U?-1:1)*(1.06+.4*N),E*.67,.39-.16*N+.08*x,.15+.1*N)}else h(B,j,E,.43+.32*i(),.38),h(B,j+1.2,E*.52,.57,.31)}}for(let m=0;m<5;m++)h(p,m*f/5,.18,c-p[1],e?.15:.32);return r}const Yl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Kl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),$l=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Zl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Jl=new Set(["driveway","parking_aisle","alley"]);function ri(e={}){const t=e.roadClass,r=t==="track",n=$l.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[a,s]=Yl[Kl.get(e.surface)||(i?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Zl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Jl.has(e.service),g=a===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||a===2&&c<2,p=!!e.tracktype&&!o&&c<2,m=t==="service"&&c<2;let x=0;!f&&!n&&!r&&!d&&!g&&!p&&!m&&c!==1&&(c>=2?x=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?x=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const b=x?u?2:1:0;return{surface:a,base:s,natural:f,track:r,walk:n,lanes:x,flow:b,centerline:x>=2&&b===1,edgeLine:x>=2&&(h>=5||o)}}function Ql(e){const{surface:t,base:r,natural:n,track:i,walk:a,lanes:s,flow:f}=ri(e),c=new Ee(r);t===0&&!e.surface&&(i||a)&&c.setHex(i?9012346:9737101);const o=n||a||i?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new Ee(8948104);return{paving:c,curb:l,margin:o,info:[t,s,f,a?2:i?1:0]}}function ec(){const e=[];return{startRoad(t,r){const n=Ql(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:a,info:s}=e[i],f=e[i+1]?.first??r;for(let c=a;c<f;c++)n.set(s,c*4)}t.setAttribute("roadInfo",new Fs(n,4)),e.length=0}}}const tc=`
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
`,nc=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],oc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ac(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=nc.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,a,s,f,c]=r[0];return{id:n,shell:i,accent:a,roof:s,stripe:f,signHeight:c,rise:1,...oc.get(t)}}function wo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function sc(e,t,r){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[a],c=e[i][0]-s,o=e[i][1]-f,l=Math.hypot(c,o),u=wo(l);if(u<6||u>=16||Math.abs(c*t+o*r)>=l*.4)continue;const h=Math.sign(c*r-o*t),d=h*((s+c*.5)*t+(f+o*.5)*r)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const li="vec3(1.064,0.993,0.921)",ic=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],rc=[8424592,9606806,7572872,8750981,9605258],xt=e=>e-Math.floor(e),Ja=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Qa=[10066585,11579308,6776937,8882311,7829625],lc=[7631989,6579558,8947847,7895417],cc=[9656905,8281418,10252884],fc=[14275267,13353131,13816524],uc=[4936024,8277308,4152954,7107191],hc=[12696496,11183257,7764865,9335139,11906721],dc=[7830913,8685704,7173241],pc=[13813942,13221545,10841435],mc=[6187891,7886410],gc=[9195843,8214346,12170151],vc=[4935767,7030846],xc=[13025975,11647681,10331821],bc=[6055276,4287317,8014911];function yc(e,t,r,n,i=!1,a=!1){if(i)return{shell:r,roof:n};const s=c=>c[Math.min(c.length-1,Math.floor(xt(t*17.31)*c.length))],f=c=>c[Math.min(c.length-1,Math.floor(xt(t*11.73)*c.length))];if(e===Ce.factory||e===Ce.warehouse){const c=e===Ce.warehouse?Math.floor(xt(t*13.7)*4):Math.floor(xt(t*17.31)*Qa.length);return{shell:Qa[c],roof:f(lc)}}if(e===Ce.house){const c=a&&xt(t*3.7)<.52;return{shell:s(c?cc:fc),roof:f(uc)}}return e===Ce.shop?{shell:s(hc),roof:f(dc)}:e===Ce.school?{shell:s(pc),roof:f(mc)}:e===Ce.religious?{shell:s(gc),roof:f(vc)}:e===Ce.greenhouse?{shell:13293272,roof:12372686}:e===Ce.barn?{shell:s(xc),roof:f(bc)}:e===Ce.civic?{shell:s([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:r,roof:n}}const da=1e-9,ci=e=>e>=17-da;function wc(e,t,r,n,i,a){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!ci(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const g=h*i+d*a,p=d*i-h*a;s=Math.min(s,g),f=Math.max(f,g),c=Math.min(c,p),o=Math.max(o,p)}const l=f-s,u=o-c;return u>=8-da&&n>=l*.85-da&&Math.abs(bt(e))>=1.8*l*u?n:0}function Mc(e,t,r){let n=1/0,i=1/0,a=0,s=1,f=0;for(let m=0,x=e.length-1;m<e.length;x=m++){const[b,v]=e[m],M=b-e[x][0],y=v-e[x][1];n=Math.min(n,b),i=Math.min(i,v);const z=Math.hypot(M,y);if(!z||z<a)continue;const S=M<0||M===0&&y<0?-1:1,w=M*S/z,k=y*S/z;(z>a||w>s||w===s&&k>f)&&(a=z,s=w||0,f=k||0)}const c=xt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=xt(c*23.37),l=wc(e,r,t,a,s,f),u=r?.residential?5:l?4:r?.floors?1:t<10&&ci(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(xt(c*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:rc[Math.floor(xt(c*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*xt(c*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let m=0;for(const y of r.sign)m=Math.imul(m,31)+y.charCodeAt(0)>>>0;const x=ac(r.sign);if(x)return{kind:u,seed:xt(m*.61803398875),pitch:3.8,levels:p,ux:s,uy:f,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,v,M]=Ja[m%Ja.length];return{kind:u,seed:xt(m*.61803398875),pitch:3.8,levels:p,roof:M,shell:b,accent:v,ux:s,uy:f}}return r?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:c,pitch:g,levels:p,roof:d,shell:ic[u-1][h],ux:s,uy:f,hall:l}}const kc=`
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
`,Sc=`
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
`;function zc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const c=new ya({vertexColors:!0,side:en,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const l=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?tc:kc)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${li};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Sc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=i(!0),s=i(!1);return{road:a,wall:s,...ec(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function Cc(e,t,r,n,i,a){if(!e||!(a>0)||!n&&!i)return 1;const s=e(t,r),f=a*.66;if(!Number.isFinite(s))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,r+i*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-s);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function fi(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new Co(a),c=new ba({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new mt(new zn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,g,p,m){u=[d,g,p,m];const[x,b,v]=p?.dir||[.42,.76,-.35],M=-x/Math.max(b,.26),y=-v/Math.max(b,.26),z=[M.toFixed(2),y.toFixed(2),g,d,m].join("/");if(z!==l){l=z,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/i,0,0,n/i,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:d==="clear"?.35:.14,s.beginPath();for(const{pts:S,H:w,owner:k}of e){if(k?.mesh?.visible===!1)continue;const A=M*w,P=y*w;for(let U=0,j=S.length-1;U<S.length;j=U++){const[R,B]=S[j],[E,N]=S[U];(E-R)*P-(N-B)*A<=0||(s.moveTo(R,B),s.lineTo(E,N),s.lineTo(E+A,N+P),s.lineTo(R+A,B+P),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:S,z:w,r:k,h:A,evergreen:P,phase:U=0}of t){if(Math.abs(S)>i/2+30||Math.abs(w)>i/2+30)continue;const j=A*Cc(r,S,w,M,y,A),R=M*j*.66,B=y*j*.66;s.fillStyle="white";for(const[L,O]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=O,s.beginPath(),s.arc(S,w,L*k,0,Math.PI*2),s.fill();const E=g?.025:d==="clear"?.14:.063,N=P?1:m==="winter"?.06:m==="spring"?.78:1;if(s.ellipse){s.globalAlpha=E*1.6,s.lineWidth=Math.max(.17,k*.12),s.beginPath(),s.moveTo(S,w),s.lineTo(S+R,w+B),s.stroke(),s.lineWidth=.13,s.globalAlpha=E;for(let L=0;L<18;L++){const O=L*2.39996+S*.81+w*.57,I=L/18,W=P?.26+.7*I:.43+.51*I,q=k*(Math.sin(U)>0?.78:1)*(P?.94-.68*I:.82-.4*I)*(.86+.14*Math.sin(L*17+S)),te=S+W*M*j+q*Math.cos(O),ie=w+W*y*j+q*Math.sin(O);if(s.globalAlpha=E*.68,s.beginPath(),s.moveTo(S+W*M*j*.68,w+W*y*j*.68),s.lineTo(te,ie),s.stroke(),N>.1){s.globalAlpha=E*N;const ue=k*(.28+.1*Math.sin(O));s.beginPath(),s.ellipse(te,ie,ue,.64*ue,O,0,Math.PI*2),s.fill()}}}s.globalAlpha=E*N;for(let L=0;L<5;L++){const O=L*2.4+S,I=L?.39*k:0;s.beginPath(),s.arc(S+R*(.64+.17*L)+I*Math.cos(O),w+B*(.64+.17*L)+I*Math.sin(O),k*(L?.47:.62)*(P?1.2-.15*L:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:S,owner:w}of e)if(w?.mesh?.visible!==!1){s.beginPath();for(const[k,A]of S)s.lineTo(k,A);s.closePath();for(const[k,A]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=k,s.globalAlpha=A,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}function Ac({grid:e,step:t,extent:r,span:n,data:i,offset:a,bearing:s,w:f,d:c,protectedAt:o}){if(!i?.buildings?.length||Sa(i)!=="industrial")return;const l=s*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=new Map,g=new Map;function p(x){if(!x.points?.length)return!0;if(g.has(x))return g.get(x);let b=!1;const v=x.points.map(M=>Xt(M,s,a));for(let M=1;M<v.length;M++){const[y,z]=v[M-1],[S,w]=v[M],k=Math.hypot(y-S,z-w),A=Math.ceil(k/t);let P;for(let U=0;U<=A&&k>0;U++){const j=(y+(S-y)*U/A)/t+r,R=(z+(w-z)*U/A)/t+r,B=Math.floor(j),E=Math.floor(R),N=j-B,L=R-E,O=B*n+E;if(B<0||E<0||B>=n-1||E>=n-1)continue;const I=(1-Math.max(N,L))*e[O]+Math.min(N,L)*e[O+n+1]+(N>L?(N-L)*e[O+n]:(L-N)*e[O+1]);P!=null&&Math.abs(I-P)>.22*k/A&&(b=!0),P=I}}return g.set(x,!b),!b}for(const x of[...i.buildings,...i.extra||[]]){if(!x.official||x.size||x.holes?.length||x.residential||x.floors!==1||x.industrial===!1||x.landmark||x.sign||x.roofEvidence||!x.points?.length||x.building&&!["factory","warehouse","industrial","hangar"].includes(x.building)||!x.building&&x.useGroup&&x.useGroup!=="unknown"||Math.abs(bt(x.points))<8e3)continue;const b=x.points.map(B=>Xt(B,s,a)),v={points:b},M=b.map(B=>B[0]),y=b.map(B=>B[1]),z=[],S=[],w=r-2,k=Math.max(-w,Math.floor(Math.min(...M)/t)-6),A=Math.min(w,Math.ceil(Math.max(...M)/t)+6),P=Math.max(-w,Math.floor(Math.min(...y)/t)-6),U=Math.min(w,Math.ceil(Math.max(...y)/t)+6);for(let B=k;B<=A;B++)for(let E=P;E<=U;E++){const N=B*t,L=E*t,O=Math.sqrt(Te(v,[N,L],!0));if(O>=t*6)continue;const I=(B+r)*n+E+r;O||S.push(e[I]),z.push({k:I,x:N,z:L,gap:O})}if(S.length<5||(S.sort((B,E)=>B-E),S.at(-1)-S[0]<Math.max(10,x.height||0)))continue;const j=S.length>=40&&S.at(-1)-S[0]>20,R=S[Math.floor(S.length/2)];for(const{k:B,x:E,z:N,gap:L}of z){if(Math.max(Math.abs(E)-f/2,Math.abs(N)-c/2)<=t||o(E,N))continue;const O=[a[0]-E*u-N*h,a[1]+E*h-N*u];if(i.roads?.some(te=>(!j||te.bridge||te.tunnel||te.width>10||p(te))&&te.points?.length&&Te(te,O,!1)<(Math.SQRT2*t+ho(te))**2)||!j&&L>=t*4)continue;const I=Math.max(0,(L/t-1.45)/(j?6-1.45:2.55)),W=1-I*I*(3-2*I);if(W<1e-6)continue;const q=d.get(B)||{sum:0,weight:0,blend:0};j&&(q.severe=!0),q.sum+=R*W,q.weight+=W,q.blend=Math.max(q.blend,W),d.set(B,q)}}if(!d.size)return;const m=e.slice();for(const[x,b]of d)m[x]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[x])*b.blend);for(let x=0;x<50;x++){let b=!1;for(const v of d.keys())for(const M of[v-1,v+1,v-n,v+n]){const y=Math.max(d.get(v).severe?t/3:t/4,Math.abs(e[v]-e[M])),z=m[v]-m[M];if(Math.abs(z)<=y+.001)continue;const S=Math.sign(z)*(Math.abs(z)-y);(m[v]-e[v])*S<=0||(m[v]-=Math.sign(S)*Math.min(Math.abs(S),Math.abs(m[v]-e[v])),b=!0)}if(!b){e.set(m);return}}}function jc({offset:e,light:t,locate:r,palette:n,interior:i}){const a=t?16:10,s=Math.floor(540/a),f=new Map,c=new Map,o=new Map,l=[],u=[],h=[];function d(y,z){const S=y*512+z;if(!f.has(S)){const w=e[0]+a*y,k=e[1]+a*z,A=Math.hypot(y,z)*a>=110&&Math.hypot(y,z)*a<=540?r([w,k],a*.72):null;f.set(S,A)}return f.get(S)}const g=[],p=new Set;function m(y,z){const S=y*512+z;if(c.has(S))return c.get(S);const[w,k,A]=d(y,z),P=l.length/3,U=Math.sin(y*31.377+z*97.17)*12133,j=U-Math.floor(U);l.push(w,k+8+2*j,A),g.push(k);const R=new Ee(n[Math.floor(j*n.length)]).multiplyScalar(.72+.35*j);return u.push(R.r,R.g,R.b),c.set(S,P),P}function x(y,z){const S=Math.min(y,z)*65536+Math.max(y,z);o.delete(S)||o.set(S,[y,z])}for(let y=-s;y<s;y++)for(let z=-s;z<s;z++){if(!d(y,z)||!d(y+1,z)||!d(y+1,z+1)||!d(y,z+1)||!d(y+.5,z+.5))continue;const S=m(y,z),w=m(y,z+1),k=m(y+1,z+1),A=m(y+1,z);p.add(y*512+z),h.push(S,w,k,S,k,A),x(S,w),x(w,k),x(k,A),x(A,S)}if(!h.length)return null;const b=h.length/6,v=new Set;for(const[y,z]of o.values())v.add(y),v.add(z);for(const y of v){const z=l[y*3+1]-g[y];l[y*3+1]=g[y]+1.3+(z-8)*1.35}if(i)for(const y of p)[1,-1,512,-512,511,-511,513,-513].every(z=>p.has(y+z))&&i.add(y);for(const[y,z]of o.values()){const S=l.length/3;for(const w of[y,z])l.push(l[3*w],g[w]-1,l[3*w+2]),u.push(...u.slice(3*w,3*w+3).map(k=>k*.32));h.push(z,y,S,z,S,S+1)}const M=new yt;return M.setAttribute("position",new et(l,3)),M.setAttribute("color",new et(u,3)),M.setIndex(h),M.computeVertexNormals(),M.userData.cells=b,M}function Pc([e,t],r,n,i){const a=n?16:10;return i.has(Math.floor((e-r[0])/a)*512+Math.floor((t-r[1])/a))}function Uc(e){const t=Math.sqrt(e),r=new Map;function n(a){const s=Math.floor(a[0]/t)*65536+Math.floor(a[1]/t),f=r.get(s);f?f.push(a):r.set(s,[a])}function i([a,s],f){const c=Math.floor(a/t),o=Math.floor(s/t);for(let l=c-1;l<=c+1;l++)for(let u=o-1;u<=o+1;u++){const h=r.get(l*65536+u);if(h){for(const d of h)if((a-d[0])**2+(s-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const hn=480,es=32;function ui(e,t){const r=[0];for(let n=t;n<e&&n<=hn;n+=t)r.push(n);for(let n=hn+es;n<e&&n<=2080;n+=es)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function ts(e,t,r,n){if(!e?.length)return null;const i=ui(2112,n),a=i.length,s=new Uint8Array(a*a),f=c=>{let o=0,l=a-1;for(;l-o>1;){const u=o+l>>1;i[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:a},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=Xt(l.at(-1),r,t);for(const d of l){const[g,p]=Xt(d,r,t),m=Math.min(h,p),x=Math.max(h,p),b=v=>h===p?u:u+(g-u)*(v-h)/(p-h);for(let v=f(m),M=f(x);v<=M;v++){const y=i[v];m<=y&&y<x&&o[v].push(b(y));const z=h===p?u:b(Math.max(m,y)),S=h===p?g:b(Math.min(x,i[v+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||m>i.at(-1)||x<i[0])continue;const w=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let A=w;A<=k;A++)s[v*a+A]=s[(v+1)*a+A]=1}u=g,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=f(l[h-1]),g=f(l[h]);for(let p=d;p<=g;p++)i[p]>=l[h-1]&&i[p]<=l[h]&&(s[u*a+p]=1)}})}return(c,o)=>!!s[f(o)*a+f(c)]}function Bc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(a,s,f=!1)=>{const c=Math.floor((a-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-s)*r/(e.north-e.south));if(c<0||c>=r||o<0||o>=r)return null;const l=4*(c+o*r),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Dn(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[m,x]of f.points)l=Math.min(l,m),h=Math.max(h,m),u=Math.min(u,x),d=Math.max(d,x);const g=c+13,p={item:f,radius:c,road:o};for(let m=n(Math.max(l-g,e[0]-t));m<=n(Math.min(h+g,e[0]+t));m++)for(let x=n(Math.max(u-g,e[1]-t));x<=n(Math.min(d+g,e[1]+t));x++){const b=m*1e4+x;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(f,c)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>Te(o,f,!u)<(l+c+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>Te(c,f,!0)===0)}}function fo(e,t=Is,r=!1){const n=new un({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function Rc(e,t){const r=fo(16777215,Is,!0),n=r.onBeforeCompile,i=ii();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:i},a.uniforms.canopyRange={value:e||3200},e&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function Fc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:a=[0,0],w:s=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,g=e.full||e,p=[...g.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(T=>T?.points?.length),x=[...new Set([...g.land||[],...e.land||[]])],b=[...x.filter(T=>T.kind==="wood"&&T.points?.length),...m],v=[...g.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=!!(n?.connected&&typeof r?.elevation=="function"),y=M&&v.length>0||m.length>0,{add:z,blocked:S}=Dn(a,M?1800:601),w=Dn(a,M?1800:601);for(const T of x)T.kind==="field"&&w.add(T,2);const k=(T,D)=>Ts(e.coverGrid,T,D)||w.blocked(T,D);for(const T of v)z(T);for(const T of[...x,...e.distantBeach||[],...r?.coast||[]])(!T.kind||T.kind==="water"||T.kind==="beach"||T.ocean)&&z(T,3);for(const T of p)z(T,(T.width||5)/2,!0);const A=T=>Xt(T,i,a),P=([T,D])=>Math.hypot(T-a[0],D-a[1]),U=(T,D,$=600,Z=140+D)=>{if(P(T)<Z||P(T)>$-D||xa(e,T)||S(T,D))return;const[V,C]=A(T);if(Math.abs(V)<s/2+D+15&&Math.abs(C)<f/2+D+15)return;const F=n?.(V,C)??0;if(Number.isFinite(F))return[V,F,C]},j=new An,R=[],B=[],E=[],N=[],L=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(s/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let O=419;const I=()=>(O=O*16807%2147483647)/2147483647,W=Bc(c?.far),q=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],te=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ie=[],ue=([T,D])=>{const $=Math.sin(T*2.41+D*5.83)*10427.47,Z=$-Math.floor($),V=Z<.46+.21*Math.cos(T/28)+.19*Math.sin(D/35);ie.push(Math.abs(Math.floor($))%2,Number(V),Z);const C=V?te:q;return{isConifer:V,color:new Ee(C[Math.floor(I()*C.length)]).multiplyScalar(.82+I()*.2)}},Me=d?y?880:245:y?3e3:680,ve=Dn(a,M?1800:601),ae=Dn(a,M?1800:601);for(const T of b){ve.add(T);for(const D of T.holes||[])ae.add({points:D})}for(const T of x)T.kind==="grass"&&ae.add(T);const ke=(T,D)=>{if(!n)return 0;const[$,Z]=A([T,D]),V=n($+12,Z),C=n($-12,Z),F=n($,Z+12),K=n($,Z-12);return[V,C,F,K].every(Number.isFinite)?Math.hypot(V-C,F-K)/24:0},ce=(T,D)=>{if(!n)return 0;const[$,Z]=A([T,D]),V=n($,Z);return Number.isFinite(V)?V:0},X=(T,D,$=!1)=>{const Z=[T,D];if(ve.contains(Z))return!0;if(ae.contains(Z))return!1;if(Dt(e.coverGrid,T,D)>.5)return!0;if(Dt(e.coverGrid,T,D,"grass")>.5)return!1;const V=!$&&ke(T,D)>=.12;return W?.(T,D,V)??(y&&V&&ce(T,D)>12&&Dt(e.coverGrid,T,D,"field")<.3)},se={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},H=new Set;if(M&&(b.length||e.coverGrid?.length||W)){const T=jc({offset:a,light:d,interior:H,palette:[...te,...q],locate(D,$){const[Z,V]=D;if(!(!ve.contains(D)&&(ae.contains(D)||Dt(e.coverGrid,Z,V,"grass")>.5||!(Dt(e.coverGrid,Z,V)>.55||W?.(Z,V,!0)&&ke(Z,V)>.15)))&&!(k(D,$)||ae.blocked(D,$)))return U(D,$,600,100)}});if(T){const D=fo(16777215,en);D.vertexColors=!0;const $=D.onBeforeCompile;D.customProgramCacheKey=()=>"forest-mass-2",D.onBeforeCompile=Z=>{$(Z),Z.uniforms.forestRange={value:se[u]??se.clear},Z.vertexShader=`varying vec3 forestPosition;
`+Z.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),Z.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+Z.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Be(new mt(T,D),"산림 수관")}}const ne=y?24:9,G=Uc(ne);function Se(T,D=600,$=!1){if(L.length>=Me||!$&&H.size&&Pc(T,a,d,H))return;const Z=D>600&&P(T)>480,V=$?1.38+.55*I():(Z?2.75:2.15)+I()*(Z?2.45:2.1),C=U(T,V,D);if(!C||k(T,V*1.06)||G.crowded(T,D>600?ne:9))return;L.push(T),G.add(T);const{isConifer:F,color:K}=ue(T),[Y,Q,ee]=C,re=V*(F?2.8+I()*1.35:2.3+I()*1.35),de=I()*Math.PI*2;R.push([Y,Q+re*.5,ee,V*(F?1.82:2.12),re,1,de,K]),D<=600&&B.push([Y,Q+re*.17-.3,ee,.2,re*.35+.6,.2,de,4932411])}if(M&&(W||e.coverGrid?.length||b.length)){const T=d?84:160,D=Math.floor(Me*.8),$=[];for(let Z=0;Z<T;Z++){const V=Z*(d?31:61)%T*2*Math.PI/T,C=Math.cos(V),F=Math.sin(V);let K=-1/0,Y;const Q=[];for(let ee=180;ee<1740;ee+=d?60:32){const re=[a[0]+ee*C,a[1]+ee*F];if(!X(...re)||k(re,6))continue;const de=U(re,6,1800);if(!de)continue;const pe=(de[1]+10)/ee;pe>K&&(K=pe,Y=re),y&&ee<1580&&de[1]>8&&Q.length<11&&ke(...re)>=.105&&Q.push(re)}Y&&$.push({i:Z,c:C,s:F,centre:Y,bands:Q.filter(ee=>ee!==Y)})}for(let Z=0;Z<=11&&L.length<D;Z++)for(const{i:V,c:C,s:F,centre:K,bands:Y}of $){if(L.length>=D)break;if(Z>Y.length)continue;const Q=Z===0?K:Y[(V+Z-1)%Y.length],ee=Q===K?d?3:6:d?1:2;for(let re=0;re<ee&&L.length<D;re++){const de=(re-(ee-1)/2)*6.9+2*Math.sin(re*5+V),pe=I()*12-6;let ge=[Q[0]-F*de+C*pe,Q[1]+C*de+F*pe];if(!X(...ge)||k(ge,6))continue;let we=U(ge,6,1800);if(!we)continue;if(Z>0&&ve.contains(ge)){const Oe=((V+re+Z)%2?1:-1)*(9+pe*.48),qe=[ge[0]+C*Oe,ge[1]+F*Oe],le=ve.contains(qe)&&!k(qe,6)&&U(qe,6,1800);le&&Math.abs(le[1]-we[1])<7&&(ge=qe,we=le)}const{isConifer:oe,color:me}=ue(ge),[he,De,We]=we,Ze=11.5+I()*10;R.push([he,De+Ze*.45,We,(oe?7.8:9.4)+I()*2.8,Ze,1,0,me]),L.push(ge),G.add(ge)}}}const be=L.length,Ae={left:640},ye=aa(p).map(T=>si(T,null,Ae));if(b.length||e.coverGrid?.length||W){const T=Math.min(Me,L.length+(d?32:96)),D=(V,C)=>X(V,C,!0),$=[];for(const V of ye){if(V.bridge||V.tunnel||V.ramp||V.motorroad||!(V.width>=2&&V.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(V.roadClass))continue;let C=6;for(let F=1;F<V.points.length;F++){const[K,Y]=V.points[F-1],Q=V.points[F][0]-K,ee=V.points[F][1]-Y,re=Math.hypot(Q,ee);if(re>0&&re<2e3){for(;C<re;C+=11)for(const de of[-1,1]){const pe=de*(V.width/2+5.7),ge=[K+(C*Q-pe*ee)/re,Y+(C*ee+pe*Q)/re],we=P(ge);we>142&&we<480&&$.push({p:ge,dist:we,ux:Q/re,uy:ee/re})}C-=re}}}let Z=0;for(const{p:V,ux:C,uy:F}of $.sort((K,Y)=>K.dist-Y.dist)){if(L.length>=T||++Z>1200)break;const[K,Y]=V;D(K,Y)&&D(K-2*C,Y-2*F)&&D(K+2*C,Y+2*F)&&Se(V,600,!0)}}const Ue=y?3800:2300;if(W||b.length||e.coverGrid?.length)for(let T=0;T<Ue&&L.length<Me;T++){const D=T*2.39996323,$=145+450*I(),Z=a[0]+$*Math.cos(D),V=a[1]+$*Math.sin(D);if(!X(Z,V))continue;const C=4+Math.floor((y?10:9)*I());for(let F=0;F<C;F++){const K=Z+I()*34-17,Y=V+I()*24-12;X(K,Y)&&Se([K,Y])}}if(y)for(let T=0;T<5400&&L.length<Me;T++){const D=(T+317)*2.39996323,$=220+1360*Math.sqrt(I()),Z=a[0]+$*Math.cos(D),V=a[1]+$*Math.sin(D);if(ke(Z,V)<.1||ce(Z,V)<=8||!X(Z,V))continue;const C=2+Math.floor(4*I());for(let F=0;F<C&&L.length<Me;F++){const K=Z+I()*36-18,Y=V+I()*36-18;ke(K,Y)>=.095&&X(K,Y)&&Se([K,Y],1650)}}const Re=Dn(a,601);L.forEach((T,D)=>{P(T)<=606&&Re.add({points:[T,T]},R[D][3]/2,!0)});const Ie=(T,D)=>{if(Re.blocked(T,D))return;const $=U(T,D,600,0);return $&&{y:$[1]}};for(const T of ye){if(N.length>=(d?28:70))break;const D=T.width||5;if(T.bridge||T.tunnel||T.ramp||T.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(T.roadClass)||D<2||D>17||!T.points?.length)continue;let $=Gs,Z=0,V;for(let C=1;C<T.points.length;C++){const[F,K]=T.points[C-1],Y=T.points[C][0]-F,Q=T.points[C][1]-K,ee=Math.hypot(Y,Q);if(ee>0&&ee<3e3){for(;$<ee&&!(N.length>=(d?28:70));$+=Et,Z+=Et){const re=qs(D),de=[F+($*Y-re*Q)/ee,K+($*Q+re*Y)/ee];if(P(de)+wn<=vo){const Ze=t.find(qe=>qe.sign===1&&qe.width===D&&qe.roadClass===T.roadClass&&Math.hypot(qe.en[0]-de[0],qe.en[1]-de[1])<.01);if(!Ze){V=null;continue}const Oe={...Ze,station:Z,near:!0};V&&!V.near&&xo(V,Oe,Ie,B,4),V=Oe;continue}const pe=U(de,wn,600,0);if(!pe||N.some(Ze=>Math.hypot(Ze[0]-de[0],Ze[1]-de[1])<28))continue;N.push(de);const[ge,we,oe]=pe,me=10.9+.9*Math.sin(de[0]+de[1]),he=Math.PI/2-Math.atan2(Q,Y)-i*Math.PI/180;E.push([ge,we+me*.5-.35,oe,.34,me+.7,.34,he,7960171]),B.push([ge,we+me-.6,oe,2.3,.22,.22,he,5262920]);const De=[-.91,-.49,.49,.91].map(Ze=>[ge+Math.cos(he)*Ze,we+me-.37,oe-Math.sin(he)*Ze,.13,.24,.13,0,7831413]);B.push(...De);const We={station:Z,angle:he,sign:1,en:de,top:we+me-.25,studs:De};xo(V,We,Ie,B,4),V=We}$-=ee}}}function Be(T,D){T.name=D,T.userData.siteBackdrop=T.userData.__noGtao=!0;const $=T.material.userData.crownLayer?R.reduce((Z,V)=>Math.max(Z,V[1]),-1/0)+190:56;T.onBeforeRender=(Z,V,C)=>{T.geometry.setDrawRange(0,C.matrixWorld.elements[13]>=$?0:1/0)},j.add(T)}function Qe(T,D,$,Z=fo(16777215)){const V=new yn(D,Z,T.length),C=new wa,F=new Ee;T.forEach(([K,Y,Q,ee,re,de,pe,ge],we)=>{C.position.set(K,Y,Q),C.scale.set(ee,re,de),T[we][9]?C.quaternion.copy(T[we][9]):C.rotation.set(0,pe,0),C.updateMatrix(),V.setMatrixAt(we,C.matrix),V.setColorAt(we,F.set(ge))}),Be(V,$)}if(R.length){const T=new zn;T.setAttribute("stand",new Ds(new Float32Array(ie),3)),Qe(R,T,"원경 수관",Rc(M?se[u]??se.clear:0,l==="winter"))}E.length&&Qe(E,new na(.5,.5,1,16),"원경 전주 몸통"),B.length&&Qe(B,new ta,"원경 줄기와 전주");const Ke=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),je=[];for(const T of v){if(je.length>(d?3500:9600))break;if(Ke.has(T)||!(T.height>0&&T.height<=650)||!T.points?.length||T.points.some(C=>P(C)<140||P(C)>600))continue;const D=Pt(T,A,96);if(!D)continue;const $=D.rings.flat(),Z=$.map(([C,F])=>n?.(C,F)??0),V=Z.reduce((C,F)=>C+F,0)/Z.length+Number(T.height);if(!(!Number.isFinite(V)||Math.max(...Z)>=V)){for(const C of D.faces)for(const F of C)je.push($[F][0],V,$[F][1]);for(const C of D.rings)for(let F=0;F<C.length;F++){const[K,Y]=C[F],[Q,ee]=C.at(F-1),re=Math.min(n?.(K,Y)??0,n?.(Q,ee)??0)-.5;je.push(K,re,Y,K,V,Y,Q,V,ee,K,re,Y,Q,V,ee,Q,re,ee)}Ke.add(T)}}if(je.length){const T=new yt;T.setAttribute("position",new et(je,3)),T.computeVertexNormals(),Be(new mt(T,fo(10328718,en)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:L.length,poles:N.length,ridgeTrees:be},{group:j,dispose(){j.removeFromParent();for(const T of j.children)T.dispose?.(),T.geometry.dispose(),T.material.dispose();j.clear()}}):null}function Ic(e,t,r,n,i){const a=new Map,s=new Map,f=new Map,c=i?1:-1;for(let u=0;u<t.length/3;u++){const h=c*t[3*u],d=-t[3*u+1],g=t[3*u+2];for(const p of e)g>p.h&&p.contains(h,d)&&a.set(u,Math.min(a.get(u)??1/0,p.h))}if(!a.size)return n;const o=[],l=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,p=u+","+h;if(g.has(p))return g.get(p);const m=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),x=(v,M,y)=>v[M*u+y]*(1-m)+v[M*h+y]*m,b=t.length/3;return t.push(x(t,3,0),x(t,3,1),d),r.push(x(r,2,0),x(r,2,1)),g.set(p,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(d)&&!a.has(g)){o.push(h,d,g);continue}const p=Math.min(a.get(h)??1/0,a.get(d)??1/0,a.get(g)??1/0),m=[h,d,g],x=[],b=[];for(let v=0;v<3;v++){const M=m[v],y=m[(v+1)%3],z=t[3*M+2]-p,S=t[3*y+2]-p;if(z<=0&&x.push(M),z>=0&&b.push(l(M,M,p)),z*S<0){const w=l(M,y,p);x.push(w),b.push(w)}}for(const v of[x,b])for(let M=2;M<v.length;M++)o.push(v[0],v[M-1],v[M])}return o}function Dc(e,t,r,n){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[l,u]of t[0])i=Math.min(i,l),a=Math.max(a,l),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-i,a,-s,f)>=hn-n)return;const c={points:t[0],holes:t.slice(1)},o=(l,u)=>l>=i&&l<=a&&u>=s&&u<=f&&Te(c,[l,u],!0)===0;for(let l=Math.ceil(i/n)*n;l<=a;l+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(e(l,u)>r-.1&&o(l,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const Ct=256;let ns;function Ec(){const e=new Uint8Array(Ct*Ct*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*Ct,a=r()*Ct,s=4+r()*9,f=115+r()*112,c=40+155*r();for(let o=Math.floor(a-s);o<=a+s;o++)for(let l=Math.floor(i-s);l<=i+s;l++){const u=(l-i)/s,h=(o-a)/s,d=u*u+h*h;if(d>.9+r()*.19)continue;const g=4*((o+Ct)%Ct*Ct+(l+Ct)%Ct),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[g]=Math.min(255,p),e[g+2]=c}}return e}function hi(){ns??=Ec();const e=new Cn(ns,Ct,Ct);return e.wrapS=e.wrapT=Hn,e.generateMipmaps=!0,e.minFilter=dn,e.magFilter=Yt,e.needsUpdate=!0,e}const os={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function di(e,t){const r=new ot(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(os[a]||os.summer),s==="snow"?r.lerp(new ot(1.16,1.18,1.22),.42):s==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=hi(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const pi=1520,At=1024,En=At/pi,Oo=new WeakMap;function Lc(e){const t=new Uint8Array(At*At);let r=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*En*.5));for(let s=1;s<n.length;s++){let[f,c]=n[s-1],[o,l]=n[s];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*En,d=(l-c)*En;if(!(h>0))continue;const g=h*h+d*d;f=f*En+(At-1)/2,c=c*En+(At-1)/2;const p=Math.max(0,Math.ceil(f-a-1)),m=Math.min(At-1,f+h+a+1);for(let x=p;x<=m;x++){const b=c+d*Math.min(1,Math.max(0,(x-f)/h)),v=(a+1)*1.415,M=Math.max(0,Math.ceil(b-v)),y=Math.min(At-1,b+v);for(let z=M;z<=y;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((x-f)*h+(z-c)*d)/g)),w=Math.sqrt((x-f-h*S)**2+(z-c-d*S)**2),k=u?x*At+z:z*At+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-w))))}}}}return t}function _c(e){if(!e?.length)return null;Oo.has(e)||Oo.set(e,Lc(e));const t=Oo.get(e);if(!t)return null;const r=new Cn(t,At,At,Es);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Yt,r.needsUpdate=!0,r}function Nc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),s=r*Math.PI/180,f=Math.cos(s),c=Math.sin(s),o=t?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),h=i.getY(l),d=n[0]+u*f+h*c,g=n[1]-u*c+h*f;a[3*l]=Math.round(Dt(o,d,g)*255),a[3*l+1]=Math.round(Dt(o,d,g,"field")*255),a[3*l+2]=Math.round(Dt(o,d,g,"grass")*255)}e.setAttribute("siteCover",new jn(a,3,!0))}function Vc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const a=n/i;for(let s=0;s<n;s++){const f=Math.floor(s/i),c=s%i,o=t.getZ(s),l=t.getX(s),u=t.getY(s);let h=0;for(let d=-1;d<=1;d+=2){let g=0,p=0;for(let m=0;m<3;m++){const b=d*(m===0?1:m===1?3:8),v=s+b*i,M=s+b;f+b>=0&&f+b<a&&(g=Math.max(g,(t.getZ(v)-o)/Math.abs(t.getX(v)-l))),c+b>=0&&c+b<i&&(p=Math.max(p,(t.getZ(M)-o)/Math.abs(t.getY(M)-u)))}h+=Math.min(1,g)+Math.min(1,p)}r[s]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new jn(r,1,!0))}const as={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},ss={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Tc=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Wc=`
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
    float street=texture2D(siteRoad,en/${pi}.+.5).r;
    float tail=smoothstep(${jt-12}.,${jt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${dr}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*pr).toFixed(3)};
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
`;function Hc(e,{w:t,d:r,grain:n,data:i,geometry:a,shore:s,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const g=e.material,p=g.clone();Vc(a);const m=_c(i?.distantRoads),x=hi(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...d]),M=k=>{const A=new Ee(k);return f==="snow"&&A.lerp(new Ee(14937070),.81),f==="rain"&&A.multiplyScalar(.62),o&&A.multiply(new Ee(3687519)),{value:A}},[y,z,S,w]=(as[c]||as.summer).map(M);return p.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,A){g.onBeforeCompile.call(this,k,A),Object.assign(k.uniforms,{siteRoad:{value:m},sitePaving:M(7567226),siteShore:{value:s||null},siteSand:M(14929832),siteGrid:{value:v},siteFoliage:{value:x},siteNoise:{value:n},sitePad:{value:new Lt(t/2,r/2)},siteSunDir:u||{value:new ot(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:S,siteSoil:w,siteHaze:{value:new Ee(Ws(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:ss[f]??ss.clear}}),k.vertexShader=Tc+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Wc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(g.map=p.map,e.material=g),m?.dispose(),x.dispose(),p.dispose()}}function Oc(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let s,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===s&&l===f||(s=o,f=l,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),g=i-(l<0?1:0),p=0;function m(x,b){c.minimum=Math.max(c.minimum,(b-.2)/x+1.7),x===1&&(c.ground=b)}for(;d>=0&&d+1<e.length&&g>=0&&g+1<a;){const x=o===0?1/0:e[o>0?d+1:d]/o,b=l===0?1/0:t[l>0?g+1:g]/l,v=Math.min(x,b,1),M=e[d+1]-e[d],y=t[g+1]-t[g],z=d*a+g,S=r.getZ(z),w=r.getZ(z+a+1),k=o/M-l/y;if(k!==0){const j=(e[d]/M-t[g]/y)/k;j>p&&j<v&&m(j,S+(w-S)*(o*j-e[d])/M)}const A=(o*v-e[d])/M,P=(l*v-t[g])/y,U=r.getZ(z+(A>P?a:1));if(m(v,S*(1-Math.max(A,P))+U*Math.abs(A-P)+w*Math.min(A,P)),v===1)break;x<=b&&(d+=u),b<=x&&(g+=h),p=v}return c}}const Je=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Gc({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const c=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&!y.channel&&y.points?.length>2).map(y=>{let z=1/0,S=1/0,w=-1/0,k=-1/0;for(const[A,P]of y.points)z=Math.min(z,A),w=Math.max(w,A),k=Math.max(k,P),S=Math.min(S,P);return{a:y,l:z-44,b:S-44,r:w+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=s?hn/Je:16,d=2*h+1,g=new Float32Array(d*d),p=s?ts(e.coast,r,t,Je):null,m=s&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,x=ts(m,r,t,Je);let b=0;function v(y,z){const S=Math.hypot(y,z);if(S>=2064||p?.(y,z))return 0;const w=r[0]-y*l-z*u,k=r[1]+y*u-z*l,A=Math.max(Math.abs(y)-n/2,Math.abs(z)-i/2);let P=Ln((A-Je)/32);if(s&&(P*=Ln((2064-S)/220)),x?.(y,z)&&(P*=.12),s||(P*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(w),Math.abs(k)))/45)),!P)return 0;for(const{a:E,l:N,b:L,r:O,t:I}of c){if(w<N||w>O||k<L||k>I)continue;const W=Math.sqrt(Te(E,[w,k],!0));if(P=Math.min(P,Ln((W-23)/21)),P===0)break}if(!P)return 0;const U=S>2e3?2e3/S:1,j=r[0]+(w-r[0])*U,R=r[1]+(k-r[1])*U,B=e.edgeWeight?.(j,R)??1;return B?((e.surfaceElevation??e.elevation)(j,R)-f)*B*P:0}for(let y=-h;y<=h;y++)for(let z=-h;z<=h;z++){const S=v(y*Je,z*Je);if(!Number.isFinite(S))return null;g[(y+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(s&&b>=6&&Ac({grid:g,step:Je,extent:h,span:d,data:a,offset:r,bearing:t,w:n,d:i,protectedAt:(y,z)=>{if(p?.(y,z)||x?.(y,z))return!0;const S=[r[0]-y*l-z*u,r[1]+y*u-z*l];return c.some(({a:w})=>Te(w,S,!0)<44**2)||a.land?.some(w=>["field","wood","beach","water"].includes(w.kind)&&w.points?.length&&Te(w,S,!0)===0)}}),!s&&b<.25)return null;function M(y,z){if(s&&Math.max(Math.abs(y),Math.abs(z))>=hn){const R=v(y,z);return Number.isFinite(R)?R:0}const S=y/Je+h,w=z/Je+h,k=Math.floor(S),A=Math.floor(w);if(k<0||k>=d-1||A<0||A>=d-1)return 0;const P=S-k,U=w-A,j=k*d+A;return(1-Math.max(P,U))*g[j]+Math.min(P,U)*g[j+d+1]+(P>U?(P-U)*g[j+d]:(U-P)*g[j+1])}return s&&(M.connected=!0,M.limitRoof=(y,z)=>Dc(M,y,z,Je)),M}function Mo(e,t,r,n,i){let a=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=hn&&(a=Math.min(a,e((t+n)/2,(r+i)/2)));for(let s=0;s<3;s++){const f=s===0?t:s===1?r:t-r,c=s===0?n:s===1?i:n-i,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/Je)+1)*Je;l<o;l+=Je){const u=(l-f)/(c-f);a=Math.min(a,e(t+(n-t)*u,r+(i-r)*u))}}return a}function ko(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=r.map(()=>[]),i=e.attributes.position,a=c=>r.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),s=c=>{let o=0;for(let l=0;l<r.length;l++){const u=r[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let b=2;b<c.length;b++)s(c[0]),s(c[b-1]),s(c[b]);return}const l=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of c)u=Math.min(u,l(b)),h=Math.max(h,l(b));const d=Math.round((u+h)/(2*Je))*Je;if(d<=u+1e-5||d>=h-1e-5)return f(c,o+1);const g=[],p=[];let m=c.at(-1),x=l(m)-d;for(const b of c){const v=l(b)-d;if(x*v<0){const M=x/(x-v),y=m.map((z,S)=>z+(b[S]-z)*M);g.push(y),p.push(y)}v<=0&&g.push(b),v>=0&&p.push(b),m=b,x=v}g.length>=3&&f(g,o),p.length>=3&&f(p,o)}for(let c=0;c<i.count;c+=3)f([a(c),a(c+1),a(c+2)],0);r.forEach(([c,o],l)=>e.setAttribute(c,new jn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function qc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let a=0;a<r.length;a+=3){const s=3*r[a],f=3*r[a+1],c=3*r[a+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[s]-t[f],d=t[s+1]-t[f+1],g=t[s+2]-t[f+2],p=l*g-u*d,m=u*h-o*g,x=o*d-l*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=p,n[v+1]+=m,n[v+2]+=x}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],c=n[a+2],o=1/(Math.sqrt(s*s+f*f+c*c)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=c*o}const i=new jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Ca(e,t,r=!1,n=!1){const{width:i,height:a}=e.parameters,s=t.connected?hn/Je:16,f=v=>{if(t.connected)return ui(n?Math.max(v/2,2112):v/2,Je);const M=[-v/2];for(let y=-s;y<=s;y++)Math.abs(y*Je)<v/2&&M.push(y*Je);return M.push(v/2),M},c=f(i),o=f(a),l=[],u=[],h=[],d=o.length;function g(v,M){const y=r?v:-v,z=-M,S=l.length/3;return l.push(y,z,t(v,M)),u.push(y/i+.5,z/a+.5),S}for(const v of c)for(const M of o)g(v,M);function p(v,M,y){r?h.push(v,y,M):h.push(v,M,y)}for(let v=0;v<c.length-1;v++)for(let M=0;M<d-1;M++){const y=v*d+M,z=y+d,S=y+d+1,w=y+1,k=c[v],A=o[M],P=c[v+1],U=o[M+1];if(P-k===Je&&U-A===Je||Math.max(Math.abs(k),Math.abs(A),Math.abs(P),Math.abs(U))>s*Je){p(y,z,S),p(y,S,w);continue}const j=Je*(Math.floor(k/Je)-Math.floor(A/Je));if(k-U>=j||P-A<=j){p(y,z,S),p(y,S,w);continue}const R=[[y,k,A],[z,P,A],[S,P,U],[w,k,U]],B=[],E=[];for(let N=0;N<4;N++){const[L,O,I]=R[N],[,W,q]=R[(N+1)%4],te=O-I-j,ie=W-q-j;if(te>=0&&B.push(L),te<=0&&E.push(L),te*ie<0){const ue=g(O+(W-O)*te/(te-ie),I+(q-I)*te/(te-ie));B.push(ue),E.push(ue)}}for(const N of[B,E])for(let L=2;L<N.length;L++)p(N[0],N[L-1],N[L])}const m=new yt,x=l.length/3,b=t.caps?Ic(t.caps,l,u,h,r):h;return b!==h&&(m.siteGridCount=x),m.setAttribute("position",new et(l,3)),m.setAttribute("uv",new et(u,2)),m.setIndex(b),qc(m),m.parameters={...e.parameters},n&&!r&&(m.orbitSurface=Oc(c,o,m.attributes.position)),m}function Xc(e,t,r){if(!t)return;const n=new Map;function i(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,c=Ca(f,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&r?.grain&&s.material?.isMeshBasicMaterial&&(Nc(c,r),o=Hc(s,{...r,geometry:c})),n.set(s,{original:f,placed:c,reset:o}),s.geometry=c}const a=s=>i(s.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:f,placed:c,reset:o}]of n)o?.(),s.geometry===c&&(s.geometry=f),c.dispose();n.clear()}}function is(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,s,f=!1)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Go=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),$t=vo;function Yc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:a,d:s,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(a>0&&s>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=Ui(g),m=c?.capabilities?.maxTextureSize??4096;if(p<2||m<1024)return null;const x=p===2||m<2048,b=x?6:12,v=x?28:64,M=C=>Xt(C,n,i),y=r||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:w}=fa({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=ni(w,M,a,s,i),A=Go(z.buildings,e.buildings,e.extra),P=Go(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Nn),j=[...P.filter(C=>C.kind==="wood"),...U],R=P.filter(C=>C.kind==="field"),B=(C,F)=>{if(!r&&!l?.level)return 0;const K=y(C+4,F),Y=y(C-4,F),Q=y(C,F+4),ee=y(C,F-4);return[K,Y,Q,ee].every(Number.isFinite)?Math.hypot(K-Y,Q-ee)/8:0};let E=U.length>0;if(!E&&(r||l?.level))for(let C=0;C<16;C++){const F=C*Math.PI/8;if(B(85*Math.cos(F),85*Math.sin(F))>=.14){E=!0;break}}const N=x?E?108:38:E||j.length?320:180,L=[],O=[],I=[],W=[],q=[];function te(C,F=0,K=!0,Y=!1){let Q=1/0,ee=-1/0,re=1/0,de=-1/0;for(const[we,oe]of C.points)Q=Math.min(Q,we),ee=Math.max(ee,we),re=Math.min(re,oe),de=Math.max(de,oe);const[pe,ge]=i;pe<Q-$t-F||pe>ee+$t+F||ge<re-$t-F||ge>de+$t+F||L.push({row:C,l:Q-F,r:ee+F,b:re-F,t:de+F,pad:F,closed:K,fence:Y})}for(const C of[...A,...(e.distantBuildings||[]).filter(Nn)])te(C,.45);for(const C of[...P,...(t?.coast||[]).filter(Nn)])(!C.kind||C.ocean||["water","beach"].includes(C.kind))&&te(C,1);for(const C of Go(z.roads,w.roads,e.distantRoads))te(C,(C.width||5)/2+.45,!1);for(const C of k)te({points:[C.a,C.b]},C.width/2+.22,!1,C.kind==="fence");for(const C of e.gates||[])te({points:[C]},2.5,!1);for(const C of e.gaps||[])te({points:[[C.west,C.north],[C.east,C.north],[C.east,C.south],[C.west,C.south]]});l?.group?.traverse?.(C=>{for(const F of C.userData.treeShadows||[])O.push(F)});function ie(C,F,K=!1,Y=!1,Q=null){const[ee,re]=C,[de,pe]=M(C);if(Math.hypot(de,pe)+F>$t||Math.max(Math.abs(ee),Math.abs(re))+F>jt||Math.abs(de)<a/2+15+F&&Math.abs(pe)<s/2+15+F)return;for(const he of L){if(ee+F<he.l||ee-F>he.r||re+F<he.b||re-F>he.t||K&&he.fence)continue;if((he.row.points.length===1?(ee-he.row.points[0][0])**2+(re-he.row.points[0][1])**2:Te(he.row,C,he.closed))<=(he.pad+F)**2)return}const ge=Y?.61:1;if(O.some(he=>he!==Q&&(he.x-de)**2+(he.z-pe)**2<((he.r+F)*ge+(Y?0:.28))**2))return;const we=y(de,pe);if(!Number.isFinite(we))return;const oe=Y?1.35:.65,me=Y?.35:.1;for(const[he,De]of[[F,0],[0,F],[-F,0],[0,-F]]){const We=y(de+he,pe+De);if(!Number.isFinite(We)||Math.abs(We-we)>F*oe+me)return}return{x:de,y:we,z:pe,r:F,phase:ee*2.137+re*4.711}}let ue=0;const Me=k.filter(C=>C.kind==="fence").sort((C,F)=>{const K=((C.a[0]+C.b[0])*.5-i[0])**2+((C.a[1]+C.b[1])*.5-i[1])**2,Y=((F.a[0]+F.b[0])*.5-i[0])**2+((F.a[1]+F.b[1])*.5-i[1])**2;return K-Y}),ve=x?2.4:2;for(const C of Me){if(ue>=v)break;const[F,K]=C.a,Y=C.b[0]-F,Q=C.b[1]-K,ee=Math.hypot(Y,Q),re=Math.max(1,Math.ceil(ee/ve)),de=C.height??1.4,pe=C.agri?.075:.095,ge=C.agri?4020292:5988711,we=C.agri?6060131:9212568;for(let oe=0;oe<=re&&ue<v;oe++){const me=ie([F+Y*oe/re,K+Q*oe/re],.12,!0);if(!me)continue;const{x:he,y:De,z:We}=me;O.push(me),ue++,W.push([he,De+de*.5-.11,We,pe,de+.22,pe,0,ge],[he,De+de+.02,We,pe*1.34,.06,pe*1.34,0,we])}}const ae=(C,F)=>C[0]-F[0]||C[1]-F[1],ke=aa(S);let ce=ke;ke.length===S.length?w.roads!==S&&(ce=aa(w.roads)):ke.some(C=>C.points.length>2)&&(ce=fa({roads:ke}).visual.roads);const X=[],se=[];for(const C of ce){if(C.bridge||C.tunnel||C.ramp||C.motorroad||!["minor","service","tertiary","secondary"].includes(C.roadClass)||!(C.width>=2&&C.width<=14)||I.length>=b)continue;let F=Gs,K=0,Y;const Q=C.points.reduce((ee,re,de,pe)=>de?ee+Math.hypot(re[0]-pe[de-1][0],re[1]-pe[de-1][1]):0,0);for(let ee=1;ee<C.points.length&&I.length<b;ee++){const[re,de]=C.points[ee-1],pe=C.points[ee][0]-re,ge=C.points[ee][1]-de,we=Math.hypot(pe,ge);if(we>0&&we<2e3){for(;F<we&&I.length<b;F+=Et){if(K+F<4||Q-K-F<4||F<4&&ee>1&&!oa(C.points[ee-2],C.points[ee-1],C.points[ee])||we-F<4&&ee+1<C.points.length&&!oa(C.points[ee-1],C.points[ee],C.points[ee+1]))continue;const oe=K+F,me=-Math.atan2(ge,pe)-n*Math.PI/180+Math.PI/2,he=Oe=>[re+(F*pe-Oe*ge)/we,de+(F*ge+Oe*pe)/we],De=qs(C.width),We=he(De);if(Math.hypot(We[0]-i[0],We[1]-i[1])+wn>$t)continue;const Ze=Y?.sign===-1&&Math.abs(oe-Y.station-Et)<.01;for(let Oe=Ze?-1:0;Oe<=1;Oe++){const qe=Oe===0?1:-1,le=qe===1?We:he(-De),Ge=ie(le,wn);if(!Ge||I.some(Pe=>Math.hypot(Pe.x-Ge.x,Pe.z-Ge.z)<23))continue;const{x:at,y:J,z:fe}=Ge,xe=8.65+.36*Math.sin(at+fe);if(Oe<0&&!xo(Y,{sign:qe,station:oe,angle:me,en:le,top:J+xe-.13},(Pe,Ne)=>ie(Pe,Ne,!1,!1,Y.pos),null))continue;I.push(Ge),W.push([at,J+xe/2-.3,fe,.21,xe+.6,.21,0,10328462,!0],[at,J+xe-.43,fe,2.15,.13,.13,me,7169886]);for(const Pe of[-.91,-.49,.49,.91])W.push([at+Math.cos(me)*Pe,J+xe-.25,fe-Math.sin(me)*Pe,.11,.24,.11,0,7831413]);const He={pos:Ge,en:le,sign:qe,angle:me,width:C.width,roadClass:C.roadClass,station:oe,top:J+xe-.13,studs:W.slice(-4)};if(xo(Y,He,(Pe,Ne)=>ie(Pe,Ne,!1,!1,Y.pos),W)&&X.push({points:[Y.en,le],bottom:Math.min(Y.top,He.top)-.62}),Y=He,se.push(He),qe===1&&Math.hypot(at,fe)>vo-Et-wn)for(const Pe of[-Et,Et]){if(He.station+Pe<0||He.station+Pe>Q)continue;const Ne=[le[0]+Pe*pe/we,le[1]+Pe*ge/we],[Ve,st]=M(Ne);if(Math.hypot(Ve,st)+wn<=vo)continue;const ut=y(Ve,st);Number.isFinite(ut)&&X.push({points:[le,Ne],bottom:Math.min(He.top,ut+9.75)-.62})}O.push(Ge);break}}K+=we,F-=we}}}const H=is(f?.near),ne=is(f?.far),G=(C,F,K=!1)=>H?.(C,F,K)??ne?.(C,F,K),Se=(C,F)=>C.some(K=>Te(K,F,!0)===0),be=P.filter(C=>C.kind==="grass").concat(j.flatMap(C=>(C.holes||[]).map(F=>({points:F}))));let Ae=13791;const ye=()=>(Ae=Ae*16807%2147483647)/2147483647;function Ue(C,F,K=!1,Y=!1){if(!Y&&(Ts(e.coverGrid,C,F)||R.some(ee=>Te(ee,C,!0)<=F*F)))return;const Q=ie(C,F,!1,K);if(Q){for(const ee of X)if(Te(ee,C,!1)<(F+1.1)**2&&(Q.cap=Math.min(Q.cap??1/0,ee.bottom-Q.y-1.85),Q.cap<2))return;return Q}}function Re(C,F=!1){O.push(C);const{x:K,y:Y,z:Q,r:ee}=C,re=F?.58+ee*(.64+.46*ye()):.48+ee*(.55+.5*ye()),de=F?ee*(.76+.22*ye()):ee*(.72+.28*ye());q.push([K,Y-.15,Q,ee,re,de,ye()*6.283,new Ee(.72+.24*ye(),.75+.22*ye(),.7+.22*ye()),F?1:0,null,C.cap,C.phase])}const Ie=[];for(const C of ce){if(C.bridge||C.tunnel||C.ramp||C.motorroad||!(C.width>=2&&C.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(C.roadClass))continue;const F=[];let K=6;for(let Y=1;Y<C.points.length;Y++){const[Q,ee]=C.points[Y-1],re=C.points[Y][0]-Q,de=C.points[Y][1]-ee,pe=Math.hypot(re,de);if(pe>0&&pe<2e3){for(;K<pe;K+=11){const ge=K;for(const we of[-1,1]){const oe=we*(C.width/2+3.1),me=[Q+(ge*re-oe*de)/pe,ee+(ge*de+oe*re)/pe],he=Math.hypot(me[0]-i[0],me[1]-i[1]);he<$t&&F.push({p:me,dist:he})}}K-=pe}}F.sort((Y,Q)=>Y.dist-Q.dist||ae(Y.p,Q.p)),F.forEach((Y,Q)=>Ie.push({...Y,rank:Q}))}for(const{p:C}of Ie.sort((F,K)=>F.rank-K.rank||F.dist-K.dist||ae(F.p,K.p))){if(q.length>=(x?16:32))break;if(Se(R,C))continue;const F=Ue(C,1.32+ye()*1.15);!F||q.some(([K,,Y])=>Math.hypot(F.x-K,F.z-Y)<8)||Re(F,q.length%4===1)}const Be=q.length;let Qe=0;const Ke=Math.min(N-q.length,x?24:84);for(const C of el(R,i,$t,Ke,F=>Ue(F,1.18,!1,!0))){const F=Ue(C,1.18,!1,!0);if(F&&(F.cap=Math.min(F.cap??1/0,3.1+.42*Math.sin(F.phase)),Re(F),++Qe>=Ke))break}const je=x?E?920:380:E||j.length?2600:1100;if(H||ne||j.length||e.coverGrid?.length||E)for(let C=0;C<je&&q.length<N;C++){const F=C*2.399963,K=16+116*Math.sqrt(ye()),Y=i[0]+K*Math.cos(F),Q=i[1]+K*Math.sin(F),ee=[Y,Q],[re,de]=M(ee),pe=B(re,de)>=.15,ge=Se(j,ee);if(!ge&&Se(be,ee))continue;const we=ge||Dt(e.coverGrid,Y,Q)>=.52;if(!we&&Dt(e.coverGrid,Y,Q,"grass")>.5)continue;if(!we){if(pe&&!H&&!ne){if(A.some(me=>Te(me,ee,!0)<225))continue}else if(!G(Y,Q,pe)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([me,he])=>G(Y+me,Q+he,pe)).length<(pe?2:3))continue}const oe=Ue(ee,1.25+(we?2.85:2.35)*ye(),we||pe);oe&&Re(oe,ye()<(pe||Se(U,ee)?.54:.44))}if(!q.length&&!W.length)return null;const T=new An,D=new wa,$=new Ee;T.name="근경 식생·도로변 시설",T.userData.siteBackdrop=!0,T.userData.counts={trees:q.length,roadside:Be,poles:I.length,posts:ue},Qe&&(T.userData.counts.orchardTrees=Qe),T.position.set(a/2,0,s/2),T.scale.x=-1;function Z(C,F,K,Y){const Q=new yn(F,K,Y.length);Q.name=C,Q.receiveShadow=!0,Q.userData.siteBackdrop=Q.userData.__noGtao=!0,Y.forEach(([ee,re,de,pe,ge,we,oe,me],he)=>{D.position.set(ee,re,de),D.scale.set(pe,ge,we),Y[he][9]?D.quaternion.copy(Y[he][9]):D.rotation.set(0,oe,0),D.updateMatrix(),Q.setMatrixAt(he,D.matrix),Q.setColorAt(he,$.set(me))}),F.morphAttributes.position&&(Y.forEach((ee,re)=>Q.setMorphAt(re,{morphTargetInfluences:[ee[8]?1:0]})),Q.morphTexture.needsUpdate=!0),T.add(Q)}W.length&&Z("도로변 전주·울타리 기둥",rl(W),new un,W);let V;if(q.length){const C=di(T,null);T.userData.applySeason({season:o});const F=[],K=[q.filter(Y=>!Y[8]),q.filter(Y=>Y[8]===1)];!Qe&&(!K[0].length||!K[1].length)&&(K[0]=q.filter((Y,Q)=>Q%2===0),K[1]=q.filter((Y,Q)=>Q%2===1));for(let Y=0;Y<2&&Y<q.length;Y++){const Q=K[Y];if(!Q.length)continue;const ee=Y===1,re=Xl(ee,x);let de=0;for(let ge=1;ge<re.pos.length;ge+=3)de=Math.max(de,re.pos[ge]);for(const ge of Q)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/de)),F.push({x:ge[0],z:ge[2],r:ge[3],h:de*ge[4],evergreen:ee,phase:ge[11]});ha(T,"근경 수목",re,C,ee?"pine":"broad");const pe=T.children.at(-1);T.remove(pe),pe.geometry.setAttribute("treePhase",new Ds(Float32Array.from(Q,ge=>ge[11]),1)),Z(pe.name,pe.geometry,pe.material,Q)}if(delete T.userData.treeShadows,c?.domElement&&(V=fi([],F,y)),V){if(r||l?.level){const Y=V.mesh.geometry;V.mesh.geometry=Ca(Y,y,!0),Y.dispose()}V.mesh.name="근경 수목 그림자",V.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),T.add(V.mesh)}}return{group:T,poleEnds:se,dispose(){T.removeFromParent(),V&&(T.remove(V.mesh),V.dispose(),V=null);for(const C of T.children)C.dispose(),C.geometry.dispose(),C.material.dispose();T.clear()}}}const pa=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,qo=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Kc=`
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
}`,$c=`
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
}`,Zc=`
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
}`;function rs(e,t){const r=new Ls(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Yt,n.magFilter=Yt,n.wrapS=Va,n.wrapT=Va,n.generateMipmaps=!1;return r}function Jc(e,t,r=[0,0]){const n=t?.image;if(!e?.render||!n?.width||!n?.height)return null;const i=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),s=rs(i,a),f=rs(i,a),c=new yt;c.setAttribute("position",new et([-1,-1,0,3,-1,0,-1,3,0],3));const o=new Zi(-1,1,1,-1,0,1),l=new Ji,u=new mt(c,null);u.frustumCulled=!1,l.add(u);const h=new Do({glslVersion:Eo,vertexShader:qo,fragmentShader:Kc,uniforms:{nearMap:{value:t},texel:{value:new Lt(1/n.width,1/n.height)},castNeutral:{value:new Lt(r[0]||0,r[1]||0)}},depthTest:!1,depthWrite:!1}),d=new Do({glslVersion:Eo,vertexShader:qo,fragmentShader:$c,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new Lt(1/i,1/a)}},depthTest:!1,depthWrite:!1}),g=new Do({glslVersion:Eo,vertexShader:qo,fragmentShader:Zc,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new Lt(1/i,0)}},depthTest:!1,depthWrite:!1}),p=e.getRenderTarget(),m=e.autoClear;try{e.autoClear=!1,u.material=h,e.setRenderTarget(f),e.render(l,o),u.material=d,e.setRenderTarget(s),e.render(l,o),u.material=g,e.setRenderTarget(f),e.render(l,o),g.uniforms.srcA.value=f.textures[0],g.uniforms.srcB.value=f.textures[1],g.uniforms.axisStep.value.set(0,1/a),e.setRenderTarget(s),e.render(l,o)}catch{return s.dispose(),null}finally{e.setRenderTarget(p),e.autoClear=m,f.dispose(),h.dispose(),d.dispose(),g.dispose(),c.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:i,height:a,bytes:i*a*4*2,dispose(){s.dispose()}}}const Qc=`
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
};`;async function ef(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Qc],{type:"text/javascript"})),i=new Worker(n);return new Promise((a,s)=>{const f=()=>{r?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(r?.aborted){c();return}r?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),a(null)},i.postMessage({urls:e,size:t})})}async function tf(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),a=document.createElement("canvas");a.width=a.height=t;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");s.drawImage(o,0,0),i.set(s.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{a.width=a.height=0}}async function nf(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=pa.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await ef(i,Vn,e)??await tf(i,Vn,e),s=new Qi(a,Vn,Vn,pa.length);return s.wrapS=s.wrapT=Hn,s.generateMipmaps=!0,s.minFilter=dn,s.magFilter=Yt,s.anisotropy=t,s.needsUpdate=!0,s}function of(e,t,r,n,i=[0,0]){const a=e.domElement;let s,f=!1,c=t;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new ot(...n.dir).normalize()}};let l=!1,u=!1,h=null,d=Array.isArray(i)?i:[0,0];function g(v){u||(c=v,!(f||!v?.near?.texture)&&(h?.dispose(),h=Jc(e,v.near.texture,d),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}g(t);async function p(){const v=s=new AbortController,{signal:M}=v,y=setTimeout(()=>v.abort(),14e3);try{const z=e.capabilities.getMaxAnisotropy?.()||1,S=await nf(M,z);if(u||M.aborted)throw S.dispose(),new Error("aborted");o.scanDetail.value=S,o.scanReady.value=1,a.dataset.groundDetail=`${Vn}x${pa.length}`,r()}catch{!u&&!f&&s===v&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(y)}}function m(){s?.abort(),s=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,l&&delete a.dataset.groundDetail,l=!1}function x(){f=!0,m()}function b(){if(!(!f||u)){f=!1;try{g(c)}catch{h=null}r()}}return a.addEventListener?.("webglcontextlost",x),a.addEventListener?.("webglcontextrestored",b),{uniforms:o,setCast(v){d=Array.isArray(v)?v:[0,0]},updateAtlas(v){g(v)},consider(v){l||u||f||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(l=!0,a.dataset.groundDetail="loading",p())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",x),a.removeEventListener?.("webglcontextrestored",b),c=null,m()}}}const ls=`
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
  return 1.0 + detailAcc.x * 1.05 + deltaShade * 0.52;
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
`;async function af(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([Bi(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:c}=new r().parse(i);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Cn(a,s,f,er,c);return o.colorSpace=tr,o.wrapS=Hn,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=dn,o.magFilter=Yt,o.needsUpdate=!0,new On({side:_s,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function cs(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function sf({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,s=null,f=null,c=null,o=null,l,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function g(){if(!c){const x=o=new AbortController;l=setTimeout(()=>x.abort(),12e3),c=af(x.signal).then(b=>b&&(u||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(x,b=x){const v=s?.uniforms??n?.material?.uniforms,M=v?.night?.value||(v?.cover?.value??0)>.5;if(u||M||!n||i?.dataset?.aerial!=="active"||!cs(x,b))return h(),!1;const y=++a,z=n.material,S=f||await g();if(!S||u||y!==a||i.dataset.aerial!=="active"||n.material!==z||!cs(x,b))return!1;z!==S&&(s=z);const w=S.uniforms;return w.horizon.value.copy(s.uniforms?.horizon?.value??new Ee(12374749)),w.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),w.targetAlt.value=x.alt*Math.PI/180,n.material=S,r?.(),!0}function m(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:h,dispose:m}}const fs=[60,80],uo=`smoothstep(${fs[0]}.,${fs[1]}.,length(blendView))`,Xo=new WeakMap;function mi(e){return Xo.has(e)||Xo.set(e,{value:0}),Xo.get(e)}function us(e,t=0){mi(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function rf(e,t,r,n,i){const a=new Map;function s(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||a.has(c))return;const u=l.clone(),h=c.geometry.parameters,d=c.position,g=({position:p})=>new ot((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,m){l.onBeforeCompile.call(this,p,m),p.uniforms.yardAerialRadius=mi(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:g(i[0])},p.uniforms.yardFill={value:g(i[1])},p.uniforms.yardRatio={value:new Lt(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${uo};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},c.material=u,a.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)s(c);const f=c=>s(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of a.values())c();a.clear()}}const ma=Math.PI/180,lf=2*Math.PI*6378137,cf=Math.atan(Math.sinh(Math.PI))/ma,ff=19,uf=(e,t)=>(e%t+t)%t,Gt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function hf(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function df(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function gi(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function pf(e,t){return gi(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function vi(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function hs(e,t,r,n,i){const{x:a,y:s,n:f,step:c}=hf(e,t),o=n/c,l=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),d=Math.min(f,Math.ceil(s+o)),g=u-l,p=d-h;if(g<1||p<1||g>f||g*p>i)return null;const m=(v,M)=>df(e,(v-a)*c,(s-M)*c),x=[];for(let v=h;v<d;v++)for(let M=l;M<u;M++){const y={z:t,x:uf(M,f),y:v},z=[m(M,v),m(M+1,v),m(M+1,v+1),m(M,v+1)];x.push(vi({tile:y,col:M-l,row:v-h,inner:r,outer:n,corners:z},y,[0,0,1]))}const b={z:t,columns:g,rows:p,metresPerTile:c,west:(l-a)*c,north:(s-h)*c,corners:[m(l,h),m(u,h),m(u,d),m(l,d)]};return{cells:x,bounds:b}}function mf(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![c,o,n,i,a,...r].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>cf||!(i>0&&a>i)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return Gt("invalid");const l=o*ma,u=n%360*ma,h=lf*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||d.y-a/h<0||d.y+a/h>1)return Gt("extent");const g=hs(d,ff,0,i,f);if(!g)return Gt("budget");const p=g.cells;for(let m=s;m>=16;m--){const x=hs(d,m,i,a,f-p.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:a,farZoom:m,near:p,far:b,nearGrid:g.bounds,farGrid:x.bounds,tiles:[...p,...b].map(v=>v.tile)}}return Gt("budget")}function gf(e,t){if(e?.mode!=="aerial")return Gt(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Gt("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const s=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Gt("missing");if(!gi(s.tile,f.tile))return Gt("mismatch");const c=pf(s.tile,f.source);if(!c)return Gt("mismatch");i.push(vi(s,f.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function vf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function xf({z:e,x:t,y:r}){const n=vf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Ht=({z:e,x:t,y:r})=>[e,r,t].join("/"),Kn=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function Po(e){try{e?.close()}catch{return!1}}async function bf(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await i.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await r(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(Po(f),null):f}function yf(e,t,r){return new Promise(n=>{const i=new AbortController;let a=!1;function s(o){if(a){Po(o);return}a=!0,clearTimeout(c),r.delete(f),n(o)}function f(){s(null),i.abort()}const c=setTimeout(f,t.timeoutMs);r.add(f),bf(e,t.fetchImpl,t.decode,i.signal).then(s,()=>s(null))})}function wf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:r.image},release(){s||(s=!0,--r.users===0&&(Po(r.image),r.image=null))}}}function Mf({urlFor:e,fetchImpl:t,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:r,timeoutMs:n},s=new Set;let f=0;function c(){for(;f<i&&s.size;){const h=s.values().next().value;s.delete(h),h()}}function o(h,d){return new Promise((g,p)=>{function m(){s.delete(x),g(null)}function x(){d.delete(m),f++,h().then(g,p).finally(()=>{f--,c()})}s.add(x),d.add(m),c()})}async function l(h,{signal:d,requireComplete:g=!1}={}){const p=Array.from(h,xf),m=new Set;let x=!1;const b=new Map,v=new Map,M=()=>{for(const k of m)k();m.clear()};function y(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,A){if(!e||!t||d?.aborted)return null;let P;try{P=e({...k,path:Ht(k)})}catch{return null}if(!P)return null;for(let U=0;U<A&&!x&&!d?.aborted;U++){const j=await yf(P,a,m);if(j)return{image:j,users:0}}return null}async function S(k){const A=Kn(k),P=Ht(A);return b.has(P)||b.set(P,o(()=>z(A,1),m).then(U=>(v.set(P,U),U))),b.get(P)}async function w(k,A,P=!1){const U=[];for(const B of k){const E=Ht(B);v.has(E)||(v.set(E,null),U.push(B))}let j=0;async function R(){for(;j<U.length&&!x&&!d?.aborted;){const B=U[j++],E=await o(()=>z(B,A),m);v.set(Ht(B),E),P&&!E&&!x&&!d?.aborted&&(!B.z||!await S(B))&&(x=!0,M())}}await Promise.all(Array.from({length:Math.min(i,U.length)},R)),y()}y(),d?.addEventListener("abort",M,{once:!0});try{const k=new Set(p.map(Ht)),A=g&&!p.some(j=>j.z>0&&k.has(Ht(Kn(j))));if(await w(p,3,A),x)return{tiles:p.map(()=>null),release(){}};const P=p.filter(j=>j.z>0&&!v.get(Ht(j)));P.length&&await w(P.map(Kn),1),y();const U=p.map(j=>{const R=v.get(Ht(j))||!j.z?j:Kn(j),B=v.get(Ht(R));return B?wf(j,R,B):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{d?.removeEventListener("abort",M);for(const k of v.values())k&&!k.users&&Po(k.image);v.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const kf=Mf({urlFor:({path:e})=>Xi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),xn=256;function $n(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Sf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function zf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),a=t*4,s=1+4*n;for(let f=1;f<r-1;f++)for(let c=1;c<t-1;c++){const o=f*a+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=s*i[u]-n*(i[u-4]+i[u+4]+i[u-a]+i[u+a])}}return e}function ds(e,t,r,n,[i,a],s,f=!1){const c=document.createElement("canvas");c.width=e.columns*xn,c.height=e.rows*xn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:p}=t[d],{bitmap:m,sx:x,sy:b,sw:v,sh:M}=r[n+d];o.drawImage(m,x,b,v,M,g*xn,p*xn,xn,xn)}if(f){const d=o.getImageData(0,0,c.width,c.height);zf(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new Co(c);s.push(l),l.colorSpace=Ao,l.flipY=!1;const u=e.west+i,h=e.north+a;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function Cf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if($n(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=mf({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:f}=Sf(n);let c,o=!1;try{c=await kf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),$n(n);const l=gf(i,c);if(l.mode!=="aerial")return null;const u=ds(l.nearGrid,l.near,c.tiles,0,a,s,!0),h=ds(l.farGrid,l.far,c.tiles,l.near.length,a,s);return $n(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if($n(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const ps=3;function Af({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-ps,outer:e+ps,x:t/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function jf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const a of[n,i]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function Pf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Lt(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Lt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function Uf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v14:"+t+a+i,n.onBeforeCompile=function(s,f){if(e.onBeforeCompile.call(this,s,f),(t==="cover"||t==="parking")&&!s.fragmentShader.includes("주변환경 1차")&&s.fragmentShader.includes("#include <color_fragment>")&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${li};`)),Object.assign(s.uniforms,r),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Zn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?ls:""}
   `+Zn(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${uo};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Zn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${uo});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?ls:""}
   ${i?Zr:`uniform vec2 roadCast;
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
  `+Zn(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${uo};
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
     // [2026-12-21 주변환경 1차] B1-② 청록 중화는 40~65m에서 0이 되지 않는다. 원경은 약 0.34까지 남긴다.
     vec3 photoRaw=photoSrgb;
     float farKeep=mix(1.,.34,smoothstep(48.,640.,length(blendView)));
     photoSrgb.g=clamp(photoSrgb.g-roadCast.x*farKeep,0.,1.);
     photoSrgb.b=clamp(photoSrgb.b-(roadCast.x-roadCast.y)*farKeep,0.,1.);
     ${i?`
     float paintHint;
     float yardGround=detailBlend;
     ${s.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     // 맞추기는 보정 전 색. 화면에는 청록을 뺀 photoSrgb 를 쓴다.
     float yardMix=pavementHint(enBlend,photoRaw,blendView,paintHint)*yardGround;
     // Use the local average of the same aerial image. Do not infer a
     // crosswalk from white pixels or draw new markings on the parcel.
     if(paintHint*yardGround>.001){
      vec3 coarse=linearToOutputTexel(textureLod(blendNear,uvN,2.)).rgb;
      float edge=dot(photoRaw-coarse,vec3(.2126,.7152,.0722));
      float lift=smoothstep(.025,.19,edge)*.456*paintHint*yardGround;
      photoSrgb=mix(photoSrgb,max(photoSrgb,vec3(.96)),lift);
     }
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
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

      vec2 landHint=${t==="ground"&&s.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&s.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,photoSrgb,landHint,tint,
        ${t==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"});
      // [2026-12-21 주변환경 1차] B1-② 재질 당김도 40~65m에서 끊지 않는다. 청록 빼기는 위의 farKeep.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*farKeep;
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      // [2026-12-21 주변환경 1차] B1-② 지도 수면은 별도 메쉬. 이 바닥에서 파랑을 보호하지 않는다.
      float strength=mix(.30,.86,teal)*(1.-smoothstep(.68,.88,y));
      float amount=nearWeight*closeMix*strength*scanWeightsReady;
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${i?"grain=mix(grain,1.,.72*yardMix);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function Bf({ground:e,group:t,options:r,atlas:n,detail:i,verify:a}){const s=Af(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=jf(n,s),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new ot(.49,.72,.49)}}:null,o={...Pf(s,f),...c,...i?.uniforms},l=[],u=Array.isArray(r.roadCast)?r.roadCast:Ma(f.near,r.yardRoads,r.offset||[0,0]);if(o.roadCast={value:new Lt(u[0]||0,u[1]||0)},r.yards?.length){const m=r.yards.map(b=>new Tn(...b));for(;m.length<8;)m.push(m[0]);o.hallBoxes={value:m};const x=Qr(r.yardEdges,r.offset||[0,0]).map(b=>new Tn(...b));for(;x.length<8;)x.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:x}}const h=e.onBeforeRender;let d=!1;function g(){if(!d){d=!0,e.onBeforeRender=h;for(const{mesh:m,material:x,mat:b}of l)m.material===b&&(m===e&&(x.map=b.map),m.material=x),b.dispose()}}function p(m,x){const{material:b}=m;if(Array.isArray(b)||m.isInstancedMesh)throw Error("unsupported surface");const v=Uf(b,x,o);l.push({mesh:m,material:b,mat:v})}try{p(e,"ground"),t.traverse(m=>{if(!m.isMesh)return;const x=m.geometry.attributes;if(x.roadInfo)p(m,"road");else if(x.parking)p(m,"parking");else{if(x.edge)return;x.cover?p(m,"cover"):m.name==="지도 해변"?p(m,"beach"):m.userData.siteBackdrop&&m.material.isMeshBasicMaterial&&m.material.map?.isCanvasTexture&&m.material.transparent&&!m.material.depthWrite&&m.renderOrder===4&&m.position.y===.145&&p(m,"shadow")}});for(const m of l)m.mesh.material=m.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(m,x,b,...v){h?.call(this,m,x,b,...v),i.consider(b)}),{restore:g}}catch(m){throw g(),m}}function Rf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new Ls(2,2),a=e.getRenderTarget(),s=e.debug,f=s.onShaderError,c=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=c,s.onShaderError=f,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function Ff(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function If(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=Cf({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:f},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function Df({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a},s,f){const c=n.domElement;let o,l,u,h,d,g=0;function p(w){!c?.dataset||c.dataset.aerial===w||(c.dataset.aerial=w,c.dispatchEvent(new Event("neo-aerial")))}function m(){d?.dispose(),d=null,o?.release(),o=null}let x;function b(w,k,A,P,U){try{w.nature=Yc({...k,w:i,d:a,level:A.level,atlas:U,renderer:n,sun:P,layout:A}),w.nature&&e.add(w.nature.group)}catch{w.nature?.dispose(),w.nature=null}try{const j=Fc({...k,nearPoles:w.nature?.poleEnds,w:i,d:a,level:A.level,atlas:U,renderer:n,sun:P});j&&(j.group.name="site-horizon-belt",e.add(j.group),w.horizon=j)}catch{w.horizon=null}}function v(){x?.nature?.dispose(),x?.horizon?.dispose(),x=null}function M(w,k){v(),!(!w?.data||!k||w.regional||l)&&(x={},b(x,w,k,w.sun))}function y(){v(),++g,us(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){y(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const w=o;o=null,w&&queueMicrotask(w.release)}function S(w,k,A){v();const{pin:P,offset:U=[0,0],bearing:j=180,data:R}=w;if(!k||!R||!P||w.regional||!_a(globalThis.location)){z(),M(w,k);return}if(u===w){M(w,k),p("fallback");return}u=null;const B=[P.latitude,P.longitude,...U].join("/"),E=++g;B!==o?.key&&(m(),o=If(c,B,{pin:P,offset:U,bearing:j})),p("loading"),o.pending.then(N=>{if(E===g){try{if(!N||!_a(globalThis.location)){u=w,m(),M(w,k),p("fallback"),f();return}const L=n.capabilities.getMaxAnisotropy?.()||1;for(const q of[N.near?.texture,N.far?.texture])q&&q.anisotropy!==L&&(q.anisotropy=L,q.needsUpdate=!0);const O={w:i,d:a,bearing:j,offset:U,radius:Ff(R),yardEdges:R.walkFronts,yardRoads:R.roads,yards:$r(R.buildings,U)};O.roadCast=Ma(N.near,R.roads,U);const I=!w.day||w.day==="now"?Jn(j):w.sun;d?(d.setCast?.(O.roadCast),d.updateAtlas?.(N)):d=of(n,N,f,I?.dir?I:Jn(j),O.roadCast),I?.dir&&d.uniforms.scanLight.value.set(...I.dir).normalize(),l={layer:Bf({ground:s,group:k.group,options:O,atlas:N,detail:d,verify:()=>Rf(n,e,r)}),layout:k},b(l,w,k,I,N),k.setAerial(!0,N,O.roadCast),us(e,O.radius),(!w.day||w.day==="now")&&A(Jn(j)),p("active"),h??=sf({skyScene:t,renderer:n,wake:f}),h.show(Jn(j),w).catch(()=>h?.pause())}catch{const L=!!l;z(),u=w,L&&A(w.sun),M(w,k),p("fallback")}f()}})}return{pause:y,show:S,showVector:M,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ms={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Ef(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new sr(f);c.flipY=!1,c.colorSpace=Ao,c.wrapS=Hn,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const Yo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Lf(e){return()=>(e=e*16807%2147483647)/2147483647}function _f(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Cn(t,128,128,Es);return r.wrapS=r.wrapT=Hn,r.generateMipmaps=!0,r.magFilter=Yt,r.minFilter=dn,r.needsUpdate=!0,r}const xi=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Nf({profile:e,weather:t,night:r,season:n,mapped:i,grain:a,haze:s,horizon:f,lightDir:c,join:o}){return new On({side:_s,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:c},sky:{value:r?new Ee(529970):new Ee(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${xi}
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
      }`})}function Vf(e,t,r,n){const i=e.material,a=e.material=i.clone();return a.blending=or,a.blendSrcAlpha=ar,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){i.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=t,s.uniforms.siteGrain=r,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function Tf({w:e,d:t,h:r,size:n,weather:i,night:a,grain:s,haze:f,time:c}){const o=new mt(new zn(n*14,n*14),new On({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:c,height:{value:r},size:{value:n},halfSize:{value:new Lt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${xi}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Wf({size:e,w:t,d:r,h:n,weather:i,random:a,time:s,renderer:f,night:c}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let m=0;m<u;m++){const x=m*l*3;h[x]=a()-.5,h[x+1]=a(),h[x+2]=a()-.5,o||h.copyWithin(x+3,x,x+3)}const d=new yt;d.setAttribute("position",new jn(h,3));const g=new On({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:c},size:{value:e},room:{value:new ot(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new ir(d,g):new rr(d,g);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function Hf(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+i*Math.cos(a)),f=Math.round(48+i*Math.sin(a)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+s+l)*4)}const r=new Cn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Yt,r.minFilter=dn,r.needsUpdate=!0,r}function Of({group:e,w:t,d:r,size:n,season:i,random:a,weather:s},f,c){const o=Ns.clamp(n*.5,10,19)+6.5,l=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new yn(new na(.64,1,1,6),new un({color:6508610}),g*9),m=new yn(new na(1,1,.085,16),new un({color:s==="snow"?14213869:6577746}),g),x=new yn(new zn,new un({map:c,alphaTest:.43,side:en}),g*99),b=new yn(new zn(5,5),new On({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);b.renderOrder=2,h.add(p,m,x,b);const v=new wa,M=new ot(0,1,0),y=new Ee,z=(S,w,k,A)=>{const P=k.clone().sub(w);v.position.lerpVectors(w,k,.5),v.scale.set(A,P.length(),A),v.quaternion.setFromUnitVectors(M,P.normalize()),v.updateMatrix(),p.setMatrixAt(S,v.matrix)};for(let S=0;S<g;S++){const w=d*((S+.38+a()*.24)/g-.5),k=a()*3.1,A=3.9+a()*2.7,P=new ot(w,0,k),U=i.leaves[(S+u+1)%i.leaves.length];v.position.set(w,.043,k),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),m.setMatrixAt(S,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(S,v.matrix),z(9*S,P,new ot(w,A*.93,k),A*.018);for(let j=0;j<9;j++){const R=j*2.4+w,B=.45+j*.062,E=A*(l?(1-B)*.29:(1-B)*.41),N=new ot(w+E*Math.cos(R),A*B,k+E*Math.sin(R));j<8&&z(9*S+j+1,new ot(w,A*(B-.21),k),N,A*.006);for(let L=0;L<11;L++){v.position.copy(N),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,L*1.76,a()-.5);const O=A*(.19+a()*.13)*(l?1.3-B*.84:1);v.scale.set(O,O*(l?.75:1),1),v.updateMatrix();const I=S*99+j*11+L;x.setMatrixAt(I,v.matrix),y.setHex(U).multiplyScalar(.69+a()*.46+B*.31),s==="snow"&&y.lerp(new Ee(15134450),L%3===0?.47:.12),x.setColorAt(I,y)}}}}}function Gf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:a,h:s,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||s||4,l=Math.max(i,a,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,g=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let m=null,x=0,b=null;function v(){b?.dispose(),b=null}function M(){if(!m)return;const{group:S,sky:w,original:k,lights:A,grain:P,foliage:U}=m;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),g&&(g.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:R,intensity:B}of A)j.color.copy(R),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),w?.dispose(),P.value.dispose(),U?.dispose(),m=null}function y(S){if(!m)return!1;const{animated:w,original:k,sky:A,sides:P}=m,U=b?.texture,j=U&&A&&!A.uniforms.strip.value;if(A&&(A.uniforms.photo.value=U||k.sky.map,A.uniforms.withPhoto.value=!!k.sky.map,A.uniforms.strip.value=!!U),r){const R=r.position,B=R.x-i/2,E=R.z-a/2,N=Math.hypot(B,R.y-o*.4,E);if(k.resetPaving&&!m.mapped&&(m.join.value=Math.min(.087,Math.abs(R.y)/(l*5.75))),n&&m.darkMap){const L=Ns.smoothstep(N/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*L)}e.fog.near=Math.max(l*.06,N-l*.89),e.fog.far=e.fog.near+m.range*Math.max(l,m.minSpan);for(const{line:L,side:O}of P)L.visible=R.y>o+9||(O?O*B:E)<Math.hypot(B,E)*.25}if(w){const R=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(R-x)/1e3)),x=R}return w||!!j}function z(S){if(M(),!S){b&&queueMicrotask(()=>{m||v()});return}const{weather:w="clear",night:k=!1,mapped:A=!1}=S,P=Object.hasOwn(Yo,w)?Yo[w]:Yo.clear,U=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,j=Lf(32873),R=(w==="rain"||w==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},E=[f,c].filter(Boolean).map(ce=>({light:ce,color:ce.color.clone(),intensity:ce.intensity})),N=f?f.position.clone().sub(f.target.position).normalize():new ot(.5,.8,-.3).normalize(),L=new An,O=[];L.name="site-atmosphere";const I={value:_f(j)},W={value:new Ee(Ws(w,k))},q=W.value.clone();if(!A&&w!=="fog"){const ce=k?w==="snow"?6385798:2635592:w==="rain"?5002847:w==="snow"?14017002:9145999;q.lerp(new Ee(ce),.89)}const te={value:0};!A&&w!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=Vf(h,te,I,w==="snow"));const ie={size:l,w:i,d:a,h:o,season:U,profile:P,weather:w,night:k,mapped:A,group:L,renderer:n,random:j,time:p,grain:I,haze:W,horizon:q,lightDir:N,join:te},ue=u?Nf(ie):null,Me=ue&&!k&&!A&&w!=="fog"&&w!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ms,S.season)?ms[S.season]:null;(b?.url||null)!==Me&&(v(),Me&&(b=Ef(Me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ve=A||Me?null:Hf(j),ae=S.data?.distantBuildings?.length?w==="clear"?91:104:42;m={original:B,group:L,sky:ue,mapped:A,darkMap:k&&A,grain:I,foliage:ve,lights:E,sides:O,join:te,range:P.range,animated:R,minSpan:w==="fog"?10:A?ae:17},u&&(u.material=ue),e.fog=new nr(q,0,l*P.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:w==="rain"?.73:1)),m.relight=()=>{f&&N.copy(f.position).sub(f.target.position).normalize();for(const{light:ce}of E)ce.intensity*=k?.52:P.sunlight,ce.color.lerp(new Ee(k?9418736:U.sun),k?1:.55)},m.relight(),d&&h.material.color.multiply(new Ee(k?11780828:w==="rain"?7702166:w==="cloudy"?14936303:16777215)),g&&(g.opacity*=k?.44:P.sunlight),ve&&Of(ie,O,ve);const ke=[];if(k){const ce=Math.max(9,Math.min(35,l*.86)),X=new Ta(16766639,ce*ce*3.42,ce*3.6,2);X.position.set(i*.72,o*1.45,-ce);const se=new Ta(9812976,ce*ce*1.9,ce*3.6,2);se.position.set(-ce*1.1,o*1.55,a*.91),A&&(X.position.set(i*.76+ce*.25,o*1.6,-ce*.8),se.position.set(-ce*.76,o*1.68,a+ce*.63),X.intensity*=1.58,se.intensity*=2.12),ke.push(X,se),L.add(X,se)}A&&(B.resetPaving=rf(e,n,w,k,ke)),(w==="rain"||w==="snow")&&L.add(Tf(ie)),(w==="rain"||w==="snow")&&L.add(Wf(ie)),L.traverse(ce=>{ce.userData.siteBackdrop=!0,ce.userData.__noGtao=!0}),e.add(L),x=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>m?.relight(),get grain(){return m?.grain.value},dispose(){M(),v()}}}function qf(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:Hs(t,r>=30||t>=420?"warehouse":"factory")}function Xf(e,t,r,n,i){const a=(o,l)=>-e(o,l);a.connected=!0;let s=-1/0,f=1/0;for(const o of t)for(let l=0;l<o.length;l++){const u=o.at(l-1),h=o[l];s=Math.max(s,-Mo(a,...u,...h)),i&&(f=Math.min(f,Mo(e,...u,...h)))}const c=i?Math.min(r,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):r;return Math.max(c,s-n+.23)}function Yf(e,t,r){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&r>=4e3&&t===8?Hs(r,"warehouse"):e.official?e.floors===2&&t===6&&r>=420?7.5:e.floors!==1||t!==3?t:r<100?4:r<400?5.5:7:t}const Ye=200;function Kf(e){if(e.length<180||e.length>2800||e.some(m=>m%Ye===0||m%Ye===Ye-1||m<Ye||m>=Ye*(Ye-1)))return null;let t;for(let m=0;m<90;m+=2){const x=m*Math.PI/180,b=Math.cos(x),v=Math.sin(x);let M=1/0,y=-1/0,z=1/0,S=-1/0;for(const P of e){const U=P%Ye+.5,j=Math.floor(P/Ye)+.5,R=U*b+j*v,B=j*b-U*v;M=Math.min(M,R),y=Math.max(y,R),z=Math.min(z,B),S=Math.max(S,B)}const w=y-M+1,k=S-z+1,A=w*k;(!t||A<t.area)&&(t={c:b,s:v,w,d:k,area:A,u:(M+y)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s:a,u:s,v:f}=t,c=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const m of e){const x=m%Ye+.5,b=Math.floor(m/Ye)+.5;c[Math.floor(x*i+b*a-s+r/2)]++,o[Math.floor(b*i-x*a-f+n/2)]++}function l(m,x){let b=0,v=m.length;for(;b<v&&m[b]<x*.55;)b++;for(;v>b&&m[v-1]<x*.55;)v--;return[b,v]}const[u,h]=l(c,n),[d,g]=l(o,r);if(h-u<9||g-d<9||(h-u)*(g-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+g-n)/2,t.w=h-u,t.d=g-d;for(const m of e){const x=m%Ye+.5,b=Math.floor(m/Ye)+.5;Math.abs(x*i+b*a-t.u)<=t.w/2&&Math.abs(b*i-x*a-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function $f(e,t=[0,0]){if(e?.length!==4*Ye*Ye)return[];const r=new Uint8Array(Ye*Ye),n=[];for(let i=0;i<r.length;i++){const a=i*4,s=e[a],f=e[a+1],c=e[a+2];e[a+3]===255&&s>=122&&f>=135&&c>=135&&f>=s-8&&c>=f-12&&c-s<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let g=function(M,y){const[z,S]=d(M,y);if(z<0||S<0||z>=Ye||S>=Ye)return NaN;const w=(Math.floor(S)*Ye+Math.floor(z))*4;return e[w+3]===255?(e[w]+e[w+1]+e[w+2])/3:NaN};if(!r[i])continue;r[i]=0;const a=[i];for(let M=0;M<a.length;M++){const y=a[M];for(const z of[y-Ye,y+Ye,y-1,y+1])!r[z]||Math.abs(y%Ye-z%Ye)>1||(r[z]=0,a.push(z))}const s=Kf(a);if(!s)continue;const{c:f,s:c,w:o,d:l,u,v:h}=s,d=(M,y)=>[(u+M)*f-(h+y)*c,(u+M)*c+(h+y)*f];let p=0,m=0;for(const M of[-1,1])for(const y of[!0,!1]){let z=0,S=0;for(let w=-5;w<=5;w++){const k=U=>y?g(M*(o/2+U),l*w/13):g(o*w/13,M*(l/2+U)),A=k(-2),P=k(2);A-P>30&&z++,P<90&&A-P>55&&S++}z>=8&&p++,S>=7&&m++}if(p<3||!m)continue;const x=(M,y)=>{const[z,S]=d(M,y);return[t[0]+z-Ye/2,t[1]+Ye/2-S]},b=(o-1)/2,v=(l-1)/2;n.push({area:a.length,points:[x(-b,-v),x(b,-v),x(b,v),x(-b,v)],c:f,s:c,l:b,h:v,centre:x(0,0)})}return n}function Zf(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:a,points:s,c:f,s:c,l:o,h:l,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*l<180||!t.buildings.some(m=>m.industrial===!0&&m.points?.length&&Te(m,[u,h],!0)<6400))continue;const d=([m,x])=>[(m-u)*f-(x-h)*c,(m-u)*c+(x-h)*f];if(i.some(m=>m.points?.length&&Sn(m.points.map(d),o*2,l*2))||(t.full?.roads||t.roads).some(m=>{const x=ho(m)+.5;return m.points.some((b,v)=>v&&zo(d(m.points[v-1]),d(b),o+x,l+x))}))continue;const g=mr(s,[],a);if(g<=3)continue;const p={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Jf(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Ye;const i=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:c}=e;i.drawImage(e.texture.image,a-r[0]+Ye/2,r[1]-s+Ye/2,f-a,s-c);const o=$f(i.getImageData(0,0,Ye,Ye).data,r);return Zf(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function gs(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(bt(e.points))/2}}function Qf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(gs),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const a=gs(i);if(!(a.area>0))continue;let s=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const c=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(c<.65*o))try{const u=Gn.intersection([i.points],[f.block.points]).reduce((h,[d,...g])=>h+Math.abs(bt(d))/2-g.reduce((p,m)=>p+Math.abs(bt(m))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&t(s)&&n.add(i)}return n}function bi(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&t===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,d]=e[u],g=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((g[0]-h)*(p[0]-h)+(g[1]-d)*(p[1]-d))>f*a[u]*a[(u+3)%4])return null}const c=a[0]<a[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,r*(t>=9?.3:.28),a[c]*l)}}function eo(e,t,r){let n=!1;for(let i=0,a=e.length-1;i<e.length;a=i++){const[s,f]=e[i],[c,o]=e[a];f>r!=o>r&&t<(c-s)*(r-f)/(o-f)+s&&(n=!n)}return n}function eu(e,t,r,n){const i=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[e,Math.max(0,Math.min(255,t-i)),Math.max(0,Math.min(255,r-(i-a)))]}function Ko(e){if(!e.length)return 0;const t=e.slice().sort((n,i)=>n-i),r=t.length>>1;return t.length%2?t[r]:(t[r-1]+t[r])/2}function vs(e){if(e.length<5)return e;const t=e.map(i=>i.l).sort((i,a)=>i-a),r=t[Math.floor(t.length*.2)],n=e.filter(i=>i.l>=r);return n.length>=5?n:e}function xs(e){return new Ee().setRGB(Ko(e.map(t=>t.r))/255,Ko(e.map(t=>t.g))/255,Ko(e.map(t=>t.b))/255,"srgb")}function tu(e,t,r,n,i){if(!eo(e,r,n)||t.some(a=>eo(a,r,n)))return 0;if(!(i>0))return 2;for(const[a,s]of[[i,0],[-i,0],[0,i],[0,-i]])if(!eo(e,r+a,n+s)||t.some(f=>eo(f,r+a,n+s)))return 1;return 2}function nu({points:e,holes:t=[]},r,n=[0,0]){let i=1/0,a=-1/0,s=1/0,f=-1/0;for(const[w,k]of e)i=Math.min(i,w),a=Math.max(a,w),s=Math.min(s,k),f=Math.max(f,k);const c=Math.min(Math.max(a-i,0),Math.max(f-s,0)),o=Math.min(1.2,Math.max(.35,c*.12)),l=[],u=[],h=[];let d=0,g=0,p=0,m=0,x=0,b=0,v=0,M=0,y;for(let w=1;w<8;w++)for(let k=1;k<8;k++){const A=i+(a-i)*w/8,P=s+(f-s)*k/8,U=tu(e,t,A,P,o);if(!U)continue;d++;const j=w>=3&&w<=5&&k>=3&&k<=5;j&&g++;const R=r(A,P);if(!R)continue;const[B,E,N]=eu(R[0],R[1],R[2],n),L={r:B,g:E,b:N,l:.2126*B+.7152*E+.0722*N};if(E>B*1.2&&E>N*1.2){j&&p++,m++,x+=B,b+=E,v+=N,M+=B*B+E*E+N*N,h.push(L),ArrayBuffer.isView(R)&&(y??=new Map,y.has(R.buffer)||y.set(R.buffer,new Set),y.get(R.buffer).add(R.byteOffset));continue}(U===2?l:u).push(L)}if(m>=16&&m>=.82*d&&g>=4&&p>=.75*g&&(!y||[...y.values()].some(w=>w.size>=12))){const w=x/m,k=b/m,A=v/m;if(M/m-w*w-k*k-A*A<=432)return xs(vs(h))}const z=l.length>=5?l:l.concat(u),S=vs(z);return S.length<5?null:xs(S)}function bs(e){if(!e)return null;try{return ou(e)}catch{return null}}function ou({texture:e,west:t,east:r,north:n,south:i}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function au(e,t,r=[0,0]){let n;if(t){const i=bs(t.near),a=bs(t.far);(i||a)&&(n=(s,f)=>i?.(s,f)??a?.(s,f))}for(const i of e){if(i.far)continue;const a=i.mesh.geometry.attributes.color;for(const s of i.parts){if(!s.roof)continue;const{block:f,end:c,original:o}=s.roof,l=n&&nu(f,n,r),u=l?o.clone().lerp(l,.87):o;for(let h=s.start;h<c;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function su([e,t,r,n],i,a,s){const f=(g,p)=>Math.hypot(p[0]-g[0],p[2]-g[2]),c=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(g,p,m,x,b)=>[g[0]+m*(p[0]-g[0]),g[1]+x,g[2]+m*(p[2]-g[2]),b,m*o,-3,g[6]],d=[];for(let g=0;g<o;g++){const p=(g+.5)/o,m=h(e,t,p,0,0),x=h(n,r,p,0,l);let b,v;for(let M=0;M<=u;M++){const y=(g+M/u)/o,z=i*(1-(2*M/u-1)**2),S=h(e,t,y,z,0),w=h(n,r,y,z,l);M&&(a(b,S,w,v),d.push([b,m,S],[v,w,x])),b=S,v=w}}s(d)}function iu(e,t,r,n){const i=[],a=new Set;if(!t?.length)return a;for(const s of e){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const c=bi(f,Ce.greenhouse,s.height,!0);if(!c)continue;const[o,l]=f[c.i],[u,h]=f[(c.i+1)%4],[d,g]=f[(c.i+3)%4],[p,m]=f[(c.i+2)%4],x=(Math.hypot(u-o,h-l)+Math.hypot(p-d,m-g))/2,b=(d-o+p-u)/2,v=(g-l+m-h)/2,M=Math.hypot(b,v);if(x<4||x>10||M<16||M<2.8*x||r?.some(S=>f.some(w=>Te(S,w,!0)===0))||Qs(s,s.height,t)!==Ce.barn)continue;const[y,z]=f.reduce(([S,w],[k,A])=>[S+k/4,w+A/4],[0,0]);i.push({block:s,cx:y,cy:z,w:x,l:M,dx:b/M,dy:v/M})}for(const s of i){let f,c;for(const o of i){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const l=o.cx-s.cx,u=o.cy-s.cy,h=l*s.dy-u*s.dx,d=Math.abs(h)-(o.w+s.w)/2;d<-.1||d>4||Math.abs(l*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:c=o)}if(f&&c)for(const o of[f,s,c])a.add(o.block)}return a}function ru(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const a=e.at(i-1),s=e[i],f=s[0]-a[0],c=s[1]-a[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(a[0]+s[0])/2,d=(a[1]+s[1])/2,g=p=>{p<r&&(r=p,n={a,b:s,i,x:h,z:d,nx:l,nz:u,width:o})};g(200-Math.min(o,100));for(const[p,m,x,b,v]of t){if(Math.abs(h-p)>80+Math.abs(x)||Math.abs(d-m)>80+Math.abs(b))continue;const M=Math.min(1,Math.max(0,((h-p)*x+(d-m)*b)*v)),y=p+M*x-h,z=m+M*b-d,S=Math.hypot(y,z),w=(l*y+u*z)/S;S<70&&w>.45&&g(S+14*(1-w)-Math.min(20,o)*.28)}}return n}function lu(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let a=1;a<i.length;a++){const[s,f]=i[a-1],c=i[a][0]-s,o=i[a][1]-f,l=c*c+o*o;if(l>.01&&r.push([s,f,c,o,1/l]),r.length>=1200)return r}}return r}const ft=[255,255,255],to=[32,34,39],ys=[102,46,145],cu=[155,203,58],cn=[11,66,130],Ot=[255,194,23],fu=[0,109,86],$o=[203,39,47],uu=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,ft,ys,1.05,[[0,.16,ys],[.84,.16,cu]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],ft,1.02,[[0,.1,cn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,ft,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,fu],[.67,.26,$o]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,to,Ot,1,[[.89,.11,Ot]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Ot,cn,1.08,[[0,.15,cn],[.85,.15,cn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,$o,ft,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Ot,ft,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,cn,ft,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,to,Ot,1,[[.86,.14,Ot]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],ft,1,[[.88,.12,$o]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,to,Ot,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,to,ft,1.08,[[.93,.07,Ot]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],ft,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],ft,1.12,[[0,.12,Ot]],"left"],["bank",/^신한은행/,[18,75,173],ft,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],ft,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],ft,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,ft,cn,1,[[0,.085,cn]],"center"]],ws=e=>"rgb("+e.join(",")+")";function hu(e,t){for(const[r,n,i,a,s,f,c]of uu){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:a,height:s,stripes:f,layout:c}}}function du(e,t,r,n){const{title:i,branch:a,board:s,letter:f,stripes:c,layout:o}=t,l=(p,m,x,b,v)=>{e.fillStyle=ws(p),e.fillRect(m,x,b,v)};l(s,0,0,r,n);for(const[p,m,x]of c)l(x,0,n*p,r,n*m);const u=o==="left",h=o==="plate",d=a?.54:h?.79:.84,g=u?r*.08:a?r*.36:r*.5;h&&l(ft,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=ws(f),e.fillText(i,g,n*.51,r*d),a&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(a,r*.89,n*.54,r*.245))}function Ms(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function pu({a:e,b:t,nx:r,nz:n,height:i,levels:a,base:s=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const g of c){const{name:p,kind:m,floor:x=1}=g;if(!Number.isInteger(x)||x<1||x>a||typeof p!="string"||!p.trim())continue;d.has(x)||d.set(x,new Map);let b=1/0;if(o&&g.point?.every(Number.isFinite)){const[v,M]=o(g.point);b=(v-e[0])*n-(M-e[1])*r}d.get(x).set(p,{name:p,kind:m,along:b})}for(const[g,p]of d){const m=g>1,x=.86*u/p.size;let b=0;const v=[...p.values()];o&&v.sort((M,y)=>M.along-y.along||M.name.localeCompare(y.name,"ko"));for(const{name:M,kind:y}of v){const z=m?null:hu(M,y),S=m?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),w=s+(m?(g-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(b+++.5)/p.size;l.push({profile:z,owner:f,name:M,kind:y,glass:m,nx:r,nz:n,y:w,h:S,w:x*.96,x:e[0]+(t[0]-e[0])*k+r*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function mu(e,{profile:t,name:r,kind:n,glass:i,w:a,h:s},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/a,l/s),t){du(e,t,a,s),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&a>2*s?s:0;i||(e.fillStyle=Ms(n),e.fillRect(0,0,a,s),e.fillStyle="#ffffff25",e.fillRect(0,0,a,.06*s),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,s),e.font="bold "+.75*s+"px sans-serif",e.fillStyle=Ms(n),e.fillText("약",u/2,s/2)));const h=(a-u)*.89,d=(a+u)/2;e.font="bold "+.68*s+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=s*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,s/2,h)),e.fillText(r,d,s/2,h),e.restore()}const no=()=>{};function gu(e,t){if(!globalThis.document||!t?.length)return no;const r=[];for(const v of t)v.shops?.length&&pu(v,r);if(!r.length)return no;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/i),s=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/a));if(f<10)return no;n.width=i*s,n.height=a*f;const c=n.getContext("2d");if(!c)return no;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];r.forEach((v,M)=>{const{x:y,y:z,z:S,nx:w,nz:k,w:A,h:P}=v,U=M%i*s+3,j=Math.floor(M/i)*f+3;mu(c,v,U,j,s-6,f-6);for(const[B,E]of[[0,0],[1,0],[1,1],[0,1]]){const N=(B-.5)*A;o.push(y+k*N,z+(E-.5)*P,S-w*N),l.push((U+(e.scale.x<0?1-B:B)*(s-6))/n.width,1-(j+(1-E)*(f-6))/n.height)}const R=M*4;u.push(R,R+1,R+2,R,R+2,R+3)});const h=new yt;h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(l,2)),h.setIndex(u);const d=new Co(n);d.colorSpace=Ao,d.anisotropy=4;const g=new ba({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new mt(h,g);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let m=!1;function x(){if(m)return;let v=0;const M=h.index;for(let y=0;y<r.length;y++)r[y].owner?.mesh?.visible!==!1&&(M.array.set(u.slice(y*6,y*6+6),v),v+=6);M.needsUpdate=!0,h.setDrawRange(0,v),p.visible=v>0}x();function b(){m||(m=!0,e.remove(p),h.dispose(),g.dispose(),d.dispose())}return b.sync=x,b}function vu(e,t,r,n,i,a,s){const f=i-r,c=s-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,g=h-l,p=f*g-c*d;if(Math.abs(p)>1e-8){const m=((o-r)*g-(l-n)*d)/p;if(m>0&&m<1&&1.2+m*(a-1.2)<t+.25){const x=((o-r)*c-(l-n)*f)/p;if(x>=0&&x<=1)return!0}}o=u,l=h}return!1}function ks({mesh:e,parts:t},r,n,i,a,s){let f=!1,c=0;for(const h of t){const d=s||!r.some(([g,p])=>h.rings.some(m=>vu(m,h.H,g,p,n,i,a)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new jn(d,1).setUsage(lr))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const Ss=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function xu(e){const t=new Map,r=[];function n(i,a,s){const f=i,c=a==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=a==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new Co(o);d.colorSpace=Ao,d.anisotropy=4;const g=new ba({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,g),Ss.has(a)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const m=a==="ipark2021"?500/p.naturalWidth:1.14,x=p.naturalWidth*m,b=p.naturalHeight*m;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-x/2,-b/2,x,b),c){const v=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>v,g.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},g.needsUpdate=!0}g.userData.mark=a,d.needsUpdate=!0,e?.()},p.src=Ss.get(a),g.addEventListener("dispose",()=>{p.onload=null})}return g}return{add(i,a,s,f,c,o,l,u,h){if(!globalThis.document||!s)return;const d=Math.hypot(o,l);if(wo(d)<6)return;const g=h?.mark,p=n(s,g,h?.inverse);if(!p)return;const m=g==="ipark2021"?4:g==="raemian2021"?.75:.25,x=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(d*(2-2*x-.09),m===4?2.3:g?7.6:9.6,(u-b-.55)*2/m);if(v<=0)return;const M=new mt(new zn(v,v*m),p);M.name="단지 외벽 · "+s,M.userData.siteBackdrop=M.userData.__noGtao=!0,M.position.set(f+o*x-l*.07/d,b+(a.base||0),c+l*x+o*.07/d),M.rotation.y=-Math.atan2(l,o),M.scale.x=-1,r.push({owner:a,mesh:M}),i.add(M)},show(i){for(const{mesh:a,owner:s}of r)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const bu=900,oo=.72,zs=12;function yu(e){const t=e.length,r=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,i=1;const a=[];for(let f=0;f<t;f++){const c=r.at(f-1),o=r[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,h)),a.push([u,h]);for(const d of r){if(d===c||d===o)continue;const g=o.x-d.x,p=o.z-d.z,m=Math.max(0,Math.min(d.l,g*d.dx+p*d.dz));n=Math.min(n,Math.hypot(g-m*d.dx,p-m*d.dz))}}const s=Math.min(.26,.41*n/i);return s>=.075?{edges:r,inner:a.map(([f,c],o)=>[r[o].x+s*f,r[o].z+s*c])}:null}function wu(e){const t=e.reduce((s,f)=>s+f.x,0)/e.length,r=e.reduce((s,f)=>s+f.z,0)/e.length;let n=null,i=-1/0;function a(s,f){let c=!1,o=1/0;for(const u of e){const h=s-u.x,d=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,d-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(s-t,f-r);c&&o>4.16&&l>i+1e-6&&(i=l,n=[s,f])}a(t,r);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function Mu({ring:e,H:t,U:r,V:n,shell:i,roof:a,quad:s,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=yu(e);if(!l)return null;const{inner:u,edges:h}=l,d=a.clone().multiplyScalar(.52),g=i.clone().multiplyScalar(1.09),p=([w,k])=>{const A=w-e[0][0],P=k-e[0][1];return[w,t+oo,k,(A*r+P*n)/4,(-A*n+P*r)/4,-1]},m=([w,k],A)=>[w,t+A,k];for(let w=0,k=c-1;w<c;k=w++)s(p(e[k]),p(e[w]),p(u[w]),p(u[k]),g),s(m(u[w],0),m(u[k],0),m(u[k],oo),m(u[w],oo),d);const x={rise:oo,quads:o};if(t<24||f-o<zs)return x;const b=wu(h);if(!b)return x;const v=(w,k,A,P=!1)=>[b[0]+w*r-k*n,t+A,b[1]+w*n+k*r,w/3,k/3,P?-1:0],M=(w,k,A=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([P,U])=>v(P*(2.45+k),U*(1.65+k),w,A)),y=M(.035,0),z=M(1.93,0),S=M(2.12,.09);s(...M(.035,.29),d);for(let w=0,k=3;w<4;k=w++)s(y[k],y[w],z[w],z[k],i),s(z[k],z[w],S[w],S[k],d);s(...M(2.12,.09,!0),g);for(const w of[-1.68,1.68])s(v(-1.5,w,.93),v(-.1,w,.93),v(-.1,w,1.52),v(-1.5,w,1.52),d);return x.quads+=zs,x}const yi=new Set(["trunk","primary","secondary","tertiary"]),ku=new Set(["minor","residential","unclassified","service"]),Su=new Set(["minor","residential","unclassified"]),zu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),Cu=new Set(["school","university","college","kindergarten","civic","government","public"]),Au=new Set(["school","kindergarten","hospital","civic"]),ju=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,Uo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),qt=e=>!!e&&e!=="no"&&e!=="0",Bo=e=>qt(e.bridge)||qt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Pu(e){const t=yi.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!qt(e.motorroad);return(t||ku.has(e.roadClass))&&!qt(e.ramp)&&!qt(e.motorroad)&&!Bo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Cs(e){return!e?.roadClass||qt(e.ramp)||qt(e.motorroad)||Bo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!yi.has(e.roadClass)&&!Su.has(e.roadClass)?!1:ri(e).centerline}function Uu(e){return zu.has(e?.roadClass)&&!qt(e.ramp)&&!qt(e.motorroad)&&!Bo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Bu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Bo(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(Uo))return;const n=r.map(t),[i,a]=n[0],[s,f]=n.at(-1),c=Math.hypot(s-i,f-a);if(!Number.isFinite(c)||c<2||c>74)return;const o=(s-i)/c,l=(f-a)/c;let u=0;for(const[h,d]of n){const g=(h-i)*o+(d-a)*l;if(g<u-.06||Math.abs((h-i)*l-(d-a)*o)>.62)return;u=g}return{x:i,z:a,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function ga(e,t,r=Pu){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(Uo))continue;const a=i.points.map(t),s=i.width/2,f=ai(a,s+.45),c=[];let o=0;for(let l=1;l<a.length;l++){const[u,h]=a[l-1],[d,g]=a[l],p=Math.hypot(d-u,g-h);if(!Number.isFinite(p)||p<.01)continue;const m=(d-u)/p,x=(g-h)/p,b={x:u,z:h,dx:m,dz:x,len:p,start:o,r:s,line:i,edges:c,p:f[l-1],q:f[l]};c.push(b),n.push(b),o+=p}}return n}function Ru(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,s=e.z-n.z,f=(s*e.dx-a*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const c=(s*n.dx-a*n.dz)/i,o=c*Math.abs(i),l=(e.length-c)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:l)-.12),g=Math.min(h,(i>0?l:o)-.12);g-d<2||r.push({e:n,at:u,s:c,lo:d,hi:g,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function wi(e,{e:t,at:r,lo:n,hi:i,skew:a},s,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,g=[];let p=1/0,m=-1/0;for(let x=0;x<u;x++){const b=n+x*h+d,v=n+(x+1)*h-d,M=r+(b+v)*a*.5,y=e.kind===1?(v-b)*a*.5:0;for(const[z,S]of l){const w=M+z,k=M+S,A=w-Math.abs(y),P=k+Math.abs(y);if(p=Math.min(p,A),m=Math.max(m,P),A<0||P>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=P)break;if(U.start+U.len<=A)continue;if(U.dx*t.dx+U.dz*t.dz<.955||g.length>=c)return;const j=(B,E)=>{const N=Math.min(1,Math.max(0,(B-U.start)/U.len)),L=(U.p?.[0]??U.dz)*(1-N)+(U.q?.[0]??U.dz)*N,O=(U.p?.[1]??-U.dx)*(1-N)+(U.q?.[1]??-U.dx)*N;return[U.x+U.dx*U.len*N+E*L,.132,U.z+U.dz*U.len*N+E*O]},R=[j(w+y,v),j(w-y,b),j(k-y,b),j(k+y,v)];if(![0,2].some(B=>R.every(E=>E[B]>(B===0?s:f)/2+.35)||R.every(E=>E[B]<-(B===0?s:f)/2-.35)))return;g.push(R)}}}return g.length?{pieces:g,start:p,end:m}:null}function Zo(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function As(e,t){if(!Array.isArray(e)||e.length<3||!e.every(Uo))return null;let r=0,n=0;for(const i of e){const[a,s]=t(i);r+=a,n+=s}return[r/e.length,n/e.length]}function Fu(e,t,r,n,i,a,s,f,c){const o=ga(e,t,Cs);if(!o.length||s.length>=f)return;const l=ga(e,t,Uu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,v,M){if(s.length>=f||v<2.4||v>b.total-2.4)return!1;const y=i.get(b.line)||[];if(y.some(([W,q])=>v>W-M&&v<q+M))return!1;const z=b.edges.find(W=>v>=W.start&&v<=W.start+W.len);if(!z||z.r<2.75)return!1;const S=v-z.start,w=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(W=>{const q=Math.hypot(W[0]-w,W[1]-k),te=W.length>=4?Math.abs(W[2]*z.dx+W[3]*z.dz)>.7:!0;return q<(te?10.5:4.8)}))return!1;const A=-z.dz,P=z.dx,U=z.r+1.2,j=w-A*U,R=k-P*U,B=w+A*U,E=k+P*U;if(zo([j,R],[B,E],r/2+.45,n/2+.45))return!1;for(const W of l){if(W.line===b.line)continue;const q=(W.r+1.05)**2;if(Zo(W,w,k)<q||Zo(W,w-A*(z.r*.7),k-P*(z.r*.7))<q||Zo(W,w+A*(z.r*.7),k+P*(z.r*.7))<q)return!1}const N={x:j,z:R,dx:A,dz:P,length:U*2,kind:2,half:1.65},L=z.r-.42;if(L*2<2)return!1;const O={e:z,at:v,s:U,lo:-L,hi:L,skew:0},I=wi(N,O,r,n,f-s.length);return!I||y.some(([W,q])=>W<I.end+.1&&q>I.start-.1)?!1:(y.push([I.start-.1,I.end+.1]),i.set(b.line,y),c.push([w,k,z.dx,z.dz]),a&&Ys(a,N,O),s.push(...I.pieces),!0)}function g(b,v,M){let y=1/0,z=0;for(const S of b.edges){const w=Math.max(0,Math.min(S.len,(v-S.x)*S.dx+(M-S.z)*S.dz)),k=(S.x+S.dx*w-v)**2+(S.z+S.dz*w-M)**2;k<y&&(y=k,z=S.start+w)}return{dist:Math.sqrt(y),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!Cu.has(b?.building))continue;const v=As(b.points,t);v&&p.push(v)}for(const b of e.places||[])Uo(b?.point)&&(b.category?Au.has(b.category):ju.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of p){if(s.length>=f)break;let M=null,y=null;for(const z of h){const S=g(z,b,v);S.dist<=48&&(!y||S.dist<y.dist)&&(M=z,y=S)}if(M){for(const z of[0,-5.5,5.5,-11,11])if(d(M,y.station+z,26))break}}const m=[];for(const b of h)for(const v of b.edges)for(const M of l){if(M.line===b.line||!Cs(M.line))continue;const y=v.dx*M.dz-v.dz*M.dx,z=Math.abs(y);if(z<.34)continue;const S=M.x-v.x,w=M.z-v.z,k=(S*M.dz-w*M.dx)/y,A=(S*v.dz-w*v.dx)/y;if(k<-M.r*.85||k>v.len+M.r*.85||A<-v.r*.85||A>M.len+v.r*.85)continue;const P=v.start+Math.max(0,Math.min(v.len,k)),U=v.x+v.dx*Math.max(0,Math.min(v.len,k)),j=v.z+v.dz*Math.max(0,Math.min(v.len,k));if(m.some(I=>I.chain===b&&Math.abs(I.at-P)<22))continue;const R=Math.abs(v.dx*M.dx+v.dz*M.dz),B=(M.r+v.r*R)/z+3.4,E=M.start+A,N=M.edges.at(-1).start+M.edges.at(-1).len-E,L=E>v.r+8&&N>v.r+8&&M.edges.every(I=>I.start+I.len<=E-v.r-8||I.start>=E+v.r+8||M.dx*I.dx+M.dz*I.dz>.995),O=v.r>=4.25&&M.r>=3.75&&P>B+8&&b.total-P>B+8&&L;m.push({chain:b,at:P,ix:U,iz:j,setback:B,fourWay:O,d2:U*U+j*j})}m.sort((b,v)=>b.d2-v.d2);for(const b of m){if(s.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(y=>{const z=b.chain.edges.find(k=>y>=k.start&&y<=k.start+k.len),S=z?z.x+z.dx*(y-z.start):b.ix,w=z?z.z+z.dz*(y-z.start):b.iz;return{st:y,d2:S*S+w*w}}).sort((y,z)=>y.d2-z.d2);let M=0;for(const{st:y}of v)if(d(b.chain,y,24)&&(M++,!b.fourWay||M>=2))break}const x=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const v=As(b.points,t);v&&h.some(M=>g(M,v[0],v[1]).dist<=45)&&x.push(v)}if(x.length>=5){const b=new Uint8Array(x.length),v=[];for(let M=0;M<x.length;M++){if(b[M])continue;const y=[x[M]];b[M]=1;for(let z=M+1;z<x.length;z++)!b[z]&&Math.hypot(x[z][0]-x[M][0],x[z][1]-x[M][1])<=38&&(b[z]=1,y.push(x[z]));if(y.length>=5){const z=y.reduce((w,k)=>w+k[0],0)/y.length,S=y.reduce((w,k)=>w+k[1],0)/y.length;v.push([z,S])}}v.sort((M,y)=>M[0]*M[0]+M[1]*M[1]-y[0]*y[0]-y[1]*y[1]);for(const[M,y]of v){if(s.length>=f)break;let z=null,S=null;for(const w of h){const k=g(w,M,y);k.dist<=45&&(!S||k.dist<S.dist)&&(z=w,S=k)}if(z){for(const w of[0,-6,6,-12,12])if(d(z,S.station+w,38))break}}}}function Iu(e,t,r,n,i=new Map,a){if(!e?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=ga(e,t);if(l.length){let u=18e4;const h=new Map;for(const g of e.crossings){const p=Bu(g,t);if(!p)continue;const m=p.x+p.dx*p.length,x=p.z+p.dz*p.length;if(zo([p.x,p.z],[m,x],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),m.toFixed(3)+","+x.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+m,p.z+x)/2,h.set(b,p))}const d=[...h.values()].sort((g,p)=>g.distance-p.distance||p.kind-g.kind);for(const g of d.slice(0,192)){if((u-=l.length)<0||f.length>=s)break;for(const p of Ru(g,l)){const m=p.e.line,x=c.get(m)||[];if((u-=p.e.edges.length*(g.kind===1?2:Math.ceil(p.e.r*2.3)*(g.kind===3?2:1)))<0)break;const b=wi(g,p,r,n,s-f.length);if(!b||x.some(([M,y])=>M<b.end+.1&&y>b.start-.1))continue;x.push([b.start-.1,b.end+.1]),c.set(m,x);const v=p.at-p.e.start;o.push([p.e.x+p.e.dx*v,p.e.z+p.e.dz*v,p.e.dx,p.e.dz]),a&&Ys(a,g,p),f.push(...b.pieces)}}}}Fu(e,t,r,n,c,a,f,s,o);for(const[l,u]of c)i.set(l,[...i.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Du=new Ee(5398890),Eu=new Ee(12502728),Jo=new Ee(3752776),ao=.12,bn=.24,so=.31;function Lu(e,t,r,n,i,a=Du){const s=[];for(const[h,d]of e){const g=s.at(-1);if(!g){s.push({x:h,z:d,along:0});continue}const p=h-g.x,m=d-g.z,x=Math.hypot(p,m);x<.01||(g.n=[m/x,-p/x],s.push({x:h,z:d,along:g.along+x}))}if(s.length<2)return;const f=s.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<s.length;h++){const d=s[h],g=s[h-1]?.n||d.n,p=d.n||g,m=g[0]*p[0]+g[1]*p[1];d.nx=m<-.5?p[0]:(g[0]+p[0])/(1+m),d.nz=m<-.5?p[1]:(g[1]+p[1])/(1+m),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(l.reverse()),H:bn});for(let h=1;h<s.length;h++){const d=s[h-1],g=s[h],p=g.along-d.along,m=(b,v,M,y=0,z=0)=>{const S=(b-d.along)/p,w=Math.max(0,Math.min(1,b/c,(f-b)/c));return[d.x+(g.x-d.x)*S+v*(d.nx+(g.nx-d.nx)*S),M===0?0:ao+(M-ao)*w,d.z+(g.z-d.z)*S+v*(d.nz+(g.nz-d.nz)*S),v,b,y,z]},x=b=>n(m(b,-u,ao),m(b,u,ao),m(b,u,0),m(b,-u,0),Jo);h===1&&x(0),h===s.length-1&&x(f);for(const[b,v,M]of oi(r,d.along,p)){let y=d.along+b*p;const z=d.along+v*p;for(const S of[c,f-c,z])if(!(S<=y||S>z)){n(m(y,t,bn,t,M),m(y,-t,bn,t,M),m(S,-t,bn,t,M),m(S,t,bn,t,M),a);for(const w of[-1,1]){const k=(A,P,U,j,R)=>n(m(y,A*w,P),m(S,A*w,P),m(S,U*w,j),m(y,U*w,j),R);k(t,bn,t+.12,so,Jo),k(t+.12,so,u,so,Eu),k(u,so,u,0,Jo)}y=S}}}}const _u=`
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
`;function Nu(){const e=new un({side:en}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+_u)},e}function js(e,t,r){if(!e.length)return null;const n=[],i=[];let a=0,s=0;function f(h,d,g){for(const p of[h,d,g])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function c(h,d,g,p){f(h,d,g),f(g,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:g,kind:p,height:m,agri:x,stone:b,residential:v,dropA:M,dropB:y,side:z,normalA:S,normalB:w,bands:k,backLimit:A}of e){let ue=function(X,se,H,ne,G,Se){const be=Ue=>[[-H,ne],[-H,G],[H,G],[H,ne]].map(([Re,Ie])=>{const Be=ie(Ue,Re,Ie);return Be[6]=Se,Be}),Ae=be(X),ye=be(se);for(let Ue=0;Ue<4;Ue++){const Re=(Ue+1)%4;c(Ae[Ue],Ae[Re],ye[Re],ye[Ue])}c(...Ae),c(...ye.reverse())},ce=function(X){O?O!==2&&c(...X):(c(X[0],X[1],X[3],X[6]),f(X[1],X[2],X[3]),c(X[3],X[4],X[5],X[6]))};const[P,U]=t(h),[j,R]=t(d),B=Math.hypot(j-P,R-U),E=(j-P)/B,N=(R-U)/B,L=g*.5,O=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],I=O===2?x?-(m??1.5):m??1.31:L,W=X=>{if(!X)return[-N,E];const se=t(X);return[se[0]-o[0],se[1]-o[1]]},q=W(S),te=W(w),ie=(X,se,H)=>{const ne=X/B,G=q[0]*(1-ne)+te[0]*ne,Se=q[1]*(1-ne)+te[1]*ne;return[P+E*X+G*se,H,U+N*X+Se*se,X,O?H:se*z,I,O]};if(O?s+=B:a+=B,p==="guardrail"){const X=Math.max(1,Math.ceil(B/5));for(let se=0;se<X;se++)ue(B*se/X,B*(se+1)/X,.065,.45,.77,7);for(let se=.2;se<B;se+=2.5)ue(Math.max(0,se-.065),Math.min(B,se+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const X=m??2,se=r?Math.min(1.65,Math.max(1.05,X*.45)):X,H=r?-1.25:-.45,ne=Math.max(1,Math.ceil(B/4));for(let G=0;G<ne;G++){const Se=B*G/ne,be=B*(G+1)/ne;if(b){ue(Se,be,.24,H,se,10);continue}ue(Se,be,.15,H,se,8),ue(Se,be,.175,se,se+.08,9)}continue}if(p==="block"){const X=m??1.18;if(ue(0,B,.105,0,X,4),ue(0,B,.125,X,X+.06,6),X>=1.3&&B>=2.4){const se=Math.max(1,Math.round(B/3.2));for(let H=0;H<=se;H++){const ne=.18+(B-.36)*H/se;ue(ne-.16,ne+.16,.16,0,X+.12,5),ue(ne-.19,ne+.19,.19,X+.12,X+.18,6)}}continue}if(v){const X=p==="hedge",se=m!=null?m-.085:X?1.1:p==="wall"?1.44:1.03;if(ue(0,B,X?.23:.135,0,se,4),ue(0,B,X?.27:.175,se,se+.085,6),m==null&&B>=.5){const H=Math.max(1,Math.round((B-.5)/4.2));for(let ne=0;ne<=H;ne++){const G=.25+(B-.5)*ne/H;if(ne&&B<1.05)break;ue(G-.206,G+.206,.206,0,se+.24,5),ue(G-.245,G+.245,.245,se+.24,se+.34,6)}}if(!X)continue}const Me=k?.length?fl(k,B):null,ve=X=>{const se=p==="hedge",H=p==="fence",ne=Math.min(1,M?X:1,y?B-X:1);if(!O){const ye=Me?.depth(X)??0,Ue=A??L,Re=Math.min(ne,1-ye),Ie=.126+.144*Re,Be=[ie(X,(-L-.15)*z,.06),ie(X,(-L-.15)*z,Ie-.022),ie(X,(-L-.127)*z,Ie),ie(X,(-L-.025)*z,Ie),ie(X,-L*z,.126+.124*Re),ie(X,Ue*z,.126+.124*ne),ie(X,Ue*z,.06)];if(ye)for(const Qe of Be)Qe[6]=-ye;return Be}const G=se?(v?1.49:.94)+.055*Math.sin((P+U+X)*1.7):m??1.31,Se=se?(v?.22:L)*(.81+.07*Math.sin(P+3*X+U)):L;if(H)return[ie(X,0,0),ie(X,0,G)];const be=v?1.185:0,Ae=v?.2:L;return[ie(X,-Ae,be),ie(X,-Se,G),ie(X,Se,G),ie(X,Ae,be)]},ae=[0];if(p==="hedge")for(let X=1.6;X<B-.25;X+=1.6)ae.push(X);if(!O){const X=Math.min(1,B/2);M&&ae.push(X),y&&B-X>ae.at(-1)&&ae.push(B-X)}if(Me){ae.push(...Me.rows),ae.sort((X,se)=>X-se);for(let X=ae.length-1;X>0;X--)ae[X]-ae[X-1]<.001&&ae.splice(X,1)}ae.push(B);let ke=ve(0);S||ce(ke);for(const X of ae.slice(1)){const se=ve(X);for(let H=1;H<se.length;H++)c(ke[H-1],ke[H],se[H],se[H-1]);ke=se}w||ce(ke)}const l=new yt;l.setAttribute("position",new et(n,3)),l.setAttribute("edge",new et(i,4)),r?ko(l,r):l.computeVertexNormals();const u=new mt(l,Nu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Vu(e,t,r,n,i,a){const s=e.flat(),f=new Map,c=u=>[...s[u],0];function o(u,h){const d=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(d))return f.get(d);const g=s[u].map((x,b)=>(x+s[h][b])/2);let p=1/0;for(const x of e)p=Math.min(p,ea(x,g,!0).min);const m=[...g,Math.sqrt(p)];return f.set(d,m),m}function l(u,h,d){for(const[g,p,m]of[u,h,d])n.push(g,r,p),i.push(.105,.109,.102),a.push(m)}for(const[u,h,d]of t){if(s.length>192){l([...s[u],.4],[...s[d],.4],[...s[h],.4]);continue}const g=o(u,d),p=o(d,h),m=o(h,u);l(c(u),g,m),l(g,c(d),p),l(m,p,c(h)),l(g,p,m)}}function Tu(e,t){e.geometry.setAttribute("bankDistance",new et(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Zt=.06,Ps={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Wu={beach:Zt+.001,estate:Zt-.02,field:Zt-.002,grass:Zt,park:Zt+.002,wood:Zt+.004,water:Zt+.006};function So([e,t],r){let n=!1;for(let i=0,a=r.length-1;i<r.length;a=i++){const[s,f]=r[a],[c,o]=r[i];f>t!=o>t&&e<s+(c-s)*(t-f)/(o-f)&&(n=!n)}return n}function Mn([e,t],r,n,i=!0){for(let a=i?0:1,s=i?r.length-1:0;a<r.length;s=a++){const[f,c]=r[s],o=r[a][0]-f,l=r[a][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function io(e,{points:t,holes:r},n){return Mn(e,t,n)||So(e,t)&&!r?.some(i=>i?.length>=3&&So(e,i)&&!Mn(e,i,n))}function ro(e,t,r,n,i,a){if(!r.length)return;const s=new yt;s.setAttribute("position",new et(r,3)),s.setAttribute("color",new et(n,3)),s.computeVertexNormals();const f=new ya({vertexColors:!0,roughness:i,side:en}),c=new mt(s,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Hu(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>Pt(i,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Gn.union(...r.map(i=>i.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Mi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Ou(e,t){const[r,n,i,a]=Mi(e.rings),s=t.filter(({box:[f,c,o,l]})=>f<i&&c<a&&o>r&&l>n);if(!s.length)return[e];try{return Gn.difference(e.rings,...s.map(f=>f.rings)).map(([f,...c])=>Pt({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Gu(e,t,r,n){const{rings:i}=e;if(!Sn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=r/2+.4,s=n/2+.4;try{return Gn.difference(i,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([c,...o])=>Pt({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Qt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*qu(e,t,r=!1){const n=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),a=r&&e.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),c=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/a)*a;l<=f;l+=a)for(let u=Math.floor(Math.min(...i)/a)*a;u<=c;u+=a){const h=Math.round(l*487+u),d=[l+Qt(h)*2*s-s,u+Qt(h+1)*2*s-s];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Qt(l.seed+31)-Qt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Qt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Xu({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:a,shore:s,level:f,continuous:c=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(H=>H?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=H=>Xt(H,r,n),h=[],d=[],g=[],p=[],m=[],x=[],b=[],v=[],M=[],y=[],z=[],S=[],w=[],k=[],A=r*Math.PI/180,P=Math.cos(A),U=Math.sin(A),j=[],R=(e.full?.land||e.land||[]).filter(H=>H.kind==="water"&&H.points?.length),B=Hu(e.land||[]).sort((H,ne)=>Te(H,n,!0)-Te(ne,n,!0)),E=(e.estates||[]).filter(H=>H.points.length<=512).sort((H,ne)=>Te(H,n,!0)-Te(ne,n,!0)).slice(0,20).map(H=>({...H,kind:"estate"})),N=(e.land||[]).filter(H=>H.kind==="field"&&H.points?.length).map(H=>Pt(H,u,2048)).filter(Boolean).map(({rings:H})=>({rings:H,box:Mi(H)}));for(const H of[...B,...(e.land||[]).filter(ne=>ne.kind!=="park"),...E]){if(s&&H.kind==="beach"||!Object.hasOwn(Ps,H.kind)||!H.points?.length)continue;const ne=Pt(H,u,2048);if(!ne)continue;const G=H.kind==="water"&&H.ocean===!0;let Se=Gu(ne,G?"ocean":H.kind,i,a);if(G&&b.push(H),c&&H.kind==="wood"&&e.coverGrid?.some(Re=>H.points.every(([Ie,Be])=>Ie>=Re.west-.01&&Ie<=Re.east+.01&&Be>=Re.south-.01&&Be<=Re.north+.01))){Se.length&&j.push(H);continue}if(H.kind==="wood"&&N.length&&(Se=Se.flatMap(Re=>Ou(Re,N))),!Se.length)continue;const be=H.kind==="water",Ae=new Ee(H.jimok==="답"?9672540:H.jimok==="과"?9279574:Ps[H.kind]),ye=Wu[H.kind]+(H.kind==="field"&&H.jimok?.003:0),Ue=H.kind==="field"?H.rowNormal??Vs(H.points):null;for(const{rings:Re,faces:Ie}of Se){if(be&&H.channel){Vu(Re,Ie,ye,S,w,k);continue}const Be=Re.flat();for(const[Qe,Ke,je]of Ie)for(const T of[Qe,je,Ke]){const[D,$]=Be[T];if(G){m.push(D,ye,$),x.push(n[0]-P*D-U*$,n[1]+U*D-P*$);continue}if(H.kind==="beach"){g.push(D,ye,$),p.push(Ae.r,Ae.g,Ae.b);continue}if(!be){const Z=n[0]-P*D-U*$,V=n[1]+U*D-P*$;d.push(Z,V,H.kind==="estate"?-1:Ue?H.jimok==="답"?3:H.jimok==="과"?4:2:H.kind==="wood"?1:0),h.push(Ue?Z*Ue[0]+V*Ue[1]:0)}(be?y:v).push(D,ye,$),(be?z:M).push(Ae.r,Ae.g,Ae.b)}}(H.kind==="wood"||H.kind==="park"||H.kind==="estate")&&j.push(H)}for(const H of l)j.push(H);const L=()=>{ro(o,"지도 녹지",v,M,.96);const H=o.getObjectByName("지도 녹지");return H&&H.geometry.setAttribute("cover",new et(d,3)),H&&H.geometry.setAttribute("rowPhase",new et(h,1)),di(o,H)};if(ro(o,"지도 수면",y,z,.34),ro(o,"지도 수로",S,w,.56),S.length&&Tu(o.children.at(-1),k),g.length){ro(o,"지도 해변",g,p,1);const H=o.children.at(-1).material;H.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const H=new yt;H.setAttribute("position",new et(m,3)),H.setAttribute("uv",new et(x,2));const ne=new mt(H,gr(o,b,s));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,o.add(ne)}if(!j.length)return L(),o;const O=new Set,I=ua(),W=ua(),q=e.full||e,te=t.map(H=>({points:[H.a,H.b],radius:H.width/2})),ie=(e.buildings||[]).filter(H=>H.residential&&H.sign&&H.height>=18),ue=[...q.buildings||[],...e.extra||[]],Me=(q.land||[]).filter(H=>H.points?.length),ve=[...new Set([...Me,...e.land||[]])].filter(H=>H.kind==="field"&&H.points?.length);let ae=0;const ke=!!(c||l.length),ce=ke?220:96;let X=j.filter(H=>H.kind==="wood").length;for(const H of j){const ne=H.kind==="estate",G=H.kind==="park",Se=G?48:ne?96:ce;let be=Se;if(H.kind==="wood"&&(be=O.size+Math.ceil((Se-O.size)/Math.max(1,X)),X--),!(O.size>=be))for(const{p:Ae,seed:ye}of qu(H,n,ke)){if(O.size>=be)break;const Ue=G?1.68+Qt(ye+2)*1.2:ne?1.72+Qt(ye+2)*1.28:1.8+Qt(ye+2)*1.55;if(ne){if(ae>=48)break;if(!ie.some(Be=>{const Qe=Te(Be,Ae,!0);return Qe>16&&Qe<361})||Me.some(Be=>io(Ae,Be,Ue)))continue}if(O.has(ye)||!So(Ae,H.points)||Mn(Ae,H.points,Ue)||H.holes?.some(Be=>So(Ae,Be)||Mn(Ae,Be,Ue))||ve.some(Be=>io(Ae,Be,Ue))||R.some(Be=>io(Ae,Be,Ue))||ue.some(Be=>io(Ae,Be,Ue))||te.some(Be=>Mn(Ae,Be.points,Be.radius+(ne?Ue:.4),!1))||q.roads?.some(Be=>Mn(Ae,Be.points,Ue+(Be.width||5)/2+.5,!1)))continue;const[Re,Ie]=u(Ae);if(!(Math.abs(Re)<i/2+Ue+1&&Math.abs(Ie)<a/2+Ue+1)){if(O.add(ye),ne){ae++;const[Be,Qe]=Ae,Ke=(je,T)=>{const D=Be+T*Ue*Math.cos(je),$=Qe+T*Ue*Math.sin(je),[Z,V]=u([D,$]);v.push(Z,Zt-.008,V),M.push(.14,.21,.075),d.push(D,$,-2-T),h.push(0)};for(let je=0;je<10;je++)Ke(0,0),Ke((je+1)*Math.PI/5,1),Ke(je*Math.PI/5,1)}Gl(G||c&&!ne?I:W,Re,Ie,Ue,ye,r*Math.PI/180,H.kind==="wood",f?.(Re,Ie)??0)}}}const se=L();return ha(o,"공원 조경 · 위치 추정",I,se),ha(o,"수림 표현 · 위치 추정",W,se),o}const Yu=.076;function Ku(e){let t=0,r=1,n=0;for(let i=0,a=e.length-1;i<e.length;a=i++){const s=e[i][0]-e[a][0],f=e[i][1]-e[a][1],c=Math.hypot(s,f);if(c>t){t=c;const o=s<0||s===0&&f<0?-1:1;r=s*o/c,n=f*o/c}}return[r,n]}function va(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[a,s]of e)t=Math.min(t,a),n=Math.max(n,a),r=Math.min(r,s),i=Math.max(i,s);return[t,r,n,i]}function $u(e,t,r,n,i){const{rings:a}=e,[s,f,c,o]=va(a[0]),l=[];if(t>0&&r>0&&Sn(a[0],t,r,a.slice(1))){const u=t/2+.4,h=r/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=s||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return Gn.difference(a,...l).map(([h,...d])=>Pt({points:h,holes:d},g=>g,2048)).filter(Boolean)}catch{return[e]}}const Zu=`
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
`;function Ju(){const e={value:0},t={value:0},r={value:0},n=new ya({color:4671820,roughness:.95,side:en});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Zu}
    `)},n}function Qu({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const a=(Array.isArray(e.parking)?e.parking:[]).filter(x=>Array.isArray(x?.points)&&x.points.length>=3);if(!a.length)return null;const s=[...e.buildings||[],...e.extra||[]],f=[];for(const x of s){if(!x?.points?.length||x.size)continue;const b=Pt(x,t,512);if(!b)continue;const[v,M,y,z]=va(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:M-.2,r:y+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const x of a.slice(0,64)){const b=Pt(x,t,2048);if(!b)continue;const v=b.rings[0],M=Math.abs(bt(v))/2;if(M<28)continue;const[y,z,S,w]=va(v),k=[Math.round((y+S)*2),Math.round((z+w)*2),Math.round(M/4)].join(":");if(d.has(k))continue;d.add(k);let[A,P]=Ku(v),U=-P,j=A,R=1/0,B=-1/0,E=1/0,N=-1/0;for(const[ae,ke]of v){const ce=ae*A+ke*P,X=ae*U+ke*j;R=Math.min(R,ce),B=Math.max(B,ce),E=Math.min(E,X),N=Math.max(N,X)}if(N-E>B-R){[A,P,U,j]=[U,j,-A,-P],R=1/0,B=-1/0,E=1/0,N=-1/0;for(const[ae,ke]of v){const ce=ae*A+ke*P,X=ae*U+ke*j;R=Math.min(R,ce),B=Math.max(B,ce),E=Math.min(E,X),N=Math.max(N,X)}}const L=B-R,O=N-E,I=(R+B)*.5,W=(E+N)*.5,q=Math.max(0,L*.5-1.05),te=Math.max(0,O*.5-1.05),ie=O>=13.5&&L>=5.5?2:O>=6.2&&L>=5?1:0,ue=ie===2?te:ie===1?-te:0,ve=$u(b,r,n,f,l).filter(ae=>Math.abs(bt(ae.rings[0]))/2>=18);if(ve.length){l.push({rings:b.rings,l:y,b:z,r:S,t:w}),u++;for(const ae of ve)h+=Math.abs(bt(ae.rings[0]))/2;for(const ae of ve){const ke=ae.rings.flat();for(const[ce,X,se]of ae.faces)for(const H of[ce,se,X]){const[ne,G]=ke[H],Se=ne*A+G*P-I,be=ne*U+G*j-W;c.push(ne,Yu,G),o.push(Se,be,q,ue)}}}}if(!c.length)return null;const g=new yt;g.setAttribute("position",new et(c,3)),g.setAttribute("parking",new et(o,4)),i?ko(g,i):g.computeVertexNormals();const p=Ju(),m=new mt(g,p);return m.name="지도 주차장",Object.assign(m.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),m.receiveShadow=!0,m}function eh({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:a,connected:s=!1,wake:f}){const c=Gc({terrain:a,data:e,bearing:t,offset:r,w:n,d:i,connected:s}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=D=>Xt(D,t,r),g=zc(),p=[],m=xu(f);let x=!1,b=!1;const v=[];function M(){if(m.show(x),b)for(const D of v)D.visible=!1}const y=c?.connected?vr(e,a):null,{visual:z,junctions:S}=fa(e),w=new Map,k=Iu(z,d,n,i,S,w),A=[],P=ni(z,d,n,i,r,w,a,A),U=Xu({data:z,edges:P,bearing:t,offset:r,w:n,d:i,shore:y,level:c,continuous:!!c?.connected});if(o.add(U),c)for(const D of U.children)(D.name==="지도 녹지"||D.name==="지도 해변"||D.name==="지도 수로")&&ko(D.geometry,c);const j=Qu({data:z,project:d,w:n,d:i,level:c});j&&o.add(j);const R=new Map,B=[],E=new Map;function N(D){return R.has(D)||R.set(D,{pos:[],rgb:[],attr:[]}),R.get(D)}function L(D,$,Z,V,C){for(const F of[$,Z,V])D.pos.push(F[0],F[1],F[2]),D.attr.push(F[3]||0,F[4]||0,F[5]||0,F[6]||0);for(let F=0;F<3;F++)D.rgb.push(C.r,C.g,C.b)}function O(D,$,Z,V,C,F){L(D,$,Z,V,F),L(D,V,C,$,F)}let I=bu,W=0,q=0,te=0,ie=0,ue=0;const Me=e.extra?[...e.buildings,...e.extra]:e.buildings,ve=Qf(Me,D=>{const $=Pt(D,d);if(!$)return!1;const{rings:Z}=$;return!Sn(Z[0],n,i,Z.slice(1))||!D.size&&Na(Z,n,i)}),ae=Sa(e),ke=(e.land||[]).filter(D=>D.kind==="field"&&D.points?.length&&["전","답","과"].includes(D.jimok)),ce=fr(Me,e.shops),X=iu(Me,ke,e.industrialZones,ce),se=lu(e.roads||[],d),H=[],ne=c?.connected?e.distantBuildings:null;let G=0;function Se(D,$){for(let Z=0;Z<D.length+($?.length||0);Z++){const V=Z>=D.length,C=V?$[Z-D.length]:D[Z];if(!V&&ve.has(C))continue;const F=Pt(C,d);if(!F)continue;const{rings:K,faces:Y}=F;if(Sn(K[0],n,i,K.slice(1))){if(C.roofEvidence)continue;if(V||C.size||!Na(K,n,i)){!V&&!C.size&&te++;continue}}const Q=K[0].reduce(([Fe,Le],[Xe,$e])=>[Fe+Xe,Le+$e],[0,0]),ee=ce.get(C),re=ee?.length&&!C.residential&&!C.industrial,de=C.estimated&&!C.explicitHeight&&!C.registryHeight&&C.floors&&C.height===C.floors*3,pe=!C.building&&C.landmark?.category==="school"&&!C.residential&&C.industrial!==!0&&(!C.useGroup||["school","unknown"].includes(C.useGroup)),ge=C.building==="house"?2.8:C.building==="greenhouse"?3.1:C.building==="barn"?3.8:C.building==="religious"?4.2:pe||C.building==="school"?3.6:re||C.building==="retail"?3.5:3;let oe=C.industrial&&C.floors===1&&C.estimated&&!C.registryHeight&&!C.explicitHeight?Math.max(6,C.height):de?ge*C.floors:Math.min(V?650:400,Math.max(2,Number(C.height)||7));const me=N(C.roofEvidence?"aerial-halls":V?"skyline":Math.round(Math.atan2(Q[0],Q[1])*12/Math.PI));let he=c?c(Q[0]/K[0].length,Q[1]/K[0].length):0;const De=K[0],We=De.reduce((Fe,Le,Xe)=>{const $e=De[(Xe+1)%De.length];return Math.max(Fe,Math.hypot(Le[0]-$e[0],Le[1]-$e[1]))},0),Ze=Math.abs(bt(K[0]))/2,Oe=!!(e?.industrialZones?.length&&C.points?.length&&e.industrialZones.some(Fe=>Te(Fe,C.points[0],!0)===0)),qe=!V&&c?.connected&&qf(C,Ze,We,Oe||ae==="industrial",re);qe&&(oe=qe);const le={mesh:{visible:!0},start:me.pos.length/3,rings:K,H:oe+he,base:he};(me.parts??=[]).push(le),!V&&!C.roofEvidence&&E.set(C,le);const{kind:Ge,seed:at,pitch:J,levels:fe,ux:xe,uy:He,shell:Pe,roof:Ne,accent:Ve,design:st,hall:ut}=Mc(C.points,oe,C);le.use=re?Ce.shop:ml(C,oe,{kind:Ge,levels:fe,hall:ut,district:ae,area:Ze,span:We,inIndustrialZone:Oe,crops:V?null:ke}),pe&&(le.use===Ce.factory||le.use===Ce.warehouse)&&(le.use=Ce.school);const Ut=le.use===Ce.barn&&X.has(C);Ut&&(le.use=Ce.greenhouse);const tn=!!st||!!C.levels||!!C.sign&&C.residential===!0&&oe>=18,Aa=le.use===Ce.house&&pl(C);le.brickHouse=Aa;const{shell:ki,roof:Si}=yc(le.use,at,Pe,Ne,tn,Aa);if(le.use===Ce.other&&C.official&&C.useGroup==="office"&&!tn&&(le.wallPaint=12),c?.connected&&!V&&!C.size&&!C.roofEvidence&&(le.use===Ce.factory||le.use===Ce.warehouse||pe&&le.use===Ce.school)){!pe&&(Oe||ae==="industrial")&&(oe=Yf(C,oe,Ze));const Fe=C.estimated&&!C.explicitHeight&&!C.registryHeight&&(C.floors===1||C.floors===2)&&oe>=4&&!C.holes?.length;he=Xf(c,K,he,oe,Fe),le.hallPlinth=!0,le.base=he,le.H=he+oe}const Ro=V?null:ru(K[0],se);ee&&Ro&&!C.industrial&&!C.residential&&H.push({...Ro,project:d,base:he,height:oe-.23,levels:fe,shops:ee,owner:le});const Bt=new Ee(ki),_t=new Ee(Si),Pn=Bt.clone().multiplyScalar(.68),nn=K.flat(),ja=Ge===4||le.use===Ce.factory||le.use===Ce.warehouse||le.use===Ce.barn,on=-xe*u+He*h,an=-xe*h-He*u,Un=Fe=>{const[Le,Xe]=nn[Fe],$e=Le-nn[0][0],ht=Xe-nn[0][1];return[Le,oe,Xe,($e*on+ht*an)/(ja?.72:3.6),(-$e*an+ht*on)/5,ja?-2:-1,at]},zi=C.estimated!==!1,Pa=[Ce.house,Ce.factory,Ce.warehouse,Ce.religious,Ce.greenhouse,Ce.barn].includes(le.use),Ua=C.roofFallback===!0,Fo=!!(C.registryHeight||C.explicitHeight);let tt=(Ut||C.roof!=="flat"||Ua)&&(Ut||C.industrial||C.building||Ua&&Pa||c?.connected&&(ut>0||Pa))&&!V&&!C.size&&zi&&K.length===1&&(fe<=2||le.use===Ce.religious&&fe<=3)&&bi(nn,le.use,oe,Ut);if(tt&&Fo&&(Ut||le.use===Ce.greenhouse)&&(tt=null),tt&&Fo){const Fe=Math.min(tt.rise,Math.max(0,oe-2));Fe<.15?tt=null:(tt={...tt,rise:Fe},oe-=Fe)}const Ba=!!(tt&&Fo),Ra=tt&&le.use===Ce.greenhouse&&fe===1&&(Ut||!C.roof);if(Ra){if(c){const Le=(Xe,$e)=>-c(Xe,$e);Le.connected=c.connected;for(let Xe=0;Xe<nn.length;Xe++)he=Math.max(he,-Mo(Le,...nn.at(Xe-1),...nn[Xe]));le.base=he,le.H=he+oe}const Fe=[0,1,2,3].map(Le=>Un((Le+tt.i)%4));su(Fe,tt.rise,(...Le)=>O(me,...Le,_t),Le=>{le.H+=tt.rise,Ba&&(le.H=he+oe+tt.rise),le.roof={block:C,end:me.pos.length/3,original:_t};for(const Xe of Le)L(me,...Xe.map($e=>$e.slice(0,3)),Bt)})}else if(tt){const[Fe,Le,Xe,$e]=[0,1,2,3].map(nt=>Un((nt+tt.i)%4)),ht=(nt,Kt)=>nt.map((pn,wt)=>wt===1?oe+tt.rise:(pn+Kt[wt])/2),it=ht(Fe,Le),rt=ht(Xe,$e);O(me,Fe,it,rt,$e,_t),O(me,it,Le,Xe,rt,_t),le.H+=tt.rise,Ba&&(le.H=he+oe+tt.rise),le.roof={block:C,end:me.pos.length/3,original:_t};const _e=nt=>nt.slice(0,3);L(me,_e(Fe),_e(Le),_e(it),Bt),L(me,_e(Xe),_e($e),_e(rt),Bt)}else{!V&&!C.size&&!C.roofEvidence&&(le.use===Ce.factory||le.use===Ce.warehouse)&&c?.limitRoof?.(K,he+oe);for(const[Fe,Le,Xe]of Y)L(me,Un(Fe),Un(Xe),Un(Le),_t);!V&&!C.size&&(le.roof={block:C,end:me.pos.length/3,original:_t})}const qn=!V&&C.residential&&oe>=18&&K.length===1&&I>0&&Mu({ring:K[0],H:oe,U:on,V:an,shell:Bt,roof:_t,quad:(...Fe)=>O(me,...Fe),budget:I});if(qn&&(I-=qn.quads),!V)for(const Fe of K)p.push({pts:Fe,H:oe,owner:le});const Ci=!V&&C.sign?sc(K[0],on,an):null;for(const Fe of K)for(let Le=0,Xe=Fe.length-1;Le<Fe.length;Xe=Le++){const[$e,ht]=Fe[Xe],[it,rt]=[Fe[Le][0]-$e,Fe[Le][1]-ht],_e=Math.hypot(it,rt);if(_e<1e-6)continue;const nt=Fe===K[0]&&Le===Ro?.i,Kt=le.use===Ce.factory||le.use===Ce.warehouse||le.use===Ce.barn,pn=se.length||!ut?nt:Fe===K[0]&&it*on+rt*an<-.8*ut,wt=(C.industrial===!0||["factory","warehouse","barn"].includes(C.building)||(Oe||ae==="industrial")&&!C.residential&&_e>=9)&&!C.holes?.length,Nt=(oe-.23)/Math.max(1,fe),Mt=Kt&&pn&&!V&&_e>=6&&oe>=3&&(fe===1&&ut>0||wt&&fe<=2&&Nt>=2.7),Rt=Kt?4.6:le.use===Ce.greenhouse?3.2:le.use===Ce.shop?3.3:le.use===Ce.religious?3.8:3.55,sn=V?Math.max(1,Math.round(_e/J)):Mt?Math.max(_e>=6?3:1,2*Math.floor(_e/Rt/2)+1):le.use===Ce.house?nt?Math.min(4,Math.max(1,Math.round(_e/4.2))):Math.max(1,Math.min(2,Math.floor(_e/6.5))):Math.max(1,Math.round(_e/(nt?Rt:Rt*1.4))),rn=Mt?6+Math.min(.86,4.2/Nt):Ge+.1+.8*((at+(Le+1)*.61803398875)%1),ln=(dt,kt,mn)=>[$e+dt*it,kt,ht+dt*rt,dt*sn-(Mt||nt&&le.use===Ce.shop?Math.floor(sn/2):0),kt*fe/(V?oe:oe-.23),mn,at],Vt=(dt,kt,mn,Bn)=>O(me,ln(0,dt,Bn),ln(1,dt,Bn),ln(1,kt,Bn),ln(0,kt,Bn),mn);if(!V&&(C.levels||C.sign&&oe>=18)&&Fe===K[0]){const dt=new Ee(Ve??7049602),kt=new Ee(10197902),mn=wo(_e);if(mn<16&&(!C.housingFloors||Math.abs(it*on+rt*an)<_e*.4)){if(Vt(0,3,kt,0),Vt(3,oe-.23,Bt,0),Ci?.has(Le)){const ct=o.children.length;m.add(o,le,C.sign,$e,ht,it,rt,oe,st),o.children.length>ct&&v.push(o.children[ct])}const Ft=(ct,zt)=>[$e+ct*it-rt*.04/_e,zt,ht+ct*rt+it*.04/_e],lt=st?.stripe??.24,St=oe*(st?.rise??1)-.23,Tt=(ct,zt,Rn,It,gn)=>O(me,Ft(ct,Rn),Ft(zt,Rn),Ft(zt,It),Ft(ct,It),gn);Tt(.025,lt,3,St,dt),st&&(Tt(lt+.01,lt+.027,3,oe-.23,Pn),Tt(.86,.98,3,Math.min(.39*oe,15),dt),.13*oe>3&&Tt(lt+.027,.86,3,Math.min(.13*oe,5.5),kt))}else if(mn<6)Vt(0,oe-.23,Bt,_e>=2.1?rn:0);else{const Ft=Math.max(1,Math.round((_e+1e-9)/12)),lt=(St,Tt,ct,zt)=>[$e+St*it-ct*rt/_e,Tt,ht+St*rt+ct*it/_e,St*Ft*3,Tt*fe/(oe-.23),zt,at];for(let St=0;St<Ft;St++){const Tt=St/Ft,ct=(St+1/3)/Ft,zt=(St+1)/Ft,Rn=(It,gn,Fa,Ia,Ai,Xn)=>O(me,lt(It,Fa,gn,Xn),lt(Ia,Fa,gn,Xn),lt(Ia,oe-.23,gn,Xn),lt(It,oe-.23,gn,Xn),Ai);Rn(Tt,0,0,ct,dt,rn),Rn(ct,.57,0,zt,Bt,rn);for(const It of[ct,zt])O(me,lt(It,0,0,0),lt(It,0,.57,0),lt(It,oe-.23,.57,0),lt(It,oe-.23,0,0),Pn);O(me,lt(ct,oe-.23,0,0),lt(zt,oe-.23,0,0),lt(zt,oe-.23,.57,0),lt(ct,oe-.23,.57,0),_t)}}}else{const dt=C.residential&&oe>=18&&wo(_e)<=16&&Math.abs(it*on+rt*an)<.2*_e,kt=!V&&!dt&&_e>2&&oe>=2.6&&oe<3.5&&le.use!==Ce.other&&(!ut||le.use===Ce.house||le.use===Ce.shop||le.use===Ce.greenhouse||le.use===Ce.barn);kt&&(le.low??=[]).push(me.pos.length/3),(nt||Mt)&&(le.front??=[]).push(me.pos.length/3),Vt(0,V?oe:oe-.23,Bt,!dt&&_e>2&&(oe>=3.5||(ut>0||kt)&&!V)?rn:0)}V||(qn?Vt(oe-.23,oe+qn.rise,Bt,0):Vt(oe-.23,oe,Pn,0))}if(c){for(let Fe=le.start*3+1;Fe<me.pos.length;Fe+=3)me.pos[Fe]+=he;for(const Fe of K)for(let Le=0;Le<Fe.length;Le++){const[Xe,$e]=Fe.at(Le-1),[ht,it]=Fe[Le],rt=Math.ceil(Math.hypot(ht-Xe,it-$e)/(V?16:6));let _e=Xe,nt=$e;for(let Kt=1;Kt<=rt;Kt++){const pn=Kt/rt,wt=Xe+(ht-Xe)*pn,Nt=$e+(it-$e)*pn,Mt=Mo(c,_e,nt,wt,Nt)-.2;if(Mt<he-.2){const Rt=Ra||le.hallPlinth?Math.max(Mt,he-.32):Mt;if(O(me,[_e,Rt,nt],[wt,Rt,Nt],[wt,he,Nt],[_e,he,nt],Pn),Rt>Mt){const sn=(rn,ln,Vt)=>[rn,ln,Vt,Math.hypot(rn-Xe,Vt-$e),Rt-ln,0,-1];O(me,sn(_e,Mt,nt),sn(wt,Mt,Nt),sn(wt,Rt,Nt),sn(_e,Rt,nt),Pn)}}_e=wt,nt=Nt}}}le.end=me.pos.length/3,!C.roofEvidence&&(V?G++:C.size?q++:W++)}}Se(Me,ne);const be=N("roads");for(const D of e.roads){const $=ho(D);let Z;for(const V of D.points){const C=d(V);if(Z&&zo(Z,C,n/2+$,i/2+$)){D.bridge===!0?ue++:ie++;break}Z=C}}for(const D of z.roads){const{paving:$,curb:Z,margin:V}=g.startRoad(D,be.pos.length/3),C=D.points.map(d),F=ho(D);if(D.bridge===!0){Lu(C,F,S.get(D),(...Q)=>O(be,...Q),p,$);continue}const K=ai(C,F+V);let Y=0;for(let Q=1;Q<C.length;Q++){const[ee,re]=C[Q-1],[de,pe]=C[Q],ge=de-ee,we=pe-re,oe=Math.hypot(ge,we);if(oe<.01)continue;const me=(De,We,Ze,Oe=0,qe=0)=>{const le=K[Q-1],Ge=K[Q],at=we/oe,J=-ge/oe;return[ee+ge*De+We*((le?.[0]??at)*(1-De)+(Ge?.[0]??at)*De),Ze,re+we*De+We*((le?.[1]??J)*(1-De)+(Ge?.[1]??J)*De),We,Y+oe*De,Oe,qe]},he=D.roadClass==="path"?.106:.12;for(const[De,We,Ze]of[[F+V,.087,Z],[F,he,$]]){const Oe=De===F?F:0;for(const[qe,le,Ge]of Oe?oi(S.get(D),Y,oe):[[0,1,0]])O(be,me(qe,De,We,Oe,Ge),me(qe,-De,We,Oe,Ge),me(le,-De,We,Oe,Ge),me(le,De,We,Oe,Ge),Ze);for(const qe of Q===1?[0,1]:[1]){if(K[Q-1+qe])continue;const le=Ge=>[ee+ge*qe+De*Math.cos(Ge*Math.PI/6),We-.009,re+we*qe+De*Math.sin(Ge*Math.PI/6)];for(let Ge=0;Ge<12;Ge++)L(be,me(qe,0,We-.009),le(Ge),le(Ge+1),Ze)}}Y+=oe}}for(const{line:D,tris:$}of Ll(z.roads,d)){const{paving:Z}=g.startRoad({...D,lanes:1,width:3},be.pos.length/3);for(const[V,C,F]of $)L(be,V,C,F,Z)}if(k.length){g.startRoad({surface:"asphalt"},be.pos.length/3);const D=new Ee(15329503);for(const[$,Z,V,C]of k)O(be,$,Z,V,C,D)}function Ae(){for(const[D,$]of R){if(!$.pos.length)continue;const Z=new yt;if(Z.setAttribute("position",new et($.pos,3)),Z.setAttribute("color",new et($.rgb,3)),Z.computeVertexNormals(),Z.setAttribute("street",new et($.attr,4)),D!=="roads"){const C=new Uint8Array($.pos.length/3);for(const F of $.parts){const K=F.brickHouse?80:0;C.fill((F.wallPaint??F.use)+K,F.start,F.end);for(const Y of F.low||[])C.fill(F.use+20+K,Y,Y+6);for(const Y of F.front||[])C.fill(C[Y]+40,Y,Y+6)}Z.setAttribute("facadeUse",new Fs(C,1))}D==="roads"&&(g.bindRoads(Z),c&&ko(Z,c));const V=new mt(Z,D==="roads"?g.road:g.wall);V.userData.siteBackdrop=!0,V.userData.__noGtao=!0,V.receiveShadow=!0,o.add(V),$.mesh=V,D==="skyline"&&(V.name="원경 건물"),D!=="roads"&&B.push({mesh:V,parts:$.parts,far:D==="skyline",outside:!1})}R.clear()}Ae();const ye=B.length,Ue=p.length,Re=js(P,d,c);Re&&o.add(Re);const Ie=js(A,d,c);Ie&&(Ie.visible=!1,Ie.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Ie));const Be=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Qe=jt-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Ke;const je=fi(p,U.userData.treeShadows,c);if(je&&c){const D=je.mesh.geometry;je.mesh.geometry=Ca(D,c,!0),D.dispose()}je&&o.add(je.mesh);const T=gu(o,H);return{group:o,shore:y,count:W,distantCount:G,illustrated:q,omitted:te,cutRoads:ie,cutBridges:ue,walls:p,level:c,setAerial(D,$,Z){const V=B.splice(ye);for(const{mesh:F}of V)F.removeFromParent(),F.geometry.dispose();if(p.length=Ue,D&&ae==="industrial"&&$?.near){const F=Jf($.near,e,r);F.length&&(Se(F,null),Ae())}o.userData.inferredHalls=B[ye]?.parts.length||0,(V.length||o.userData.inferredHalls)&&(Ke=null,je?.refresh());const C=D&&$?.near?Array.isArray(Z)?Z:Ma($.near,e.roads,r):[0,0];au(B,D?$:null,C),g.setAerial(D),b=D===!0,M()},baseAt:(D,$,Z)=>E.get(D)?.base??c?.($,Z)??0,displayed:D=>!!E.get(D)?.mesh?.visible,lighting(D){U.userData.applyWater?.(D),U.userData.applySeason?.(D),j?.material.userData.apply?.(D),Re?.material.userData.weather(D.weather),Ie?.material.userData.weather(D.weather),g.apply(D),x=D.night;const $=D.sun;je?.paint(D.weather,D.night,$?.dir?{dir:[-$.dir[0],$.dir[1],$.dir[2]]}:$,D.season)},update(D,$=!1){Ie&&(Ie.visible=$);const Z=n/2-D.position.x,V=D.position.z-i/2,C=D.position.y;if(!Ke||Ke.x!==Z||Ke.z!==V||Ke.h!==C||Ke.walking!==$){Ke={x:Z,h:C,z:V,walking:$};let F=!1;for(const K of B)if(K.far){const Y=Math.max(Math.hypot(Z,V),Math.hypot(n,i)/2)>=Qe;(Y||K.outside)&&ks(K,Be,Z,C,V,$),K.outside=Y}else ks(K,Be,Z,C,V,$)&&(F=!0);F&&(T.sync?.(),je?.refresh())}M()},dispose(){o.removeFromParent(),je?.dispose(),U.removeFromParent();for(const D of U.children)D.geometry.dispose(),D.material.dispose();T();for(const D of o.children)D.geometry.dispose();j?.material.dispose(),Re?.material.dispose(),Ie?.material.dispose(),m.dispose(),g.dispose(),y?.dispose()}}}function th(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,s)=>a!==n.dir[s]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function dh(e,t,r,n){const{scene:i,camera:a,w:s,d:f}=e;let c,o,l,u,h,d;const g=i.children.find(j=>j.userData.reviewGround),p=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,m=i.children.filter(j=>j.userData.yardStripe),x=new Set,b={value:null},v=[-.55,.64,.53],M=p?Df(e,g,n):null;let y=null,z=null;function S(){if(!(!o?.group.visible||!d))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function w(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(w(),!!l){M?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of x)j.visible=!0;x.clear()}}function A(){if(l){if(o){o.group.visible=!0;for(const R of m)R.visible&&(x.add(R),R.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const j=new Map;for(const{pts:R,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(R.map(([E,N])=>[s/2-E,f/2+N]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),b.value=l.sun?.dir||v,o?.level&&!d&&(d=Xc(i,o.level,{...l,w:s,d:f,groundSun:b,grain:c.grain,shore:o.shore})),d){const j=o.level,R=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:f/2,radius:R,height(B,E){const N=s/2-B,L=E-f/2,O=R/Math.max(R,Math.hypot(N,L));return j(N*O,L*O)}}}h.apply(l),d?M?.show(l,o,j=>{const R={...l,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(R),c.relight(),b.value=j?.dir||v}):(M?.dispose(),M?.showVector(l,o)),n()}}function P(j,R=!1){if(R&&th(l,j)||!j&&!l)return;if(k(),(!j?.data||l?.data!==j.data||l?.terrain!==j.terrain||l?.bearing!==j.bearing||l?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||l?.terrain!==j.terrain||l?.offset!==j.offset||l?.bearing!==j.bearing||l?.data!==j.data||l?.season!==j.season||l?.weather!==j.weather||l?.night!==j.night)&&(u?.dispose(),u=null),l=t.siteContext=j,!l){M?.dispose(),r("기본");return}try{c??=Gf(e),h??=Yi(e),j.data&&!o&&(o=eh({...j,w:s,d:f,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=xr({...j,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),A()}catch(E){throw k(),M?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,r("기본"),E}}function U(){k(),M?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&P(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:P,suspend:k,resume:A,dispose:U,active:()=>!!l,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(a.position.y=Math.max(a.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,R)=>!!o?.group.visible&&Dr(e,t,j,R,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const R=y&&a.near===y.near?y.base:a.near,B=a.position.y-(S()?.ground??0),E=Math.max(R,Math.min(12,B/32));E!==a.near&&(a.near=E,a.updateProjectionMatrix(),y={base:R,near:E})}else w();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&wr(e.renderer.domElement,a,l.bearing),Ir(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!j}}}const lo=(e,t,r)=>Math.max(t,Math.min(r,e));function nh({data:e,bearing:t=180,offset:r=[0,0]},n,i,a){const s=S=>Xt(S,t,r),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const w=Ki(S,s);if(!w||Sn(w[0],n,i,w.slice(1)))continue;const k=Math.sqrt(Te(S,r,!0)),A=lo(S.height||5,2,400);let P=0,U=0;for(const j of w[0])P+=j[0],U+=j[1];f.push({distance:k,height:A,angle:Math.atan2(P,U)})}f.sort((S,w)=>S.distance-w.distance);const c=e.roads.map(S=>Math.sqrt(Te(S,r,!1))).sort((S,w)=>S-w),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,d=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,m=-1/0;for(let S=0;S<12;S++){const w=Math.PI-.58+S*Math.PI/6;let k=0;for(const A of l){const P=Math.cos(w-A.angle);k+=(P>.65?-3:-P)/(1+A.distance/50)}k>m&&(m=k,p=w)}const x=jo({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=x.filter((S,w)=>x.findIndex(k=>k.name===S.name)===w).slice(0,3);let v=g;if(b.length){let S=0,w=0;for(const k of b){const A=k.height>20?1.85:1;S+=A*k.x/k.distance,w+=A*k.z/k.distance,v=Math.max(v,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,w)>.45&&(p=Math.atan2(-S,-w))}const M=b.length&&e.extra?.length?1.06:lo(.84+u*.002,.84,1.04),y=a>=1.8,z=Math.max(v*2/lo(a,.42,1.22),Math.hypot(n,i)*(y?1.85:1.55)/lo(a,.42,1));return{rx:M,ry:p,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function ph(e,t,r,n,i){if(!e?.data)return!1;const{rx:a,ry:s,span:f,vx9:c,vy9:o}=nh(e,t,r,n.aspect),l={rx:a,ry:-s,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/h)})}export{hh as Controls,ph as moveOverview,dh as siteView};
