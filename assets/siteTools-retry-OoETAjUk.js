const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as ze,bT as fn,j as _,cD as $o,cG as bi,e as yi,r as wi,_ as Mi}from"./index-BStEYjkf.js";import{bM as ki,bN as Yn,bO as Si,bP as Io,bQ as zi,bR as Ci,bS as ya,bT as wa,bU as Cs,bV as Ai,bW as ji,bX as Pi,bY as Ui,bZ as Bi,b_ as Ma,b$ as As,c0 as Ii,c1 as js,c2 as Ri,c3 as Fi,c4 as Di,c5 as Ei,c6 as Li,c7 as ms,c8 as Te,c9 as Zo,ca as At,cb as qt,cc as uo,cd as _i,ce as Ps,cf as Sn,cg as So,ch as Us,ci as Ni,cj as Vi}from"./usePreviewWarm-EBUECtM3.js";import{V as nt,al as Ti,I as Jo,D as Cn,y as dn,L as Xt,B as bt,F as et,ay as un,x as en,M as pt,f as De,az as ka,m as zo,t as gs,r as zn,s as vs,J as An,aw as Sa,aA as za,X as Qo,ao as yn,ap as xs,R as On,aB as Ca,ah as jn,b as Ht,O as Wi,o as Oi,aC as Ro,aD as Fo,aE as Hi,W as Aa,w as Bs,k as Gi,aF as qi,S as Hn,a9 as ja,n as Co,ar as Tn,aG as Xi,aH as Is,C as Yi,aI as Ki,T as $i,a5 as Pa,aJ as Zi,a2 as Ji,aK as Qi}from"./vendor-three-Bqw9Q3Fk.js";import{n as Ao,f as er,s as Rn,l as Rs,a as Ua,t as xt,b as Rt,c as Ba,i as Gn,d as tr}from"./siteSources-retry-CH56bm2b.js";import{l as Do,a as nr,b as or,s as jt,h as Ia,c as sr,d as ar,e as Ra,f as ir,g as rr,m as lr,t as cr}from"./siteEnvironment-retry-Cu1jjhq8.js";import{b as Fs}from"./siteLocator-retry-Hab4YWg3.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-BqopYKDG.js";function fr(e,t,r){const n=e*Math.PI/180,i=Math.sin(n),s=Math.cos(n);return Math.atan2(-i*t-s*r,s*t-i*r)*180/Math.PI}const ho=new WeakMap;function Fa(e,t){e.style.setProperty("--north",t+"deg")}function ur(e,t){const r=ho.get(e)||{};return r.node=t,ho.set(e,r),r.angle!=null&&Fa(t,r.angle),()=>{r.node===t&&(r.node=null)}}function hr(e,t,r){if(!e||!Number.isFinite(r))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(fr(r,n[0],n[2])*10)/10;let s=ho.get(e);s||ho.set(e,s={}),i!==s.angle&&(s.angle=i,s.node&&Fa(s.node,i))}const kn=new WeakMap,dt=new nt,dr=135;function pr(e,t=!1,r=!1){return r?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function mr(e,t,r=!1){return r?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function gr(e){const t=kn.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Ds(e){const t=kn.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function vr(e,t,r={}){const n={host:t,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};kn.set(e,n);let i=null;const s=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},a=(u,h)=>{for(let d=n.visibleRects.length-1;d>=0;d--){const m=n.visibleRects[d];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(i={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},c=u=>{i&&(i.id!==u.pointerId||Math.hypot(u.clientX-i.x,u.clientY-i.y)>6)&&(i=null)},o=u=>{const h=i;if(i=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const d=a(u.clientX,u.clientY);d?(s(n.expanded===d?null:d),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&s(null)},l=()=>{i=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",f,{capture:!0,passive:!0}),e.addEventListener("pointermove",c,{capture:!0,passive:!0}),e.addEventListener("pointerup",o,{capture:!0}),e.addEventListener("pointercancel",l,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",f,!0),e.removeEventListener("pointermove",c,!0),e.removeEventListener("pointerup",o,!0),e.removeEventListener("pointercancel",l,!0)),kn.get(e)===n&&kn.delete(e)}}function Es(e,t,r,n,i=16){const s=new Set,a=[];for(const f of e){const{name:c,half:o}=f;let{x:l,y:u}=f;const h=f.boxH??30,d=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),m=c.replace(/\s+/gu,"").toLowerCase();if(!s.has(m)){if(f.expanded){if(l<-24||l>t+24||u<4||u>r+24)continue;const p=Math.min(o+6,t/2),g=Math.max(t-o-6,t/2),v=Math.min(Math.max(28,h+2),r-6);l=Math.max(p,Math.min(g,l)),u=Math.max(v,Math.min(r-6,u))}else if(l<o+5||l>t-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([p,g,v,b])=>l+o>p&&l-o<v&&u>g&&u-h<b))continue;if(!a.some(p=>Math.abs(l-p.x)<o+p.half+6&&Math.abs(u-p.y)<Math.max(d,p.gapY??34))&&(a.push(l===f.x&&u===f.y?f:{...f,x:l,y:u}),s.add(m),a.length>=i))break}}return a}function xr([e,t,r],[n,i,s],a){const f=n-e,c=s-r;if(i<.75*Math.hypot(f,c))return!0;for(const{pts:o,H:l,owner:u}of a){const h=u?.H??l;if(h<=Math.min(t,i)||!u?.mesh?.visible)continue;let[d,m]=o.at(-1);for(const[p,g]of o){const v=p-d,b=g-m,x=f*b-c*v;if(Math.abs(x)>1e-8){const w=((d-e)*b-(m-r)*v)/x;if(w>0&&w<1&&t+w*(i-t)<h){const y=((d-e)*c-(m-r)*f)/x;if(y>=0&&y<=1)return!0}}d=p,m=g}}return!1}function br(e,t,r){const[n,i,s,a]=r?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,s+4,a+4]}function yr(e,t,r){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,f]=e[i],[c,o]=e[s];f>r!=o>r&&t<(c-a)*(r-f)/(o-f)+a&&(n=!n)}return n}const Ls=new WeakMap;function wr(e){let t=Ls.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[r,n]of e.pts)t[0]=Math.min(t[0],r),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],r),t[3]=Math.max(t[3],n);Ls.set(e,t)}return t}function Mr([e,t,r],[n,i,s],a,f=2.5){const c=n-e,o=s-r,l=Math.hypot(c,o);if(l<4)return!1;const u=Math.min(e,n),h=Math.max(e,n),d=Math.min(r,s),m=Math.max(r,s);for(const p of a||[]){const{pts:g,H:v,owner:b}=p,[x,w,y,z]=wr(p);if(y<u||x>h||z<d||w>m)continue;const S=b?.H??v;if(S<=Math.min(t,i)||b?.mesh?.visible===!1||yr(g,e,r))continue;let[M,k]=g.at(-1);for(const[C,P]of g){const U=C-M,j=P-k,R=c*j-o*U;if(Math.abs(R)>1e-8){const B=((M-e)*j-(k-r)*U)/R;if(B*l>f&&B<.98&&t+B*(i-t)<S){const L=((M-e)*o-(k-r)*c)/R;if(L>=0&&L<=1)return!0}}M=C,k=P}}return!1}function kr([e,t,r],[n,i,s],a,f,c){let o=.01,l=.99;const u=[[e,n,0,a],[t,i,0,f],[r,s,0,c]];for(const[h,d,m,p]of u){const g=d-h;if(Math.abs(g)<1e-8){if(h<=m||h>=p)return!1;continue}let v=(m-h)/g,b=(p-h)/g;if(v>b&&([v,b]=[b,v]),o=Math.max(o,v),l=Math.min(l,b),o>=l)return!1}return!0}function Sr(e,t,r,n,i,s,a){let f=1/0,c=1/0,o=-1/0,l=-1/0,u=0;for(const w of[0,t])for(const y of[0,n])for(const z of[0,r]){if(dt.set(w,y,z).project(e),dt.z<-1||dt.z>1)continue;u++;const S=(dt.x+1)*i/2,M=(1-dt.y)*s/2;f=Math.min(f,S),o=Math.max(o,S),c=Math.min(c,M),l=Math.max(l,M)}dt.set(t/2,Math.min(2,n*.5),r/2).project(e);const h=(dt.x+1)*i/2,d=(1-dt.y)*s/2;if(u<4||!Number.isFinite(f))return[h-24/a,d-22/a,h+24/a,d+20/a];const m=i*.46,p=s*.44,g=Math.min(m,Math.max(44/a,o-f+14/a)),v=Math.min(p,Math.max(40/a,l-c+12/a)),b=(f+o)/2,x=(c+l)/2;return[b-g/2,x-v/2,b+g/2,x+v/2]}function zr({renderer:e,camera:t,w:r,d:n,h:i,scene:s},a,f,c){const o=e.domElement,l=kn.get(o);if(!l)return;const{host:u}=l,h=!!c;if(!f?.group.visible){u.hidden=!0,l.visibleRects=[];return}u.hidden=!1,t.updateMatrixWorld();const d=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(l.expanded||"");if(l.signature===d&&l.layout===f&&l.width===o.width&&l.height===o.height)return;l.layout!==f&&(l.places=Ao(a,r,n),l.nodeSizes.clear());const m=l.width!==o.width||l.height!==o.height;l.walking!==h&&(l.walking=h,u.setAttribute?.("data-walking",String(h)),l.nodeSizes.clear(),l.blockedCache=null),m&&(l.nodeSizes.clear(),l.blockedCache=null),Object.assign(l,{layout:f,signature:d,width:o.width,height:o.height});const p=u.clientWidth,g=u.clientHeight;if(!(p>0&&g>0))return;const v=u.getBoundingClientRect(),b=!!globalThis.__rot90,x=v[b?"height":"width"]/p||1,w=[...u.children],y=new Map;for(const F of w){const W=F.dataset?.place;W&&y.set(W,F)}const z=[],S=s?.userData?.__neoBounds?.topH||i||5;h||z.push(Sr(t,r,n,S,p,g,x));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&z.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,g]),z.push([0,0,p,Math.min(g*.12,46/x)],[0,g-42/x,p,g]);const k=typeof performance<"u"?performance.now():0;if(!l.blockedCache||k-l.blockedAt>220){const F=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],te=(v.width||p)*.85,ie=(v.height||g)*.85,ue=new Set,Me=ve=>{if(!ve||ue.has(ve)||ve===u||ve===o||ve===M||ve.contains?.(u)||ve.contains?.(o))return;ue.add(ve);const oe=ve.getBoundingClientRect?.();oe&&oe.width>0&&oe.height>0&&(oe.width<te||oe.height<ie)&&F.push(br(v,oe,b))};for(const ve of q)Me(ve);for(const ve of[o?.parentElement,o?.parentElement?.parentElement])for(const oe of ve?.children||[]){const ke=oe.getBoundingClientRect?.();ke&&ke.width>0&&ke.height>0&&ke.width<(v.width||p)*.55&&ke.height<(v.height||g)*.35&&Me(oe)}l.blockedCache=F,l.blockedAt=k}const C=[...z.map(F=>F.map(W=>W*x)),...l.blockedCache],P=[r/2-t.position.x,t.position.y,t.position.z-n/2],U=[t.position.x,t.position.y,t.position.z],j=l.expanded?[...l.places.filter(F=>F.name===l.expanded),...l.places.filter(F=>F.name!==l.expanded)]:l.places,R=[],B=[];for(const F of j){const W=h&&F.kind==="road",q=f.baseAt?.(F.block,F.x,F.z)??0;if(!h&&F.kind==="road"&&xr([F.x,q+1,F.z],P,f.walls)||F.block&&!f.displayed(F.block))continue;const te=y.get(F.name);if(!te)continue;let ie=l.nodeSizes.get(te);ie||(ie={w:te.offsetWidth||64,h:te.offsetHeight||26},l.nodeSizes.set(te,ie));const ue=l.expanded===F.name,Me=W?[.06]:h?[Math.min(Math.max(F.height*.45,3.8),8.5),Math.max(3.6,F.height+1)]:F.height>14?[F.height+1.2,F.height*.55,F.height*.25]:[F.height>0?F.height+(F.kind==="park"?4:1.2):F.kind==="park"?4:F.kind==="road"?1:3.5];for(const[ve,oe]of W?F.walkPoints:[[F.x,F.z],...F.near?[F.near]:[]]){if(W){const X=Math.hypot(ve-P[0],oe-P[2]);if(X<3||X>28)continue}const ke=r/2-ve,le=n/2+oe;for(const X of Me){const ae=X+(W?f.baseAt?.(null,ve,oe)??0:q),O=Math.hypot(ke-t.position.x,ae-t.position.y,le-t.position.z);if(h&&O>dr||(h||t.position.y<S+6)&&kr(U,[ke,ae,le],r,S,n)||(dt.set(ke,ae,le).project(t),dt.z>1||dt.z<-1))continue;const ne=(1+dt.x)*p/2,H=(1-dt.y)*g/2;if(!ue&&(ne<0||ne>p||H<0||H>g)||Mr([ve,ae,oe],P,f.walls,W?0:h?2.5:15))continue;const Se=F.kind==="road"?1:pr(O,h,ue),be=ie.w*x*Se/2,Ae=ie.h*x*Se,ye={...F,node:te,x:ne*x,y:H*x,half:be,boxH:Ae,scaleFactor:Se,camDist:O,expanded:ue};W?(ye.y+=Ae/2,ye.score=Math.abs(ne/p-.5)+Math.abs(H/g-.68)+Math.abs(O-9)*.015,B.push(ye)):R.push(ye)}}}const L=mr(p*x,g*x,h),T=Es(R,p*x,g*x,C,L);if(B.length&&T.length<L){B.sort((W,q)=>W.score-q.score);const F=C.concat(T.map(W=>[W.x-W.half-6,W.y-W.boxH-6,W.x+W.half+6,W.y+6]));T.push(...Es(B,p*x,g*x,F,1))}const E=new Map;for(const F of T)E.set(F.node,F);const G=[];for(const F of w){const W=E.get(F);if(!W){F.style.visibility="hidden";continue}F.style.visibility="visible";const q=Math.round(W.x/x*2)/2,te=Math.round(W.y/x*2)/2,ie=W.scaleFactor??1;F.style.transform=ie===1?`translate(${q}px,${te}px) translate(-50%, -100%)`:`translate(${q}px,${te}px) translate(-50%, -100%) scale(${ie})`;const ue=W.expanded||W.camDist<=140?1:Math.max(.86,Math.round((1-(W.camDist-140)*.14/450)*100)/100);if(F.style.opacity=ue===1?"":String(ue),!b&&Number.isFinite(v.left)&&Number.isFinite(v.top))G.push({name:W.name,kind:W.kind,left:v.left+W.x-W.half,right:v.left+W.x+W.half,top:v.top+W.y-W.boxH,bottom:v.top+W.y});else if(b&&typeof F.getBoundingClientRect=="function"){const Me=F.getBoundingClientRect();G.push({name:W.name,kind:W.kind,left:Me.left,right:Me.right,top:Me.top,bottom:Me.bottom})}}l.visibleRects=G}function Cr({camera:e,renderer:t,w:r,d:n,h:i,scene:s,canApproach:a},f,c,o,l){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:d,height:m}=t.domElement.getBoundingClientRect();if(!(d>0&&m>0))return!1;const p=s.userData.__neoBounds?.topH||i||4,g=new nt;let v=1/0,b=-1/0,x=1/0,w=-1/0;for(const S of[0,r])for(const M of[0,p])for(const k of[0,n]){if(g.set(S,M,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=u+d*(1+(l?g.y:g.x))/2,P=h+m*(1+(l?g.x:-g.y))/2;v=Math.min(v,C),b=Math.max(b,C),x=Math.min(x,P),w=Math.max(w,P)}if(b-v>d*.46||w-x>m*.46)return!1;const y=(c-(v+b)/2)/Math.max(22,(b-v)*.55),z=(o-(x+w)/2)/Math.max(22,(w-x)*.55);return y*y+z*z<=1&&a?.(c,o)!==!1}function Ar(e,t,r){let n;const i=()=>{n=null};function s(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const l=t();!l||o.target!==l.element||!l.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:l,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function a(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function f(o){a(o);const l=n;if(i(),!l||!o.isPrimary||o.button!==0||o.timeStamp-l.time>420)return;const u=t();u===l.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const c={pointerdown:s,pointermove:a,pointerup:f,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,l]of Object.entries(c))e.addEventListener(o,l,{capture:!0,passive:!0});return()=>{i();for(const[o,l]of Object.entries(c))e.removeEventListener(o,l,!0)}}const jr={spring:"04",summer:"07",autumn:"10",winter:"01"},Pr=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vn(e,t=Date.now()){const r=new Date(t+324e5).toISOString(),{pin:n,season:i,day:s,bearing:a,forecast:f}=e,c=i==="now"?r.slice(0,10):r.slice(0,5)+jr[i]+"-15",o=s==="now"?r.slice(11,16):s,l=h=>ki({...n,date:c,time:h,bearing:a});let u=l(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=l("17:00")),u&&u.alt<=0&&(u=l("16:00")),(!u||u.alt<=0)&&(u=null),{...e,sun:u,night:!1,season:i==="now"?Pr(+c.slice(5,7)):i,weather:f?.weather||e.weather}}function Ur(e,t,r,n=globalThis){let i=!1,s,a,f;const c=()=>{i||(i=!0,s?.(),a!==void 0&&n.clearTimeout(a),t=r=s=a=f=null)},o=l=>{if(i)return;const u=r;c(),u(l)};return e.then(l=>{if(i)return;const u=t();if(!l.detail||!u?.beforeFrame||n.document?.hidden)return o(l);f=l,l.detail.then(h=>{i||o({...f,...h,detail:null})}),s=u.beforeFrame(()=>o(f)),a=n.setTimeout(()=>o(f),100)}),c}const Br={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Ir(e,t,r,n,i){const s=e[t-1],a=e[t];let f=s[0]+r*(a[0]-s[0]),c=s[1]+r*(a[1]-s[1]),o=0;for(let l=i>0?t:t-1;l>=0&&l<e.length&&o<n;l+=i){const[u,h]=e[l],d=Math.hypot(u-f,h-c);if(!d)continue;const m=Math.min(n-o,d);f+=(u-f)*m/d,c+=(h-c)*m/d,o+=m}return{x:f,y:c,length:o}}function Rr({road:e,index:t,along:r,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const s=m=>Ir(e.points,t,r/n,50,m),a=s(-1),f=s(1),c=a.length+f.length,o=f.x-a.x,l=f.y-a.y;if(c+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,l)<.9*c)return;const u=i.elevation(f.x,f.y)-i.elevation(a.x,a.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,c*.035))return;const h=Math.atan2(o*Math.sign(u),l*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function Fr(e,t,r){const n=er(e,t);if(!n)return"";const i=n.road,s=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",Br[i.surface],i.lanes&&i.lanes+"차로",s,Rr(n,r)].filter(Boolean).join(" · ")}const Dr={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},po={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},gt=[0,0];function mo(e,t){return _.jsxs(_.Fragment,{children:[e&&_.jsxs("span",{children:[_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&_.jsxs("span",{children:[_.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",_.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Er({shown:e,children:t,overlap:r,canvas:n}){const[i,s]=ze.useState(!1);ze.useEffect(()=>{const o=()=>s(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const a=ze.useRef(null);fn.useLayoutEffect(()=>{const o=a.current.closest(".ns-stamp"),l=o.parentElement,h=(l.closest(".quote-shell")||l.parentElement).querySelector(".neo-scene-dock");if(!h)return;const d=()=>{const p=l.getBoundingClientRect(),g=h.getBoundingClientRect().top;if(!p.height)return;const v=(p.bottom-g+8)*l.offsetHeight/p.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},m=new ResizeObserver(d);return m.observe(l),m.observe(h),d(),()=>m.disconnect()},[n]),ze.useEffect(()=>{const o=a.current;let l;const u=()=>{clearTimeout(l),o.open&&(l=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(l),o.removeEventListener("toggle",u)}},[]),ze.useEffect(()=>{function o(l){const u=a.current;if(u?.open){if(l.type==="keydown"){if(l.key!=="Escape")return;l.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(l.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return _.jsx("div",{className:"ns-origin",children:_.jsxs("details",{ref:a,className:r?"ns-attention":void 0,children:[_.jsx("summary",{"aria-label":c,title:c,children:"ⓘ"}),_.jsxs("div",{className:"ns-sources",children:[(i||e.data?.viaWorld||e.data?.parcels)&&_.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),_.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+po[e.forecast.weather]:po[e.weather]+" 예시"]}),t,_.jsx("strong",{children:"자료 출처"}),_.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",_.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",_.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&_.jsxs("span",{children:[_.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",_.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&_.jsx(Ma,{}),e.osm&&!f&&_.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),mo(f,e.forecast),e.terrain?.partial&&_.jsx("span",{children:"지형 일부 누락"}),e.terrain&&_.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Lr({canvas:e,action:t,onPress:r}){const n=ze.useRef(null),[i,s]=ze.useState(null);return fn.useLayoutEffect(()=>{const a=e.closest(".quote-shell")||e.parentElement.parentElement,f=()=>s(a.querySelector(".ns-dial-slot"));f();const c=new MutationObserver(f);return c.observe(a,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),fn.useLayoutEffect(()=>i?ur(e,n.current):void 0,[e,i]),i&&$o.createPortal(_.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:a=>a.stopPropagation(),onClick:r,children:_.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((a,f)=>_.jsx("b",{style:{"--turn":f*90+"deg"},children:_.jsx("i",{children:a})},a)),_.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[_.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),_.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function _r({category:e}){switch(e){case"station":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),_.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),_.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return _.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[_.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),_.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return _.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:_.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function Nr({canvas:e,state:t,dimensions:r,onWake:n}){const i=ze.useRef(null),[s,a]=ze.useState(null),f=s?.data===t?.data?s?.name:null,c=ze.useRef(t?.data),o=ze.useRef(n);fn.useLayoutEffect(()=>{c.current=t?.data,o.current=n}),fn.useLayoutEffect(()=>vr(e,i.current,{onExpand:h=>a(h?{data:c.current,name:h}:null)}),[e]),yi(!!f,()=>{Ds(e),a(null)},{esc:!0}),fn.useLayoutEffect(()=>{f||Ds(e),gr(e),o.current?.()},[e,f,t,r]);const l=ze.useMemo(()=>Ao(t,...r),[t,r]),u=ze.useMemo(()=>l.filter((h,d)=>l.findIndex(m=>m.name===h.name)===d),[l]);return _.jsx("div",{className:"ns-places",ref:i,children:u.map(h=>{const d=h.kind==="road",m=!d&&f===h.name;return _.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:d?h.name:_.jsxs(_.Fragment,{children:[_.jsx(_r,{category:h.category}),_.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?_.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?_.jsx("small",{children:h.range}):null]})},h.name)})})}function Vr({data:e,offset:t,setOffset:r,bearing:n,dimensions:i,addressPin:s}){const[a,f]=i,c=ze.useMemo(()=>ya(e,n,t,a,f),[e,n,t,a,f]),o=ze.useMemo(()=>wa(e,s,t),[e,s,t]),l=Ei(e),u=e.roads.filter(b=>b.bridge),[h,d]=ze.useState(null),m=Li(e,n,t,a,f),p=b=>b.map(([x,w])=>x+","+-w).join(" "),g=ze.useRef(null),v=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(g.current.getScreenCTM().inverse()),w=[Math.round(x.x),-Math.round(x.y)];if(ms(e,w))return d(e);d(null),r(w)};return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"ns-plan",children:[_.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:b,east:x,north:w,south:y},z)=>_.jsx("rect",{x:b,y:-w,width:x-b,height:w-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,x)=>_.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&_.jsx("polyline",{points:p(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),u.length>0&&_.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,x)=>_.jsx("polyline",{points:p(b.points),strokeWidth:b.width+1.8,stroke:Fs.edge},"edge"+x)),u.map((b,x)=>_.jsx("polyline",{"data-bridge":"",points:p(b.points),strokeWidth:b.width,stroke:Fs.deck},"deck"+x))]}),e.buildings.map((b,x)=>_.jsx("path",{d:[b.points,...b.holes||[]].map(w=>"M"+p(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),_.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[_.jsx("rect",{x:-a/2,y:-f/2,width:a,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),_.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),_.jsx("circle",{r:"2",fill:"white"})]}),_.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[_.jsx("text",{x:"110",y:"-69",children:"↑ N"}),_.jsx("text",{x:"-120",y:"70",children:"50 m"}),_.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),_.jsx("div",{className:"ns-credit",children:mo(!0,!1)})]}),(c.building||c.road||c.bridge)&&_.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&_.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),_.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),l&&_.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",l]}),u.length>0&&_.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),_.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),_.jsxs("div",{className:"nr-row",children:[_.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),_.jsx("button",{type:"button",onClick:()=>{d(null),r(gt)},children:"중심 복원"})]})]})}function th({onSiteRegion:e,commit:t,beginScene:r,records:n,setRecords:i,api:s,active:a,hidden:f,close:c,clearRef:o,onLight:l,photoMode:u}){const[h,d]=ze.useState(""),[m,p]=ze.useState([]),[g,v]=ze.useState(Yn),b=!!g.city&&!h.trim(),x=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),w=ze.useRef(null);ze.useEffect(()=>()=>w.current?.abort(),[a,n]);const[y,z]=ze.useState(null),[S,M]=ze.useState(null),[k,C]=ze.useState(gt),[P,U]=ze.useState(null),j=ze.useMemo(()=>Si(S,k),[S,k]),[R,B]=ze.useState("now"),[L,T]=ze.useState("now"),[E,G]=ze.useState("clear"),[F,W]=ze.useState(null),[q,te]=ze.useState(!0),ie=ze.useMemo(()=>Rn(j,k,F),[j,k,F]),ue=ie??F??180,Me=ze.useMemo(()=>Fr(j,k,y),[j,k,y]),[ve,oe]=ze.useState(null),[ke,le]=ze.useState(""),[X,ae]=ze.useState(""),[O,ne]=ze.useState(null),[H,Se]=ze.useState(null),[be,Ae]=ze.useState(null),ye=ze.useRef(null),Ue=ze.useRef(null),Ie=ze.useRef(null),[Re,Be]=ze.useState(!1);fn.useImperativeHandle(t,()=>Y);function Qe(J,fe=H){const xe=J.read();J.overview(fe)&&(Ie.current||(Ie.current=xe),Be(!0))}function Ke(J){return!Ie.current||!J?.move(Ie.current)?!1:(Ie.current=null,Be(!1),!0)}ze.useEffect(()=>{if(!(!Re||f||u||!H?.data))return Ar(window,()=>s.current?.review,Ke)},[s,Re,f,u,H?.data]);const je=()=>s.current?.review,V=Io.address||!!n,D=()=>{w.current?.abort(),ye.current?.abort(),ye.current=null,ae("")};function Z(){Ke(je()),D(),Se(null),Ae(null),je()?.site.apply(null)}ze.useEffect(()=>{if(!H?.data)return;const J=s.current?.review?.element;if(!J)return;const fe=()=>{const xe=s.current?.review;xe?.element===J&&Ae(xe.site.summary())};return J.addEventListener("neo-site-layout",fe),fe(),()=>J.removeEventListener("neo-site-layout",fe)},[s,H?.data]),ze.useEffect(()=>{o.current=Z}),ze.useEffect(()=>{u&&Ke(s.current?.review)},[s,u]),ze.useEffect(()=>()=>{o.current=null,ye.current?.abort()},[o]);function K(J){N(),d(J),w.current=Ii(J,g,n,fe=>{!fe[0].exact&&(!fe[0].regional||fe[0].lot)&&p(fe)})}function N(){Z(),W(null),U(null),p([]),M(null),z(null),C(gt),oe(null),le("")}function A(J){N(),U(J),g.province||d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6))}async function I(J,fe){D();const xe=new AbortController;ye.current=xe,ae(J),le("");try{const Oe=await fe(xe.signal);xe.signal.aborted||Oe()}catch(Oe){xe.signal.aborted||le(Oe instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Oe.message||"지금은 불러올 수 없습니다.")}finally{ye.current===xe&&D()}}async function Y(J,fe,xe,Oe,Pe,Ne){r?.();const Ve={...J,bearing:Rn(J.data)??180,season:"now",day:"now",offset:gt,weather:"clear"},st=await zi(je,Pe,tn=>tn.site.apply(vn(Ve)));if(Pe.aborted||!st)return;const{pin:ft,regional:Dt}=Ve;(Ve.data?.extra?.length||Ve.data?.places?.length&&Ao(Ve,...st.dimensions).some(tn=>tn.kind!=="road"&&tn.distance<100))&&Qe(st,Ve),Ne&&e?.(Ne),v(xe),W(null),C(gt),d(xe.province?Oe:fe||ft.latitude.toFixed(6)+", "+ft.longitude.toFixed(6)),U({...ft,addressPin:Ve.addressPin,regional:Dt,osm:Ve.osm,officialAddress:Ve.officialAddress}),te(!Dt),M(Ve.data),z(Ve.terrain),oe(Ve.forecast),Se(Ve),Ae(st.site.summary()),l(st.light()),le(Dt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ve.data?!Ve.detail&&!Ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function $(){if(N(),v(Yn),d(""),!navigator.geolocation)return le("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");I("위치 확인 중",async()=>{const J=await new Promise((Oe,Pe)=>navigator.geolocation.getCurrentPosition(Oe,()=>Pe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),fe=js(J.coords.latitude+", "+J.coords.longitude);if(!fe)throw new Error("국내 위치만 지원합니다.");const xe=Ri(fe,J.coords.accuracy);return()=>{xe.exact?(U(xe),d(fe.latitude+", "+fe.longitude)):p([xe]),le(xe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Q(J){const fe=J||h;Ue.current?.querySelector('input[type="search"]')?.blur();const xe=!g.province&&js(fe,{allowCenter:!1});if(xe)return A(xe);N(),I("주소 찾는 중",async Oe=>{const Pe=await Fi(fe,Oe,n,g),[Ne]=Pe;if(Pe.length===1&&!Ne.confirmPlace&&!Ne.regional&&!Ne.missingRoads?.length&&(Ne.source!=="Esri_KR"||Ne.singleBuilding)){const Ve=await Do(Ne,Oe,R==="now"&&L==="now"&&E==="clear",!0,!0);return()=>{U(Ne),M(Ve.data),te(!0),z(Ve.terrain),oe(Ve.forecast),we({...Ve,offset:gt,bearing:Rn(Ve.data)??180,season:R,day:L,weather:E})}}return()=>{p(Pe),Pe.length?Pe[0].warning&&!(Pe[0].lot&&Pe[0].verifyOnMap)?le(Pe[0].warning):Pe[0].regional&&!b&&le("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):le("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function ee(J){ne(null),I("현장 이동 중",async fe=>{const xe=await Do(J,fe,R==="now"&&L==="now"&&E==="clear",!0,!0);return()=>{U(J),te(!0),C(gt),M(xe.data),z(xe.terrain),oe(xe.forecast),v(Yn),p([]),d(J.label||J.latitude.toFixed(6)+", "+J.longitude.toFixed(6)),we({...xe,offset:gt,bearing:F??Rn(xe.data)??180,season:R,day:L,weather:E})}})}function re(){I("주변 지도 읽는 중",async J=>{const[fe,xe]=await Promise.allSettled([nr(P,J),or(P,{signal:J})]);if(fe.status==="rejected")throw fe.reason;const Oe=fe.value,Pe=[];return Di(Oe)?(xe.status==="rejected"&&Pe.push("먼 지형은 불러오지 못했습니다."),()=>{M(Oe),z(xe.value||null),te(!0),C(gt),k!==gt&&oe(null),le(Pe.join(" "))}):()=>le(Oe.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const he=P&&Ci(P,k);function de(){Z(),oe(null),I("예보 확인 중",async J=>{const fe=await Rs(he,{signal:J,accepted:!0});return()=>{oe(fe),T("now"),B("now")}})}ze.useEffect(()=>{a||D()},[a]);function ge(){if(!P&&(h.trim()||g.province||m.length)){if(!m.length)return Q();const fe=Ue.current?.querySelector(".ns-options");fe?.scrollIntoView({block:"nearest"}),fe?.querySelector("button")?.focus({preventScroll:!0});return}if(P&&!S&&!ve&&!H)return I("선택한 현장 불러오는 중",async fe=>{const xe=await Do(P,fe,P.regional||R==="now"&&L==="now"&&E==="clear",!1,!0);return()=>{M(xe.data),te(!P.regional),z(xe.terrain),oe(xe.forecast),we({...xe,osm:xe.osm||P.osm,offset:gt,bearing:Rn(xe.data,gt,F)??F??180,season:R,day:L,weather:E})}});if(ve&&ve.expiresAt<=Date.now())return oe(null),le("예보가 만료되었습니다. 다시 조회해 주세요.");const J={officialAddress:P?.officialAddress||P?.source==="Esri_KR",addressPin:As(P),regional:!!P?.regional,osm:P?.osm||P?.source==="OpenStreetMap",pin:he||{latitude:36.8,longitude:127},bearing:ue,season:R,day:L,weather:E,data:q?j:null,terrain:q?y:null,offset:k,forecast:ve};H?.detail&&J.data&&H.data===J.data&&H.offset===J.offset&&H.pin?.latitude===J.pin.latitude&&H.pin?.longitude===J.pin.longitude&&H.forecast===J.forecast&&H.terrain===J.terrain&&H.season===J.season&&H.day===J.day&&H.weather===J.weather&&(J.detail=H.detail),we(J)}function we(J){const fe=je();if(!fe)return le("3D 화면을 준비 중입니다.");try{const xe=vn(J);fe.site.apply(xe),J.data&&(!H?.data||Re&&(J.data!==H.data||J.offset!==H.offset||J.bearing!==H.bearing))&&Qe(fe,J),J.data||Ke(fe),Se(J),Ae(fe.site.summary()),l(fe.light()),J.detail&&ye.current&&(ye.current=null,ae("")),c()}catch{Z(),le("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ze.useEffect(()=>{if(!H?.detail||a)return;let J=!1;const fe=Ur(H.detail,()=>s.current?.review?.site,({forecast:xe,terrain:Oe,data:Pe=H.data,detail:Ne=null})=>{if(J||!s.current?.review)return;const Ve={...H,detail:Ne,forecast:xe,terrain:Oe,data:Pe};try{s.current.review.site.apply(vn(Ve),!0),Pe!==H.data&&(M(Pe),Ae(s.current.review.site.summary())),oe(xe),z(Oe),Se(Ve),Ne||le(xe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const st={...H,detail:Ne};s.current.review.site.apply(vn(st)),Se(st),le(Ne?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{J=!0,fe()}},[s,H,a]),ze.useEffect(()=>{if(!H)return;const J=new AbortController;let fe=!1;async function xe(){if(!(document.hidden||fe||J.signal.aborted)){fe=!0;try{let Pe=H;if(H.forecast)try{const Ne=await Rs(H.pin,{signal:J.signal,accepted:!0});if(J.signal.aborted)return;(Ne.time!==H.forecast.time||Ne.expiresAt!==H.forecast.expiresAt)&&(Pe={...H,forecast:Ne},Se(Pe),oe(Ve=>Ve===H.forecast?Ne:Ve))}catch{if(J.signal.aborted)return;if(oe(null),H.data){const Ne={...H,forecast:null};s.current?.review?.site.apply(vn(Ne)),Se(Ne),le("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ke(s.current?.review),Se(null),s.current?.review?.site.apply(null),le("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Pe.day==="now"||Pe!==H)&&s.current?.review?.site.apply(vn(Pe),!0)}catch{Ke(s.current?.review),Se(null),le("현장을 다시 적용해 주세요.")}finally{fe=!1}}}const Oe=setInterval(xe,6e4);return document.addEventListener("visibilitychange",xe),()=>{clearInterval(Oe),J.abort(),document.removeEventListener("visibilitychange",xe)}},[s,H]);const se=(J,fe,xe,Oe)=>_.jsx("div",{className:"ns-choices",role:"group","aria-label":J,children:Object.entries(fe).map(([Pe,Ne])=>_.jsx("button",{type:"button","aria-pressed":String(xe)===Pe,onClick:()=>Oe(Pe),children:Ne},Pe))}),[me,pe]=je()?.dimensions||[],Ee=ze.useMemo(()=>H?.data?.full&&me&&pe?ya(H.data,H.bearing,H.offset,me,pe):null,[H,me,pe]),We=be?.cutRoads||Ee?.road,Ze=be?.omitted||Ee?.building,He=be?.cutBridges||Ee?.bridge,qe=He?We?"도로·교량":"교량":"도로",ce=ze.useMemo(()=>wa(H?.data,H?.addressPin,H?.offset),[H]),Ge=je()?.bounds(),ot=!!(H&&P&&!u&&!H.regional&&!f&&!X);return ze.useEffect(()=>(Cs(ot?()=>ne([{...H.pin,label:"현재 현장",addressPin:H.addressPin,osm:H.osm,officialAddress:H.officialAddress}]):null),()=>Cs(null)),[ot,H]),_.jsxs(_.Fragment,{children:[O&&H&&!f&&_.jsx(Ai,{api:s,bearing:H.bearing,points:O,initialIndex:0,onPick:ee,onClose:()=>ne(null)}),H?.data?.places?.length>0&&!u&&Ge&&je().element.parentElement&&$o.createPortal(_.jsx(Nr,{canvas:je().element,state:H,dimensions:je().dimensions,onWake:()=>je()?.site?.wake?.()}),je().element.parentElement),H&&!f&&Ge&&je().element.parentElement&&$o.createPortal(_.jsxs("div",{className:"ns-stamp","data-bearing":H.bearing,"data-buildings":H.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ge.width-24)+"px"},children:[H.data&&!u&&_.jsx(Lr,{canvas:je().element,action:Re?"내 건물 확대":"주변 조감도",onPress:()=>Re?Ke(je()):Qe(je())}),_.jsxs(Er,{canvas:je().element,shown:H,overlap:!!(We||He||Ze),children:[H.data?.missing||H.data?.truncated||!H.data&&H.emptyMap?_.jsx("span",{className:"ns-risk",children:H.emptyMap?"지도 자료 없음":H.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,We||He||Ze?_.jsx("span",{className:"ns-risk",children:We||He?qe+" 겹침 가능 · "+(Ze?"건물 겹침 가능":He?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ce?_.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),je().element.parentElement),a&&_.jsxs("div",{className:"ns-editor",ref:Ue,children:[_.jsxs("div",{className:"nr-row",children:[_.jsx("b",{children:"현장 위치"}),H?.data&&!u&&_.jsx("button",{type:"button",onClick:()=>{Re?Ke(je()):Qe(je()),c()},children:Re?"내 건물 확대":"주변 조감도"}),_.jsx("button",{type:"button",onClick:$,children:"내 위치"})]}),_.jsx(ji,{region:g,onChange:J=>{N(),v(J),d("")}}),_.jsxs("div",{className:"ns-search",children:[_.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:Pi(g),onKeyDown:J=>{J.key==="Enter"&&!J.nativeEvent.isComposing&&(h.trim()||b)&&!X&&(J.preventDefault(),Q())},onChange:J=>K(J.target.value)}),_.jsx(bi,{label:"주소",disabled:!!X,onText:J=>K(Ui(J))},JSON.stringify([g.province,g.city,g.town,X,h])),!x&&_.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!X,onClick:()=>Q(),children:b?"지도":V?"검색":"위치 설정"})]}),m.length>0&&_.jsx(Bi,{api:s,bearing:F,openMap:b&&m[0]?.regional,points:m,onPick:A,onDirect:ee,editor:!0,onAlternate:J=>{const fe=g.town&&(!/[읍면]$/.test(g.town)||g.village)?J.number:J.address;d(fe),Q(fe)}}),(g.province||m[0]?.regional||P?.regional)&&_.jsx(Ma,{}),m[0]?.source==="OpenStreetMap"&&mo(!0,!1),_.jsxs("details",{children:[_.jsx("summary",{children:"주소로 위치 찾기"}),_.jsx("small",{children:Io.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),_.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),_.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),_.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:J=>{const fe=J.target.files[0];fe&&(N(),i(null),I("주소록 확인 중",async()=>{if(fe.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const xe=JSON.parse(await fe.text());if(!Array.isArray(xe)||!xe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(xe),le("주소록 "+xe.length+"건을 열었습니다.")}}))}})]}),P&&_.jsxs(_.Fragment,{children:[_.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),_.jsxs("div",{className:"nr-grid two",children:[!P.regional&&_.jsx("button",{type:"button",disabled:!!X,onClick:re,children:"주변 지도 보기"}),Io.weather&&_.jsx("button",{type:"button",disabled:!!X,onClick:de,children:"현재 예보 조회"})]})]}),X&&_.jsx("div",{role:"status",children:X}),ke&&_.jsx("div",{role:"status",className:"ns-notice",children:ke}),S&&_.jsxs(_.Fragment,{children:[me&&pe?_.jsx(Vr,{addressPin:As(P),data:j,offset:k,setOffset:J=>{D(),oe(null),C(J)},bearing:ue,dimensions:[me,pe]}):_.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&_.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:q,onChange:J=>te(J.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),_.jsxs("b",{children:["건물 정면",ie!=null&&" · 도로 평행 "+Math.round(ue*10)%3600/10+"°"]}),_.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ie!=null&&_.jsx("button",{type:"button","aria-pressed":F==null,onClick:()=>W(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((J,fe)=>_.jsx("button",{type:"button","aria-pressed":(ie==null?ue:F)===fe*90,onClick:()=>W(fe*90),children:J},J))]}),Me&&_.jsx("small",{className:"ns-street",children:Me}),S&&ie==null&&_.jsxs("label",{children:["도로 방향 미확인 · ",ue,"° ",_.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ue,onChange:J=>W(+J.target.value)})]}),_.jsx("b",{children:"계절과 시간"}),se("계절",{now:"현재",...Dr},R,J=>{B(J),oe(null)}),se("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},L,T),_.jsx("b",{children:"날씨"}),se("날씨",po,ve?"":E,J=>{G(J),oe(null)}),ve&&_.jsxs("div",{className:"ns-forecast",children:[_.jsxs("b",{children:[po[ve.weather]," · ",ve.temperature," °C · 풍속 ",ve.wind," m/s"]}),_.jsxs("small",{children:[ve.time.replace("T"," ")," 한국 시각부터 ",ve.periodHours,"시간 예보 · 강수량 ",ve.precipitation,"mm"]}),mo(!1,!0)]}),_.jsxs("small",{children:["한국 시각 기준 · ",P?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",q&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),be&&H?.data===j&&q&&H.bearing===ue&&H.offset===k&&_.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",be.buildings,"개",be.illustrated?" · 대장 면적 기반 배치 추정 "+be.illustrated+"개":""," · 겹친 윤곽 ",be.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",be.cutRoads,"곳",be.cutBridges?" · 교량 "+be.cutBridges+"곳":""]}),_.jsxs("div",{className:"ns-actions",children:[_.jsx("button",{type:"button",onClick:()=>{N(),v(Yn),i(null),d(""),T("now"),B("now"),G("clear"),l(je()?.light()),c()},children:"기본 복원"}),_.jsx("button",{type:"button",disabled:!!X,onClick:ge,children:"3D에 적용"})]})]})]})}function Tr(e,[t,r]=[0,0]){const n=[];for(const i of e||[]){if(!i||i.residential||i.size||i.industrial!==!0||!Array.isArray(i.points)||i.points.length<3)continue;let s=1/0,a=-1/0,f=1/0,c=-1/0;for(const l of i.points){if(!Number.isFinite(l?.[0])||!Number.isFinite(l?.[1])){s=NaN;break}s=Math.min(s,l[0]),a=Math.max(a,l[0]),f=Math.min(f,l[1]),c=Math.max(c,l[1])}if(!(a-s>=6&&c-f>=6&&a-s<=250&&c-f<=250))continue;const o=Math.hypot(Math.max(s-t,t-a,0),Math.max(f-r,r-c,0));o<130&&n.push({dist:o,box:[(s+a)/2,(f+c)/2,(a-s)/2,(c-f)/2]})}return n.sort((i,s)=>i.dist-s.dist).slice(0,8).map(i=>i.box)}const Wr=`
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
`;function Or(e,t,r){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const f of t)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let c=1;c<f.points.length;c++){const[o,l]=f.points[c-1],u=f.points[c][0]-o,h=f.points[c][1]-l,d=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let m=0;m<d;m++){const p=(m+.5)/d,g=Math.floor(o+u*p-r[0]+80),v=Math.floor(r[1]-l-h*p+80);if(g<0||g>=160||v<0||v>=160)continue;const b=4*(160*v+g),x=e[b],w=e[b+1],y=e[b+2];e[b+3]!==255||w<55||w>175||Math.max(x,w,y)-Math.min(x,w,y)>36||n.set(b,[w-x,w-y])}}const i=[...n.values()];if(i.length<16)return[0,0];const[s,a]=[0,1].map(f=>i.map(c=>c[f]).sort((c,o)=>c-o)[Math.floor(i.length/2)]);return s<7||a<2||a>15||i.filter(([f,c])=>Math.abs(f-s)<=7&&Math.abs(c-a)<=5).length<i.length*.6?[0,0]:[s/255,a/255]}function Hr(e,t,r){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const i=n.getContext("2d",{willReadFrequently:!0}),{west:s,north:a,east:f,south:c}=e;return i.drawImage(e.texture.image,s-r[0]+80,r[1]-a+80,f-s,a-c),Or(i.getImageData(0,0,160,160).data,t,r)}catch{return[0,0]}finally{n.width=n.height=0}}function Gr(e,t){const r=[];for(const i of e||[]){const{a:s,b:a}=i||{};if(i?.kind!=="fence"||!s||!a||![s[0],s[1],a[0],a[1]].every(Number.isFinite))continue;const f=a[0]-s[0],c=a[1]-s[1];Math.hypot(f,c)<2||r.push([s[0],s[1],f,c])}const n=([i,s,a,f])=>Math.hypot(i+a/2-t[0],s+f/2-t[1]);return r.sort((i,s)=>n(i)-n(s)).slice(0,8)}function qr(e,t,r,n,i){if(!(n>0))return[];const s=e.filter(m=>m.jimok==="과"&&m.points?.length>=3).map(m=>({a:m,d:Te(m,t,!0)})).filter(m=>m.d<r*r).sort((m,p)=>m.d-p.d),a=[];let f=3200;for(const{a:m}of s){const[p,g]=Ua(m.points),v=Math.hypot(p,g),b=p/v,x=g/v,w=([B,L])=>B*b+L*x,y=([B,L])=>L*b-B*x,z=B=>{const L=m.points.map(B),T=Math.min(...L),E=Math.max(...L);return[(T+E)/2,(E-T)/2]},[S,M]=z(w),[k,C]=z(y),P=Math.max(1.3-M,w(t)-S-r),U=Math.min(M-1.3,w(t)-S+r),j=Math.max(1.3-C,y(t)-k-r),R=Math.min(C-1.3,y(t)-k+r);for(let B=Math.ceil(P/5);B<=U/5&&f>0;B++)for(let L=Math.ceil(j/4);L<=R/4&&f>0;L++,f--){const T=[b*(S+B*5)-x*(k+L*4),x*(S+B*5)+b*(k+L*4)],E=Math.hypot(T[0]-t[0],T[1]-t[1]);if(E>r)continue;const G=Zo(m.points,T,!0);!G.inside||G.min<1.69||m.holes?.some(F=>{const W=Zo(F,T,!0);return W.inside||W.min<1.69})||a.push({p:T,d:E,plot:m,column:B})}if(!f)break}const c=a.sort((m,p)=>m.d-p.d);if(c.length<=n)return c.map(m=>m.p);const o=[];let l=0;for(;l<c.length&&o.length<Math.floor(n/3)&&l<n*5;){const{p:m}=c[l++];(!i||i(m))&&o.push(m)}if(c.splice(0,l),!c.length)return o;const u=Math.ceil(c.length/(n-o.length)),h=new Map;for(const{plot:m,column:p,p:g}of c){h.has(m)||h.set(m,new Map);const v=h.get(m);v.has(p)||v.set(p,[]),v.get(p).push(g)}const d=[];for(const m of h.values()){const p=Array.from(m.values()).flat(),g=Math.ceil(p.length/4);for(let v=0;v<g;v++){const b=v%u;d.push({rank:b+(v+.5)/g,points:p.slice(4*v,4*v+4)})}}return o.concat(d.sort((m,p)=>m.rank-p.rank).flatMap(m=>m.points)).slice(0,n*5)}const Da=14,Ft=34,go=135,wn=1.24,Ea=e=>e/2+(e<=6?2.1:4.6);function vo(e,t,r,n,i=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Ft)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let a=2;a<=Ft-2;a++){const f=a/Ft,c=r(e.en.map((o,l)=>o+(t.en[l]-o)*f),1.14);if(!c||e.top+(t.top-e.top)*f-2.48*f*(1-f)-c.y<5)return}if(n===null)return!0;const s=new nt(0,1,0);for(let a=0;a<e.studs.length;a++){const f=e.studs[a],c=t.studs[a];let o=new nt(f[0],e.top,f[2]);for(let l=1;l<=i;l++){const u=l/i,h=new nt(f[0]+(c[0]-f[0])*u,e.top+(t.top-e.top)*u-2.48*u*(1-u),f[2]+(c[2]-f[2])*u),d=h.clone().sub(o),m=d.length(),p=new Ti().setFromUnitVectors(s,d.normalize()),g=h.clone().lerp(o,.5);n.push([g.x,g.y,g.z,.032,m,.032,0,2698545,!1,p]),o=h}}return!0}const Fn=(e,t)=>e[0]-t[0]||e[1]-t[1],Vt=e=>e[0]+","+e[1],Xr=(e,t,r)=>{const n=t[0]-e[0],i=t[1]-e[1],s=r[0]-t[0],a=r[1]-t[1];return n*s+i*a>0&&Math.abs(n*a-i*s)<1e-7},Yr=Math.tan(Math.PI/8);function es(e,t,r){const n=t[0]-e[0],i=t[1]-e[1],s=r[0]-t[0],a=r[1]-t[1],f=n*s+i*a;return f>0&&Math.abs(n*a-i*s)<=f*Yr}const Kr=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!e[r]==!!t[r]);function ts(e){return La(e)}const $r=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Zr(e,t){return!$r.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>e[r]===t[r])}function Jr(e){if(e.roads.length<2)return e;const t=new Map;if(La(e.roads,t,e.full?.roads),!t.size)return e;function r(i){const s=new Set,a=[];for(const f of i){const c=t.get(f);c?s.has(c)||(s.add(c),a.push(c)):a.push(f)}return a}const n={...e,roads:r(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:r(e.full.roads)}),n}function La(e,t,r){const n=[],i=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of c.points){const h=o.at(-1);(!h||Fn(h,u))&&o.push(u)}if(o.length<2)continue;const l={...c,points:o,sourceRoad:c};n.push(l);for(const u of[0,o.length-1]){const h=Vt(o[u]);i.has(h)||i.set(h,[]),i.get(h).push({row:l,i:u})}}for(const{points:c}of n)for(let o=1;o<c.length-1;o++)i.delete(Vt(c[o]));if(r&&r.length>e.length){const c=new Set(e);for(const o of r)if(!c.has(o))for(const l of o.points)i.get(Vt(l))?.some(u=>u.row.bridge)&&i.delete(Vt(l))}const s=new Map;for(const c of i.values()){if(c.length!==2)continue;const[o,l]=c;if(o.row===l.row||!Kr(o.row,l.row)||t&&!Zr(o.row,l.row))continue;const u=({row:h,i:d})=>h.points[d?d-1:1];es(u(o),o.row.points[o.i],u(l))&&s.set(Vt(o.row.points[o.i]),c)}const a=new Set,f=[];for(const c of n){if(a.has(c))continue;const o=s.has(Vt(c.points[0]));if(o&&s.has(Vt(c.points.at(-1)))||t&&!o&&!s.has(Vt(c.points.at(-1))))continue;const l=[];let u=c,h=o;const d=[];for(;u&&!a.has(u);){a.add(u),l.push(u.sourceRoad);const p=h?u.points.slice().reverse():u.points;for(const v of p){const b=d.at(-1),x=d.at(-2);b&&!Fn(b,v)||(x&&Xr(x,b,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&d.pop(),d.push(v))}const g=s.get(Vt(p.at(-1)))?.find(v=>v.row!==u);u=g?.row,h=!!g?.i}Fn(d[0],d.at(-1))>0&&d.reverse();const m={...c.sourceRoad,points:d};if(t){if(l.length>1)for(const p of l)t.set(p,m)}else f.push(m)}if(!t){for(const c of n)a.has(c)||f.push(c.sourceRoad);return f.sort((c,o)=>Fn(c.points[0],o.points[0])||Fn(c.points.at(-1),o.points.at(-1))||c.width-o.width)}}function Qr(e){if(!e.some(i=>i[8]))return new Jo;const t=new Jo(1,1,1,4,1,4),r=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<r.count;i++){const s=r.getX(i),a=r.getZ(i),f=Math.max(Math.abs(s),Math.abs(a));if(!f)continue;const c=Math.hypot(s,a);r.setX(i,f*s/c),r.setZ(i,f*a/c),n.getY(i)||n.setXYZ(i,s/c,0,a/c)}return t.morphAttributes.position=[r],t.morphAttributes.normal=[n],t}function _a(e,t,{e:r,s:n}){const i=r.dx*t.dz-r.dz*t.dx,s=Math.min(t.half,r.r*.88)*Math.abs(i),a=e.get(r.line)||[];for(const f of[-1,1]){const c=n+f*r.r/i,o=Math.min(1.5,.38*r.r);c<-o||c>t.length+o||a.push({c:t,side:f,at:c,half:s})}a.length&&e.set(r.line,a)}function el(e,t,r,n){if(!t?.length)return[];const{a:i,b:s,normalA:a,normalB:f,side:c,width:o}=e,l=[(i[1]-s[1])/n,(s[0]-i[0])/n],u=(x,w=l)=>x.map((y,z)=>y-c*(o/2+.15)*w[z]),h=u(i,a),d=u(s,f),[m,p]=r(h),[g,v]=r(d),b=[];for(const x of t){if(x.side!==c)continue;const{c:w,at:y,half:z}=x,S=(g-m)*w.dz-(v-p)*w.dx;if(Math.abs(S)<.76*Math.hypot(g-m,v-p)||Math.abs(S)<.01)continue;const M=((w.x-m)*w.dz-(w.z-p)*w.dx)/S,k=(m-w.x+(g-m)*M)*w.dx+(p-w.z+(v-p)*M)*w.dz;if(Math.abs(k-y)>1.6)continue;const C=M*n,P=z*n/Math.abs(S);if(C+P+1.2<0||C-P-1.2>n)continue;const U=h.map((B,L)=>B+(d[L]-B)*M),j=(d[0]-h[0])/n,R=(d[1]-h[1])/n;b.push({lo:C-P,hi:C+P,point:U,tx:j,tz:R})}return b}function tl(e,t,r){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:r.some(({lo:n,hi:i,point:s,tx:a,tz:f})=>{if(t<=n-1.2||t>=i+1.2)return!1;const c=Math.hypot(a,f);for(let o=1;o<e.points.length;o++){const[l,u]=e.points[o-1],h=e.points[o][0]-l,d=e.points[o][1]-u,m=h*f-d*a;if(!m||Math.abs(m)<.5*c*Math.hypot(h,d))continue;const p=((s[0]-l)*f-(s[1]-u)*a)/m;if(Math.abs(p-Math.max(0,Math.min(1,p)))*Math.hypot(h,d)>1.5)continue;const g=((s[0]-l)*d-(s[1]-u)*h)/m;if(Math.abs(g)<=(i-n)/2)return!0}return!1})}function nl(e,t){const r=[];for(const{lo:i,hi:s}of e)for(const a of[i-1.2,i,s,s+1.2])a>.001&&a<t-.001&&r.push(a);function n(i){let s=0;for(const{lo:a,hi:f}of e)s=Math.max(s,1-Math.max(a-i,i-f,0)/1.2);return s}return{rows:r,depth:n}}const Ce=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),ol=new Set(["school","university","kindergarten","college"]),sl=new Set(["civic","government","public","hospital","train_station"]),al=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Na=new Set(["greenhouse","glasshouse"]),Va=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ta=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),Wa=new Set(["retail","supermarket","commercial","office","hotel"]),ns=new Set(["factory","industrial","manufacture"]),os=new Set(["warehouse","hangar","shed"]);function Oa(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let r=0,n=e.length-1;r<e.length;n=r++)t=Math.max(t,Math.hypot(e[r][0]-e[n][0],e[r][1]-e[n][1]));return{area:Math.abs(xt(e))/2,span:t}}function bs(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const r=e.industrialZones||[];let n=0,i=0,s=0,a=0,f=e.shops?.length||0,c=0,o=0;for(const h of t){if(h?.size)continue;const d=h?.building,{area:m,span:p}=Oa(h?.points),g=Number(h?.height)||0,v=Number(h?.floors||h?.levels||h?.housingFloors)||0,b=r.length>0&&Array.isArray(h?.points)&&h.points.length>0&&r.some(x=>Te(x,h.points[0],!0)===0);(g>=16||v>=5)&&c++,h?.industrial===!0||ns.has(d)||os.has(d)||!h?.residential&&(b||!d&&v<=3&&(!g||g<=15)&&(p>=20&&m>=240||(v===1||!v&&g>0&&g<=9.5)&&p>=18&&m>=200))&&h?.industrial!==!1?(n++,i+=m,o+=m):Na.has(d)||Va.has(d)?(s++,o+=m):Ta.has(d)||h?.residential&&v>0&&v<=3?(a++,o+=m):Wa.has(d)?(f++,o+=m):(h?.residential||d==="apartments")&&(o+=m)}const u=(e.land||[]).some(h=>h?.kind==="field"||h?.kind==="wood")||e.forestLots?.length>0;return r.length>0&&n>=1||n>=3&&(n>=(a+f)*.35||i>=o*.4)||n>=2&&i>=1400&&f<=3&&c<=2?"industrial":(s>=1||u||t.length>=2&&t.length<30&&a>=1)&&c<=2&&f<4?"rural":t.length>=3||f>0||c>0?"urban":null}function Ha(e,t,r){const n=e.points;if(!r?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const i=n.reduce(([a,f],[c,o])=>[a+c/n.length,f+o/n.length],[0,0]);if(!r.some(a=>Te(a,i,!0)===0&&n.every(([f,c])=>Te(a,[.8*f+.2*i[0],.8*c+.2*i[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:a,area:f}=Oa(n),c=f/a;if(a>=22&&c>=4&&c<=10&&a>=3.5*c&&n.every(([o,l],u)=>{const[h,d]=n[(u+1)%4],[m,p]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(d-l)*(p-l))<.06*f}))return Ce.greenhouse}return Ce.barn}function il(e,t,{kind:r,levels:n,hall:i,district:s,area:a=0,span:f=0,inIndustrialZone:c=!1,crops:o}={}){const l=Ce,u=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return l.apartment;if(Na.has(u))return l.greenhouse;if(Va.has(u))return l.barn;if(al.has(u))return l.religious;if(ol.has(u))return l.school;if(sl.has(u))return l.civic;if(e.industrial===!0)return os.has(u)?l.warehouse:ns.has(u)?l.factory:i>=32&&n===1?l.warehouse:l.factory;if(u==="apartments")return l.apartment;if(Ta.has(u))return l.house;if(u==="office"||u==="hotel")return n<=4?l.shop:l.other;if(Wa.has(u))return l.shop;if(u==="other"||["office","religion","auto","other"].includes(e.useGroup))return l.other;if(e.residential)return n>=5||t>=16?l.apartment:l.house;if(!c&&n===1){const h=Ha(e,t,o);if(h)return h}if(e.industrial!==!1){if(os.has(u))return l.warehouse;if(ns.has(u))return l.factory;if(i>0&&n===1)return i>=32?l.warehouse:l.factory}return e.size?l.other:(c||s==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(f>=30||a>=420)&&n===1?l.warehouse:l.factory:s==="rural"?n===1&&f>=17&&a>=150&&e.industrial!==!1?l.warehouse:n<=2&&t<=9?l.house:n<=4?l.shop:l.other:s==="urban"?n<=8&&t<=30?l.shop:l.other:t>=6&&t<=20&&n>=2&&n<=5&&r!==5?l.shop:l.other}const Ga=new Set(["primary","secondary","tertiary"]),qa=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),rl=new Set(["asphalt","paved"]),ll=new Set(["driveway","parking_aisle","alley"]),cl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),xo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_n=e=>e!=null&&!["no","false","0"].includes(String(e));function fl(e){return e.frontage===!1?!1:(Ga.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_n(e.bridge)&&!_n(e.tunnel)&&!e.tracktype&&!_n(e.ramp)&&!_n(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||qa.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function ss(e,t){const r=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function Eo(e,t){const r=t>0?e.sidewalkLeft:e.sidewalkRight;return r!=null?r==="yes":e.sidewalk==null?ss(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&ss(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function ul(e){const t=[],r=new Set;for(const n of e.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const i=n.points;if(!Array.isArray(i)||i.length<3||i.length>128||!i.every(xo))continue;let s=0,a=0;for(const[o,l]of i)s+=o,a+=l;const f=Number(n.floors??n.levels??n.housingFloors)||0,c=cl.has(n.building)||f>=3||Number(n.height)>=9;t.push([s/i.length,a/i.length,c])}return t}function hl(e){const t=[];if(!Array.isArray(e))return t;for(const r of e.slice(0,300))xo(r?.point)&&t.push(r.point);return t}function dl({a:e,dx:t,dy:r,length:n},i,s){let a=0,f=0;for(const[c,o,l]of i){const u=c-e[0],h=o-e[1],d=u*t+h*r;if(d>=-30&&d<=n+30&&Math.abs(t*h-r*u)<=60){if(++a>=3)return!0;l&&f++}}return!!(a>=2&&(f>=1||s.some(([c,o])=>{const l=c-e[0],u=o-e[1],h=l*t+u*r;return h>=-25&&h<=n+25&&Math.abs(t*u-r*l)<=48})))}function pl({line:e,a:t,dx:r,dy:n,length:i},s,a){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||ll.has(e.service)||e.surface&&!rl.has(e.surface)||s.length<6)return!1;let f=0,c=0,o=0;for(const[l,u,h]of s){const d=l-t[0],m=u-t[1],p=d*r+m*n,g=Math.abs(r*m-n*d);p>=-25&&p<=i+25&&g<=55&&(f++,h&&o++,p>=-18&&p<=i+18&&g<=36&&c++)}return!!(s.length>=10&&f>=6&&c>=3||f>=4&&c>=2&&(o>=2||a.some(([l,u])=>{const h=l-t[0],d=u-t[1],m=h*r+d*n;return m>=-25&&m<=i+25&&Math.abs(r*d-n*h)<=45})))}function ml(e,t){const{line:r,a:n,dx:i,dy:s,length:a}=e;let f=0,c;for(const o of t){if(o.line===r||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*s)<.94)continue;const l=o.a[0]-n[0],u=o.a[1]-n[1],h=l*i+u*s,d=h+o.length*(o.dx*i+o.dy*s),m=Math.max(0,Math.min(h,d)),p=Math.min(a,Math.max(h,d));if(p<=m)continue;const g=p-m<Math.min(4,.6*a,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((m+p)*.5-h)/(d-h),b=i*u-s*l+v*o.length*(i*o.dy-s*o.dx),x=(r.width+o.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const w=b>0?1:2;if(g){const y=c;if(c={q:o,side:w,span:p-m},!y||y.side!==w||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*s)<1-1e-8||y.span+p-m<a-1e-8)continue}f|=w}return f}function gl(e,t,r){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),s=r*i;(n<.5?(Math.abs(r)+t.edge.width/2)*Math.abs(i):Math.abs(s))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*s,t.edge.a[1]+t.dy*s])}function vl(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],r=ul(t),n=hl(e.shops),i=bs(e)==="urban",s=[],a=[];let f=2048;const c=[],o=[];for(const u of e.roads.slice(0,650)){if(!u||!fl(u)||!Array.isArray(u.points))continue;const h=Eo(u,1),d=Eo(u,-1),m=h!==null||d!==null;(h||d?c:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of c.concat(o).slice(0,130)){const d=_n(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&s.length<768;m++,f--){const p=u.points[m-1],g=u.points[m];if(!xo(p)||!xo(g))continue;const v=g[0]-p[0],b=g[1]-p[1],x=Math.hypot(v,b);x>=.05&&s.push({line:u,explicit:h,oneway:d,index:m,a:p,b:g,dx:v/x,dy:b/x,length:x})}}s.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const l=new Map;for(const u of s){const{line:h,a:d,b:m,dx:p,dy:g,explicit:v}=u,b=h.lanes>=4&&h.width>=10&&(qa.has(h.surface)||!h.surface&&i),x=Ga.has(h.roadClass)&&h.width>=5&&(b||dl(u,r,n)),w=i&&pl(u,r,n);if(!v&&!x&&!w)continue;const y=ml(u,s),z=h.width>=10||h.lanes>=4?2.4:!v&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const S of[1,-1]){if(y&(S>0?1:2)||Eo(h,S)===!1)continue;const M=ss(h,S)??z,k=S*(h.width*.5+M*.5+.15),C=([j,R])=>[j-g*k,R+p*k],P={a:C(d),b:C(m),width:M,owner:h,side:S},U=l.get(S);if(U?.line===h&&gl(U,{...u,edge:P},k),l.set(S,{...u,edge:P}),a.push(P),a.length===384)return a}}return a}const _s=e=>Number.isFinite(e)&&Math.abs(e)<=At+.01,xl=e=>Array.isArray(e)&&e.length===2&&_s(e[0])&&_s(e[1]),ys=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(xl),Lo=e=>ys(e,3)&&Math.abs(xt(e))>2,_o=(e,t)=>Array.isArray(e)?e.slice(0,t):[],bo=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),as=(e,t,r)=>[e[0]+(t[0]-e[0])*r,e[1]+(t[1]-e[1])*r];function bl({latitude:e,longitude:t}={}){const r=[[0,-At],[0,At],[1,-At],[1,At]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,s=2*Math.PI*6378137*Math.cos(n)/i,a=(t+180)*i/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;r.push([0,(Math.round(a)-a)*s],[1,(f-Math.round(f))*s])}return(n,i)=>r.some(([s,a])=>Math.abs(n[s]-a)<.05&&Math.abs(i[s]-a)<.05)}function lo(e,t,r,n){const i=bo(t,r);if(i<2)return!1;const s=(r[0]-t[0])/i,a=(r[1]-t[1])/i,f=u=>(u[0]-t[0])*s+(u[1]-t[1])*a,c=u=>(u[0]-t[0])*a-(u[1]-t[1])*s,o=f(e.a),l=f(e.b);return Math.min(o,l)>=-1.5&&Math.max(o,l)<=i+1.5&&Math.abs(o-l)>=.96*bo(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=n}function yl(e,t,r,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let s=4e5;for(const a of t){if(!["wall","fence"].includes(a.kind))continue;const f=as(a.a,a.b,.5);for(const c of r){const o=c.points;if(s-=o.length,s<0)return;if(c.holes?.length||!o.some((h,d)=>{const m=o[(d+1)%o.length];return!n(h,m)&&lo(a,h,m,8)}))continue;const l=Te(c,f,!0);if(l<.25||l>64)continue;i.every(h=>!ys(h?.points,2)||(s-=h.points.length,s<0)?!1:Te(h,f,!1)>(Math.sqrt(l)+(h.width/2||2.5)+.5)**2)&&(a.residential=!0);break}}}function wl(e){const t=[],r=bl(e?.origin||{}),n=new Set;let i=1600;function s(o,l,u,h=!1,d,m=!1,p=!1){const g=bo(o,l);if(g<.5||g>i||t.length>=160||r(o,l))return;const v=[o,l].map(b=>b.map(x=>Math.round(x*10)).join(",")).sort().join("/");n.has(v)||(n.add(v),i-=g,t.push({a:o.slice(),b:l.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(d)&&d>=.4&&d<=6?{height:d}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&p?{stone:!0}:{},...h?{residential:!0}:{}}))}e:for(const o of _o(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!ys(o.points,2)))for(let l=1;l<o.points.length;l++){if(o.inferred){const u=o.points[l-1],h=o.points[l];if(r(u,h)||t.some(d=>lo(d,u,h,1.6)||lo({a:u,b:h},d.a,d.b,1.6)))continue}if(s(o.points[l-1],o.points[l],o.kind,!1,o.height,o.agri,o.stone),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const a=_o(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!Lo(o.points))return!1;const l=o.housingFloors??o.levels;return l!=null&&(!Number.isInteger(l)||l<6||l>200)?!1:(l>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(xt(o.points))>=240});if(!a.length)return t;if(!e.estates?.length)return yl(e,t,a,r),t;const f=t.filter(o=>["wall","fence"].includes(o.kind));let c=5e5;for(const o of _o(e.estates,20)){if(!Lo(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:l,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(Lo))continue;const h=u.reduce((m,p)=>m+p.length,l.length),d=m=>(c-=h,c>=0&&Te(o,m,!0)===0);if(!a.some(m=>m.points.every(d))){if(c<0)break;continue}for(let m=0;m<l.length;m++){const p=l[m],g=l[(m+1)%l.length],v=bo(p,g);if(r(p,g))continue;for(const M of f)!M.residential&&lo(M,p,g,1.5)&&(M.residential=!0);if(v<6||t.length>=160||i<.5)continue;const b=(g[0]-p[0])/v,x=(g[1]-p[1])/v,w=M=>(M[0]-p[0])*b+(M[1]-p[1])*x,y=M=>Math.abs((M[0]-p[0])*x-(M[1]-p[1])*b)<1.5;if(t.some(M=>y(M.a)&&y(M.b)&&Math.min(w(M.a),w(M.b))<v&&Math.max(w(M.a),w(M.b))>0))continue;const z=Math.ceil(v/32),S=Math.min(3,v*.2)/v;for(let M=0;M<z&&(s(as(p,g,M/z+S),as(p,g,(M+1)/z-S),"hedge",!0),!(t.length>=160||i<.5));M++);}}return t}const Ml=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Ns=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Vs=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function kl(e,t,r,n,i,s){const a=s*s;for(const f of e){const c=f.b[0]-f.a[0],o=f.b[1]-f.a[1],l=Math.hypot(c,o);if(l<.4||Math.abs((c*n+o*i)/l)<.85)continue;const u=Math.max(0,Math.min(1,((t-f.a[0])*c+(r-f.a[1])*o)/(l*l))),h=f.a[0]+c*u-t,d=f.a[1]+o*u-r;if(h*h+d*d<=a)return!0}return!1}function Sl(e,t,r,n,i){for(const s of e){if(s.owner!==t||s.side!==r)continue;const a=s.b[0]-s.a[0],f=s.b[1]-s.a[1],c=a*a+f*f;if(c<.01)continue;const o=((n-s.a[0])*a+(i-s.a[1])*f)/c;if(o>=-.05&&o<=1.05)return s.width||2}return 0}function zl(e,t,r=[],n=[]){const i=t?.elevation;if(typeof i!="function"||!Array.isArray(e?.roads))return[];const s=[];let a=1400;for(const f of e.roads.slice(0,160)){if(s.length>=96||a<4)break;if(!f||f.bridge||f.tunnel||!Ml.has(f.roadClass)||Ns.has(f.highway)||Ns.has(f.subclass))continue;const c=Number(f.width);if(!Number.isFinite(c)||c<3.5||c>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=c*.5;for(let l=1;l<f.points.length&&s.length<96&&a>=4;l++){const u=f.points[l-1],h=f.points[l];if(!Vs(u)||!Vs(h))continue;const d=h[0]-u[0],m=h[1]-u[1],p=Math.hypot(d,m);if(p<3.5)continue;const g=d/p,v=m/p,b=Math.max(1,Math.ceil(p/6));for(const x of[1,-1]){const w=-v*x,y=g*x,z=[];for(let S=0;S<b;S++){const M=S/b,k=(S+1)/b,C=(M+k)*.5,P=u[0]+d*C,U=u[1]+m*C;if(Math.max(Math.abs(P),Math.abs(U))>At-4)continue;const j=Sl(r,f,x,P,U),R=i(P+w*o,U+y*o),B=i(P+w*(o+j+4.5),U+y*(o+j+4.5)),L=i(P+w*(o+j+9),U+y*(o+j+9));if(![R,B,L].every(Number.isFinite))continue;const T=L-R,E=B-R;let G=null,F=0,W=0;if(T>=2&&E>=.65?(G="retaining",F=o+(j>0?j+.42:.52),W=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&E<=-.65&&j===0&&(G="guardrail",F=o+.36,W=.83),!G)continue;const q=P+w*F,te=U+y*F;if(kl(n,q,te,g,v,2.4))continue;const ie=z[z.length-1];ie&&ie.kind===G&&Math.abs(ie.offsetDist-F)<.35&&Math.abs(ie.t1-M)<1e-6?(ie.t1=k,ie.height=Math.max(ie.height,W)):z.push({t0:M,t1:k,kind:G,offsetDist:F,height:W})}for(const S of z){if(s.length>=96||a<4)break;const M=(S.t1-S.t0)*p;if(M<4)continue;const k=Math.min(M,a),C=S.t0+k/p,P=[u[0]+d*S.t0+w*S.offsetDist,u[1]+m*S.t0+y*S.offsetDist],U=[u[0]+d*C+w*S.offsetDist,u[1]+m*C+y*S.offsetDist];a-=k,s.push({a:P,b:U,kind:S.kind,width:S.kind==="guardrail"?.16:.3,height:S.height,owner:f})}}}}return s}function Xa(e,t,r,n,i=[0,0],s,a=null,f=null){const c=vl(e),o=wl(e),l=[],u=a?zl(e,a,c,o):[];if(!c.length&&!o.length&&!u.length&&!(f&&e.walkFronts?.length))return l;const h=(k,C)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(C/2+.15):0,d=c.reduce((k,C)=>Math.max(k,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),m=new Map,p=k=>Math.floor(k/14),g=e.full||e;let v=42e3,b=12e5;function x(k,C,P=!1,U=!1,j=!1,R=!1){const B=k.points;if(!B?.length)return;let L=1/0,T=1/0,E=-1/0,G=-1/0;for(const[q,te]of B)L=Math.min(L,q),E=Math.max(E,q),T=Math.min(T,te),G=Math.max(G,te);const F=C+d,W={row:k,r:C,closed:P,gate:U,building:j,road:R,cost:B.length+(k.holes||[]).reduce((q,te)=>q+te.length,0)};for(let q=p(L-F);q<=p(E+F);q++)for(let te=p(T-F);te<=p(G+F);te++){if(--v<0)return;const ie=q*100+te;m.has(ie)||m.set(ie,[]),m.get(ie).push(W)}}for(const k of g.roads||[])k.bridge||x(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of g.buildings||[])x(k,.32,!0,!1,!0);for(const k of e.extra||[])x(k,.32,!0,!1,!0);for(const k of g.land||[])["water","beach"].includes(k.kind)&&x(k,.3,!0);for(const k of e.gates||[])x({points:[k]},2.5,!1,!0);const w=new Set;for(const k of e.roads||[])!k.bridge&&Te(k,i,!1)<(k.width/2)**2&&w.add(k);const y=(k,C,P,U,j,R=!1,B="walk",L=C)=>{const[T,E]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+C>At||ms(e,k)||!w.has(P)&&Math.abs(T)<r/2+C+1&&Math.abs(E)<n/2+C+1)return!1;const G=B==="guardrail"||B==="retaining";for(const{row:F,r:W,closed:q,gate:te,building:ie,road:ue,cost:Me}of m.get(p(k[0])*100+p(k[1]))||[]){if(F===P||te&&B==="walk"||R&&ie)continue;if((b-=Me)<0)return!1;const ve=te?(F.points[0][0]-k[0])**2+(F.points[0][1]-k[1])**2:Te(F,k,q),oe=G&&ue?Math.max(.5,W-.33+L+.08):W+C;if(ve<oe*oe&&!(j.length&&tl(F,U,j)))return!1}return!0},z=(k,C,P,U,j,R,B,L)=>{if(y(k,C,R,B,L))return P;if(!y(k,C,R,B,L,!0))return 0;const T=k[0]-U*(P*.5+.15),E=k[1]-j*(P*.5+.15),G=(m.get(p(k[0])*100+p(k[1]))||[]).filter(W=>W.building);for(const W of G)if((b-=W.cost)<0||Te(W.row,[T,E],!0)<.22*.22)return 0;const F=[P,1.5,1.15,.85].filter((W,q,te)=>W<=P&&(q===0||te[q-1]-W>.05));e:for(const W of F){const q=(W+.15)*.5,te=T+U*q,ie=E+j*q;for(const ue of G){if((b-=ue.cost)<0)return 0;if(Te(ue.row,[te,ie],!0)<(q+.12)**2)continue e}return W}return 0};let S=9e3;function M(k){const{a:C,b:P,owner:U,kind:j="walk",residential:R,side:B,normalA:L,normalB:T}=k,E=k.width??(j==="hedge"?.76:R?.5:.24),G=P[0]-C[0],F=P[1]-C[1],W=Math.hypot(G,F);if(!(W>.05))return;const q=Math.ceil(W/1.25),te=ne=>[C[0]+G*ne/q,C[1]+F*ne/q],ie=j==="walk"?-F/W*(B||1):0,ue=j==="walk"?G/W*(B||1):0,Me=j==="walk"&&U?el(k,s?.get(U),t,W):[],ve=Math.hypot(E/2,W/(2*q)),oe=h(L,E),ke=h(T,E),le=oe&&!y(C,oe,U,0,Me,!1,j,E/2),X=ke&&!y(P,ke,U,W,Me,!1,j,E/2);let ae=-1,O=E;for(let ne=0;ne<=q;ne++){if(--S<0||b<0||v<0||l.length>=420)return;const Se=ne<q&&!(ne===0&&le)&&!(ne===q-1&&X)?j==="walk"?z(te(ne+.5),ve,E,ie,ue,U,(ne+.5)*W/q,Me):y(te(ne+.5),ve,U,(ne+.5)*W/q,Me,!1,j,E/2)?E:0:0;if(Se>0)ae<0?(ae=ne,O=Se):Se<O&&(O=Se);else if(ae>=0){if((ne-ae)*W/q>=Math.min(W,j==="retaining"?4.8:j==="guardrail"?3.2:j==="walk"?1.6:.8)){const be={a:te(ae),b:te(ne),kind:j,width:E,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},residential:R,side:B,dropA:ae>0,dropB:ne<q,...j==="walk"&&O<E-1e-6?{backLimit:O-E*.5}:{},normalA:ae===0?L:null,normalB:ne===q?T:null},Ae=ae*W/q;if(Me.length&&(be.bands=Me.filter(ye=>ye.hi+1.2>Ae&&ye.lo-1.2<ne*W/q).map(ye=>({lo:ye.lo-Ae,hi:ye.hi-Ae}))),j==="walk"&&(be.normalA||be.normalB)){const ye=Be=>Be?(G*Be[0]+F*Be[1])/W:0,Ue=B*(ye(be.normalB)-ye(be.normalA)),Ie=(ne-ae)*W/q,Re=be.backLimit??E/2;Ie+Math.min((-E/2-.15)*Ue,Re*Ue)>.001?l.push(be):Ue<0&&be.dropA!==be.dropB&&!be.bands?.length&&(be.backLimit=Math.min(Re,(Ie-.02)/-Ue),l.push(be))}else l.push(be)}ae=-1,O=E}}}for(const k of c)M(k);for(const{a:k,b:C,width:P}of l)x({points:[k,C]},P/2);for(const k of o)M(k);for(const k of u)M(k);if(f&&e.walkFronts?.length){const k=l.length;for(const C of l)C.kind!=="walk"&&x({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)M(C);for(const C of l.splice(k))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&f.push(C)}return l}const No=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Ts(e,t){const r=[],n=new Map;for(const s of e){const a=s.width/2;if(!(a>=1.25))continue;let f=0;for(let c=1;c<s.points.length;c++){const[o,l]=s.points[c-1],[u,h]=s.points[c],d=Math.hypot(u-o,h-l);d<.01||(r.push({line:s,x:o,z:l,u,v:h,start:f,length:d,r:a,dx:(u-o)/d,dz:(h-l)/d,left:Math.min(o,u)-a,right:Math.max(o,u)+a,low:Math.min(l,h)-a,high:Math.max(l,h)+a}),f+=d)}}function i(s,a,f,c,o){const l=s.r>=No(s.line);if(!l&&!(t&&s.r>=1.5))return;const u=s.start+Math.max(0,Math.min(a,s.length)),h=(f.r+s.r*o+.55)/c,d=Math.min(18,h);let m=u-d,p=u+d;if(t&&s.r>=1.5){const v=t.get(s.line)||[];v.push([m,p]),t.set(s.line,v)}if(!l)return;const g=n.get(s.line)||[];if(h>18){let v=Math.max(-a,-h),b=Math.min(s.length-a,h);const x=s.dx*f.dx+s.dz*f.dz;if(Math.abs(x)>1e-8){const w=(s.x+a*s.dx-f.x)*f.dx+(s.z+a*s.dz-f.z)*f.dz,y=s.r*c+.55,z=(-y-w)/x,S=(f.length+y-w)/x,M=(-.55-w)*x,k=(f.length+.55-w)*x,C=(f.r+.55)*c;v=Math.max(v,Math.min(z,S),Math.min(M,k)-C),b=Math.min(b,Math.max(z,S),Math.max(M,k)+C)}b>v&&(m=Math.min(m,s.start+a+v),p=Math.max(p,s.start+a+b))}g.push([m,p]),n.set(s.line,g)}r.sort((s,a)=>s.left-a.left);for(let s=0;s<r.length;s++){const a=r[s];for(let f=s+1;f<r.length&&r[f].left<=a.right;f++){const c=r[f];if(a.line===c.line||a.high<c.low||a.low>c.high||a.r<No(a.line)&&c.r<No(c.line)&&!t||a.line.bridge===!0!=(c.line.bridge===!0))continue;const o=a.dx*c.dz-a.dz*c.dx,l=Math.abs(o);if(l<.14)continue;const u=c.x-a.x,h=c.z-a.z,d=(u*c.dz-h*c.dx)/o,m=(u*a.dz-h*a.dx)/o,p=c.r+(a.line.roadClass&&c.line.roadClass?1.2:0),g=a.r+(a.line.roadClass&&c.line.roadClass?1.2:0);if(d<-p||d>a.length+p||m<-g||m>c.length+g)continue;const v=Math.abs(a.dx*c.dx+a.dz*c.dz);i(a,d,c,l,v),i(c,m,a,l,v)}}for(const s of n.values())s.sort((a,f)=>a[0]-f[0]);return n}const is=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Cl=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Al(e,t){if(!Array.isArray(e)||e.length<2)return e;const r=[];for(const s of e){const a=(s?.width||0)/2;if(!(!s||s.bridge===!0||is.has(s.roadClass)||!(a>=1.25)||!Array.isArray(s.points)||s.points.length<2))for(let f=1;f<s.points.length;f++){const[c,o]=s.points[f-1],[l,u]=s.points[f],h=Math.hypot(l-c,u-o);h<.05||r.push({line:s,x:c,y:o,dx:(l-c)/h,dy:(u-o)/h,len:h,r:a})}}if(!r.length)return e;let n=!1;const i=e.map(s=>{const a=s?.points,f=(s?.width||0)/2;if(!s?.roadClass||s.bridge===!0||is.has(s.roadClass)||!(f>=1.25)||!Array.isArray(a)||a.length<2)return s;let c=null;for(const l of[0,a.length-1]){const u=a[l],h=a[l===0?1:l-1],d=u[0]-h[0],m=u[1]-h[1],p=Math.hypot(d,m);if(p<.05)continue;const g=d/p,v=m/p;let b=!1,x=null,w=1/0;for(const y of r){if(y.line===s)continue;const z=Math.max(0,Math.min(y.len,(u[0]-y.x)*y.dx+(u[1]-y.y)*y.dy)),S=y.x+y.dx*z,M=y.y+y.dy*z,k=Math.hypot(S-u[0],M-u[1]);if(k<=.05){b=!0;break}if(k>y.r+1.8)continue;const C=g*y.dy-v*y.dx;if(Math.abs(C)<.24)continue;const U=y.x-u[0],j=y.y-u[1],R=(U*y.dy-j*y.dx)/C,B=(U*v-j*g)/C,L=y.r+Math.max(2.4,f*.8);if(R<=0||R>L||B<-.8||B>y.len+.8)continue;const T=Math.max(0,Math.min(y.len,B)),E=R+Math.abs(B-T);E<w&&(w=E,x=[y.x+y.dx*T,y.y+y.dy*T])}!b&&x&&(c??=a.map(y=>[y[0],y[1]]),c[l]=x)}if(!c)return s;n=!0;const o={...s,points:c};return t?.set(s,o),o});return n?i:e}function jl(e,t){if(!Array.isArray(e)||e.length<2)return[];const r=[];for(const f of e){const c=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||is.has(f.roadClass)||Cl.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(c>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(t);for(let l=1;l<o.length;l++){const[u,h]=o[l-1],[d,m]=o[l],p=Math.hypot(d-u,m-h);p>=1.2&&r.push({line:f,x:u,z:h,u:d,v:m,len:p,r:c,dx:(d-u)/p,dz:(m-h)/p})}}if(r.length<2)return[];const n=new Map,i=72;let s=null;for(let f=0;f<r.length;f++){const c=r[f];for(let o=f+1;o<r.length;o++){const l=r[o];if(c.line===l.line)continue;const u=c.dx*l.dz-c.dz*l.dx;if(Math.abs(u)<.32)continue;const d=l.x-c.x,m=l.z-c.z,p=(d*l.dz-m*l.dx)/u,g=(d*c.dz-m*c.dx)/u;if(p<-l.r*.6||p>c.len+l.r*.6||g<-c.r*.6||g>l.len+c.r*.6)continue;const v=c.x+c.dx*Math.max(0,Math.min(c.len,p)),b=c.z+c.dz*Math.max(0,Math.min(c.len,p)),x=v*v+b*b;if(s&&x>s.distance)continue;const w=Math.round(v*2)+":"+Math.round(b*2);let y=n.get(w);const z=[];if(p>1.4&&z.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:p}),c.len-p>1.4&&z.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-p}),g>1.4&&z.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:g}),l.len-g>1.4&&z.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-g}),!(z.length<2)){for(const S of z)S.ang=Math.atan2(S.dz,S.dx);z.sort((S,M)=>S.ang-M.ang);for(let S=0;S<z.length;S++){const M=z[S],k=z[(S+1)%z.length];if(M.line===k.line)continue;let C=k.ang-M.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const P=Math.round(M.ang*20)+":"+Math.round(k.ang*20);if(y?.corners.has(P))continue;const U=Math.sin(C),j=Math.cos(C),R=(k.r+M.r*j)/U,B=(M.r+k.r*j)/U,L=Math.min(4.6,Math.max(1.8,Math.min(M.r,k.r)*.9)),T=L/Math.tan(C/2);if(R+T>M.avail+1.2||B+T>k.avail+1.2)continue;if(!y&&(y={centre:w,distance:x,corners:new Map},n.set(w,y),n.size>i&&(n.delete(s.centre),s=null),n.size===i))for(const H of n.values())(!s||H.distance>s.distance)&&(s=H);const E=[-M.dz,M.dx],G=v+M.dx*R+E[0]*M.r,F=b+M.dz*R+E[1]*M.r,W=G+M.dx*T,q=F+M.dz*T,te=G+k.dx*T,ie=F+k.dz*T,ue=W+E[0]*L,Me=q+E[1]*L,ve=Math.atan2(q-Me,W-ue);let oe=Math.atan2(ie-Me,te-ue)-ve;for(;oe>Math.PI;)oe-=Math.PI*2;for(;oe<-Math.PI;)oe+=Math.PI*2;const ke=4,le=[];for(let H=0;H<=ke;H++){const Se=ve+oe*H/ke;le.push([ue+Math.cos(Se)*L,Me+Math.sin(Se)*L])}const X=G+(v-G)*.12,ae=F+(b-F)*.12,O=M.r<=k.r?M.line:k.line,ne=[];for(let H=0;H<ke;H++)ne.push([[X,.1192,ae],[le[H][0],.1192,le[H][1]],[le[H+1][0],.1192,le[H+1][1]]]);y.corners.set(P,{line:O,tris:ne})}}}}const a=[];for(const f of[...n.values()].sort((c,o)=>c.distance-o.distance))if(a.length+f.corners.size<=i&&a.push(...f.corners.values()),a.length===i)break;return a}function Ya(e,t,r){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[s,a]of e){if(s>=t+r)break;const f=Math.max(0,(s-t)/r),c=Math.min(1,(a-t)/r);c<=i||(f>i&&n.push([i,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=c:n.push([Math.max(i,f),c,0]),i=c)}return i<1&&n.push([i,1,1]),n}function Ka(e,t){const r=[];for(let n=1;n<e.length-1;n++){const[i,s]=e[n],a=e[n-1],f=e[n+1],c=i-a[0],o=s-a[1],l=f[0]-i,u=f[1]-s,h=Math.hypot(c,o),d=Math.hypot(l,u);if(Math.min(h,d)<.01)continue;const m=1+(c*l+o*u)/(h*d);m<.5||t*Math.abs(c*u-o*l)/(h*d*m)>.45*Math.min(h,d)||(r[n]=[(o/h+u/d)/m,-(c/h+l/d)/m])}return r}const Pl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function $a(e,t,r){const n=e.points;if(e.bridge||!Pl.has(e.roadClass)||n.length<3||r.left<4)return e;const i=e.width,s=i/2;if(!(i>=3&&i<=40))return e;const a=[n[0]];let f=0;for(let c=1;c<n.length-1;c++){const o=n[c],[l,u]=o,h=l-n[c-1][0],d=u-n[c-1][1],m=n[c+1][0]-l,p=n[c+1][1]-u,g=Math.hypot(h,d),v=Math.hypot(m,p);f+=g;const b=Math.atan2(h*p-d*m,h*m+d*p),x=Math.abs(b);if(x<.045||x>1.96||Math.min(g,v)<.85){a.push(o);continue}const w=Math.tan(x/2),y=Math.min(Math.max(13,i*3.1),.43*Math.min(g,v)/w,Math.min(3.4,i*.29)/(1-Math.cos(x/2))),z=y*w,S=Math.max(3,Math.ceil(x/.063));if(y<s+3.2||S>r.left||t?.some(([j,R])=>j<f+z&&R>f-z)){a.push(o);continue}const M=h/g,k=d/g,C=Math.sign(b),P=l-M*z,U=u-k*z;a.push([P,U]);for(let j=1;j<S;j++){const R=x*j/S,B=y*Math.sin(R),L=C*y*(1-Math.cos(R));a.push([P+M*B-k*L,U+k*B+M*L])}a.push([l+z*m/v,u+z*p/v]),r.left-=S}return a.push(n.at(-1)),a.length===n.length?e:{...e,points:a}}function rs(e){const t=Jr(e),r=new Map,n=Al(t.roads,r),i=n===t.roads?t:{...t,roads:n},s=new Map,a=Ts(i.roads,s),f={left:640},c=i.roads.map((l,u)=>{const h=$a(l,s.get(l),f);return h!==l&&r.set(t.roads[u],h),h});if(!r.size)return{visual:t,junctions:a};const o={...t,roads:c};return t.full&&(o.full={...t.full,roads:t.full.roads.map(l=>r.get(l)||l)}),{visual:o,junctions:Ts(c)}}const Jt=1024,mt=Jt/2;let Ul,Bl;function Ws(e=!1){const t=new Uint8Array(Jt*Jt*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let i=0;i<4;i++){let f=function(l,u,h,d,m,p){const g=Math.cos(m),v=Math.sin(m),b=Math.ceil(Math.abs(g*h)+Math.abs(v*d)),x=Math.ceil(Math.abs(v*h)+Math.abs(g*d)),w=1/(h*h),y=1/(d*d);for(let z=Math.max(4,Math.floor(u)-x);z<=Math.min(mt-5,u+x);z++){const S=z-u;for(let M=Math.max(4,Math.floor(l)-b);M<=Math.min(mt-5,l+b);M++){const k=M-l,C=g*k+v*S,P=g*S-v*k;if(C*C*w+P*P*y>1||e&&p&&!s&&Math.abs(P)>d*(1-C*C*w))continue;const U=(a+z*Jt+M)*4;p&&z>(s?54:88)?(t[U]=Math.min(225,e?p*(P>0?1.18:.71):Math.max(t[U],p*(P>0?1.04:.84))),t[U+2]=255):p||(t[U+1]=255),t[U+3]=255}}},c=function(l,u,h,d,m,p){const g=Math.cos(h)*d,v=Math.sin(h)*d;if(f(l+g*.5,u+v*.5,d*.56,m,h,0),l+=g,u+=v,p>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let x=-1;x<=1;x++){const w=h+b+x*(.48+n()*.6),y=x===0?.75+n()*.12:.55+n()*.24;c(l-x*x*g*.19,u-x*x*v*.19,w,d*y,m*.7,p-1)}}if(p<=2){const b=76+n()*66+.035*u;for(let x=0;x<(p?9:19);x++){const w=n()*6.283,y=Math.sqrt(n())*(p?16:27),z=3.2+n()*4.8;f(l+Math.cos(w)*y,u+Math.sin(w)*y,z,z*(.34+.28*n()),w+n()*.8,b*(.58+n()*.58))}}},o=function(l,u,h,d,m,p){const g=Math.cos(h)*d,v=Math.sin(h)*d;f(l+g*.5,u+v*.5,d*.55,m,h,0);const b=l+g,x=u+v;if(p>0){const w=p>=3?3:2;for(let y=0;y<w;y++){const z=(y+.35)/w,S=l+g*z,M=u+v*z;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;o(S,M,C,d*(.54-.12*z)*(1+.18*n()),m*.66,p-1)}}o(b,x,h+(n()-.5)*.16,d*(.64+.1*n()),m*.72,p-1)}if(p<=2){const w=68+n()*58+.032*x,y=p?14:26;for(let z=0;z<y;z++){const S=h+(n()-.5)*2.35,M=Math.sqrt(n())*(p?14:23),k=5.5+n()*6.5;f(b+Math.cos(S)*M,x+Math.sin(S)*M,k,k*(.14+.09*n()),S,w*(.54+n()*.54))}}};const s=i>=2,a=mt*((i&1)+(i>>1)*Jt);if(e){let l=function(h,d,m,p,g){const v=Math.cos(m)*p,b=Math.sin(m)*p;if(f(h+v*.5,d+b*.5,p*.53,.9+g*1.1,m,0),g)for(let x=-1;x<=1;x++){const w=x===0?1:.54+.36*n(),y=x*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-m);l(h+v*w,d+b*w,m+y,p*(x===0?.78:.63+.15*n()),g-1)}else{const x=85+n()*100,w=s?28:11;for(let y=0;y<w;y++){const z=y/w,S=m+(y%2?1:-1)*((s?.88-.55*z:.45)+.86*n()),M=s?9+14*n():10+11*n(),k=h+v*z+Math.cos(S)*M*.84,C=d+b*z+Math.sin(S)*M*.84;f(k,C,M,M*(s?.095:.38+.19*n()),S,x*(.65+.58*n()))}}};const u=s?i===2?.16:-.12:0;l(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])l(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(s){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const l of[-1,1])o(256,52,1.57+l*(.78+.22*n()),92+n()*16,4.2,3)}else{c(256,6,1.57+(n()-.5)*.2,115,6,5);for(const l of[-1,1])c(256,56,1.57+l*(.64+.34*n()),85+n()*15,4,4)}if(!e){const l=new Float32Array(mt*mt);for(const u of[51,22,9,4]){const h=Math.ceil(mt/u)+1,d=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let p=0;p<mt;p++){const g=p/u,v=g%1;for(let b=0;b<mt;b++){const x=b/u,w=x%1,y=Math.floor(x)+Math.floor(g)*h;l[p*mt+b]+=m*((1-v)*((1-w)*d[y]+w*d[y+1])+v*((1-w)*d[y+h]+w*d[y+h+1]))}}}for(let u=0;u<mt;u++)for(let h=0;h<mt;h++){const d=(a+u*Jt+h)*4;if(!t[d+2])continue;const m=l[u*mt+h];t[d]=Math.max(14,Math.min(225,t[d]*.66+m*1.75)),m<-51&&(t[d+2]=0)}}}return t}function Za(e=!1){const t=e?Bl??=Ws(!0):Ul??=Ws(),r=new Cn(t,Jt,Jt);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Xt,r.needsUpdate=!0,r}const Il=new De(7231815),Rl=new De(7886916),Fl=[4877107,5798203,4152878,5337399].map(e=>new De(e)),Dl=[3694395,4549955,3167542].map(e=>new De(e)),Vo=2*Math.PI,ls=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function El(e,t,r,n,i,s,a,f=0,c=null){const{pos:o,rgb:l,norm:u,uv:h,index:d}=e;let m=1021+((i+187009)%174659+174659)%174659;const p=()=>(m=m*16807%2147483647)/2147483647;p(),p(),p();const g=c===!0||p()<(a?.46:.24)&&c!==!1,v=g?Dl:Fl,b=v[Math.floor(p()*v.length)],x=g?Rl:Il,w=n*(g?3.35+.75*p():2.78+.82*p()),y=s+Vo*p();e.shadows.push({x:t,z:r,r:n,h:w,evergreen:g});function z(C,P,U,j,R,B,L,T,E,G,F){return o.push(t+C,f+P,r+U),u.push(j,R,B),l.push(L.r*T,L.g*T,L.b*T),h.push(E,G,F),o.length/3-1}function S(C){d.push(C,C+1,C+2,C+2,C+3,C)}const M=o.length/3,k=g?w*.82:w*.68;for(let C=0;C<6;C++){const P=y+C*Vo/6,U=Math.cos(P),j=Math.sin(P);z(.072*n*U,0,.072*n*j,U,0,j,x,.52,C,0,-1),z((g?.018:.022)*n*U,k,(g?.018:.022)*n*j,U,0,j,x,.82,C,k,-1);const R=M+C*2,B=M+(C+1)%6*2;d.push(R,R+1,B,R+1,B+1,B)}for(let C=0;C<10;C++){const P=y+2.39996*C,U=Math.cos(P),j=Math.sin(P),R=C/9,B=g?w*(.18+.54*R):w*(.245+.21*R),L=g?.76*(1-.74*R)+.05:.72*(1-R)+.13*p(),T=n*Math.sqrt(Math.max(.04,1-L*L))*(g?.62*(1-.42*R):.92),E=g?Math.min(w*1.02,B+w*(.28-.08*R)+.06*w*(p()-.5)):w*(.7+.31*R+.19*(p()-.5)),G=n*L;if(C<5){const q=o.length/3;for(let te=0;te<3;te++){const ie=P+Vo*te/3,ue=Math.cos(ie),Me=Math.sin(ie);z(n*.042*ue,B,n*.042*Me,ue,0,Me,x,.66,te,B,-1)}z(U*G*.72,B+(E-B)*.72,j*G*.72,U,0,j,x,.72,1,E,-1),d.push(q,q+1,q+3,q+1,q+2,q+3,q+2,q,q+3)}const F=(g?2:0)+Math.floor(p()*2),W=(a?.78:.86)*(.72+.28*p());S(o.length/3);for(const[q,te]of[[-1,0],[1,0],[1,1],[-1,1]]){const ie=g&&te>0?.52:1,ue=U*G*te-j*T*q*ie,Me=j*G*te+U*T*q*ie,ve=(F%2+.5+.496*q)*.5,oe=(Math.floor(F/2)+.004+.992*te)*.5,ke=Math.min(.92,W*(.34+.48*te+.12*R));z(ue,B+(E-B)*te,Me,U*.82-j*q,-.12+.78*te,j*.82+U*q,b,ke,ve,oe,g?1:0)}}}const To=new Map;function Ll(e,t){let r=To.get(t);r||(r={texture:Za(t),users:0},To.set(t,r)),r.users++;function n(){e.removeEventListener("dispose",n),--r.users===0&&(To.delete(t),r.texture.dispose())}return e.addEventListener("dispose",n),r.texture}function cs(e,t,r,n,i=null){if(!r.pos.length)return;const s=new bt;for(const[o,l]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))s.setAttribute(o,new et(l,3));s.setIndex(r.index);const a=new un({side:en,vertexColors:!0}),f=Ll(a,!!i);a.customProgramCacheKey=()=>"map-tree-sprays-v5-"+i,a.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=e.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      #endif`)};const c=new pt(s,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...r.shadows),e.add(c)}function _l(e,t=!1){const r=ls();let n=e?20117:8581;const i=()=>(n=n*16807%2147483647)/2147483647,s=new De(e?7362117:6773584),a=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(g=>new De(g)),f=Math.PI*2,c=e?3.08:2.68;function o([g,v,b],x,w,y,z,S,M,k,C){const P=1/Math.max(1,Math.hypot(g,b));return r.pos.push(g*P,Math.min(c,v),b*P),r.norm.push(x,w,y),r.rgb.push(z.r*S,z.g*S,z.b*S),r.uv.push(M,k,C),r.pos.length/3-1}function l([g,v,b],x,w,y){return[g+Math.cos(x)*w,v+y,b+Math.sin(x)*w]}function u(g,v,b,x,w=4){const y=Math.atan2(v[2]-g[2],v[0]-g[0]),z=Math.atan2(Math.hypot(v[2]-g[2],v[0]-g[0]),v[1]-g[1]),S=r.pos.length/3;for(let M=0;M<w;M++){const k=f*M/w,C=Math.cos(k),P=Math.sin(k),U=C*Math.cos(z)*Math.cos(y)-P*Math.sin(y),j=C*Math.cos(z)*Math.sin(y)+P*Math.cos(y),R=-C*Math.sin(z);for(const T of[g,v]){const E=T===g?b:x;o([T[0]+E*U,T[1]+E*R,T[2]+E*j],U,R,j,s,.68+T[1]*.12,M,T[1],-1)}const B=S+2*M,L=S+2*((M+1)%w);r.index.push(B,B+1,L,B+1,L+1,L)}}function h(g,v,b,x,w){const y=(e?2:0)+(i()<.5?0:1),z=a[Math.floor(i()*3)],S=c-g[1],M=l(g,v,b,Math.min(x,S*(.72+.27*i()))),k=(i()-.5)*Math.min(w*.48,Math.max(0,c-M[1])),C=r.pos.length/3;for(const[P,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const j=l(U?M:g,v+Math.PI/2,w*P,k*P),R=Math.cos(v)-Math.sin(v)*P*.74,B=Math.sin(v)+Math.cos(v)*P*.74,L=(.57+.69*j[1]/c)*(.67+.52*U);o(j,R,.23+.73*U,B,z,L,(y%2+.5+.494*P)*.5,(Math.floor(y/2)+.006+.988*U)*.5,e?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const d=g=>[.038*Math.sin(g*6),g*c,.047*Math.sin(g*4)],m=e?t?18:29:t?12:16;let p=d(0);for(let g=0;g<m;g++){const v=g/(m-1),b=e?.22+.67*v:.235+.37*v,x=d(b),w=g*2.39996+.45*i(),y=U=>.065*Math.pow(1-U,.84)+.005;if(g===0){const U=d(.046),j=d(.12);u(p,U,.119,.078,9),u(U,j,.078,y(.12),9),u(j,x,y(.12),y(b),9)}else u(p,x,y(p[1]/c),y(b),5);p=x;const z=e?.13+.68*(1-v):.76*(1-.68*v)+.1*i(),S=e?.04+.15*i():.34+.27*i()-.17*v,M=l(x,w,.49*z,S*.37),k=l(M,w+.6*(i()-.5),.4*z,S*.63),C=(e?.021:.037)*(1-.56*v);if(!t&&g<6){const U=l(x,w+.15*Math.sin(g*3.7),z*.23,S*.31);u(x,U,C*1.14,C*.84),u(U,M,C*.84,C*.68)}else u(x,M,C,C*.68);u(M,k,C*.72,C*.28,3);const P=t||e?2:3;for(let U=0;U<P;U++){const j=w+(U%2?-1:1)*(.52+.6*i())*(U===2?.1:1),R=U===P-1?k:M,B=l(R,j,z*(e?.06:U===2?.14:.33),S*(U===2?.15:.55));u(R,B,C*.42,.004,3);const L=.19+.24*i();if(e){const T=i(),E=.1+.21*T+.19*v;h(B,j,L*(1.12-.27*v),E,(.35-.15*v)*(.82+.32*T)),t||h(B,j+(U?-1:1)*(1.06+.4*T),L*.67,.39-.16*T+.08*v,.15+.1*T)}else h(B,j,L,.43+.32*i(),.38),h(B,j+1.2,L*.52,.57,.31)}}for(let g=0;g<5;g++)h(p,g*f/5,.18,c-p[1],e?.15:.32);return r}const Nl={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Vl=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(r=>[r,e]))),Tl=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Wl=new Set(["motorway","trunk","primary","secondary","tertiary"]),Ol=new Set(["driveway","parking_aisle","alley"]);function Ja(e={}){const t=e.roadClass,r=t==="track",n=Tl.has(t),i=r&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[s,a]=Nl[Vl.get(e.surface)||(i?"loose":"plain")],f=s>=3||/^grade[2-5]$/.test(e.tracktype),c=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,o=Wl.has(t),l=e.oneway===!1,u=e.oneway===!0||!l&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,d=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||Ol.has(e.service),m=s===1&&!(c>=2||(o||e.estimated===!1)&&h>=5.5)||s===2&&c<2,p=!!e.tracktype&&!o&&c<2,g=t==="service"&&c<2;let v=0;!f&&!n&&!r&&!d&&!m&&!p&&!g&&c!==1&&(c>=2?v=!o&&!u&&h>0&&h<4.5?0:c:(e.lanes==null||e.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(e.estimated===!1?v=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):v=2));const b=v?u?2:1:0;return{surface:s,base:a,natural:f,track:r,walk:n,lanes:v,flow:b,centerline:v>=2&&b===1,edgeLine:v>=2&&(h>=5||o)}}function Hl(e){const{surface:t,base:r,natural:n,track:i,walk:s,lanes:a,flow:f}=Ja(e),c=new De(r);t===0&&!e.surface&&(i||s)&&c.setHex(i?9012346:9737101);const o=n||s||i?.12:.45,l=o<.45?c.clone().multiplyScalar(.69):new De(8948104);return{paving:c,curb:l,margin:o,info:[t,a,f,s?2:i?1:0]}}function Gl(){const e=[];return{startRoad(t,r){const n=Hl(t);return e.push({first:r,info:n.info}),n},bindRoads(t){const r=t.attributes.position.count,n=new Uint8Array(r*4);for(let i=0;i<e.length;i++){const{first:s,info:a}=e[i],f=e[i+1]?.first??r;for(let c=s;c<f;c++)n.set(a,c*4)}t.setAttribute("roadInfo",new ka(n,4)),e.length=0}}}const ql=`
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
`,Xl=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Yl=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Kl(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const r=Xl.filter(o=>o[1].test(t));if(r.length!==1)return;const[n,,i,s,a,f,c]=r[0];return{id:n,shell:i,accent:s,roof:a,stripe:f,signHeight:c,rise:1,...Yl.get(t)}}function yo(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function $l(e,t,r){const n=new Map;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,f]=e[s],c=e[i][0]-a,o=e[i][1]-f,l=Math.hypot(c,o),u=yo(l);if(u<6||u>=16||Math.abs(c*t+o*r)>=l*.4)continue;const h=Math.sign(c*r-o*t),d=h*((a+c*.5)*t+(f+o*.5)*r)+l*.35;(!n.has(h)||n.get(h).score<d)&&n.set(h,{score:d,i})}return new Set([...n.values()].map(i=>i.i))}const Zl=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Jl=[8424592,9606806,7572872,8750981,9605258],vt=e=>e-Math.floor(e),Os=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Hs=[10066585,11579308,6776937,8882311,7829625],Ql=[7631989,6579558,8947847,7895417],ec=[9656905,8281418,10252884],tc=[14275267,13353131,13816524],nc=[4936024,8277308,4152954,7107191],oc=[12696496,11183257,7764865,9335139,11906721],sc=[7830913,8685704,7173241],ac=[13813942,13221545,10841435],ic=[6187891,7886410],rc=[9195843,8214346,12170151],lc=[4935767,7030846],cc=[13025975,11647681,10331821],fc=[4023174,4287317,8014911];function uc(e,t,r,n,i=!1){if(i)return{shell:r,roof:n};const s=f=>f[Math.min(f.length-1,Math.floor(vt(t*17.31)*f.length))],a=f=>f[Math.min(f.length-1,Math.floor(vt(t*11.73)*f.length))];if(e===Ce.factory||e===Ce.warehouse){const f=e===Ce.warehouse?Math.floor(vt(t*13.7)*4):Math.floor(vt(t*17.31)*Hs.length);return{shell:Hs[f],roof:a(Ql)}}if(e===Ce.house){const f=vt(t*3.7)<.52;return{shell:s(f?ec:tc),roof:a(nc)}}return e===Ce.shop?{shell:s(oc),roof:a(sc)}:e===Ce.school?{shell:s(ac),roof:a(ic)}:e===Ce.religious?{shell:s(rc),roof:a(lc)}:e===Ce.greenhouse?{shell:13293272,roof:12372686}:e===Ce.barn?{shell:s(cc),roof:a(fc)}:e===Ce.civic?{shell:s([12894391,11843772,12365730]),roof:a([7239808,8159877])}:{shell:r,roof:n}}const fs=1e-9,Qa=e=>e>=17-fs;function hc(e,t,r,n,i,s){if(r<3||t?.industrial===!1||r>=10&&!t?.industrial||!Qa(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let a=1/0,f=-1/0,c=1/0,o=-1/0;for(const[h,d]of e){const m=h*i+d*s,p=d*i-h*s;a=Math.min(a,m),f=Math.max(f,m),c=Math.min(c,p),o=Math.max(o,p)}const l=f-a,u=o-c;return u>=8-fs&&n>=l*.85-fs&&Math.abs(xt(e))>=1.8*l*u?n:0}function dc(e,t,r){let n=1/0,i=1/0,s=0,a=1,f=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[b,x]=e[g],w=b-e[v][0],y=x-e[v][1];n=Math.min(n,b),i=Math.min(i,x);const z=Math.hypot(w,y);if(!z||z<s)continue;const S=w<0||w===0&&y<0?-1:1,M=w*S/z,k=y*S/z;(z>s||M>a||M===a&&k>f)&&(s=z,a=M||0,f=k||0)}const c=vt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=vt(c*23.37),l=hc(e,r,t,s,a,f),u=r?.residential?5:l?4:r?.floors?1:t<10&&Qa(s)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(vt(c*13.51)*5),d=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:Jl[Math.floor(vt(c*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*vt(c*41)),p=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&t>=18){let g=0;for(const y of r.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const v=Kl(r.sign);if(v)return{kind:u,seed:vt(g*.61803398875),pitch:3.8,levels:p,ux:a,uy:f,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[b,x,w]=Os[g%Os.length];return{kind:u,seed:vt(g*.61803398875),pitch:3.8,levels:p,roof:w,shell:b,accent:x,ux:a,uy:f}}return r?.levels?{kind:u,seed:c,pitch:3.8,levels:p,roof:8557194,shell:14473937,ux:a,uy:f}:{kind:u,seed:c,pitch:m,levels:p,roof:d,shell:Zl[u-1][h],ux:a,uy:f,hall:l}}const pc=`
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
    bool brickHouse=house&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // Unknown panel direction: keep the metal finish quiet across the whole wall.
      // A roof pixel says nothing about the finish on the wall below.
      // Keep the shell's neutral value; only vary the light on the metal.
      diffuseColor.rgb*=mix(.94,1.04,style);
      // Soft horizontal courses stop at caps and plinths and fade at distance.
      float courseEdge=abs(fract(uv.y*6.+.5)-.5);
      float course=lineSite(courseEdge,.012,min(.45,aa.y*6.))*(1.-smoothstep(.01,.04,pixel.y));
      course*=smoothstep(.11,.14,uv.y)*(1.-smoothstep(.84,.86,uv.y));
      float capBand=smoothstep(.865-aa.y,.88+aa.y,uv.y)*(1.-smoothstep(.965-aa.y,.98+aa.y,uv.y));
      vec3 capTint=diffuseColor.rgb*.68;
      diffuseColor.rgb=mix(diffuseColor.rgb,capTint,capBand*.84);
      shade*=(1.-.075*course)*(.78+.22*smoothstep(.07,.10,uv.y));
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
    }else if(officeWall){
      vec3 stone=mix(vec3(.29,.28,.26),vec3(.46,.45,.415),style);
      float joints=lineSite(fract(uv.y*5.+.5)-.5,.019,min(.48,aa.y*5.));
      float pilaster=1.-smoothstep(.065,.09+aa.x,edge.x);
      float recess=lineSite(edge.x-.095,.017,aa.x);
      diffuseColor.rgb=mix(diffuseColor.rgb,stone,.82);
      shade*=1.+detail*(.065*pilaster-.21*recess-.12*joints-.18*band);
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
`,mc=`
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
`;function gc(){const e={value:0},t={value:0},r={value:0},n={value:0},i=f=>{const c=new vs({vertexColors:!0,side:en,roughness:f?.98:.8});return c.customProgramCacheKey=()=>f?"site-road-finish-v4":"site-facade-v5",c.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:r});const l=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=l+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=l+`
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
        `+(f?ql:pc)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${mc}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},s=i(!0),a=i(!1);return{road:s,wall:a,...Gl(),setAerial(f){n.value=+(f===!0)},apply(f){e.value=+!!f.night,t.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){s.dispose(),a.dispose()}}}function vc(e,t,r,n,i,s){if(!e||!(s>0)||!n&&!i)return 1;const a=e(t,r),f=s*.66;if(!Number.isFinite(a))return 1;let c=0,o=f;for(const l of[.5,1,1.5,2.25]){const u=e(t+n*f*l,r+i*f*l);if(!Number.isFinite(u))return 1;const h=f*(1-l)-(u-a);if(h<=0)return c+(l-c)*o/(o-h);c=l,o=h}return c}function ei(e,t=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,i=320,s=document.createElement("canvas");s.width=s.height=n;const a=s.getContext("2d");if(!a)return null;const f=new zo(s),c=new gs({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new pt(new zn(i,i),c);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let l="",u;function h(d,m,p,g){u=[d,m,p,g];const[v,b,x]=p?.dir||[.42,.76,-.35],w=-v/Math.max(b,.26),y=-x/Math.max(b,.26),z=[w.toFixed(2),y.toFixed(2),m,d,g].join("/");if(z!==l){l=z,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,n,n),a.setTransform(n/i,0,0,n/i,n/2,n/2),a.fillStyle="white",a.globalAlpha=m?.06:d==="clear"?.35:.14,a.beginPath();for(const{pts:S,H:M,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=w*M,P=y*M;for(let U=0,j=S.length-1;U<S.length;j=U++){const[R,B]=S[j],[L,T]=S[U];(L-R)*P-(T-B)*C<=0||(a.moveTo(R,B),a.lineTo(L,T),a.lineTo(L+C,T+P),a.lineTo(R+C,B+P),a.closePath())}}a.fill(),a.strokeStyle="white";for(const{x:S,z:M,r:k,h:C,evergreen:P,phase:U=0}of t){if(Math.abs(S)>i/2+30||Math.abs(M)>i/2+30)continue;const j=C*vc(r,S,M,w,y,C),R=w*j*.66,B=y*j*.66;a.fillStyle="white";for(const[E,G]of[[.6,.075],[.38,.13],[.21,.26]])a.globalAlpha=G,a.beginPath(),a.arc(S,M,E*k,0,Math.PI*2),a.fill();const L=m?.025:d==="clear"?.14:.063,T=P?1:g==="winter"?.06:g==="spring"?.78:1;if(a.ellipse){a.globalAlpha=L*1.6,a.lineWidth=Math.max(.17,k*.12),a.beginPath(),a.moveTo(S,M),a.lineTo(S+R,M+B),a.stroke(),a.lineWidth=.13,a.globalAlpha=L;for(let E=0;E<18;E++){const G=E*2.39996+S*.81+M*.57,F=E/18,W=P?.26+.7*F:.43+.51*F,q=k*(Math.sin(U)>0?.78:1)*(P?.94-.68*F:.82-.4*F)*(.86+.14*Math.sin(E*17+S)),te=S+W*w*j+q*Math.cos(G),ie=M+W*y*j+q*Math.sin(G);if(a.globalAlpha=L*.68,a.beginPath(),a.moveTo(S+W*w*j*.68,M+W*y*j*.68),a.lineTo(te,ie),a.stroke(),T>.1){a.globalAlpha=L*T;const ue=k*(.28+.1*Math.sin(G));a.beginPath(),a.ellipse(te,ie,ue,.64*ue,G,0,Math.PI*2),a.fill()}}}a.globalAlpha=L*T;for(let E=0;E<5;E++){const G=E*2.4+S,F=E?.39*k:0;a.beginPath(),a.arc(S+R*(.64+.17*E)+F*Math.cos(G),M+B*(.64+.17*E)+F*Math.sin(G),k*(E?.47:.62)*(P?1.2-.15*E:1),0,Math.PI*2),a.fill()}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:S,owner:M}of e)if(M?.mesh?.visible!==!1){a.beginPath();for(const[k,C]of S)a.lineTo(k,C);a.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=k,a.globalAlpha=C,a.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(l="",h(...u))},dispose(){o.geometry.dispose(),c.dispose(),f.dispose()}}}function xc({grid:e,step:t,extent:r,span:n,data:i,offset:s,bearing:a,w:f,d:c,protectedAt:o}){if(!i?.buildings?.length||bs(i)!=="industrial")return;const l=a*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=new Map,m=new Map;function p(v){if(!v.points?.length)return!0;if(m.has(v))return m.get(v);let b=!1;const x=v.points.map(w=>qt(w,a,s));for(let w=1;w<x.length;w++){const[y,z]=x[w-1],[S,M]=x[w],k=Math.hypot(y-S,z-M),C=Math.ceil(k/t);let P;for(let U=0;U<=C&&k>0;U++){const j=(y+(S-y)*U/C)/t+r,R=(z+(M-z)*U/C)/t+r,B=Math.floor(j),L=Math.floor(R),T=j-B,E=R-L,G=B*n+L;if(B<0||L<0||B>=n-1||L>=n-1)continue;const F=(1-Math.max(T,E))*e[G]+Math.min(T,E)*e[G+n+1]+(T>E?(T-E)*e[G+n]:(E-T)*e[G+1]);P!=null&&Math.abs(F-P)>.22*k/C&&(b=!0),P=F}}return m.set(v,!b),!b}for(const v of[...i.buildings,...i.extra||[]]){if(!v.official||v.size||v.holes?.length||v.residential||v.floors!==1||v.industrial===!1||v.landmark||v.sign||v.roofEvidence||!v.points?.length||v.building&&!["factory","warehouse","industrial","hangar"].includes(v.building)||!v.building&&v.useGroup&&v.useGroup!=="unknown"||Math.abs(xt(v.points))<8e3)continue;const b=v.points.map(B=>qt(B,a,s)),x={points:b},w=b.map(B=>B[0]),y=b.map(B=>B[1]),z=[],S=[],M=r-2,k=Math.max(-M,Math.floor(Math.min(...w)/t)-6),C=Math.min(M,Math.ceil(Math.max(...w)/t)+6),P=Math.max(-M,Math.floor(Math.min(...y)/t)-6),U=Math.min(M,Math.ceil(Math.max(...y)/t)+6);for(let B=k;B<=C;B++)for(let L=P;L<=U;L++){const T=B*t,E=L*t,G=Math.sqrt(Te(x,[T,E],!0));if(G>=t*6)continue;const F=(B+r)*n+L+r;G||S.push(e[F]),z.push({k:F,x:T,z:E,gap:G})}if(S.length<5||(S.sort((B,L)=>B-L),S.at(-1)-S[0]<Math.max(10,v.height||0)))continue;const j=S.length>=40&&S.at(-1)-S[0]>20,R=S[Math.floor(S.length/2)];for(const{k:B,x:L,z:T,gap:E}of z){if(Math.max(Math.abs(L)-f/2,Math.abs(T)-c/2)<=t||o(L,T))continue;const G=[s[0]-L*u-T*h,s[1]+L*h-T*u];if(i.roads?.some(te=>(!j||te.bridge||te.tunnel||te.width>10||p(te))&&te.points?.length&&Te(te,G,!1)<(Math.SQRT2*t+uo(te))**2)||!j&&E>=t*4)continue;const F=Math.max(0,(E/t-1.45)/(j?6-1.45:2.55)),W=1-F*F*(3-2*F);if(W<1e-6)continue;const q=d.get(B)||{sum:0,weight:0,blend:0};j&&(q.severe=!0),q.sum+=R*W,q.weight+=W,q.blend=Math.max(q.blend,W),d.set(B,q)}}if(!d.size)return;const g=e.slice();for(const[v,b]of d)g[v]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[v])*b.blend);for(let v=0;v<50;v++){let b=!1;for(const x of d.keys())for(const w of[x-1,x+1,x-n,x+n]){const y=Math.max(d.get(x).severe?t/3:t/4,Math.abs(e[x]-e[w])),z=g[x]-g[w];if(Math.abs(z)<=y+.001)continue;const S=Math.sign(z)*(Math.abs(z)-y);(g[x]-e[x])*S<=0||(g[x]-=Math.sign(S)*Math.min(Math.abs(S),Math.abs(g[x]-e[x])),b=!0)}if(!b){e.set(g);return}}}function bc({offset:e,light:t,locate:r,palette:n,interior:i}){const s=t?16:10,a=Math.floor(540/s),f=new Map,c=new Map,o=new Map,l=[],u=[],h=[];function d(y,z){const S=y*512+z;if(!f.has(S)){const M=e[0]+s*y,k=e[1]+s*z,C=Math.hypot(y,z)*s>=110&&Math.hypot(y,z)*s<=540?r([M,k],s*.72):null;f.set(S,C)}return f.get(S)}const m=[],p=new Set;function g(y,z){const S=y*512+z;if(c.has(S))return c.get(S);const[M,k,C]=d(y,z),P=l.length/3,U=Math.sin(y*31.377+z*97.17)*12133,j=U-Math.floor(U);l.push(M,k+8+2*j,C),m.push(k);const R=new De(n[Math.floor(j*n.length)]).multiplyScalar(.72+.35*j);return u.push(R.r,R.g,R.b),c.set(S,P),P}function v(y,z){const S=Math.min(y,z)*65536+Math.max(y,z);o.delete(S)||o.set(S,[y,z])}for(let y=-a;y<a;y++)for(let z=-a;z<a;z++){if(!d(y,z)||!d(y+1,z)||!d(y+1,z+1)||!d(y,z+1)||!d(y+.5,z+.5))continue;const S=g(y,z),M=g(y,z+1),k=g(y+1,z+1),C=g(y+1,z);p.add(y*512+z),h.push(S,M,k,S,k,C),v(S,M),v(M,k),v(k,C),v(C,S)}if(!h.length)return null;const b=h.length/6,x=new Set;for(const[y,z]of o.values())x.add(y),x.add(z);for(const y of x){const z=l[y*3+1]-m[y];l[y*3+1]=m[y]+1.3+(z-8)*1.35}if(i)for(const y of p)[1,-1,512,-512,511,-511,513,-513].every(z=>p.has(y+z))&&i.add(y);for(const[y,z]of o.values()){const S=l.length/3;for(const M of[y,z])l.push(l[3*M],m[M]-1,l[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(k=>k*.32));h.push(z,y,S,z,S,S+1)}const w=new bt;return w.setAttribute("position",new et(l,3)),w.setAttribute("color",new et(u,3)),w.setIndex(h),w.computeVertexNormals(),w.userData.cells=b,w}function yc([e,t],r,n,i){const s=n?16:10;return i.has(Math.floor((e-r[0])/s)*512+Math.floor((t-r[1])/s))}function wc(e){const t=Math.sqrt(e),r=new Map;function n(s){const a=Math.floor(s[0]/t)*65536+Math.floor(s[1]/t),f=r.get(a);f?f.push(s):r.set(a,[s])}function i([s,a],f){const c=Math.floor(s/t),o=Math.floor(a/t);for(let l=c-1;l<=c+1;l++)for(let u=o-1;u<=o+1;u++){const h=r.get(l*65536+u);if(h){for(const d of h)if((s-d[0])**2+(a-d[1])**2<f)return!0}}return!1}return{add:n,crowded:i}}const hn=480,Gs=32;function ti(e,t){const r=[0];for(let n=t;n<e&&n<=hn;n+=t)r.push(n);for(let n=hn+Gs;n<e&&n<=2080;n+=Gs)r.push(n);return r.push(e),[...r.slice(1).reverse().map(n=>-n),...r]}function qs(e,t,r,n){if(!e?.length)return null;const i=ti(2112,n),s=i.length,a=new Uint8Array(s*s),f=c=>{let o=0,l=s-1;for(;l-o>1;){const u=o+l>>1;i[u]<=c?o=u:l=u}return o};for(const c of e){const o=Array.from({length:s},()=>[]);for(const l of[c.points,...c.holes||[]]){if(!l?.length)continue;let[u,h]=qt(l.at(-1),r,t);for(const d of l){const[m,p]=qt(d,r,t),g=Math.min(h,p),v=Math.max(h,p),b=x=>h===p?u:u+(m-u)*(x-h)/(p-h);for(let x=f(g),w=f(v);x<=w;x++){const y=i[x];g<=y&&y<v&&o[x].push(b(y));const z=h===p?u:b(Math.max(g,y)),S=h===p?m:b(Math.min(v,i[x+1]));if(Math.max(z,S)<i[0]||Math.min(z,S)>i.at(-1)||g>i.at(-1)||v<i[0])continue;const M=f(Math.min(z,S)),k=f(Math.max(z,S))+1;for(let C=M;C<=k;C++)a[x*s+C]=a[(x+1)*s+C]=1}u=m,h=p}}o.forEach((l,u)=>{l.sort((h,d)=>h-d);for(let h=1;h<l.length;h+=2){const d=f(l[h-1]),m=f(l[h]);for(let p=d;p<=m;p++)i[p]>=l[h-1]&&i[p]<=l[h]&&(a[u*s+p]=1)}})}return(c,o)=>!!a[f(o)*s+f(c)]}function Mc(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),r=256;try{t.width=t.height=r;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,r,r);const i=n.getImageData(0,0,r,r).data;return(s,a,f=!1)=>{const c=Math.floor((s-e.west)*r/(e.east-e.west)),o=Math.floor((e.north-a)*r/(e.north-e.south));if(c<0||c>=r||o<0||o>=r)return null;const l=4*(c+o*r),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>d*1.15&&h-d>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>d*1.04&&h-d>4}}catch{return null}finally{t.width=t.height=0}}function Dn(e,t){const r=new Map,n=f=>Math.floor(f/48);function i(f,c=0,o=!1){if(!f.points?.length)return;let l=1/0,u=1/0,h=-1/0,d=-1/0;for(const[g,v]of f.points)l=Math.min(l,g),h=Math.max(h,g),u=Math.min(u,v),d=Math.max(d,v);const m=c+13,p={item:f,radius:c,road:o};for(let g=n(Math.max(l-m,e[0]-t));g<=n(Math.min(h+m,e[0]+t));g++)for(let v=n(Math.max(u-m,e[1]-t));v<=n(Math.min(d+m,e[1]+t));v++){const b=g*1e4+v;r.has(b)||r.set(b,[]),r.get(b).push(p)}}return{add:i,blocked:(f,c)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:l,road:u})=>Te(o,f,!u)<(l+c+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:c})=>Te(c,f,!0)===0)}}function co(e,t=Sa,r=!1){const n=new un({color:e,side:t});return n.onBeforeCompile=i=>{i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function kc(e,t){const r=co(16777215,Sa,!0),n=r.onBeforeCompile,i=Za();return r.userData.crownLayer=!0,t&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>i.dispose()),r.customProgramCacheKey=()=>(e?"horizon-ridge-v4":"horizon-crowns-v5")+(t?"-winter":""),r.onBeforeCompile=s=>{n(s),s.uniforms.crowns={value:i},s.uniforms.canopyRange={value:e||3200},e&&(s.fragmentShader=s.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),s.fragmentShader=`uniform float canopyRange;
`+s.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),s.vertexShader=`attribute vec3 stand; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+s.vertexShader.replace("#include <project_vertex>",`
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
    `),s.fragmentShader=`uniform sampler2D crowns; varying float variation; varying float crownWeight; varying vec4 crownUV;
`+s.fragmentShader.replace("#include <color_fragment>",`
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
        reflectedLight.directDiffuse*=.80;`)},r}function Sc({data:e,nearPoles:t=[],terrain:r,level:n,bearing:i=180,offset:s=[0,0],w:a=0,d:f=0,atlas:c,renderer:o,season:l,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const d=h>0||o?.capabilities?.maxTextureSize<2048,m=e.full||e,p=[...m.roads||e.roads||[],...e.distantRoads||[]],g=(e.forestLots||[]).filter(V=>V?.points?.length),v=[...new Set([...m.land||[],...e.land||[]])],b=[...v.filter(V=>V.kind==="wood"&&V.points?.length),...g],x=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],w=!!(n?.connected&&typeof r?.elevation=="function"),y=w&&x.length>0||g.length>0,{add:z,blocked:S}=Dn(s,w?1800:601),M=Dn(s,w?1800:601);for(const V of v)V.kind==="field"&&M.add(V,2);const k=(V,D)=>Ba(e.coverGrid,V,D)||M.blocked(V,D);for(const V of x)z(V);for(const V of[...v,...e.distantBeach||[],...r?.coast||[]])(!V.kind||V.kind==="water"||V.kind==="beach"||V.ocean)&&z(V,3);for(const V of p)z(V,(V.width||5)/2,!0);const C=V=>qt(V,i,s),P=([V,D])=>Math.hypot(V-s[0],D-s[1]),U=(V,D,Z=600,K=140+D)=>{if(P(V)<K||P(V)>Z-D||ms(e,V)||S(V,D))return;const[N,A]=C(V);if(Math.abs(N)<a/2+D+15&&Math.abs(A)<f/2+D+15)return;const I=n?.(N,A)??0;if(Number.isFinite(I))return[N,I,A]},j=new An,R=[],B=[],L=[],T=[],E=[];j.name="원경 · 수목과 전주 위치 추정",j.position.set(a/2,0,f/2),j.scale.x=-1,j.userData.siteBackdrop=!0;let G=419;const F=()=>(G=G*16807%2147483647)/2147483647,W=Mc(c?.far),q=l==="winter"?[6840916,5726544,6249549]:l==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],te=l==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],ie=[],ue=([V,D])=>{const Z=Math.sin(V*2.41+D*5.83)*10427.47,K=Z-Math.floor(Z),N=K<.46+.21*Math.cos(V/28)+.19*Math.sin(D/35);ie.push(Math.abs(Math.floor(Z))%2,Number(N),K);const A=N?te:q;return{isConifer:N,color:new De(A[Math.floor(F()*A.length)]).multiplyScalar(.82+F()*.2)}},Me=d?y?880:245:y?3e3:680,ve=Dn(s,w?1800:601),oe=Dn(s,w?1800:601);for(const V of b){ve.add(V);for(const D of V.holes||[])oe.add({points:D})}for(const V of v)V.kind==="grass"&&oe.add(V);const ke=(V,D)=>{if(!n)return 0;const[Z,K]=C([V,D]),N=n(Z+12,K),A=n(Z-12,K),I=n(Z,K+12),Y=n(Z,K-12);return[N,A,I,Y].every(Number.isFinite)?Math.hypot(N-A,I-Y)/24:0},le=(V,D)=>{if(!n)return 0;const[Z,K]=C([V,D]),N=n(Z,K);return Number.isFinite(N)?N:0},X=(V,D,Z=!1)=>{const K=[V,D];if(ve.contains(K))return!0;if(oe.contains(K))return!1;if(Rt(e.coverGrid,V,D)>.5)return!0;if(Rt(e.coverGrid,V,D,"grass")>.5)return!1;const N=!Z&&ke(V,D)>=.12;return W?.(V,D,N)??(y&&N&&le(V,D)>12&&Rt(e.coverGrid,V,D,"field")<.3)},ae={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},O=new Set;if(w&&(b.length||e.coverGrid?.length||W)){const V=bc({offset:s,light:d,interior:O,palette:[...te,...q],locate(D,Z){const[K,N]=D;if(!(!ve.contains(D)&&(oe.contains(D)||Rt(e.coverGrid,K,N,"grass")>.5||!(Rt(e.coverGrid,K,N)>.55||W?.(K,N,!0)&&ke(K,N)>.15)))&&!(k(D,Z)||oe.blocked(D,Z)))return U(D,Z,600,100)}});if(V){const D=co(16777215,en);D.vertexColors=!0;const Z=D.onBeforeCompile;D.customProgramCacheKey=()=>"forest-mass-2",D.onBeforeCompile=K=>{Z(K),K.uniforms.forestRange={value:ae[u]??ae.clear},K.vertexShader=`varying vec3 forestPosition;
`+K.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),K.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+K.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Be(new pt(V,D),"산림 수관")}}const ne=y?24:9,H=wc(ne);function Se(V,D=600,Z=!1){if(E.length>=Me||!Z&&O.size&&yc(V,s,d,O))return;const K=D>600&&P(V)>480,N=Z?1.38+.55*F():(K?2.75:2.15)+F()*(K?2.45:2.1),A=U(V,N,D);if(!A||k(V,N*1.06)||H.crowded(V,D>600?ne:9))return;E.push(V),H.add(V);const{isConifer:I,color:Y}=ue(V),[$,Q,ee]=A,re=N*(I?2.8+F()*1.35:2.3+F()*1.35),he=F()*Math.PI*2;R.push([$,Q+re*.5,ee,N*(I?1.82:2.12),re,1,he,Y]),D<=600&&B.push([$,Q+re*.17-.3,ee,.2,re*.35+.6,.2,he,4932411])}if(w&&(W||e.coverGrid?.length||b.length)){const V=d?84:160,D=Math.floor(Me*.8),Z=[];for(let K=0;K<V;K++){const N=K*(d?31:61)%V*2*Math.PI/V,A=Math.cos(N),I=Math.sin(N);let Y=-1/0,$;const Q=[];for(let ee=180;ee<1740;ee+=d?60:32){const re=[s[0]+ee*A,s[1]+ee*I];if(!X(...re)||k(re,6))continue;const he=U(re,6,1800);if(!he)continue;const de=(he[1]+10)/ee;de>Y&&(Y=de,$=re),y&&ee<1580&&he[1]>8&&Q.length<11&&ke(...re)>=.105&&Q.push(re)}$&&Z.push({i:K,c:A,s:I,centre:$,bands:Q.filter(ee=>ee!==$)})}for(let K=0;K<=11&&E.length<D;K++)for(const{i:N,c:A,s:I,centre:Y,bands:$}of Z){if(E.length>=D)break;if(K>$.length)continue;const Q=K===0?Y:$[(N+K-1)%$.length],ee=Q===Y?d?3:6:d?1:2;for(let re=0;re<ee&&E.length<D;re++){const he=(re-(ee-1)/2)*6.9+2*Math.sin(re*5+N),de=F()*12-6;let ge=[Q[0]-I*he+A*de,Q[1]+A*he+I*de];if(!X(...ge)||k(ge,6))continue;let we=U(ge,6,1800);if(!we)continue;if(K>0&&ve.contains(ge)){const He=((N+re+K)%2?1:-1)*(9+de*.48),qe=[ge[0]+A*He,ge[1]+I*He],ce=ve.contains(qe)&&!k(qe,6)&&U(qe,6,1800);ce&&Math.abs(ce[1]-we[1])<7&&(ge=qe,we=ce)}const{isConifer:se,color:me}=ue(ge),[pe,Ee,We]=we,Ze=11.5+F()*10;R.push([pe,Ee+Ze*.45,We,(se?7.8:9.4)+F()*2.8,Ze,1,0,me]),E.push(ge),H.add(ge)}}}const be=E.length,Ae={left:640},ye=ts(p).map(V=>$a(V,null,Ae));if(b.length||e.coverGrid?.length||W){const V=Math.min(Me,E.length+(d?32:96)),D=(N,A)=>X(N,A,!0),Z=[];for(const N of ye){if(N.bridge||N.tunnel||N.ramp||N.motorroad||!(N.width>=2&&N.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(N.roadClass))continue;let A=6;for(let I=1;I<N.points.length;I++){const[Y,$]=N.points[I-1],Q=N.points[I][0]-Y,ee=N.points[I][1]-$,re=Math.hypot(Q,ee);if(re>0&&re<2e3){for(;A<re;A+=11)for(const he of[-1,1]){const de=he*(N.width/2+5.7),ge=[Y+(A*Q-de*ee)/re,$+(A*ee+de*Q)/re],we=P(ge);we>142&&we<480&&Z.push({p:ge,dist:we,ux:Q/re,uy:ee/re})}A-=re}}}let K=0;for(const{p:N,ux:A,uy:I}of Z.sort((Y,$)=>Y.dist-$.dist)){if(E.length>=V||++K>1200)break;const[Y,$]=N;D(Y,$)&&D(Y-2*A,$-2*I)&&D(Y+2*A,$+2*I)&&Se(N,600,!0)}}const Ue=y?3800:2300;if(W||b.length||e.coverGrid?.length)for(let V=0;V<Ue&&E.length<Me;V++){const D=V*2.39996323,Z=145+450*F(),K=s[0]+Z*Math.cos(D),N=s[1]+Z*Math.sin(D);if(!X(K,N))continue;const A=4+Math.floor((y?10:9)*F());for(let I=0;I<A;I++){const Y=K+F()*34-17,$=N+F()*24-12;X(Y,$)&&Se([Y,$])}}if(y)for(let V=0;V<5400&&E.length<Me;V++){const D=(V+317)*2.39996323,Z=220+1360*Math.sqrt(F()),K=s[0]+Z*Math.cos(D),N=s[1]+Z*Math.sin(D);if(ke(K,N)<.1||le(K,N)<=8||!X(K,N))continue;const A=2+Math.floor(4*F());for(let I=0;I<A&&E.length<Me;I++){const Y=K+F()*36-18,$=N+F()*36-18;ke(Y,$)>=.095&&X(Y,$)&&Se([Y,$],1650)}}const Ie=Dn(s,601);E.forEach((V,D)=>{P(V)<=606&&Ie.add({points:[V,V]},R[D][3]/2,!0)});const Re=(V,D)=>{if(Ie.blocked(V,D))return;const Z=U(V,D,600,0);return Z&&{y:Z[1]}};for(const V of ye){if(T.length>=(d?28:70))break;const D=V.width||5;if(V.bridge||V.tunnel||V.ramp||V.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(V.roadClass)||D<2||D>17||!V.points?.length)continue;let Z=Da,K=0,N;for(let A=1;A<V.points.length;A++){const[I,Y]=V.points[A-1],$=V.points[A][0]-I,Q=V.points[A][1]-Y,ee=Math.hypot($,Q);if(ee>0&&ee<3e3){for(;Z<ee&&!(T.length>=(d?28:70));Z+=Ft,K+=Ft){const re=Ea(D),he=[I+(Z*$-re*Q)/ee,Y+(Z*Q+re*$)/ee];if(P(he)+wn<=go){const Ze=t.find(qe=>qe.sign===1&&qe.width===D&&qe.roadClass===V.roadClass&&Math.hypot(qe.en[0]-he[0],qe.en[1]-he[1])<.01);if(!Ze){N=null;continue}const He={...Ze,station:K,near:!0};N&&!N.near&&vo(N,He,Re,B,4),N=He;continue}const de=U(he,wn,600,0);if(!de||T.some(Ze=>Math.hypot(Ze[0]-he[0],Ze[1]-he[1])<28))continue;T.push(he);const[ge,we,se]=de,me=10.9+.9*Math.sin(he[0]+he[1]),pe=Math.PI/2-Math.atan2(Q,$)-i*Math.PI/180;L.push([ge,we+me*.5-.35,se,.34,me+.7,.34,pe,7960171]),B.push([ge,we+me-.6,se,2.3,.22,.22,pe,5262920]);const Ee=[-.91,-.49,.49,.91].map(Ze=>[ge+Math.cos(pe)*Ze,we+me-.37,se-Math.sin(pe)*Ze,.13,.24,.13,0,7831413]);B.push(...Ee);const We={station:K,angle:pe,sign:1,en:he,top:we+me-.25,studs:Ee};vo(N,We,Re,B,4),N=We}Z-=ee}}}function Be(V,D){V.name=D,V.userData.siteBackdrop=V.userData.__noGtao=!0;const Z=V.material.userData.crownLayer?R.reduce((K,N)=>Math.max(K,N[1]),-1/0)+190:56;V.onBeforeRender=(K,N,A)=>{V.geometry.setDrawRange(0,A.matrixWorld.elements[13]>=Z?0:1/0)},j.add(V)}function Qe(V,D,Z,K=co(16777215)){const N=new yn(D,K,V.length),A=new xs,I=new De;V.forEach(([Y,$,Q,ee,re,he,de,ge],we)=>{A.position.set(Y,$,Q),A.scale.set(ee,re,he),V[we][9]?A.quaternion.copy(V[we][9]):A.rotation.set(0,de,0),A.updateMatrix(),N.setMatrixAt(we,A.matrix),N.setColorAt(we,I.set(ge))}),Be(N,Z)}if(R.length){const V=new zn;V.setAttribute("stand",new za(new Float32Array(ie),3)),Qe(R,V,"원경 수관",kc(w?ae[u]??ae.clear:0,l==="winter"))}L.length&&Qe(L,new Qo(.5,.5,1,16),"원경 전주 몸통"),B.length&&Qe(B,new Jo,"원경 줄기와 전주");const Ke=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),je=[];for(const V of x){if(je.length>(d?3500:9600))break;if(Ke.has(V)||!(V.height>0&&V.height<=650)||!V.points?.length||V.points.some(A=>P(A)<140||P(A)>600))continue;const D=jt(V,C,96);if(!D)continue;const Z=D.rings.flat(),K=Z.map(([A,I])=>n?.(A,I)??0),N=K.reduce((A,I)=>A+I,0)/K.length+Number(V.height);if(!(!Number.isFinite(N)||Math.max(...K)>=N)){for(const A of D.faces)for(const I of A)je.push(Z[I][0],N,Z[I][1]);for(const A of D.rings)for(let I=0;I<A.length;I++){const[Y,$]=A[I],[Q,ee]=A.at(I-1),re=Math.min(n?.(Y,$)??0,n?.(Q,ee)??0)-.5;je.push(Y,re,$,Y,N,$,Q,N,ee,Y,re,$,Q,N,ee,Q,re,ee)}Ke.add(V)}}if(je.length){const V=new bt;V.setAttribute("position",new et(je,3)),V.computeVertexNormals(),Be(new pt(V,co(10328718,en)),"원경 미표시 건물")}return j.children.length?(j.userData.detailCounts={trees:E.length,poles:T.length,ridgeTrees:be},{group:j,dispose(){j.removeFromParent();for(const V of j.children)V.dispose?.(),V.geometry.dispose(),V.material.dispose();j.clear()}}):null}function zc(e,t,r,n,i){const s=new Map,a=new Map,f=new Map,c=i?1:-1;for(let u=0;u<t.length/3;u++){const h=c*t[3*u],d=-t[3*u+1],m=t[3*u+2];for(const p of e)m>p.h&&p.contains(h,d)&&s.set(u,Math.min(s.get(u)??1/0,p.h))}if(!s.size)return n;const o=[],l=(u,h,d)=>{if(t[3*u+2]===d)return u;if(t[3*h+2]===d)return h;u>h&&([u,h]=[h,u]);const m=u===h?a:f,p=u+","+h;if(m.has(p))return m.get(p);const g=u===h?0:(d-t[3*u+2])/(t[3*h+2]-t[3*u+2]),v=(x,w,y)=>x[w*u+y]*(1-g)+x[w*h+y]*g,b=t.length/3;return t.push(v(t,3,0),v(t,3,1),d),r.push(v(r,2,0),v(r,2,1)),m.set(p,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],d=n[u+1],m=n[u+2];if(!s.has(h)&&!s.has(d)&&!s.has(m)){o.push(h,d,m);continue}const p=Math.min(s.get(h)??1/0,s.get(d)??1/0,s.get(m)??1/0),g=[h,d,m],v=[],b=[];for(let x=0;x<3;x++){const w=g[x],y=g[(x+1)%3],z=t[3*w+2]-p,S=t[3*y+2]-p;if(z<=0&&v.push(w),z>=0&&b.push(l(w,w,p)),z*S<0){const M=l(w,y,p);v.push(M),b.push(M)}}for(const x of[v,b])for(let w=2;w<x.length;w++)o.push(x[0],x[w-1],x[w])}return o}function Cc(e,t,r,n){let i=1/0,s=-1/0,a=1/0,f=-1/0;for(const[l,u]of t[0])i=Math.min(i,l),s=Math.max(s,l),a=Math.min(a,u),f=Math.max(f,u);if(Math.max(-i,s,-a,f)>=hn-n)return;const c={points:t[0],holes:t.slice(1)},o=(l,u)=>l>=i&&l<=s&&u>=a&&u<=f&&Te(c,[l,u],!0)===0;for(let l=Math.ceil(i/n)*n;l<=s;l+=n)for(let u=Math.ceil(a/n)*n;u<=f;u+=n)if(e(l,u)>r-.1&&o(l,u)){(e.caps??=[]).push({h:r-.1,contains:o});return}}const zt=256;let Xs;function Ac(){const e=new Uint8Array(zt*zt*4);let t=2917;const r=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+r()*19,e[n+1]=r()*255,e[n+2]=90+r()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=r()*zt,s=r()*zt,a=4+r()*9,f=115+r()*112,c=40+155*r();for(let o=Math.floor(s-a);o<=s+a;o++)for(let l=Math.floor(i-a);l<=i+a;l++){const u=(l-i)/a,h=(o-s)/a,d=u*u+h*h;if(d>.9+r()*.19)continue;const m=4*((o+zt)%zt*zt+(l+zt)%zt),p=f*(.54+.38*Math.sqrt(Math.max(0,1-d))-.24*u+.18*h)*(.82+r()*.25);e[m]=Math.min(255,p),e[m+2]=c}}return e}function ni(){Xs??=Ac();const e=new Cn(Xs,zt,zt);return e.wrapS=e.wrapT=On,e.generateMipmaps=!0,e.minFilter=dn,e.magFilter=Xt,e.needsUpdate=!0,e}const Ys={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function oi(e,t){const r=new nt(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:s,weather:a})=>{e.userData.leafSeason.value=s==="winter"?0:s==="spring"?.78:1,r.fromArray(Ys[s]||Ys.summer),a==="snow"?r.lerp(new nt(1.16,1.18,1.22),.42):a==="rain"&&r.multiplyScalar(.83)},!t)return r;const n=ni(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=s=>{s.uniforms.plants={value:n},s.uniforms.seasonTint={value:r},s.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover; cropPhase=rowPhase;`),s.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind; varying float cropPhase;
`+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb*=tint*grain;`)},r}const si=1520,Ct=1024,En=Ct/si,Wo=new WeakMap;function jc(e){const t=new Uint8Array(Ct*Ct);let r=18e5;for(const{points:n,width:i}of e){const s=Math.min(18,Math.max(.65,i*En*.5));for(let a=1;a<n.length;a++){let[f,c]=n[a-1],[o,l]=n[a];const u=Math.abs(o-f)<Math.abs(l-c);u&&([f,c]=[c,f],[o,l]=[l,o]),f>o&&([f,c,o,l]=[o,l,f,c]);const h=(o-f)*En,d=(l-c)*En;if(!(h>0))continue;const m=h*h+d*d;f=f*En+(Ct-1)/2,c=c*En+(Ct-1)/2;const p=Math.max(0,Math.ceil(f-s-1)),g=Math.min(Ct-1,f+h+s+1);for(let v=p;v<=g;v++){const b=c+d*Math.min(1,Math.max(0,(v-f)/h)),x=(s+1)*1.415,w=Math.max(0,Math.ceil(b-x)),y=Math.min(Ct-1,b+x);for(let z=w;z<=y;z++){if(--r<0)return null;const S=Math.max(0,Math.min(1,((v-f)*h+(z-c)*d)/m)),M=Math.sqrt((v-f-h*S)**2+(z-c-d*S)**2),k=u?v*Ct+z:z*Ct+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(s+.5-M))))}}}}return t}function Pc(e){if(!e?.length)return null;Wo.has(e)||Wo.set(e,jc(e));const t=Wo.get(e);if(!t)return null;const r=new Cn(t,Ct,Ct,Ca);return r.generateMipmaps=!0,r.minFilter=dn,r.magFilter=Xt,r.needsUpdate=!0,r}function Uc(e,{data:t,bearing:r=180,offset:n=[0,0]}){const i=e.attributes.position,s=new Uint8Array(i.count*3),a=r*Math.PI/180,f=Math.cos(a),c=Math.sin(a),o=t?.coverGrid;if(o)for(let l=0;l<i.count;l++){const u=i.getX(l),h=i.getY(l),d=n[0]+u*f+h*c,m=n[1]-u*c+h*f;s[3*l]=Math.round(Rt(o,d,m)*255),s[3*l+1]=Math.round(Rt(o,d,m,"field")*255),s[3*l+2]=Math.round(Rt(o,d,m,"grass")*255)}e.setAttribute("siteCover",new jn(s,3,!0))}function Bc(e){const t=e.attributes.position,r=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let i=1;for(;i<n&&t.getX(i)===t.getX(0);)i++;if(i>2&&n%i===0){const s=n/i;for(let a=0;a<n;a++){const f=Math.floor(a/i),c=a%i,o=t.getZ(a),l=t.getX(a),u=t.getY(a);let h=0;for(let d=-1;d<=1;d+=2){let m=0,p=0;for(let g=0;g<3;g++){const b=d*(g===0?1:g===1?3:8),x=a+b*i,w=a+b;f+b>=0&&f+b<s&&(m=Math.max(m,(t.getZ(x)-o)/Math.abs(t.getX(x)-l))),c+b>=0&&c+b<i&&(p=Math.max(p,(t.getZ(w)-o)/Math.abs(t.getY(w)-u)))}h+=Math.min(1,m)+Math.min(1,p)}r[a]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new jn(r,1,!0))}const Ks={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},$s={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Ic=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Rc=`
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
    float street=texture2D(siteRoad,en/${si}.+.5).r;
    float tail=smoothstep(${At-12}.,${At}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${sr}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*ar).toFixed(3)};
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
`;function Fc(e,{w:t,d:r,grain:n,data:i,geometry:s,shore:a,weather:f="clear",season:c="summer",night:o,sun:l,groundSun:u,bearing:h=180,offset:d=[0,0]}){const m=e.material,p=m.clone();Bc(s);const g=Pc(i?.distantRoads),v=ni(),b=h*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...d]),w=k=>{const C=new De(k);return f==="snow"&&C.lerp(new De(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new De(3687519)),{value:C}},[y,z,S,M]=(Ks[c]||Ks.summer).map(w);return p.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:w(7567226),siteShore:{value:a||null},siteSand:w(14929832),siteGrid:{value:x},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Ht(t/2,r/2)},siteSunDir:u||{value:new nt(...l?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:S,siteSoil:M,siteHaze:{value:new De(Ia(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:$s[f]??$s.clear}}),k.vertexShader=Ic+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Rc+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(m.map=p.map,e.material=m),g?.dispose(),v.dispose(),p.dispose()}}function Dc(e,t,r){const n=e.indexOf(0),i=t.indexOf(0),s=t.length;let a,f;const c={minimum:-1/0,ground:0};return(o,l)=>{if(o===a&&l===f||(a=o,f=l,c.minimum=-1/0,c.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(l)))return c;const u=o<0?-1:1,h=l<0?-1:1;let d=n-(o<0?1:0),m=i-(l<0?1:0),p=0;function g(v,b){c.minimum=Math.max(c.minimum,(b-.2)/v+1.7),v===1&&(c.ground=b)}for(;d>=0&&d+1<e.length&&m>=0&&m+1<s;){const v=o===0?1/0:e[o>0?d+1:d]/o,b=l===0?1/0:t[l>0?m+1:m]/l,x=Math.min(v,b,1),w=e[d+1]-e[d],y=t[m+1]-t[m],z=d*s+m,S=r.getZ(z),M=r.getZ(z+s+1),k=o/w-l/y;if(k!==0){const j=(e[d]/w-t[m]/y)/k;j>p&&j<x&&g(j,S+(M-S)*(o*j-e[d])/w)}const C=(o*x-e[d])/w,P=(l*x-t[m])/y,U=r.getZ(z+(C>P?s:1));if(g(x,S*(1-Math.max(C,P))+U*Math.abs(C-P)+M*Math.min(C,P)),x===1)break;v<=b&&(d+=u),b<=v&&(m+=h),p=x}return c}}const Je=16,Ln=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ec({terrain:e,bearing:t=180,offset:r=[0,0],w:n,d:i,data:s,connected:a=!1}){if(typeof e?.elevation!="function")return null;const f=e.elevation(...r);if(!Number.isFinite(f))return null;const c=(s?.full?.land||s?.land||[]).filter(y=>y.kind==="water"&&!y.channel&&y.points?.length>2).map(y=>{let z=1/0,S=1/0,M=-1/0,k=-1/0;for(const[C,P]of y.points)z=Math.min(z,C),M=Math.max(M,C),k=Math.max(k,P),S=Math.min(S,P);return{a:y,l:z-44,b:S-44,r:M+44,t:k+44}}),o=t*Math.PI/180,l=Math.cos(o),u=Math.sin(o),h=a?hn/Je:16,d=2*h+1,m=new Float32Array(d*d),p=a?qs(e.coast,r,t,Je):null,g=a&&e.coast?.length?[...(s?.land||[]).filter(y=>y.kind==="beach"),...s?.distantBeach||[]]:null,v=qs(g,r,t,Je);let b=0;function x(y,z){const S=Math.hypot(y,z);if(S>=2064||p?.(y,z))return 0;const M=r[0]-y*l-z*u,k=r[1]+y*u-z*l,C=Math.max(Math.abs(y)-n/2,Math.abs(z)-i/2);let P=Ln((C-Je)/32);if(a&&(P*=Ln((2064-S)/220)),v?.(y,z)&&(P*=.12),a||(P*=Ln((243-S)/55)*Ln((224-Math.max(Math.abs(M),Math.abs(k)))/45)),!P)return 0;for(const{a:L,l:T,b:E,r:G,t:F}of c){if(M<T||M>G||k<E||k>F)continue;const W=Math.sqrt(Te(L,[M,k],!0));if(P=Math.min(P,Ln((W-23)/21)),P===0)break}if(!P)return 0;const U=S>2e3?2e3/S:1,j=r[0]+(M-r[0])*U,R=r[1]+(k-r[1])*U,B=e.edgeWeight?.(j,R)??1;return B?((e.surfaceElevation??e.elevation)(j,R)-f)*B*P:0}for(let y=-h;y<=h;y++)for(let z=-h;z<=h;z++){const S=x(y*Je,z*Je);if(!Number.isFinite(S))return null;m[(y+h)*d+z+h]=S,b=Math.max(b,Math.abs(S))}if(a&&b>=6&&xc({grid:m,step:Je,extent:h,span:d,data:s,offset:r,bearing:t,w:n,d:i,protectedAt:(y,z)=>{if(p?.(y,z)||v?.(y,z))return!0;const S=[r[0]-y*l-z*u,r[1]+y*u-z*l];return c.some(({a:M})=>Te(M,S,!0)<44**2)||s.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&Te(M,S,!0)===0)}}),!a&&b<.25)return null;function w(y,z){if(a&&Math.max(Math.abs(y),Math.abs(z))>=hn){const R=x(y,z);return Number.isFinite(R)?R:0}const S=y/Je+h,M=z/Je+h,k=Math.floor(S),C=Math.floor(M);if(k<0||k>=d-1||C<0||C>=d-1)return 0;const P=S-k,U=M-C,j=k*d+C;return(1-Math.max(P,U))*m[j]+Math.min(P,U)*m[j+d+1]+(P>U?(P-U)*m[j+d]:(U-P)*m[j+1])}return a&&(w.connected=!0,w.limitRoof=(y,z)=>Cc(w,y,z,Je)),w}function wo(e,t,r,n,i){let s=Math.min(e(t,r),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(r),Math.abs(n),Math.abs(i))>=hn&&(s=Math.min(s,e((t+n)/2,(r+i)/2)));for(let a=0;a<3;a++){const f=a===0?t:a===1?r:t-r,c=a===0?n:a===1?i:n-i,o=Math.max(f,c);for(let l=(Math.floor(Math.min(f,c)/Je)+1)*Je;l<o;l+=Je){const u=(l-f)/(c-f);s=Math.min(s,e(t+(n-t)*u,r+(i-r)*u))}}return s}function Mo(e,t){if(!t)return;const r=Object.entries(e.attributes).filter(([c])=>c!=="normal"),n=r.map(()=>[]),i=e.attributes.position,s=c=>r.flatMap(([,o])=>Array.from(o.array.subarray(c*o.itemSize,(c+1)*o.itemSize))),a=c=>{let o=0;for(let l=0;l<r.length;l++){const u=r[l][1].itemSize;for(let h=0;h<u;h++,o++)n[l].push(o===1?c[o]+t(c[0],c[2]):c[o])}};function f(c,o){if(o===3){for(let b=2;b<c.length;b++)a(c[0]),a(c[b-1]),a(c[b]);return}const l=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of c)u=Math.min(u,l(b)),h=Math.max(h,l(b));const d=Math.round((u+h)/(2*Je))*Je;if(d<=u+1e-5||d>=h-1e-5)return f(c,o+1);const m=[],p=[];let g=c.at(-1),v=l(g)-d;for(const b of c){const x=l(b)-d;if(v*x<0){const w=v/(v-x),y=g.map((z,S)=>z+(b[S]-z)*w);m.push(y),p.push(y)}x<=0&&m.push(b),x>=0&&p.push(b),g=b,v=x}m.length>=3&&f(m,o),p.length>=3&&f(p,o)}for(let c=0;c<i.count;c+=3)f([s(c),s(c+1),s(c+2)],0);r.forEach(([c,o],l)=>e.setAttribute(c,new jn(new o.array.constructor(n[l]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Lc(e){const t=e.attributes.position.array,r=e.index.array,n=new Float32Array(t.length);for(let s=0;s<r.length;s+=3){const a=3*r[s],f=3*r[s+1],c=3*r[s+2],o=t[c]-t[f],l=t[c+1]-t[f+1],u=t[c+2]-t[f+2],h=t[a]-t[f],d=t[a+1]-t[f+1],m=t[a+2]-t[f+2],p=l*m-u*d,g=u*h-o*m,v=o*d-l*h;for(let b=s;b<s+3;b++){const x=3*r[b];n[x]+=p,n[x+1]+=g,n[x+2]+=v}}for(let s=0;s<n.length;s+=3){const a=n[s],f=n[s+1],c=n[s+2],o=1/(Math.sqrt(a*a+f*f+c*c)||1);n[s]=a*o,n[s+1]=f*o,n[s+2]=c*o}const i=new jn(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function ws(e,t,r=!1,n=!1){const{width:i,height:s}=e.parameters,a=t.connected?hn/Je:16,f=x=>{if(t.connected)return ti(n?Math.max(x/2,2112):x/2,Je);const w=[-x/2];for(let y=-a;y<=a;y++)Math.abs(y*Je)<x/2&&w.push(y*Je);return w.push(x/2),w},c=f(i),o=f(s),l=[],u=[],h=[],d=o.length;function m(x,w){const y=r?x:-x,z=-w,S=l.length/3;return l.push(y,z,t(x,w)),u.push(y/i+.5,z/s+.5),S}for(const x of c)for(const w of o)m(x,w);function p(x,w,y){r?h.push(x,y,w):h.push(x,w,y)}for(let x=0;x<c.length-1;x++)for(let w=0;w<d-1;w++){const y=x*d+w,z=y+d,S=y+d+1,M=y+1,k=c[x],C=o[w],P=c[x+1],U=o[w+1];if(P-k===Je&&U-C===Je||Math.max(Math.abs(k),Math.abs(C),Math.abs(P),Math.abs(U))>a*Je){p(y,z,S),p(y,S,M);continue}const j=Je*(Math.floor(k/Je)-Math.floor(C/Je));if(k-U>=j||P-C<=j){p(y,z,S),p(y,S,M);continue}const R=[[y,k,C],[z,P,C],[S,P,U],[M,k,U]],B=[],L=[];for(let T=0;T<4;T++){const[E,G,F]=R[T],[,W,q]=R[(T+1)%4],te=G-F-j,ie=W-q-j;if(te>=0&&B.push(E),te<=0&&L.push(E),te*ie<0){const ue=m(G+(W-G)*te/(te-ie),F+(q-F)*te/(te-ie));B.push(ue),L.push(ue)}}for(const T of[B,L])for(let E=2;E<T.length;E++)p(T[0],T[E-1],T[E])}const g=new bt,v=l.length/3,b=t.caps?zc(t.caps,l,u,h,r):h;return b!==h&&(g.siteGridCount=v),g.setAttribute("position",new et(l,3)),g.setAttribute("uv",new et(u,2)),g.setIndex(b),Lc(g),g.parameters={...e.parameters},n&&!r&&(g.orbitSurface=Dc(c,o,g.attributes.position)),g}function _c(e,t,r){if(!t)return;const n=new Map;function i(a){if(!a?.isMesh||a.geometry.type!=="PlaneGeometry"||a.rotation.x!==-Math.PI/2||!a.userData.reviewGround&&!a.material.isShadowMaterial&&a.name!=="site-weather-ground"&&!(a.userData.siteBackdrop&&a.position.y===.025))return;const f=a.geometry,c=ws(f,t,!1,!!a.userData.reviewGround);let o;t.connected&&a.userData.reviewGround&&r?.grain&&a.material?.isMeshBasicMaterial&&(Uc(c,r),o=Fc(a,{...r,geometry:c})),n.set(a,{original:f,placed:c,reset:o}),a.geometry=c}const s=a=>i(a.child);return e.traverse(i),e.addEventListener("childadded",s),()=>{e.removeEventListener("childadded",s);for(const[a,{original:f,placed:c,reset:o}]of n)o?.(),a.geometry===c&&(a.geometry=f),c.dispose();n.clear()}}function Zs(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,r=document.createElement("canvas");try{r.width=r.height=t;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(s,a,f=!1)=>{const c=Math.floor(t*(s-e.west)/(e.east-e.west)),o=Math.floor(t*(e.north-a)/(e.north-e.south));if(!(c>=0&&o>=0&&c<t&&o<t))return null;const l=4*(c+o*t),u=i[l],h=i[l+1],d=i[l+2];return i[l+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>d*1.16&&h-d>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>d*1.05&&h-d>4}}catch{return null}finally{r.width=r.height=0}}const Nn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Oo=(e,t,r)=>[...new Set([...e||[],...t||[],...r||[]])].filter(Nn),$t=go;function Nc({data:e,terrain:t,level:r,bearing:n=180,offset:i=[0,0],w:s,d:a,atlas:f,renderer:c,season:o,layout:l,sun:u,weather:h,night:d}={}){if(!e||!(s>0&&a>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,p=wi(m),g=c?.capabilities?.maxTextureSize??4096;if(p<2||g<1024)return null;const v=p===2||g<2048,b=v?6:12,x=v?28:64,w=A=>qt(A,n,i),y=r||l?.level||(()=>0),z=e.full||e,S=(e.roads||[]).filter(Nn),{visual:M}=rs({...e,roads:S,full:e.full&&{...z,roads:z.roads||S}}),k=Xa(M,w,s,a,i),C=Oo(z.buildings,e.buildings,e.extra),P=Oo(z.land,e.land,e.distantBeach),U=(e.forestLots||[]).filter(Nn),j=[...P.filter(A=>A.kind==="wood"),...U],R=P.filter(A=>A.kind==="field"),B=(A,I)=>{if(!r&&!l?.level)return 0;const Y=y(A+4,I),$=y(A-4,I),Q=y(A,I+4),ee=y(A,I-4);return[Y,$,Q,ee].every(Number.isFinite)?Math.hypot(Y-$,Q-ee)/8:0};let L=U.length>0;if(!L&&(r||l?.level))for(let A=0;A<16;A++){const I=A*Math.PI/8;if(B(85*Math.cos(I),85*Math.sin(I))>=.14){L=!0;break}}const T=v?L?108:38:L||j.length?320:180,E=[],G=[],F=[],W=[],q=[];function te(A,I=0,Y=!0,$=!1){let Q=1/0,ee=-1/0,re=1/0,he=-1/0;for(const[we,se]of A.points)Q=Math.min(Q,we),ee=Math.max(ee,we),re=Math.min(re,se),he=Math.max(he,se);const[de,ge]=i;de<Q-$t-I||de>ee+$t+I||ge<re-$t-I||ge>he+$t+I||E.push({row:A,l:Q-I,r:ee+I,b:re-I,t:he+I,pad:I,closed:Y,fence:$})}for(const A of[...C,...(e.distantBuildings||[]).filter(Nn)])te(A,.45);for(const A of[...P,...(t?.coast||[]).filter(Nn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&te(A,1);for(const A of Oo(z.roads,M.roads,e.distantRoads))te(A,(A.width||5)/2+.45,!1);for(const A of k)te({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])te({points:[A]},2.5,!1);for(const A of e.gaps||[])te({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});l?.group?.traverse?.(A=>{for(const I of A.userData.treeShadows||[])G.push(I)});function ie(A,I,Y=!1,$=!1,Q=null){const[ee,re]=A,[he,de]=w(A);if(Math.hypot(he,de)+I>$t||Math.max(Math.abs(ee),Math.abs(re))+I>At||Math.abs(he)<s/2+15+I&&Math.abs(de)<a/2+15+I)return;for(const pe of E){if(ee+I<pe.l||ee-I>pe.r||re+I<pe.b||re-I>pe.t||Y&&pe.fence)continue;if((pe.row.points.length===1?(ee-pe.row.points[0][0])**2+(re-pe.row.points[0][1])**2:Te(pe.row,A,pe.closed))<=(pe.pad+I)**2)return}const ge=$?.61:1;if(G.some(pe=>pe!==Q&&(pe.x-he)**2+(pe.z-de)**2<((pe.r+I)*ge+($?0:.28))**2))return;const we=y(he,de);if(!Number.isFinite(we))return;const se=$?1.35:.65,me=$?.35:.1;for(const[pe,Ee]of[[I,0],[0,I],[-I,0],[0,-I]]){const We=y(he+pe,de+Ee);if(!Number.isFinite(We)||Math.abs(We-we)>I*se+me)return}return{x:he,y:we,z:de,r:I,phase:ee*2.137+re*4.711}}let ue=0;const Me=k.filter(A=>A.kind==="fence").sort((A,I)=>{const Y=((A.a[0]+A.b[0])*.5-i[0])**2+((A.a[1]+A.b[1])*.5-i[1])**2,$=((I.a[0]+I.b[0])*.5-i[0])**2+((I.a[1]+I.b[1])*.5-i[1])**2;return Y-$}),ve=v?2.4:2;for(const A of Me){if(ue>=x)break;const[I,Y]=A.a,$=A.b[0]-I,Q=A.b[1]-Y,ee=Math.hypot($,Q),re=Math.max(1,Math.ceil(ee/ve)),he=A.height??1.4,de=A.agri?.075:.095,ge=A.agri?4020292:5988711,we=A.agri?6060131:9212568;for(let se=0;se<=re&&ue<x;se++){const me=ie([I+$*se/re,Y+Q*se/re],.12,!0);if(!me)continue;const{x:pe,y:Ee,z:We}=me;G.push(me),ue++,W.push([pe,Ee+he*.5-.11,We,de,he+.22,de,0,ge],[pe,Ee+he+.02,We,de*1.34,.06,de*1.34,0,we])}}const oe=(A,I)=>A[0]-I[0]||A[1]-I[1],ke=ts(S);let le=ke;ke.length===S.length?M.roads!==S&&(le=ts(M.roads)):ke.some(A=>A.points.length>2)&&(le=rs({roads:ke}).visual.roads);const X=[],ae=[];for(const A of le){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||F.length>=b)continue;let I=Da,Y=0,$;const Q=A.points.reduce((ee,re,he,de)=>he?ee+Math.hypot(re[0]-de[he-1][0],re[1]-de[he-1][1]):0,0);for(let ee=1;ee<A.points.length&&F.length<b;ee++){const[re,he]=A.points[ee-1],de=A.points[ee][0]-re,ge=A.points[ee][1]-he,we=Math.hypot(de,ge);if(we>0&&we<2e3){for(;I<we&&F.length<b;I+=Ft){if(Y+I<4||Q-Y-I<4||I<4&&ee>1&&!es(A.points[ee-2],A.points[ee-1],A.points[ee])||we-I<4&&ee+1<A.points.length&&!es(A.points[ee-1],A.points[ee],A.points[ee+1]))continue;const se=Y+I,me=-Math.atan2(ge,de)-n*Math.PI/180+Math.PI/2,pe=He=>[re+(I*de-He*ge)/we,he+(I*ge+He*de)/we],Ee=Ea(A.width),We=pe(Ee);if(Math.hypot(We[0]-i[0],We[1]-i[1])+wn>$t)continue;const Ze=$?.sign===-1&&Math.abs(se-$.station-Ft)<.01;for(let He=Ze?-1:0;He<=1;He++){const qe=He===0?1:-1,ce=qe===1?We:pe(-Ee),Ge=ie(ce,wn);if(!Ge||F.some(Pe=>Math.hypot(Pe.x-Ge.x,Pe.z-Ge.z)<23))continue;const{x:ot,y:J,z:fe}=Ge,xe=8.65+.36*Math.sin(ot+fe);if(He<0&&!vo($,{sign:qe,station:se,angle:me,en:ce,top:J+xe-.13},(Pe,Ne)=>ie(Pe,Ne,!1,!1,$.pos),null))continue;F.push(Ge),W.push([ot,J+xe/2-.3,fe,.21,xe+.6,.21,0,10328462,!0],[ot,J+xe-.43,fe,2.15,.13,.13,me,7169886]);for(const Pe of[-.91,-.49,.49,.91])W.push([ot+Math.cos(me)*Pe,J+xe-.25,fe-Math.sin(me)*Pe,.11,.24,.11,0,7831413]);const Oe={pos:Ge,en:ce,sign:qe,angle:me,width:A.width,roadClass:A.roadClass,station:se,top:J+xe-.13,studs:W.slice(-4)};if(vo($,Oe,(Pe,Ne)=>ie(Pe,Ne,!1,!1,$.pos),W)&&X.push({points:[$.en,ce],bottom:Math.min($.top,Oe.top)-.62}),$=Oe,ae.push(Oe),qe===1&&Math.hypot(ot,fe)>go-Ft-wn)for(const Pe of[-Ft,Ft]){if(Oe.station+Pe<0||Oe.station+Pe>Q)continue;const Ne=[ce[0]+Pe*de/we,ce[1]+Pe*ge/we],[Ve,st]=w(Ne);if(Math.hypot(Ve,st)+wn<=go)continue;const ft=y(Ve,st);Number.isFinite(ft)&&X.push({points:[ce,Ne],bottom:Math.min(Oe.top,ft+9.75)-.62})}G.push(Ge);break}}Y+=we,I-=we}}}const O=Zs(f?.near),ne=Zs(f?.far),H=(A,I,Y=!1)=>O?.(A,I,Y)??ne?.(A,I,Y),Se=(A,I)=>A.some(Y=>Te(Y,I,!0)===0),be=P.filter(A=>A.kind==="grass").concat(j.flatMap(A=>(A.holes||[]).map(I=>({points:I}))));let Ae=13791;const ye=()=>(Ae=Ae*16807%2147483647)/2147483647;function Ue(A,I,Y=!1,$=!1){if(!$&&(Ba(e.coverGrid,A,I)||R.some(ee=>Te(ee,A,!0)<=I*I)))return;const Q=ie(A,I,!1,Y);if(Q){for(const ee of X)if(Te(ee,A,!1)<(I+1.1)**2&&(Q.cap=Math.min(Q.cap??1/0,ee.bottom-Q.y-1.85),Q.cap<2))return;return Q}}function Ie(A,I=!1){G.push(A);const{x:Y,y:$,z:Q,r:ee}=A,re=I?.58+ee*(.64+.46*ye()):.48+ee*(.55+.5*ye()),he=I?ee*(.76+.22*ye()):ee*(.72+.28*ye());q.push([Y,$-.15,Q,ee,re,he,ye()*6.283,new De(.72+.24*ye(),.75+.22*ye(),.7+.22*ye()),I?1:0,null,A.cap,A.phase])}const Re=[];for(const A of le){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const I=[];let Y=6;for(let $=1;$<A.points.length;$++){const[Q,ee]=A.points[$-1],re=A.points[$][0]-Q,he=A.points[$][1]-ee,de=Math.hypot(re,he);if(de>0&&de<2e3){for(;Y<de;Y+=11){const ge=Y;for(const we of[-1,1]){const se=we*(A.width/2+3.1),me=[Q+(ge*re-se*he)/de,ee+(ge*he+se*re)/de],pe=Math.hypot(me[0]-i[0],me[1]-i[1]);pe<$t&&I.push({p:me,dist:pe})}}Y-=de}}I.sort(($,Q)=>$.dist-Q.dist||oe($.p,Q.p)),I.forEach(($,Q)=>Re.push({...$,rank:Q}))}for(const{p:A}of Re.sort((I,Y)=>I.rank-Y.rank||I.dist-Y.dist||oe(I.p,Y.p))){if(q.length>=(v?16:32))break;if(Se(R,A))continue;const I=Ue(A,1.32+ye()*1.15);!I||q.some(([Y,,$])=>Math.hypot(I.x-Y,I.z-$)<8)||Ie(I,q.length%4===1)}const Be=q.length;let Qe=0;const Ke=Math.min(T-q.length,v?24:84);for(const A of qr(R,i,$t,Ke,I=>Ue(I,1.18,!1,!0))){const I=Ue(A,1.18,!1,!0);if(I&&(I.cap=Math.min(I.cap??1/0,3.1+.42*Math.sin(I.phase)),Ie(I),++Qe>=Ke))break}const je=v?L?920:380:L||j.length?2600:1100;if(O||ne||j.length||e.coverGrid?.length||L)for(let A=0;A<je&&q.length<T;A++){const I=A*2.399963,Y=16+116*Math.sqrt(ye()),$=i[0]+Y*Math.cos(I),Q=i[1]+Y*Math.sin(I),ee=[$,Q],[re,he]=w(ee),de=B(re,he)>=.15,ge=Se(j,ee);if(!ge&&Se(be,ee))continue;const we=ge||Rt(e.coverGrid,$,Q)>=.52;if(!we&&Rt(e.coverGrid,$,Q,"grass")>.5)continue;if(!we){if(de&&!O&&!ne){if(C.some(me=>Te(me,ee,!0)<225))continue}else if(!H($,Q,de)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([me,pe])=>H($+me,Q+pe,de)).length<(de?2:3))continue}const se=Ue(ee,1.25+(we?2.85:2.35)*ye(),we||de);se&&Ie(se,ye()<(de||Se(U,ee)?.54:.44))}if(!q.length&&!W.length)return null;const V=new An,D=new xs,Z=new De;V.name="근경 식생·도로변 시설",V.userData.siteBackdrop=!0,V.userData.counts={trees:q.length,roadside:Be,poles:F.length,posts:ue},Qe&&(V.userData.counts.orchardTrees=Qe),V.position.set(s/2,0,a/2),V.scale.x=-1;function K(A,I,Y,$){const Q=new yn(I,Y,$.length);Q.name=A,Q.receiveShadow=!0,Q.userData.siteBackdrop=Q.userData.__noGtao=!0,$.forEach(([ee,re,he,de,ge,we,se,me],pe)=>{D.position.set(ee,re,he),D.scale.set(de,ge,we),$[pe][9]?D.quaternion.copy($[pe][9]):D.rotation.set(0,se,0),D.updateMatrix(),Q.setMatrixAt(pe,D.matrix),Q.setColorAt(pe,Z.set(me))}),I.morphAttributes.position&&($.forEach((ee,re)=>Q.setMorphAt(re,{morphTargetInfluences:[ee[8]?1:0]})),Q.morphTexture.needsUpdate=!0),V.add(Q)}W.length&&K("도로변 전주·울타리 기둥",Qr(W),new un,W);let N;if(q.length){const A=oi(V,null);V.userData.applySeason({season:o});const I=[],Y=[q.filter($=>!$[8]),q.filter($=>$[8]===1)];!Qe&&(!Y[0].length||!Y[1].length)&&(Y[0]=q.filter(($,Q)=>Q%2===0),Y[1]=q.filter(($,Q)=>Q%2===1));for(let $=0;$<2&&$<q.length;$++){const Q=Y[$];if(!Q.length)continue;const ee=$===1,re=_l(ee,v);let he=0;for(let ge=1;ge<re.pos.length;ge+=3)he=Math.max(he,re.pos[ge]);for(const ge of Q)ge[10]&&(ge[4]=Math.min(ge[4],ge[10]/he)),I.push({x:ge[0],z:ge[2],r:ge[3],h:he*ge[4],evergreen:ee,phase:ge[11]});cs(V,"근경 수목",re,A,ee?"pine":"broad");const de=V.children.at(-1);V.remove(de),de.geometry.setAttribute("treePhase",new za(Float32Array.from(Q,ge=>ge[11]),1)),K(de.name,de.geometry,de.material,Q)}if(delete V.userData.treeShadows,c?.domElement&&(N=ei([],I,y)),N){if(r||l?.level){const $=N.mesh.geometry;N.mesh.geometry=ws($,y,!0),$.dispose()}N.mesh.name="근경 수목 그림자",N.paint(h,d,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),V.add(N.mesh)}}return{group:V,poleEnds:ae,dispose(){V.removeFromParent(),N&&(V.remove(N.mesh),N.dispose(),N=null);for(const A of V.children)A.dispose(),A.geometry.dispose(),A.material.dispose();V.clear()}}}const us=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Vn=512,Ho=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Vc=`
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
}`,Tc=`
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
}`,Wc=`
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
}`;function Js(e,t){const r=new Aa(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=Xt,n.magFilter=Xt,n.wrapS=Bs,n.wrapT=Bs,n.generateMipmaps=!1;return r}function Oc(e,t){const r=t?.image;if(!e?.render||!r?.width||!r?.height)return null;const n=Math.max(64,Math.min(1024,r.width>=512?r.width>>1:r.width)),i=Math.max(64,Math.min(1024,r.height>=512?r.height>>1:r.height)),s=Js(n,i),a=Js(n,i),f=new bt;f.setAttribute("position",new et([-1,-1,0,3,-1,0,-1,3,0],3));const c=new Wi(-1,1,1,-1,0,1),o=new Oi,l=new pt(f,null);l.frustumCulled=!1,o.add(l);const u=new Ro({glslVersion:Fo,vertexShader:Ho,fragmentShader:Vc,uniforms:{nearMap:{value:t},texel:{value:new Ht(1/r.width,1/r.height)}},depthTest:!1,depthWrite:!1}),h=new Ro({glslVersion:Fo,vertexShader:Ho,fragmentShader:Tc,uniforms:{featA:{value:a.textures[0]},featB:{value:a.textures[1]},stepUv:{value:new Ht(1/n,1/i)}},depthTest:!1,depthWrite:!1}),d=new Ro({glslVersion:Fo,vertexShader:Ho,fragmentShader:Wc,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new Ht(1/n,0)}},depthTest:!1,depthWrite:!1}),m=e.getRenderTarget(),p=e.autoClear;try{e.autoClear=!1,l.material=u,e.setRenderTarget(a),e.render(o,c),l.material=h,e.setRenderTarget(s),e.render(o,c),l.material=d,e.setRenderTarget(a),e.render(o,c),d.uniforms.srcA.value=a.textures[0],d.uniforms.srcB.value=a.textures[1],d.uniforms.axisStep.value.set(0,1/i),e.setRenderTarget(s),e.render(o,c)}catch{return s.dispose(),null}finally{e.setRenderTarget(m),e.autoClear=p,a.dispose(),u.dispose(),h.dispose(),d.dispose(),f.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:n,height:i,bytes:n*i*4*2,dispose(){s.dispose()}}}const Hc=`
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
};`;async function Gc(e,t,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Hc],{type:"text/javascript"})),i=new Worker(n);return new Promise((s,a)=>{const f=()=>{r?.removeEventListener("abort",c),i.terminate(),URL.revokeObjectURL(n)},c=()=>{f(),a(new DOMException("Aborted","AbortError"))};if(r?.aborted){c();return}r?.addEventListener("abort",c,{once:!0}),i.onmessage=o=>{f(),s(o.data?.ok?new Uint8Array(o.data.buffer):null)},i.onerror=()=>{f(),s(null)},i.postMessage({urls:e,size:t})})}async function qc(e,t,r){const n=t*t*4,i=new Uint8Array(n*e.length),s=document.createElement("canvas");s.width=s.height=t;try{const a=s.getContext("2d",{willReadFrequently:!0});for(let f=0;f<e.length;f++){const c=await fetch(e[f],{mode:"same-origin",credentials:"omit",signal:r});if(!c.ok)throw new Error("material");const o=await createImageBitmap(await c.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==t||o.height!==t)throw new Error("material size");a.drawImage(o,0,0),i.set(a.getImageData(0,0,t,t).data,f*n)}finally{o.close()}}return i}finally{s.width=s.height=0}}async function Xc(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",i=us.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),s=await Gc(i,Vn,e)??await qc(i,Vn,e),a=new Hi(s,Vn,Vn,us.length);return a.wrapS=a.wrapT=On,a.generateMipmaps=!0,a.minFilter=dn,a.magFilter=Xt,a.anisotropy=t,a.needsUpdate=!0,a}function Yc(e,t,r,n){const i=e.domElement;let s,a=!1,f=t;const c={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new nt(...n.dir).normalize()}};let o=!1,l=!1,u=null;function h(v){l||(f=v,!(a||!v?.near?.texture)&&(u?.dispose(),u=Oc(e,v.near.texture),c.scanWeightA.value=u?.weightA??null,c.scanWeightB.value=u?.weightB??null,c.scanWeightsReady.value=u?1:0))}h(t);async function d(){const v=s=new AbortController,{signal:b}=v,x=setTimeout(()=>v.abort(),14e3);try{const w=e.capabilities.getMaxAnisotropy?.()||1,y=await Xc(b,w);if(l||b.aborted)throw y.dispose(),new Error("aborted");c.scanDetail.value=y,c.scanReady.value=1,i.dataset.groundDetail=`${Vn}x${us.length}`,r()}catch{!l&&!a&&s===v&&(i.dataset.groundDetail="fallback")}finally{clearTimeout(x)}}function m(){s?.abort(),s=null,c.scanReady.value=c.scanWeightsReady.value=0,c.scanDetail.value?.dispose(),c.scanDetail.value=null,u?.dispose(),u=null,c.scanWeightA.value=c.scanWeightB.value=null,o&&delete i.dataset.groundDetail,o=!1}function p(){a=!0,m()}function g(){if(!(!a||l)){a=!1;try{h(f)}catch{u=null}r()}}return i.addEventListener?.("webglcontextlost",p),i.addEventListener?.("webglcontextrestored",g),{uniforms:c,updateAtlas(v){h(v)},consider(v){o||l||a||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(o=!0,i.dataset.groundDetail="loading",d())},dispose(){l=!0,i.removeEventListener?.("webglcontextlost",p),i.removeEventListener?.("webglcontextrestored",g),f=null,m()}}}const Qs=`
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

  // 상대 반사색만 보정한다. 포장은 중립, 흙·자갈은 따뜻하게, 식생은 잎색으로.
  // 청록 그림자도 초과녹색 지수가 높아 풀로 오인된다. 녹지 근거나 녹색 피크가 필요하다.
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
`;async function Kc(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([Mi(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:s,width:a,height:f,type:c}=new r().parse(i);if(a!==1024||f!==512||s.length!==4*a*f)return null;const o=new Cn(s,a,f,Gi,c);return o.colorSpace=qi,o.wrapS=On,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=dn,o.magFilter=Xt,o.needsUpdate=!0,new Hn({side:ja,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new De},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function ea(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function $c({skyScene:e,renderer:t,wake:r}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let s=0,a=null,f=null,c=null,o=null,l,u=!1;function h(){s++,a&&n.material===f&&(n.material=a),a=null}function d(){i?.dataset?.aerial!=="active"&&h()}i?.addEventListener?.("neo-aerial",d);function m(){if(!c){const v=o=new AbortController;l=setTimeout(()=>v.abort(),12e3),c=Kc(v.signal).then(b=>b&&(u||v.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(l))}return c}async function p(v,b=v){const x=a?.uniforms??n?.material?.uniforms,w=x?.night?.value||(x?.cover?.value??0)>.5;if(u||w||!n||i?.dataset?.aerial!=="active"||!ea(v,b))return h(),!1;const y=++s,z=n.material,S=f||await m();if(!S||u||y!==s||i.dataset.aerial!=="active"||n.material!==z||!ea(v,b))return!1;z!==S&&(a=z);const M=S.uniforms;return M.horizon.value.copy(a.uniforms?.horizon?.value??new De(12374749)),M.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),M.targetAlt.value=v.alt*Math.PI/180,n.material=S,r?.(),!0}function g(){u||(u=!0,h(),i?.removeEventListener?.("neo-aerial",d),clearTimeout(l),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=c=o=null)}return{show:p,pause:h,dispose:g}}const ta=[60,80],fo=`smoothstep(${ta[0]}.,${ta[1]}.,length(blendView))`,Go=new WeakMap;function ai(e){return Go.has(e)||Go.set(e,{value:0}),Go.get(e)}function na(e,t=0){ai(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Zc(e,t,r,n,i){const s=new Map;function a(c){const o=t?.__neoTexCache?.near,l=c?.material;if(!o||l?.map!==o||!l.isMeshBasicMaterial||!l.transparent||!c.userData.siteBackdrop||s.has(c))return;const u=l.clone(),h=c.geometry.parameters,d=c.position,m=({position:p})=>new nt((p.x-d.x)/h.width,(p.z-d.z)/h.height,Math.max(p.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(p,g){l.onBeforeCompile.call(this,p,g),p.uniforms.yardAerialRadius=ai(e),p.vertexShader=`varying vec3 blendView;
`+p.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(p.uniforms.yardKey={value:m(i[0])},p.uniforms.yardFill={value:m(i[1])},p.uniforms.yardRatio={value:new Ht(1,h.height/h.width)}),p.fragmentShader=p.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${fo};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},c.material=u,s.set(c,()=>{c.material===u&&(c.material=l),u.dispose()})}for(const c of e.children)a(c);const f=c=>a(c.child);return e.addEventListener("childadded",f),()=>{e.removeEventListener("childadded",f);for(const c of s.values())c();s.clear()}}const hs=Math.PI/180,Jc=2*Math.PI*6378137,Qc=Math.atan(Math.sinh(Math.PI))/hs,ef=19,tf=(e,t)=>(e%t+t)%t,Ot=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function nf(e,t){const r=2**t;return{n:r,step:e.metres/r,x:e.x*r,y:e.y*r}}function of(e,t,r){const{c:n,s:i}=e;return[-t*n+r*i,-t*i-r*n]}function ii(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function sf(e,t){return ii(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ri(e,t,[r,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[r,n],[r+i,n],[r+i,n+i],[r,n+i]]}}function oa(e,t,r,n,i){const{x:s,y:a,n:f,step:c}=nf(e,t),o=n/c,l=Math.floor(s-o),u=Math.ceil(s+o),h=Math.max(0,Math.floor(a-o)),d=Math.min(f,Math.ceil(a+o)),m=u-l,p=d-h;if(m<1||p<1||m>f||m*p>i)return null;const g=(x,w)=>of(e,(x-s)*c,(a-w)*c),v=[];for(let x=h;x<d;x++)for(let w=l;w<u;w++){const y={z:t,x:tf(w,f),y:x},z=[g(w,x),g(w+1,x),g(w+1,x+1),g(w,x+1)];v.push(ri({tile:y,col:w-l,row:x-h,inner:r,outer:n,corners:z},y,[0,0,1]))}const b={z:t,columns:m,rows:p,metresPerTile:c,west:(l-s)*c,north:(a-h)*c,corners:[g(l,h),g(u,h),g(u,d),g(l,d)]};return{cells:v,bounds:b}}function af(e={}){const{origin:t,offset:r=[0,0],bearing:n=180,nearRadius:i=170,farRadius:s=920,farZoom:a=16,maxTiles:f=74}=e||{},{longitude:c,latitude:o}=t||{};if(!Array.isArray(r)||r.length!==2||![c,o,n,i,s,...r].every(Number.isFinite)||Math.abs(c)>180||Math.abs(o)>Qc||!(i>0&&s>i)||![16,17].includes(a)||!Number.isSafeInteger(f)||f<0)return Ot("invalid");const l=o*hs,u=n%360*hs,h=Jc*Math.cos(l),d={metres:h,c:Math.cos(u),s:Math.sin(u),x:(c+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(l))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||s>=h/2||d.y-s/h<0||d.y+s/h>1)return Ot("extent");const m=oa(d,ef,0,i,f);if(!m)return Ot("budget");const p=m.cells;for(let g=a;g>=16;g--){const v=oa(d,g,i,s,f-p.length);if(!v)continue;const b=v.cells;return{mode:"aerial",reason:null,frame:d,nearRadius:i,farRadius:s,farZoom:g,near:p,far:b,nearGrid:m.bounds,farGrid:v.bounds,tiles:[...p,...b].map(x=>x.tile)}}return Ot("budget")}function rf(e,t){if(e?.mode!=="aerial")return Ot(e?.reason||"invalid");const r=t?.tiles;if(!Array.isArray(r)||r.length!==e.tiles.length)return Ot("incomplete");const n=[...e.near,...e.far],i=[];for(let s=0;s<n.length;s++){const a=n[s],f=r[s];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return Ot("missing");if(!ii(a.tile,f.tile))return Ot("mismatch");const c=sf(a.tile,f.source);if(!c)return Ot("mismatch");i.push(ri(a,f.source,c))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function lf(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function cf({z:e,x:t,y:r}){const n=lf(e);if(![t,r].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:r}}const Tt=({z:e,x:t,y:r})=>[e,r,t].join("/"),Kn=({z:e,x:t,y:r})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(r/2)});function jo(e){try{e?.close()}catch{return!1}}async function ff(e,t,r,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),s=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(s))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const a=await i.blob();if(n.aborted||!(a?.size>=1024))return null;const f=await r(a,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(jo(f),null):f}function uf(e,t,r){return new Promise(n=>{const i=new AbortController;let s=!1;function a(o){if(s){jo(o);return}s=!0,clearTimeout(c),r.delete(f),n(o)}function f(){a(null),i.abort()}const c=setTimeout(f,t.timeoutMs);r.add(f),ff(e,t.fetchImpl,t.decode,i.signal).then(a,()=>a(null))})}function hf(e,t,r){r.users++;const n=e.z!==t.z,i=r.image.width/(n?2:1),s=r.image.height/(n?2:1);let a=!1;return{tile:e,source:t,sw:i,sh:s,sx:n?e.x%2*i:0,sy:n?e.y%2*s:0,get bitmap(){return a?null:r.image},release(){a||(a=!0,--r.users===0&&(jo(r.image),r.image=null))}}}function df({urlFor:e,fetchImpl:t,decode:r=s=>globalThis.createImageBitmap(s),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const s={fetchImpl:t,decode:r,timeoutMs:n},a=new Set;let f=0;function c(){for(;f<i&&a.size;){const h=a.values().next().value;a.delete(h),h()}}function o(h,d){return new Promise((m,p)=>{function g(){a.delete(v),m(null)}function v(){d.delete(g),f++,h().then(m,p).finally(()=>{f--,c()})}a.add(v),d.add(g),c()})}async function l(h,{signal:d,requireComplete:m=!1}={}){const p=Array.from(h,cf),g=new Set;let v=!1;const b=new Map,x=new Map,w=()=>{for(const k of g)k();g.clear()};function y(){if(d?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function z(k,C){if(!e||!t||d?.aborted)return null;let P;try{P=e({...k,path:Tt(k)})}catch{return null}if(!P)return null;for(let U=0;U<C&&!v&&!d?.aborted;U++){const j=await uf(P,s,g);if(j)return{image:j,users:0}}return null}async function S(k){const C=Kn(k),P=Tt(C);return b.has(P)||b.set(P,o(()=>z(C,1),g).then(U=>(x.set(P,U),U))),b.get(P)}async function M(k,C,P=!1){const U=[];for(const B of k){const L=Tt(B);x.has(L)||(x.set(L,null),U.push(B))}let j=0;async function R(){for(;j<U.length&&!v&&!d?.aborted;){const B=U[j++],L=await o(()=>z(B,C),g);x.set(Tt(B),L),P&&!L&&!v&&!d?.aborted&&(!B.z||!await S(B))&&(v=!0,w())}}await Promise.all(Array.from({length:Math.min(i,U.length)},R)),y()}y(),d?.addEventListener("abort",w,{once:!0});try{const k=new Set(p.map(Tt)),C=m&&!p.some(j=>j.z>0&&k.has(Tt(Kn(j))));if(await M(p,3,C),v)return{tiles:p.map(()=>null),release(){}};const P=p.filter(j=>j.z>0&&!x.get(Tt(j)));P.length&&await M(P.map(Kn),1),y();const U=p.map(j=>{const R=x.get(Tt(j))||!j.z?j:Kn(j),B=x.get(Tt(R));return B?hf(j,R,B):null});return{tiles:U,release(){for(const j of U)j?.release()}}}finally{d?.removeEventListener("abort",w);for(const k of x.values())k&&!k.users&&jo(k.image);x.clear()}}async function u(h,d){return(await l([h],d)).tiles[0]}return{loadTile:u,loadTiles:l}}const pf=df({urlFor:({path:e})=>_i({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),xn=256;function $n(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function mf(e){const t=[];function r(){e?.removeEventListener("abort",r);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:r}}function gf(e,t,r,n=.35){const i=new Uint8ClampedArray(e),s=t*4,a=1+4*n;for(let f=1;f<r-1;f++)for(let c=1;c<t-1;c++){const o=f*s+c*4;for(let l=0;l<3;l++){const u=o+l;e[u]=a*i[u]-n*(i[u-4]+i[u+4]+i[u-s]+i[u+s])}}return e}function sa(e,t,r,n,[i,s],a,f=!1){const c=document.createElement("canvas");c.width=e.columns*xn,c.height=e.rows*xn;try{const o=c.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:m,row:p}=t[d],{bitmap:g,sx:v,sy:b,sw:x,sh:w}=r[n+d];o.drawImage(g,v,b,x,w,m*xn,p*xn,xn,xn)}if(f){const d=o.getImageData(0,0,c.width,c.height);gf(d.data,c.width,c.height),o.putImageData(d,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const l=new zo(c);a.push(l),l.colorSpace=Co,l.flipY=!1;const u=e.west+i,h=e.north+s;return{texture:l,west:u,north:h,east:u+e.columns*e.metresPerTile,south:h-e.rows*e.metresPerTile}}catch(o){throw c.width=c.height=0,o}}async function vf({pin:e,offset:t=[0,0],bearing:r=180,signal:n}={}){if($n(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=af({origin:e,offset:t,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const s=[...t],{textures:a,dispose:f}=mf(n);let c,o=!1;try{c=await pf.loadTiles(i.tiles,{signal:n,requireComplete:!0}),$n(n);const l=rf(i,c);if(l.mode!=="aerial")return null;const u=sa(l.nearGrid,l.near,c.tiles,0,s,a,!0),h=sa(l.farGrid,l.far,c.tiles,l.near.length,s,a);return $n(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(l){if($n(n),l?.name==="AbortError")throw l;return null}finally{c?.release(),o||f()}}const aa=3;function xf({radius:e=50,w:t,d:r,offset:n=[0,0],bearing:i=180}){if(![e,t,r,i,...n].every(Number.isFinite)||n.length!==2||t<=0||r<=0||e<40||e>70)throw Error("invalid geometry");const s=i*Math.PI/180;return{radius:e,inner:e-aa,outer:e+aa,x:t/2,z:r/2,c:Math.cos(s),s:Math.sin(s),east:n[0],north:n[1]}}function bf(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const r=!!(e.near||e.far),n=r?e.near:e,i=r?e.far:e;for(const s of[n,i]){const a=s?.texture?.image;if(!s?.texture?.isTexture||s.complete===!1||!Number.isInteger(a?.width)||!Number.isInteger(a?.height)||a.width<1||a.height<1||![s.east,s.north,s.west,s.south].every(Number.isFinite)||s.east<=s.west||s.north<=s.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function yf(e,{near:t,far:r}){const n=i=>new Tn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Ht(e.x,e.z)},blendGrid:{value:new Tn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(r)},blendRange:{value:new Ht(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:r.texture}}}function Zn(e,t,r){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+r)}function wf(e,t,r){const n=e.clone(),i=t==="ground"&&!!r.hallBoxes,s=!!r.scanReady&&["road","parking","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v13:"+t+s+i,n.onBeforeCompile=function(a,f){if(e.onBeforeCompile.call(this,a,f),Object.assign(a.uniforms,r),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Zn(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${s?Qs:""}
   `+Zn(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${fo};
    float fade=min(siteFar,eyeFar);
    ${s?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Zn(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${fo});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${s?Qs:""}
   ${i?Wr:""}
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
  `+Zn(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${fo};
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
     ${t==="ground"&&a.fragmentShader.includes("float mappedSand=0.;")?`
      // Keep the aerial footprint but restore fine sand relief at walking height.
      float sandDetail=mappedSand*(1.-smoothstep(18.,70.,length(blendView)));
      fBlend*=1.-.57*sandDetail;
     `:""}
     vec3 photoSrgb=linearToOutputTexel(sampleBlend).rgb;
     ${i?`
     float paintHint;
     float yardGround=detailBlend;
     ${a.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
     float yardMix=pavementHint(enBlend,photoSrgb,blendView,paintHint)*yardGround;
     // Use the local average of the same aerial image. Do not infer a
     // crosswalk from white pixels or draw new markings on the parcel.
     if(paintHint*yardGround>.001){
      vec3 coarse=linearToOutputTexel(textureLod(blendNear,uvN,2.)).rgb;
      float edge=dot(photoSrgb-coarse,vec3(.2126,.7152,.0722));
      float lift=smoothstep(.025,.19,edge)*.456*paintHint*yardGround;
      photoSrgb=mix(photoSrgb,max(photoSrgb,vec3(.96)),lift);
     }
     float pavementY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     photoSrgb=mix(photoSrgb,vec3(pavementY),yardMix*.96);
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${t==="cover"&&a.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     if(enKind.z>1.5){
       float freq=enKind.z>3.5?1.571:(enKind.z>2.5?7.:3.2);
       float wave=cropPhase*freq;
       float fade=(1.-smoothstep(.65,2.9,fwidth(wave)))*(1.-smoothstep(28.,85.,length(blendView)));
       float depth=enKind.z>3.5?.14:(enKind.z>2.5?.045:.11);
       gl_FragColor.rgb*=1.+fBlend*fade*depth*cos(wave);
     }
     `:""}
     ${s?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다(사장님 2026-12-18 1번 안).
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){

      vec2 landHint=${t==="ground"&&a.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&a.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,photoSrgb,landHint,tint,
        ${t==="cover"&&a.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"});
      // 가까운 눈높이만. 물·파란 면과 밝은 표식은 보정하지 않는다.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*(1.-smoothstep(40.,65.,length(blendView)));
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      float protectBlue=1.-smoothstep(.012,.060,photoSrgb.b-photoSrgb.g);
      float strength=mix(.30,.86,teal)*protectBlue*(1.-smoothstep(.68,.88,y));
      float amount=nearWeight*closeMix*strength*scanWeightsReady;
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${i?"grain=mix(grain,1.,.72*yardMix);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function Mf({ground:e,group:t,options:r,atlas:n,detail:i,verify:s}){const a=xf(r);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const f=bf(n,a),c=i?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new nt(.49,.72,.49)}}:null,o={...yf(a,f),...c,...i?.uniforms},l=[];if(r.yards?.length){const p=r.yards.map(v=>new Tn(...v));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const g=Gr(r.yardEdges,r.offset||[0,0]).map(v=>new Tn(...v));for(;g.length<8;)g.push(new Tn(1e4,1e4,0,0));o.yardEdges={value:g},o.roadCast={value:new Ht(...Hr(f.near,r.yardRoads,r.offset||[0,0]))}}const u=e.onBeforeRender;let h=!1;function d(){if(!h){h=!0,e.onBeforeRender=u;for(const{mesh:p,material:g,mat:v}of l)p.material===v&&(p===e&&(g.map=v.map),p.material=g),v.dispose()}}function m(p,g){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const b=wf(v,g,o);l.push({mesh:p,material:v,mat:b})}try{m(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const g=p.geometry.attributes;if(g.roadInfo)m(p,"road");else if(g.parking)m(p,"parking");else{if(g.edge)return;g.cover?m(p,"cover"):p.name==="지도 해변"?m(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&m(p,"shadow")}});for(const p of l)p.mesh.material=p.mat;if(typeof s!="function"||s()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,g,v,...b){u?.call(this,p,g,v,...b),i.consider(v)}),{restore:d}}catch(p){throw d(),p}}function kf(e,t,r){const n=e.getContext();if(n.isContextLost())return!1;for(let l=0;;l++){const u=n.getError();if(u===n.NO_ERROR)break;if(l>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new Aa(2,2),s=e.getRenderTarget(),a=e.debug,f=a.onShaderError,c=a.checkShaderErrors;let o=!0;try{return a.onShaderError=()=>{o=!1},a.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,r),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(s),a.checkShaderErrors=c,a.onShaderError=f,i.dispose()}}function Jn(e=180){const n=Math.PI/180,i=(135-e)*n,s=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*s,Math.sin(46.2*n),-Math.cos(i)*s]}}function Sf(e){return(e.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!e.buildings?.length?40:50}const Qn=new WeakMap;function zf(e,t,r){let n=Qn.get(e);if(n?.key!==t){n?.controller.abort();const s=new AbortController,a=setTimeout(()=>s.abort(),3e4),f=vf({...r,signal:s.signal}).catch(()=>null).finally(()=>clearTimeout(a));n={key:t,controller:s,pending:f},Qn.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Qn.get(e)!==n||(Qn.delete(e),n.controller.abort())}}}function Cf({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:s},a,f){const c=n.domElement;let o,l,u,h,d,m=0;function p(M){!c?.dataset||c.dataset.aerial===M||(c.dataset.aerial=M,c.dispatchEvent(new Event("neo-aerial")))}function g(){d?.dispose(),d=null,o?.release(),o=null}let v;function b(M,k,C,P,U){try{M.nature=Nc({...k,w:i,d:s,level:C.level,atlas:U,renderer:n,sun:P,layout:C}),M.nature&&e.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const j=Sc({...k,nearPoles:M.nature?.poleEnds,w:i,d:s,level:C.level,atlas:U,renderer:n,sun:P});j&&(j.group.name="site-horizon-belt",e.add(j.group),M.horizon=j)}catch{M.horizon=null}}function x(){v?.nature?.dispose(),v?.horizon?.dispose(),v=null}function w(M,k){x(),!(!M?.data||!k||M.regional||l)&&(v={},b(v,M,k,M.sun))}function y(){x(),++m,na(e),l&&(l.nature?.dispose(),l.horizon?.dispose(),l.layer.restore(),l.layout.setAerial(!1),l=null),p("off")}function z(){y(),h?.dispose(),h=null,u=null,d?.dispose(),d=null;const M=o;o=null,M&&queueMicrotask(M.release)}function S(M,k,C){x();const{pin:P,offset:U=[0,0],bearing:j=180,data:R}=M;if(!k||!R||!P||M.regional||!Ps(globalThis.location)){z(),w(M,k);return}if(u===M){w(M,k),p("fallback");return}u=null;const B=[P.latitude,P.longitude,...U].join("/"),L=++m;B!==o?.key&&(g(),o=zf(c,B,{pin:P,offset:U,bearing:j})),p("loading"),o.pending.then(T=>{if(L===m){try{if(!T||!Ps(globalThis.location)){u=M,g(),w(M,k),p("fallback"),f();return}const E=n.capabilities.getMaxAnisotropy?.()||1;for(const q of[T.near?.texture,T.far?.texture])q&&q.anisotropy!==E&&(q.anisotropy=E,q.needsUpdate=!0);const G={w:i,d:s,bearing:j,offset:U,radius:Sf(R),yardEdges:R.walkFronts,yardRoads:R.roads,yards:Tr(R.buildings,U)},F=!M.day||M.day==="now"?Jn(j):M.sun;d?d.updateAtlas?.(T):d=Yc(n,T,f,F?.dir?F:Jn(j)),F?.dir&&d.uniforms.scanLight.value.set(...F.dir).normalize(),l={layer:Mf({ground:a,group:k.group,options:G,atlas:T,detail:d,verify:()=>kf(n,e,r)}),layout:k},b(l,M,k,F,T),k.setAerial(!0,T),na(e,G.radius),(!M.day||M.day==="now")&&C(Jn(j)),p("active"),h??=$c({skyScene:t,renderer:n,wake:f}),h.show(Jn(j),M).catch(()=>h?.pause())}catch{const E=!!l;z(),u=M,E&&C(M.sun),w(M,k),p("fallback")}f()}})}return{pause:y,show:S,showVector:w,dispose:z}}const Wn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ia={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Af(e,t){const r=new AbortController,{signal:n}=r,i={url:e,texture:null,dispose(){r.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async s=>{if(!s.ok||n.aborted)return;const a=await s.blob();if(n.aborted)return;const f=await createImageBitmap(a,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const c=new $i(f);c.flipY=!1,c.colorSpace=Co,c.wrapS=On,c.needsUpdate=!0,i.texture=c}).catch(()=>{}),i}const qo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function jf(e){return()=>(e=e*16807%2147483647)/2147483647}function Pf(e){const t=Uint8Array.from({length:16384},()=>e()*256),r=new Cn(t,128,128,Ca);return r.wrapS=r.wrapT=On,r.generateMipmaps=!0,r.magFilter=Xt,r.minFilter=dn,r.needsUpdate=!0,r}const li=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Uf({profile:e,weather:t,night:r,season:n,mapped:i,grain:s,haze:a,horizon:f,lightDir:c,join:o}){return new Hn({side:ja,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:a,horizon:{value:f},night:{value:r},cover:{value:e.clouds},lightDir:{value:c},sky:{value:r?new De(529970):new De(n.sky).lerp(a.value,e.clouds*.83)},autumn:{value:n===Wn.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${li}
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
      }`})}function Bf(e,t,r,n){const i=e.material,s=e.material=i.clone();return s.blending=Yi,s.blendSrcAlpha=Ki,s.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",s.onBeforeCompile=function(a,f){i.onBeforeCompile.call(this,a,f),a.uniforms.siteJoin=t,a.uniforms.siteGrain=r,a.uniforms.siteSnow={value:n},a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=s.map,e.material=i,s.dispose()}}function If({w:e,d:t,h:r,size:n,weather:i,night:s,grain:a,haze:f,time:c}){const o=new pt(new zn(n*14,n*14),new Hn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,haze:f,time:c,height:{value:r},size:{value:n},halfSize:{value:new Ht(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:s}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${li}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Rf({size:e,w:t,d:r,h:n,weather:i,random:s,time:a,renderer:f,night:c}){const o=i==="snow",l=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*l*3);for(let g=0;g<u;g++){const v=g*l*3;h[v]=s()-.5,h[v+1]=s(),h[v+2]=s()-.5,o||h.copyWithin(v+3,v,v+3)}const d=new bt;d.setAttribute("position",new jn(h,3));const m=new Hn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:a,snow:{value:o},night:{value:c},size:{value:e},room:{value:new nt(t/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),p=o?new Zi(d,m):new Ji(d,m);return p.name=o?"site-snow":"site-rain",p.position.set(t/2,0,r/2),p.renderOrder=6,p.frustumCulled=!1,p}function Ff(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,s=e()*2*Math.PI,a=Math.round(48+i*Math.cos(s)),f=Math.round(48+i*Math.sin(s)),c=72+e()*127+f*.51;for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++)o*o+l*l>2||t.set([c,c,c,255],((f+o)*96+a+l)*4)}const r=new Cn(t,96,96);return r.generateMipmaps=!0,r.magFilter=Xt,r.minFilter=dn,r.needsUpdate=!0,r}function Df({group:e,w:t,d:r,size:n,season:i,random:s,weather:a},f,c){const o=Pa.clamp(n*.5,10,19)+6.5,l=i===Wn.winter;for(const u of[-1,0,1]){const h=new An;h.name="site-trees",h.position.set(t/2+u*(t/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,e.add(h),f.push({line:h,side:u});const d=(u?r:t)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(d/5.8))),p=new yn(new Qo(.64,1,1,6),new un({color:6508610}),m*9),g=new yn(new Qo(1,1,.085,16),new un({color:a==="snow"?14213869:6577746}),m),v=new yn(new zn,new un({map:c,alphaTest:.43,side:en}),m*99),b=new yn(new zn(5,5),new Hn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);b.renderOrder=2,h.add(p,g,v,b);const x=new xs,w=new nt(0,1,0),y=new De,z=(S,M,k,C)=>{const P=k.clone().sub(M);x.position.lerpVectors(M,k,.5),x.scale.set(C,P.length(),C),x.quaternion.setFromUnitVectors(w,P.normalize()),x.updateMatrix(),p.setMatrixAt(S,x.matrix)};for(let S=0;S<m;S++){const M=d*((S+.38+s()*.24)/m-.5),k=s()*3.1,C=3.9+s()*2.7,P=new nt(M,0,k),U=i.leaves[(S+u+1)%i.leaves.length];x.position.set(M,.043,k),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),g.setMatrixAt(S,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(S,x.matrix),z(9*S,P,new nt(M,C*.93,k),C*.018);for(let j=0;j<9;j++){const R=j*2.4+M,B=.45+j*.062,L=C*(l?(1-B)*.29:(1-B)*.41),T=new nt(M+L*Math.cos(R),C*B,k+L*Math.sin(R));j<8&&z(9*S+j+1,new nt(M,C*(B-.21),k),T,C*.006);for(let E=0;E<11;E++){x.position.copy(T),x.position.x+=(s()-.5)*1.5,x.position.z+=(s()-.5)*1.5,x.position.y+=s()*.55,x.rotation.set((s()-.5)*2,E*1.76,s()-.5);const G=C*(.19+s()*.13)*(l?1.3-B*.84:1);x.scale.set(G,G*(l?.75:1),1),x.updateMatrix();const F=S*99+j*11+E;v.setMatrixAt(F,x.matrix),y.setHex(U).multiplyScalar(.69+s()*.46+B*.31),a==="snow"&&y.lerp(new De(15134450),E%3===0?.47:.12),v.setColorAt(F,y)}}}}}function Ef({scene:e,skyScene:t,camera:r,renderer:n,w:i,d:s,h:a,sun:f,sunRoof:c}){const o=e.userData.__neoBounds?.topH||a||4,l=Math.max(i,s,o,8),u=t?.children.find(S=>S.isMesh&&S.geometry.type==="SphereGeometry"),h=e.children.find(S=>S.userData.reviewGround),d=h?.material,m=e.children.find(S=>S.material?.isShadowMaterial)?.material,p={value:0};let g=null,v=0,b=null;function x(){b?.dispose(),b=null}function w(){if(!g)return;const{group:S,sky:M,original:k,lights:C,grain:P,foliage:U}=g;e.remove(S),e.fog=k.fog,k.resetPaving?.(),u&&(u.material=k.sky),d&&d.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:j,color:R,intensity:B}of C)j.color.copy(R),j.intensity=B;S.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),M?.dispose(),P.value.dispose(),U?.dispose(),g=null}function y(S){if(!g)return!1;const{animated:M,original:k,sky:C,sides:P}=g,U=b?.texture,j=U&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=U||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!U),r){const R=r.position,B=R.x-i/2,L=R.z-s/2,T=Math.hypot(B,R.y-o*.4,L);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(R.y)/(l*5.75))),n&&g.darkMap){const E=Pa.smoothstep(T/l,3,13);n.toneMappingExposure=k.exposure*(.235+.067*E)}e.fog.near=Math.max(l*.06,T-l*.89),e.fog.far=e.fog.near+g.range*Math.max(l,g.minSpan);for(const{line:E,side:G}of P)E.visible=R.y>o+9||(G?G*B:L)<Math.hypot(B,L)*.25}if(M){const R=performance.now();p.value+=Math.max(0,Math.min(.25,Number.isFinite(S)?S:(R-v)/1e3)),v=R}return M||!!j}function z(S){if(w(),!S){b&&queueMicrotask(()=>{g||x()});return}const{weather:M="clear",night:k=!1,mapped:C=!1}=S,P=Object.hasOwn(qo,M)?qo[M]:qo.clear,U=Object.hasOwn(Wn,S.season)?Wn[S.season]:Wn.summer,j=jf(32873),R=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:u?.material,fog:e.fog,ground:d?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},L=[f,c].filter(Boolean).map(le=>({light:le,color:le.color.clone(),intensity:le.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new nt(.5,.8,-.3).normalize(),E=new An,G=[];E.name="site-atmosphere";const F={value:Pf(j)},W={value:new De(Ia(M,k))},q=W.value.clone();if(!C&&M!=="fog"){const le=k?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;q.lerp(new De(le),.89)}const te={value:0};!C&&M!=="fog"&&u&&d?.isMeshBasicMaterial&&r&&(B.resetPaving=Bf(h,te,F,M==="snow"));const ie={size:l,w:i,d:s,h:o,season:U,profile:P,weather:M,night:k,mapped:C,group:E,renderer:n,random:j,time:p,grain:F,haze:W,horizon:q,lightDir:T,join:te},ue=u?Uf(ie):null,Me=ue&&!k&&!C&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ia,S.season)?ia[S.season]:null;(b?.url||null)!==Me&&(x(),Me&&(b=Af(Me,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const ve=C||Me?null:Ff(j),oe=S.data?.distantBuildings?.length?M==="clear"?91:104:42;g={original:B,group:E,sky:ue,mapped:C,darkMap:k&&C,grain:F,foliage:ve,lights:L,sides:G,join:te,range:P.range,animated:R,minSpan:M==="fog"?10:C?oe:17},u&&(u.material=ue),e.fog=new Xi(q,0,l*P.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:M==="rain"?.73:1)),g.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:le}of L)le.intensity*=k?.52:P.sunlight,le.color.lerp(new De(k?9418736:U.sun),k?1:.55)},g.relight(),d&&h.material.color.multiply(new De(k?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:P.sunlight),ve&&Df(ie,G,ve);const ke=[];if(k){const le=Math.max(9,Math.min(35,l*.86)),X=new Is(16766639,le*le*3.42,le*3.6,2);X.position.set(i*.72,o*1.45,-le);const ae=new Is(9812976,le*le*1.9,le*3.6,2);ae.position.set(-le*1.1,o*1.55,s*.91),C&&(X.position.set(i*.76+le*.25,o*1.6,-le*.8),ae.position.set(-le*.76,o*1.68,s+le*.63),X.intensity*=1.58,ae.intensity*=2.12),ke.push(X,ae),E.add(X,ae)}C&&(B.resetPaving=Zc(e,n,M,k,ke)),(M==="rain"||M==="snow")&&E.add(If(ie)),(M==="rain"||M==="snow")&&E.add(Rf(ie)),E.traverse(le=>{le.userData.siteBackdrop=!0,le.userData.__noGtao=!0}),e.add(E),v=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){w(),x()}}}function Lf(e,t,r,n,i){return!n||i||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||r<17||t/r<6?0:Ra(t,r>=30||t>=420?"warehouse":"factory")}function _f(e,t,r,n,i){const s=(o,l)=>-e(o,l);s.connected=!0;let a=-1/0,f=1/0;for(const o of t)for(let l=0;l<o.length;l++){const u=o.at(l-1),h=o[l];a=Math.max(a,-wo(s,...u,...h)),i&&(f=Math.min(f,wo(e,...u,...h)))}const c=i?Math.min(r,Math.max(f+.32,a-n+Math.min(2.4,n*.35))):r;return Math.max(c,a-n+.23)}function Nf(e,t,r){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&r>=4e3&&t===8?Ra(r,"warehouse"):e.official?e.floors===2&&t===6&&r>=420?7.5:e.floors!==1||t!==3?t:r<100?4:r<400?5.5:7:t}const Ye=200;function Vf(e){if(e.length<180||e.length>2800||e.some(g=>g%Ye===0||g%Ye===Ye-1||g<Ye||g>=Ye*(Ye-1)))return null;let t;for(let g=0;g<90;g+=2){const v=g*Math.PI/180,b=Math.cos(v),x=Math.sin(v);let w=1/0,y=-1/0,z=1/0,S=-1/0;for(const P of e){const U=P%Ye+.5,j=Math.floor(P/Ye)+.5,R=U*b+j*x,B=j*b-U*x;w=Math.min(w,R),y=Math.max(y,R),z=Math.min(z,B),S=Math.max(S,B)}const M=y-w+1,k=S-z+1,C=M*k;(!t||C<t.area)&&(t={c:b,s:x,w:M,d:k,area:C,u:(w+y)/2,v:(z+S)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:r,d:n,c:i,s,u:a,v:f}=t,c=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const g of e){const v=g%Ye+.5,b=Math.floor(g/Ye)+.5;c[Math.floor(v*i+b*s-a+r/2)]++,o[Math.floor(b*i-v*s-f+n/2)]++}function l(g,v){let b=0,x=g.length;for(;b<x&&g[b]<v*.55;)b++;for(;x>b&&g[x-1]<v*.55;)x--;return[b,x]}const[u,h]=l(c,n),[d,m]=l(o,r);if(h-u<9||m-d<9||(h-u)*(m-d)<170)return null;let p=0;t.u+=(u+h-r)/2,t.v+=(d+m-n)/2,t.w=h-u,t.d=m-d;for(const g of e){const v=g%Ye+.5,b=Math.floor(g/Ye)+.5;Math.abs(v*i+b*s-t.u)<=t.w/2&&Math.abs(b*i-v*s-t.v)<=t.d/2&&p++}return p<.89*t.w*t.d||p<.9*e.length?null:t}function Tf(e,t=[0,0]){if(e?.length!==4*Ye*Ye)return[];const r=new Uint8Array(Ye*Ye),n=[];for(let i=0;i<r.length;i++){const s=i*4,a=e[s],f=e[s+1],c=e[s+2];e[s+3]===255&&a>=122&&f>=135&&c>=135&&f>=a-8&&c>=f-12&&c-a<65&&(r[i]=1)}for(let i=0;i<r.length;i++){let m=function(w,y){const[z,S]=d(w,y);if(z<0||S<0||z>=Ye||S>=Ye)return NaN;const M=(Math.floor(S)*Ye+Math.floor(z))*4;return e[M+3]===255?(e[M]+e[M+1]+e[M+2])/3:NaN};if(!r[i])continue;r[i]=0;const s=[i];for(let w=0;w<s.length;w++){const y=s[w];for(const z of[y-Ye,y+Ye,y-1,y+1])!r[z]||Math.abs(y%Ye-z%Ye)>1||(r[z]=0,s.push(z))}const a=Vf(s);if(!a)continue;const{c:f,s:c,w:o,d:l,u,v:h}=a,d=(w,y)=>[(u+w)*f-(h+y)*c,(u+w)*c+(h+y)*f];let p=0,g=0;for(const w of[-1,1])for(const y of[!0,!1]){let z=0,S=0;for(let M=-5;M<=5;M++){const k=U=>y?m(w*(o/2+U),l*M/13):m(o*M/13,w*(l/2+U)),C=k(-2),P=k(2);C-P>30&&z++,P<90&&C-P>55&&S++}z>=8&&p++,S>=7&&g++}if(p<3||!g)continue;const v=(w,y)=>{const[z,S]=d(w,y);return[t[0]+z-Ye/2,t[1]+Ye/2-S]},b=(o-1)/2,x=(l-1)/2;n.push({area:s.length,points:[v(-b,-x),v(b,-x),v(b,x),v(-b,x)],c:f,s:c,l:b,h:x,centre:v(0,0)})}return n}function Wf(e,t,r){const n=[],i=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(s=>["water","wood","field","park"].includes(s.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:s,points:a,c:f,s:c,l:o,h:l,centre:[u,h]}of e){if(Math.hypot(u-r[0],h-r[1])>85||4*o*l<180||!t.buildings.some(g=>g.industrial===!0&&g.points?.length&&Te(g,[u,h],!0)<6400))continue;const d=([g,v])=>[(g-u)*f-(v-h)*c,(g-u)*c+(v-h)*f];if(i.some(g=>g.points?.length&&Sn(g.points.map(d),o*2,l*2))||(t.full?.roads||t.roads).some(g=>{const v=uo(g)+.5;return g.points.some((b,x)=>x&&So(d(g.points[x-1]),d(b),o+v,l+v))}))continue;const m=ir(a,[],s);if(m<=3)continue;const p={points:a,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:m,floors:1};if(n.push(p),i.push(p),n.length===3)break}return n}function Of(e,t,r){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(i=>i.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Ye;const i=n.getContext("2d",{willReadFrequently:!0}),{west:s,north:a,east:f,south:c}=e;i.drawImage(e.texture.image,s-r[0]+Ye/2,r[1]-a+Ye/2,f-s,a-c);const o=Tf(i.getImageData(0,0,Ye,Ye).data,r);return Wf(o,t,r)}catch{return[]}finally{n.width=n.height=0}}function ra(e){const t=e.points.map(n=>n[0]),r=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(xt(e.points))/2}}function Hf(e,t){const r=e.filter(i=>i.publicData&&i.useGroup==="factory"&&i.explicitHeight&&i.height>0&&i.floors>0&&!i.holes?.length&&i.points?.length>=3).map(ra),n=new Set;if(!r.length)return n;for(const i of e){if(!i.publicData||i.useGroup!=="unknown"||!i.estimated||i.explicitHeight||i.registryHeight||i.landmark||i.sign||i.holes?.length||!i.points||i.points.length<3||i.height!==3*i.floors)continue;const s=ra(i);if(!(s.area>0))continue;let a=null;for(const f of r){if(i.floors!==f.block.floors||i.height>=f.block.height||s.x1<=f.x0||f.x1<=s.x0||s.y1<=f.y0||f.y1<=s.y0)continue;const c=Math.min(s.area,f.area),o=Math.max(s.area,f.area);if(!(c<.65*o))try{const u=Gn.intersection([i.points],[f.block.points]).reduce((h,[d,...m])=>h+Math.abs(xt(d))/2-m.reduce((p,g)=>p+Math.abs(xt(g))/2,0),0);if(u<.85*s.area||u<.65*f.area)continue;if(a){a=null;break}a=f.block}catch{a=null;break}}a&&t(a)&&n.add(i)}return n}function ci(e,t,r,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const i=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),s=e.map((u,h)=>i(u,e[(h+1)%4]));if(Math.min(...s)<3)return null;const a=n&&t===10,f=a?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(a&&s[u]>1.25*s[(u+2)%4])return null;const[h,d]=e[u],m=e[(u+1)%4],p=e[(u+3)%4];if(Math.abs((m[0]-h)*(p[0]-h)+(m[1]-d)*(p[1]-d))>f*s[u]*s[(u+3)%4])return null}const c=s[0]<s[1]?0:1,o=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,l=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:c,rise:Math.min(o,r*(t>=9?.3:.28),s[c]*l)}}function la(e,t,r){let n=!1;for(let i=0,s=e.length-1;i<e.length;s=i++){const[a,f]=e[i],[c,o]=e[s];f>r!=o>r&&t<(c-a)*(r-f)/(o-f)+a&&(n=!n)}return n}function Gf({points:e,holes:t=[]},r){let n=1/0,i=-1/0,s=1/0,a=-1/0;for(const[w,y]of e)n=Math.min(n,w),i=Math.max(i,w),s=Math.min(s,y),a=Math.max(a,y);let f=0,c=0,o=0,l=0,u=0,h=0,d=0,m=0,p=0,g=0,v=0,b=0,x;for(let w=1;w<8;w++)for(let y=1;y<8;y++){const z=n+(i-n)*w/8,S=s+(a-s)*y/8;if(!la(e,z,S)||t.some(j=>la(j,z,S)))continue;u++;const M=w>=3&&w<=5&&y>=3&&y<=5;M&&h++;const k=r(z,S);if(!k)continue;const[C,P,U]=k;if(!(Math.max(C,P,U)<38)){if(P>C*1.2&&P>U*1.2){M&&d++,m++,p+=C,g+=P,v+=U,b+=C*C+P*P+U*U,ArrayBuffer.isView(k)&&(x??=new Map,x.has(k.buffer)||x.set(k.buffer,new Set),x.get(k.buffer).add(k.byteOffset));continue}c+=C,o+=P,l+=U,f++}}if(m>=16&&m>=.82*u&&h>=4&&d>=.75*h&&(!x||[...x.values()].some(w=>w.size>=12))){const w=p/m,y=g/m,z=v/m;if(b/m-w*w-y*y-z*z<=432)return new De().setRGB(w/255,y/255,z/255,"srgb")}return f<5?null:new De().setRGB(c/(255*f),o/(255*f),l/(255*f),"srgb")}function ca(e){if(!e)return null;try{return qf(e)}catch{return null}}function qf({texture:e,west:t,east:r,north:n,south:i}){const s=document.createElement("canvas");s.width=s.height=512;const a=s.getContext("2d",{willReadFrequently:!0});a.drawImage(e.image,0,0,512,512);const f=a.getImageData(0,0,512,512).data;return s.width=s.height=0,(c,o)=>{const l=Math.floor((c-t)*512/(r-t)),u=Math.floor((n-o)*512/(n-i)),h=(l+u*512)*4;return l>=0&&l<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Xf(e,t){let r;if(t){const n=ca(t.near),i=ca(t.far);(n||i)&&(r=(s,a)=>n?.(s,a)??i?.(s,a))}for(const n of e){if(n.far)continue;const i=n.mesh.geometry.attributes.color;for(const s of n.parts){if(!s.roof)continue;const{block:a,end:f,original:c}=s.roof,o=r&&Gf(a,r),l=o?c.clone().lerp(o,.87):c;for(let u=s.start;u<f;u++)i.setXYZ(u,l.r,l.g,l.b)}i.needsUpdate=!0}}function Yf([e,t,r,n],i,s,a){const f=(m,p)=>Math.hypot(p[0]-m[0],p[2]-m[2]),c=(f(e,t)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(c/7))),l=Math.max(1,Math.round((f(e,n)+f(t,r))/3)),u=8,h=(m,p,g,v,b)=>[m[0]+g*(p[0]-m[0]),m[1]+v,m[2]+g*(p[2]-m[2]),b,g*o,-3,m[6]],d=[];for(let m=0;m<o;m++){const p=(m+.5)/o,g=h(e,t,p,0,0),v=h(n,r,p,0,l);let b,x;for(let w=0;w<=u;w++){const y=(m+w/u)/o,z=i*(1-(2*w/u-1)**2),S=h(e,t,y,z,0),M=h(n,r,y,z,l);w&&(s(b,S,M,x),d.push([b,g,S],[x,M,v])),b=S,x=M}}a(d)}function Kf(e,t,r,n){const i=[],s=new Set;if(!t?.length)return s;for(const a of e){const f=a.points;if(!a.roofFallback||a.roof!=="flat"||!a.estimated||a.useGroup!=="unknown"||a.registryHeight||a.explicitHeight||a.height>4||f?.length!==4||n?.has(a))continue;const c=ci(f,Ce.greenhouse,a.height,!0);if(!c)continue;const[o,l]=f[c.i],[u,h]=f[(c.i+1)%4],[d,m]=f[(c.i+3)%4],[p,g]=f[(c.i+2)%4],v=(Math.hypot(u-o,h-l)+Math.hypot(p-d,g-m))/2,b=(d-o+p-u)/2,x=(m-l+g-h)/2,w=Math.hypot(b,x);if(v<4||v>10||w<16||w<2.8*v||r?.some(S=>f.some(M=>Te(S,M,!0)===0))||Ha(a,a.height,t)!==Ce.barn)continue;const[y,z]=f.reduce(([S,M],[k,C])=>[S+k/4,M+C/4],[0,0]);i.push({block:a,cx:y,cy:z,w:v,l:w,dx:b/w,dy:x/w})}for(const a of i){let f,c;for(const o of i){if(o===a||Math.abs(a.dx*o.dy-a.dy*o.dx)>.09||Math.abs(o.w-a.w)>.2*a.w||Math.abs(o.l-a.l)>.15*a.l)continue;const l=o.cx-a.cx,u=o.cy-a.cy,h=l*a.dy-u*a.dx,d=Math.abs(h)-(o.w+a.w)/2;d<-.1||d>4||Math.abs(l*a.dx+u*a.dy)>.15*a.l||(h<0?f=o:c=o)}if(f&&c)for(const o of[f,a,c])s.add(o.block)}return s}function $f(e,t){let r=1/0,n;for(let i=0;i<e.length;i++){const s=e.at(i-1),a=e[i],f=a[0]-s[0],c=a[1]-s[1],o=Math.hypot(f,c);if(o<3)continue;const l=-c/o,u=f/o,h=(s[0]+a[0])/2,d=(s[1]+a[1])/2,m=p=>{p<r&&(r=p,n={a:s,b:a,i,x:h,z:d,nx:l,nz:u,width:o})};m(200-Math.min(o,100));for(const[p,g,v,b,x]of t){if(Math.abs(h-p)>80+Math.abs(v)||Math.abs(d-g)>80+Math.abs(b))continue;const w=Math.min(1,Math.max(0,((h-p)*v+(d-g)*b)*x)),y=p+w*v-h,z=g+w*b-d,S=Math.hypot(y,z),M=(l*y+u*z)/S;S<70&&M>.45&&m(S+14*(1-M)-Math.min(20,o)*.28)}}return n}function Zf(e,t){const r=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const i=n.points.map(t);for(let s=1;s<i.length;s++){const[a,f]=i[s-1],c=i[s][0]-a,o=i[s][1]-f,l=c*c+o*o;if(l>.01&&r.push([a,f,c,o,1/l]),r.length>=1200)return r}}return r}const ct=[255,255,255],eo=[32,34,39],fa=[102,46,145],Jf=[155,203,58],cn=[11,66,130],Wt=[255,194,23],Qf=[0,109,86],Xo=[203,39,47],eu=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,ct,fa,1.05,[[0,.16,fa],[.84,.16,Jf]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],ct,1.02,[[0,.1,cn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,ct,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,Qf],[.67,.26,Xo]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,eo,Wt,1,[[.89,.11,Wt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Wt,cn,1.08,[[0,.15,cn],[.85,.15,cn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Xo,ct,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Wt,ct,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,cn,ct,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,eo,Wt,1,[[.86,.14,Wt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],ct,1,[[.88,.12,Xo]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,eo,Wt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,eo,ct,1.08,[[.93,.07,Wt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],ct,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],ct,1.12,[[0,.12,Wt]],"left"],["bank",/^신한은행/,[18,75,173],ct,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],ct,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],ct,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,ct,cn,1,[[0,.085,cn]],"center"]],ua=e=>"rgb("+e.join(",")+")";function tu(e,t){for(const[r,n,i,s,a,f,c]of eu){if(t!==r&&!(t==="store"&&r==="convenience"))continue;const o=n.exec(e);if(!o)continue;const l=e.slice(o[0].length).trim();if(!(l&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(l)))return{title:o[0],branch:l,board:i,letter:s,height:a,stripes:f,layout:c}}}function nu(e,t,r,n){const{title:i,branch:s,board:a,letter:f,stripes:c,layout:o}=t,l=(p,g,v,b,x)=>{e.fillStyle=ua(p),e.fillRect(g,v,b,x)};l(a,0,0,r,n);for(const[p,g,v]of c)l(v,0,n*p,r,n*g);const u=o==="left",h=o==="plate",d=s?.54:h?.79:.84,m=u?r*.08:s?r*.36:r*.5;h&&l(ct,.08*r,0,.84*r,n),e.textAlign=u?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=ua(f),e.fillText(i,m,n*.51,r*d),s&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(s,r*.89,n*.54,r*.245))}function ha(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function ou({a:e,b:t,nx:r,nz:n,height:i,levels:s,base:a=0,owner:f,shops:c,project:o},l){const u=Math.hypot(t[0]-e[0],t[1]-e[1]),h=i/s;if(!Number.isInteger(s)||s<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const d=new Map;for(const m of c){const{name:p,kind:g,floor:v=1}=m;if(!Number.isInteger(v)||v<1||v>s||typeof p!="string"||!p.trim())continue;d.has(v)||d.set(v,new Map);let b=1/0;if(o&&m.point?.every(Number.isFinite)){const[x,w]=o(m.point);b=(x-e[0])*n-(w-e[1])*r}d.get(v).set(p,{name:p,kind:g,along:b})}for(const[m,p]of d){const g=m>1,v=.86*u/p.size;let b=0;const x=[...p.values()];o&&x.sort((w,y)=>w.along-y.along||w.name.localeCompare(y.name,"ko"));for(const{name:w,kind:y}of x){const z=g?null:tu(w,y),S=g?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,z?.height??.28*h)),M=a+(g?(m-.46)*h:Math.min(h-.19-S/2,.81*h)),k=.07+.86*(b+++.5)/p.size;l.push({profile:z,owner:f,name:w,kind:y,glass:g,nx:r,nz:n,y:M,h:S,w:v*.96,x:e[0]+(t[0]-e[0])*k+r*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function su(e,{profile:t,name:r,kind:n,glass:i,w:s,h:a},f,c,o,l){if(e.save(),e.translate(f,c),e.scale(o/s,l/a),t){nu(e,t,s,a),e.restore();return}const u=!i&&/pharmacy|약국/.test(n)&&s>2*a?a:0;i||(e.fillStyle=ha(n),e.fillRect(0,0,s,a),e.fillStyle="#ffffff25",e.fillRect(0,0,s,.06*a),u&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,u,a),e.font="bold "+.75*a+"px sans-serif",e.fillStyle=ha(n),e.fillText("약",u/2,a/2)));const h=(s-u)*.89,d=(s+u)/2;e.font="bold "+.68*a+"px sans-serif",e.fillStyle="#ffffff",i&&(e.lineWidth=a*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(r,d,a/2,h)),e.fillText(r,d,a/2,h),e.restore()}const to=()=>{};function au(e,t){if(!globalThis.document||!t?.length)return to;const r=[];for(const x of t)x.shops?.length&&ou(x,r);if(!r.length)return to;const n=document.createElement("canvas"),i=Math.ceil(Math.sqrt(r.length/6)),s=Math.ceil(r.length/i),a=Math.min(768,Math.floor(2048/i)),f=Math.min(128,Math.floor(2048/s));if(f<10)return to;n.width=i*a,n.height=s*f;const c=n.getContext("2d");if(!c)return to;c.textAlign="center",c.textBaseline="middle";const o=[],l=[],u=[];r.forEach((x,w)=>{const{x:y,y:z,z:S,nx:M,nz:k,w:C,h:P}=x,U=w%i*a+3,j=Math.floor(w/i)*f+3;su(c,x,U,j,a-6,f-6);for(const[B,L]of[[0,0],[1,0],[1,1],[0,1]]){const T=(B-.5)*C;o.push(y+k*T,z+(L-.5)*P,S-M*T),l.push((U+(e.scale.x<0?1-B:B)*(a-6))/n.width,1-(j+(1-L)*(f-6))/n.height)}const R=w*4;u.push(R,R+1,R+2,R,R+2,R+3)});const h=new bt;h.setAttribute("position",new et(o,3)),h.setAttribute("uv",new et(l,2)),h.setIndex(u);const d=new zo(n);d.colorSpace=Co,d.anisotropy=4;const m=new gs({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),p=new pt(h,m);p.name="지도 상호 · 간판과 유리 글자",p.userData.siteBackdrop=p.userData.__noGtao=!0,e.add(p);let g=!1;function v(){if(g)return;let x=0;const w=h.index;for(let y=0;y<r.length;y++)r[y].owner?.mesh?.visible!==!1&&(w.array.set(u.slice(y*6,y*6+6),x),x+=6);w.needsUpdate=!0,h.setDrawRange(0,x),p.visible=x>0}v();function b(){g||(g=!0,e.remove(p),h.dispose(),m.dispose(),d.dispose())}return b.sync=v,b}function iu(e,t,r,n,i,s,a){const f=i-r,c=a-n;let[o,l]=e.at(-1);for(const[u,h]of e){const d=u-o,m=h-l,p=f*m-c*d;if(Math.abs(p)>1e-8){const g=((o-r)*m-(l-n)*d)/p;if(g>0&&g<1&&1.2+g*(s-1.2)<t+.25){const v=((o-r)*c-(l-n)*f)/p;if(v>=0&&v<=1)return!0}}o=u,l=h}return!1}function da({mesh:e,parts:t},r,n,i,s,a){let f=!1,c=0;for(const h of t){const d=a||!r.some(([m,p])=>h.rings.some(g=>iu(g,h.H,m,p,n,i,s)));d&&c++,h.mesh.visible!==d&&(h.mesh.visible=d,f=!0)}if(!f)return!1;if(e.visible=c>0,!c)return!0;const o=e.geometry;if(c===t.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,d=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new jn(d,1).setUsage(Qi))}const l=o.index;let u=0;for(const h of t)if(h.mesh.visible)for(let d=h.start;d<h.end;d++)l.array[u++]=d;return l.needsUpdate=!0,o.setDrawRange(0,u),!0}const pa=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ru(e){const t=new Map,r=[];function n(i,s,a){const f=i,c=s==="ipark2021";if(t.has(f))return t.get(f);const o=document.createElement("canvas"),l=s==="raemian2021"?384:128;o.width=c?l:512,o.height=c?512:l;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),c&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(i).width));u.font="bold "+h+"px sans-serif",u.fillText(i,0,0);const d=new zo(o);d.colorSpace=Co,d.anisotropy=4;const m=new gs({map:d,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(f,m),pa.has(s)&&globalThis.Image){const p=new Image;p.onload=()=>{if(!t.has(f))return;const g=s==="ipark2021"?500/p.naturalWidth:1.14,v=p.naturalWidth*g,b=p.naturalHeight*g;if(u.clearRect(-256,-l/2,512,l),u.drawImage(p,-v/2,-b/2,v,b),c){const x=a?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>x,m.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},m.needsUpdate=!0}m.userData.mark=s,d.needsUpdate=!0,e?.()},p.src=pa.get(s),m.addEventListener("dispose",()=>{p.onload=null})}return m}return{add(i,s,a,f,c,o,l,u,h){if(!globalThis.document||!a)return;const d=Math.hypot(o,l);if(yo(d)<6)return;const m=h?.mark,p=n(a,m,h?.inverse);if(!p)return;const g=m==="ipark2021"?4:m==="raemian2021"?.75:.25,v=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),x=Math.min(d*(2-2*v-.09),g===4?2.3:m?7.6:9.6,(u-b-.55)*2/g);if(x<=0)return;const w=new pt(new zn(x,x*g),p);w.name="단지 외벽 · "+a,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(f+o*v-l*.07/d,b+(s.base||0),c+l*v+o*.07/d),w.rotation.y=-Math.atan2(l,o),w.scale.x=-1,r.push({owner:s,mesh:w}),i.add(w)},show(i){for(const{mesh:s,owner:a}of r)s.visible=a.mesh.visible;for(const s of t.values())s.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const lu=900,no=.72,ma=12;function cu(e){const t=e.length,r=e.map(([f,c],o)=>{const[l,u]=e[(o+1)%t],h=Math.hypot(l-f,u-c);return{x:f,z:c,l:h,dx:(l-f)/h,dz:(u-c)/h}});let n=1/0,i=1;const s=[];for(let f=0;f<t;f++){const c=r.at(f-1),o=r[f],l=1+c.dx*o.dx+c.dz*o.dz;if(l<.22)return null;const u=(c.dz+o.dz)/l,h=-(c.dx+o.dx)/l;i=Math.max(i,Math.hypot(u,h)),s.push([u,h]);for(const d of r){if(d===c||d===o)continue;const m=o.x-d.x,p=o.z-d.z,g=Math.max(0,Math.min(d.l,m*d.dx+p*d.dz));n=Math.min(n,Math.hypot(m-g*d.dx,p-g*d.dz))}}const a=Math.min(.26,.41*n/i);return a>=.075?{edges:r,inner:s.map(([f,c],o)=>[r[o].x+a*f,r[o].z+a*c])}:null}function fu(e){const t=e.reduce((a,f)=>a+f.x,0)/e.length,r=e.reduce((a,f)=>a+f.z,0)/e.length;let n=null,i=-1/0;function s(a,f){let c=!1,o=1/0;for(const u of e){const h=a-u.x,d=f-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+d*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,d-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<d*u.dx/u.dz&&(c=!c)}const l=Math.min(o,6)-.06*Math.hypot(a-t,f-r);c&&o>4.16&&l>i+1e-6&&(i=l,n=[a,f])}s(t,r);for(const a of e)a.l>7&&s(a.x+a.dx*a.l/2+a.dz*4.6,a.z+a.dz*a.l/2-a.dx*4.6);return n}function uu({ring:e,H:t,U:r,V:n,shell:i,roof:s,quad:a,budget:f}){const c=e.length,o=2*c;if(c>36||o>f)return null;const l=cu(e);if(!l)return null;const{inner:u,edges:h}=l,d=s.clone().multiplyScalar(.52),m=i.clone().multiplyScalar(1.09),p=([M,k])=>{const C=M-e[0][0],P=k-e[0][1];return[M,t+no,k,(C*r+P*n)/4,(-C*n+P*r)/4,-1]},g=([M,k],C)=>[M,t+C,k];for(let M=0,k=c-1;M<c;k=M++)a(p(e[k]),p(e[M]),p(u[M]),p(u[k]),m),a(g(u[M],0),g(u[k],0),g(u[k],no),g(u[M],no),d);const v={rise:no,quads:o};if(t<24||f-o<ma)return v;const b=fu(h);if(!b)return v;const x=(M,k,C,P=!1)=>[b[0]+M*r-k*n,t+C,b[1]+M*n+k*r,M/3,k/3,P?-1:0],w=(M,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([P,U])=>x(P*(2.45+k),U*(1.65+k),M,C)),y=w(.035,0),z=w(1.93,0),S=w(2.12,.09);a(...w(.035,.29),d);for(let M=0,k=3;M<4;k=M++)a(y[k],y[M],z[M],z[k],i),a(z[k],z[M],S[M],S[k],d);a(...w(2.12,.09,!0),m);for(const M of[-1.68,1.68])a(x(-1.5,M,.93),x(-.1,M,.93),x(-.1,M,1.52),x(-1.5,M,1.52),d);return v.quads+=ma,v}const fi=new Set(["trunk","primary","secondary","tertiary"]),hu=new Set(["minor","residential","unclassified","service"]),du=new Set(["minor","residential","unclassified"]),pu=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),mu=new Set(["school","university","college","kindergarten","civic","government","public"]),gu=new Set(["school","kindergarten","hospital","civic"]),vu=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,Po=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Gt=e=>!!e&&e!=="no"&&e!=="0",Uo=e=>Gt(e.bridge)||Gt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function xu(e){const t=fi.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Gt(e.motorroad);return(t||hu.has(e.roadClass))&&!Gt(e.ramp)&&!Gt(e.motorroad)&&!Uo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function ga(e){return!e?.roadClass||Gt(e.ramp)||Gt(e.motorroad)||Uo(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!fi.has(e.roadClass)&&!du.has(e.roadClass)?!1:Ja(e).centerline}function bu(e){return pu.has(e?.roadClass)&&!Gt(e.ramp)&&!Gt(e.motorroad)&&!Uo(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function yu(e,t){const r=e?.points;if(![1,2,3].includes(e?.kind)||Uo(e)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(Po))return;const n=r.map(t),[i,s]=n[0],[a,f]=n.at(-1),c=Math.hypot(a-i,f-s);if(!Number.isFinite(c)||c<2||c>74)return;const o=(a-i)/c,l=(f-s)/c;let u=0;for(const[h,d]of n){const m=(h-i)*o+(d-s)*l;if(m<u-.06||Math.abs((h-i)*l-(d-s)*o)>.62)return;u=m}return{x:i,z:s,dx:o,dz:l,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function ds(e,t,r=xu){const n=[];for(const i of e.roads){if(!i||!r(i)||!Array.isArray(i.points)||i.points.length<2)continue;if(n.length+i.points.length>6144)return[];if(!i.points.every(Po))continue;const s=i.points.map(t),a=i.width/2,f=Ka(s,a+.45),c=[];let o=0;for(let l=1;l<s.length;l++){const[u,h]=s[l-1],[d,m]=s[l],p=Math.hypot(d-u,m-h);if(!Number.isFinite(p)||p<.01)continue;const g=(d-u)/p,v=(m-h)/p,b={x:u,z:h,dx:g,dz:v,len:p,start:o,r:a,line:i,edges:c,p:f[l-1],q:f[l]};c.push(b),n.push(b),o+=p}}return n}function wu(e,t){const r=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const s=e.x-n.x,a=e.z-n.z,f=(a*e.dx-s*e.dz)/i;if(f<-.001||f>n.len+.001)continue;const c=(a*n.dx-s*n.dz)/i,o=c*Math.abs(i),l=(e.length-c)*Math.abs(i);if(Math.min(o,l)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(p=>p.e.line===n.line&&Math.abs(p.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,d=-Math.min(h,(i>0?o:l)-.12),m=Math.min(h,(i>0?l:o)-.12);m-d<2||r.push({e:n,at:u,s:c,lo:d,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return r.sort((n,i)=>n.s-i.s),r.some((n,i)=>i&&n.s-r[i-1].s<n.e.r+r[i-1].e.r-.1)?[]:r}function ui(e,{e:t,at:r,lo:n,hi:i,skew:s},a,f,c){const o=Math.min(e.half,t.r*.88),l=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),h=(i-n)/u,d=e.kind===1?0:.245*h,m=[];let p=1/0,g=-1/0;for(let v=0;v<u;v++){const b=n+v*h+d,x=n+(v+1)*h-d,w=r+(b+x)*s*.5,y=e.kind===1?(x-b)*s*.5:0;for(const[z,S]of l){const M=w+z,k=w+S,C=M-Math.abs(y),P=k+Math.abs(y);if(p=Math.min(p,C),g=Math.max(g,P),C<0||P>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const U of t.edges){if(U.start>=P)break;if(U.start+U.len<=C)continue;if(U.dx*t.dx+U.dz*t.dz<.955||m.length>=c)return;const j=(B,L)=>{const T=Math.min(1,Math.max(0,(B-U.start)/U.len)),E=(U.p?.[0]??U.dz)*(1-T)+(U.q?.[0]??U.dz)*T,G=(U.p?.[1]??-U.dx)*(1-T)+(U.q?.[1]??-U.dx)*T;return[U.x+U.dx*U.len*T+L*E,.132,U.z+U.dz*U.len*T+L*G]},R=[j(M+y,x),j(M-y,b),j(k-y,b),j(k+y,x)];if(![0,2].some(B=>R.every(L=>L[B]>(B===0?a:f)/2+.35)||R.every(L=>L[B]<-(B===0?a:f)/2-.35)))return;m.push(R)}}}return m.length?{pieces:m,start:p,end:g}:null}function Yo(e,t,r){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(r-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-r)**2}function va(e,t){if(!Array.isArray(e)||e.length<3||!e.every(Po))return null;let r=0,n=0;for(const i of e){const[s,a]=t(i);r+=s,n+=a}return[r/e.length,n/e.length]}function Mu(e,t,r,n,i,s,a,f,c){const o=ds(e,t,ga);if(!o.length||a.length>=f)return;const l=ds(e,t,bu),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function d(b,x,w){if(a.length>=f||x<2.4||x>b.total-2.4)return!1;const y=i.get(b.line)||[];if(y.some(([W,q])=>x>W-w&&x<q+w))return!1;const z=b.edges.find(W=>x>=W.start&&x<=W.start+W.len);if(!z||z.r<2.75)return!1;const S=x-z.start,M=z.x+z.dx*S,k=z.z+z.dz*S;if(c.some(W=>{const q=Math.hypot(W[0]-M,W[1]-k),te=W.length>=4?Math.abs(W[2]*z.dx+W[3]*z.dz)>.7:!0;return q<(te?10.5:4.8)}))return!1;const C=-z.dz,P=z.dx,U=z.r+1.2,j=M-C*U,R=k-P*U,B=M+C*U,L=k+P*U;if(So([j,R],[B,L],r/2+.45,n/2+.45))return!1;for(const W of l){if(W.line===b.line)continue;const q=(W.r+1.05)**2;if(Yo(W,M,k)<q||Yo(W,M-C*(z.r*.7),k-P*(z.r*.7))<q||Yo(W,M+C*(z.r*.7),k+P*(z.r*.7))<q)return!1}const T={x:j,z:R,dx:C,dz:P,length:U*2,kind:2,half:1.65},E=z.r-.42;if(E*2<2)return!1;const G={e:z,at:x,s:U,lo:-E,hi:E,skew:0},F=ui(T,G,r,n,f-a.length);return!F||y.some(([W,q])=>W<F.end+.1&&q>F.start-.1)?!1:(y.push([F.start-.1,F.end+.1]),i.set(b.line,y),c.push([M,k,z.dx,z.dz]),s&&_a(s,T,G),a.push(...F.pieces),!0)}function m(b,x,w){let y=1/0,z=0;for(const S of b.edges){const M=Math.max(0,Math.min(S.len,(x-S.x)*S.dx+(w-S.z)*S.dz)),k=(S.x+S.dx*M-x)**2+(S.z+S.dz*M-w)**2;k<y&&(y=k,z=S.start+M)}return{dist:Math.sqrt(y),station:z}}const p=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!mu.has(b?.building))continue;const x=va(b.points,t);x&&p.push(x)}for(const b of e.places||[])Po(b?.point)&&(b.category?gu.has(b.category):vu.test(String(b.name||"").trim()))&&p.push(t(b.point));p.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of p){if(a.length>=f)break;let w=null,y=null;for(const z of h){const S=m(z,b,x);S.dist<=48&&(!y||S.dist<y.dist)&&(w=z,y=S)}if(w){for(const z of[0,-5.5,5.5,-11,11])if(d(w,y.station+z,26))break}}const g=[];for(const b of h)for(const x of b.edges)for(const w of l){if(w.line===b.line||!ga(w.line))continue;const y=x.dx*w.dz-x.dz*w.dx,z=Math.abs(y);if(z<.34)continue;const S=w.x-x.x,M=w.z-x.z,k=(S*w.dz-M*w.dx)/y,C=(S*x.dz-M*x.dx)/y;if(k<-w.r*.85||k>x.len+w.r*.85||C<-x.r*.85||C>w.len+x.r*.85)continue;const P=x.start+Math.max(0,Math.min(x.len,k)),U=x.x+x.dx*Math.max(0,Math.min(x.len,k)),j=x.z+x.dz*Math.max(0,Math.min(x.len,k));if(g.some(F=>F.chain===b&&Math.abs(F.at-P)<22))continue;const R=Math.abs(x.dx*w.dx+x.dz*w.dz),B=(w.r+x.r*R)/z+3.4,L=w.start+C,T=w.edges.at(-1).start+w.edges.at(-1).len-L,E=L>x.r+8&&T>x.r+8&&w.edges.every(F=>F.start+F.len<=L-x.r-8||F.start>=L+x.r+8||w.dx*F.dx+w.dz*F.dz>.995),G=x.r>=4.25&&w.r>=3.75&&P>B+8&&b.total-P>B+8&&E;g.push({chain:b,at:P,ix:U,iz:j,setback:B,fourWay:G,d2:U*U+j*j})}g.sort((b,x)=>b.d2-x.d2);for(const b of g){if(a.length>=f)break;const x=[b.at-b.setback,b.at+b.setback].map(y=>{const z=b.chain.edges.find(k=>y>=k.start&&y<=k.start+k.len),S=z?z.x+z.dx*(y-z.start):b.ix,M=z?z.z+z.dz*(y-z.start):b.iz;return{st:y,d2:S*S+M*M}}).sort((y,z)=>y.d2-z.d2);let w=0;for(const{st:y}of x)if(d(b.chain,y,24)&&(w++,!b.fourWay||w>=2))break}const v=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=va(b.points,t);x&&h.some(w=>m(w,x[0],x[1]).dist<=45)&&v.push(x)}if(v.length>=5){const b=new Uint8Array(v.length),x=[];for(let w=0;w<v.length;w++){if(b[w])continue;const y=[v[w]];b[w]=1;for(let z=w+1;z<v.length;z++)!b[z]&&Math.hypot(v[z][0]-v[w][0],v[z][1]-v[w][1])<=38&&(b[z]=1,y.push(v[z]));if(y.length>=5){const z=y.reduce((M,k)=>M+k[0],0)/y.length,S=y.reduce((M,k)=>M+k[1],0)/y.length;x.push([z,S])}}x.sort((w,y)=>w[0]*w[0]+w[1]*w[1]-y[0]*y[0]-y[1]*y[1]);for(const[w,y]of x){if(a.length>=f)break;let z=null,S=null;for(const M of h){const k=m(M,w,y);k.dist<=45&&(!S||k.dist<S.dist)&&(z=M,S=k)}if(z){for(const M of[0,-6,6,-12,12])if(d(z,S.station+M,38))break}}}}function ku(e,t,r,n,i=new Map,s){if(!e?.roads?.length)return[];const a=globalThis.window?.__neoMemTier?176:416,f=[],c=new Map,o=[];if(Array.isArray(e.crossings)&&e.crossings.length){const l=ds(e,t);if(l.length){let u=18e4;const h=new Map;for(const m of e.crossings){const p=yu(m,t);if(!p)continue;const g=p.x+p.dx*p.length,v=p.z+p.dz*p.length;if(So([p.x,p.z],[g,v],r/2+.35,n/2+.35))continue;const b=[p.x.toFixed(3)+","+p.z.toFixed(3),g.toFixed(3)+","+v.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=p.kind||(p.distance=Math.hypot(p.x+g,p.z+v)/2,h.set(b,p))}const d=[...h.values()].sort((m,p)=>m.distance-p.distance||p.kind-m.kind);for(const m of d.slice(0,192)){if((u-=l.length)<0||f.length>=a)break;for(const p of wu(m,l)){const g=p.e.line,v=c.get(g)||[];if((u-=p.e.edges.length*(m.kind===1?2:Math.ceil(p.e.r*2.3)*(m.kind===3?2:1)))<0)break;const b=ui(m,p,r,n,a-f.length);if(!b||v.some(([w,y])=>w<b.end+.1&&y>b.start-.1))continue;v.push([b.start-.1,b.end+.1]),c.set(g,v);const x=p.at-p.e.start;o.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),s&&_a(s,m,p),f.push(...b.pieces)}}}}Mu(e,t,r,n,c,s,f,a,o);for(const[l,u]of c)i.set(l,[...i.get(l)||[],...u].sort((h,d)=>h[0]-d[0]));return f}const Su=new De(5398890),zu=new De(12502728),Ko=new De(3752776),oo=.12,bn=.24,so=.31;function Cu(e,t,r,n,i,s=Su){const a=[];for(const[h,d]of e){const m=a.at(-1);if(!m){a.push({x:h,z:d,along:0});continue}const p=h-m.x,g=d-m.z,v=Math.hypot(p,g);v<.01||(m.n=[g/v,-p/v],a.push({x:h,z:d,along:m.along+v}))}if(a.length<2)return;const f=a.at(-1).along,c=Math.min(1.5,f/3),o=[],l=[],u=t+.45;for(let h=0;h<a.length;h++){const d=a[h],m=a[h-1]?.n||d.n,p=d.n||m,g=m[0]*p[0]+m[1]*p[1];d.nx=g<-.5?p[0]:(m[0]+p[0])/(1+g),d.nz=g<-.5?p[1]:(m[1]+p[1])/(1+g),o.push([d.x-d.nx*t,d.z-d.nz*t]),l.push([d.x+d.nx*t,d.z+d.nz*t])}i.push({pts:o.concat(l.reverse()),H:bn});for(let h=1;h<a.length;h++){const d=a[h-1],m=a[h],p=m.along-d.along,g=(b,x,w,y=0,z=0)=>{const S=(b-d.along)/p,M=Math.max(0,Math.min(1,b/c,(f-b)/c));return[d.x+(m.x-d.x)*S+x*(d.nx+(m.nx-d.nx)*S),w===0?0:oo+(w-oo)*M,d.z+(m.z-d.z)*S+x*(d.nz+(m.nz-d.nz)*S),x,b,y,z]},v=b=>n(g(b,-u,oo),g(b,u,oo),g(b,u,0),g(b,-u,0),Ko);h===1&&v(0),h===a.length-1&&v(f);for(const[b,x,w]of Ya(r,d.along,p)){let y=d.along+b*p;const z=d.along+x*p;for(const S of[c,f-c,z])if(!(S<=y||S>z)){n(g(y,t,bn,t,w),g(y,-t,bn,t,w),g(S,-t,bn,t,w),g(S,t,bn,t,w),s);for(const M of[-1,1]){const k=(C,P,U,j,R)=>n(g(y,C*M,P),g(S,C*M,P),g(S,U*M,j),g(y,U*M,j),R);k(t,bn,t+.12,so,Ko),k(t+.12,so,u,so,zu),k(u,so,u,0,Ko)}y=S}}}}const Au=`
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
`;function ju(){const e=new un({side:en}),t={value:0},r={value:0};return e.customProgramCacheKey=()=>"site-street-edge-9",e.userData.weather=n=>{t.value=+(n==="rain"),r.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Au)},e}function xa(e,t,r){if(!e.length)return null;const n=[],i=[];let s=0,a=0;function f(h,d,m){for(const p of[h,d,m])n.push(p[0],p[1],p[2]),i.push(p[3],p[4],p[5],p[6])}function c(h,d,m,p){f(h,d,m),f(m,p,h)}const o=t([0,0]);for(const{a:h,b:d,width:m,kind:p,height:g,agri:v,stone:b,residential:x,dropA:w,dropB:y,side:z,normalA:S,normalB:M,bands:k,backLimit:C}of e){let ue=function(X,ae,O,ne,H,Se){const be=Ue=>[[-O,ne],[-O,H],[O,H],[O,ne]].map(([Ie,Re])=>{const Be=ie(Ue,Ie,Re);return Be[6]=Se,Be}),Ae=be(X),ye=be(ae);for(let Ue=0;Ue<4;Ue++){const Ie=(Ue+1)%4;c(Ae[Ue],Ae[Ie],ye[Ie],ye[Ue])}c(...Ae),c(...ye.reverse())},le=function(X){G?G!==2&&c(...X):(c(X[0],X[1],X[3],X[6]),f(X[1],X[2],X[3]),c(X[3],X[4],X[5],X[6]))};const[P,U]=t(h),[j,R]=t(d),B=Math.hypot(j-P,R-U),L=(j-P)/B,T=(R-U)/B,E=m*.5,G=p==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[p],F=G===2?v?-(g??1.5):g??1.31:E,W=X=>{if(!X)return[-T,L];const ae=t(X);return[ae[0]-o[0],ae[1]-o[1]]},q=W(S),te=W(M),ie=(X,ae,O)=>{const ne=X/B,H=q[0]*(1-ne)+te[0]*ne,Se=q[1]*(1-ne)+te[1]*ne;return[P+L*X+H*ae,O,U+T*X+Se*ae,X,G?O:ae*z,F,G]};if(G?a+=B:s+=B,p==="guardrail"){const X=Math.max(1,Math.ceil(B/5));for(let ae=0;ae<X;ae++)ue(B*ae/X,B*(ae+1)/X,.065,.45,.77,7);for(let ae=.2;ae<B;ae+=2.5)ue(Math.max(0,ae-.065),Math.min(B,ae+.065),.055,-.35,.83,7);continue}if(p==="retaining"){const X=g??2,ae=r?Math.min(1.65,Math.max(1.05,X*.45)):X,O=r?-1.25:-.45,ne=Math.max(1,Math.ceil(B/4));for(let H=0;H<ne;H++){const Se=B*H/ne,be=B*(H+1)/ne;if(b){ue(Se,be,.24,O,ae,10);continue}ue(Se,be,.15,O,ae,8),ue(Se,be,.175,ae,ae+.08,9)}continue}if(p==="block"){const X=g??1.18;if(ue(0,B,.105,0,X,4),ue(0,B,.125,X,X+.06,6),X>=1.3&&B>=2.4){const ae=Math.max(1,Math.round(B/3.2));for(let O=0;O<=ae;O++){const ne=.18+(B-.36)*O/ae;ue(ne-.16,ne+.16,.16,0,X+.12,5),ue(ne-.19,ne+.19,.19,X+.12,X+.18,6)}}continue}if(x){const X=p==="hedge",ae=g!=null?g-.085:X?1.1:p==="wall"?1.44:1.03;if(ue(0,B,X?.23:.135,0,ae,4),ue(0,B,X?.27:.175,ae,ae+.085,6),g==null&&B>=.5){const O=Math.max(1,Math.round((B-.5)/4.2));for(let ne=0;ne<=O;ne++){const H=.25+(B-.5)*ne/O;if(ne&&B<1.05)break;ue(H-.206,H+.206,.206,0,ae+.24,5),ue(H-.245,H+.245,.245,ae+.24,ae+.34,6)}}if(!X)continue}const Me=k?.length?nl(k,B):null,ve=X=>{const ae=p==="hedge",O=p==="fence",ne=Math.min(1,w?X:1,y?B-X:1);if(!G){const ye=Me?.depth(X)??0,Ue=C??E,Ie=Math.min(ne,1-ye),Re=.126+.144*Ie,Be=[ie(X,(-E-.15)*z,.06),ie(X,(-E-.15)*z,Re-.022),ie(X,(-E-.127)*z,Re),ie(X,(-E-.025)*z,Re),ie(X,-E*z,.126+.124*Ie),ie(X,Ue*z,.126+.124*ne),ie(X,Ue*z,.06)];if(ye)for(const Qe of Be)Qe[6]=-ye;return Be}const H=ae?(x?1.49:.94)+.055*Math.sin((P+U+X)*1.7):g??1.31,Se=ae?(x?.22:E)*(.81+.07*Math.sin(P+3*X+U)):E;if(O)return[ie(X,0,0),ie(X,0,H)];const be=x?1.185:0,Ae=x?.2:E;return[ie(X,-Ae,be),ie(X,-Se,H),ie(X,Se,H),ie(X,Ae,be)]},oe=[0];if(p==="hedge")for(let X=1.6;X<B-.25;X+=1.6)oe.push(X);if(!G){const X=Math.min(1,B/2);w&&oe.push(X),y&&B-X>oe.at(-1)&&oe.push(B-X)}if(Me){oe.push(...Me.rows),oe.sort((X,ae)=>X-ae);for(let X=oe.length-1;X>0;X--)oe[X]-oe[X-1]<.001&&oe.splice(X,1)}oe.push(B);let ke=ve(0);S||le(ke);for(const X of oe.slice(1)){const ae=ve(X);for(let O=1;O<ae.length;O++)c(ke[O-1],ke[O],ae[O],ae[O-1]);ke=ae}M||le(ke)}const l=new bt;l.setAttribute("position",new et(n,3)),l.setAttribute("edge",new et(i,4)),r?Mo(l,r):l.computeVertexNormals();const u=new pt(l,ju());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:s,boundaryMetres:a}),u.receiveShadow=!0,u}function Pu(e,t,r,n,i,s){const a=e.flat(),f=new Map,c=u=>[...a[u],0];function o(u,h){const d=Math.min(u,h)*a.length+Math.max(u,h);if(f.has(d))return f.get(d);const m=a[u].map((v,b)=>(v+a[h][b])/2);let p=1/0;for(const v of e)p=Math.min(p,Zo(v,m,!0).min);const g=[...m,Math.sqrt(p)];return f.set(d,g),g}function l(u,h,d){for(const[m,p,g]of[u,h,d])n.push(m,r,p),i.push(.105,.109,.102),s.push(g)}for(const[u,h,d]of t){if(a.length>192){l([...a[u],.4],[...a[d],.4],[...a[h],.4]);continue}const m=o(u,d),p=o(d,h),g=o(h,u);l(c(u),m,g),l(m,c(d),p),l(g,p,c(h)),l(m,p,g)}}function Uu(e,t){e.geometry.setAttribute("bankDistance",new et(t,1)),e.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Zt=.06,ba={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Bu={beach:Zt+.001,estate:Zt-.02,field:Zt-.002,grass:Zt,park:Zt+.002,wood:Zt+.004,water:Zt+.006};function ko([e,t],r){let n=!1;for(let i=0,s=r.length-1;i<r.length;s=i++){const[a,f]=r[s],[c,o]=r[i];f>t!=o>t&&e<a+(c-a)*(t-f)/(o-f)&&(n=!n)}return n}function Mn([e,t],r,n,i=!0){for(let s=i?0:1,a=i?r.length-1:0;s<r.length;a=s++){const[f,c]=r[a],o=r[s][0]-f,l=r[s][1]-c,u=Math.max(0,Math.min(1,((e-f)*o+(t-c)*l)/(o*o+l*l||1)));if((e-f-o*u)**2+(t-c-l*u)**2<n*n)return!0}return!1}function ao(e,{points:t,holes:r},n){return Mn(e,t,n)||ko(e,t)&&!r?.some(i=>i?.length>=3&&ko(e,i)&&!Mn(e,i,n))}function io(e,t,r,n,i,s){if(!r.length)return;const a=new bt;a.setAttribute("position",new et(r,3)),a.setAttribute("color",new et(n,3)),a.computeVertexNormals();const f=new vs({vertexColors:!0,roughness:i,side:en}),c=new pt(a,f);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Iu(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const r=t.map(i=>jt(i,s=>s,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Gn.union(...r.map(i=>i.map(s=>s.map(([a,f])=>[n(a),n(f)])))).map(([i,...s])=>({kind:"park",points:i,holes:s}))}catch{return t}}function hi([e]){const t=e.map(n=>n[0]),r=e.map(n=>n[1]);return[Math.min(...t),Math.min(...r),Math.max(...t),Math.max(...r)]}function Ru(e,t){const[r,n,i,s]=hi(e.rings),a=t.filter(({box:[f,c,o,l]})=>f<i&&c<s&&o>r&&l>n);if(!a.length)return[e];try{return Gn.difference(e.rings,...a.map(f=>f.rings)).map(([f,...c])=>jt({points:f,holes:c},o=>o,8192)).filter(Boolean)}catch{return[e]}}function Fu(e,t,r,n){const{rings:i}=e;if(!Sn(i[0],r,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const s=r/2+.4,a=n/2+.4;try{return Gn.difference(i,[[[-s,-a],[s,-a],[s,a],[-s,a]]]).map(([c,...o])=>jt({points:c,holes:o},l=>l,2048)).filter(Boolean)}catch{return[]}}const Qt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Du(e,t,r=!1){const n=e.points.map(l=>l[0]),i=e.points.map(l=>l[1]),s=r&&e.kind==="wood"?6.5:9,a=s*.22,f=Math.max(...n),c=Math.max(...i),o=[];for(let l=Math.floor(Math.min(...n)/s)*s;l<=f;l+=s)for(let u=Math.floor(Math.min(...i)/s)*s;u<=c;u+=s){const h=Math.round(l*487+u),d=[l+Qt(h)*2*a-a,u+Qt(h+1)*2*a-a];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?o.push({seed:h,p:d,d:(d[0]-t[0])**2+(d[1]-t[1])**2}):yield{seed:h,p:d}}if(e.kind==="wood")yield*o.sort((l,u)=>Qt(l.seed+31)-Qt(u.seed+31));else if(e.kind==="estate"){for(const l of o)l.rank=Math.sqrt(l.d)+Qt(l.seed+15)*83;yield*o.sort((l,u)=>l.rank-u.rank)}else yield*o.sort((l,u)=>l.d-u.d)}function Eu({data:e,edges:t=[],bearing:r=0,offset:n=[0,0],w:i,d:s,shore:a,level:f,continuous:c=!1}){const o=new An;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const l=(e.forestLots||[]).filter(O=>O?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!l.length)return o;const u=O=>qt(O,r,n),h=[],d=[],m=[],p=[],g=[],v=[],b=[],x=[],w=[],y=[],z=[],S=[],M=[],k=[],C=r*Math.PI/180,P=Math.cos(C),U=Math.sin(C),j=[],R=(e.full?.land||e.land||[]).filter(O=>O.kind==="water"&&O.points?.length),B=Iu(e.land||[]).sort((O,ne)=>Te(O,n,!0)-Te(ne,n,!0)),L=(e.estates||[]).filter(O=>O.points.length<=512).sort((O,ne)=>Te(O,n,!0)-Te(ne,n,!0)).slice(0,20).map(O=>({...O,kind:"estate"})),T=(e.land||[]).filter(O=>O.kind==="field"&&O.points?.length).map(O=>jt(O,u,2048)).filter(Boolean).map(({rings:O})=>({rings:O,box:hi(O)}));for(const O of[...B,...(e.land||[]).filter(ne=>ne.kind!=="park"),...L]){if(a&&O.kind==="beach"||!Object.hasOwn(ba,O.kind)||!O.points?.length)continue;const ne=jt(O,u,2048);if(!ne)continue;const H=O.kind==="water"&&O.ocean===!0;let Se=Fu(ne,H?"ocean":O.kind,i,s);if(H&&b.push(O),c&&O.kind==="wood"&&e.coverGrid?.some(Ie=>O.points.every(([Re,Be])=>Re>=Ie.west-.01&&Re<=Ie.east+.01&&Be>=Ie.south-.01&&Be<=Ie.north+.01))){Se.length&&j.push(O);continue}if(O.kind==="wood"&&T.length&&(Se=Se.flatMap(Ie=>Ru(Ie,T))),!Se.length)continue;const be=O.kind==="water",Ae=new De(O.jimok==="답"?9672540:O.jimok==="과"?9279574:ba[O.kind]),ye=Bu[O.kind]+(O.kind==="field"&&O.jimok?.003:0),Ue=O.kind==="field"?O.rowNormal??Ua(O.points):null;for(const{rings:Ie,faces:Re}of Se){if(be&&O.channel){Pu(Ie,Re,ye,S,M,k);continue}const Be=Ie.flat();for(const[Qe,Ke,je]of Re)for(const V of[Qe,je,Ke]){const[D,Z]=Be[V];if(H){g.push(D,ye,Z),v.push(n[0]-P*D-U*Z,n[1]+U*D-P*Z);continue}if(O.kind==="beach"){m.push(D,ye,Z),p.push(Ae.r,Ae.g,Ae.b);continue}if(!be){const K=n[0]-P*D-U*Z,N=n[1]+U*D-P*Z;d.push(K,N,O.kind==="estate"?-1:Ue?O.jimok==="답"?3:O.jimok==="과"?4:2:O.kind==="wood"?1:0),h.push(Ue?K*Ue[0]+N*Ue[1]:0)}(be?y:x).push(D,ye,Z),(be?z:w).push(Ae.r,Ae.g,Ae.b)}}(O.kind==="wood"||O.kind==="park"||O.kind==="estate")&&j.push(O)}for(const O of l)j.push(O);const E=()=>{io(o,"지도 녹지",x,w,.96);const O=o.getObjectByName("지도 녹지");return O&&O.geometry.setAttribute("cover",new et(d,3)),O&&O.geometry.setAttribute("rowPhase",new et(h,1)),oi(o,O)};if(io(o,"지도 수면",y,z,.34),io(o,"지도 수로",S,M,.56),S.length&&Uu(o.children.at(-1),k),m.length){io(o,"지도 해변",m,p,1);const O=o.children.at(-1).material;O.onBeforeCompile=ne=>{ne.vertexShader=`varying vec2 sandPoint;
`+ne.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ne.fragmentShader=`varying vec2 sandPoint;
`+ne.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(g.length){const O=new bt;O.setAttribute("position",new et(g,3)),O.setAttribute("uv",new et(v,2));const ne=new pt(O,rr(o,b,a));ne.name="지도 바다 · 해안선",ne.userData.siteBackdrop=ne.userData.__noGtao=!0,o.add(ne)}if(!j.length)return E(),o;const G=new Set,F=ls(),W=ls(),q=e.full||e,te=t.map(O=>({points:[O.a,O.b],radius:O.width/2})),ie=(e.buildings||[]).filter(O=>O.residential&&O.sign&&O.height>=18),ue=[...q.buildings||[],...e.extra||[]],Me=(q.land||[]).filter(O=>O.points?.length),ve=[...new Set([...Me,...e.land||[]])].filter(O=>O.kind==="field"&&O.points?.length);let oe=0;const ke=!!(c||l.length),le=ke?220:96;let X=j.filter(O=>O.kind==="wood").length;for(const O of j){const ne=O.kind==="estate",H=O.kind==="park",Se=H?48:ne?96:le;let be=Se;if(O.kind==="wood"&&(be=G.size+Math.ceil((Se-G.size)/Math.max(1,X)),X--),!(G.size>=be))for(const{p:Ae,seed:ye}of Du(O,n,ke)){if(G.size>=be)break;const Ue=H?1.68+Qt(ye+2)*1.2:ne?1.72+Qt(ye+2)*1.28:1.8+Qt(ye+2)*1.55;if(ne){if(oe>=48)break;if(!ie.some(Be=>{const Qe=Te(Be,Ae,!0);return Qe>16&&Qe<361})||Me.some(Be=>ao(Ae,Be,Ue)))continue}if(G.has(ye)||!ko(Ae,O.points)||Mn(Ae,O.points,Ue)||O.holes?.some(Be=>ko(Ae,Be)||Mn(Ae,Be,Ue))||ve.some(Be=>ao(Ae,Be,Ue))||R.some(Be=>ao(Ae,Be,Ue))||ue.some(Be=>ao(Ae,Be,Ue))||te.some(Be=>Mn(Ae,Be.points,Be.radius+(ne?Ue:.4),!1))||q.roads?.some(Be=>Mn(Ae,Be.points,Ue+(Be.width||5)/2+.5,!1)))continue;const[Ie,Re]=u(Ae);if(!(Math.abs(Ie)<i/2+Ue+1&&Math.abs(Re)<s/2+Ue+1)){if(G.add(ye),ne){oe++;const[Be,Qe]=Ae,Ke=(je,V)=>{const D=Be+V*Ue*Math.cos(je),Z=Qe+V*Ue*Math.sin(je),[K,N]=u([D,Z]);x.push(K,Zt-.008,N),w.push(.14,.21,.075),d.push(D,Z,-2-V),h.push(0)};for(let je=0;je<10;je++)Ke(0,0),Ke((je+1)*Math.PI/5,1),Ke(je*Math.PI/5,1)}El(H||c&&!ne?F:W,Ie,Re,Ue,ye,r*Math.PI/180,O.kind==="wood",f?.(Ie,Re)??0)}}}const ae=E();return cs(o,"공원 조경 · 위치 추정",F,ae),cs(o,"수림 표현 · 위치 추정",W,ae),o}const Lu=.076;function _u(e){let t=0,r=1,n=0;for(let i=0,s=e.length-1;i<e.length;s=i++){const a=e[i][0]-e[s][0],f=e[i][1]-e[s][1],c=Math.hypot(a,f);if(c>t){t=c;const o=a<0||a===0&&f<0?-1:1;r=a*o/c,n=f*o/c}}return[r,n]}function ps(e){let t=1/0,r=1/0,n=-1/0,i=-1/0;for(const[s,a]of e)t=Math.min(t,s),n=Math.max(n,s),r=Math.min(r,a),i=Math.max(i,a);return[t,r,n,i]}function Nu(e,t,r,n,i){const{rings:s}=e,[a,f,c,o]=ps(s[0]),l=[];if(t>0&&r>0&&Sn(s[0],t,r,s.slice(1))){const u=t/2+.4,h=r/2+.4;l.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=a||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);for(const u of i)u.r<=a||u.l>=c||u.t<=f||u.b>=o||l.push(u.rings);if(!l.length)return[e];try{return Gn.difference(s,...l).map(([h,...d])=>jt({points:h,holes:d},m=>m,2048)).filter(Boolean)}catch{return[e]}}const Vu=`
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
`;function Tu(){const e={value:0},t={value:0},r={value:0},n=new vs({color:4671820,roughness:.95,side:en});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=i=>{e.value=+!!i?.night,t.value=+(i?.weather==="rain"),r.value=+(i?.weather==="snow")},n.onBeforeCompile=i=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:r}),i.vertexShader=`attribute vec4 parking;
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
      ${Vu}
    `)},n}function Wu({data:e,project:t,w:r=0,d:n=0,level:i}){if(!e)return null;const s=(Array.isArray(e.parking)?e.parking:[]).filter(v=>Array.isArray(v?.points)&&v.points.length>=3);if(!s.length)return null;const a=[...e.buildings||[],...e.extra||[]],f=[];for(const v of a){if(!v?.points?.length||v.size)continue;const b=jt(v,t,512);if(!b)continue;const[x,w,y,z]=ps(b.rings[0]);f.push({rings:b.rings,l:x-.2,b:w-.2,r:y+.2,t:z+.2})}const c=[],o=[],l=[];let u=0,h=0;const d=new Set;for(const v of s.slice(0,64)){const b=jt(v,t,2048);if(!b)continue;const x=b.rings[0],w=Math.abs(xt(x))/2;if(w<28)continue;const[y,z,S,M]=ps(x),k=[Math.round((y+S)*2),Math.round((z+M)*2),Math.round(w/4)].join(":");if(d.has(k))continue;d.add(k);let[C,P]=_u(x),U=-P,j=C,R=1/0,B=-1/0,L=1/0,T=-1/0;for(const[oe,ke]of x){const le=oe*C+ke*P,X=oe*U+ke*j;R=Math.min(R,le),B=Math.max(B,le),L=Math.min(L,X),T=Math.max(T,X)}if(T-L>B-R){[C,P,U,j]=[U,j,-C,-P],R=1/0,B=-1/0,L=1/0,T=-1/0;for(const[oe,ke]of x){const le=oe*C+ke*P,X=oe*U+ke*j;R=Math.min(R,le),B=Math.max(B,le),L=Math.min(L,X),T=Math.max(T,X)}}const E=B-R,G=T-L,F=(R+B)*.5,W=(L+T)*.5,q=Math.max(0,E*.5-1.05),te=Math.max(0,G*.5-1.05),ie=G>=13.5&&E>=5.5?2:G>=6.2&&E>=5?1:0,ue=ie===2?te:ie===1?-te:0,ve=Nu(b,r,n,f,l).filter(oe=>Math.abs(xt(oe.rings[0]))/2>=18);if(ve.length){l.push({rings:b.rings,l:y,b:z,r:S,t:M}),u++;for(const oe of ve)h+=Math.abs(xt(oe.rings[0]))/2;for(const oe of ve){const ke=oe.rings.flat();for(const[le,X,ae]of oe.faces)for(const O of[le,ae,X]){const[ne,H]=ke[O],Se=ne*C+H*P-F,be=ne*U+H*j-W;c.push(ne,Lu,H),o.push(Se,be,q,ue)}}}}if(!c.length)return null;const m=new bt;m.setAttribute("position",new et(c,3)),m.setAttribute("parking",new et(o,4)),i?Mo(m,i):m.computeVertexNormals();const p=Tu(),g=new pt(m,p);return g.name="지도 주차장",Object.assign(g.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),g.receiveShadow=!0,g}function Ou({data:e,bearing:t=180,offset:r=[0,0],w:n,d:i,terrain:s,connected:a=!1,wake:f}){const c=Ec({terrain:s,data:e,bearing:t,offset:r,w:n,d:i,connected:a}),o=new An;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const l=t*Math.PI/180,u=Math.cos(l),h=Math.sin(l),d=D=>qt(D,t,r),m=gc(),p=[],g=ru(f);let v=!1,b=!1;const x=[];function w(){if(g.show(v),b)for(const D of x)D.visible=!1}const y=c?.connected?lr(e,s):null,{visual:z,junctions:S}=rs(e),M=new Map,k=ku(z,d,n,i,S,M),C=[],P=Xa(z,d,n,i,r,M,s,C),U=Eu({data:z,edges:P,bearing:t,offset:r,w:n,d:i,shore:y,level:c,continuous:!!c?.connected});if(o.add(U),c)for(const D of U.children)(D.name==="지도 녹지"||D.name==="지도 해변"||D.name==="지도 수로")&&Mo(D.geometry,c);const j=Wu({data:z,project:d,w:n,d:i,level:c});j&&o.add(j);const R=new Map,B=[],L=new Map;function T(D){return R.has(D)||R.set(D,{pos:[],rgb:[],attr:[]}),R.get(D)}function E(D,Z,K,N,A){for(const I of[Z,K,N])D.pos.push(I[0],I[1],I[2]),D.attr.push(I[3]||0,I[4]||0,I[5]||0,I[6]||0);for(let I=0;I<3;I++)D.rgb.push(A.r,A.g,A.b)}function G(D,Z,K,N,A,I){E(D,Z,K,N,I),E(D,N,A,Z,I)}let F=lu,W=0,q=0,te=0,ie=0,ue=0;const Me=e.extra?[...e.buildings,...e.extra]:e.buildings,ve=Hf(Me,D=>{const Z=jt(D,d);if(!Z)return!1;const{rings:K}=Z;return!Sn(K[0],n,i,K.slice(1))||!D.size&&Us(K,n,i)}),oe=bs(e),ke=(e.land||[]).filter(D=>D.kind==="field"&&D.points?.length&&["전","답","과"].includes(D.jimok)),le=tr(Me,e.shops),X=Kf(Me,ke,e.industrialZones,le),ae=Zf(e.roads||[],d),O=[],ne=c?.connected?e.distantBuildings:null;let H=0;function Se(D,Z){for(let K=0;K<D.length+(Z?.length||0);K++){const N=K>=D.length,A=N?Z[K-D.length]:D[K];if(!N&&ve.has(A))continue;const I=jt(A,d);if(!I)continue;const{rings:Y,faces:$}=I;if(Sn(Y[0],n,i,Y.slice(1))){if(A.roofEvidence)continue;if(N||A.size||!Us(Y,n,i)){!N&&!A.size&&te++;continue}}const Q=Y[0].reduce(([Fe,Le],[Xe,$e])=>[Fe+Xe,Le+$e],[0,0]),ee=le.get(A),re=ee?.length&&!A.residential&&!A.industrial,he=A.estimated&&!A.explicitHeight&&!A.registryHeight&&A.floors&&A.height===A.floors*3,de=!A.building&&A.landmark?.category==="school"&&!A.residential&&A.industrial!==!0&&(!A.useGroup||["school","unknown"].includes(A.useGroup)),ge=A.building==="house"?2.8:A.building==="greenhouse"?3.1:A.building==="barn"?3.8:A.building==="religious"?4.2:de||A.building==="school"?3.6:re||A.building==="retail"?3.5:3;let se=A.industrial&&A.floors===1&&A.estimated&&!A.registryHeight&&!A.explicitHeight?Math.max(6,A.height):he?ge*A.floors:Math.min(N?650:400,Math.max(2,Number(A.height)||7));const me=T(A.roofEvidence?"aerial-halls":N?"skyline":Math.round(Math.atan2(Q[0],Q[1])*12/Math.PI));let pe=c?c(Q[0]/Y[0].length,Q[1]/Y[0].length):0;const Ee=Y[0],We=Ee.reduce((Fe,Le,Xe)=>{const $e=Ee[(Xe+1)%Ee.length];return Math.max(Fe,Math.hypot(Le[0]-$e[0],Le[1]-$e[1]))},0),Ze=Math.abs(xt(Y[0]))/2,He=!!(e?.industrialZones?.length&&A.points?.length&&e.industrialZones.some(Fe=>Te(Fe,A.points[0],!0)===0)),qe=!N&&c?.connected&&Lf(A,Ze,We,He||oe==="industrial",re);qe&&(se=qe);const ce={mesh:{visible:!0},start:me.pos.length/3,rings:Y,H:se+pe,base:pe};(me.parts??=[]).push(ce),!N&&!A.roofEvidence&&L.set(A,ce);const{kind:Ge,seed:ot,pitch:J,levels:fe,ux:xe,uy:Oe,shell:Pe,roof:Ne,accent:Ve,design:st,hall:ft}=dc(A.points,se,A);ce.use=re?Ce.shop:il(A,se,{kind:Ge,levels:fe,hall:ft,district:oe,area:Ze,span:We,inIndustrialZone:He,crops:N?null:ke}),de&&(ce.use===Ce.factory||ce.use===Ce.warehouse)&&(ce.use=Ce.school);const Dt=ce.use===Ce.barn&&X.has(A);Dt&&(ce.use=Ce.greenhouse);const tn=!!st||!!A.levels||!!A.sign&&A.residential===!0&&se>=18,{shell:di,roof:pi}=uc(ce.use,ot,Pe,Ne,tn);if(ce.use===Ce.other&&A.official&&A.useGroup==="office"&&!tn&&(ce.wallPaint=12),c?.connected&&!N&&!A.size&&!A.roofEvidence&&(ce.use===Ce.factory||ce.use===Ce.warehouse||de&&ce.use===Ce.school)){!de&&(He||oe==="industrial")&&(se=Nf(A,se,Ze));const Fe=A.estimated&&!A.explicitHeight&&!A.registryHeight&&(A.floors===1||A.floors===2)&&se>=4&&!A.holes?.length;pe=_f(c,Y,pe,se,Fe),ce.hallPlinth=!0,ce.base=pe,ce.H=pe+se}const Bo=N?null:$f(Y[0],ae);ee&&Bo&&!A.industrial&&!A.residential&&O.push({...Bo,project:d,base:pe,height:se-.23,levels:fe,shops:ee,owner:ce});const Pt=new De(di),Et=new De(pi),Pn=Pt.clone().multiplyScalar(.68),nn=Y.flat(),Ms=Ge===4||ce.use===Ce.factory||ce.use===Ce.warehouse||ce.use===Ce.barn,on=-xe*u+Oe*h,sn=-xe*h-Oe*u,Un=Fe=>{const[Le,Xe]=nn[Fe],$e=Le-nn[0][0],ut=Xe-nn[0][1];return[Le,se,Xe,($e*on+ut*sn)/(Ms?.72:3.6),(-$e*sn+ut*on)/5,Ms?-2:-1,ot]},mi=A.estimated!==!1,gi=[Ce.house,Ce.factory,Ce.warehouse,Ce.religious,Ce.greenhouse,Ce.barn].includes(ce.use),Yt=(Dt||A.roof!=="flat")&&(Dt||A.industrial||A.building||c?.connected&&(ft>0||gi))&&!N&&!A.size&&!A.registryHeight&&!A.explicitHeight&&mi&&Y.length===1&&(fe<=2||ce.use===Ce.religious&&fe<=3)&&ci(nn,ce.use,se,Dt),ks=Yt&&ce.use===Ce.greenhouse&&fe===1&&(Dt||!A.roof);if(ks){if(c){const Le=(Xe,$e)=>-c(Xe,$e);Le.connected=c.connected;for(let Xe=0;Xe<nn.length;Xe++)pe=Math.max(pe,-wo(Le,...nn.at(Xe-1),...nn[Xe]));ce.base=pe,ce.H=pe+se}const Fe=[0,1,2,3].map(Le=>Un((Le+Yt.i)%4));Yf(Fe,Yt.rise,(...Le)=>G(me,...Le,Et),Le=>{ce.H+=Yt.rise,ce.roof={block:A,end:me.pos.length/3,original:Et};for(const Xe of Le)E(me,...Xe.map($e=>$e.slice(0,3)),Pt)})}else if(Yt){const[Fe,Le,Xe,$e]=[0,1,2,3].map(tt=>Un((tt+Yt.i)%4)),ut=(tt,Kt)=>tt.map((pn,yt)=>yt===1?se+Yt.rise:(pn+Kt[yt])/2),at=ut(Fe,Le),it=ut(Xe,$e);G(me,Fe,at,it,$e,Et),G(me,at,Le,Xe,it,Et),ce.H+=Yt.rise,ce.roof={block:A,end:me.pos.length/3,original:Et};const _e=tt=>tt.slice(0,3);E(me,_e(Fe),_e(Le),_e(at),Pt),E(me,_e(Xe),_e($e),_e(it),Pt)}else{!N&&!A.size&&!A.roofEvidence&&(ce.use===Ce.factory||ce.use===Ce.warehouse)&&c?.limitRoof?.(Y,pe+se);for(const[Fe,Le,Xe]of $)E(me,Un(Fe),Un(Xe),Un(Le),Et);!N&&!A.size&&(ce.roof={block:A,end:me.pos.length/3,original:Et})}const qn=!N&&A.residential&&se>=18&&Y.length===1&&F>0&&uu({ring:Y[0],H:se,U:on,V:sn,shell:Pt,roof:Et,quad:(...Fe)=>G(me,...Fe),budget:F});if(qn&&(F-=qn.quads),!N)for(const Fe of Y)p.push({pts:Fe,H:se,owner:ce});const vi=!N&&A.sign?$l(Y[0],on,sn):null;for(const Fe of Y)for(let Le=0,Xe=Fe.length-1;Le<Fe.length;Xe=Le++){const[$e,ut]=Fe[Xe],[at,it]=[Fe[Le][0]-$e,Fe[Le][1]-ut],_e=Math.hypot(at,it);if(_e<1e-6)continue;const tt=Fe===Y[0]&&Le===Bo?.i,Kt=ce.use===Ce.factory||ce.use===Ce.warehouse||ce.use===Ce.barn,pn=ae.length||!ft?tt:Fe===Y[0]&&at*on+it*sn<-.8*ft,yt=(A.industrial===!0||["factory","warehouse","barn"].includes(A.building)||(He||oe==="industrial")&&!A.residential&&_e>=9)&&!A.holes?.length,Lt=(se-.23)/Math.max(1,fe),wt=Kt&&pn&&!N&&_e>=6&&se>=3&&(fe===1&&ft>0||yt&&fe<=2&&Lt>=2.7),Ut=Kt?4.6:ce.use===Ce.greenhouse?3.2:ce.use===Ce.shop?3.3:ce.use===Ce.religious?3.8:3.55,an=N?Math.max(1,Math.round(_e/J)):wt?Math.max(_e>=6?3:1,2*Math.floor(_e/Ut/2)+1):ce.use===Ce.house?tt?Math.min(4,Math.max(1,Math.round(_e/4.2))):Math.max(1,Math.min(2,Math.floor(_e/6.5))):Math.max(1,Math.round(_e/(tt?Ut:Ut*1.4))),rn=wt?6+Math.min(.86,4.2/Lt):Ge+.1+.8*((ot+(Le+1)*.61803398875)%1),ln=(ht,Mt,mn)=>[$e+ht*at,Mt,ut+ht*it,ht*an-(wt||tt&&ce.use===Ce.shop?Math.floor(an/2):0),Mt*fe/(N?se:se-.23),mn,ot],_t=(ht,Mt,mn,Bn)=>G(me,ln(0,ht,Bn),ln(1,ht,Bn),ln(1,Mt,Bn),ln(0,Mt,Bn),mn);if(!N&&(A.levels||A.sign&&se>=18)&&Fe===Y[0]){const ht=new De(Ve??7049602),Mt=new De(10197902),mn=yo(_e);if(mn<16&&(!A.housingFloors||Math.abs(at*on+it*sn)<_e*.4)){if(_t(0,3,Mt,0),_t(3,se-.23,Pt,0),vi?.has(Le)){const lt=o.children.length;g.add(o,ce,A.sign,$e,ut,at,it,se,st),o.children.length>lt&&x.push(o.children[lt])}const Bt=(lt,St)=>[$e+lt*at-it*.04/_e,St,ut+lt*it+at*.04/_e],rt=st?.stripe??.24,kt=se*(st?.rise??1)-.23,Nt=(lt,St,In,It,gn)=>G(me,Bt(lt,In),Bt(St,In),Bt(St,It),Bt(lt,It),gn);Nt(.025,rt,3,kt,ht),st&&(Nt(rt+.01,rt+.027,3,se-.23,Pn),Nt(.86,.98,3,Math.min(.39*se,15),ht),.13*se>3&&Nt(rt+.027,.86,3,Math.min(.13*se,5.5),Mt))}else if(mn<6)_t(0,se-.23,Pt,_e>=2.1?rn:0);else{const Bt=Math.max(1,Math.round((_e+1e-9)/12)),rt=(kt,Nt,lt,St)=>[$e+kt*at-lt*it/_e,Nt,ut+kt*it+lt*at/_e,kt*Bt*3,Nt*fe/(se-.23),St,ot];for(let kt=0;kt<Bt;kt++){const Nt=kt/Bt,lt=(kt+1/3)/Bt,St=(kt+1)/Bt,In=(It,gn,Ss,zs,xi,Xn)=>G(me,rt(It,Ss,gn,Xn),rt(zs,Ss,gn,Xn),rt(zs,se-.23,gn,Xn),rt(It,se-.23,gn,Xn),xi);In(Nt,0,0,lt,ht,rn),In(lt,.57,0,St,Pt,rn);for(const It of[lt,St])G(me,rt(It,0,0,0),rt(It,0,.57,0),rt(It,se-.23,.57,0),rt(It,se-.23,0,0),Pn);G(me,rt(lt,se-.23,0,0),rt(St,se-.23,0,0),rt(St,se-.23,.57,0),rt(lt,se-.23,.57,0),Et)}}}else{const ht=A.residential&&se>=18&&yo(_e)<=16&&Math.abs(at*on+it*sn)<.2*_e,Mt=!N&&!ht&&_e>2&&se>=2.6&&se<3.5&&ce.use!==Ce.other&&(!ft||ce.use===Ce.house||ce.use===Ce.shop||ce.use===Ce.greenhouse||ce.use===Ce.barn);Mt&&(ce.low??=[]).push(me.pos.length/3),(tt||wt)&&(ce.front??=[]).push(me.pos.length/3),_t(0,N?se:se-.23,Pt,!ht&&_e>2&&(se>=3.5||(ft>0||Mt)&&!N)?rn:0)}N||(qn?_t(se-.23,se+qn.rise,Pt,0):_t(se-.23,se,Pn,0))}if(c){for(let Fe=ce.start*3+1;Fe<me.pos.length;Fe+=3)me.pos[Fe]+=pe;for(const Fe of Y)for(let Le=0;Le<Fe.length;Le++){const[Xe,$e]=Fe.at(Le-1),[ut,at]=Fe[Le],it=Math.ceil(Math.hypot(ut-Xe,at-$e)/(N?16:6));let _e=Xe,tt=$e;for(let Kt=1;Kt<=it;Kt++){const pn=Kt/it,yt=Xe+(ut-Xe)*pn,Lt=$e+(at-$e)*pn,wt=wo(c,_e,tt,yt,Lt)-.2;if(wt<pe-.2){const Ut=ks||ce.hallPlinth?Math.max(wt,pe-.32):wt;if(G(me,[_e,Ut,tt],[yt,Ut,Lt],[yt,pe,Lt],[_e,pe,tt],Pn),Ut>wt){const an=(rn,ln,_t)=>[rn,ln,_t,Math.hypot(rn-Xe,_t-$e),Ut-ln,0,-1];G(me,an(_e,wt,tt),an(yt,wt,Lt),an(yt,Ut,Lt),an(_e,Ut,tt),Pn)}}_e=yt,tt=Lt}}}ce.end=me.pos.length/3,!A.roofEvidence&&(N?H++:A.size?q++:W++)}}Se(Me,ne);const be=T("roads");for(const D of e.roads){const Z=uo(D);let K;for(const N of D.points){const A=d(N);if(K&&So(K,A,n/2+Z,i/2+Z)){D.bridge===!0?ue++:ie++;break}K=A}}for(const D of z.roads){const{paving:Z,curb:K,margin:N}=m.startRoad(D,be.pos.length/3),A=D.points.map(d),I=uo(D);if(D.bridge===!0){Cu(A,I,S.get(D),(...Q)=>G(be,...Q),p,Z);continue}const Y=Ka(A,I+N);let $=0;for(let Q=1;Q<A.length;Q++){const[ee,re]=A[Q-1],[he,de]=A[Q],ge=he-ee,we=de-re,se=Math.hypot(ge,we);if(se<.01)continue;const me=(Ee,We,Ze,He=0,qe=0)=>{const ce=Y[Q-1],Ge=Y[Q],ot=we/se,J=-ge/se;return[ee+ge*Ee+We*((ce?.[0]??ot)*(1-Ee)+(Ge?.[0]??ot)*Ee),Ze,re+we*Ee+We*((ce?.[1]??J)*(1-Ee)+(Ge?.[1]??J)*Ee),We,$+se*Ee,He,qe]},pe=D.roadClass==="path"?.106:.12;for(const[Ee,We,Ze]of[[I+N,.087,K],[I,pe,Z]]){const He=Ee===I?I:0;for(const[qe,ce,Ge]of He?Ya(S.get(D),$,se):[[0,1,0]])G(be,me(qe,Ee,We,He,Ge),me(qe,-Ee,We,He,Ge),me(ce,-Ee,We,He,Ge),me(ce,Ee,We,He,Ge),Ze);for(const qe of Q===1?[0,1]:[1]){if(Y[Q-1+qe])continue;const ce=Ge=>[ee+ge*qe+Ee*Math.cos(Ge*Math.PI/6),We-.009,re+we*qe+Ee*Math.sin(Ge*Math.PI/6)];for(let Ge=0;Ge<12;Ge++)E(be,me(qe,0,We-.009),ce(Ge),ce(Ge+1),Ze)}}$+=se}}for(const{line:D,tris:Z}of jl(z.roads,d)){const{paving:K}=m.startRoad({...D,lanes:1,width:3},be.pos.length/3);for(const[N,A,I]of Z)E(be,N,A,I,K)}if(k.length){m.startRoad({surface:"asphalt"},be.pos.length/3);const D=new De(15329503);for(const[Z,K,N,A]of k)G(be,Z,K,N,A,D)}function Ae(){for(const[D,Z]of R){if(!Z.pos.length)continue;const K=new bt;if(K.setAttribute("position",new et(Z.pos,3)),K.setAttribute("color",new et(Z.rgb,3)),K.computeVertexNormals(),K.setAttribute("street",new et(Z.attr,4)),D!=="roads"){const A=new Uint8Array(Z.pos.length/3);for(const I of Z.parts){A.fill(I.wallPaint??I.use,I.start,I.end);for(const Y of I.low||[])A.fill(I.use+20,Y,Y+6);for(const Y of I.front||[])A.fill(A[Y]+40,Y,Y+6)}K.setAttribute("facadeUse",new ka(A,1))}D==="roads"&&(m.bindRoads(K),c&&Mo(K,c));const N=new pt(K,D==="roads"?m.road:m.wall);N.userData.siteBackdrop=!0,N.userData.__noGtao=!0,N.receiveShadow=!0,o.add(N),Z.mesh=N,D==="skyline"&&(N.name="원경 건물"),D!=="roads"&&B.push({mesh:N,parts:Z.parts,far:D==="skyline",outside:!1})}R.clear()}Ae();const ye=B.length,Ue=p.length,Ie=xa(P,d,c);Ie&&o.add(Ie);const Re=xa(C,d,c);Re&&(Re.visible=!1,Re.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Re));const Be=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],Qe=At-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Ke;const je=ei(p,U.userData.treeShadows,c);if(je&&c){const D=je.mesh.geometry;je.mesh.geometry=ws(D,c,!0),D.dispose()}je&&o.add(je.mesh);const V=au(o,O);return{group:o,shore:y,count:W,distantCount:H,illustrated:q,omitted:te,cutRoads:ie,cutBridges:ue,walls:p,level:c,setAerial(D,Z){const K=B.splice(ye);for(const{mesh:N}of K)N.removeFromParent(),N.geometry.dispose();if(p.length=Ue,D&&oe==="industrial"&&Z?.near){const N=Of(Z.near,e,r);N.length&&(Se(N,null),Ae())}o.userData.inferredHalls=B[ye]?.parts.length||0,(K.length||o.userData.inferredHalls)&&(Ke=null,je?.refresh()),Xf(B,D?Z:null),m.setAerial(D),b=D===!0,w()},baseAt:(D,Z,K)=>L.get(D)?.base??c?.(Z,K)??0,displayed:D=>!!L.get(D)?.mesh?.visible,lighting(D){U.userData.applyWater?.(D),U.userData.applySeason?.(D),j?.material.userData.apply?.(D),Ie?.material.userData.weather(D.weather),Re?.material.userData.weather(D.weather),m.apply(D),v=D.night;const Z=D.sun;je?.paint(D.weather,D.night,Z?.dir?{dir:[-Z.dir[0],Z.dir[1],Z.dir[2]]}:Z,D.season)},update(D,Z=!1){Re&&(Re.visible=Z);const K=n/2-D.position.x,N=D.position.z-i/2,A=D.position.y;if(!Ke||Ke.x!==K||Ke.z!==N||Ke.h!==A||Ke.walking!==Z){Ke={x:K,h:A,z:N,walking:Z};let I=!1;for(const Y of B)if(Y.far){const $=Math.max(Math.hypot(K,N),Math.hypot(n,i)/2)>=Qe;($||Y.outside)&&da(Y,Be,K,A,N,Z),Y.outside=$}else da(Y,Be,K,A,N,Z)&&(I=!0);I&&(V.sync?.(),je?.refresh())}w()},dispose(){o.removeFromParent(),je?.dispose(),U.removeFromParent();for(const D of U.children)D.geometry.dispose(),D.material.dispose();V();for(const D of o.children)D.geometry.dispose();j?.material.dispose(),Ie?.material.dispose(),Re?.material.dispose(),g.dispose(),m.dispose(),y?.dispose()}}}function Hu(e,t){if(!e?.sun||!t?.sun)return!1;const r=e.sun,n=t.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((s,a)=>s!==n.dir[a]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(s=>s==="sun"||Object.hasOwn(t,s)&&Object.is(e[s],t[s]))}function nh(e,t,r,n){const{scene:i,camera:s,w:a,d:f}=e;let c,o,l,u,h,d;const m=i.children.find(j=>j.userData.reviewGround),p=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,g=i.children.filter(j=>j.userData.yardStripe),v=new Set,b={value:null},x=[-.55,.64,.53],w=p?Cf(e,m,n):null;let y=null,z=null;function S(){if(!(!o?.group.visible||!d))return m?.geometry?.orbitSurface?.(a/2-s.position.x,s.position.z-f/2)}function M(){y&&s.near===y.near&&(s.near=y.base,s.updateProjectionMatrix()),y=null}function k(){if(M(),!!l){w?.pause(),t.walkSurface=null,t.siteSolids=null,d?.(),d=null,h?.apply(null),c?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const j of v)j.visible=!0;v.clear()}}function C(){if(l){if(o){o.group.visible=!0;for(const R of g)R.visible&&(v.add(R),R.visible=!1);o.update(s,!!(t.fp?.on||t.fp?.trans)),o.lighting(l);const j=new Map;for(const{pts:R,owner:B}of o.walls||[])j.has(B)||j.set(B,[]),j.get(B).push(R.map(([L,T])=>[a/2-L,f/2+T]));t.siteSolids=[...j.values()]}if(u&&(u.visible=!0),c.apply({...l,mapped:!!o}),b.value=l.sun?.dir||x,o?.level&&!d&&(d=_c(i,o.level,{...l,w:a,d:f,groundSun:b,grain:c.grain,shore:o.shore})),d){const j=o.level,R=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:a/2,cz:f/2,radius:R,height(B,L){const T=a/2-B,E=L-f/2,G=R/Math.max(R,Math.hypot(T,E));return j(T*G,E*G)}}}h.apply(l),d?w?.show(l,o,j=>{const R={...l,sun:j};t.siteSun=j?.alt>0?j:null,r(t.siteSun?"현장":"기본"),o.lighting(R),c.relight(),b.value=j?.dir||x}):(w?.dispose(),w?.showVector(l,o)),n()}}function P(j,R=!1){if(R&&Hu(l,j)||!j&&!l)return;if(k(),(!j?.data||l?.data!==j.data||l?.terrain!==j.terrain||l?.bearing!==j.bearing||l?.offset!==j.offset)&&(o?.dispose(),o=null),(!u||!j||l?.terrain!==j.terrain||l?.offset!==j.offset||l?.bearing!==j.bearing||l?.data!==j.data||l?.season!==j.season||l?.weather!==j.weather||l?.night!==j.night)&&(u?.dispose(),u=null),l=t.siteContext=j,!l){w?.dispose(),r("기본");return}try{c??=Ef(e),h??=Ni(e),j.data&&!o&&(o=Ou({...j,w:a,d:f,connected:p,wake:n}),i.add(o.group)),j.terrain&&!u&&(u=cr({...j,w:a,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&i.add(u)),t.siteSun=j.sun?.alt>0?j.sun:null,r(t.siteSun?"현장":"기본"),C()}catch(L){throw k(),w?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,l=t.siteContext=null,r("기본"),L}}function U(){k(),w?.dispose(),u?.dispose(),u=null,c?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,c=null,l=null}return t.siteContext&&P(t.siteContext),{beforeFrame(j){return z=j,n(),()=>{z===j&&(z=null)}},apply:P,suspend:k,resume:C,dispose:U,active:()=>!!l,clearOrbit(){const j=S();j&&Number.isFinite(j.minimum)&&(s.position.y=Math.max(s.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,R)=>!!o?.group.visible&&Cr(e,t,j,R,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!l||document.hidden)return!1;const j=z;if(j&&(z=null,j(),!l))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&s.position.y>40){const R=y&&s.near===y.near?y.base:s.near,B=s.position.y-(S()?.ground??0),L=Math.max(R,Math.min(12,B/32));L!==s.near&&(s.near=L,s.updateProjectionMatrix(),y={base:R,near:L})}else M();return o?.update(s,!!(t.fp?.on||t.fp?.trans)),o&&hr(e.renderer.domElement,s,l.bearing),zr(e,l,o,t.fp?.on||t.fp?.trans),!!c.update()||!!j}}}const ro=(e,t,r)=>Math.max(t,Math.min(r,e));function Gu({data:e,bearing:t=180,offset:r=[0,0]},n,i,s){const a=S=>qt(S,t,r),f=[];for(const S of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=Vi(S,a);if(!M||Sn(M[0],n,i,M.slice(1)))continue;const k=Math.sqrt(Te(S,r,!0)),C=ro(S.height||5,2,400);let P=0,U=0;for(const j of M[0])P+=j[0],U+=j[1];f.push({distance:k,height:C,angle:Math.atan2(P,U)})}f.sort((S,M)=>S.distance-M.distance);const c=e.roads.map(S=>Math.sqrt(Te(S,r,!1))).sort((S,M)=>S-M),o=Math.max(n,i),l=f.slice(0,4),u=Math.max(0,...l.map(S=>S.height)),h=l[0]?.distance||0,d=c.length?Math.min(c[0]+9,l.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(d,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(l.at(-1)?.distance||0)+12))));let p=Math.PI-.58,g=-1/0;for(let S=0;S<12;S++){const M=Math.PI-.58+S*Math.PI/6;let k=0;for(const C of l){const P=Math.cos(M-C.angle);k+=(P>.65?-3:-P)/(1+C.distance/50)}k>g&&(g=k,p=M)}const v=Ao({data:e,bearing:t,offset:r},n,i).filter(S=>S.kind!=="road"&&S.distance<100),b=v.filter((S,M)=>v.findIndex(k=>k.name===S.name)===M).slice(0,3);let x=m;if(b.length){let S=0,M=0;for(const k of b){const C=k.height>20?1.85:1;S+=C*k.x/k.distance,M+=C*k.z/k.distance,x=Math.max(x,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(S,M)>.45&&(p=Math.atan2(-S,-M))}const w=b.length&&e.extra?.length?1.06:ro(.84+u*.002,.84,1.04),y=s>=1.8,z=Math.max(x*2/ro(s,.42,1.22),Math.hypot(n,i)*(y?1.85:1.55)/ro(s,.42,1));return{rx:w,ry:p,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function oh(e,t,r,n,i){if(!e?.data)return!1;const{rx:s,ry:a,span:f,vx9:c,vy9:o}=Gu(e,t,r,n.aspect),l={rx:s,ry:-a,zoom:.88,dk9:1,vx9:c,vy9:o};if(!i(l))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-r/2)/Math.cos(s))*Math.tan(n.fov*Math.PI/360);return i({...l,dk9:Math.max(1.5,f/h)})}export{th as Controls,oh as moveOverview,nh as siteView};
