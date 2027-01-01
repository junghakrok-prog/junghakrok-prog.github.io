import{d as tt,c1 as xo,j as oe,cZ as Ba,d1 as _l,e as Vl,r as Zl}from"./index-BNbtCiKz.js";import{bW as fa,bX as Wl,bY as ss,bZ as Gl,b_ as Ol,b$ as zi,c0 as Pi,c1 as gr,c2 as Ql,c3 as Xl,c4 as Yl,c5 as ql,c6 as Kl,c7 as Fi,c8 as vr,c9 as $l,ca as xr,cb as Jl,cc as ec,cd as tc,ce as po,cf as nc,cg as oc,ch as tr,ci as nt,cj as na,ck as an,cl as rs,cm as ac,cn as In,co as oa,cp as sc,cq as is,cr as rc,cs as ra,ct as Io,cu as br,cv as ic,cw as lc}from"./usePreviewWarm-BImVWbas.js";import{V as _t,D as io,k as Ri,l as nr,L as fn,w as aa,ay as ao,an as cc,I as Rs,y as lo,B as $t,F as yt,aD as qn,x as jn,M as Qt,f as mt,aE as Bs,T as or,R as Lo,X as ja,n as Tn,m as ia,t as ar,r as To,s as bo,J as wo,aB as Bi,u as fc,aF as Hs,_ as Ns,ar as so,as as $a,aG as sr,aj as ko,b as vn,O as uc,o as hc,aH as ls,aI as cs,aJ as dc,W as Hi,aw as pc,aK as yr,C as mc,aL as gc,S as Ja,ab as vc,a7 as Ni,aM as xc,a4 as bc,aN as yc,aO as Mr,aP as Mc,aA as wc}from"./vendor-three-pynhk3-h.js";import{n as es,f as Sc,s as Zo,l as wr,a as Di,t as cn,b as Lc,c as Pn,d as kc,e as Et,g as Ds,h as Cc,i as la,j as Ac,w as Us,k as zc,m as Pc}from"./siteSources-retry-9b4ruHZj.js";import{l as ua,a as Fc,b as Rc,h as Ui,s as Bc,c as Hc,d as ji,e as Nc,f as Dc,m as Uc,u as jc,t as Ic}from"./siteEnvironment-retry-nKECNeWt.js";import{b as Sr}from"./siteLocator-retry-Cta77oW-.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DP-qkKw_.js";function Tc(e,t,o){const n=e*Math.PI/180,a=Math.sin(n),s=Math.cos(n);return Math.atan2(-a*t-s*o,s*t-a*o)*180/Math.PI}const Ia=new WeakMap;function Ii(e,t){e.style.setProperty("--north",t+"deg")}function Ec(e,t){const o=Ia.get(e)||{};return o.node=t,Ia.set(e,o),o.angle!=null&&Ii(t,o.angle),()=>{o.node===t&&(o.node=null)}}function _c(e,t,o){if(!e||!Number.isFinite(o))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,a=Math.round(Tc(o,n[0],n[2])*10)/10;let s=Ia.get(e);s||Ia.set(e,s={}),a!==s.angle&&(s.angle=a,s.node&&Ii(s.node,a))}const jo=new WeakMap,dn=new _t,Vc=135;function Zc(e,t=!1,o=!1){return o?1.04:!Number.isFinite(e)||e<=0?1:t?e<=35?1:Math.max(.82,Math.round((1-(e-35)*.18/100)*1e3)/1e3):e<=90?1:Math.max(.78,Math.round((1-(e-90)*.22/470)*1e3)/1e3)}function Wc(e,t,o=!1){return o?8:e>0&&t>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(e*t)/46))):16}function Gc(e){const t=jo.get(e);t&&(t.signature="",t.nodeSizes.clear())}function Lr(e){const t=jo.get(e);t?.expanded&&(t.expanded=null,t.signature="",t.nodeSizes.clear())}function Oc(e,t,o={}){const n={host:t,expanded:null,onExpand:o.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};jo.set(e,n);let a=null;const s=f=>{n.expanded!==f&&(n.expanded=f,n.signature="",n.nodeSizes.clear(),n.onExpand?.(f))},r=(f,h)=>{for(let p=n.visibleRects.length-1;p>=0;p--){const m=n.visibleRects[p];if(m.kind!=="road"&&f>=m.left-6&&f<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},c=f=>{!f.isPrimary||f.button!==0||(a={id:f.pointerId,x:f.clientX,y:f.clientY,t:f.timeStamp})},l=f=>{a&&(a.id!==f.pointerId||Math.hypot(f.clientX-a.x,f.clientY-a.y)>6)&&(a=null)},i=f=>{const h=a;if(a=null,!h||h.id!==f.pointerId||f.timeStamp-h.t>500||n.host?.hidden)return;const p=r(f.clientX,f.clientY);p?(s(n.expanded===p?null:p),f.stopImmediatePropagation?.(),f.stopPropagation?.()):n.expanded&&s(null)},u=()=>{a=null};return typeof e?.addEventListener=="function"&&(e.addEventListener("pointerdown",c,{capture:!0,passive:!0}),e.addEventListener("pointermove",l,{capture:!0,passive:!0}),e.addEventListener("pointerup",i,{capture:!0}),e.addEventListener("pointercancel",u,{capture:!0,passive:!0})),()=>{typeof e?.removeEventListener=="function"&&(e.removeEventListener("pointerdown",c,!0),e.removeEventListener("pointermove",l,!0),e.removeEventListener("pointerup",i,!0),e.removeEventListener("pointercancel",u,!0)),jo.get(e)===n&&jo.delete(e)}}function kr(e,t,o,n,a=16){const s=new Set,r=[];for(const c of e){const{name:l,half:i}=c;let{x:u,y:f}=c;const h=c.boxH??30,p=c.gapY??(c.boxH!=null?Math.max(22,h+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!s.has(m)){if(c.expanded){if(u<-24||u>t+24||f<4||f>o+24)continue;const v=Math.min(i+6,t/2),d=Math.max(t-i-6,t/2),g=Math.min(Math.max(28,h+2),o-6);u=Math.max(v,Math.min(d,u)),f=Math.max(g,Math.min(o-6,f))}else if(u<i+5||u>t-i-5||f<Math.max(28,h+2)||f>o-6||n.some(([v,d,g,b])=>u+i>v&&u-i<g&&f>d&&f-h<b))continue;if(!r.some(v=>Math.abs(u-v.x)<i+v.half+6&&Math.abs(f-v.y)<Math.max(p,v.gapY??34))&&(r.push(u===c.x&&f===c.y?c:{...c,x:u,y:f}),s.add(m),r.length>=a))break}}return r}function Qc([e,t,o],[n,a,s],r){const c=n-e,l=s-o;if(a<.75*Math.hypot(c,l))return!0;for(const{pts:i,H:u,owner:f}of r){const h=f?.H??u;if(h<=Math.min(t,a)||!f?.mesh?.visible)continue;let[p,m]=i.at(-1);for(const[v,d]of i){const g=v-p,b=d-m,x=c*b-l*g;if(Math.abs(x)>1e-8){const y=((p-e)*b-(m-o)*g)/x;if(y>0&&y<1&&t+y*(a-t)<h){const M=((p-e)*l-(m-o)*c)/x;if(M>=0&&M<=1)return!0}}p=v,m=d}}return!1}function Xc(e,t,o){const[n,a,s,r]=o?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,a-4,s+4,r+4]}function Yc(e,t,o){let n=!1;for(let a=0,s=e.length-1;a<e.length;s=a++){const[r,c]=e[a],[l,i]=e[s];c>o!=i>o&&t<(l-r)*(o-c)/(i-c)+r&&(n=!n)}return n}const Cr=new WeakMap;function qc(e){let t=Cr.get(e);if(!t){t=[1/0,1/0,-1/0,-1/0];for(const[o,n]of e.pts)t[0]=Math.min(t[0],o),t[1]=Math.min(t[1],n),t[2]=Math.max(t[2],o),t[3]=Math.max(t[3],n);Cr.set(e,t)}return t}function Kc([e,t,o],[n,a,s],r,c=2.5){const l=n-e,i=s-o,u=Math.hypot(l,i);if(u<4)return!1;const f=Math.min(e,n),h=Math.max(e,n),p=Math.min(o,s),m=Math.max(o,s);for(const v of r||[]){const{pts:d,H:g,owner:b}=v,[x,y,M,L]=qc(v);if(M<f||x>h||L<p||y>m)continue;const w=b?.H??g;if(w<=Math.min(t,a)||b?.mesh?.visible===!1||Yc(d,e,o))continue;let[S,k]=d.at(-1);for(const[C,A]of d){const z=C-S,P=A-k,H=l*P-i*z;if(Math.abs(H)>1e-8){const B=((S-e)*P-(k-o)*z)/H;if(B*u>c&&B<.98&&t+B*(a-t)<w){const U=((S-e)*i-(k-o)*l)/H;if(U>=0&&U<=1)return!0}}S=C,k=A}}return!1}function $c([e,t,o],[n,a,s],r,c,l){let i=.01,u=.99;const f=[[e,n,0,r],[t,a,0,c],[o,s,0,l]];for(const[h,p,m,v]of f){const d=p-h;if(Math.abs(d)<1e-8){if(h<=m||h>=v)return!1;continue}let g=(m-h)/d,b=(v-h)/d;if(g>b&&([g,b]=[b,g]),i=Math.max(i,g),u=Math.min(u,b),i>=u)return!1}return!0}function Jc(e,t,o,n,a,s,r){let c=1/0,l=1/0,i=-1/0,u=-1/0,f=0;for(const y of[0,t])for(const M of[0,n])for(const L of[0,o]){if(dn.set(y,M,L).project(e),dn.z<-1||dn.z>1)continue;f++;const w=(dn.x+1)*a/2,S=(1-dn.y)*s/2;c=Math.min(c,w),i=Math.max(i,w),l=Math.min(l,S),u=Math.max(u,S)}dn.set(t/2,Math.min(2,n*.5),o/2).project(e);const h=(dn.x+1)*a/2,p=(1-dn.y)*s/2;if(f<4||!Number.isFinite(c))return[h-24/r,p-22/r,h+24/r,p+20/r];const m=a*.46,v=s*.44,d=Math.min(m,Math.max(44/r,i-c+14/r)),g=Math.min(v,Math.max(40/r,u-l+12/r)),b=(c+i)/2,x=(l+u)/2;return[b-d/2,x-g/2,b+d/2,x+g/2]}function ef({renderer:e,camera:t,w:o,d:n,h:a,scene:s},r,c,l){const i=e.domElement,u=jo.get(i);if(!u)return;const{host:f}=u,h=!!l;if(!c?.group.visible){f.hidden=!0,u.visibleRects=[];return}f.hidden=!1,t.updateMatrixWorld();const p=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(u.expanded||"");if(u.signature===p&&u.layout===c&&u.width===i.width&&u.height===i.height)return;u.layout!==c&&(u.places=es(r,o,n),u.nodeSizes.clear());const m=u.width!==i.width||u.height!==i.height;u.walking!==h&&(u.walking=h,f.setAttribute?.("data-walking",String(h)),u.nodeSizes.clear(),u.blockedCache=null),m&&(u.nodeSizes.clear(),u.blockedCache=null),Object.assign(u,{layout:c,signature:p,width:i.width,height:i.height});const v=f.clientWidth,d=f.clientHeight;if(!(v>0&&d>0))return;const g=f.getBoundingClientRect(),b=!!globalThis.__rot90,x=g[b?"height":"width"]/v||1,y=[...f.children],M=new Map;for(const j of y){const D=j.dataset?.place;D&&M.set(D,j)}const L=[],w=s?.userData?.__neoBounds?.topH||a||5;h||L.push(Jc(t,o,n,w,v,d,x));const S=f.parentElement?.querySelector?.(".ns-stamp");S&&S.offsetWidth>0&&L.push([S.offsetLeft-6,S.offsetTop-5,S.offsetLeft+S.offsetWidth+6,d]),L.push([0,0,v,Math.min(d*.12,46/x)],[0,d-42/x,v,d]);const k=typeof performance<"u"?performance.now():0;if(!u.blockedCache||k-u.blockedAt>220){const j=[],I=(f.closest?.(".quote-shell")||f.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],ne=(g.width||v)*.85,Le=(g.height||d)*.85,Ce=new Set,T=_=>{if(!_||Ce.has(_)||_===f||_===i||_===S||_.contains?.(f)||_.contains?.(i))return;Ce.add(_);const q=_.getBoundingClientRect?.();q&&q.width>0&&q.height>0&&(q.width<ne||q.height<Le)&&j.push(Xc(g,q,b))};for(const _ of I)T(_);for(const _ of[i?.parentElement,i?.parentElement?.parentElement])for(const q of _?.children||[]){const V=q.getBoundingClientRect?.();V&&V.width>0&&V.height>0&&V.width<(g.width||v)*.55&&V.height<(g.height||d)*.35&&T(q)}u.blockedCache=j,u.blockedAt=k}const C=[...L.map(j=>j.map(D=>D*x)),...u.blockedCache],A=[o/2-t.position.x,t.position.y,t.position.z-n/2],z=[t.position.x,t.position.y,t.position.z],P=u.expanded?[...u.places.filter(j=>j.name===u.expanded),...u.places.filter(j=>j.name!==u.expanded)]:u.places,H=[],B=[];for(const j of P){const D=h&&j.kind==="road",I=c.baseAt?.(j.block,j.x,j.z)??0;if(!h&&j.kind==="road"&&Qc([j.x,I+1,j.z],A,c.walls)||j.block&&!c.displayed(j.block))continue;const ne=M.get(j.name);if(!ne)continue;let Le=u.nodeSizes.get(ne);Le||(Le={w:ne.offsetWidth||64,h:ne.offsetHeight||26},u.nodeSizes.set(ne,Le));const Ce=u.expanded===j.name,T=D?[.06]:h?[Math.min(Math.max(j.height*.45,3.8),8.5),Math.max(3.6,j.height+1)]:j.height>14?[j.height+1.2,j.height*.55,j.height*.25]:[j.height>0?j.height+(j.kind==="park"?4:1.2):j.kind==="park"?4:j.kind==="road"?1:3.5];for(const[_,q]of D?j.walkPoints:[[j.x,j.z],...j.near?[j.near]:[]]){if(D){const Q=Math.hypot(_-A[0],q-A[2]);if(Q<3||Q>28)continue}const V=o/2-_,K=n/2+q;for(const Q of T){const ee=Q+(D?c.baseAt?.(null,_,q)??0:I),ue=Math.hypot(V-t.position.x,ee-t.position.y,K-t.position.z);if(h&&ue>Vc||(h||t.position.y<w+6)&&$c(z,[V,ee,K],o,w,n)||(dn.set(V,ee,K).project(t),dn.z>1||dn.z<-1))continue;const Me=(1+dn.x)*v/2,xe=(1-dn.y)*d/2;if(!Ce&&(Me<0||Me>v||xe<0||xe>d)||Kc([_,ee,q],A,c.walls,D?0:h?2.5:15))continue;const R=j.kind==="road"?1:Zc(ue,h,Ce),$=Le.w*x*R/2,de=Le.h*x*R,Se={...j,node:ne,x:Me*x,y:xe*x,half:$,boxH:de,scaleFactor:R,camDist:ue,expanded:Ce};D?(Se.y+=de/2,Se.score=Math.abs(Me/v-.5)+Math.abs(xe/d-.68)+Math.abs(ue-9)*.015,B.push(Se)):H.push(Se)}}}const U=Wc(v*x,d*x,h),N=kr(H,v*x,d*x,C,U);if(B.length&&N.length<U){B.sort((D,I)=>D.score-I.score);const j=C.concat(N.map(D=>[D.x-D.half-6,D.y-D.boxH-6,D.x+D.half+6,D.y+6]));N.push(...kr(B,v*x,d*x,j,1))}const F=new Map;for(const j of N)F.set(j.node,j);const E=[];for(const j of y){const D=F.get(j);if(!D){j.style.visibility="hidden";continue}j.style.visibility="visible";const I=Math.round(D.x/x*2)/2,ne=Math.round(D.y/x*2)/2,Le=D.scaleFactor??1;j.style.transform=Le===1?`translate(${I}px,${ne}px) translate(-50%, -100%)`:`translate(${I}px,${ne}px) translate(-50%, -100%) scale(${Le})`;const Ce=D.expanded||D.camDist<=140?1:Math.max(.86,Math.round((1-(D.camDist-140)*.14/450)*100)/100);if(j.style.opacity=Ce===1?"":String(Ce),!b&&Number.isFinite(g.left)&&Number.isFinite(g.top))E.push({name:D.name,kind:D.kind,left:g.left+D.x-D.half,right:g.left+D.x+D.half,top:g.top+D.y-D.boxH,bottom:g.top+D.y});else if(b&&typeof j.getBoundingClientRect=="function"){const T=j.getBoundingClientRect();E.push({name:D.name,kind:D.kind,left:T.left,right:T.right,top:T.top,bottom:T.bottom})}}u.visibleRects=E}function tf({camera:e,renderer:t,w:o,d:n,h:a,scene:s,canApproach:r},c,l,i,u){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:f,top:h,width:p,height:m}=t.domElement.getBoundingClientRect();if(!(p>0&&m>0))return!1;const v=s.userData.__neoBounds?.topH||a||4,d=new _t;let g=1/0,b=-1/0,x=1/0,y=-1/0;for(const w of[0,o])for(const S of[0,v])for(const k of[0,n]){if(d.set(w,S,k).project(e),!(d.z>=-1&&d.z<=1))return!1;const C=f+p*(1+(u?d.y:d.x))/2,A=h+m*(1+(u?d.x:-d.y))/2;g=Math.min(g,C),b=Math.max(b,C),x=Math.min(x,A),y=Math.max(y,A)}if(b-g>p*.46||y-x>m*.46)return!1;const M=(l-(g+b)/2)/Math.max(22,(b-g)*.55),L=(i-(x+y)/2)/Math.max(22,(y-x)*.55);return M*M+L*L<=1&&r?.(l,i)!==!1}function nf(e,t,o){let n;const a=()=>{n=null};function s(i){if(a(),!i.isPrimary||i.button!==0||i.altKey||i.ctrlKey||i.metaKey||i.shiftKey)return;const u=t();!u||i.target!==u.element||!u.site.onBuilding(i.clientX,i.clientY)||(n={ctrl:u,id:i.pointerId,x:i.clientX,y:i.clientY,time:i.timeStamp})}function r(i){n&&(n.id!==i.pointerId||Math.hypot(i.clientX-n.x,i.clientY-n.y)>4)&&a()}function c(i){r(i);const u=n;if(a(),!u||!i.isPrimary||i.button!==0||i.timeStamp-u.time>420)return;const f=t();f===u.ctrl&&i.target===f.element&&f.site.onBuilding(i.clientX,i.clientY)&&o(f)&&f.site.finishBuildingTap()}const l={pointerdown:s,pointermove:r,pointerup:c,pointercancel:a,wheel:a,blur:i=>{i.target===e&&a()},resize:a};for(const[i,u]of Object.entries(l))e.addEventListener(i,u,{capture:!0,passive:!0});return()=>{a();for(const[i,u]of Object.entries(l))e.removeEventListener(i,u,!0)}}function of(e,t,o,n=globalThis){let a=!1,s,r,c;const l=()=>{a||(a=!0,s?.(),r!==void 0&&n.clearTimeout(r),t=o=s=r=c=null)},i=u=>{if(a)return;const f=o;l(),f(u)};return e.then(u=>{if(a)return;const f=t();if(!u.detail||!f?.beforeFrame||n.document?.hidden)return i(u);c=u,u.detail.then(h=>{a||i({...c,...h,detail:null})}),s=f.beforeFrame(()=>i(c)),r=n.setTimeout(()=>i(c),100)}),l}const af={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function sf(e,t,o,n,a){const s=e[t-1],r=e[t];let c=s[0]+o*(r[0]-s[0]),l=s[1]+o*(r[1]-s[1]),i=0;for(let u=a>0?t:t-1;u>=0&&u<e.length&&i<n;u+=a){const[f,h]=e[u],p=Math.hypot(f-c,h-l);if(!p)continue;const m=Math.min(n-i,p);c+=(f-c)*m/p,l+=(h-l)*m/p,i+=m}return{x:c,y:l,length:i}}function rf({road:e,index:t,along:o,len:n},a){if(typeof a?.elevation!="function"||e.bridge)return;const s=m=>sf(e.points,t,o/n,50,m),r=s(-1),c=s(1),l=r.length+c.length,i=c.x-r.x,u=c.y-r.y;if(l+1e-9<Math.max(50,(a.resolution||30)*1.6)||Math.hypot(i,u)<.9*l)return;const f=a.elevation(c.x,c.y)-a.elevation(r.x,r.y);if(!Number.isFinite(f)||Math.abs(f)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(i*Math.sign(f),u*Math.sign(f))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function lf(e,t,o){const n=Sc(e,t);if(!n)return"";const a=n.road,s=a.width>0?"폭 "+(a.estimated?"약 ":"")+Math.round(a.width*10)/10+"m":"";return["인접 도로",af[a.surface],a.lanes&&a.lanes+"차로",s,rf(n,o)].filter(Boolean).join(" · ")}const cf={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Ta={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},mn=[0,0];function Ea(e,t){return oe.jsxs(oe.Fragment,{children:[e&&oe.jsxs("span",{children:[oe.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",oe.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",oe.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&oe.jsxs("span",{children:[oe.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",oe.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ff({shown:e,children:t,overlap:o,canvas:n,lost:a,recheck:s}){const[r,c]=tt.useState(!1),[l,i]=tt.useState(!1);tt.useEffect(()=>{const p=()=>{c(n?.dataset.aerial==="active"),i(n?.dataset.aerialFail==="1")};return p(),n?.addEventListener("neo-aerial",p),()=>n?.removeEventListener("neo-aerial",p)},[n]);const u=tt.useRef(null);xo.useLayoutEffect(()=>{const p=u.current.closest(".ns-stamp"),m=p.parentElement,d=(m.closest(".quote-shell")||m.parentElement).querySelector(".neo-scene-dock");if(!d)return;const g=()=>{const x=m.getBoundingClientRect(),y=d.getBoundingClientRect().top;if(!x.height)return;const M=(x.bottom-y+8)*m.offsetHeight/x.height;p.style.setProperty("--credit-bottom",Math.max(8,M)+"px")},b=new ResizeObserver(g);return b.observe(m),b.observe(d),g(),()=>b.disconnect()},[n]),tt.useEffect(()=>{const p=u.current;let m;const v=()=>{clearTimeout(m),p.open&&(m=setTimeout(()=>{p.open=!1},6e3))};return p.addEventListener("toggle",v),()=>{clearTimeout(m),p.removeEventListener("toggle",v)}},[]),tt.useEffect(()=>{function p(m){const v=u.current;if(v?.open){if(m.type==="keydown"){if(m.key!=="Escape")return;m.stopPropagation(),v.querySelector("summary").focus()}else if(v.contains(m.target))return;v.open=!1}}return document.addEventListener("pointerdown",p,!0),document.addEventListener("keydown",p,!0),()=>{document.removeEventListener("pointerdown",p,!0),document.removeEventListener("keydown",p,!0)}},[]);const f=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),h=o?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return oe.jsxs("div",{className:"ns-origin",children:[oe.jsxs("details",{ref:u,className:o?"ns-attention":void 0,children:[oe.jsx("summary",{"aria-label":h,title:h,children:"ⓘ"}),oe.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&oe.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),oe.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Ta[e.forecast.weather]:Ta[e.weather]+" 예시"]}),t,oe.jsx("strong",{children:"자료 출처"}),oe.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&oe.jsxs("span",{children:[oe.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(p=>p.registryHeight||!p.official&&(p.floors||p.levels)))&&oe.jsxs("span",{children:[oe.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(p=>p.levels||p.registryHeight))&&oe.jsxs(oe.Fragment,{children:[" · ",oe.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(p=>p.housing)||e.data?.buildings.some(p=>p.housingFloors))&&oe.jsxs("span",{children:[oe.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",oe.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",oe.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&oe.jsxs("span",{children:[oe.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",oe.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&oe.jsxs(oe.Fragment,{children:[" · ",oe.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&oe.jsx(Fi,{}),e.osm&&!f&&oe.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Ea(f,e.forecast),e.terrain?.partial&&oe.jsx("span",{children:"지형 일부 누락"}),e.terrain&&oe.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]}),(l||a&&!r)&&oe.jsx("span",{className:"ns-risk ns-aerial-fail",role:"status",children:"항공사진을 못 불러왔습니다. 견적은 그대로 됩니다."}),s&&!a&&oe.jsx("button",{type:"button",className:"ns-risk ns-aerial-fail ns-recheck",onClick:s,children:"위치가 맞는지 지도에서 확인"})]})}function uf({canvas:e,action:t,onPress:o}){const n=tt.useRef(null),[a,s]=tt.useState(null);return xo.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>s(r.querySelector(".ns-dial-slot"));c();const l=new MutationObserver(c);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),xo.useLayoutEffect(()=>a?Ec(e,n.current):void 0,[e,a]),a&&Ba.createPortal(oe.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:r=>r.stopPropagation(),onClick:o,children:oe.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,c)=>oe.jsx("b",{style:{"--turn":c*90+"deg"},children:oe.jsx("i",{children:r})},r)),oe.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[oe.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),oe.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),a)}function hf({category:e}){switch(e){case"station":return oe.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[oe.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),oe.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return oe.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[oe.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),oe.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return oe.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[oe.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),oe.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return oe.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:oe.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function df({canvas:e,state:t,dimensions:o,onWake:n}){const a=tt.useRef(null),[s,r]=tt.useState(null),c=s?.data===t?.data?s?.name:null,l=tt.useRef(t?.data),i=tt.useRef(n);xo.useLayoutEffect(()=>{l.current=t?.data,i.current=n}),xo.useLayoutEffect(()=>Oc(e,a.current,{onExpand:h=>r(h?{data:l.current,name:h}:null)}),[e]),Vl(!!c,()=>{Lr(e),r(null)},{esc:!0}),xo.useLayoutEffect(()=>{c||Lr(e),Gc(e),i.current?.()},[e,c,t,o]);const u=tt.useMemo(()=>es(t,...o),[t,o]),f=tt.useMemo(()=>u.filter((h,p)=>u.findIndex(m=>m.name===h.name)===p),[u]);return oe.jsx("div",{className:"ns-places",ref:a,children:f.map(h=>{const p=h.kind==="road",m=!p&&c===h.name;return oe.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:p?h.name:oe.jsxs(oe.Fragment,{children:[oe.jsx(hf,{category:h.category}),oe.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?oe.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?oe.jsx("small",{children:h.range}):null]})},h.name)})})}function pf({data:e,offset:t,setOffset:o,bearing:n,dimensions:a,addressPin:s}){const[r,c]=a,l=tt.useMemo(()=>zi(e,n,t,r,c),[e,n,t,r,c]),i=tt.useMemo(()=>Pi(e,s,t),[e,s,t]),u=nc(e),f=e.roads.filter(b=>b.bridge),[h,p]=tt.useState(null),m=oc(e,n,t,r,c),v=b=>b.map(([x,y])=>x+","+-y).join(" "),d=tt.useRef(null),g=b=>{const x=new DOMPoint(b.clientX,b.clientY).matrixTransform(d.current.getScreenCTM().inverse()),y=[Math.round(x.x),-Math.round(x.y)];if(tr(e,y))return p(e);p(null),o(y)};return oe.jsxs(oe.Fragment,{children:[oe.jsxs("div",{className:"ns-plan",children:[oe.jsxs("svg",{ref:d,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:g,children:[e.gaps?.map(({west:b,east:x,north:y,south:M},L)=>oe.jsx("rect",{x:b,y:-y,width:x-b,height:y-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+L)),e.land?.map((b,x)=>oe.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+v(y)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+x)),e.roads.map((b,x)=>!b.bridge&&oe.jsx("polyline",{points:v(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},x)),f.length>0&&oe.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[f.map((b,x)=>oe.jsx("polyline",{points:v(b.points),strokeWidth:b.width+1.8,stroke:Sr.edge},"edge"+x)),f.map((b,x)=>oe.jsx("polyline",{"data-bridge":"",points:v(b.points),strokeWidth:b.width,stroke:Sr.deck},"deck"+x))]}),e.buildings.map((b,x)=>oe.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+v(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},x)),oe.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[oe.jsx("rect",{x:-r/2,y:-c/2,width:r,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),oe.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),oe.jsx("circle",{r:"2",fill:"white"})]}),oe.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[oe.jsx("text",{x:"110",y:"-69",children:"↑ N"}),oe.jsx("text",{x:"-120",y:"70",children:"50 m"}),oe.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),oe.jsx("div",{className:"ns-credit",children:Ea(!0,!1)})]}),(l.building||l.road||l.bridge)&&oe.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),i&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&oe.jsxs("div",{className:"ns-notice",role:"status",children:[i.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+i.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),oe.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),u&&oe.jsxs("small",{className:"ns-coverage",role:"status",children:[h===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",u]}),f.length>0&&oe.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),oe.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),oe.jsxs("div",{className:"nr-row",children:[oe.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),oe.jsx("button",{type:"button",onClick:()=>{p(null),o(mn)},children:"중심 복원"})]})]})}function d2({onSiteRegion:e,commit:t,beginScene:o,records:n,setRecords:a,api:s,active:r,hidden:c,close:l,clearRef:i,onLight:u,photoMode:f,block:h}){const[p,m]=tt.useState(""),[v,d]=tt.useState([]),[g,b]=tt.useState(fa),x=!!g.city&&!p.trim(),y=v.length>0&&!v[0].regional&&(v[0].verifyOnMap||v[0].lot),M=tt.useRef(null);tt.useEffect(()=>()=>M.current?.abort(),[r,n]);const[L,w]=tt.useState(null),[S,k]=tt.useState(null),[C,A]=tt.useState(mn),[z,P]=tt.useState(null),H=tt.useMemo(()=>Wl(S,C),[S,C]),[B,U]=tt.useState("now"),[N,F]=tt.useState("now"),[E,j]=tt.useState("clear"),[D,I]=tt.useState(null),[ne,Le]=tt.useState(!0),Ce=tt.useMemo(()=>Zo(H,C,D),[H,C,D]),T=Ce??D??180,_=tt.useMemo(()=>lf(H,C,L),[H,C,L]),[q,V]=tt.useState(null),[K,Q]=tt.useState(""),[ee,ue]=tt.useState(""),[Me,xe]=tt.useState(null),[R,$]=tt.useState(null),[de,Se]=tt.useState(null),[ye,He]=tt.useState(!1),Ee=tt.useRef(null);Ee.current=R;const Ue=tt.useRef(null),qe=tt.useRef(null),Xe=tt.useRef(null),[Te,Ke]=tt.useState(!1);xo.useImperativeHandle(t,()=>Z);function ht(Y,ge=R){const we=Y.read();Y.overview(ge)&&(Xe.current||(Xe.current=we),Ke(!0))}function dt(Y){return!Xe.current||!Y?.move(Xe.current)?!1:(Xe.current=null,Ke(!1),!0)}tt.useEffect(()=>{if(!(!Te||c||f||!R?.data))return nf(window,()=>s.current?.review,dt)},[s,Te,c,f,R?.data]);const X=()=>s.current?.review,he=ss.address||!!n,ae=()=>{M.current?.abort(),Ue.current?.abort(),Ue.current=null,ue("")};function ie(){dt(X()),ae(),$(null),Se(null),X()?.site.apply(null)}tt.useEffect(()=>{if(!R?.data)return;const Y=s.current?.review?.element;if(!Y)return;const ge=()=>{const we=s.current?.review;we?.element===Y&&Se(we.site.summary())};return Y.addEventListener("neo-site-layout",ge),ge(),()=>Y.removeEventListener("neo-site-layout",ge)},[s,R?.data]),tt.useEffect(()=>{i.current=ie}),tt.useEffect(()=>{f&&dt(s.current?.review)},[s,f]),tt.useEffect(()=>()=>{i.current=null,Ue.current?.abort()},[i]);function le(Y){Pe(),m(Y),M.current=$l(Y,g,n,ge=>{!ge[0].exact&&(!ge[0].regional||ge[0].lot)&&d(ge)})}function Pe(){ie(),He(!1),I(null),P(null),d([]),k(null),w(null),A(mn),V(null),Q("")}function je(Y){Pe(),P(Y),g.province||m(Y.label||Y.latitude.toFixed(6)+", "+Y.longitude.toFixed(6))}async function _e(Y,ge){ae();const we=new AbortController;Ue.current=we,ue(Y),Q("");try{const Ie=await ge(we.signal);we.signal.aborted||Ie()}catch(Ie){we.signal.aborted||Q(Ie instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Ie.message||"지금은 불러올 수 없습니다.")}finally{Ue.current===we&&ae()}}async function Z(Y,ge,we,Ie,Be,Ne){o?.();const Ve={...Y,bearing:Zo(Y.data)??180,season:"now",day:"now",offset:mn,weather:"clear"},lt=await Gl(X,Be,st=>st.site.apply(po(Ve)));if(Be.aborted||!lt)return;const{pin:ct,regional:rt}=Ve;(Ve.data?.extra?.length||Ve.data?.places?.length&&es(Ve,...lt.dimensions).some(st=>st.kind!=="road"&&st.distance<100))&&ht(lt,Ve),Ne&&e?.(Ne),b(we),I(null),A(mn),m(we.province?Ie:ge||ct.latitude.toFixed(6)+", "+ct.longitude.toFixed(6)),P({...ct,addressPin:Ve.addressPin,regional:rt,osm:Ve.osm,officialAddress:Ve.officialAddress}),Le(!rt),k(Ve.data),w(Ve.terrain),V(Ve.forecast),$(Ve),Se(lt.site.summary()),u(lt.light()),He(!!Ve.netLost&&!rt),Q(rt?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":Ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":Ve.data?!Ve.detail&&!Ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ce(){if(Pe(),b(fa),m(""),!navigator.geolocation)return Q("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");_e("위치 확인 중",async()=>{const Y=await new Promise((Ie,Be)=>navigator.geolocation.getCurrentPosition(Ie,()=>Be(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ge=xr(Y.coords.latitude+", "+Y.coords.longitude);if(!ge)throw new Error("국내 위치만 지원합니다.");const we=Jl(ge,Y.coords.accuracy);return()=>{we.exact?(P(we),m(ge.latitude+", "+ge.longitude)):d([we]),Q(we.label+" · 지도에서 위치를 확인해 주세요.")}})}function G(Y){const ge=Y||p;qe.current?.querySelector('input[type="search"]')?.blur();const we=!g.province&&xr(ge,{allowCenter:!1});if(we)return je(we);Pe(),_e("주소 찾는 중",async Ie=>{const Be=await ec(ge,Ie,n,g),[Ne]=Be;if(Be.length===1&&!Ne.confirmPlace&&!Ne.regional&&!Ne.missingRoads?.length&&(Ne.source!=="Esri_KR"||Ne.singleBuilding)){const Ve=await ua(Ne,Ie,B==="now"&&N==="now"&&E==="clear",!0,!0);return()=>{P(Ne),k(Ve.data),Le(!0),w(Ve.terrain),V(Ve.forecast),me({...Ve,offset:mn,bearing:Zo(Ve.data)??180,season:B,day:N,weather:E})}}return()=>{d(Be),Be.length?Be[0].warning&&!(Be[0].lot&&Be[0].verifyOnMap)?Q(Be[0].warning):Be[0].regional&&!x&&Q("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):Q("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function J(Y){xe(null),_e("현장 이동 중",async ge=>{const we=await ua(Y,ge,B==="now"&&N==="now"&&E==="clear",!0,!0);return()=>{P(Y),Le(!0),A(mn),k(we.data),w(we.terrain),V(we.forecast),b(fa),d([]),m(Y.label||Y.latitude.toFixed(6)+", "+Y.longitude.toFixed(6)),me({...we,offset:mn,bearing:D??Zo(we.data)??180,season:B,day:N,weather:E})}})}function fe(){_e("주변 지도 읽는 중",async Y=>{const[ge,we]=await Promise.allSettled([Fc(z,Y),Rc(z,{signal:Y})]);if(ge.status==="rejected")throw ge.reason;const Ie=ge.value,Be=[];return tc(Ie)?(we.status==="rejected"&&Be.push("먼 지형은 불러오지 못했습니다."),()=>{k(Ie),w(we.value||null),Le(!0),A(mn),C!==mn&&V(null),Q(Be.join(" "))}):()=>Q(Ie.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const re=z&&Ol(z,C);function O(){ie(),V(null),_e("예보 확인 중",async Y=>{const ge=await wr(re,{signal:Y,accepted:!0});return()=>{V(ge),F("now"),U("now")}})}tt.useEffect(()=>{r||ae()},[r]);function pe(){if(!z&&(p.trim()||g.province||v.length)){if(!v.length)return G();const ge=qe.current?.querySelector(".ns-options");ge?.scrollIntoView({block:"nearest"}),ge?.querySelector("button")?.focus({preventScroll:!0});return}if(z&&!S&&!q&&!R)return _e("선택한 현장 불러오는 중",async ge=>{const we=await ua(z,ge,z.regional||B==="now"&&N==="now"&&E==="clear",!1,!0);return()=>{k(we.data),Le(!z.regional),w(we.terrain),V(we.forecast),He(!!we.netLost&&!z.regional),me({...we,osm:we.osm||z.osm,offset:mn,bearing:Zo(we.data,mn,D)??D??180,season:B,day:N,weather:E})}});if(q&&q.expiresAt<=Date.now())return V(null),Q("예보가 만료되었습니다. 다시 조회해 주세요.");const Y={officialAddress:z?.officialAddress||z?.source==="Esri_KR",addressPin:vr(z),regional:!!z?.regional,osm:z?.osm||z?.source==="OpenStreetMap",pin:re||{latitude:36.8,longitude:127},bearing:T,season:B,day:N,weather:E,data:ne?H:null,terrain:ne?L:null,offset:C,forecast:q};R?.detail&&Y.data&&R.data===Y.data&&R.offset===Y.offset&&R.pin?.latitude===Y.pin.latitude&&R.pin?.longitude===Y.pin.longitude&&R.forecast===Y.forecast&&R.terrain===Y.terrain&&R.season===Y.season&&R.day===Y.day&&R.weather===Y.weather&&(Y.detail=R.detail),me(Y)}function me(Y){const ge=X();if(!ge)return Q("3D 화면을 준비 중입니다.");try{const we=po(Y);ge.site.apply(we),Y.data&&(!R?.data||Te&&(Y.data!==R.data||Y.offset!==R.offset||Y.bearing!==R.bearing))&&ht(ge,Y),Y.data||dt(ge),$(Y),Se(ge.site.summary()),u(ge.light()),Y.detail&&Ue.current&&(Ue.current=null,ue("")),l()}catch{ie(),Q("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}tt.useEffect(()=>{if(!R?.detail||r)return;let Y=!1;const ge=of(R.detail,()=>s.current?.review?.site,({forecast:we,terrain:Ie,data:Be=R.data,detail:Ne=null,netLost:Ve})=>{if(Y||!s.current?.review)return;const lt={...R,detail:Ne,forecast:we,terrain:Ie,data:Be};!Ne&&!R.regional&&He(!!Ve);try{s.current.review.site.apply(po(lt),!0),Be!==R.data&&(k(Be),Se(s.current.review.site.summary())),V(we),w(Ie),$(lt),Ne||Q(we?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ct={...R,detail:Ne};s.current.review.site.apply(po(ct)),$(ct),Q(Ne?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{Y=!0,ge()}},[s,R,r]),tt.useEffect(()=>{const Y=R?.pin;if(!ye||!Y||R.regional||r)return;const ge=new AbortController;let we,Ie=0,Be=!1;const Ne=()=>{clearTimeout(we),Ie<16&&(we=setTimeout(Ve,Ie<6?2e4:6e4))};async function Ve(){if(!(Be||ge.signal.aborted)){if(document.hidden)return Ne();Be=!0,Ie++;try{const ct=Ee.current;if(!ct||ct.pin!==Y)return;const rt=await ua(Y,ge.signal,ct.season==="now"&&ct.day==="now"&&ct.weather==="clear",!1,!0);if(ge.signal.aborted)return;const st=Ee.current,et=s.current?.review;if(!st||st.pin!==Y||!et)return;if(rt.netLost||!rt.terrain){Ne();return}const it={...st,data:rt.data,terrain:rt.terrain,forecast:rt.forecast??st.forecast,detail:null};delete it.netLost,et.site.apply(po(it),!0),k(it.data),w(it.terrain),V(it.forecast),$(it),Se(et.site.summary()),He(!1)}catch{ge.signal.aborted||Ne()}finally{Be=!1}}}const lt=()=>{!document.hidden&&!ge.signal.aborted&&(clearTimeout(we),Ve())};return window.addEventListener("online",lt),document.addEventListener("visibilitychange",lt),Ne(),()=>{ge.abort(),clearTimeout(we),window.removeEventListener("online",lt),document.removeEventListener("visibilitychange",lt)}},[s,ye,R?.pin,R?.regional,r]),tt.useEffect(()=>{if(!R)return;const Y=new AbortController;let ge=!1;async function we(){if(!(document.hidden||ge||Y.signal.aborted)){ge=!0;try{let Be=R;if(R.forecast)try{const Ne=await wr(R.pin,{signal:Y.signal,accepted:!0});if(Y.signal.aborted)return;(Ne.time!==R.forecast.time||Ne.expiresAt!==R.forecast.expiresAt)&&(Be={...R,forecast:Ne},$(Be),V(Ve=>Ve===R.forecast?Ne:Ve))}catch{if(Y.signal.aborted)return;if(V(null),R.data){const Ne={...R,forecast:null};s.current?.review?.site.apply(po(Ne)),$(Ne),Q("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else dt(s.current?.review),$(null),s.current?.review?.site.apply(null),Q("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(Be.day==="now"||Be!==R)&&s.current?.review?.site.apply(po(Be),!0)}catch{dt(s.current?.review),$(null),Q("현장을 다시 적용해 주세요.")}finally{ge=!1}}}const Ie=setInterval(we,6e4);return document.addEventListener("visibilitychange",we),()=>{clearInterval(Ie),Y.abort(),document.removeEventListener("visibilitychange",we)}},[s,R]);const Fe=(Y,ge,we,Ie)=>oe.jsx("div",{className:"ns-choices",role:"group","aria-label":Y,children:Object.entries(ge).map(([Be,Ne])=>oe.jsx("button",{type:"button","aria-pressed":String(we)===Be,onClick:()=>Ie(Be),children:Ne},Be))}),[Ze,Qe]=X()?.dimensions||[],We=tt.useMemo(()=>R?.data&&Ze&&Qe?zi(R.data,R.bearing,R.offset,Ze,Qe):null,[R,Ze,Qe]),Ye=R?.data?.full?We:null,Ge=de?.cutRoads||Ye?.road,pt=de?.omitted||Ye?.building,xt=de?.cutBridges||Ye?.bridge,De=xt?Ge?"도로·교량":"교량":"도로",$e=tt.useMemo(()=>Pi(R?.data,R?.addressPin,R?.offset),[R]),ft=X()?.bounds(),wt=!!(R&&z&&!f&&!R.regional&&!c&&!ee),Pt=R?.mapUnchecked&&R.terrain&&!R.regional&&!ye?R.pin.latitude+","+R.pin.longitude:"",[se,Ae]=tt.useState("");tt.useEffect(()=>{if(!Pt||se===Pt)return;const Y=setTimeout(()=>Ae(Pt),2e4);return()=>clearTimeout(Y)},[Pt,se]);const Re=Pt&&se!==Pt&&wt?()=>{Ae(Pt),xe([{...R.pin,label:"현재 현장",addressPin:R.addressPin,osm:R.osm,officialAddress:R.officialAddress}])}:null;tt.useEffect(()=>(gr(wt?()=>xe([{...R.pin,label:"현재 현장",addressPin:R.addressPin,osm:R.osm,officialAddress:R.officialAddress}]):null),()=>gr(null)),[wt,R]);const[te,ze]=tt.useState(!1),[Oe,Je]=tt.useState(""),[ot,W]=tt.useState(""),be=R?JSON.stringify([R.pin?.lat,R.pin?.lng,R.offset,Ze,Qe]):"";tt.useEffect(()=>{if(!c||!We?.large){ze(!1);return}const Y=()=>ze(!!s.current?.fpIsOn?.()),ge=setInterval(Y,400);return Y(),()=>clearInterval(ge)},[s,c,We?.large]);function ve(){return!!(R&&z&&!f&&!R.regional&&!ee)}tt.useEffect(()=>{ot==="ask"&&!h&&R&&z&&!f&&!R.regional&&!ee?(W("open"),xe([{...R.pin,label:"현재 현장",addressPin:R.addressPin,osm:R.osm,officialAddress:R.officialAddress}])):ot==="open"&&!Me&&W("")},[ot,h,Me,R,z,f,ee]);const ke=te&&Oe!==be&&ve()&&X()?.element?.parentElement;return oe.jsxs(oe.Fragment,{children:[Me&&R&&!h&&(!c||ot==="open")&&oe.jsx(Ql,{api:s,bearing:R.bearing,points:Me,initialIndex:0,onPick:J,onClose:()=>xe(null),known:Me[0]?.latitude===R.pin?.latitude&&Me[0]?.longitude===R.pin?.longitude?We:null}),ke&&Ba.createPortal(oe.jsxs("div",{className:"ns-walk-overlap",role:"alertdialog","aria-label":"큰 기존 건물과 겹침",children:[oe.jsxs("p",{children:[oe.jsx("b",{children:"큰 기존 건물 안에 놓였어요."}),oe.jsx("br",{}),"걸어 보면 그 건물 벽이 먼저 보입니다. 내 건물 자리를 옮겨 보세요."]}),oe.jsxs("div",{children:[oe.jsx("button",{type:"button",onClick:()=>{Je(be),W("ask");try{s.current?.fpExit?.()}catch(Y){console.warn("[걸어보기] 나가기 실패",Y)}},children:"자리 옮기기"}),oe.jsx("button",{type:"button",onClick:()=>Je(be),children:"계속 걸어보기"})]})]}),X().element.parentElement),R?.data?.places?.length>0&&!f&&ft&&X().element.parentElement&&Ba.createPortal(oe.jsx(df,{canvas:X().element,state:R,dimensions:X().dimensions,onWake:()=>X()?.site?.wake?.()}),X().element.parentElement),R&&!c&&ft&&X().element.parentElement&&Ba.createPortal(oe.jsxs("div",{className:"ns-stamp","data-bearing":R.bearing,"data-buildings":R.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,ft.width-24)+"px"},children:[R.data&&!f&&oe.jsx(uf,{canvas:X().element,action:Te?"내 건물 확대":"주변 조감도",onPress:()=>Te?dt(X()):ht(X())}),oe.jsxs(ff,{canvas:X().element,shown:R,lost:ye,recheck:Re,overlap:!!(Ge||xt||pt),children:[R.data?.missing||R.data?.truncated||!R.data&&R.emptyMap?oe.jsx("span",{className:"ns-risk",children:R.emptyMap?"지도 자료 없음":R.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Ge||xt||pt?oe.jsx("span",{className:"ns-risk",children:Ge||xt?De+" 겹침 가능 · "+(pt?"건물 겹침 가능":xt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):$e?oe.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),X().element.parentElement),r&&oe.jsxs("div",{className:"ns-editor",ref:qe,children:[oe.jsxs("div",{className:"nr-row",children:[oe.jsx("b",{children:"현장 위치"}),R?.data&&!f&&oe.jsx("button",{type:"button",onClick:()=>{Te?dt(X()):ht(X()),l()},children:Te?"내 건물 확대":"주변 조감도"}),oe.jsx("button",{type:"button",onClick:ce,children:"내 위치"})]}),oe.jsx(Xl,{region:g,onChange:Y=>{Pe(),b(Y),m("")}}),oe.jsxs("div",{className:"ns-search",children:[oe.jsx("input",{type:"search","aria-label":"현장 상세주소",value:p,maxLength:4096,autoComplete:"off",placeholder:Yl(g),onKeyDown:Y=>{Y.key==="Enter"&&!Y.nativeEvent.isComposing&&(p.trim()||x)&&!ee&&(Y.preventDefault(),G())},onChange:Y=>le(Y.target.value)}),oe.jsx(_l,{label:"주소",disabled:!!ee,onText:Y=>le(ql(Y))},JSON.stringify([g.province,g.city,g.town,ee,p])),!y&&oe.jsx("button",{type:"button",disabled:!p.trim()&&!x||!!ee,onClick:()=>G(),children:x?"지도":he?"검색":"위치 설정"})]}),v.length>0&&oe.jsx(Kl,{api:s,bearing:D,openMap:x&&v[0]?.regional,points:v,onPick:je,onDirect:J,editor:!0,onAlternate:Y=>{const ge=g.town&&(!/[읍면]$/.test(g.town)||g.village)?Y.number:Y.address;m(ge),G(ge)}}),(g.province||v[0]?.regional||z?.regional)&&oe.jsx(Fi,{}),v[0]?.source==="OpenStreetMap"&&Ea(!0,!1),oe.jsxs("details",{children:[oe.jsx("summary",{children:"주소로 위치 찾기"}),oe.jsx("small",{children:ss.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),oe.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),oe.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),oe.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:Y=>{const ge=Y.target.files[0];ge&&(Pe(),a(null),_e("주소록 확인 중",async()=>{if(ge.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const we=JSON.parse(await ge.text());if(!Array.isArray(we)||!we.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{a(we),Q("주소록 "+we.length+"건을 열었습니다.")}}))}})]}),z&&oe.jsxs(oe.Fragment,{children:[oe.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),oe.jsxs("div",{className:"nr-grid two",children:[!z.regional&&oe.jsx("button",{type:"button",disabled:!!ee,onClick:fe,children:"주변 지도 보기"}),ss.weather&&oe.jsx("button",{type:"button",disabled:!!ee,onClick:O,children:"현재 예보 조회"})]})]}),ee&&oe.jsx("div",{role:"status",children:ee}),K&&oe.jsx("div",{role:"status",className:"ns-notice",children:K}),S&&oe.jsxs(oe.Fragment,{children:[Ze&&Qe?oe.jsx(pf,{addressPin:vr(z),data:H,offset:C,setOffset:Y=>{ae(),V(null),A(Y)},bearing:T,dimensions:[Ze,Qe]}):oe.jsx("small",{children:"건물 규격을 확인 중입니다."}),L&&oe.jsxs("small",{children:["약 ",Math.round(L.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",oe.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:L.source})," · ",L.accessedAt.slice(0,10)]}),oe.jsxs("label",{children:[oe.jsx("input",{type:"checkbox",checked:ne,onChange:Y=>Le(Y.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),oe.jsxs("b",{children:["건물 정면",Ce!=null&&" · 도로 평행 "+Math.round(T*10)%3600/10+"°"]}),oe.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[Ce!=null&&oe.jsx("button",{type:"button","aria-pressed":D==null,onClick:()=>I(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((Y,ge)=>oe.jsx("button",{type:"button","aria-pressed":(Ce==null?T:D)===ge*90,onClick:()=>I(ge*90),children:Y},Y))]}),_&&oe.jsx("small",{className:"ns-street",children:_}),S&&Ce==null&&oe.jsxs("label",{children:["도로 방향 미확인 · ",T,"° ",oe.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:T,onChange:Y=>I(+Y.target.value)})]}),oe.jsx("b",{children:"계절과 시간"}),Fe("계절",{now:"현재",...cf},B,Y=>{U(Y),V(null)}),Fe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},N,F),oe.jsx("b",{children:"날씨"}),Fe("날씨",Ta,q?"":E,Y=>{j(Y),V(null)}),q&&oe.jsxs("div",{className:"ns-forecast",children:[oe.jsxs("b",{children:[Ta[q.weather]," · ",q.temperature," °C · 풍속 ",q.wind," m/s"]}),oe.jsxs("small",{children:[q.time.replace("T"," ")," 한국 시각부터 ",q.periodHours,"시간 예보 · 강수량 ",q.precipitation,"mm"]}),Ea(!1,!0)]}),oe.jsxs("small",{children:["한국 시각 기준 · ",z?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",ne&&S?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),de&&R?.data===H&&ne&&R.bearing===T&&R.offset===C&&oe.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",de.buildings,"개",de.illustrated?" · 대장 면적 기반 배치 추정 "+de.illustrated+"개":""," · 겹친 윤곽 ",de.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",de.cutRoads,"곳",de.cutBridges?" · 교량 "+de.cutBridges+"곳":""]}),oe.jsxs("div",{className:"ns-actions",children:[oe.jsx("button",{type:"button",onClick:()=>{Pe(),b(fa),a(null),m(""),F("now"),U("now"),j("clear"),u(X()?.light()),l()},children:"기본 복원"}),oe.jsx("button",{type:"button",disabled:!!ee,onClick:pe,children:"3D에 적용"})]})]})]})}const Ar=e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite),mf=new Set(["motorway","trunk","primary","secondary","tertiary","minor","unclassified","residential","service"]);function gf(e,t){const o=e?.sourceStats?.detailGrid,{west:n,east:a,south:s,north:r}=e||{};if(!o||!Number.isInteger(o.columns)||!Number.isInteger(o.rows)||o.columns<2||o.rows<2||o.scores?.length!==o.columns*o.rows||![n,a,s,r].every(Number.isFinite)||a<=n||r<=s)return{fallback:!1,reason:"unknown",expected:0,weak:0,total:0};const{columns:c,rows:l,scores:i}=o,u=new Uint16Array(i.length),f=new Uint16Array(i.length),h=([M,L])=>{const w=Math.floor((M-n)/(a-n)*c),S=Math.floor((r-L)/(r-s)*l);return w>=0&&S>=0&&w<c&&S<l?S*c+w:-1},p=t?.full||t||{},m=[...new Set([...p.buildings||[],...t?.buildings||[],...t?.extra||[]])];for(const M of m.slice(0,700)){const L=M?.points;if(!Array.isArray(L)||L.length<3||L.length>128||!L.every(Ar))continue;let w=0;const S=new Set;for(let k=0;k<L.length;k++){const C=L[k],A=L[(k+1)%L.length];w+=C[0]*A[1]-C[1]*A[0];for(const z of[C,[(C[0]+A[0])*.5,(C[1]+A[1])*.5]]){const P=h(z);P>=0&&S.add(P)}}if(!(Math.abs(w)<40))for(const k of S)u[k]++}let v=18e3;for(const M of(p.roads||t?.roads||[]).slice(0,250))if(!(!M||!mf.has(M.roadClass)||M.tracktype||!Number.isFinite(M.width)||M.width<3.5||M.bridge||M.tunnel||!Array.isArray(M.points)||M.points.length<2||M.points.length>256||!M.points.every(Ar)))for(let L=1;L<M.points.length;L++){const w=M.points[L-1],S=M.points[L],k=Math.hypot(S[0]-w[0],S[1]-w[1]);if(!k||k>3e3||Math.max(w[0],S[0])<n||Math.min(w[0],S[0])>=a||Math.max(w[1],S[1])<=s||Math.min(w[1],S[1])>r)continue;const C=Math.ceil(k/8);if((v-=C)<0)return{fallback:!1,reason:"budget",expected:0,weak:0,total:i.length};for(let A=0;A<C;A++){const z=(A+.5)/C,P=h([w[0]+(S[0]-w[0])*z,w[1]+(S[1]-w[1])*z]);P>=0&&f[P]++}}let d=0,g=0,b=0,x=0;for(let M=0;M<i.length;M++){const L=i[M],w=Number.isFinite(L)&&L<1.5;w&&x++,(u[M]>=2||u[M]>=1&&f[M]>=3||f[M]>=6)&&(d++,Number.isFinite(L)?w&&g++:b++)}const y=d>=2&&b===0&&g>=Math.ceil(d*.85)&&x>=Math.ceil(i.length*.75);return{fallback:y,reason:y?"low-detail":d<2?"no-structural-proof":"available",expected:d,weak:g,total:i.length,allWeak:x,unknown:b}}function vf(e,[t,o]=[0,0]){const n=[];for(const a of e||[]){if(!a||a.residential||a.size||a.industrial!==!0||!Array.isArray(a.points)||a.points.length<3)continue;let s=1/0,r=-1/0,c=1/0,l=-1/0;for(const u of a.points){if(!Number.isFinite(u?.[0])||!Number.isFinite(u?.[1])){s=NaN;break}s=Math.min(s,u[0]),r=Math.max(r,u[0]),c=Math.min(c,u[1]),l=Math.max(l,u[1])}if(!(r-s>=6&&l-c>=6&&r-s<=250&&l-c<=250))continue;const i=Math.hypot(Math.max(s-t,t-r,0),Math.max(c-o,o-l,0));i<130&&n.push({dist:i,box:[(s+r)/2,(c+l)/2,(r-s)/2,(l-c)/2]})}return n.sort((a,s)=>a.dist-s.dist).slice(0,8).map(a=>a.box)}const xf=.2126,bf=.7152,yf=.0722,zr=Array.from({length:12},(e,t)=>{const o=t*Math.PI/6;return[Math.cos(o),Math.sin(o)]}),ha=Array.from({length:18},(e,t)=>{const o=t*Math.PI/18;return[Math.cos(o),Math.sin(o)]}),Pr=Array.from({length:9},(e,t)=>{const o=t*Math.PI/9;return[Math.cos(o),Math.sin(o)]});function An(e){return e<0?0:e>1?1:e}function ln(e,t,o){return e<t?t:e>o?o:e}function Tt(e,t,o){return e+(t-e)*o}function Ho(e,t,o){const n=An((o-e)/(t-e));return n*n*(3-2*n)}function Fr(e,t,o){return xf*e+bf*t+yf*o}function Mf(e,t,o){let n=1e4;for(let a=0;a<8;a++){const s=e?.[a];if(!s||!(s[2]>0)||!(s[3]>0))continue;const r=Math.abs(t-s[0])-s[2],c=Math.abs(o-s[1])-s[3];n=Math.min(n,Math.hypot(Math.max(r,0),Math.max(c,0))+Math.min(Math.max(r,c),0))}return n}function wf(e,t,o,n,a){const s=Math.max(a,0),r=s*s;let c=1e4;for(let l=0;l<8;l++){const i=t?.[l];if(!i)continue;const u=i[2]*i[2]+i[3]*i[3];if(!(u>=.01))continue;const f=o-i[0],h=n-i[1],p=An((f*i[2]+h*i[3])/u),m=f-i[2]*p,v=h-i[3]*p;c=Math.min(c,m*m+v*v)}return Math.max(1-Ho(900,1600,r),1-Ho(100,256,c))}function Ti(e,t=[],o=[]){if(!e||!t?.length)return null;let n=1/0,a=-1/0,s=1/0,r=-1/0;for(let c=0;c<8;c++){const l=t[c];!l||!(l[2]>0)||!(l[3]>0)||(n=Math.min(n,l[0]-l[2]-48),a=Math.max(a,l[0]+l[2]+48),s=Math.min(s,l[1]-l[3]-48),r=Math.max(r,l[1]+l[3]+48))}for(let c=0;c<8;c++){const l=o?.[c];if(!l||!(l[2]*l[2]+l[3]*l[3]>=.01))continue;const i=Math.min(l[0],l[0]+l[2]),u=Math.max(l[0],l[0]+l[2]),f=Math.min(l[1],l[1]+l[3]),h=Math.max(l[1],l[1]+l[3]);n=Math.min(n,i-24),a=Math.max(a,u+24),s=Math.min(s,f-24),r=Math.max(r,h+24)}return n=Math.max(n,e.west),a=Math.min(a,e.east),s=Math.max(s,e.south),r=Math.min(r,e.north),a-n>=4&&r-s>=4?{west:n,east:a,south:s,north:r}:null}function Ha(e,t,o,n){let a=1/0,s=0;for(let r=0;r<Pr.length;r++){const[c,l]=Pr[r];let i=1/0,u=-1/0,f=1/0,h=-1/0;for(let g=0;g<e.length;g++){const b=e[g],x=b%t,y=(b-x)/t,M=(x+.5)*o,L=(y+.5)*n,w=M*c+L*l,S=-M*l+L*c;w<i&&(i=w),w>u&&(u=w),S<f&&(f=S),S>h&&(h=S)}const p=u-i+o*.85,m=h-f+n*.85,v=Math.min(p,m),d=Math.max(p,m);v<a&&(a=v),d>s&&(s=d)}return{minW:a,maxL:s}}function Sf(e,t,o,n,a){const s=t*o,r=new Uint8Array(e),c=new Uint8Array(s),l=new Int32Array(s);let i=0,u=0;const f=m=>{!r[m]&&!c[m]&&(c[m]=1,l[u++]=m)};for(let m=0;m<t;m++)f(m),f((o-1)*t+m);for(let m=0;m<o;m++)f(m*t),f(m*t+t-1);for(;i<u;){const m=l[i++],v=m%t,d=(m-v)/t;v>0&&f(m-1),v+1<t&&f(m+1),d>0&&f(m-t),d+1<o&&f(m+t)}const h=n*a,p=[];for(let m=0;m<s;m++){if(r[m]||c[m])continue;const v=[];for(i=0,u=0,c[m]=1,l[u++]=m;i<u;){const d=l[i++],g=d%t,b=(d-g)/t;v.push(d),g>0&&!r[d-1]&&!c[d-1]&&(c[d-1]=1,l[u++]=d-1),g+1<t&&!r[d+1]&&!c[d+1]&&(c[d+1]=1,l[u++]=d+1),b>0&&!r[d-t]&&!c[d-t]&&(c[d-t]=1,l[u++]=d-t),b+1<o&&!r[d+t]&&!c[d+t]&&(c[d+t]=1,l[u++]=d+t)}if(v.length*h<=8.5){const{minW:d}=Ha(v,t,n,a);if(d<=1.85)for(let g=0;g<v.length;g++)r[v[g]]=1,p.push(v[g])}}return p}function da(e,t,o,n,a,s){n.fill(0);const r=t*o;for(let c=0;c<r;c++){if(!e[c]||n[c])continue;let l=0,i=0;const u=[];for(n[c]=1,a[i++]=c;l<i;){const f=a[l++],h=f%t,p=(f-h)/t;u.push(f);for(let m=-1;m<=1;m++){const v=p+m;if(!(v<0||v>=o))for(let d=-1;d<=1;d++){if(!d&&!m)continue;const g=h+d;if(g<0||g>=t)continue;const b=v*t+g;e[b]&&!n[b]&&(n[b]=1,a[i++]=b)}}}s(u)}}function pa(e,t,o,n=1){let a=new Float32Array(e),s=new Float32Array(t*o);for(let r=0;r<n;r++){for(let c=0;c<o;c++){const l=c*t;for(let i=0;i<t;i++){const u=i>0?i-1:0,f=i+1<t?i+1:t-1;s[l+i]=.25*a[l+u]+.5*a[l+i]+.25*a[l+f]}}for(let c=0;c<o;c++){const l=(c>0?c-1:0)*t,i=c*t,u=(c+1<o?c+1:o-1)*t;for(let f=0;f<t;f++)a[i+f]=.25*s[l+f]+.5*s[i+f]+.25*s[u+f]}}return a}function Rr({bounds:e,hallBoxes:t=[],yardEdges:o=[],roadCast:n=[0,0],cellM:a=.5,sampleSrgb:s}={}){if(!e||typeof s!="function"||!t?.length)return null;const{west:r,east:c,south:l,north:i}=e,u=c-r,f=i-l;if(!(u>=4&&f>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(a||.5,Math.max(u,f)/512))),p=Math.max(8,Math.round(u/h)),m=Math.max(8,Math.round(f/h)),v=u/p,d=f/m,g=p*2,b=m*2,x=v*.5,y=d*.5,M=n?.[0]||0,L=M-(n?.[1]||0),w=new Float32Array(g*b),S=new Float32Array(g*b),k=new Float32Array(g*b),C=new Float32Array(g*b);for(let W=0;W<b;W++){const be=i-(W+.5)*y,ve=W*g;for(let ke=0;ke<g;ke++){const Y=r+(ke+.5)*x,ge=s(Y,be),we=An(ge[0]),Ie=An(ge[1]-M),Be=An(ge[2]-L),Ne=ve+ke;S[Ne]=we,k[Ne]=Ie,C[Ne]=Be,w[Ne]=Fr(we,Ie,Be)}}const A=p*m,z=new Float32Array(A),P=new Float32Array(A),H=new Float32Array(A),B=new Float32Array(A),U=new Float32Array(A),N=new Float32Array(A),F=new Float32Array(A),E=new Float32Array(A);for(let W=0;W<m;W++){const be=i-(W+.5)*d,ve=W*2*g,ke=ve+g;for(let Y=0;Y<p;Y++){const ge=r+(Y+.5)*v,we=Y*2,Ie=ve+we,Be=Ie+1,Ne=ke+we,Ve=Ne+1,lt=.25*(S[Ie]+S[Be]+S[Ne]+S[Ve]),ct=.25*(k[Ie]+k[Be]+k[Ne]+k[Ve]),rt=.25*(C[Ie]+C[Be]+C[Ne]+C[Ve]),st=w[Ie],et=w[Be],it=w[Ne],Rt=w[Ve];let Ht=st,kt=-1;for(const sn of[et,it,Rt])sn>=Ht?(kt=Ht,Ht=sn):sn>kt&&(kt=sn);const Ct=W*p+Y;z[Ct]=lt,P[Ct]=ct,H[Ct]=rt,B[Ct]=.25*(st+et+it+Rt),U[Ct]=.5*(Ht+kt);const Nt=Math.max(lt,ct,rt),Jt=Math.min(lt,ct,rt),un=Ho(.035,.095,(ct-Math.max(lt,rt))/Math.max(.08,ct));N[Ct]=(1-Ho(.1,.22,Nt-Jt))*(1-un);const Fn=Mf(t,ge,be);F[Ct]=Fn,E[Ct]=wf(t,o,ge,be,Fn)}}const j=(p>>1)+2,D=(m>>1)+2,I=new Float32Array(j*D),ne=new Float32Array(j*D),Le=new Float32Array(j*D),Ce=new Float32Array(j*D),T=new Float32Array(36),_=new Int32Array(36);for(let W=0;W<D;W++){const be=ln(W*2,0,m-1);for(let ve=0;ve<j;ve++){const ke=ln(ve*2,0,p-1),Y=be*p+ke,ge=W*j+ve,we=F[Y];let Ie=0;for(const Be of[3.5,7.5,11.5])for(let Ne=0;Ne<12;Ne++){const Ve=Math.round(ke+zr[Ne][0]*Be/v),lt=Math.round(be-zr[Ne][1]*Be/d);if(Ve<0||Ve>=p||lt<0||lt>=m)continue;const ct=lt*p+Ve,rt=F[ct];if(!(rt>1.8||rt>we+1))continue;let st=Ie++;const et=B[ct];for(;st>0&&T[st-1]>et;)T[st]=T[st-1],_[st]=_[st-1],st--;T[st]=et,_[st]=ct}if(Ie>=3){Ce[ge]=T[Math.min(Ie-1,Math.floor(Ie*.72))];const Be=Math.max(1,Math.ceil(Ie*.45));let Ne=0,Ve=0,lt=0,ct=0;for(let rt=0;rt<Be;rt++){const st=_[rt],et=.05+Ho(.05,.14,T[rt]);Ne+=z[st]*et,Ve+=P[st]*et,lt+=H[st]*et,ct+=et}I[ge]=Ne/ct,ne[ge]=Ve/ct,Le[ge]=lt/ct}else I[ge]=z[Y],ne[ge]=P[Y],Le[ge]=H[Y],Ce[ge]=B[Y]}}let q=new Float32Array(A),V=new Float32Array(A),K=new Float32Array(A);const Q=new Float32Array(A),ee=new Float32Array(A);for(let W=0;W<m;W++){const be=W*.5,ve=Math.floor(be),ke=be-ve,Y=Math.min(D-1,ve+1);for(let ge=0;ge<p;ge++){const we=ge*.5,Ie=Math.floor(we),Be=we-Ie,Ne=Math.min(j-1,Ie+1),Ve=ve*j+Ie,lt=ve*j+Ne,ct=Y*j+Ie,rt=Y*j+Ne,st=W*p+ge;q[st]=Tt(Tt(I[Ve],I[lt],Be),Tt(I[ct],I[rt],Be),ke),V[st]=Tt(Tt(ne[Ve],ne[lt],Be),Tt(ne[ct],ne[rt],Be),ke),K[st]=Tt(Tt(Le[Ve],Le[lt],Be),Tt(Le[ct],Le[rt],Be),ke),ee[st]=Tt(Tt(Ce[Ve],Ce[lt],Be),Tt(Ce[ct],Ce[rt],Be),ke)}}q=pa(q,p,m,1),V=pa(V,p,m,1),K=pa(K,p,m,1);for(let W=0;W<A;W++)Q[W]=Fr(q[W],V[W],K[W]);const ue=g-1,Me=b-1,xe=(W,be,ve)=>{const ke=(be-r)/x-.5,Y=(i-ve)/y-.5,ge=Math.floor(ke),we=Math.floor(Y),Ie=ke-ge,Be=Y-we,Ne=ge+1,Ve=we+1,lt=ge<0?0:ge>ue?ue:ge,ct=Ne<0?0:Ne>ue?ue:Ne,rt=we<0?0:we>Me?Me:we,st=Ve<0?0:Ve>Me?Me:Ve,et=rt*g,it=st*g,Rt=W[et+lt],Ht=W[it+lt],kt=Rt+(W[et+ct]-Rt)*Ie,Ct=Ht+(W[it+ct]-Ht)*Ie;return kt+(Ct-kt)*Be},R=new Uint8Array(A),$=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],de=[.88,1,1.14],Se=[-.5,-.25,0,.25,.5],ye=41,He=.22,Ee=20,Ue=new Float32Array(ye),qe=new Float32Array(ye),Xe=new Float32Array(ye),Te=[-2,-1.5,-1,-.5,0,.5,1,1.5,2],Ke=[2,0,4],ht=new Float64Array(9*ye),dt=new Uint8Array(9),X=[0,-1,1,-2,2],he=new Int32Array(675),ae=new Float64Array(675);{let W=0;for(let be=0;be<de.length;be++){const ve=de[be],ke=.5*ve;for(let Y=0;Y<Se.length;Y++){const ge=Se[Y]*ve;for(let we=0;we<X.length;we++,W++){const Ie=ge+X[we]*ve,Be=[Ie-ve,Ie,Ie+ve,Ie-3*ke,Ie-ke,Ie+ke,Ie+3*ke];for(let Ne=0;Ne<7;Ne++){const Ve=Be[Ne]/He+Ee,lt=Math.floor(Ve),ct=lt<0?0:lt>ye-2?ye-2:lt,rt=Ve-ct;he[W*9+Ne]=ct,ae[W*9+Ne]=rt<0?0:rt>1?1:rt}}}}}const ie=(W,be)=>{const ve=he[be];return W[ve]+(W[ve+1]-W[ve])*ae[be]},le=new Map,Pe=[],je=[],_e=new Int32Array(675);for(let W=0;W<675;W++){if(W%9>6)continue;const be=he[W]+":"+ae[W];let ve=le.get(be);ve===void 0&&(ve=Pe.length,le.set(be,ve),Pe.push(he[W]),je.push(ae[W])),_e[W]=ve}const Z=new Float64Array(Pe.length);for(let W=0;W<m;W++){const be=i-(W+.5)*d;for(let ve=0;ve<p;ve++){const ke=W*p+ve;if(E[ke]<=.005||N[ke]<=.22||U[ke]<.42)continue;let Y=B[ke];for(let Ie=-2;Ie<=2;Ie++){const Be=W+Ie;if(!(Be<0||Be>=m))for(let Ne=-2;Ne<=2;Ne++){const Ve=ve+Ne;Ve>=0&&Ve<p&&B[Be*p+Ve]<Y&&(Y=B[Be*p+Ve])}}if(U[ke]-Y<.024)continue;const ge=r+(ve+.5)*v;let we=!1;for(let Ie=0;Ie<ha.length&&!we;Ie++){const[Be,Ne]=ha[Ie],Ve=-Ne,lt=Be;dt.fill(0);for(let ct=0;ct<$.length&&!we;ct++){const rt=Ke[ct];for(let et=rt;et<rt+5;et++){if(dt[et])continue;dt[et]=1;const it=Te[et],Rt=Ve*it,Ht=lt*it,kt=et*ye;for(let Ct=0;Ct<ye;Ct++){const Nt=(Ct-Ee)*He;ht[kt+Ct]=xe(w,ge+Be*Nt+Rt,be+Ne*Nt+Ht)}}let st=-1;for(let et=0;et<ye;et++){const it=ht[rt*ye+et],Rt=ht[(rt+1)*ye+et],Ht=ht[(rt+2)*ye+et],kt=ht[(rt+3)*ye+et],Ct=ht[(rt+4)*ye+et];Ue[et]=.2*(it+Rt+Ht+kt+Ct),qe[et]=.5*(it+Rt),Xe[et]=.5*(kt+Ct),Ue[et]>st&&(st=Ue[et])}if(!(st<.43)){for(let et=0;et<Z.length;et++){const it=Pe[et];Z[et]=Ue[it]+(Ue[it+1]-Ue[it])*je[et]}for(let et=0;et<75;et++){const it=et*9,Rt=Z[_e[it]],Ht=Z[_e[it+1]],kt=Z[_e[it+2]];if(Rt<.43||Ht<.43||kt<.43||Math.max(Rt,Ht,kt)-Math.min(Rt,Ht,kt)>.21)continue;const Ct=Z[_e[it+3]],Nt=Z[_e[it+4]],Jt=Z[_e[it+5]],un=Z[_e[it+6]];if(Rt-Ct<.012||Rt-Nt<.012||Ht-Nt<.012||Ht-Jt<.012||kt-Jt<.012||kt-un<.012)continue;const Fn=ie(qe,it),sn=ie(qe,it+1),xn=ie(qe,it+2),bn=ie(qe,it+4),At=ie(qe,it+5);if(Math.min(Fn-bn,sn-bn,sn-At,xn-At)<.008)continue;const Co=ie(Xe,it),co=ie(Xe,it+1),$n=ie(Xe,it+2),Jn=ie(Xe,it+4),ut=ie(Xe,it+5);if(Math.min(Co-Jn,co-Jn,co-ut,$n-ut)>=.008){we=!0;break}}}}}we&&(R[ke]=1)}}const ce=new Uint8Array(A);for(let W=0;W<m;W++)for(let be=0;be<p;be++)if(R[W*p+be])for(let ve=-3;ve<=3;ve++){const ke=W+ve;if(!(ke<0||ke>=m))for(let Y=-3;Y<=3;Y++)Y*Y+ve*ve<=10&&be+Y>=0&&be+Y<p&&(ce[ke*p+be+Y]=1)}const G=new Uint8Array(A),J=new Uint8Array(A);for(let W=0;W<A;W++){if(ce[W]||E[W]<=.005||F[W]<.32||N[W]<=.34)continue;const be=U[W],ve=be-Q[W];be>=.48&&ve>=.085&&(G[W]=1,be>=.57&&ve>=.155&&(J[W]=1))}const fe=new Uint8Array(A),re=new Int32Array(A),O=new Uint8Array(A),pe=v*d;da(G,p,m,fe,re,W=>{if(!W.some(ke=>J[ke]))return;const{minW:be}=Ha(W,p,v,d),ve=W.length*pe;if(be>6.4||ve>115&&be>4.8)for(let ke=0;ke<W.length;ke++){const Y=W[ke],ge=U[Y]-ee[Y];ge>=.13&&(O[Y]=ge>=.18?2:1)}else for(let ke=0;ke<W.length;ke++)O[W[ke]]=2});const me=new Uint8Array(A);da(O,p,m,fe,re,W=>{if(W.some(be=>O[be]===2))for(let be=0;be<W.length;be++)me[W[be]]=1});const Fe=new Uint8Array(A);for(let W=0;W<m;W++)for(let be=0;be<p;be++)if(me[W*p+be])for(let ve=-1;ve<=1;ve++){const ke=W+ve;if(!(ke<0||ke>=m))for(let Y=-1;Y<=1;Y++){const ge=be+Y;if(ge<0||ge>=p)continue;const we=ke*p+ge;!ce[we]&&E[we]>.005&&N[we]>.28&&(Fe[we]=1)}}const Ze=new Uint8Array(g*b);for(let W=0;W<m;W++){const be=W*2*g,ve=be+g;for(let ke=0;ke<p;ke++){const Y=W*p+ke;if(!Fe[Y])continue;const ge=Math.max(.41,Q[Y]+.065),we=ke*2;w[be+we]>=ge&&(Ze[be+we]=1),w[be+we+1]>=ge&&(Ze[be+we+1]=1),w[ve+we]>=ge&&(Ze[ve+we]=1),w[ve+we+1]>=ge&&(Ze[ve+we+1]=1)}}const Qe=Sf(Ze,g,b,x,y),We=new Uint8Array(me),Ye=new Float32Array(w);for(let W=0;W<Qe.length;W++){const be=Qe[W],ve=be%g,ke=(be-ve)/g,Y=ve>>1,ge=ke>>1,we=ge*p+Y;We[we]=1;let Ie=.75;for(let Be=-2;Be<=2;Be++){const Ne=ln(ge+Be,0,m-1);for(let Ve=-2;Ve<=2;Ve++){const lt=ln(Y+Ve,0,p-1);Ie=Math.max(Ie,U[Ne*p+lt])}}for(let Be=-1;Be<=1;Be++){const Ne=ln(ke+Be,0,b-1);for(let Ve=-1;Ve<=1;Ve++){const lt=ln(ve+Ve,0,g-1),ct=Ne*g+lt;Ye[ct]<Ie&&(Ye[ct]=Ie)}}}const Ge=new Uint8Array(A);for(let W=0;W<m;W++){const be=i-(W+.5)*d;for(let ve=0;ve<p;ve++){const ke=W*p+ve;if(!We[ke])continue;const Y=r+(ve+.5)*v,ge=Q[ke];let we=!1;for(let Ie=0;Ie<ha.length&&!we;Ie++){const[Be,Ne]=ha[Ie],Ve=-Ne,lt=Be;let ct=0,rt=xe(Ye,Y,be);for(const Ct of[-.32,-.16,.16,.32]){const Nt=xe(Ye,Y+Be*Ct,be+Ne*Ct);Nt>rt&&(rt=Nt,ct=Ct)}const st=Y+Be*ct,et=be+Ne*ct,it=Math.min(xe(Ye,st-Be*.48,et-Ne*.48),xe(Ye,st-Be*.76,et-Ne*.76)),Rt=Math.min(xe(Ye,st+Be*.48,et+Ne*.48),xe(Ye,st+Be*.76,et+Ne*.76)),Ht=Math.max(.042,(rt-ge)*.58);if(Math.min(rt-it,rt-Rt)<Ht)continue;let kt=0;for(const Ct of[1,-1])for(let Nt=1;Nt<=7;Nt++){const Jt=Ct*Nt*.45,un=st+Ve*Jt,Fn=et+lt*Jt;let sn=0,xn=xe(Ye,un,Fn);for(const Jn of[-.15,.15]){const ut=xe(Ye,un+Be*Jn,Fn+Ne*Jn);ut>xn&&(xn=ut,sn=Jn)}if(Math.abs(xn-rt)>.18)break;const bn=un+Be*sn,At=Fn+Ne*sn,Co=Math.min(xe(Ye,bn-Be*.48,At-Ne*.48),xe(Ye,bn-Be*.76,At-Ne*.76)),co=Math.min(xe(Ye,bn+Be*.48,At+Ne*.48),xe(Ye,bn+Be*.76,At+Ne*.76)),$n=Math.max(.038,(xn-ge)*.54);if(Math.min(xn-Co,xn-co)<$n)break;kt++}kt*.45>=2.5&&(we=!0)}we&&(Ge[ke]=1)}}const pt=new Uint8Array(A);for(let W=0;W<A;W++)We[W]&&!Ge[W]&&!ce[W]&&(pt[W]=1);const xt=new Uint8Array(A);for(let W=0;W+1<m;W++){const be=W*p,ve=be+p;for(let ke=0;ke+1<p;ke++)pt[be+ke]&&pt[be+ke+1]&&pt[ve+ke]&&pt[ve+ke+1]&&(xt[be+ke]=xt[be+ke+1]=xt[ve+ke]=xt[ve+ke+1]=1)}const De=new Uint8Array(pt);for(let W=0;W<m;W++)for(let be=0;be<p;be++){const ve=W*p+be;if(!De[ve]||xt[ve])continue;let ke=0;for(let Y=-1;Y<=1;Y++){const ge=W+Y;if(!(ge<0||ge>=m))for(let we=-1;we<=1;we++)(we||Y)&&be+we>=0&&be+we<p&&pt[ge*p+be+we]&&ke++}ke<=1&&(De[ve]=0)}const $e=new Uint8Array(A);da(De,p,m,fe,re,W=>{if(!W.some(Y=>xt[Y])||W.length*pe<.65)return;const{minW:ve,maxL:ke}=Ha(W,p,v,d);if(!(ve<.75&&ke>2.4)&&!(ve>6.4))for(let Y=0;Y<W.length;Y++)$e[W[Y]]=1});const ft=new Uint8Array(A),wt=new Uint8Array(A);for(let W=0;W<m;W++)for(let be=0;be<p;be++)if($e[W*p+be])for(let ve=-2;ve<=2;ve++){const ke=W+ve;if(!(ke<0||ke>=m))for(let Y=-2;Y<=2;Y++){const ge=be+Y;ge<0||ge>=p||(Math.hypot(Y*v,ve*d)<=1.05&&(ft[ke*p+ge]=1),Math.abs(Y)<=1&&Math.abs(ve)<=1&&(wt[ke*p+ge]=1))}}const Pt=new Uint8Array(A),se=new Uint8Array($e),Ae=new Uint8Array(A);for(let W=0;W<A;W++)Ge[W]&&(wt[W]?ce[W]||(se[W]=1):ft[W]||(Ae[W]=1));da(Ge,p,m,fe,re,W=>{if(!W.some(ve=>wt[ve])){for(let ve=0;ve<W.length;ve++)Pt[W[ve]]=1;return}const be=[];for(let ve=0;ve<W.length;ve++)Ae[W[ve]]&&be.push(W[ve]);if(be.length>=3){const{maxL:ve}=Ha(be,p,v,d);if(ve>=2.35){for(let ke=0;ke<W.length;ke++)wt[W[ke]]||(Pt[W[ke]]=1);return}}for(let ve=0;ve<W.length;ve++)ce[W[ve]]||(se[W[ve]]=1)});const Re=new Uint8Array(A),te=Math.min(.82,Math.max(.62,Math.hypot(v,d)*.98)),ze=Math.max(1,Math.ceil(te/v)),Oe=Math.max(1,Math.ceil(te/d));for(let W=0;W<m;W++)for(let be=0;be<p;be++)if(se[W*p+be])for(let ve=-Oe;ve<=Oe;ve++){const ke=W+ve;if(!(ke<0||ke>=m))for(let Y=-ze;Y<=ze;Y++){if(Math.hypot(Y*v,ve*d)>te)continue;const ge=be+Y;if(ge<0||ge>=p)continue;const we=ke*p+ge;!ce[we]&&!Pt[we]&&(Re[we]=1)}}let Je=new Float32Array(A);for(let W=0;W<A;W++)Re[W]&&(Je[W]=1);for(let W=0;W<4;W++){Je=pa(Je,p,m,1);for(let be=0;be<A;be++)Re[be]?Je[be]=1:(ce[be]||Pt[be])&&(Je[be]=0)}const ot=new Uint8Array(A*4);for(let W=0;W<A;W++){const be=W*4,ve=Ho(0,.92,Je[W])*E[W];ot[be]=Math.round(An(q[W])*255),ot[be+1]=Math.round(An(V[W])*255),ot[be+2]=Math.round(An(K[W])*255),ot[be+3]=Math.round(An(ve)*255)}return{width:p,height:m,bounds:{west:r,east:c,south:l,north:i},dxM:v,dyM:d,data:ot}}function Lf(e,t,o,n){const{width:a,height:s,data:r}=e,c=(o-t.west)/(t.east-t.west),l=(t.north-n)/(t.north-t.south),i=An(c)*a-.5,u=An(l)*s-.5,f=Math.floor(i),h=Math.floor(u),p=i-f,m=u-h,v=ln(f,0,a-1),d=ln(f+1,0,a-1),g=ln(h,0,s-1),b=ln(h+1,0,s-1),x=(g*a+v)*4,y=(g*a+d)*4,M=(b*a+v)*4,L=(b*a+d)*4;return[0,1,2].map(w=>Tt(Tt(r[x+w],r[y+w],p),Tt(r[M+w],r[L+w],p),m)/255)}const Ei=new WeakMap;function _i(e,t,o,n,a){const s=e?.texture?.image;return JSON.stringify([s?.width,s?.height,e?.west,e?.east,e?.south,e?.north,t,o,n,a])}function Vi(e,t){const o=e?.texture?.image,n=o&&Ei.get(o);return n&&n.key===t?n.blobMap:null}function Zi(e,t,o){const n=e?.texture?.image;n&&o&&Ei.set(n,{key:t,blobMap:o})}function _a(e){const t=new io(e.data,e.width,e.height,Ri,nr);t.minFilter=fn,t.magFilter=fn,t.wrapS=aa,t.wrapT=aa,t.generateMipmaps=!1,t.flipY=!1,t.needsUpdate=!0;const{west:o,north:n,east:a,south:s}=e.bounds;return{texture:t,blobMap:e,boundsVector:new ao(o,n,1/(a-o),1/(s-n)),dispose(){t.dispose()}}}function kf(e,t,o,n){const a=n.east-n.west,s=n.north-n.south,r=a/t,c=s/o;return(l,i)=>{const u=(l-n.west)/r-.5,f=(n.north-i)/c-.5,h=Math.floor(u),p=Math.floor(f),m=u-h,v=f-p,d=ln(h,0,t-1),g=ln(h+1,0,t-1),b=ln(p,0,o-1),x=ln(p+1,0,o-1),y=(b*t+d)*4,M=(b*t+g)*4,L=(x*t+d)*4,w=(x*t+g)*4;return[0,1,2].map(S=>Tt(Tt(e[y+S],e[M+S],m),Tt(e[L+S],e[w+S],m),v)/255)}}function Wi(e){const t=e.east-e.west,o=e.north-e.south,n=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(t,o)/512))),a=Math.max(8,Math.round(t/n)),s=Math.max(8,Math.round(o/n));return{step:n,fw:a*2,fh:s*2}}function Gi(e,t,o,n){const a=e.texture.image,s=document.createElement("canvas");try{s.width=o,s.height=n;const r=s.getContext("2d",{willReadFrequently:!0});if(!r)return null;const c=e.east-e.west,l=e.north-e.south,i=t.east-t.west,u=t.north-t.south;return r.drawImage(a,(t.west-e.west)/c*a.width,(e.north-t.north)/l*a.height,i/c*a.width,u/l*a.height,0,0,o,n),r.getImageData(0,0,o,n).data}catch{return null}finally{s.width=s.height=0}}let On=null,fs=!1,Cf=0;const yo=new Map,Va=new WeakMap;function Af(e,t){if(yo.delete(e.id),Va.get(e.img)?.delete(e.key),t&&t.data&&!(t.data instanceof Uint8Array)&&(t.data=new Uint8Array(t.data)),t){Zi(e.tile,e.key,t);for(const o of[...e.waiters])o(_a(t))}e.waiters.clear()}function Oi(){On?.terminate(),On=null;const e=[...yo.values()];yo.clear();for(const t of e)Va.get(t.img)?.delete(t.key);return e}function Br(){if(On||fs)return On;try{if(typeof Worker>"u")throw Error("no worker");On=new Worker(new URL(""+new URL("siteYardWorker-D8hwxndb.js",import.meta.url).href,import.meta.url),{type:"module"}),On.onmessage=({data:e})=>{const t=yo.get(e.id);t&&Af(t,e.blobMap||null)},On.onerror=()=>{fs=!0;for(const e of Oi()){if(!e.waiters.size)continue;const t=js(e.tile,e.opts);if(t){for(const o of[...e.waiters])o(_a(t.blobMap));t.dispose()}}}}catch{fs=!0,On=null}return On}function zf(e,{hallBoxes:t=[],yardEdges:o=[],roadCast:n=[0,0]}={},a){const s={cancel(){}},r=e?.texture?.image;if(!r?.width||!r?.height||!t?.length)return s;const c=Ti(e,t,o);if(!c)return s;const l=_i(e,c,t,o,n),i={hallBoxes:t,yardEdges:o,roadCast:n};if(Vi(e,l)||r.data?.length>=r.width*r.height*4||typeof document>"u"){const d=js(e,i);return d&&a(d),s}let u=!1;const f=d=>{u?d.dispose():a(d)};if(!Br())return setTimeout(()=>{if(u)return;const d=js(e,i);d&&a(d)},0),{cancel(){u=!0}};let p=Va.get(r),m=p?.get(l);if(!m){yo.size&&[...yo.values()].every(M=>!M.waiters.size)&&Oi();const d=Br();if(!d)return s;const{step:g,fw:b,fh:x}=Wi(c),y=Gi(e,c,b,x);if(!y)return s;m={id:++Cf,img:r,tile:e,key:l,opts:i,waiters:new Set},yo.set(m.id,m),p||Va.set(r,p=new Map),p.set(l,m),d.postMessage({id:m.id,pixels:y,fw:b,fh:x,bounds:c,hallBoxes:t,yardEdges:o,roadCast:n,step:g},[y.buffer])}m.waiters.add(f);const v=m;return{cancel(){u=!0,v.waiters.delete(f)}}}function js(e,{hallBoxes:t=[],yardEdges:o=[],roadCast:n=[0,0]}={}){const a=e?.texture?.image;if(!a?.width||!a?.height||!t?.length)return null;const s=Ti(e,t,o);if(!s)return null;const r=_i(e,s,t,o,n),c=Vi(e,r);if(c)return _a(c);let l=null;if(a.data?.length>=a.width*a.height*4)l=Rr({bounds:s,hallBoxes:t,yardEdges:o,roadCast:n,sampleSrgb:(i,u)=>Lf(a,e,i,u)});else if(typeof document<"u"){const{step:i,fw:u,fh:f}=Wi(s),h=Gi(e,s,u,f);if(!h)return null;l=Rr({bounds:s,hallBoxes:t,yardEdges:o,roadCast:n,cellM:i,sampleSrgb:kf(h,u,f,s)})}return l?(Zi(e,r,l),_a(l)):null}const Pf=`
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
  // [2026-12-23 속도] 지도가 계산 뒤 늦게 붙을 때 0→1 로 0.4초 서서히 올린다(붙은 뒤엔 1 이라 결과 동일).
  if(yardBlobReady<.001||yardGround<.001)return;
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
  mapOut=blobTex.a*viewScope*min(yardBlobReady,1.);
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
`;function Ff(e,t,o){if(e?.length!==25600*4||!Array.isArray(t))return[0,0];const n=new Map;for(const c of t)if(!(!c?.points||!(c.width>=4)||c.bridge||c.tunnel||["path","footway","track","cycleway"].includes(c.roadClass)||c.surface&&!["paved","concrete","asphalt"].includes(c.surface)))for(let l=1;l<c.points.length;l++){const[i,u]=c.points[l-1],f=c.points[l][0]-i,h=c.points[l][1]-u,p=Math.min(240,Math.ceil(Math.hypot(f,h)/3));for(let m=0;m<p;m++){const v=(m+.5)/p,d=Math.floor(i+f*v-o[0]+80),g=Math.floor(o[1]-u-h*v+80);if(d<0||d>=160||g<0||g>=160)continue;const b=4*(160*g+d),x=e[b],y=e[b+1],M=e[b+2];e[b+3]!==255||y<55||y>175||Math.max(x,y,M)-Math.min(x,y,M)>36||n.set(b,[y-x,y-M])}}const a=[...n.values()];if(a.length<16)return[0,0];const[s,r]=[0,1].map(c=>a.map(l=>l[c]).sort((l,i)=>l-i)[Math.floor(a.length/2)]);return s<7||r<2||r>15||a.filter(([c,l])=>Math.abs(c-s)<=7&&Math.abs(l-r)<=5).length<a.length*.6?[0,0]:[s/255,r/255]}function rr(e,t,o){if(typeof document>"u"||!e?.texture?.image||!t?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const a=n.getContext("2d",{willReadFrequently:!0}),{west:s,north:r,east:c,south:l}=e;return a.drawImage(e.texture.image,s-o[0]+80,o[1]-r+80,c-s,r-l),Ff(a.getImageData(0,0,160,160).data,t,o)}catch{return[0,0]}finally{n.width=n.height=0}}function Rf(e,t){const o=[];for(const a of e||[]){const{a:s,b:r}=a||{};if(a?.kind!=="fence"||!s||!r||![s[0],s[1],r[0],r[1]].every(Number.isFinite))continue;const c=r[0]-s[0],l=r[1]-s[1];Math.hypot(c,l)<2||o.push([s[0],s[1],c,l])}const n=([a,s,r,c])=>Math.hypot(a+r/2-t[0],s+c/2-t[1]);return o.sort((a,s)=>n(a)-n(s)).slice(0,8)}function Bf(e,t,o,n,a){if(!(n>0))return[];const s=e.filter(m=>m.jimok==="과"&&m.points?.length>=3).map(m=>({a:m,d:nt(m,t,!0)})).filter(m=>m.d<o*o).sort((m,v)=>m.d-v.d),r=[];let c=3200;for(const{a:m}of s){const[v,d]=Di(m.points),g=Math.hypot(v,d),b=v/g,x=d/g,y=([B,U])=>B*b+U*x,M=([B,U])=>U*b-B*x,L=B=>{const U=m.points.map(B),N=Math.min(...U),F=Math.max(...U);return[(N+F)/2,(F-N)/2]},[w,S]=L(y),[k,C]=L(M),A=Math.max(1.3-S,y(t)-w-o),z=Math.min(S-1.3,y(t)-w+o),P=Math.max(1.3-C,M(t)-k-o),H=Math.min(C-1.3,M(t)-k+o);for(let B=Math.ceil(A/5);B<=z/5&&c>0;B++)for(let U=Math.ceil(P/4);U<=H/4&&c>0;U++,c--){const N=[b*(w+B*5)-x*(k+U*4),x*(w+B*5)+b*(k+U*4)],F=Math.hypot(N[0]-t[0],N[1]-t[1]);if(F>o)continue;const E=na(m.points,N,!0);!E.inside||E.min<1.69||m.holes?.some(j=>{const D=na(j,N,!0);return D.inside||D.min<1.69})||r.push({p:N,d:F,plot:m,column:B})}if(!c)break}const l=r.sort((m,v)=>m.d-v.d);if(l.length<=n)return l.map(m=>m.p);const i=[];let u=0;for(;u<l.length&&i.length<Math.floor(n/3)&&u<n*5;){const{p:m}=l[u++];(!a||a(m))&&i.push(m)}if(l.splice(0,u),!l.length)return i;const f=Math.ceil(l.length/(n-i.length)),h=new Map;for(const{plot:m,column:v,p:d}of l){h.has(m)||h.set(m,new Map);const g=h.get(m);g.has(v)||g.set(v,[]),g.get(v).push(d)}const p=[];for(const m of h.values()){const v=Array.from(m.values()).flat(),d=Math.ceil(v.length/4);for(let g=0;g<d;g++){const b=g%f;p.push({rank:b+(g+.5)/d,points:v.slice(4*g,4*g+4)})}}return i.concat(p.sort((m,v)=>m.rank-v.rank).flatMap(m=>m.points)).slice(0,n*5)}const Qi=14,Un=34,Za=135,No=1.24,Xi=e=>e/2+(e<=6?2.1:4.6);function Wa(e,t,o,n,a=8){if(!e||e.sign!==t.sign||Math.abs(t.station-e.station-Un)>.01||Math.cos(t.angle-e.angle)<.94)return;for(let r=2;r<=Un-2;r++){const c=r/Un,l=o(e.en.map((i,u)=>i+(t.en[u]-i)*c),1.14);if(!l||e.top+(t.top-e.top)*c-2.48*c*(1-c)-l.y<5)return}if(n===null)return!0;const s=new _t(0,1,0);for(let r=0;r<e.studs.length;r++){const c=e.studs[r],l=t.studs[r];let i=new _t(c[0],e.top,c[2]);for(let u=1;u<=a;u++){const f=u/a,h=new _t(c[0]+(l[0]-c[0])*f,e.top+(t.top-e.top)*f-2.48*f*(1-f),c[2]+(l[2]-c[2])*f),p=h.clone().sub(i),m=p.length(),v=new cc().setFromUnitVectors(s,p.normalize()),d=h.clone().lerp(i,.5);n.push([d.x,d.y,d.z,.032,m,.032,0,2698545,!1,v]),i=h}}return!0}const Wo=(e,t)=>e[0]-t[0]||e[1]-t[1],Vn=e=>e[0]+","+e[1],Hf=(e,t,o)=>{const n=t[0]-e[0],a=t[1]-e[1],s=o[0]-t[0],r=o[1]-t[1];return n*s+a*r>0&&Math.abs(n*r-a*s)<1e-7},Nf=Math.tan(Math.PI/8);function Is(e,t,o){const n=t[0]-e[0],a=t[1]-e[1],s=o[0]-t[0],r=o[1]-t[1],c=n*s+a*r;return c>0&&Math.abs(n*r-a*s)<=c*Nf}const Df=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(o=>!!e[o]==!!t[o]);function Ts(e){return Yi(e)}const Uf=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function jf(e,t){return!Uf.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass","service","estimated","laneMarkings","paintTwoLanes"].every(o=>e[o]===t[o])}function If(e){if(e.roads.length<2)return e;const t=new Map;if(Yi(e.roads,t,e.full?.roads),!t.size)return e;function o(a){const s=new Set,r=[];for(const c of a){const l=t.get(c);l?s.has(l)||(s.add(l),r.push(l)):r.push(c)}return r}const n={...e,roads:o(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:o(e.full.roads)}),n}function Yi(e,t,o){const n=[],a=new Map;for(const l of e){if(!l?.points?.length||!l.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const i=[];for(const f of l.points){const h=i.at(-1);(!h||Wo(h,f))&&i.push(f)}if(i.length<2)continue;const u={...l,points:i,sourceRoad:l};n.push(u);for(const f of[0,i.length-1]){const h=Vn(i[f]);a.has(h)||a.set(h,[]),a.get(h).push({row:u,i:f})}}for(const{points:l}of n)for(let i=1;i<l.length-1;i++)a.delete(Vn(l[i]));if(o&&o.length>e.length){const l=new Set(e);for(const i of o)if(!l.has(i))for(const u of i.points)a.get(Vn(u))?.some(f=>f.row.bridge)&&a.delete(Vn(u))}const s=new Map;for(const l of a.values()){if(l.length!==2)continue;const[i,u]=l;if(i.row===u.row||!Df(i.row,u.row)||t&&!jf(i.row,u.row))continue;const f=({row:h,i:p})=>h.points[p?p-1:1];Is(f(i),i.row.points[i.i],f(u))&&s.set(Vn(i.row.points[i.i]),l)}const r=new Set,c=[];for(const l of n){if(r.has(l))continue;const i=s.has(Vn(l.points[0]));if(i&&s.has(Vn(l.points.at(-1)))||t&&!i&&!s.has(Vn(l.points.at(-1))))continue;const u=[];let f=l,h=i;const p=[];for(;f&&!r.has(f);){r.add(f),u.push(f.sourceRoad);const v=h?f.points.slice().reverse():f.points;for(const g of v){const b=p.at(-1),x=p.at(-2);b&&!Wo(b,g)||(x&&Hf(x,b,g)&&Math.hypot(g[0]-x[0],g[1]-x[1])<2e3&&p.pop(),p.push(g))}const d=s.get(Vn(v.at(-1)))?.find(g=>g.row!==f);f=d?.row,h=!!d?.i}Wo(p[0],p.at(-1))>0&&p.reverse();const m={...l.sourceRoad,points:p};if(t){if(u.length>1)for(const v of u)t.set(v,m)}else c.push(m)}if(!t){for(const l of n)r.has(l)||c.push(l.sourceRoad);return c.sort((l,i)=>Wo(l.points[0],i.points[0])||Wo(l.points.at(-1),i.points.at(-1))||l.width-i.width)}}function Tf(e){if(!e.some(a=>a[8]))return new Rs;const t=new Rs(1,1,1,4,1,4),o=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let a=0;a<o.count;a++){const s=o.getX(a),r=o.getZ(a),c=Math.max(Math.abs(s),Math.abs(r));if(!c)continue;const l=Math.hypot(s,r);o.setX(a,c*s/l),o.setZ(a,c*r/l),n.getY(a)||n.setXYZ(a,s/l,0,r/l)}return t.morphAttributes.position=[o],t.morphAttributes.normal=[n],t}function qi(e,t,{e:o,s:n}){const a=o.dx*t.dz-o.dz*t.dx,s=Math.min(t.half,o.r*.88)*Math.abs(a),r=e.get(o.line)||[];for(const c of[-1,1]){const l=n+c*o.r/a,i=Math.min(1.5,.38*o.r);l<-i||l>t.length+i||r.push({c:t,side:c,at:l,half:s})}r.length&&e.set(o.line,r)}function Ef(e,t,o,n){if(!t?.length)return[];const{a,b:s,normalA:r,normalB:c,side:l,width:i}=e,u=[(a[1]-s[1])/n,(s[0]-a[0])/n],f=(x,y=u)=>x.map((M,L)=>M-l*(i/2+.15)*y[L]),h=f(a,r),p=f(s,c),[m,v]=o(h),[d,g]=o(p),b=[];for(const x of t){if(x.side!==l)continue;const{c:y,at:M,half:L}=x,w=(d-m)*y.dz-(g-v)*y.dx;if(Math.abs(w)<.76*Math.hypot(d-m,g-v)||Math.abs(w)<.01)continue;const S=((y.x-m)*y.dz-(y.z-v)*y.dx)/w,k=(m-y.x+(d-m)*S)*y.dx+(v-y.z+(g-v)*S)*y.dz;if(Math.abs(k-M)>1.6)continue;const C=S*n,A=L*n/Math.abs(w);if(C+A+1.2<0||C-A-1.2>n)continue;const z=h.map((B,U)=>B+(p[U]-B)*S),P=(p[0]-h[0])/n,H=(p[1]-h[1])/n;b.push({lo:C-A,hi:C+A,point:z,tx:P,tz:H})}return b}function _f(e,t,o){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:o.some(({lo:n,hi:a,point:s,tx:r,tz:c})=>{if(t<=n-1.2||t>=a+1.2)return!1;const l=Math.hypot(r,c);for(let i=1;i<e.points.length;i++){const[u,f]=e.points[i-1],h=e.points[i][0]-u,p=e.points[i][1]-f,m=h*c-p*r;if(!m||Math.abs(m)<.5*l*Math.hypot(h,p))continue;const v=((s[0]-u)*c-(s[1]-f)*r)/m;if(Math.abs(v-Math.max(0,Math.min(1,v)))*Math.hypot(h,p)>1.5)continue;const d=((s[0]-u)*p-(s[1]-f)*h)/m;if(Math.abs(d)<=(a-n)/2)return!0}return!1})}function Vf(e,t){const o=[];for(const{lo:a,hi:s}of e)for(const r of[a-1.2,a,s,s+1.2])r>.001&&r<t-.001&&o.push(r);function n(a){let s=0;for(const{lo:r,hi:c}of e)s=Math.max(s,1-Math.max(r-a,a-c,0)/1.2);return s}return{rows:o,depth:n}}const at=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Zf=new Set(["school","university","kindergarten","college"]),Wf=new Set(["civic","government","public","hospital","train_station"]),Gf=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Ki=new Set(["greenhouse","glasshouse"]),$i=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),ir=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Of(e){return ir.has(e?.building)||e?.useGroup==="house"}const Ji=new Set(["retail","supermarket","commercial","office","hotel"]),sa=new Set(["factory","industrial","manufacture"]),Es=new Set(["warehouse","hangar","shed"]);function el(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let o=0,n=e.length-1;o<e.length;n=o++)t=Math.max(t,Math.hypot(e[o][0]-e[n][0],e[o][1]-e[n][1]));return{area:Math.abs(cn(e))/2,span:t}}function ts(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const o=e.industrialZones||[];let n=0,a=0,s=0,r=0,c=0,l=e.shops?.length||0,i=0,u=0;for(const m of t){if(m?.size)continue;const v=m?.building,{area:d,span:g}=el(m?.points),b=Number(m?.height)||0,x=Number(m?.floors||m?.levels||m?.housingFloors)||0,y=o.length>0&&Array.isArray(m?.points)&&m.points.length>0&&o.some(M=>nt(M,m.points[0],!0)===0);(b>=16||x>=5)&&i++,m?.industrial===!0||sa.has(v)||Es.has(v)||!m?.residential&&(y||!v&&x<=3&&(!b||b<=15)&&(g>=20&&d>=240||(x===1||!x&&b>0&&b<=9.5)&&g>=18&&d>=200))&&m?.industrial!==!1?(a++,s+=d,u+=d,(m?.industrial===!0||sa.has(v))&&n++):Ki.has(v)||$i.has(v)?(r++,u+=d):ir.has(v)||m?.residential&&x>0&&x<=3?(c++,u+=d):Ji.has(v)?(l++,u+=d):(m?.residential||v==="apartments")&&(u+=d)}const h=(e.land||[]).some(m=>m?.kind==="field"||m?.kind==="wood")||e.forestLots?.length>0;return o.length>0&&a>=1||(s>=4e3||n>=3)&&(a>=3&&(a>=(c+l)*.35||s>=u*.4)||a>=2&&l<=3&&i<=2)?"industrial":(r>=1||h||t.length>=2&&t.length<30&&c>=1)&&i<=2&&l<4?"rural":t.length>=3||l>0||i>0?"urban":null}function tl(e,t,o){const n=e.points;if(!o?.length||!n||n.length<3||n.length>32||e.holes?.length||e.size||e.sign||e.useGroup&&e.useGroup!=="unknown"||e.building||e.residential||e.industrial!=null||e.floors!==1||!(t>=2&&t<=5))return null;const a=n.reduce(([r,c],[l,i])=>[r+l/n.length,c+i/n.length],[0,0]);if(!o.some(r=>nt(r,a,!0)===0&&n.every(([c,l])=>nt(r,[.8*c+.2*a[0],.8*l+.2*a[1]],!0)===0)))return null;if(n.length===4&&!e.roof&&!e.registryHeight&&!e.explicitHeight&&t<=4){const{span:r,area:c}=el(n),l=c/r;if(r>=22&&l>=4&&l<=10&&r>=3.5*l&&n.every(([i,u],f)=>{const[h,p]=n[(f+1)%4],[m,v]=n[(f+3)%4];return Math.abs((h-i)*(m-i)+(p-u)*(v-u))<.06*c}))return at.greenhouse}return at.barn}function Qf(e,t,{levels:o,area:n,span:a,district:s,inIndustrialZone:r=!1,data:c}={}){if(r||e.industrial===!0||e.building||e.residential||e.size||e.sign||e.landmark||e.levels||e.housingFloors||e.roofEvidence||e.holes?.length||e.useGroup&&e.useGroup!=="unknown"||o!==1||t<2||t>5.5||!(n>=28&&n<=200&&a>=5&&a<=22)||!e.points?.length)return!1;if(s==="rural")return!0;if(!c||s==="urban")return!1;const l=e.points.reduce(([h,p],m)=>[h+m[0]/e.points.length,p+m[1]/e.points.length],[0,0]);return(c.industrialZones||[]).some(h=>h.points?.length&&nt(h,l,!0)<25**2)||!((c.land||[]).some(h=>["field","wood"].includes(h.kind)&&h.points?.length&&nt(h,l,!0)<=55**2)||(c.forestLots||[]).some(h=>h.points?.length&&nt(h,l,!0)<=55**2))?!1:!(c.extra?[...c.buildings||[],...c.extra]:c.buildings||[]).some(h=>h!==e&&h.points?.length&&(h.industrial===!0||sa.has(h.building))&&nt(h,l,!0)<=45**2)}function Xf(e,t,{kind:o,levels:n,hall:a,district:s,area:r=0,span:c=0,inIndustrialZone:l=!1,crops:i,ruralHouse:u=!1}={}){const f=at,h=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return f.apartment;if(Ki.has(h))return f.greenhouse;if($i.has(h))return f.barn;if(Gf.has(h))return f.religious;if(Zf.has(h))return f.school;if(Wf.has(h))return f.civic;if(e.industrial===!0)return Es.has(h)?f.warehouse:sa.has(h)?f.factory:a>=32&&n===1?f.warehouse:f.factory;if(h==="apartments")return f.apartment;if(ir.has(h))return f.house;if(h==="office"||h==="hotel")return n<=4?f.shop:f.other;if(Ji.has(h))return f.shop;if(h==="other"||["office","religion","auto","other"].includes(e.useGroup))return f.other;if(e.residential)return n>=5||t>=16?f.apartment:f.house;if(!l&&n===1){const p=tl(e,t,i);if(p)return p}if(u)return f.house;if(e.industrial!==!1){if(Es.has(h))return f.warehouse;if(sa.has(h))return f.factory;if(a>0&&n===1)return a>=32?f.warehouse:f.factory}return e.size?f.other:(l||s==="industrial")&&n<=4&&t<=18&&e.industrial!==!1?(c>=30||r>=420)&&n===1?f.warehouse:f.factory:s==="rural"?n===1&&c>=17&&r>=150&&e.industrial!==!1?f.warehouse:n<=2&&t<=9?f.house:n<=4?f.shop:f.other:s==="urban"?n<=8&&t<=30?f.shop:f.other:t>=6&&t<=20&&n>=2&&n<=5&&o!==5?f.shop:f.other}const nl=new Set(["primary","secondary","tertiary"]),ol=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Yf=new Set(["asphalt","paved"]),qf=new Set(["driveway","parking_aisle","alley"]),Kf=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Ga=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Qo=e=>e!=null&&!["no","false","0"].includes(String(e));function $f(e){return e.frontage===!1?!1:(nl.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Qo(e.bridge)&&!Qo(e.tunnel)&&!e.tracktype&&!Qo(e.ramp)&&!Qo(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||ol.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function _s(e,t){const o=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(o)&&o>=.8&&o<=10?o:null}function us(e,t){const o=t>0?e.sidewalkLeft:e.sidewalkRight;return o!=null?o==="yes":e.sidewalk==null?_s(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&_s(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Jf(e){const t=[],o=new Set;for(const n of e.slice(0,650)){if(!n||o.has(n))continue;o.add(n);const a=n.points;if(!Array.isArray(a)||a.length<3||a.length>128||!a.every(Ga))continue;let s=0,r=0;for(const[i,u]of a)s+=i,r+=u;const c=Number(n.floors??n.levels??n.housingFloors)||0,l=Kf.has(n.building)||c>=3||Number(n.height)>=9;t.push([s/a.length,r/a.length,l])}return t}function e1(e){const t=[];if(!Array.isArray(e))return t;for(const o of e.slice(0,300))Ga(o?.point)&&t.push(o.point);return t}function t1({a:e,dx:t,dy:o,length:n},a,s){let r=0,c=0;for(const[l,i,u]of a){const f=l-e[0],h=i-e[1],p=f*t+h*o;if(p>=-30&&p<=n+30&&Math.abs(t*h-o*f)<=60){if(++r>=3)return!0;u&&c++}}return!!(r>=2&&(c>=1||s.some(([l,i])=>{const u=l-e[0],f=i-e[1],h=u*t+f*o;return h>=-25&&h<=n+25&&Math.abs(t*f-o*u)<=48})))}function n1({line:e,a:t,dx:o,dy:n,length:a},s,r){if(e.roadClass!=="minor"||e.width<5.5||e.lanes===1||e.highway==="living_street"||e.subclass==="living_street"||qf.has(e.service)||e.surface&&!Yf.has(e.surface)||s.length<6)return!1;let c=0,l=0,i=0;for(const[u,f,h]of s){const p=u-t[0],m=f-t[1],v=p*o+m*n,d=Math.abs(o*m-n*p);v>=-25&&v<=a+25&&d<=55&&(c++,h&&i++,v>=-18&&v<=a+18&&d<=36&&l++)}return!!(s.length>=10&&c>=6&&l>=3||c>=4&&l>=2&&(i>=2||r.some(([u,f])=>{const h=u-t[0],p=f-t[1],m=h*o+p*n;return m>=-25&&m<=a+25&&Math.abs(o*p-n*h)<=45})))}function o1(e,t){const{line:o,a:n,dx:a,dy:s,length:r}=e;let c=0,l;for(const i of t){if(i.line===o||!(i.oneway||e.oneway)||Math.abs(i.dx*a+i.dy*s)<.94)continue;const u=i.a[0]-n[0],f=i.a[1]-n[1],h=u*a+f*s,p=h+i.length*(i.dx*a+i.dy*s),m=Math.max(0,Math.min(h,p)),v=Math.min(r,Math.max(h,p));if(v<=m)continue;const d=v-m<Math.min(4,.6*r,.6*i.length);if(d&&(e.explicit||i.explicit||!e.oneway||!i.oneway))continue;const g=((m+v)*.5-h)/(p-h),b=a*f-s*u+g*i.length*(a*i.dy-s*i.dx),x=(o.width+i.line.width)*.5;if(Math.abs(b)<x*.55||Math.abs(b)>x+10)continue;const y=b>0?1:2;if(d){const M=l;if(l={q:i,side:y,span:v-m},!M||M.side!==y||M.q.line!==i.line||M.q.index+1!==i.index||M.q.dx*i.dx+M.q.dy*i.dy<1-1e-8||Math.abs(i.dx*a+i.dy*s)<1-1e-8||M.span+v-m<r-1e-8)continue}c|=y}return c}function a1(e,t,o){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const a=(e.dx*t.dy-e.dy*t.dx)/(1+n),s=o*a;(n<.5?(Math.abs(o)+t.edge.width/2)*Math.abs(a):Math.abs(s))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*s,t.edge.a[1]+t.dy*s])}function s1(e){if(!Array.isArray(e?.roads))return[];const t=[...Array.isArray(e.full?.buildings)?e.full.buildings:Array.isArray(e.buildings)?e.buildings:[],...Array.isArray(e.extra)?e.extra:[]],o=Jf(t),n=e1(e.shops),a=ts(e)==="urban",s=[],r=[];let c=2048;const l=[],i=[];for(const f of e.roads.slice(0,650)){if(!f||!$f(f)||!Array.isArray(f.points))continue;const h=us(f,1),p=us(f,-1),m=h!==null||p!==null;(h||p?l:i).push({line:f,explicit:m})}for(const{line:f,explicit:h}of l.concat(i).slice(0,130)){const p=Qo(f.oneway)||f.paintFlow==="one-way";for(let m=1;m<f.points.length&&c>0&&s.length<768;m++,c--){const v=f.points[m-1],d=f.points[m];if(!Ga(v)||!Ga(d))continue;const g=d[0]-v[0],b=d[1]-v[1],x=Math.hypot(g,b);x>=.05&&s.push({line:f,explicit:h,oneway:p,index:m,a:v,b:d,dx:g/x,dy:b/x,length:x})}}s.sort((f,h)=>Number(h.explicit)-Number(f.explicit));const u=new Map;for(const f of s){const{line:h,a:p,b:m,dx:v,dy:d,explicit:g}=f,b=h.lanes>=4&&h.width>=10&&(ol.has(h.surface)||!h.surface&&a),x=nl.has(h.roadClass)&&h.width>=5&&(b||a&&t1(f,o,n)),y=a&&n1(f,o,n);if(!g&&!x&&!y)continue;const M=o1(f,s),L=h.width>=10||h.lanes>=4?2.4:!g&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const w of[1,-1]){if(M&(w>0?1:2)||us(h,w)===!1)continue;const S=_s(h,w)??L,k=w*(h.width*.5+S*.5+.15),C=([P,H])=>[P-d*k,H+v*k],A={a:C(p),b:C(m),width:S,owner:h,side:w},z=u.get(w);if(z?.line===h&&a1(z,{...f,edge:A},k),u.set(w,{...f,edge:A}),r.push(A),r.length===384)return r}}return r}const Hr=e=>Number.isFinite(e)&&Math.abs(e)<=an+.01,r1=e=>Array.isArray(e)&&e.length===2&&Hr(e[0])&&Hr(e[1]),lr=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(r1),hs=e=>lr(e,3)&&Math.abs(cn(e))>2,ds=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Oa=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Vs=(e,t,o)=>[e[0]+(t[0]-e[0])*o,e[1]+(t[1]-e[1])*o];function i1({latitude:e,longitude:t}={}){const o=[[0,-an],[0,an],[1,-an],[1,an]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,a=2**14,s=2*Math.PI*6378137*Math.cos(n)/a,r=(t+180)*a/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*a/2;o.push([0,(Math.round(r)-r)*s],[1,(c-Math.round(c))*s])}return(n,a)=>o.some(([s,r])=>Math.abs(n[s]-r)<.05&&Math.abs(a[s]-r)<.05)}function Na(e,t,o,n){const a=Oa(t,o);if(a<2)return!1;const s=(o[0]-t[0])/a,r=(o[1]-t[1])/a,c=f=>(f[0]-t[0])*s+(f[1]-t[1])*r,l=f=>(f[0]-t[0])*r-(f[1]-t[1])*s,i=c(e.a),u=c(e.b);return Math.min(i,u)>=-1.5&&Math.max(i,u)<=a+1.5&&Math.abs(i-u)>=.96*Oa(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function l1(e,t,o,n){const a=e.full?.roads||e.roads;if(!Array.isArray(a)||a.length>650||e.missing||e.gaps?.length)return;let s=4e5;for(const r of t){if(!["wall","fence"].includes(r.kind))continue;const c=Vs(r.a,r.b,.5);for(const l of o){const i=l.points;if(s-=i.length,s<0)return;if(l.holes?.length||!i.some((h,p)=>{const m=i[(p+1)%i.length];return!n(h,m)&&Na(r,h,m,8)}))continue;const u=nt(l,c,!0);if(u<.25||u>64)continue;a.every(h=>!lr(h?.points,2)||(s-=h.points.length,s<0)?!1:nt(h,c,!1)>(Math.sqrt(u)+(h.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function c1(e){const t=[],o=i1(e?.origin||{}),n=new Set;let a=1600;function s(i,u,f,h=!1,p,m=!1,v=!1,d){const g=Oa(i,u);if(g<.5||g>a||t.length>=160||o(i,u))return;const b=[i,u].map(x=>x.map(y=>Math.round(y*10)).join(",")).sort().join("/");n.has(b)||(n.add(b),a-=g,t.push({a:i.slice(),b:u.slice(),kind:f,...["wall","fence","block","retaining"].includes(f)&&Number.isFinite(p)&&p>=.4&&p<=6?{height:p}:{},...f==="fence"&&m?{agri:!0}:{},...f==="retaining"&&v?{stone:!0}:{},...f==="retaining"&&d?.roadRetaining&&Array.isArray(d.lowSide)&&d.lowSide.length===2&&d.lowSide.every(Number.isFinite)?{roadRetaining:!0,roadDrain:d.roadDrain===!0,lowSide:d.lowSide}:{},...h?{residential:!0}:{}}))}e:for(const i of ds(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(i?.kind)||!lr(i.points,2)))for(let u=1;u<i.points.length;u++){if(i.inferred){const f=i.points[u-1],h=i.points[u];if(o(f,h)||t.some(p=>Na(p,f,h,1.6)||Na({a:f,b:h},p.a,p.b,1.6)))continue}if(s(i.points[u-1],i.points[u],i.kind,!1,i.height,i.agri,i.stone,i),t.length>=160||a<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=ds(e.buildings,650).filter(i=>{if(!i?.residential||typeof i.sign!="string"||!i.sign.trim()||!hs(i.points))return!1;const u=i.housingFloors??i.levels;return u!=null&&(!Number.isInteger(u)||u<6||u>200)?!1:(u>=6||Number.isFinite(i.height)&&i.height>=18)&&Math.abs(cn(i.points))>=240});if(!r.length)return t;if(!e.estates?.length)return l1(e,t,r,o),t;const c=t.filter(i=>["wall","fence"].includes(i.kind));let l=5e5;for(const i of ds(e.estates,20)){if(!hs(i?.points)||i.kind&&!["estate","residential"].includes(i.kind))continue;const{points:u,holes:f=[]}=i;if(!Array.isArray(f)||f.length>16||!f.every(hs))continue;const h=f.reduce((m,v)=>m+v.length,u.length),p=m=>(l-=h,l>=0&&nt(i,m,!0)===0);if(!r.some(m=>m.points.every(p))){if(l<0)break;continue}for(let m=0;m<u.length;m++){const v=u[m],d=u[(m+1)%u.length],g=Oa(v,d);if(o(v,d))continue;for(const S of c)!S.residential&&Na(S,v,d,1.5)&&(S.residential=!0);if(g<6||t.length>=160||a<.5)continue;const b=(d[0]-v[0])/g,x=(d[1]-v[1])/g,y=S=>(S[0]-v[0])*b+(S[1]-v[1])*x,M=S=>Math.abs((S[0]-v[0])*x-(S[1]-v[1])*b)<1.5;if(t.some(S=>M(S.a)&&M(S.b)&&Math.min(y(S.a),y(S.b))<g&&Math.max(y(S.a),y(S.b))>0))continue;const L=Math.ceil(g/32),w=Math.min(3,g*.2)/g;for(let S=0;S<L&&(s(Vs(v,d,S/L+w),Vs(v,d,(S+1)/L-w),"hedge",!0),!(t.length>=160||a<.5));S++);}}return t}const f1=new Set(["primary","secondary","tertiary","trunk","minor","service"]),Nr=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),Zs=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3);function al(e,t,o,n,a,s){const r=s*s;for(const c of e){const l=c.b[0]-c.a[0],i=c.b[1]-c.a[1],u=Math.hypot(l,i);if(u<.4||Math.abs((l*n+i*a)/u)<.85)continue;const f=Math.max(0,Math.min(1,((t-c.a[0])*l+(o-c.a[1])*i)/(u*u))),h=c.a[0]+l*f-t,p=c.a[1]+i*f-o;if(h*h+p*p<=r)return!0}return!1}function sl(e,t,o,n,a){for(const s of e){if(s.owner!==t||s.side!==o)continue;const r=s.b[0]-s.a[0],c=s.b[1]-s.a[1],l=r*r+c*c;if(l<.01)continue;const i=((n-s.a[0])*r+(a-s.a[1])*c)/l;if(i>=-.05&&i<=1.05)return s.width||2}return 0}function u1(e){if(!e.every(Zs))return null;const t=[0];for(let r=1;r<e.length;r++)t.push(t.at(-1)+Math.hypot(e[r][0]-e[r-1][0],e[r][1]-e[r-1][1]));const o=t.at(-1),n=r=>{r=Math.max(0,Math.min(o,r));let c=0,l=t.length-1;for(;l-c>1;){const h=c+l>>1;t[h]<=r?c=h:l=h}const i=e[c],u=e[l],f=(r-t[c])/(t[l]-t[c]||1);return[i[0]+(u[0]-i[0])*f,i[1]+(u[1]-i[1])*f]};return{length:o,at:n,tangent:(r,c=2)=>{const l=n(r-c),i=n(r+c),u=Math.hypot(i[0]-l[0],i[1]-l[1]);return u>.1?[(i[0]-l[0])/u,(i[1]-l[1])/u]:null},outer:r=>{if(r<6||o-r<6)return 0;const c=n(r-18),l=n(r),i=n(r+18),u=l[0]-c[0],f=l[1]-c[1],h=i[0]-l[0],p=i[1]-l[1],m=Math.atan2(u*p-f*h,u*h+f*p);return Math.abs(m)>=.14?m>0?-1:1:0}}}function h1(e,t,o,n,a,s){const r=t.resolution;if(!Number.isFinite(r)||r<=0||r>45||t.partial||!s||e.service||e.roadClass==="service"||e.subclass==="living_street")return[];const c=r<=2.5,l=u1(e.points);if(!l||l.length<14)return[];const{length:i,at:u,tangent:f,outer:h}=l,p=e.width*.5,m=Math.max(1,Math.ceil(i/5)),v=[];for(let d=0;d<m&&v.length<s&&a>=3.2;d++){const g=i*d/m,b=i*(d+1)/m,x=(g+b)*.5,y=h(x);if(!y||b-g<3.2)continue;const M=u(x),L=f(x);if(!L||Math.max(Math.abs(M[0]),Math.abs(M[1]))>an-4||sl(o,e,y,...M)>0)continue;const w=-L[1]*y,S=L[0]*y,k=T=>{const _=M[0]+w*(p+T),q=M[1]+S*(p+T);return(t.edgeWeight?.(_,q)??1)<.95?NaN:t.elevation(_,q)},C=k(-1.5),A=k(0),z=k(4.5),P=k(9),H=k(Math.max(12,Math.min(32,r*.8)));if(![C,A,z,P,H].every(Number.isFinite))continue;const B=A-z,U=A-P,N=A-H,F=Math.abs(C-A)/1.5,E=B/4.5;if(B<(c?.65:1.2)||U<(c?2:3)||N<(c?2:5)||H>P+.7||E<Math.max(.14,F*1.5+.035))continue;const j=[M[0]+w*(p+.36),M[1]+S*(p+.36)];if(al(n,...j,...L,2.4))continue;const D=T=>{const _=u(T),q=f(T);return q?[_[0]-q[1]*y*(p+.36),_[1]+q[0]*y*(p+.36)]:null},I=D(g),ne=D(b);if(!I||!ne)continue;const Le=Math.hypot(I[0]-ne[0],I[1]-ne[1]),Ce=[(I[0]+ne[0])*.5,(I[1]+ne[1])*.5];Le<3.2||Le>a||[I,Ce,ne].some(T=>nt(e,T,!1)<(p+.15)**2)||(a-=Le,v.push({a:I,b:ne,kind:"guardrail",width:.16,height:.83,owner:e}))}return v}function d1(e,t,o=[],n=[]){const a=t?.elevation;if(typeof a!="function"||!Array.isArray(e?.roads))return[];const s=[],r=Number.isFinite(t.resolution)&&t.resolution<=2.5&&!t.partial;let c=1400;for(const l of e.roads.slice(0,160)){if(s.length>=96||c<4)break;if(!l||l.bridge||l.tunnel||!f1.has(l.roadClass)||Nr.has(l.highway)||Nr.has(l.subclass))continue;const i=Number(l.width);if(!Number.isFinite(i)||i<3.5||i>40||!Array.isArray(l.points)||l.points.length<2)continue;const u=i*.5;for(let h=1;r&&h<l.points.length&&s.length<96&&c>=4;h++){const p=l.points[h-1],m=l.points[h];if(!Zs(p)||!Zs(m))continue;const v=m[0]-p[0],d=m[1]-p[1],g=Math.hypot(v,d);if(g<3.5)continue;const b=v/g,x=d/g,y=Math.max(1,Math.ceil(g/6));for(const M of[1,-1]){const L=-x*M,w=b*M,S=[];for(let k=0;k<y;k++){const C=k/y,A=(k+1)/y,z=(C+A)*.5,P=p[0]+v*z,H=p[1]+d*z;if(Math.max(Math.abs(P),Math.abs(H))>an-4)continue;const B=sl(o,l,M,P,H),U=a(P+L*u,H+w*u),N=a(P+L*(u+B+4.5),H+w*(u+B+4.5)),F=a(P+L*(u+B+9),H+w*(u+B+9));if(![U,N,F].every(Number.isFinite))continue;const E=F-U;let j=null,D=0,I=0,ne=!1,Le=!1;if(r&&E>=.65){const q=xe=>a(P+L*(u+B+xe),H+w*(u+B+xe)),V=q(-1.3),K=q(.25),Q=q(2.2),ee=q(4),ue=Q-K,Me=Math.max(.28,.2*ue);[V,K,Q,ee].every(Number.isFinite)&&ue>=.65&&Math.abs(K-V)<=.32&&Math.abs(ee-Q)<=Me&&Math.abs(F-Q)<=Me&&(j="retaining",ne=!0,Le=B===0&&l.estimated!==!0,D=u+B+.95,I=Math.min(4.2,Math.round(ue*20)/20))}if(!j)continue;const Ce=P+L*D,T=H+w*D;if(al(n,Ce,T,b,x,2.4))continue;const _=S[S.length-1];_&&_.kind===j&&Math.abs(_.offsetDist-D)<.35&&Math.abs(_.t1-C)<1e-6?(_.t1=A,_.height=Math.max(_.height,I)):S.push({t0:C,t1:A,kind:j,offsetDist:D,height:I,roadRetaining:ne,roadDrain:Le})}for(const k of S){if(s.length>=96||c<4)break;const C=(k.t1-k.t0)*g;if(C<4)continue;const A=Math.min(C,c),z=k.t0+A/g,P=[p[0]+v*k.t0+L*k.offsetDist,p[1]+d*k.t0+w*k.offsetDist],H=[p[0]+v*z+L*k.offsetDist,p[1]+d*z+w*k.offsetDist];c-=A,s.push({a:P,b:H,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,...k.roadRetaining?{roadRetaining:!0,roadDrain:k.roadDrain,lowSide:[-L,-w]}:{},owner:l})}}}const f=h1(l,t,o,n,c,96-s.length);for(const h of f)c-=Math.hypot(h.a[0]-h.b[0],h.a[1]-h.b[1]),s.push(h)}return s}function rl(e,t,o,n,a=[0,0],s,r=null,c=null){const l=s1(e),i=c1(e),u=[],f=r?d1(e,r,l,i):[];if(!l.length&&!i.length&&!f.length&&!(c&&e.walkFronts?.length))return u;const h=(k,C)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(C/2+.15):0,p=l.reduce((k,C)=>Math.max(k,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),m=new Map,v=k=>Math.floor(k/14),d=e.full||e;let g=42e3,b=12e5;function x(k,C,A=!1,z=!1,P=!1,H=!1){const B=k.points;if(!B?.length)return;let U=1/0,N=1/0,F=-1/0,E=-1/0;for(const[I,ne]of B)U=Math.min(U,I),F=Math.max(F,I),N=Math.min(N,ne),E=Math.max(E,ne);const j=C+p,D={row:k,r:C,closed:A,gate:z,building:P,road:H,cost:B.length+(k.holes||[]).reduce((I,ne)=>I+ne.length,0)};for(let I=v(U-j);I<=v(F+j);I++)for(let ne=v(N-j);ne<=v(E+j);ne++){if(--g<0)return;const Le=I*100+ne;m.has(Le)||m.set(Le,[]),m.get(Le).push(D)}}for(const k of d.roads||[])k.bridge||x(k,Math.min(20,k.width/2||2.5)+.33,!1,!1,!1,!0);for(const k of d.buildings||[])x(k,.32,!0,!1,!0);for(const k of e.extra||[])x(k,.32,!0,!1,!0);for(const k of d.land||[])["water","beach"].includes(k.kind)&&x(k,.3,!0);for(const k of e.gates||[])x({points:[k]},2.5,!1,!0);const y=new Set;for(const k of e.roads||[])!k.bridge&&nt(k,a,!1)<(k.width/2)**2&&y.add(k);const M=(k,C,A,z,P,H=!1,B="walk",U=C)=>{const[N,F]=t(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+C>an||tr(e,k)||!y.has(A)&&Math.abs(N)<o/2+C+1&&Math.abs(F)<n/2+C+1)return!1;const E=B==="guardrail"||B==="retaining";for(const{row:j,r:D,closed:I,gate:ne,building:Le,road:Ce,cost:T}of m.get(v(k[0])*100+v(k[1]))||[]){if(j===A||ne&&B==="walk"||H&&Le)continue;if((b-=T)<0)return!1;const _=ne?(j.points[0][0]-k[0])**2+(j.points[0][1]-k[1])**2:nt(j,k,I),q=E&&Ce?Math.max(.5,D-.33+U+.08):D+C;if(_<q*q&&!(P.length&&_f(j,z,P)))return!1}return!0},L=(k,C,A,z,P,H,B,U)=>{if(M(k,C,H,B,U))return A;if(!M(k,C,H,B,U,!0))return 0;const N=k[0]-z*(A*.5+.15),F=k[1]-P*(A*.5+.15),E=(m.get(v(k[0])*100+v(k[1]))||[]).filter(D=>D.building);for(const D of E)if((b-=D.cost)<0||nt(D.row,[N,F],!0)<.22*.22)return 0;const j=[A,1.5,1.15,.85].filter((D,I,ne)=>D<=A&&(I===0||ne[I-1]-D>.05));e:for(const D of j){const I=(D+.15)*.5,ne=N+z*I,Le=F+P*I;for(const Ce of E){if((b-=Ce.cost)<0)return 0;if(nt(Ce.row,[ne,Le],!0)<(I+.12)**2)continue e}return D}return 0};let w=9e3;function S(k){const{a:C,b:A,owner:z,kind:P="walk",residential:H,side:B,normalA:U,normalB:N}=k,F=k.width??(P==="hedge"?.76:H?.5:.24),E=A[0]-C[0],j=A[1]-C[1],D=Math.hypot(E,j);if(!(D>.05))return;const I=Math.ceil(D/1.25),ne=xe=>[C[0]+E*xe/I,C[1]+j*xe/I],Le=P==="walk"?-j/D*(B||1):0,Ce=P==="walk"?E/D*(B||1):0,T=P==="walk"&&z?Ef(k,s?.get(z),t,D):[],_=Math.hypot(F/2,D/(2*I)),q=h(U,F),V=h(N,F),K=q&&!M(C,q,z,0,T,!1,P,F/2),Q=V&&!M(A,V,z,D,T,!1,P,F/2);let ee=-1,ue=F,Me=!0;for(let xe=0;xe<=I;xe++){if(--w<0||b<0||g<0||u.length>=420)return;const $=xe<I&&!(xe===0&&K)&&!(xe===I-1&&Q)?P==="walk"?L(ne(xe+.5),_,F,Le,Ce,z,(xe+.5)*D/I,T):M(ne(xe+.5),_,z,(xe+.5)*D/I,T,!1,P,F/2)?F:0:0;if($>0){if(ee<0?(ee=xe,ue=$,Me=!!k.roadDrain):$<ue&&(ue=$),Me&&k.lowSide){const de=ne(xe+.5),Se=[de[0]+.5*k.lowSide[0],de[1]+.5*k.lowSide[1]];Me=M(Se,.3,z,(xe+.5)*D/I,[],!1,"retaining",.22)}}else if(ee>=0){if((xe-ee)*D/I>=Math.min(D,P==="retaining"?4.8:P==="guardrail"?3.2:P==="walk"?1.6:.8)){const de={a:ne(ee),b:ne(xe),kind:P,width:F,...k.height!=null?{height:k.height}:{},...k.agri?{agri:!0}:{},...k.stone?{stone:!0}:{},...k.roadRetaining?{roadRetaining:!0,roadDrain:Me,lowSide:k.lowSide}:{},residential:H,side:B,dropA:ee>0,dropB:xe<I,...P==="walk"&&ue<F-1e-6?{backLimit:ue-F*.5}:{},normalA:ee===0?U:null,normalB:xe===I?N:null},Se=ee*D/I;if(T.length&&(de.bands=T.filter(ye=>ye.hi+1.2>Se&&ye.lo-1.2<xe*D/I).map(ye=>({lo:ye.lo-Se,hi:ye.hi-Se}))),P==="walk"&&(de.normalA||de.normalB)){const ye=qe=>qe?(E*qe[0]+j*qe[1])/D:0,He=B*(ye(de.normalB)-ye(de.normalA)),Ee=(xe-ee)*D/I,Ue=de.backLimit??F/2;Ee+Math.min((-F/2-.15)*He,Ue*He)>.001?u.push(de):He<0&&de.dropA!==de.dropB&&!de.bands?.length&&(de.backLimit=Math.min(Ue,(Ee-.02)/-He),u.push(de))}else u.push(de)}ee=-1,ue=F}}}for(const k of l)S(k);for(const{a:k,b:C,width:A}of u)x({points:[k,C]},A/2);for(const k of i)S(k);for(const k of f)S(k);if(c&&e.walkFronts?.length){const k=u.length;for(const C of u)C.kind!=="walk"&&x({points:[C.a,C.b]},C.width/2+.25);for(const C of e.walkFronts)S(C);for(const C of u.splice(k))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&c.push(C)}return u}const ps=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function Dr(e,t){const o=[],n=new Map;for(const s of e){const r=s.width/2;if(!(r>=1.25))continue;let c=0;for(let l=1;l<s.points.length;l++){const[i,u]=s.points[l-1],[f,h]=s.points[l],p=Math.hypot(f-i,h-u);p<.01||(o.push({line:s,x:i,z:u,u:f,v:h,start:c,length:p,r,dx:(f-i)/p,dz:(h-u)/p,left:Math.min(i,f)-r,right:Math.max(i,f)+r,low:Math.min(u,h)-r,high:Math.max(u,h)+r}),c+=p)}}function a(s,r,c,l,i){const u=s.r>=ps(s.line);if(!u&&!(t&&s.r>=1.5))return;const f=s.start+Math.max(0,Math.min(r,s.length)),h=(c.r+s.r*i+.55)/l,p=Math.min(18,h);let m=f-p,v=f+p;if(t&&s.r>=1.5){const g=t.get(s.line)||[];g.push([m,v]),t.set(s.line,g)}if(!u)return;const d=n.get(s.line)||[];if(h>18){let g=Math.max(-r,-h),b=Math.min(s.length-r,h);const x=s.dx*c.dx+s.dz*c.dz;if(Math.abs(x)>1e-8){const y=(s.x+r*s.dx-c.x)*c.dx+(s.z+r*s.dz-c.z)*c.dz,M=s.r*l+.55,L=(-M-y)/x,w=(c.length+M-y)/x,S=(-.55-y)*x,k=(c.length+.55-y)*x,C=(c.r+.55)*l;g=Math.max(g,Math.min(L,w),Math.min(S,k)-C),b=Math.min(b,Math.max(L,w),Math.max(S,k)+C)}b>g&&(m=Math.min(m,s.start+r+g),v=Math.max(v,s.start+r+b))}d.push([m,v]),n.set(s.line,d)}o.sort((s,r)=>s.left-r.left);for(let s=0;s<o.length;s++){const r=o[s];for(let c=s+1;c<o.length&&o[c].left<=r.right;c++){const l=o[c];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<ps(r.line)&&l.r<ps(l.line)&&!t||r.line.bridge===!0!=(l.line.bridge===!0))continue;const i=r.dx*l.dz-r.dz*l.dx,u=Math.abs(i);if(u<.14)continue;const f=l.x-r.x,h=l.z-r.z,p=(f*l.dz-h*l.dx)/i,m=(f*r.dz-h*r.dx)/i,v=l.r+(r.line.roadClass&&l.line.roadClass?1.2:0),d=r.r+(r.line.roadClass&&l.line.roadClass?1.2:0);if(p<-v||p>r.length+v||m<-d||m>l.length+d)continue;const g=Math.abs(r.dx*l.dx+r.dz*l.dz);a(r,p,l,u,g),a(l,m,r,u,g)}}for(const s of n.values())s.sort((r,c)=>r[0]-c[0]);return n}const Ws=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),p1=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function m1(e,t){if(!Array.isArray(e)||e.length<2)return e;const o=[];for(const s of e){const r=(s?.width||0)/2;if(!(!s||s.bridge===!0||Ws.has(s.roadClass)||!(r>=1.25)||!Array.isArray(s.points)||s.points.length<2))for(let c=1;c<s.points.length;c++){const[l,i]=s.points[c-1],[u,f]=s.points[c],h=Math.hypot(u-l,f-i);h<.05||o.push({line:s,x:l,y:i,dx:(u-l)/h,dy:(f-i)/h,len:h,r})}}if(!o.length)return e;let n=!1;const a=e.map(s=>{const r=s?.points,c=(s?.width||0)/2;if(!s?.roadClass||s.bridge===!0||Ws.has(s.roadClass)||!(c>=1.25)||!Array.isArray(r)||r.length<2)return s;let l=null;for(const u of[0,r.length-1]){const f=r[u],h=r[u===0?1:u-1],p=f[0]-h[0],m=f[1]-h[1],v=Math.hypot(p,m);if(v<.05)continue;const d=p/v,g=m/v;let b=!1,x=null,y=1/0;for(const M of o){if(M.line===s)continue;const L=Math.max(0,Math.min(M.len,(f[0]-M.x)*M.dx+(f[1]-M.y)*M.dy)),w=M.x+M.dx*L,S=M.y+M.dy*L,k=Math.hypot(w-f[0],S-f[1]);if(k<=.05){b=!0;break}if(k>M.r+1.8)continue;const C=d*M.dy-g*M.dx;if(Math.abs(C)<.24)continue;const z=M.x-f[0],P=M.y-f[1],H=(z*M.dy-P*M.dx)/C,B=(z*g-P*d)/C,U=M.r+Math.max(2.4,c*.8);if(H<=0||H>U||B<-.8||B>M.len+.8)continue;const N=Math.max(0,Math.min(M.len,B)),F=H+Math.abs(B-N);F<y&&(y=F,x=[M.x+M.dx*N,M.y+M.dy*N])}!b&&x&&(l??=r.map(M=>[M[0],M[1]]),l[u]=x)}if(!l)return s;n=!0;const i={...s,points:l};return t?.set(s,i),i});return n?a:e}function g1(e,t){if(!Array.isArray(e)||e.length<2)return[];const o=[];for(const c of e){const l=(c?.width||0)/2;if(!c?.roadClass||c.bridge===!0||Ws.has(c.roadClass)||p1.has(c.surface)||/^grade[2-5]$/.test(c.tracktype)||!(l>=1.5)||!Array.isArray(c.points)||c.points.length<2)continue;const i=c.points.map(t);for(let u=1;u<i.length;u++){const[f,h]=i[u-1],[p,m]=i[u],v=Math.hypot(p-f,m-h);v>=1.2&&o.push({line:c,x:f,z:h,u:p,v:m,len:v,r:l,dx:(p-f)/v,dz:(m-h)/v})}}if(o.length<2)return[];const n=new Map,a=72;let s=null;for(let c=0;c<o.length;c++){const l=o[c];for(let i=c+1;i<o.length;i++){const u=o[i];if(l.line===u.line)continue;const f=l.dx*u.dz-l.dz*u.dx;if(Math.abs(f)<.32)continue;const p=u.x-l.x,m=u.z-l.z,v=(p*u.dz-m*u.dx)/f,d=(p*l.dz-m*l.dx)/f;if(v<-u.r*.6||v>l.len+u.r*.6||d<-l.r*.6||d>u.len+l.r*.6)continue;const g=l.x+l.dx*Math.max(0,Math.min(l.len,v)),b=l.z+l.dz*Math.max(0,Math.min(l.len,v)),x=g*g+b*b;if(s&&x>s.distance)continue;const y=Math.round(g*2)+":"+Math.round(b*2);let M=n.get(y);const L=[];if(v>1.4&&L.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:v}),l.len-v>1.4&&L.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-v}),d>1.4&&L.push({line:u.line,dx:-u.dx,dz:-u.dz,r:u.r,avail:d}),u.len-d>1.4&&L.push({line:u.line,dx:u.dx,dz:u.dz,r:u.r,avail:u.len-d}),!(L.length<2)){for(const w of L)w.ang=Math.atan2(w.dz,w.dx);L.sort((w,S)=>w.ang-S.ang);for(let w=0;w<L.length;w++){const S=L[w],k=L[(w+1)%L.length];if(S.line===k.line)continue;let C=k.ang-S.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const A=Math.round(S.ang*20)+":"+Math.round(k.ang*20);if(M?.corners.has(A))continue;const z=Math.sin(C),P=Math.cos(C),H=(k.r+S.r*P)/z,B=(S.r+k.r*P)/z,U=Math.min(4.6,Math.max(1.8,Math.min(S.r,k.r)*.9)),N=U/Math.tan(C/2);if(H+N>S.avail+1.2||B+N>k.avail+1.2)continue;if(!M&&(M={centre:y,distance:x,corners:new Map},n.set(y,M),n.size>a&&(n.delete(s.centre),s=null),n.size===a))for(const xe of n.values())(!s||xe.distance>s.distance)&&(s=xe);const F=[-S.dz,S.dx],E=g+S.dx*H+F[0]*S.r,j=b+S.dz*H+F[1]*S.r,D=E+S.dx*N,I=j+S.dz*N,ne=E+k.dx*N,Le=j+k.dz*N,Ce=D+F[0]*U,T=I+F[1]*U,_=Math.atan2(I-T,D-Ce);let q=Math.atan2(Le-T,ne-Ce)-_;for(;q>Math.PI;)q-=Math.PI*2;for(;q<-Math.PI;)q+=Math.PI*2;const V=4,K=[];for(let xe=0;xe<=V;xe++){const R=_+q*xe/V;K.push([Ce+Math.cos(R)*U,T+Math.sin(R)*U])}const Q=E+(g-E)*.12,ee=j+(b-j)*.12,ue=S.r<=k.r?S.line:k.line,Me=[];for(let xe=0;xe<V;xe++)Me.push([[Q,.1192,ee],[K[xe][0],.1192,K[xe][1]],[K[xe+1][0],.1192,K[xe+1][1]]]);M.corners.set(A,{line:ue,tris:Me})}}}}const r=[];for(const c of[...n.values()].sort((l,i)=>l.distance-i.distance))if(r.length+c.corners.size<=a&&r.push(...c.corners.values()),r.length===a)break;return r}function il(e,t,o){if(!e)return[[0,1,1]];const n=[];let a=0;for(const[s,r]of e){if(s>=t+o)break;const c=Math.max(0,(s-t)/o),l=Math.min(1,(r-t)/o);l<=a||(c>a&&n.push([a,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(a,c),l,0]),a=l)}return a<1&&n.push([a,1,1]),n}function ll(e,t){const o=[];for(let n=1;n<e.length-1;n++){const[a,s]=e[n],r=e[n-1],c=e[n+1],l=a-r[0],i=s-r[1],u=c[0]-a,f=c[1]-s,h=Math.hypot(l,i),p=Math.hypot(u,f);if(Math.min(h,p)<.01)continue;const m=1+(l*u+i*f)/(h*p);m<.5||t*Math.abs(l*f-i*u)/(h*p*m)>.45*Math.min(h,p)||(o[n]=[(i/h+f/p)/m,-(l/h+u/p)/m])}return o}const v1=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function cl(e,t,o){const n=e.points;if(e.bridge||!v1.has(e.roadClass)||n.length<3||o.left<4)return e;const a=e.width,s=a/2;if(!(a>=3&&a<=40))return e;const r=[n[0]];let c=0;for(let l=1;l<n.length-1;l++){const i=n[l],[u,f]=i,h=u-n[l-1][0],p=f-n[l-1][1],m=n[l+1][0]-u,v=n[l+1][1]-f,d=Math.hypot(h,p),g=Math.hypot(m,v);c+=d;const b=Math.atan2(h*v-p*m,h*m+p*v),x=Math.abs(b);if(x<.045||x>1.96||Math.min(d,g)<.85){r.push(i);continue}const y=Math.tan(x/2),M=Math.min(Math.max(13,a*3.1),.43*Math.min(d,g)/y,Math.min(3.4,a*.29)/(1-Math.cos(x/2))),L=M*y,w=Math.max(3,Math.ceil(x/.063));if(M<s+3.2||w>o.left||t?.some(([P,H])=>P<c+L&&H>c-L)){r.push(i);continue}const S=h/d,k=p/d,C=Math.sign(b),A=u-S*L,z=f-k*L;r.push([A,z]);for(let P=1;P<w;P++){const H=x*P/w,B=M*Math.sin(H),U=C*M*(1-Math.cos(H));r.push([A+S*B-k*U,z+k*B+S*U])}r.push([u+L*m/g,f+L*v/g]),o.left-=w}return r.push(n.at(-1)),r.length===n.length?e:{...e,points:r}}function Gs(e){const t=If(e),o=new Map,n=m1(t.roads,o),a=n===t.roads?t:{...t,roads:n},s=new Map,r=Dr(a.roads,s),c={left:640},l=a.roads.map((u,f)=>{const h=cl(u,s.get(u),c);return h!==u&&o.set(t.roads[f],h),h});if(!o.size)return{visual:t,junctions:r};const i={...t,roads:l};return t.full&&(i.full={...t.full,roads:t.full.roads.map(u=>o.get(u)||u)}),{visual:i,junctions:Dr(l)}}const no=1024,pn=no/2;function x1(e=!1){const t=new Uint8Array(no*no*4);let o=3417;const n=()=>(o=o*16807%2147483647)/2147483647;for(let a=0;a<4;a++){let c=function(u,f,h,p,m,v){const d=Math.cos(m),g=Math.sin(m),b=Math.ceil(Math.abs(d*h)+Math.abs(g*p)),x=Math.ceil(Math.abs(g*h)+Math.abs(d*p)),y=1/(h*h),M=1/(p*p);for(let L=Math.max(4,Math.floor(f)-x);L<=Math.min(pn-5,f+x);L++){const w=L-f;for(let S=Math.max(4,Math.floor(u)-b);S<=Math.min(pn-5,u+b);S++){const k=S-u,C=d*k+g*w,A=d*w-g*k;if(C*C*y+A*A*M>1||e&&v&&!s&&Math.abs(A)>p*(1-C*C*y))continue;const z=(r+L*no+S)*4;v&&L>(s?54:88)?(t[z]=Math.min(225,e?v*(A>0?1.18:.71):Math.max(t[z],v*(A>0?1.04:.84))),t[z+2]=255):v||(t[z+1]=255),t[z+3]=255}}},l=function(u,f,h,p,m,v){const d=Math.cos(h)*p,g=Math.sin(h)*p;if(c(u+d*.5,f+g*.5,p*.56,m,h,0),u+=d,f+=g,v>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let x=-1;x<=1;x++){const y=h+b+x*(.48+n()*.6),M=x===0?.75+n()*.12:.55+n()*.24;l(u-x*x*d*.19,f-x*x*g*.19,y,p*M,m*.7,v-1)}}if(v<=2){const b=76+n()*66+.035*f;for(let x=0;x<(v?9:19);x++){const y=n()*6.283,M=Math.sqrt(n())*(v?16:27),L=3.2+n()*4.8;c(u+Math.cos(y)*M,f+Math.sin(y)*M,L,L*(.34+.28*n()),y+n()*.8,b*(.58+n()*.58))}}},i=function(u,f,h,p,m,v){const d=Math.cos(h)*p,g=Math.sin(h)*p;c(u+d*.5,f+g*.5,p*.55,m,h,0);const b=u+d,x=f+g;if(v>0){const y=v>=3?3:2;for(let M=0;M<y;M++){const L=(M+.35)/y,w=u+d*L,S=f+g*L;for(const k of[-1,1]){const C=h+k*(.72+.28*n())+(n()-.5)*.18;i(w,S,C,p*(.54-.12*L)*(1+.18*n()),m*.66,v-1)}}i(b,x,h+(n()-.5)*.16,p*(.64+.1*n()),m*.72,v-1)}if(v<=2){const y=68+n()*58+.032*x,M=v?14:26;for(let L=0;L<M;L++){const w=h+(n()-.5)*2.35,S=Math.sqrt(n())*(v?14:23),k=5.5+n()*6.5;c(b+Math.cos(w)*S,x+Math.sin(w)*S,k,k*(.14+.09*n()),w,y*(.54+n()*.54))}}};const s=a>=2,r=pn*((a&1)+(a>>1)*no);if(e){let u=function(h,p,m,v,d){const g=Math.cos(m)*v,b=Math.sin(m)*v;if(c(h+g*.5,p+b*.5,v*.53,.9+d*1.1,m,0),d)for(let x=-1;x<=1;x++){const y=x===0?1:.54+.36*n(),M=x*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-m);u(h+g*y,p+b*y,m+M,v*(x===0?.78:.63+.15*n()),d-1)}else{const x=85+n()*100,y=s?28:11;for(let M=0;M<y;M++){const L=M/y,w=m+(M%2?1:-1)*((s?.88-.55*L:.45)+.86*n()),S=s?9+14*n():10+11*n(),k=h+g*L+Math.cos(w)*S*.84,C=p+b*L+Math.sin(w)*S*.84;c(k,C,S,S*(s?.095:.38+.19*n()),w,x*(.65+.58*n()))}}};const f=s?a===2?.16:-.12:0;u(256,5,Math.PI*.5+f,125,4);for(const h of[-1,1])u(256,80,1.57+h*.85+f,108*(1+h*f),3)}else if(s){i(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const u of[-1,1])i(256,52,1.57+u*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const u of[-1,1])l(256,56,1.57+u*(.64+.34*n()),85+n()*15,4,4)}if(!e){const u=new Float32Array(pn*pn);for(const f of[51,22,9,4]){const h=Math.ceil(pn/f)+1,p=Float32Array.from({length:h*h},()=>n()-.5),m=f>30?90:f>15?74:54;for(let v=0;v<pn;v++){const d=v/f,g=d%1;for(let b=0;b<pn;b++){const x=b/f,y=x%1,M=Math.floor(x)+Math.floor(d)*h;u[v*pn+b]+=m*((1-g)*((1-y)*p[M]+y*p[M+1])+g*((1-y)*p[M+h]+y*p[M+h+1]))}}}for(let f=0;f<pn;f++)for(let h=0;h<pn;h++){const p=(r+f*no+h)*4;if(!t[p+2])continue;const m=u[f*pn+h];t[p]=Math.max(14,Math.min(225,t[p]*.66+m*1.75)),m<-51&&(t[p+2]=0)}}}return t}function fl(e=!1){const t=e?"close":"far";rs[t]||(ac(),rs[t]=x1(e));const o=rs[t],n=new io(o,no,no);return n.generateMipmaps=!0,n.minFilter=lo,n.magFilter=fn,n.needsUpdate=!0,n}const b1=new mt(7231815),y1=new mt(7886916),M1=[4877107,5798203,4152878,5337399].map(e=>new mt(e)),w1=[3694395,4549955,3167542].map(e=>new mt(e)),ms=2*Math.PI,Os=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function S1(e,t,o,n,a,s,r,c=0,l=null){const{pos:i,rgb:u,norm:f,uv:h,index:p}=e;let m=1021+((a+187009)%174659+174659)%174659;const v=()=>(m=m*16807%2147483647)/2147483647;v(),v(),v();const d=l===!0||v()<(r?.46:.24)&&l!==!1,g=d?w1:M1,b=g[Math.floor(v()*g.length)],x=d?y1:b1,y=n*(d?3.35+.75*v():2.78+.82*v()),M=s+ms*v();e.shadows.push({x:t,z:o,r:n,h:y,evergreen:d});function L(C,A,z,P,H,B,U,N,F,E,j){return i.push(t+C,c+A,o+z),f.push(P,H,B),u.push(U.r*N,U.g*N,U.b*N),h.push(F,E,j),i.length/3-1}function w(C){p.push(C,C+1,C+2,C+2,C+3,C)}const S=i.length/3,k=d?y*.82:y*.68;for(let C=0;C<6;C++){const A=M+C*ms/6,z=Math.cos(A),P=Math.sin(A);L(.072*n*z,0,.072*n*P,z,0,P,x,.52,C,0,-1),L((d?.018:.022)*n*z,k,(d?.018:.022)*n*P,z,0,P,x,.82,C,k,-1);const H=S+C*2,B=S+(C+1)%6*2;p.push(H,H+1,B,H+1,B+1,B)}for(let C=0;C<10;C++){const A=M+2.39996*C,z=Math.cos(A),P=Math.sin(A),H=C/9,B=d?y*(.18+.54*H):y*(.245+.21*H),U=d?.76*(1-.74*H)+.05:.72*(1-H)+.13*v(),N=n*Math.sqrt(Math.max(.04,1-U*U))*(d?.62*(1-.42*H):.92),F=d?Math.min(y*1.02,B+y*(.28-.08*H)+.06*y*(v()-.5)):y*(.7+.31*H+.19*(v()-.5)),E=n*U;if(C<5){const I=i.length/3;for(let ne=0;ne<3;ne++){const Le=A+ms*ne/3,Ce=Math.cos(Le),T=Math.sin(Le);L(n*.042*Ce,B,n*.042*T,Ce,0,T,x,.66,ne,B,-1)}L(z*E*.72,B+(F-B)*.72,P*E*.72,z,0,P,x,.72,1,F,-1),p.push(I,I+1,I+3,I+1,I+2,I+3,I+2,I,I+3)}const j=(d?2:0)+Math.floor(v()*2),D=(r?.78:.86)*(.72+.28*v());w(i.length/3);for(const[I,ne]of[[-1,0],[1,0],[1,1],[-1,1]]){const Le=d&&ne>0?.52:1,Ce=z*E*ne-P*N*I*Le,T=P*E*ne+z*N*I*Le,_=(j%2+.5+.496*I)*.5,q=(Math.floor(j/2)+.004+.992*ne)*.5,V=Math.min(.92,D*(.34+.48*ne+.12*H));L(Ce,B+(F-B)*ne,T,z*.82-P*I,-.12+.78*ne,P*.82+z*I,b,V,_,q,d?1:0)}}}const gs=new Map;function L1(e,t){let o=gs.get(t);o||(o={texture:fl(t),users:0},gs.set(t,o)),o.users++;function n(){e.removeEventListener("dispose",n),--o.users===0&&(gs.delete(t),o.texture.dispose())}return e.addEventListener("dispose",n),o.texture}function Qa(e,t,o,n,a=null){if(!o.pos.length)return;const s=new $t;for(const[i,u]of Object.entries({position:o.pos,normal:o.norm,color:o.rgb,spray:o.uv}))s.setAttribute(i,new yt(u,3));s.setIndex(o.index);const r=new qn({side:jn,vertexColors:!0}),c=L1(r,!!a);r.customProgramCacheKey=()=>"map-tree-sprays-v7-"+a,r.onBeforeCompile=i=>{i.uniforms.seasonTint={value:n},i.uniforms.sprays={value:c},i.uniforms.leafSeason=e.userData.leafSeason,i.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),a&&(i.vertexShader=`attribute float treePhase; varying float variety; varying vec3 limbLocal;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
          limbLocal=position;
          limbLocal.xz+=.11*vec2(cos(phase),sin(phase));
          float profile=step(0.,sin(phase));
          variety=profile;
          float h=clamp(position.y/${a==="pine"?"3.08":"2.68"},0.,1.);
          float reach=length(position.xz);
          float turn=.22*sin(h*5.+phase);
          mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          float width=${a==="pine"?"mix(.96, .72+.21*(1.-h),profile)":a==="canopy"?"mix(.98,.84+.12*h,profile)":"mix(1.,.48+.36*h,profile)"};
          transformed.xz=twist*position.xz*width*(.95+.05*sin(phase+h*9.));
          float curve=${a==="pine"?"mix(-.17+.13*sin(phase+h*10.),-.045,profile)":"mix(-.31,.26,profile)"};
          transformed.y=clamp(position.y+smoothstep(.0,.2,h)*(1.-smoothstep(.78,1.,h))*reach*(curve+.14*sin(phase+position.x*5.+position.z*3.)),0.,${a==="pine"?"3.08":"2.68"});
        #endif
      `)),i.fragmentShader=`
      ${a?"varying float variety; varying vec3 limbLocal;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at,-1.15).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        ${a?`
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
        ${a==="canopy"?"threshold=max(.18,threshold-.055);":""}
        if(max(leaf,coverage.g)<threshold)discard;
        vec3 hue=mix(seasonTint,vec3(.92,1.06,.93),sprig.z*.88);
        if(sprig.z>.5&&leafSeason<.5)hue*=vec3(.69,.76,.67);
        float lit=clamp(coverage.r/max(.18,coverage.b),0.,1.);
        hue*=mix(vec3(1.),sprig.z>.5?vec3(.86,1.,1.18):${a==="canopy"?"vec3(1.10,1.04,.92)":"vec3(1.26,1.14,.78)"},variety);
        vec3 foliage=diffuseColor.rgb*hue*(mix(.44,.55,sprig.z)+mix(.54,.45,sprig.z)*lit);
        foliage*=${a==="canopy"?"1.125":"1.42"}+(.64*fleck+.52*dappling)*detail+.3*lobe;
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
      #endif`)};const l=new Qt(s,r);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...o.shadows),e.add(l)}function Ur(e,t=!1){const o=Os();let n=e?20117:8581;const a=()=>(n=n*16807%2147483647)/2147483647,s=new mt(e?7362117:6773584),r=(e?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(d=>new mt(d)),c=Math.PI*2,l=e?3.08:2.68;function i([d,g,b],x,y,M,L,w,S,k,C){const A=1/Math.max(1,Math.hypot(d,b));return o.pos.push(d*A,Math.min(l,g),b*A),o.norm.push(x,y,M),o.rgb.push(L.r*w,L.g*w,L.b*w),o.uv.push(S,k,C),o.pos.length/3-1}function u([d,g,b],x,y,M){return[d+Math.cos(x)*y,g+M,b+Math.sin(x)*y]}function f(d,g,b,x,y=4){const M=Math.atan2(g[2]-d[2],g[0]-d[0]),L=Math.atan2(Math.hypot(g[2]-d[2],g[0]-d[0]),g[1]-d[1]),w=o.pos.length/3;for(let S=0;S<y;S++){const k=c*S/y,C=Math.cos(k),A=Math.sin(k),z=C*Math.cos(L)*Math.cos(M)-A*Math.sin(M),P=C*Math.cos(L)*Math.sin(M)+A*Math.cos(M),H=-C*Math.sin(L);for(const N of[d,g]){const F=N===d?b:x;i([N[0]+F*z,N[1]+F*H,N[2]+F*P],z,H,P,s,.68+N[1]*.12,S,N[1],-1)}const B=w+2*S,U=w+2*((S+1)%y);o.index.push(B,B+1,U,B+1,U+1,U)}}function h(d,g,b,x,y){const M=(e?2:0)+(a()<.5?0:1),L=r[Math.floor(a()*3)],w=l-d[1],S=u(d,g,b,Math.min(x,w*(.72+.27*a()))),k=(a()-.5)*Math.min(y*.48,Math.max(0,l-S[1])),C=o.pos.length/3;for(const[A,z]of[[-1,0],[1,0],[1,1],[-1,1]]){const P=u(z?S:d,g+Math.PI/2,y*A,k*A),H=Math.cos(g)-Math.sin(g)*A*.74,B=Math.sin(g)+Math.cos(g)*A*.74,U=(.57+.69*P[1]/l)*(.67+.52*z);i(P,H,.23+.73*z,B,L,U,(M%2+.5+.494*A)*.5,(Math.floor(M/2)+.006+.988*z)*.5,e?1:0)}o.index.push(C,C+1,C+2,C,C+2,C+3)}const p=d=>[.038*Math.sin(d*6),d*l,.047*Math.sin(d*4)],m=e?t?18:29:t?12:16;let v=p(0);for(let d=0;d<m;d++){const g=d/(m-1),b=e?.22+.67*g:.235+.37*g,x=p(b),y=d*2.39996+.45*a(),M=z=>.065*Math.pow(1-z,.84)+.005;if(d===0){const z=p(.046),P=p(.12);f(v,z,.119,.078,9),f(z,P,.078,M(.12),9),f(P,x,M(.12),M(b),9)}else f(v,x,M(v[1]/l),M(b),5);v=x;const L=e?.13+.68*(1-g):.76*(1-.68*g)+.1*a(),w=e?.04+.15*a():.34+.27*a()-.17*g,S=u(x,y,.49*L,w*.37),k=u(S,y+.6*(a()-.5),.4*L,w*.63),C=(e?.021:.037)*(1-.56*g);if(!t&&d<6){const z=u(x,y+.15*Math.sin(d*3.7),L*.23,w*.31);f(x,z,C*1.14,C*.84),f(z,S,C*.84,C*.68)}else f(x,S,C,C*.68);f(S,k,C*.72,C*.28,3);const A=t||e?2:3;for(let z=0;z<A;z++){const P=y+(z%2?-1:1)*(.52+.6*a())*(z===2?.1:1),H=z===A-1?k:S,B=u(H,P,L*(e?.06:z===2?.14:.33),w*(z===2?.15:.55));f(H,B,C*.42,.004,3);const U=.19+.24*a();if(e){const N=a(),F=.1+.21*N+.19*g;h(B,P,U*(1.12-.27*g),F,(.35-.15*g)*(.82+.32*N)),t||h(B,P+(z?-1:1)*(1.06+.4*N),U*.67,.39-.16*N+.08*g,.15+.1*N)}else h(B,P,U,.43+.32*a(),.38),h(B,P+1.2,U*.52,.57,.31)}}for(let d=0;d<5;d++)h(v,d*c/5,.18,l-v[1],e?.15:.32);return o}const k1={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},C1=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(o=>[o,e]))),A1=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),z1=new Set(["motorway","trunk","primary","secondary","tertiary"]),P1=new Set(["driveway","parking_aisle","alley"]);function cr(e={}){const t=e.roadClass,o=t==="track",n=A1.has(t),a=o&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[s,r]=k1[C1.get(e.surface)||(a?"loose":"plain")],c=s>=3||/^grade[2-5]$/.test(e.tracktype),l=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,i=z1.has(t),u=e.oneway===!1,f=e.oneway===!0||!u&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),h=Number(e.width)||0,p=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||P1.has(e.service),m=s===1&&!(l>=2||(i||e.estimated===!1)&&h>=5.5)||s===2&&l<2,v=!!e.tracktype&&!i&&l<2,d=t==="service"&&l<2,g=i||e.laneMarkings===!0||l>=3&&h>=9||e.ruralThrough===!0,b=e.laneMarkings!==!1;let x=0;b&&g&&!c&&!n&&!o&&!p&&!m&&!v&&!d&&l!==1&&(l>=2?x=!i&&!f&&h>0&&h<4.5?0:l:(e.lanes==null||e.lanes===0)&&(h>=5.5||i&&!(h>0&&h<4.8))&&(e.estimated===!1?x=f?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):x=2));const y=x?f?2:1:0;return{surface:s,base:r,natural:c,track:o,walk:n,lanes:x,flow:y,centerline:x>=2&&y===1,edgeLine:x>=2&&(h>=5||i)}}function F1(e){return["path","footway","bridleway"].includes(e.roadClass)&&!e.surface&&!e.tracktype&&!e.bridge&&!e.tunnel&&Number.isFinite(e.width)&&e.width<=3}function R1(e){const{surface:t,base:o,natural:n,track:a,walk:s,lanes:r,flow:c}=cr(e),l=new mt(o);t===0&&!e.surface&&(a||s)&&l.setHex(a?9012346:9737101);const i=n||s||a?.12:.45,u=e.ruralThrough===!0&&!e.sidewalk&&!e.sidewalkLeft&&!e.sidewalkRight,f=i<.45?l.clone().multiplyScalar(.69):u?l.clone().multiplyScalar(.9):new mt(8948104);return{paving:l,curb:f,margin:i,info:[t,r,c,s?2:a?1:0]}}function B1(){const e=[];return{startRoad(t,o){const n=R1(t);return e.push({first:o,info:n.info,sourceTint:F1(t)}),n},bindRoads(t){const o=t.attributes.position.count,n=new Uint8Array(o*4),a=e.some(s=>s.sourceTint)?new Uint8Array(o):null;for(let s=0;s<e.length;s++){const{first:r,info:c,sourceTint:l}=e[s],i=e[s+1]?.first??o;for(let u=r;u<i;u++)n.set(c,u*4);a&&l&&a.fill(1,r,i)}t.setAttribute("roadInfo",new Bs(n,4)),a&&t.setAttribute("pathTint",new Bs(a,1)),e.length=0}}}const H1=`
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
  float polish=0.,paint=0.,joints=0.,centre=0.,asphaltLift=1.,shoulderDust=0.;
  vec4 flags=floor(surfaceInfo+.5);
  float surface=flags.x, lanes=flags.y;
  bool loose=surface>=3.,path=flags.w==2.;
  if(surface==0.&&flags.w==0.){
    float filtered=1.-smoothstep(.25,1.1,pixel);
    aggregate=.5+(aggregate-.5-.17*(pores-.5)*grit)*filtered+.85*fleck+.77*chips+.33*stain;
  }
  // Break up the square hash cells on unsealed roads and concrete, including offline mode.
  if(halfWidth>0.&&surface!=0.&&surface!=5.){
    float clumps=noiseSite(chipUV*4.8+vec2(stain,patina)*.81)-.5;
    float scuff=noiseSite(mat2(.61,-.79,.79,.61)*groundUV*vec2(1.7,9.1)+clumps*.6)-.5;
    aggregate=.5+.45*stain+.46*clumps*(1.-smoothstep(.08,.38,pixel))
        +(.52*chips+.28*scuff)*(1.-smoothstep(.04,.18,pixel))+.6*fleck;
    if(surface<=2.){
      aggregate=.5+(aggregate-.5)*.62;
    }else{
      diffuseColor.rgb+=vec3(.13,.023,-.04)*diffuseColor.rgb*clumps;
    }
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
    if(loose&&surface!=5.){
      float grain=noiseSite(chipUV*12.5+patina);
      aggregate+=(grain-.5)*(surface==3. ? .72 : .32)*(1.-smoothstep(.055,.32,pixel));
      aggregate+=.32*(patina-.5);
      if(flags.w==1.&&halfWidth>1.){
        float rut=lineSite(dist-min(.77,halfWidth*.56),.16,.19+edgeAA);
        polish=rut*(.64+.72*patina+.42*chips+.65*stain);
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
      float shoulder=halfWidth>=2.5&&flags.z!=3.?clamp((.068+edgeAA-edgeDist)/(2.*edgeAA),0.,min(1.,.068/edgeAA))*.86:0.;
      float laneStripe=0.;
      bool divider=false;
      if(id>0.&&id<lanes){
        divider=(flags.z==1.||flags.z==3.)&&(id*2.==lanes||(mod(lanes,2.)>.5&&id==floor(lanes*.5)));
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
  // Weathered Korean asphalt: lift the flat grey, then break it with
  // rotated macro/mid/micro scales, wheel polish and a dusty shoulder.
  // The photo scan is applied later and is not allowed to pull this black.
  if(surface==0.&&flags.w==0.&&halfWidth>.25){
    vec2 spinA=mat2(.829,-.559,.559,.829)*groundUV;
    vec2 spinB=mat2(-.309,.951,-.951,-.309)*groundUV;
    float fine=1.-smoothstep(.04,.16,pixel);
    // Wavelengths of about 1–8 m. A 20 m blotch would only shift the crop mean.
    float nMacro=noiseSite(groundUV*.22+vec2(4.2,-7.1));
    float nPatch=noiseSite(spinA*.13+vec2(patina,11.3));
    float nMid=noiseSite(spinB*1.45+vec2(2.4,stain));
    float nBand=noiseSite(groundUV*vec2(.08,.62)+vec2(9.1,stain));
    float nGrit=noiseSite(spinA*3.6);
    float nPeb=hashSite(floor(spinB*19.+pores));
    float proc=(nMacro-.5)*2.35+(nPatch-.5)*1.85+(nMid-.5)*1.35+(nBand-.5)*1.55+(nGrit-.5)*.70*fine+(nPeb-.5)*.40*fine;
    float nLanes=max(lanes,halfWidth>3.15?2.:1.);
    float liftStride=2.*halfWidth/max(nLanes,1.);
    float laneC=mod(siteUV.x+halfWidth,liftStride)-liftStride*.5;
    float track=liftStride>1.65?lineSite(abs(abs(laneC)-.72),.24,.16):0.;
    float edgeBand=smoothstep(.18,.0,halfWidth-dist);
    shoulderDust=smoothstep(halfWidth*.52,halfWidth*.94,dist)*(1.-edgeBand);
    float crack=smoothstep(.72,.9,noiseSite(spinB*vec2(.35,2.8)+nMacro))*smoothstep(.48,.70,noiseSite(groundUV*vec2(.20,1.8)))*(1.-smoothstep(.055,.22,pixel));
    float repair=smoothstep(.62,.84,nPatch)*smoothstep(.40,.72,nMacro);
    asphaltLift=clamp(1.56+proc-track*.22+repair*.16-crack*.20-edgeBand*.12,.58,3.45);
  }else if(surface==0.&&flags.w==0.&&halfWidth<=.25){
    // Pale zebra paint shares the zero-width tag. Only the concrete kerb is retinted.
    float yK=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
    if(yK<.42){
      float kerbSeam=lineSite(mod(siteUV.y+.5,1.)-.5,.012,alongAA);
      float kerbGrain=noiseSite(mat2(.71,-.70,.70,.71)*groundUV*2.2);
      asphaltLift=clamp(1.08+(kerbGrain-.5)*.22-kerbSeam*.22,.88,1.32);
    }
  }
  float tone=.98+.49*(aggregate-.5)+.18*(patina-.5)-.12*polish-.24*joints;
  if(surface==0.&&flags.w==0.&&halfWidth>.25)tone=clamp(tone*asphaltLift,.55,3.45);
  else tone*=asphaltLift;
  diffuseColor.rgb*=tone;
  diffuseColor.rgb+=vec3(.020,.016,.011)*shoulderDust;
  vec3 marking=mix(vec3(.88,.87,.81),vec3(1.,.53,.013),centre);
  diffuseColor.rgb=mix(diffuseColor.rgb,marking,paint);
  float damp=siteWet*clamp(.78+.4*(patina-.5)+.1*polish,.55,1.);
  diffuseColor.rgb*=1.-damp*(loose ? .46 : .36);
  float dusting=siteSnow*smoothstep(.23,.78,aggregate+.21*(patina-.5)-.24*polish);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.67,.73),dusting);
`,ul="asphaltScanV1",N1=.1105;function D1(e,t){let o=null;if(typeof document<"u"){const a=document.createElement("canvas");a.width=a.height=1;const s=a.getContext("2d");s&&(s.fillStyle=`rgb(${e[0]},${e[1]},${e[2]})`,s.fillRect(0,0,1,1),o=a)}const n=new or(o);return n.colorSpace=t,n.format=Ri,n.type=nr,n.wrapS=n.wrapT=Lo,n.magFilter=fn,n.minFilter=fn,n.generateMipmaps=!1,n.flipY=!1,n.needsUpdate=!0,n}function vs(e,t,o){const n=D1(o,t);if(typeof document>"u"||typeof Image>"u")return n;const a=new Image;return a.onload=()=>{n.image=a,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=lo,n.needsUpdate=!0},a.src=e,n}let ma;function hl(){if(ma)return ma;const o="./"+((globalThis.window?.__neoMemTier||0)>=1||globalThis.matchMedia?.("(pointer: coarse)")?.matches?"pbr/road/m/":"pbr/road/");return ma={albedo:vs(o+"asphalt-albedo.jpg",Tn,[90,91,89]),normal:vs(o+"asphalt-normal.jpg",ja,[128,128,255]),rough:vs(o+"asphalt-rough.jpg",ja,[196,196,196])},ma}const U1=`
  // ${ul} — three rotated scales so the 3 m photo cannot print a grid.
  if(siteSnow<.5&&surface==0.&&flags.w==0.&&halfWidth>.25){
    vec2 scanP=sitePos.xz;
    vec2 uA=scanP/2.7;
    vec2 uB=mat2(.788,-.616,.616,.788)*scanP/7.6;
    vec2 uC=mat2(-.259,.966,-.966,-.259)*scanP/16.8;
    float lA=dot(texture2D(asphaltAlbedo,uA).rgb,vec3(.2126,.7152,.0722));
    float lB=dot(texture2D(asphaltAlbedo,uB).rgb,vec3(.2126,.7152,.0722));
    float lC=dot(texture2D(asphaltAlbedo,uC).rgb,vec3(.2126,.7152,.0722));
    float w1=noiseSite(scanP*.037+vec2(1.7,4.));
    float w2=noiseSite(scanP*.021+vec2(8.,2.));
    float w3=noiseSite(scanP*.011+vec2(3.,9.));
    vec3 blendW=vec3(w1,w2,w3);blendW*=blendW;blendW/=max(.001,blendW.x+blendW.y+blendW.z);
    float rel=dot(vec3(lA,lB,lC),blendW)/${N1.toFixed(4)};
    float scan=clamp(mix(1.,rel,.74),.66,1.50);
    diffuseColor.rgb*=mix(scan,1.,clamp(paint,0.,1.)*.62);
  }
`,j1=`
  // ${ul}
  vec4 scanFlags=floor(surfaceInfo+.5);
  if(scanFlags.x==0.&&scanFlags.w==0.&&siteUV.z>.25){
    vec2 normP=sitePos.xz;
    vec3 nA=texture2D(asphaltNormal,normP/2.7).xyz*2.-1.;
    vec3 nB=texture2D(asphaltNormal,mat2(.788,-.616,.616,.788)*normP/7.6).xyz*2.-1.;
    vec3 nTex=normalize(mix(nA,nB,smoothstep(.32,.68,noiseSite(normP*.05))));
    nTex.xy*=.55;
    vec3 viewN=normalize(normal);
    vec3 viewT=(viewMatrix*vec4(1.,0.,0.,0.)).xyz;
    viewT=viewT-viewN*dot(viewN,viewT);
    if(dot(viewT,viewT)>.0001){
      viewT=normalize(viewT);
      vec3 viewB=cross(viewN,viewT);
      normal=normalize(viewT*nTex.x+viewB*nTex.y+viewN*nTex.z);
    }
  }
`;function I1(e,t){const o=hl(),n=t?.capabilities?.getMaxAnisotropy?.()||4;for(const a of[o.albedo,o.normal,o.rough])a.anisotropy=Math.min(8,n);Object.assign(e.uniforms,{asphaltAlbedo:{value:o.albedo},asphaltNormal:{value:o.normal},asphaltRough:{value:o.rough}}),e.fragmentShader=`uniform sampler2D asphaltAlbedo,asphaltNormal,asphaltRough;
`+e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+j1)}const T1=U1,E1=`
      if(surface==0.&&flags.w==0.&&halfWidth>.25){
        vec2 roughP=sitePos.xz;
        float roughA=texture2D(asphaltRough,roughP/2.7).g;
        float roughB=texture2D(asphaltRough,mat2(.788,-.616,.616,.788)*roughP/7.6).g;
        float roughLanes=max(lanes,halfWidth>3.15?2.:1.);
        float roughStride=2.*halfWidth/max(roughLanes,1.);
        float roughLane=mod(siteUV.x+halfWidth,roughStride)-roughStride*.5;
        float wheel=roughStride>1.65?lineSite(abs(abs(roughLane)-.72),.17,.12):0.;
        roughnessFactor=clamp(mix(roughnessFactor,mix(roughA,roughB,.42),.62)-wheel*.10,.74,.99);
      }`,on=[255,255,255],ga=[32,34,39],jr=[102,46,145],_1=[155,203,58],mo=[11,66,130],Zn=[255,194,23],V1=[0,109,86],xs=[203,39,47],Z1=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,on,jr,1.05,[[0,.16,jr],[.84,.16,_1]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],on,1.02,[[0,.1,mo],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,on,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,V1],[.67,.26,xs]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,ga,Zn,1,[[.89,.11,Zn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,Zn,mo,1.08,[[0,.15,mo],[.85,.15,mo]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,xs,on,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,Zn,on,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,mo,on,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,ga,Zn,1,[[.86,.14,Zn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],on,1,[[.88,.12,xs]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,ga,Zn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,ga,on,1.08,[[.93,.07,Zn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],on,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],on,1.12,[[0,.12,Zn]],"left"],["bank",/^신한은행/,[18,75,173],on,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],on,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],on,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,on,mo,1,[[0,.085,mo]],"center"]],Ir=e=>"rgb("+e.join(",")+")";function W1(e,t){for(const[o,n,a,s,r,c,l]of Z1){if(t!==o&&!(t==="store"&&o==="convenience"))continue;const i=n.exec(e);if(!i)continue;const u=e.slice(i[0].length).trim();if(!(u&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(u)))return{title:i[0],branch:u,board:a,letter:s,height:r,stripes:c,layout:l}}}function G1(e,t,o,n){const{title:a,branch:s,board:r,letter:c,stripes:l,layout:i}=t,u=(v,d,g,b,x)=>{e.fillStyle=Ir(v),e.fillRect(d,g,b,x)};u(r,0,0,o,n);for(const[v,d,g]of l)u(g,0,n*v,o,n*d);const f=i==="left",h=i==="plate",p=s?.54:h?.79:.84,m=f?o*.08:s?o*.36:o*.5;h&&u(on,.08*o,0,.84*o,n),e.textAlign=f?"left":"center",e.font="bold "+.68*n+"px sans-serif",e.fillStyle=Ir(c),e.fillText(a,m,n*.51,o*p),s&&(e.font="bold "+.34*n+"px sans-serif",e.textAlign="right",e.fillText(s,o*.89,n*.54,o*.245))}const O1=`
  if(siteGlass>0.){
    vec3 eye=normalize(vViewPosition);
    vec3 nrm=normalize(normal);
    float ndv=clamp(dot(eye,nrm),0.,1.);
    float fres=pow(1.-ndv,2.);
    vec3 refl=normalize(inverseTransformDirection(reflect(-eye,nrm),viewMatrix));
    float lift=max(0.,.40-refl.y);
    vec3 wob=vec3(sin(siteUV.x*1.7),0.,cos(siteUV.x*1.3))*.10;
    vec3 skyRefl=normalize(refl+vec3(0.,lift,0.)+wob);
    vec3 zenith=vec3(.16,.34,.98);
    vec3 hazy=vec3(.40,.56,.92);
    vec3 cloud=vec3(.98,.985,.99);
    vec3 earth=vec3(.32,.34,.30);
    float up=smoothstep(-.02,.48,skyRefl.y);
    vec3 sky=mix(hazy,zenith,up);
    float clouds=0.;
    #if defined(USE_ENVMAP) && defined(ENVMAP_TYPE_CUBE_UV)
      vec3 ibl=textureCubeUV(envMap,skyRefl,.14).rgb;
      float lum=dot(ibl,vec3(.2126,.7152,.0722));
      clouds=smoothstep(.78,1.35,lum);
    #endif
    sky=mix(sky,cloud,clouds);
    vec3 mirror=mix(earth,sky,smoothstep(-.8,-.04,refl.y));
    if(siteNight>.5)mirror=mix(vec3(.015,.025,.05),vec3(.07,.11,.20),smoothstep(-.15,.5,skyRefl.y));
    float coat=clamp(.92+.05*fres,0.,.98);
    outgoingLight=mix(outgoingLight,mirror,coat*siteGlass);
  }
`,dl="vec3(1.064,0.993,0.921)",Q1=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],X1=[8424592,9606806,7572872,8750981,9605258],gn=e=>e-Math.floor(e),Tr=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Er=[14671834,14276040,12172734,10660010,13159114],Y1=[7631989,6579558,8947847,7895417],q1=[9656905,8281418,10252884],K1=[14275267,13353131,13816524],$1=[4936024,8277308,4152954,7107191],J1=[14868697,14603710,12823177,9732202],e0=[3951682,4279120,5657165,3887431],t0=[12696496,11183257,7764865,9335139,11906721],n0=[7830913,8685704,7173241],o0=[13813942,13221545,10841435],a0=[6187891,7886410],s0=[9195843,8214346,12170151],r0=[4935767,7030846],i0=[13025975,11647681,10331821],l0=[6055276,4287317,8014911];function c0(e,t,o,n,a=!1,s=!1,r=!1){if(a)return{shell:o,roof:n};const c=i=>i[Math.min(i.length-1,Math.floor(gn(t*17.31)*i.length))],l=i=>i[Math.min(i.length-1,Math.floor(gn(t*11.73)*i.length))];if(e===at.factory||e===at.warehouse){const i=e===at.warehouse?Math.floor(gn(t*13.7)*4):Math.floor(gn(t*17.31)*Er.length);return{shell:Er[i],roof:l(Y1)}}if(e===at.house){if(r)return{shell:c(J1),roof:l(e0)};const i=s&&gn(t*3.7)<.52;return{shell:c(i?q1:K1),roof:l($1)}}return e===at.shop?{shell:c(t0),roof:l(n0)}:e===at.school?{shell:c(o0),roof:l(a0)}:e===at.religious?{shell:c(s0),roof:l(r0)}:e===at.greenhouse?{shell:13293272,roof:12372686}:e===at.barn?{shell:c(i0),roof:l(l0)}:e===at.civic?{shell:c([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:o,roof:n}}const Qs=1e-9,pl=e=>e>=17-Qs;function f0(e,t,o,n,a,s){if(o<3||t?.industrial===!1||o>=10&&!t?.industrial||!pl(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,c=-1/0,l=1/0,i=-1/0;for(const[h,p]of e){const m=h*a+p*s,v=p*a-h*s;r=Math.min(r,m),c=Math.max(c,m),l=Math.min(l,v),i=Math.max(i,v)}const u=c-r,f=i-l;return f>=8-Qs&&n>=u*.85-Qs&&Math.abs(cn(e))>=1.8*u*f?n:0}function u0(e,t,o){let n=1/0,a=1/0,s=0,r=1,c=0;for(let d=0,g=e.length-1;d<e.length;g=d++){const[b,x]=e[d],y=b-e[g][0],M=x-e[g][1];n=Math.min(n,b),a=Math.min(a,x);const L=Math.hypot(y,M);if(!L||L<s)continue;const w=y<0||y===0&&M<0?-1:1,S=y*w/L,k=M*w/L;(L>s||S>r||S===r&&k>c)&&(s=L,r=S||0,c=k||0)}const l=gn(Math.sin(Math.round(n*10)*.73+Math.round(a*10)*.31+t*1.7)*4573.49),i=gn(l*23.37),u=f0(e,o,t,s,r,c),f=o?.residential?5:u?4:o?.floors?1:t<10&&pl(s)?4:t>24?i<.52?3:i<.84?5:2:t>11?i<.36?1:i<.74?2:5:i<.72?1:2,h=Math.floor(gn(l*13.51)*5),p=f===4||o?.industrial===!0?[6585223,9017241,8161685][h%3]:X1[Math.floor(gn(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][f-1]*(.9+.28*gn(l*41)),v=o?.levels||o?.floors||o?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][f-1])));if(o?.sign&&o.residential&&t>=18){let d=0;for(const M of o.sign)d=Math.imul(d,31)+M.charCodeAt(0)>>>0;const g=Lc(o.sign);if(g)return{kind:f,seed:gn(d*.61803398875),pitch:3.8,levels:v,ux:r,uy:c,design:g,shell:g.shell,accent:g.accent,roof:g.roof};const[b,x,y]=Tr[d%Tr.length];return{kind:f,seed:gn(d*.61803398875),pitch:3.8,levels:v,roof:y,shell:b,accent:x,ux:r,uy:c}}return o?.levels?{kind:f,seed:l,pitch:3.8,levels:v,roof:8557194,shell:14473937,ux:r,uy:c}:{kind:f,seed:l,pitch:m,levels:v,roof:p,shell:Q1[f-1][h],ux:r,uy:c,hall:u}}const h0=`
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
    bool apartment=useId==1.,retail=useId==2.,house=useId==3.||useId==13.;
    bool ruralHouse=useId==13.;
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
      if(ruralHouse){
        // Narrow horizontal domestic siding, not industrial ribs or ribbon glazing.
        float boards=sitePos.y/.19;
        float groove=lineSite(abs(fract(boards)-.5),.055,min(.42,fwidth(boards)))*detail;
        shade*=1.-.24*groove-.13*smoothstep(.84,.99,uv.y);
        diffuseColor.rgb*=.96+.065*hashSite(vec2(floor(boards),floor(siteUV.w*97.)));
      }else if(brickHouse){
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
      float slatU=fract(uv.y/pitch);
      float bevelHi=smoothstep(.02,.28,slatU)*smoothstep(.62,.30,slatU);
      float bevelLo=smoothstep(.72,.98,slatU);
      metal=mix(metal,min(vec3(1.),metal*1.42),bevelHi*fine*.7);
      metal=mix(metal,metal*.52,bevelLo*fine);
      metal*=.58+.42*smoothstep(0.,.07,halfW-edgeX);
      float sill=lineSite(uv.y-.022,.015,aa.y);
      float hood=lineSite(uv.y-top+.038,.016,aa.y);
      metal*=1.-(.38*sill+.26*hood)*detail;
      metal*=.84+.16*smoothstep(.0,.085,halfW-edgeX);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal,shutter);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.06,.078),frame*detail);
      diffuseColor.rgb*=.86+.14*smoothstep(0.,.32,uv.y);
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
      // Per-bay aluminum mullions. Spacing stays regular; the reflection does not repeat a ramp.
      float mullions=abs(fract(sashX*4.)-.5);
      vertical=lineSite(mullions*(spanX*.25),.016,aa.x);
    }else if(greenhouse){
      float hoops=abs(fract(sashX*6.)-.5);
      vertical=lineSite(hoops*(spanX/6.),.007,aa.x);
    }else if(barn){
      float posts=abs(fract(sashX*5.)-.5);
      vertical=lineSite(posts*(spanX*.2),.008,aa.x);
    }
    float transom=home?mix(.62,.335,balcony):school?.65:greenhouse?.48:mix(.68,.71,shop);
    float across=lineSite(uv.y-transom,.008,aa.y);
    if(house||religious||barn)across=0.;
    if(factory){
      float midY=mix(lo.y,hi.y,.42);
      across=lineSite(uv.y-midY,.011,aa.y);
    }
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
    if(factory)reveal=.94;
    vec3 pane=mix(vec3(.11,.15,.17),vec3(.15,.19,.21),siteUV.w);
    pane*=.86+.08*suite+.06*room;
    pane*=.9+.12*hashSite(cell+vec2(face,1.7));
    if(factory)pane=vec3(.15,.19,.21);
    if(shop>.5)pane=vec3(.13,.17,.19);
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
    else if(factory)trim=vec3(.71,.73,.75);
    else trim*=1.25+.35*style;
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
      if(doorway){
        float pull=lineSite(abs(sashX-.5)-.07,.014,aa.x)*step(.25,uv.y)*step(uv.y,.43);
        panel=mix(panel,vec3(.72),pull);
      }
    }
    if(serviceDoor){
      float latch=lineSite(sashX-.82,.052,aa.x)*lineSite(uv.y-.48*doorTop,.018*doorTop,aa.y);
      panel=mix(mix(vec3(.22,.245,.26),trim,frame),vec3(.025),latch);
      float doorBevel=smoothstep(doorTop-.05,doorTop-.012,uv.y);
      float doorJamb=smoothstep(.08,0.,min(uv.x-lo.x,hi.x-uv.x));
      panel=mix(panel,min(vec3(1.),panel*1.32),doorBevel*.5);
      panel=mix(panel,panel*.6,doorJamb*.65);
    }
    diffuseColor.rgb=mix(diffuseColor.rgb,panel,opening);
    float pocket=0.;
    if(factory){
      float openH=max(.02,hi.y-lo.y);
      float headIn=(hi.y-uv.y)/openH;
      float sideIn=min(uv.x-lo.x,hi.x-uv.x)/max(.02,hi.x-lo.x);
      pocket=max(1.-smoothstep(0.,.14,headIn),(1.-smoothstep(0.,.06,sideIn))*.7);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.18,.2),pocket*opening*detail);
    }
    diffuseColor.rgb*=mix(.55+.45*smoothstep(0.,4.5,sitePos.y),1.,clamp(opening,0.,1.));
    float glint=.78+.36*room+.08*step(cut,sashX)*detail;
    float glassWeight=barn?.12:greenhouse?.64:1.;
    siteGlass=opening*glassWeight*min(1.,glint)*(1.-bars*.95)*(.84+.16*reveal)*(1.-.36*screen)*(1.-guard)*(1.-pocket);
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
      if(useId==3.||useId==9.||useId==13.){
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
`,d0=`
  ${O1}
  outgoingLight+=siteEmission;
`;function p0(){const e={value:0},t={value:0},o={value:0},n={value:0},a=c=>{const l=new bo({vertexColors:!0,side:jn,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v6":"site-facade-v7",l.onBeforeCompile=(i,u)=>{Object.assign(i.uniforms,{siteNight:e,siteWet:t,siteSnow:o});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:`varying float siteUse,siteAlong;
`);i.vertexShader=f+(c?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+i.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":"siteUse=facadeUse;siteAlong=dot(position.xz,length(normal.xz)>.001?normalize(vec2(normal.z,-normal.x)):vec2(1.,0.));"}`),i.fragmentShader=f+`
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
      `+i.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 groundUV=sitePos.xz;
        float pores=hashSite(floor(groundUV*29.));
        float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
        `+(c?H1+T1:h0)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${dl};
        `),i.fragmentShader=i.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);"+E1:"roughnessFactor=mix(.83,.19,siteGlass);")),c&&I1(i,u),c?i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(i.uniforms.siteAerial=n,i.fragmentShader=`uniform float siteAerial;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
          ${d0}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},s=a(!0),r=a(!1);return{road:s,wall:r,...B1(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),o.value=+(c.weather==="snow")},dispose(){s.dispose(),r.dispose()}}}function m0(e,t,o,n,a,s){if(!e||!(s>0)||!n&&!a)return 1;const r=e(t,o),c=s*.66;if(!Number.isFinite(r))return 1;let l=0,i=c;for(const u of[.5,1,1.5,2.25]){const f=e(t+n*c*u,o+a*c*u);if(!Number.isFinite(f))return 1;const h=c*(1-u)-(f-r);if(h<=0)return l+(u-l)*i/(i-h);l=u,i=h}return l}function ml(e,t=[],o){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,a=320,s=document.createElement("canvas");s.width=s.height=n;const r=s.getContext("2d");if(!r)return null;const c=new ia(s),l=new ar({map:c,transparent:!0,depthWrite:!1,color:924456}),i=new Qt(new To(a,a),l);i.position.y=.145,i.rotation.x=-Math.PI/2,i.renderOrder=4,i.userData.siteBackdrop=!0,i.userData.__noGtao=!0;let u="",f;function h(p,m,v,d){f=[p,m,v,d];const[g,b,x]=v?.dir||[.42,.76,-.35],y=-g/Math.max(b,.26),M=-x/Math.max(b,.26),L=[y.toFixed(2),M.toFixed(2),m,p,d].join("/");if(L!==u){u=L,r.setTransform(1,0,0,1,0,0),r.clearRect(0,0,n,n),r.setTransform(n/a,0,0,n/a,n/2,n/2),r.fillStyle="white",r.globalAlpha=m?.06:p==="clear"?.35:.14,r.beginPath();for(const{pts:w,H:S,owner:k}of e){if(k?.mesh?.visible===!1)continue;const C=y*S,A=M*S;for(let z=0,P=w.length-1;z<w.length;P=z++){const[H,B]=w[P],[U,N]=w[z];(U-H)*A-(N-B)*C<=0||(r.moveTo(H,B),r.lineTo(U,N),r.lineTo(U+C,N+A),r.lineTo(H+C,B+A),r.closePath())}}r.fill(),r.strokeStyle="white";for(const{x:w,z:S,r:k,h:C,evergreen:A,phase:z=0}of t){if(Math.abs(w)>a/2+30||Math.abs(S)>a/2+30)continue;const P=C*m0(o,w,S,y,M,C),H=y*P*.66,B=M*P*.66;r.fillStyle="white";for(const[F,E]of[[.6,.075],[.38,.13],[.21,.26]])r.globalAlpha=E,r.beginPath(),r.arc(w,S,F*k,0,Math.PI*2),r.fill();const U=m?.025:p==="clear"?.14:.063,N=A?1:d==="winter"?.06:d==="spring"?.78:1;if(r.ellipse){r.globalAlpha=U*1.6,r.lineWidth=Math.max(.17,k*.12),r.beginPath(),r.moveTo(w,S),r.lineTo(w+H,S+B),r.stroke(),r.lineWidth=.13,r.globalAlpha=U;for(let F=0;F<18;F++){const E=F*2.39996+w*.81+S*.57,j=F/18,D=A?.26+.7*j:.43+.51*j,I=k*(Math.sin(z)>0?.78:1)*(A?.94-.68*j:.82-.4*j)*(.86+.14*Math.sin(F*17+w)),ne=w+D*y*P+I*Math.cos(E),Le=S+D*M*P+I*Math.sin(E);if(r.globalAlpha=U*.68,r.beginPath(),r.moveTo(w+D*y*P*.68,S+D*M*P*.68),r.lineTo(ne,Le),r.stroke(),N>.1){r.globalAlpha=U*N;const Ce=k*(.28+.1*Math.sin(E));r.beginPath(),r.ellipse(ne,Le,Ce,.64*Ce,E,0,Math.PI*2),r.fill()}}}r.globalAlpha=U*N;for(let F=0;F<5;F++){const E=F*2.4+w,j=F?.39*k:0;r.beginPath(),r.arc(w+H*(.64+.17*F)+j*Math.cos(E),S+B*(.64+.17*F)+j*Math.sin(E),k*(F?.47:.62)*(A?1.2-.15*F:1),0,Math.PI*2),r.fill()}}r.lineJoin="round",r.strokeStyle="white";for(const{pts:w,owner:S}of e)if(S?.mesh?.visible!==!1){r.beginPath();for(const[k,C]of w)r.lineTo(k,C);r.closePath();for(const[k,C]of[[6,.065],[3,.105],[1,.22]])r.lineWidth=k,r.globalAlpha=C,r.stroke()}c.needsUpdate=!0}}return{mesh:i,paint:h,refresh(){f&&(u="",h(...f))},dispose(){i.geometry.dispose(),l.dispose(),c.dispose()}}}function g0({grid:e,step:t,extent:o,span:n,data:a,offset:s,bearing:r,w:c,d:l,protectedAt:i}){if(!a?.buildings?.length||ts(a)!=="industrial")return;const u=r*Math.PI/180,f=Math.cos(u),h=Math.sin(u),p=new Map,m=new Map;function v(g){if(!g.points?.length)return!0;if(m.has(g))return m.get(g);let b=!1;const x=g.points.map(y=>In(y,r,s));for(let y=1;y<x.length;y++){const[M,L]=x[y-1],[w,S]=x[y],k=Math.hypot(M-w,L-S),C=Math.ceil(k/t);let A;for(let z=0;z<=C&&k>0;z++){const P=(M+(w-M)*z/C)/t+o,H=(L+(S-L)*z/C)/t+o,B=Math.floor(P),U=Math.floor(H),N=P-B,F=H-U,E=B*n+U;if(B<0||U<0||B>=n-1||U>=n-1)continue;const j=(1-Math.max(N,F))*e[E]+Math.min(N,F)*e[E+n+1]+(N>F?(N-F)*e[E+n]:(F-N)*e[E+1]);A!=null&&Math.abs(j-A)>.22*k/C&&(b=!0),A=j}}return m.set(g,!b),!b}for(const g of[...a.buildings,...a.extra||[]]){if(!g.official||g.size||g.holes?.length||g.residential||g.floors!==1||g.industrial===!1||g.landmark||g.sign||g.roofEvidence||!g.points?.length||g.building&&!["factory","warehouse","industrial","hangar"].includes(g.building)||!g.building&&g.useGroup&&g.useGroup!=="unknown"||Math.abs(cn(g.points))<8e3)continue;const b=g.points.map(B=>In(B,r,s)),x={points:b},y=b.map(B=>B[0]),M=b.map(B=>B[1]),L=[],w=[],S=o-2,k=Math.max(-S,Math.floor(Math.min(...y)/t)-6),C=Math.min(S,Math.ceil(Math.max(...y)/t)+6),A=Math.max(-S,Math.floor(Math.min(...M)/t)-6),z=Math.min(S,Math.ceil(Math.max(...M)/t)+6);for(let B=k;B<=C;B++)for(let U=A;U<=z;U++){const N=B*t,F=U*t,E=Math.sqrt(nt(x,[N,F],!0));if(E>=t*6)continue;const j=(B+o)*n+U+o;E||w.push(e[j]),L.push({k:j,x:N,z:F,gap:E})}if(w.length<5||(w.sort((B,U)=>B-U),w.at(-1)-w[0]<Math.max(10,g.height||0)))continue;const P=w.length>=40&&w.at(-1)-w[0]>20,H=w[Math.floor(w.length/2)];for(const{k:B,x:U,z:N,gap:F}of L){if(Math.max(Math.abs(U)-c/2,Math.abs(N)-l/2)<=t||i(U,N))continue;const E=[s[0]-U*f-N*h,s[1]+U*h-N*f];if(a.roads?.some(ne=>(!P||ne.bridge||ne.tunnel||ne.width>10||v(ne))&&ne.points?.length&&nt(ne,E,!1)<(Math.SQRT2*t+oa(ne))**2)||!P&&F>=t*4)continue;const j=Math.max(0,(F/t-1.45)/(P?6-1.45:2.55)),D=1-j*j*(3-2*j);if(D<1e-6)continue;const I=p.get(B)||{sum:0,weight:0,blend:0};P&&(I.severe=!0),I.sum+=H*D,I.weight+=D,I.blend=Math.max(I.blend,D),p.set(B,I)}}if(!p.size)return;const d=e.slice();for(const[g,b]of p)d[g]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-e[g])*b.blend);for(let g=0;g<50;g++){let b=!1;for(const x of p.keys())for(const y of[x-1,x+1,x-n,x+n]){const M=Math.max(p.get(x).severe?t/3:t/4,Math.abs(e[x]-e[y])),L=d[x]-d[y];if(Math.abs(L)<=M+.001)continue;const w=Math.sign(L)*(Math.abs(L)-M);(d[x]-e[x])*w<=0||(d[x]-=Math.sign(w)*Math.min(Math.abs(w),Math.abs(d[x]-e[x])),b=!0)}if(!b){e.set(d);return}}}function v0({offset:e,light:t,locate:o,palette:n,interior:a,shade:s}){const r=t?16:10,c=Math.floor(540/r),l=new Map,i=new Map,u=new Map,f=[],h=[],p=[],m=[];function v(w,S){const k=w*512+S;if(!l.has(k)){const C=e[0]+r*w,A=e[1]+r*S,z=Math.hypot(w,S)*r>=110&&Math.hypot(w,S)*r<=540?o([C,A],r*.72):null;l.set(k,z)}return l.get(k)}const d=[],g=new Set;function b(w,S){const k=w*512+S;if(i.has(k))return i.get(k);const[C,A,z]=v(w,S),P=f.length/3,H=Math.sin(w*31.377+S*97.17)*12133,B=H-Math.floor(H);f.push(C,A+8+2*B,z),p.push(e[0]+r*w,e[1]+r*S),d.push(A);const U=new mt(n[Math.floor(B*n.length)]).multiplyScalar(.72+.35*B),N=s?.([e[0]+r*w,e[1]+r*S],U)??U;return h.push(N.r,N.g,N.b),i.set(k,P),P}function x(w,S){const k=Math.min(w,S)*65536+Math.max(w,S);u.delete(k)||u.set(k,[w,S])}for(let w=-c;w<c;w++)for(let S=-c;S<c;S++){if(!v(w,S)||!v(w+1,S)||!v(w+1,S+1)||!v(w,S+1)||!v(w+.5,S+.5))continue;const k=b(w,S),C=b(w,S+1),A=b(w+1,S+1),z=b(w+1,S);g.add(w*512+S),m.push(k,C,A,k,A,z),x(k,C),x(C,A),x(A,z),x(z,k)}if(!m.length)return null;const y=m.length/6,M=new Set;for(const[w,S]of u.values())M.add(w),M.add(S);for(const w of M){const S=f[w*3+1]-d[w];f[w*3+1]=d[w]+1.3+(S-8)*1.35}if(a)for(const w of g)[1,-1,512,-512,511,-511,513,-513].every(S=>g.has(w+S))&&a.add(w);for(const[w,S]of u.values()){const k=f.length/3;for(const C of[w,S])f.push(f[3*C],d[C]-1,f[3*C+2]),p.push(p[2*C],p[2*C+1]),h.push(...h.slice(3*C,3*C+3).map(A=>A*.32));m.push(S,w,k,S,k,k+1)}const L=new $t;return L.setAttribute("position",new yt(f,3)),L.setAttribute("color",new yt(h,3)),L.setAttribute("forestEN",new yt(p,2)),L.setIndex(m),L.computeVertexNormals(),L.userData.cells=y,L}function x0([e,t],o,n,a){const s=n?16:10;return a.has(Math.floor((e-o[0])/s)*512+Math.floor((t-o[1])/s))}function gl(e,t,o,n){if(!e||!Number.isInteger(t)||t<3||o<1||n<1||o>=t-1||n>=t-1)return null;const a=[];for(let r=n-1;r<=n+1;r++)for(let c=o-1;c<=o+1;c++){const l=4*(c+r*t),i=e[l],u=e[l+1],f=e[l+2];e[l+3]===255&&u>=25&&u<=145&&u-i>=9&&i<=u*.9&&f<=u*1.08&&f>=u*.43&&a.push([i,u,f])}if(a.length<7)return null;const s=[0,1,2].map(r=>a.map(c=>c[r]).sort((c,l)=>c-l)[a.length>>1]);return a.filter(r=>r.every((c,l)=>Math.abs(c-s[l])<=28)).length<6?null:s}function b0(e,t,o,n){if(!e||!Number.isInteger(t)||t<3||o<1||n<1||o>=t-1||n>=t-1)return null;const a=[];for(let r=n-1;r<=n+1;r++)for(let c=o-1;c<=o+1;c++){const l=4*(c+r*t),i=e[l],u=e[l+1],f=e[l+2];if(e[l+3]!==255)continue;const h=.2126*i+.7152*u+.0722*f;if(h<16||h>150)continue;const p=u>=i&&u+4>=f&&u-i<70&&u>22&&f<u*1.15,m=i>u+6&&i>f+4&&u>i*.38&&f<i*.85&&i<170;(p||m)&&a.push([i,u,f])}if(a.length<7)return null;const s=[0,1,2].map(r=>a.map(c=>c[r]).sort((c,l)=>c-l)[a.length>>1]);return a.filter(r=>r.every((c,l)=>Math.abs(c-s[l])<=28)).length<6?null:s}function vl(e,t){if(!t)return e;const o=new mt().setRGB(...t.map(r=>r/255),Tn),n=r=>r.r*.2126+r.g*.7152+r.b*.0722,a=n(e),s=n(o);if(!(a>0&&s>0))return e;o.multiplyScalar(a/s);for(const r of["r","g","b"])o[r]=Math.max(e[r]*.65,Math.min(e[r]*1.4,o[r]));return e.lerp(o,.5)}function y0(e){const t=Math.sqrt(e),o=new Map;function n(s){const r=Math.floor(s[0]/t)*65536+Math.floor(s[1]/t),c=o.get(r);c?c.push(s):o.set(r,[s])}function a([s,r],c){const l=Math.floor(s/t),i=Math.floor(r/t);for(let u=l-1;u<=l+1;u++)for(let f=i-1;f<=i+1;f++){const h=o.get(u*65536+f);if(h){for(const p of h)if((s-p[0])**2+(r-p[1])**2<c)return!0}}return!1}return{add:n,crowded:a}}const Ln=256;let _r;function M0(){const e=new Uint8Array(Ln*Ln*4);let t=2917;const o=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+o()*19,e[n+1]=o()*255,e[n+2]=90+o()*90,e[n+3]=255;for(let n=0;n<540;n++){const a=o()*Ln,s=o()*Ln,r=4+o()*9,c=115+o()*112,l=40+155*o();for(let i=Math.floor(s-r);i<=s+r;i++)for(let u=Math.floor(a-r);u<=a+r;u++){const f=(u-a)/r,h=(i-s)/r,p=f*f+h*h;if(p>.9+o()*.19)continue;const m=4*((i+Ln)%Ln*Ln+(u+Ln)%Ln),v=c*(.54+.38*Math.sqrt(Math.max(0,1-p))-.24*f+.18*h)*(.82+o()*.25);e[m]=Math.min(255,v),e[m+2]=l}}return e}function Xa(){_r??=M0();const e=new io(_r,Ln,Ln);return e.wrapS=e.wrapT=Lo,e.generateMipmaps=!0,e.minFilter=lo,e.magFilter=fn,e.needsUpdate=!0,e}const Vr={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Xs(e,t){const o=new _t(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:s,weather:r})=>{e.userData.leafSeason.value=s==="winter"?0:s==="spring"?.78:1,o.fromArray(Vr[s]||Vr.summer),r==="snow"?o.lerp(new _t(1.16,1.18,1.22),.42):r==="rain"&&o.multiplyScalar(.83)},!t)return o;const n=Xa(),a=t.material;return a.addEventListener("dispose",()=>n.dispose()),a.onBeforeCompile=s=>{s.uniforms.plants={value:n},s.uniforms.seasonTint={value:o},s.uniforms.groundLeafSeason=e.userData.leafSeason,s.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover; cropPhase=rowPhase;`),s.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; uniform float groundLeafSeason; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;
        if(enKind.z>-.5 && groundLeafSeason<.5){
          float y=dot(diffuseColor.rgb,vec3(.2126,.7152,.0722));
          vec3 dry=y*vec3(1.46,1.12,.67);
          diffuseColor.rgb=mix(diffuseColor.rgb,dry,enKind.z>.5&&enKind.z<1.5?.45:.84);
        }`)},o}const So=480,Zr=32;function xl(e,t){const o=[0];for(let n=t;n<e&&n<=So;n+=t)o.push(n);for(let n=So+Zr;n<e&&n<=2080;n+=Zr)o.push(n);return o.push(e),[...o.slice(1).reverse().map(n=>-n),...o]}function Wr(e,t,o,n){if(!e?.length)return null;const a=xl(2112,n),s=a.length,r=new Uint8Array(s*s),c=l=>{let i=0,u=s-1;for(;u-i>1;){const f=i+u>>1;a[f]<=l?i=f:u=f}return i};for(const l of e){const i=Array.from({length:s},()=>[]);for(const u of[l.points,...l.holes||[]]){if(!u?.length)continue;let[f,h]=In(u.at(-1),o,t);for(const p of u){const[m,v]=In(p,o,t),d=Math.min(h,v),g=Math.max(h,v),b=x=>h===v?f:f+(m-f)*(x-h)/(v-h);for(let x=c(d),y=c(g);x<=y;x++){const M=a[x];d<=M&&M<g&&i[x].push(b(M));const L=h===v?f:b(Math.max(d,M)),w=h===v?m:b(Math.min(g,a[x+1]));if(Math.max(L,w)<a[0]||Math.min(L,w)>a.at(-1)||d>a.at(-1)||g<a[0])continue;const S=c(Math.min(L,w)),k=c(Math.max(L,w))+1;for(let C=S;C<=k;C++)r[x*s+C]=r[(x+1)*s+C]=1}f=m,h=v}}i.forEach((u,f)=>{u.sort((h,p)=>h-p);for(let h=1;h<u.length;h+=2){const p=c(u[h-1]),m=c(u[h]);for(let v=p;v<=m;v++)a[v]>=u[h-1]&&a[v]<=u[h]&&(r[f*s+v]=1)}})}return(l,i)=>!!r[c(i)*s+c(l)]}function w0(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),o=256;try{t.width=t.height=o;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,o,o);const a=n.getImageData(0,0,o,o).data,s=(c,l,i=!1)=>{const u=Math.floor((c-e.west)*o/(e.east-e.west)),f=Math.floor((e.north-l)*o/(e.north-e.south));if(u<0||u>=o||f<0||f>=o)return null;const h=4*(u+f*o),p=a[h],m=a[h+1],v=a[h+2];return a[h+3]<=200?null:m>32&&m<154&&m>p*1.01&&m>v*1.15&&m-v>11?!0:i&&m>20&&m<106&&p<118&&m>=p*.87&&m>v*1.04&&m-v>4},r=(c,l)=>[Math.floor((c-e.west)*o/(e.east-e.west)),Math.floor((e.north-l)*o/(e.north-e.south))];return s.tone=(c,l)=>gl(a,o,...r(c,l)),s.dormant=(c,l)=>b0(a,o,...r(c,l)),s}catch{return null}finally{t.width=t.height=0}}function Go(e,t){const o=new Map,n=c=>Math.floor(c/48);function a(c,l=0,i=!1){if(!c.points?.length)return;let u=1/0,f=1/0,h=-1/0,p=-1/0;for(const[d,g]of c.points)u=Math.min(u,d),h=Math.max(h,d),f=Math.min(f,g),p=Math.max(p,g);const m=l+13,v={item:c,radius:l,road:i};for(let d=n(Math.max(u-m,e[0]-t));d<=n(Math.min(h+m,e[0]+t));d++)for(let g=n(Math.max(f-m,e[1]-t));g<=n(Math.min(p+m,e[1]+t));g++){const b=d*1e4+g;o.has(b)||o.set(b,[]),o.get(b).push(v)}}return{add:a,blocked:(c,l)=>o.get(n(c[0])*1e4+n(c[1]))?.some(({item:i,radius:u,road:f})=>nt(i,c,!f)<(u+l+.65)**2),contains:c=>o.get(n(c[0])*1e4+n(c[1]))?.some(({item:l})=>nt(l,c,!0)===0)}}function Da(e,t=Bi,o=!1){const n=new qn({color:e,side:t});return n.onBeforeCompile=a=>{a.fragmentShader=a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${o?"crownWeight":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function S0(e,t){const o=Da(16777215,Bi,!0),n=o.onBeforeCompile,a=fl();return o.userData.crownLayer=!0,t&&(o.defines={...o.defines,WINTER_STAND:1}),o.addEventListener("dispose",()=>a.dispose()),o.customProgramCacheKey=()=>(e?"horizon-ridge-v8":"horizon-crowns-v8")+(t?"-winter":""),o.onBeforeCompile=s=>{n(s),s.uniforms.crowns={value:a},s.uniforms.canopyRange={value:e||3200},e&&(s.fragmentShader=s.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),s.fragmentShader=`uniform float canopyRange; varying float ridgeY;
`+s.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          float climb=clamp(ridgeY/82.,0.,1.);
          float optical=(1.08*max(0.,metres-150.)/canopyRange)*mix(1.32,.56,climb);
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,clamp(1.-exp(-optical),0.,.86));
        #endif`),s.vertexShader=`attribute vec3 stand; varying float variation; varying float crownWeight; varying vec4 crownUV; varying float ridgeY;
`+s.vertexShader.replace("#include <project_vertex>",`
      vec3 root=(modelMatrix*instanceMatrix[3]).xyz;
      // Measure from this tree, not sea level. Fold out steep overhead
      // views before the upright card turns into a line.
      vec3 eye=cameraPosition-root;
      float downward=eye.y/max(1.,length(eye));
      // A customer can walk outside the near tree radius. In that case
      // keep the existing horizon crown opaque, rather than fading a
      // nearby tree with no detailed replacement. Still fade inside it.
      float nearZone=1.-smoothstep(110.,140.,length(cameraPosition.xz-modelMatrix[3].xz));
      float closeWeight=mix(smoothstep(2.,6.,length(eye)),smoothstep(10.,38.,length(eye)),nearZone);
      crownWeight=(1.-smoothstep(76.,190.,eye.y))*(1.-smoothstep(.72,.97,downward))*closeWeight;
      vec3 rightAxis=vec3(viewMatrix[0][0],0.,viewMatrix[2][0]);
      float width=length(instanceMatrix[0].xyz);
      float height=length(instanceMatrix[1].xyz);
      // The horizon group mirrors X, so this projection must also do so.
      vec3 point=root-position.x*width*rightAxis/max(.001,length(rightAxis));
      point.y+=position.y*height;
      ridgeY=point.y;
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
      float belly=.22*sin(clamp(local.y,0.,1.)*3.14159);
      float cone=conifer?clamp(mix(.88,.22,pow(local.y,1.25))+belly,.16,1.):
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
        reflectedLight.directDiffuse*=.80;`)},o}function L0({light:e,offset:t,place:o,blocked:n,slopeAt:a,elevAt:s,leafy:r}){const c=[{r:960,phase:.4,hill:3819056,pine:2373674,leaf:6965812,lit:7174728},{r:1240,phase:2.2,hill:5923920,pine:3822144,leaf:8020552,lit:9080944},{r:1560,phase:4.1,hill:9279652,pine:6978680,leaf:9209980,lit:11056316}],l=e?36:64,i=[],u=e?160:380,f=(h,p)=>{const m=Math.sin(h*12.9898+p*78.233)*43758.5453;return m-Math.floor(m)};for(const h of c)for(let p=0;p<l&&i.length<u;p++){const m=(p+.5)*2*Math.PI/l,v=Math.sin(m*2+h.phase),d=Math.sin(m*5.2+h.phase*1.4),g=Math.max(0,Math.min(1,.5+.5*(.68*v+.32*d))),b=g*g*(3-2*g);if(b<.24)continue;const x=h.r+Math.sin(m*3+h.phase)*42,y=-Math.sin(m),M=Math.cos(m),L=t[0]+x*Math.cos(m)+y*(f(p,h.r)-.5)*22,w=t[1]+x*Math.sin(m)+M*(f(h.r,p)-.5)*22,S=[L,w];if(n(S,8))continue;const k=o(S,8,1788,860);if(!k)continue;const C=!!r(L,w),A=Math.min(1,a(L,w)*4.2+Math.max(0,s(L,w)-4)/80+(C?.4:0));if(A<.12&&!C)continue;const[z,P,H]=k,B=(16+22*b)*(.5+.55*Math.max(A,.25)),U=34+18*b,N=U*(.62+.2*f(L,w)),F=f(L*1.7,w),E=f(w,L)>.5?1:-1;i.push([z,P+B*.38,H,U,B*.46,N,m,h.hill]),i.length<u&&i.push([z+y*U*.34,P+B*.72,H+M*U*.34,U*.48,B*.36,N*.44,m,F<.5?h.pine:h.leaf]),i.length<u&&b>.36&&i.push([z+M*E*U*.78,P+B*.58,H-y*E*U*.78,U*.36,B*.34,N*.32,m+E*.6,F>.4?h.pine:h.leaf])}return i}function k0({data:e,nearPoles:t=[],terrain:o,level:n,bearing:a=180,offset:s=[0,0],w:r=0,d:c=0,atlas:l,renderer:i,season:u,weather:f}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||h>=2||i?.capabilities?.maxTextureSize<1024)return null;const p=h>0||i?.capabilities?.maxTextureSize<2048,m=e.full||e,v=[...m.roads||e.roads||[],...e.distantRoads||[]],d=(e.forestLots||[]).filter(X=>X?.points?.length),g=[...new Set([...m.land||[],...e.land||[]])],b=[...g.filter(X=>X.kind==="wood"&&X.points?.length),...d],x=[...m.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=!!(n?.connected&&typeof o?.elevation=="function"),M=y&&x.length>0||d.length>0,{add:L,blocked:w}=Go(s,y?1800:601),S=Go(s,y?1800:601);for(const X of g)X.kind==="field"&&S.add(X,2);const k=(X,he)=>Ds(e.coverGrid,X,he)||S.blocked(X,he);for(const X of x)L(X);for(const X of[...g,...e.distantBeach||[],...o?.coast||[]])(!X.kind||X.kind==="water"||X.kind==="beach"||X.ocean)&&L(X,3);for(const X of v)L(X,(X.width||5)/2,!0);const C=X=>In(X,a,s),A=([X,he])=>Math.hypot(X-s[0],he-s[1]),z=(X,he,ae=600,ie=140+he)=>{if(A(X)<ie||A(X)>ae-he||tr(e,X)||w(X,he))return;const[le,Pe]=C(X);if(Math.abs(le)<r/2+he+15&&Math.abs(Pe)<c/2+he+15)return;const je=n?.(le,Pe)??0;if(Number.isFinite(je))return[le,je,Pe]},P=new wo,H=[],B=[],U=[],N=[],F=[];P.name="원경 · 수목과 전주 위치 추정",P.position.set(r/2,0,c/2),P.scale.x=-1,P.userData.siteBackdrop=!0;let E=419;const j=()=>(E=E*16807%2147483647)/2147483647,D=w0(l?.far),I=u==="winter"?[6840916,5726544,6249549]:u==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],ne=u==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],Le=[];let Ce=0;const T=(X,he)=>{if(u!=="summer"||!D?.tone||!(V.contains(X)||!K.contains(X)&&Et(e.coverGrid,...X)>.55))return he;const ae=D.tone(...X);return ae?(Ce++,vl(he,ae)):he},_=([X,he])=>{const ae=Math.sin(X*2.41+he*5.83)*10427.47,ie=ae-Math.floor(ae),le=Math.hypot(X-s[0],he-s[1]),Pe=ie<(le>720?.18:.46)+.21*Math.cos(X/28)+.19*Math.sin(he/35);Le.push(Math.abs(Math.floor(ae))%2,Number(Pe),ie);const je=Pe?ne:I;return{isConifer:Pe,color:T([X,he],new mt(je[Math.floor(j()*je.length)]).multiplyScalar(.82+j()*.2))}},q=p?M?880:245:M?3e3:680,V=Go(s,y?1800:601),K=Go(s,y?1800:601);for(const X of b){V.add(X);for(const he of X.holes||[])K.add({points:he})}for(const X of g)X.kind==="grass"&&K.add(X);const Q=(X,he)=>{if(!n)return 0;const[ae,ie]=C([X,he]),le=n(ae+12,ie),Pe=n(ae-12,ie),je=n(ae,ie+12),_e=n(ae,ie-12);return[le,Pe,je,_e].every(Number.isFinite)?Math.hypot(le-Pe,je-_e)/24:0},ee=(X,he)=>{if(!n)return 0;const[ae,ie]=C([X,he]),le=n(ae,ie);return Number.isFinite(le)?le:0},ue=(X,he,ae=!1)=>{const ie=[X,he];if(V.contains(ie))return!0;if(K.contains(ie))return!1;if(Et(e.coverGrid,X,he)>.5)return!0;if(Et(e.coverGrid,X,he,"grass")>.5)return!1;const le=!ae&&Q(X,he)>=.12;return D?.(X,he,le)??(M&&le&&ee(X,he)>12&&Et(e.coverGrid,X,he,"field")<.3)},Me={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},xe=new Set;if(y&&(b.length||e.coverGrid?.length||D)){const X=v0({offset:s,light:p,interior:xe,palette:[...ne,...I],shade:T,locate(he,ae){const[ie,le]=he;if(!(!V.contains(he)&&(K.contains(he)||Et(e.coverGrid,ie,le,"grass")>.5||!(Et(e.coverGrid,ie,le)>.55||D?.(ie,le,!0)&&Q(ie,le)>.15)))&&!(k(he,ae)||K.blocked(he,ae)))return z(he,ae,600,100)}});if(X){const he=Da(16777215,jn);he.vertexColors=!0;const ae=he.onBeforeCompile,ie=Xa();he.addEventListener("dispose",()=>ie.dispose()),he.customProgramCacheKey=()=>"forest-mass-6",he.onBeforeCompile=le=>{ae(le),le.uniforms.forestRange={value:Me[f]??Me.clear},le.uniforms.forestCrowns={value:ie},le.vertexShader=`attribute vec2 forestEN;varying vec2 forestPoint;varying float forestHeight;
`+le.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPoint=forestEN;forestHeight=position.y;`),le.fragmentShader=`varying vec2 forestPoint;varying float forestHeight;uniform float forestRange;uniform sampler2D forestCrowns;
`+le.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            float climb=clamp(forestHeight/96.,0.,1.);
            float optical=(1.08*max(0.,metres-150.)/forestRange)*mix(1.28,.58,climb);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,clamp(1.-exp(-optical),0.,.86));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          // Overlapping irregular canopy crowns, not a periodic sinusoidal grid.
          // Mipped texture samples suppress the distant checkerboard aliasing.
          vec2 f=forestPoint+vec2(forestHeight*.16,-forestHeight*.11);
          float broad=texture2D(forestCrowns,mat2(.83,.55,-.55,.83)*f/137.).r;
          float fine=texture2D(forestCrowns,mat2(.58,-.81,.81,.58)*f/53.).r;
          float lit=smoothstep(2.0,14.0,forestHeight);
          vec3 crown=mix(vec3(0.40,0.46,0.44),vec3(1.14,1.0,0.74),lit);
          diffuseColor.rgb*=crown*(.44+.64*broad+.26*fine);`)},Xe(new Qt(X,he),"산림 수관")}}const R=M?24:9,$=y0(R);function de(X,he=600,ae=!1){if(F.length>=q||!ae&&xe.size&&x0(X,s,p,xe))return;const ie=he>600&&A(X)>480,le=ae?1.38+.55*j():(ie?2.75:2.15)+j()*(ie?2.45:2.1),Pe=z(X,le,he);if(!Pe||k(X,le*1.06)||$.crowded(X,he>600?R:9))return;F.push(X),$.add(X);const{isConifer:je,color:_e}=_(X),[Z,ce,G]=Pe,J=le*(je?2.8+j()*1.35:2.3+j()*1.35),fe=j()*Math.PI*2;H.push([Z,ce+J*.5,G,le*(je?1.82:2.12),J,1,fe,_e]),he<=600&&B.push([Z,ce+J*.17-.3,G,.2,J*.35+.6,.2,fe,4932411])}if(y&&(D||e.coverGrid?.length||b.length)){const X=p?84:160,he=Math.floor(q*.8),ae=[];for(let ie=0;ie<X;ie++){const le=ie*(p?31:61)%X*2*Math.PI/X,Pe=Math.cos(le),je=Math.sin(le);let _e=-1/0,Z;const ce=[];for(let G=180;G<1740;G+=p?60:32){const J=[s[0]+G*Pe,s[1]+G*je];if(!ue(...J)||k(J,6))continue;const fe=z(J,6,1800);if(!fe)continue;const re=(fe[1]+10)/G;re>_e&&(_e=re,Z=J),M&&G<1580&&fe[1]>8&&ce.length<11&&Q(...J)>=.105&&ce.push(J)}Z&&ae.push({i:ie,c:Pe,s:je,centre:Z,bands:ce.filter(G=>G!==Z)})}for(let ie=0;ie<=11&&F.length<he;ie++)for(const{i:le,c:Pe,s:je,centre:_e,bands:Z}of ae){if(F.length>=he)break;if(ie>Z.length)continue;const ce=ie===0?_e:Z[(le+ie-1)%Z.length],G=ce===_e?p?3:6:p?1:2;for(let J=0;J<G&&F.length<he;J++){const fe=(J-(G-1)/2)*6.9+2*Math.sin(J*5+le),re=j()*12-6;let O=[ce[0]-je*fe+Pe*re,ce[1]+Pe*fe+je*re];if(!ue(...O)||k(O,6))continue;let pe=z(O,6,1800);if(!pe)continue;if(ie>0&&V.contains(O)){const Ge=((le+J+ie)%2?1:-1)*(9+re*.48),pt=[O[0]+Pe*Ge,O[1]+je*Ge],xt=V.contains(pt)&&!k(pt,6)&&z(pt,6,1800);xt&&Math.abs(xt[1]-pe[1])<7&&(O=pt,pe=xt)}const{isConifer:me,color:Fe}=_(O),[Ze,Qe,We]=pe,Ye=11.5+j()*10;H.push([Ze,Qe+Ye*.45,We,(me?7.8:9.4)+j()*2.8,Ye,1,0,Fe]),F.push(O),$.add(O)}}}const Se=F.length,ye={left:640},He=Ts(v).map(X=>cl(X,null,ye));if(b.length||e.coverGrid?.length||D){const X=Math.min(q,F.length+(p?32:96)),he=(le,Pe)=>ue(le,Pe,!0),ae=[];for(const le of He){if(le.bridge||le.tunnel||le.ramp||le.motorroad||!(le.width>=2&&le.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(le.roadClass))continue;let Pe=6;for(let je=1;je<le.points.length;je++){const[_e,Z]=le.points[je-1],ce=le.points[je][0]-_e,G=le.points[je][1]-Z,J=Math.hypot(ce,G);if(J>0&&J<2e3){for(;Pe<J;Pe+=11)for(const fe of[-1,1]){const re=fe*(le.width/2+5.7),O=[_e+(Pe*ce-re*G)/J,Z+(Pe*G+re*ce)/J],pe=A(O);pe>142&&pe<480&&ae.push({p:O,dist:pe,ux:ce/J,uy:G/J})}Pe-=J}}}let ie=0;for(const{p:le,ux:Pe,uy:je}of ae.sort((_e,Z)=>_e.dist-Z.dist)){if(F.length>=X||++ie>1200)break;const[_e,Z]=le;he(_e,Z)&&he(_e-2*Pe,Z-2*je)&&he(_e+2*Pe,Z+2*je)&&de(le,600,!0)}}const Ee=M?3800:2300;if(D||b.length||e.coverGrid?.length)for(let X=0;X<Ee&&F.length<q;X++){const he=X*2.39996323,ae=145+450*j(),ie=s[0]+ae*Math.cos(he),le=s[1]+ae*Math.sin(he);if(!ue(ie,le))continue;const Pe=4+Math.floor((M?10:9)*j());for(let je=0;je<Pe;je++){const _e=ie+j()*34-17,Z=le+j()*24-12;ue(_e,Z)&&de([_e,Z])}}if(M)for(let X=0;X<5400&&F.length<q;X++){const he=(X+317)*2.39996323,ae=220+1360*Math.sqrt(j()),ie=s[0]+ae*Math.cos(he),le=s[1]+ae*Math.sin(he);if(Q(ie,le)<.1||ee(ie,le)<=8||!ue(ie,le))continue;const Pe=2+Math.floor(4*j());for(let je=0;je<Pe&&F.length<q;je++){const _e=ie+j()*36-18,Z=le+j()*36-18;Q(_e,Z)>=.095&&ue(_e,Z)&&de([_e,Z],1650)}}const Ue=Go(s,601);F.forEach((X,he)=>{A(X)<=606&&Ue.add({points:[X,X]},H[he][3]/2,!0)});const qe=(X,he)=>{if(Ue.blocked(X,he))return;const ae=z(X,he,600,0);return ae&&{y:ae[1]}};for(const X of He){if(N.length>=(p?28:70))break;const he=X.width||5;if(X.bridge||X.tunnel||X.ramp||X.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(X.roadClass)||he<2||he>17||!X.points?.length)continue;let ae=Qi,ie=0,le;for(let Pe=1;Pe<X.points.length;Pe++){const[je,_e]=X.points[Pe-1],Z=X.points[Pe][0]-je,ce=X.points[Pe][1]-_e,G=Math.hypot(Z,ce);if(G>0&&G<3e3){for(;ae<G&&!(N.length>=(p?28:70));ae+=Un,ie+=Un){const J=Xi(he),fe=[je+(ae*Z-J*ce)/G,_e+(ae*ce+J*Z)/G];if(A(fe)+No<=Za){const Ye=t.find(pt=>pt.sign===1&&pt.width===he&&pt.roadClass===X.roadClass&&Math.hypot(pt.en[0]-fe[0],pt.en[1]-fe[1])<.01);if(!Ye){le=null;continue}const Ge={...Ye,station:ie,near:!0};le&&!le.near&&Wa(le,Ge,qe,B,4),le=Ge;continue}const re=z(fe,No,600,0);if(!re||N.some(Ye=>Math.hypot(Ye[0]-fe[0],Ye[1]-fe[1])<28))continue;N.push(fe);const[O,pe,me]=re,Fe=10.9+.9*Math.sin(fe[0]+fe[1]),Ze=Math.PI/2-Math.atan2(ce,Z)-a*Math.PI/180;U.push([O,pe+Fe*.5-.35,me,.34,Fe+.7,.34,Ze,7960171]),B.push([O,pe+Fe-.6,me,2.3,.22,.22,Ze,5262920]);const Qe=[-.91,-.49,.49,.91].map(Ye=>[O+Math.cos(Ze)*Ye,pe+Fe-.37,me-Math.sin(Ze)*Ye,.13,.24,.13,0,7831413]);B.push(...Qe);const We={station:ie,angle:Ze,sign:1,en:fe,top:pe+Fe-.25,studs:Qe};Wa(le,We,qe,B,4),le=We}ae-=G}}}function Xe(X,he){X.name=he,X.userData.siteBackdrop=X.userData.__noGtao=!0;const ae=X.userData.crownTop,ie=X.material.userData.crownLayer?(Number.isFinite(ae)?ae:H.reduce((le,Pe)=>Math.max(le,Pe[1]),0))+190:56;X.onBeforeRender=(le,Pe,je)=>{X.geometry.setDrawRange(0,je.matrixWorld.elements[13]>=ie?0:1/0)},P.add(X)}function Te(X,he,ae,ie=Da(16777215),le){const Pe=new so(he,ie,X.length),je=new $a,_e=new mt;Number.isFinite(le)&&(Pe.userData.crownTop=le),X.forEach(([Z,ce,G,J,fe,re,O,pe],me)=>{je.position.set(Z,ce,G),je.scale.set(J,fe,re),X[me][9]?je.quaternion.copy(X[me][9]):je.rotation.set(0,O,0),je.updateMatrix(),Pe.setMatrixAt(me,je.matrix),Pe.setColorAt(me,_e.set(pe))}),Xe(Pe,ae)}if(y){const X=L0({light:p,offset:s,place:z,blocked:w,slopeAt:Q,elevAt:ee,leafy:ue});if(X.length){const he=new qn({color:16777215});he.userData.crownLayer=!0;const ae=Xa();he.addEventListener("dispose",()=>ae.dispose()),he.customProgramCacheKey=()=>"ridge-lobe-1",he.onBeforeCompile=le=>{le.uniforms.ridgeCrowns={value:ae},le.vertexShader=`varying vec3 vRidgeWorld;varying vec3 vRidgeNormal;
`+le.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vec4 ridgeLocal=vec4(transformed,1.0);
          #ifdef USE_INSTANCING
            ridgeLocal=instanceMatrix*ridgeLocal;
          #endif
          vRidgeWorld=(modelMatrix*ridgeLocal).xyz;
          vRidgeNormal=objectNormal;`),le.fragmentShader=`varying vec3 vRidgeWorld;varying vec3 vRidgeNormal;uniform sampler2D ridgeCrowns;
`+le.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 p=vRidgeWorld.xz;
          float broad=texture2D(ridgeCrowns,mat2(.83,.55,-.55,.83)*p/92.).r;
          float fine=texture2D(ridgeCrowns,mat2(.58,-.81,.81,.58)*p/38.).r;
          float crest=clamp(vRidgeNormal.y*.5+.5,0.,1.);
          float near=1.0-clamp((length(vViewPosition)-680.0)/1500.0,0.0,1.0);
          float grain=.78+.22*broad+.10*fine;
          vec3 shade=mix(vec3(0.62,0.66,0.56),vec3(0.94,0.92,0.86),crest);
          diffuseColor.rgb*=mix(vec3(1.0),shade*grain,mix(0.28,0.9,near));`)};let ie=0;for(const le of X)ie=Math.max(ie,le[1]+le[4]);Te(X,new fc(1,20,14),"원경 능선",he,ie)}}if(H.length){const X=new To;X.setAttribute("stand",new Hs(new Float32Array(Le),3)),Te(H,X,"원경 수관",S0(y?Me[f]??Me.clear:0,u==="winter"))}U.length&&Te(U,new Ns(.5,.5,1,16),"원경 전주 몸통"),B.length&&Te(B,new Rs,"원경 줄기와 전주");const Ke=new Set([...e.buildings||[],...e.extra||[],...n?.connected?e.distantBuildings||[]:[]]),ht=[],dt=[];for(const X of x){if(ht.length>(p?3500:9600))break;if(Ke.has(X)||!(X.height>0&&X.height<=650)||!X.points?.length||X.points.some(Pe=>A(Pe)<140||A(Pe)>600))continue;const he=Pn(X,C,96);if(!he)continue;const ae=he.rings.flat(),ie=ae.map(([Pe,je])=>n?.(Pe,je)??0),le=ie.reduce((Pe,je)=>Pe+je,0)/ie.length+Number(X.height);if(!(!Number.isFinite(le)||Math.max(...ie)>=le)){for(const Pe of he.faces)for(const je of Pe)ht.push(ae[je][0],le,ae[je][1]);for(const Pe of he.rings)for(let je=0;je<Pe.length;je++){const[_e,Z]=Pe[je],[ce,G]=Pe.at(je-1),J=Math.min(n?.(_e,Z)??0,n?.(ce,G)??0)-.5;ht.push(_e,J,Z,_e,le,Z,ce,le,G,_e,J,Z,ce,le,G,ce,J,G)}Ke.add(X),X.height>=18&&dt.push(X)}}if(ht.length){const X=new $t;X.setAttribute("position",new yt(ht,3)),X.computeVertexNormals(),Xe(new Qt(X,Da(10328718,jn)),"원경 미표시 건물")}if(n){const X=[...dt];n.connected&&e.distantBuildings&&X.push(...e.distantBuildings);const he=kc(X,C,n,p);if(he){const ae=new qn({vertexColors:!0,side:jn});ae.polygonOffset=!0,ae.polygonOffsetFactor=-4,ae.polygonOffsetUnits=-16,ae.customProgramCacheKey=()=>"distant-apartment-v7",ae.onBeforeCompile=le=>{le.vertexShader=`attribute vec4 facade; varying vec4 vFacade;
`+le.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          vFacade=facade;`),le.fragmentShader=`varying vec4 vFacade;
`+le.fragmentShader.replace("#include <color_fragment>",`
          #include <color_fragment>
          float along=vFacade.x,t=vFacade.y,floors=max(vFacade.z,4.0),faceKind=vFacade.w;
          float metres=length(vViewPosition);
          vec3 concrete=diffuseColor.rgb;
          vec3 glass=vec3(0.015,0.020,0.026);
          vec3 wall=concrete;
          if(faceKind<-0.5){
            wall=concrete*mix(0.74,1.05,clamp(t/4.0,0.0,1.0));
          }else if(faceKind>4.5){
            float fu=fract(t*floors);
            float win=smoothstep(0.18,0.28,fu)*(1.0-smoothstep(0.56,0.68,fu));
            wall=mix(concrete*0.66,glass,win);
          }else if(faceKind>3.5){
            wall=concrete*vec3(0.82,0.78,0.72);
          }else{
            float fu=fract(t*floors);
            float fv=fract(along*(faceKind>0.5?0.36:0.28));
            float row=smoothstep(0.10,0.18,fu)*(1.0-smoothstep(0.46,0.58,fu));
            float bay=smoothstep(0.08,0.16,fv)*(1.0-smoothstep(0.74,0.88,fv));
            float recess=row*bay;
            vec3 slab=concrete*vec3(1.12,1.03,0.84);
            float lip=smoothstep(0.62,0.74,fu)*(1.0-smoothstep(0.88,0.97,fu));
            wall=mix(slab,mix(concrete*0.18,glass,0.92),recess);
            wall=mix(wall,concrete*vec3(0.62,0.56,0.48),lip*0.95);
          }
          float aerial=clamp((metres-220.0)/900.0,0.0,1.0);
          wall=mix(wall,vec3(0.62,0.68,0.74),aerial*0.22);
          diffuseColor.rgb=wall;`)};const ie=new Qt(he,ae);ie.renderOrder=3,Xe(ie,"원경 아파트")}}return P.children.length?(P.userData.sourceForestToneCount=Ce,P.userData.detailCounts={trees:F.length,poles:N.length,ridgeTrees:Se},{group:P,dispose(){P.removeFromParent();for(const X of P.children)X.dispose?.(),X.geometry.dispose(),X.material.dispose();P.clear()}}):null}function C0(e,t,o,n,a){const s=new Map,r=new Map,c=new Map,l=a?1:-1;for(let f=0;f<t.length/3;f++){const h=l*t[3*f],p=-t[3*f+1],m=t[3*f+2];for(const v of e)m>v.h&&v.contains(h,p)&&s.set(f,Math.min(s.get(f)??1/0,v.h))}if(!s.size)return n;const i=[],u=(f,h,p)=>{if(t[3*f+2]===p)return f;if(t[3*h+2]===p)return h;f>h&&([f,h]=[h,f]);const m=f===h?r:c,v=f+","+h;if(m.has(v))return m.get(v);const d=f===h?0:(p-t[3*f+2])/(t[3*h+2]-t[3*f+2]),g=(x,y,M)=>x[y*f+M]*(1-d)+x[y*h+M]*d,b=t.length/3;return t.push(g(t,3,0),g(t,3,1),p),o.push(g(o,2,0),g(o,2,1)),m.set(v,b),b};for(let f=0;f<n.length;f+=3){const h=n[f],p=n[f+1],m=n[f+2];if(!s.has(h)&&!s.has(p)&&!s.has(m)){i.push(h,p,m);continue}const v=Math.min(s.get(h)??1/0,s.get(p)??1/0,s.get(m)??1/0),d=[h,p,m],g=[],b=[];for(let x=0;x<3;x++){const y=d[x],M=d[(x+1)%3],L=t[3*y+2]-v,w=t[3*M+2]-v;if(L<=0&&g.push(y),L>=0&&b.push(u(y,y,v)),L*w<0){const S=u(y,M,v);g.push(S),b.push(S)}}for(const x of[g,b])for(let y=2;y<x.length;y++)i.push(x[0],x[y-1],x[y])}return i}function A0(e,t,o,n){let a=1/0,s=-1/0,r=1/0,c=-1/0;for(const[u,f]of t[0])a=Math.min(a,u),s=Math.max(s,u),r=Math.min(r,f),c=Math.max(c,f);if(Math.max(-a,s,-r,c)>=So-n)return;const l={points:t[0],holes:t.slice(1)},i=(u,f)=>u>=a&&u<=s&&f>=r&&f<=c&&nt(l,[u,f],!0)===0;for(let u=Math.ceil(a/n)*n;u<=s;u+=n)for(let f=Math.ceil(r/n)*n;f<=c;f+=n)if(e(u,f)>o-.1&&i(u,f)){(e.caps??=[]).push({h:o-.1,contains:i});return}}const bl=1520,Cn=1024,Oo=Cn/bl,bs=new WeakMap;function z0(e){const t=new Uint8Array(Cn*Cn);let o=18e5;for(const{points:n,width:a}of e){const s=Math.min(18,Math.max(.65,a*Oo*.5));for(let r=1;r<n.length;r++){let[c,l]=n[r-1],[i,u]=n[r];const f=Math.abs(i-c)<Math.abs(u-l);f&&([c,l]=[l,c],[i,u]=[u,i]),c>i&&([c,l,i,u]=[i,u,c,l]);const h=(i-c)*Oo,p=(u-l)*Oo;if(!(h>0))continue;const m=h*h+p*p;c=c*Oo+(Cn-1)/2,l=l*Oo+(Cn-1)/2;const v=Math.max(0,Math.ceil(c-s-1)),d=Math.min(Cn-1,c+h+s+1);for(let g=v;g<=d;g++){const b=l+p*Math.min(1,Math.max(0,(g-c)/h)),x=(s+1)*1.415,y=Math.max(0,Math.ceil(b-x)),M=Math.min(Cn-1,b+x);for(let L=y;L<=M;L++){if(--o<0)return null;const w=Math.max(0,Math.min(1,((g-c)*h+(L-l)*p)/m)),S=Math.sqrt((g-c-h*w)**2+(L-l-p*w)**2),k=f?g*Cn+L:L*Cn+g;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(s+.5-S))))}}}}return t}function P0(e){if(!e?.length)return null;bs.has(e)||bs.set(e,z0(e));const t=bs.get(e);if(!t)return null;const o=new io(t,Cn,Cn,sr);return o.generateMipmaps=!0,o.minFilter=lo,o.magFilter=fn,o.needsUpdate=!0,o}function F0(e,{data:t,bearing:o=180,offset:n=[0,0]}){const a=e.attributes.position,s=new Uint8Array(a.count*3),r=o*Math.PI/180,c=Math.cos(r),l=Math.sin(r),i=t?.coverGrid;if(i)for(let u=0;u<a.count;u++){const f=a.getX(u),h=a.getY(u),p=n[0]+f*c+h*l,m=n[1]-f*l+h*c;s[3*u]=Math.round(Et(i,p,m)*255),s[3*u+1]=Math.round(Et(i,p,m,"field")*255),s[3*u+2]=Math.round(Et(i,p,m,"grass")*255)}e.setAttribute("siteCover",new ko(s,3,!0))}function R0(e){const t=e.attributes.position,o=new Uint8Array(t.count).fill(255),n=e.siteGridCount??t.count;let a=1;for(;a<n&&t.getX(a)===t.getX(0);)a++;if(a>2&&n%a===0){const s=n/a;for(let r=0;r<n;r++){const c=Math.floor(r/a),l=r%a,i=t.getZ(r),u=t.getX(r),f=t.getY(r);let h=0;for(let p=-1;p<=1;p+=2){let m=0,v=0;for(let d=0;d<3;d++){const b=p*(d===0?1:d===1?3:8),x=r+b*a,y=r+b;c+b>=0&&c+b<s&&(m=Math.max(m,(t.getZ(x)-i)/Math.abs(t.getX(x)-u))),l+b>=0&&l+b<a&&(v=Math.max(v,(t.getZ(y)-i)/Math.abs(t.getY(y)-f)))}h+=Math.min(1,m)+Math.min(1,v)}o[r]=Math.round(255*(1-.23*h))}}e.setAttribute("siteSky",new ko(o,1,!0))}const Gr={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[5592131,10586978,11575415,9865590]},Or={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},B0=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,H0=`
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
    float street=texture2D(siteRoad,en/${bl}.+.5).r;
    float tail=smoothstep(${an-12}.,${an}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Bc}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Hc).toFixed(3)};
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
`;function N0(e,{w:t,d:o,grain:n,data:a,geometry:s,shore:r,weather:c="clear",season:l="summer",night:i,sun:u,groundSun:f,bearing:h=180,offset:p=[0,0]}){const m=e.material,v=m.clone();R0(s);const d=P0(a?.distantRoads),g=Xa(),b=h*Math.PI/180,x=new Float32Array([Math.cos(b),Math.sin(b),...p]),y=k=>{const C=new mt(k);return c==="snow"&&C.lerp(new mt(14937070),.81),c==="rain"&&C.multiplyScalar(.62),i&&C.multiply(new mt(3687519)),{value:C}},[M,L,w,S]=(Gr[l]||Gr.summer).map(y);return v.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",v.onBeforeCompile=function(k,C){m.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:d},sitePaving:y(7567226),siteShore:{value:r||null},siteSand:y(14929832),siteGrid:{value:x},siteFoliage:{value:g},siteNoise:{value:n},sitePad:{value:new vn(t/2,o/2)},siteSunDir:f||{value:new _t(...u?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:L,siteGrass:w,siteSoil:S,siteHaze:{value:new mt(Ui(c,i))},siteContrast:{value:i?.12:c==="clear"?1:.38},siteVisibility:{value:Or[c]??Or.clear}}),k.vertexShader=B0+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=H0+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=v,()=>{e.material===v&&(m.map=v.map,e.material=m),d?.dispose(),g.dispose(),v.dispose()}}function D0(e,t,o){const n=e.indexOf(0),a=t.indexOf(0),s=t.length;let r,c;const l={minimum:-1/0,ground:0};return(i,u)=>{if(i===r&&u===c||(r=i,c=u,l.minimum=-1/0,l.ground=0,n<0||a<0||!Number.isFinite(i)||!Number.isFinite(u)))return l;const f=i<0?-1:1,h=u<0?-1:1;let p=n-(i<0?1:0),m=a-(u<0?1:0),v=0;function d(g,b){l.minimum=Math.max(l.minimum,(b-.2)/g+1.7),g===1&&(l.ground=b)}for(;p>=0&&p+1<e.length&&m>=0&&m+1<s;){const g=i===0?1/0:e[i>0?p+1:p]/i,b=u===0?1/0:t[u>0?m+1:m]/u,x=Math.min(g,b,1),y=e[p+1]-e[p],M=t[m+1]-t[m],L=p*s+m,w=o.getZ(L),S=o.getZ(L+s+1),k=i/y-u/M;if(k!==0){const P=(e[p]/y-t[m]/M)/k;P>v&&P<x&&d(P,w+(S-w)*(i*P-e[p])/y)}const C=(i*x-e[p])/y,A=(u*x-t[m])/M,z=o.getZ(L+(C>A?s:1));if(d(x,w*(1-Math.max(C,A))+z*Math.abs(C-A)+S*Math.min(C,A)),x===1)break;g<=b&&(p+=f),b<=g&&(m+=h),v=x}return l}}const Ft=16,eo=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function U0(e,t,o,n,a,s){if(e.partial||!Number.isInteger(e.sourceZoom)||!e.coast?.length||!(s>3)||t?.gaps?.length)return 0;const r=(t?.full?.land||t?.land||[]).filter(l=>l.kind==="water"&&l.ocean&&l.points?.length>2);let c=1/0;for(const l of[...e.coast,...r])l.points?.length>2&&(c=Math.min(c,nt(l,o,!0)));return c>(Math.hypot(n,a)/2+32)**2&&c<=1700**2?-s:0}function j0({terrain:e,bearing:t=180,offset:o=[0,0],w:n,d:a,data:s,connected:r=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...o);if(!Number.isFinite(c))return null;const l=(s?.full?.land||s?.land||[]).filter(A=>A.kind==="water"&&!A.channel&&A.points?.length>2).map(A=>{let z=1/0,P=1/0,H=-1/0,B=-1/0;for(const[U,N]of A.points)z=Math.min(z,U),H=Math.max(H,U),B=Math.max(B,N),P=Math.min(P,N);return{a:A,l:z-44,b:P-44,r:H+44,t:B+44}}),i=t*Math.PI/180,u=Math.cos(i),f=Math.sin(i),h=r?So/Ft:16,p=2*h+1,m=new Float32Array(p*p),v=r?U0(e,s,o,n,a,c):0,d=v?l.filter(({a:A})=>A.ocean).map(({a:A})=>A):[],g=v?[...e.coast||[],...d]:[],b=r?Wr(v?g:e.coast,o,t,Ft):null,x=Math.min(44,Math.max(16,e.resolution||32)),y=g.map(A=>{let z=1/0,P=1/0,H=-1/0,B=-1/0;for(const[U,N]of A.points)z=Math.min(z,U),P=Math.min(P,N),H=Math.max(H,U),B=Math.max(B,N);return{a:A,l:z-x,b:P-x,r:H+x,t:B+x}});function M(A,z){let P=1/0;for(const{a:H,l:B,b:U,r:N,t:F}of y)if(!(A<B||A>N||z<U||z>F)&&(P=Math.min(P,nt(H,[A,z],!0)),P===0))break;return Math.sqrt(P)}const L=r&&e.coast?.length?[...(s?.land||[]).filter(A=>A.kind==="beach"),...s?.distantBeach||[]]:null,w=Wr(L,o,t,Ft);let S=0;function k(A,z){const P=Math.hypot(A,z);if(P>=2064)return v;const H=o[0]-A*u-z*f,B=o[1]+A*f-z*u;if(!v&&b?.(A,z))return 0;const U=v?M(H,B):1/0;if(U===0)return v;const N=Math.max(Math.abs(A)-n/2,Math.abs(z)-a/2);let F=eo((N-Ft)/32);if(v){if(!F)return 0;const ne=eo((2064-P)/220),Le=eo(U/x);for(const{a:ee,l:ue,b:Me,r:xe,t:R}of l)ee.ocean||H<ue||H>xe||B<Me||B>R||(F=Math.min(F,eo((Math.sqrt(nt(ee,[H,B],!0))-23)/21)));const Ce=P>2e3?2e3/P:1,T=o[0]+(H-o[0])*Ce,_=o[1]+(B-o[1])*Ce,q=e.edgeWeight?.(T,_)??1,V=q&&F?((e.surfaceElevation??e.elevation)(T,_)-c)*q*F:0;return((U<x?Math.max(v,V):V)*Le+v*(1-Le))*ne+v*(1-ne)}if(r&&(F*=eo((2064-P)/220)),w?.(A,z)&&(F*=.12),r||(F*=eo((243-P)/55)*eo((224-Math.max(Math.abs(H),Math.abs(B)))/45)),!F)return 0;for(const{a:ne,l:Le,b:Ce,r:T,t:_}of l){if(H<Le||H>T||B<Ce||B>_)continue;const q=Math.sqrt(nt(ne,[H,B],!0));if(F=Math.min(F,eo((q-23)/21)),F===0)break}if(!F)return 0;const E=P>2e3?2e3/P:1,j=o[0]+(H-o[0])*E,D=o[1]+(B-o[1])*E,I=e.edgeWeight?.(j,D)??1;return I?((e.surfaceElevation??e.elevation)(j,D)-c)*I*F:0}for(let A=-h;A<=h;A++)for(let z=-h;z<=h;z++){const P=k(A*Ft,z*Ft);if(!Number.isFinite(P))return null;m[(A+h)*p+z+h]=P,S=Math.max(S,Math.abs(P))}if(r&&S>=6&&g0({grid:m,step:Ft,extent:h,span:p,data:s,offset:o,bearing:t,w:n,d:a,protectedAt:(A,z)=>{if(b?.(A,z)||w?.(A,z))return!0;const P=[o[0]-A*u-z*f,o[1]+A*f-z*u];return l.some(({a:H})=>nt(H,P,!0)<44**2)||s.land?.some(H=>["field","wood","beach","water"].includes(H.kind)&&H.points?.length&&nt(H,P,!0)===0)}}),!r&&S<.25)return null;function C(A,z){if(r&&Math.max(Math.abs(A),Math.abs(z))>=So){const j=k(A,z);return Number.isFinite(j)?j:0}const P=A/Ft+h,H=z/Ft+h,B=Math.floor(P),U=Math.floor(H);if(B<0||B>=p-1||U<0||U>=p-1)return 0;const N=P-B,F=H-U,E=B*p+U;return(1-Math.max(N,F))*m[E]+Math.min(N,F)*m[E+p+1]+(N>F?(N-F)*m[E+p]:(F-N)*m[E+1])}return r&&(C.connected=!0,v&&(C.seaDatum=v),C.limitRoof=(A,z)=>A0(C,A,z,Ft)),C}function Ya(e,t,o,n,a){let s=Math.min(e(t,o),e(n,a));e.connected&&Math.max(Math.abs(t),Math.abs(o),Math.abs(n),Math.abs(a))>=So&&(s=Math.min(s,e((t+n)/2,(o+a)/2)));for(let r=0;r<3;r++){const c=r===0?t:r===1?o:t-o,l=r===0?n:r===1?a:n-a,i=Math.max(c,l);for(let u=(Math.floor(Math.min(c,l)/Ft)+1)*Ft;u<i;u+=Ft){const f=(u-c)/(l-c);s=Math.min(s,e(t+(n-t)*f,o+(a-o)*f))}}return s}function qa(e,t){if(!t)return;const o=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=o.map(()=>[]),a=e.attributes.position,s=l=>o.flatMap(([,i])=>Array.from(i.array.subarray(l*i.itemSize,(l+1)*i.itemSize))),r=l=>{let i=0;for(let u=0;u<o.length;u++){const f=o[u][1].itemSize;for(let h=0;h<f;h++,i++)n[u].push(i===1?l[i]+t(l[0],l[2]):l[i])}};function c(l,i){if(i===3){for(let b=2;b<l.length;b++)r(l[0]),r(l[b-1]),r(l[b]);return}const u=b=>i===0?b[0]:i===1?b[2]:b[0]-b[2];let f=1/0,h=-1/0;for(const b of l)f=Math.min(f,u(b)),h=Math.max(h,u(b));const p=Math.round((f+h)/(2*Ft))*Ft;if(p<=f+1e-5||p>=h-1e-5)return c(l,i+1);const m=[],v=[];let d=l.at(-1),g=u(d)-p;for(const b of l){const x=u(b)-p;if(g*x<0){const y=g/(g-x),M=d.map((L,w)=>L+(b[w]-L)*y);m.push(M),v.push(M)}x<=0&&m.push(b),x>=0&&v.push(b),d=b,g=x}m.length>=3&&c(m,i),v.length>=3&&c(v,i)}for(let l=0;l<a.count;l+=3)c([s(l),s(l+1),s(l+2)],0);o.forEach(([l,i],u)=>e.setAttribute(l,new ko(new i.array.constructor(n[u]),i.itemSize,i.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function I0(e){const t=e.attributes.position.array,o=e.index.array,n=new Float32Array(t.length);for(let s=0;s<o.length;s+=3){const r=3*o[s],c=3*o[s+1],l=3*o[s+2],i=t[l]-t[c],u=t[l+1]-t[c+1],f=t[l+2]-t[c+2],h=t[r]-t[c],p=t[r+1]-t[c+1],m=t[r+2]-t[c+2],v=u*m-f*p,d=f*h-i*m,g=i*p-u*h;for(let b=s;b<s+3;b++){const x=3*o[b];n[x]+=v,n[x+1]+=d,n[x+2]+=g}}for(let s=0;s<n.length;s+=3){const r=n[s],c=n[s+1],l=n[s+2],i=1/(Math.sqrt(r*r+c*c+l*l)||1);n[s]=r*i,n[s+1]=c*i,n[s+2]=l*i}const a=new ko(n,3);a.needsUpdate=!0,e.setAttribute("normal",a)}function fr(e,t,o=!1,n=!1){const{width:a,height:s}=e.parameters,r=t.connected?So/Ft:16,c=x=>{if(t.connected)return xl(n?Math.max(x/2,2112):x/2,Ft);const y=[-x/2];for(let M=-r;M<=r;M++)Math.abs(M*Ft)<x/2&&y.push(M*Ft);return y.push(x/2),y},l=c(a),i=c(s),u=[],f=[],h=[],p=i.length;function m(x,y){const M=o?x:-x,L=-y,w=u.length/3;return u.push(M,L,t(x,y)),f.push(M/a+.5,L/s+.5),w}for(const x of l)for(const y of i)m(x,y);function v(x,y,M){o?h.push(x,M,y):h.push(x,y,M)}for(let x=0;x<l.length-1;x++)for(let y=0;y<p-1;y++){const M=x*p+y,L=M+p,w=M+p+1,S=M+1,k=l[x],C=i[y],A=l[x+1],z=i[y+1];if(A-k===Ft&&z-C===Ft||Math.max(Math.abs(k),Math.abs(C),Math.abs(A),Math.abs(z))>r*Ft){v(M,L,w),v(M,w,S);continue}const P=Ft*(Math.floor(k/Ft)-Math.floor(C/Ft));if(k-z>=P||A-C<=P){v(M,L,w),v(M,w,S);continue}const H=[[M,k,C],[L,A,C],[w,A,z],[S,k,z]],B=[],U=[];for(let N=0;N<4;N++){const[F,E,j]=H[N],[,D,I]=H[(N+1)%4],ne=E-j-P,Le=D-I-P;if(ne>=0&&B.push(F),ne<=0&&U.push(F),ne*Le<0){const Ce=m(E+(D-E)*ne/(ne-Le),j+(I-j)*ne/(ne-Le));B.push(Ce),U.push(Ce)}}for(const N of[B,U])for(let F=2;F<N.length;F++)v(N[0],N[F-1],N[F])}const d=new $t,g=u.length/3,b=t.caps?C0(t.caps,u,f,h,o):h;return b!==h&&(d.siteGridCount=g),d.setAttribute("position",new yt(u,3)),d.setAttribute("uv",new yt(f,2)),d.setIndex(b),I0(d),d.parameters={...e.parameters},n&&!o&&(d.orbitSurface=D0(l,i,d.attributes.position)),d}function T0(e,t,o){if(!t)return;const n=new Map;function a(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const c=r.geometry,l=fr(c,t,!1,!!r.userData.reviewGround);let i;t.connected&&r.userData.reviewGround&&o?.grain&&r.material?.isMeshBasicMaterial&&(F0(l,o),i=N0(r,{...o,geometry:l})),n.set(r,{original:c,placed:l,reset:i}),r.geometry=l}const s=r=>a(r.child);return e.traverse(a),e.addEventListener("childadded",s),()=>{e.removeEventListener("childadded",s);for(const[r,{original:c,placed:l,reset:i}]of n)i?.(),r.geometry===l&&(r.geometry=c),l.dispose();n.clear()}}function Qr(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,o=document.createElement("canvas");try{let c=function(l,i){if(l<2||i<2||l>=t-2||i>=t-2)return null;const u=[];let f=255,h=0;for(let p=i-2;p<=i+2;p++)for(let m=l-2;m<=l+2;m++){const v=4*(p*t+m),d=a[v],g=a[v+1],b=a[v+2];a[v+3]===255&&g>=15&&g<=65&&g-d>=5&&b>=g*.35&&b<=g*1.12&&(u.push([d,g,b]),f=Math.min(f,g),h=Math.max(h,g))}return u.length<21||h-f<8||h-f>42?null:[0,1,2].map(p=>u.map(m=>m[p]).sort((m,v)=>m-v)[u.length>>1])};o.width=o.height=t;const n=o.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const a=n.getImageData(0,0,t,t).data,s=(l,i,u=!1)=>{const f=Math.floor(t*(l-e.west)/(e.east-e.west)),h=Math.floor(t*(e.north-i)/(e.north-e.south));if(!(f>=0&&h>=0&&f<t&&h<t))return null;const p=4*(f+h*t),m=a[p],v=a[p+1],d=a[p+2];return a[p+3]<=200?null:v>32&&v<152&&v>m*1.03&&v>d*1.16&&v-d>12?!0:u&&v>20&&v<105&&m<118&&v>=m*.88&&v>d*1.05&&v-d>4},r=(l,i)=>[Math.floor(t*(l-e.west)/(e.east-e.west)),Math.floor(t*(e.north-i)/(e.north-e.south))];return s.tone=(l,i,u=!1)=>{const[f,h]=r(l,i);return gl(a,t,f,h)??(u?c(f,h):null)},s.canopy=(l,i,u)=>{const[f,h]=r(l,i),p=s.tone(l,i,u);if(!p)return!1;if(u)return!0;if(f<2||h<2||f>=t-2||h>=t-2||p[1]>108)return!1;let m=255,v=0,d=0;for(let g=h-2;g<=h+2;g++)for(let b=f-2;b<=f+2;b++){const x=4*(g*t+b),y=a[x],M=a[x+1],L=a[x+2];a[x+3]===255&&M>=25&&M<=145&&M-y>=9&&L<=M*1.08&&L>=M*.43&&(m=Math.min(m,M),v=Math.max(v,M),d++)}return d>=21&&v-m>=12&&v-m<=48},s}catch{return null}finally{o.width=o.height=0}}const Xo=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),ys=(e,t,o)=>[...new Set([...e||[],...t||[],...o||[]])].filter(Xo),Wn=Za;function E0({data:e,terrain:t,level:o,bearing:n=180,offset:a=[0,0],w:s,d:r,atlas:c,renderer:l,season:i,seasonMode:u,layout:f,sun:h,weather:p,night:m}={}){if(!e||!(s>0&&r>0)||!a.every(Number.isFinite)||!Number.isFinite(n))return null;const v=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,d=Zl(v),g=l?.capabilities?.maxTextureSize??4096;if(d<2||g<1024)return null;const b=d===2||g<2048,x=b?6:12,y=b?28:64,M=Z=>In(Z,n,a),L=o||f?.level||(()=>0),w=e.full||e,S=(e.roads||[]).filter(Xo),{visual:k}=Gs({...e,roads:S,full:e.full&&{...w,roads:w.roads||S}}),C=rl(k,M,s,r,a),A=ys(w.buildings,e.buildings,e.extra),z=ys(w.land,e.land,e.distantBeach),P=(e.forestLots||[]).filter(Xo),H=[...z.filter(Z=>Z.kind==="wood"),...P],B=z.filter(Z=>Z.kind==="field"),U=(Z,ce)=>{if(!o&&!f?.level)return 0;const G=L(Z+4,ce),J=L(Z-4,ce),fe=L(Z,ce+4),re=L(Z,ce-4);return[G,J,fe,re].every(Number.isFinite)?Math.hypot(G-J,fe-re)/8:0};let N=P.length>0;if(!N&&(o||f?.level))for(let Z=0;Z<16;Z++){const ce=Z*Math.PI/8;if(U(85*Math.cos(ce),85*Math.sin(ce))>=.14){N=!0;break}}const F=b?N?108:38:N||H.length?320:180,E=[],j=[],D=[],I=[],ne=[];function Le(Z,ce=0,G=!0,J=!1){let fe=1/0,re=-1/0,O=1/0,pe=-1/0;for(const[Ze,Qe]of Z.points)fe=Math.min(fe,Ze),re=Math.max(re,Ze),O=Math.min(O,Qe),pe=Math.max(pe,Qe);const[me,Fe]=a;me<fe-Wn-ce||me>re+Wn+ce||Fe<O-Wn-ce||Fe>pe+Wn+ce||E.push({row:Z,l:fe-ce,r:re+ce,b:O-ce,t:pe+ce,pad:ce,closed:G,fence:J})}for(const Z of[...A,...(e.distantBuildings||[]).filter(Xo)])Le(Z,.45);for(const Z of[...z,...(t?.coast||[]).filter(Xo)])(!Z.kind||Z.ocean||["water","beach"].includes(Z.kind))&&Le(Z,1);for(const Z of ys(w.roads,k.roads,e.distantRoads))Le(Z,(Z.width||5)/2+.45,!1);for(const Z of C)Le({points:[Z.a,Z.b]},Z.width/2+.22,!1,Z.kind==="fence");for(const Z of e.gates||[])Le({points:[Z]},2.5,!1);for(const Z of e.gaps||[])Le({points:[[Z.west,Z.north],[Z.east,Z.north],[Z.east,Z.south],[Z.west,Z.south]]});f?.group?.traverse?.(Z=>{for(const ce of Z.userData.treeShadows||[])j.push(ce)});function Ce(Z,ce,G=!1,J=!1,fe=null,re=!1){const[O,pe]=Z,[me,Fe]=M(Z);if(Math.hypot(me,Fe)+ce>Wn||Math.max(Math.abs(O),Math.abs(pe))+ce>an||Math.abs(me)<s/2+(re?3:15)+ce&&Math.abs(Fe)<r/2+(re?3:15)+ce)return;for(const Ge of E){if(O+ce<Ge.l||O-ce>Ge.r||pe+ce<Ge.b||pe-ce>Ge.t||G&&Ge.fence)continue;if((Ge.row.points.length===1?(O-Ge.row.points[0][0])**2+(pe-Ge.row.points[0][1])**2:nt(Ge.row,Z,Ge.closed))<=(Ge.pad+ce)**2)return}const Ze=J?.61:1;if(!re&&j.some(Ge=>Ge!==fe&&(Ge.x-me)**2+(Ge.z-Fe)**2<((Ge.r+ce)*Ze+(J?0:.28))**2))return;const Qe=L(me,Fe);if(!Number.isFinite(Qe))return;const We=J?1.35:.65,Ye=J?.35:.1;for(const[Ge,pt]of[[ce,0],[0,ce],[-ce,0],[0,-ce]]){const xt=L(me+Ge,Fe+pt);if(!Number.isFinite(xt)||Math.abs(xt-Qe)>ce*We+Ye)return}return{x:me,y:Qe,z:Fe,r:ce,phase:O*2.137+pe*4.711}}let T=0;const _=C.filter(Z=>Z.kind==="fence").sort((Z,ce)=>{const G=((Z.a[0]+Z.b[0])*.5-a[0])**2+((Z.a[1]+Z.b[1])*.5-a[1])**2,J=((ce.a[0]+ce.b[0])*.5-a[0])**2+((ce.a[1]+ce.b[1])*.5-a[1])**2;return G-J}),q=b?2.4:2;for(const Z of _){if(T>=y)break;const[ce,G]=Z.a,J=Z.b[0]-ce,fe=Z.b[1]-G,re=Math.hypot(J,fe),O=Math.max(1,Math.ceil(re/q)),pe=Z.height??1.4,me=Z.agri?.075:.095,Fe=Z.agri?4020292:5988711,Ze=Z.agri?6060131:9212568;for(let Qe=0;Qe<=O&&T<y;Qe++){const We=Ce([ce+J*Qe/O,G+fe*Qe/O],.12,!0);if(!We)continue;const{x:Ye,y:Ge,z:pt}=We;j.push(We),T++,I.push([Ye,Ge+pe*.5-.11,pt,me,pe+.22,me,0,Fe],[Ye,Ge+pe+.02,pt,me*1.34,.06,me*1.34,0,Ze])}}const V=(Z,ce)=>Z[0]-ce[0]||Z[1]-ce[1],K=Ts(S);let Q=K;K.length===S.length?k.roads!==S&&(Q=Ts(k.roads)):K.some(Z=>Z.points.length>2)&&(Q=Gs({roads:K}).visual.roads);const ee=[],ue=[];for(const Z of Q){if(Z.bridge||Z.tunnel||Z.ramp||Z.motorroad||!["minor","service","tertiary","secondary"].includes(Z.roadClass)||!(Z.width>=2&&Z.width<=14)||D.length>=x)continue;let ce=Qi,G=0,J;const fe=Z.points.reduce((re,O,pe,me)=>pe?re+Math.hypot(O[0]-me[pe-1][0],O[1]-me[pe-1][1]):0,0);for(let re=1;re<Z.points.length&&D.length<x;re++){const[O,pe]=Z.points[re-1],me=Z.points[re][0]-O,Fe=Z.points[re][1]-pe,Ze=Math.hypot(me,Fe);if(Ze>0&&Ze<2e3){for(;ce<Ze&&D.length<x;ce+=Un){if(G+ce<4||fe-G-ce<4||ce<4&&re>1&&!Is(Z.points[re-2],Z.points[re-1],Z.points[re])||Ze-ce<4&&re+1<Z.points.length&&!Is(Z.points[re-1],Z.points[re],Z.points[re+1]))continue;const Qe=G+ce,We=-Math.atan2(Fe,me)-n*Math.PI/180+Math.PI/2,Ye=De=>[O+(ce*me-De*Fe)/Ze,pe+(ce*Fe+De*me)/Ze],Ge=Xi(Z.width),pt=Ye(Ge);if(Math.hypot(pt[0]-a[0],pt[1]-a[1])+No>Wn)continue;const xt=J?.sign===-1&&Math.abs(Qe-J.station-Un)<.01;for(let De=xt?-1:0;De<=1;De++){const $e=De===0?1:-1,ft=$e===1?pt:Ye(-Ge),wt=Ce(ft,No);if(!wt||D.some(ze=>Math.hypot(ze.x-wt.x,ze.z-wt.z)<23))continue;const{x:Pt,y:se,z:Ae}=wt,Re=8.65+.36*Math.sin(Pt+Ae);if(De<0&&!Wa(J,{sign:$e,station:Qe,angle:We,en:ft,top:se+Re-.13},(ze,Oe)=>Ce(ze,Oe,!1,!1,J.pos),null))continue;D.push(wt),I.push([Pt,se+Re/2-.3,Ae,.21,Re+.6,.21,0,10328462,!0],[Pt,se+Re-.43,Ae,2.15,.13,.13,We,7169886]);for(const ze of[-.91,-.49,.49,.91])I.push([Pt+Math.cos(We)*ze,se+Re-.25,Ae-Math.sin(We)*ze,.11,.24,.11,0,7831413]);const te={pos:wt,en:ft,sign:$e,angle:We,width:Z.width,roadClass:Z.roadClass,station:Qe,top:se+Re-.13,studs:I.slice(-4)};if(Wa(J,te,(ze,Oe)=>Ce(ze,Oe,!1,!1,J.pos),I)&&ee.push({points:[J.en,ft],bottom:Math.min(J.top,te.top)-.62}),J=te,ue.push(te),$e===1&&Math.hypot(Pt,Ae)>Za-Un-No)for(const ze of[-Un,Un]){if(te.station+ze<0||te.station+ze>fe)continue;const Oe=[ft[0]+ze*me/Ze,ft[1]+ze*Fe/Ze],[Je,ot]=M(Oe);if(Math.hypot(Je,ot)+No<=Za)continue;const W=L(Je,ot);Number.isFinite(W)&&ee.push({points:[ft,Oe],bottom:Math.min(te.top,W+9.75)-.62})}j.push(wt);break}}G+=Ze,ce-=Ze}}}const Me=Qr(c?.near),xe=Qr(c?.far),R=(Z,ce,G=!1)=>Me?.(Z,ce,G)??xe?.(Z,ce,G),$=(Z,ce)=>Z.some(G=>nt(G,ce,!0)===0),de=z.filter(Z=>Z.kind==="grass").concat(H.flatMap(Z=>(Z.holes||[]).map(ce=>({points:ce}))));let Se=13791;const ye=()=>(Se=Se*16807%2147483647)/2147483647;function He(Z,ce,G=!1,J=!1){if(!J&&(Ds(e.coverGrid,Z,ce)||B.some(re=>nt(re,Z,!0)<=ce*ce)))return;const fe=Ce(Z,ce,!1,G);if(fe){for(const re of ee)if(nt(re,Z,!1)<(ce+1.1)**2&&(fe.cap=Math.min(fe.cap??1/0,re.bottom-fe.y-1.85),fe.cap<2))return;return fe}}function Ee(Z,ce=!1){j.push(Z);const{x:G,y:J,z:fe,r:re}=Z,O=ce?.58+re*(.64+.46*ye()):.48+re*(.55+.5*ye()),pe=ce?re*(.76+.22*ye()):re*(.72+.28*ye());ne.push([G,J-.15,fe,re,O,pe,ye()*6.283,new mt(.72+.24*ye(),.75+.22*ye(),.7+.22*ye()),ce?1:0,null,Z.cap,Z.phase])}const Ue=ts(e),qe=Ue!=="rural"||!!Me,Xe=[],Te=[[2,0],[-2,0],[0,2],[0,-2]];for(const Z of qe?Q:[]){if(Z.bridge||Z.tunnel||Z.ramp||Z.motorroad||!(Z.width>=2&&Z.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(Z.roadClass))continue;const ce=[];let G=6;for(let J=1;J<Z.points.length;J++){const[fe,re]=Z.points[J-1],O=Z.points[J][0]-fe,pe=Z.points[J][1]-re,me=Math.hypot(O,pe);if(me>0&&me<2e3){for(;G<me;G+=11){const Fe=G;for(const Ze of[-1,1]){const Qe=Ze*(Z.width/2+3.1),We=[fe+(Fe*O-Qe*pe)/me,re+(Fe*pe+Qe*O)/me],Ye=Math.hypot(We[0]-a[0],We[1]-a[1]);Ye<Wn&&ce.push({p:We,dist:Ye,tangent:[O/me,pe/me]})}}G-=me}}ce.sort((J,fe)=>J.dist-fe.dist||V(J.p,fe.p)),ce.forEach((J,fe)=>Xe.push({...J,rank:fe}))}for(const{p:Z,tangent:ce}of Xe.sort((G,J)=>G.rank-J.rank||G.dist-J.dist||V(G.p,J.p))){if(ne.length>=(b?16:32))break;let G=Z;if(Ue!=="industrial"&&Me&&Me(...Z)!==null){let re=-1;for(const O of[0,-2,2,-4,4]){const pe=[Z[0]+O*ce[0],Z[1]+O*ce[1]];if(!Me(...pe)||$(B,pe))continue;let me=0,Fe=0;for(const[Qe,We]of Te)Me(pe[0]+Qe,pe[1]+We)&&me++,Me(pe[0]+Qe*2.6,pe[1]+We*2.6)&&Fe++;if(me<3||Fe===4||Ue==="rural"&&Fe>=3||[-5,-3,3,5].every(Qe=>Me(pe[0]+Qe*ce[0],pe[1]+Qe*ce[1])))continue;const Ze=me-Fe*.45-Math.abs(O)*.09;Ze>re&&(G=pe,re=Ze)}if(re<0)continue}else if(Ue==="rural")continue;if($(B,G))continue;const J=1.32+ye()*1.15;if(Ue==="industrial"&&!(R(...G)&&Te.filter(([re,O])=>R(G[0]+re,G[1]+O)).length>=3))continue;const fe=He(G,J);!fe||ne.some(([re,,O])=>Math.hypot(fe.x-re,fe.z-O)<8)||Ee(fe,!1)}const Ke=ne.length;let ht=0;const dt=Math.min(F-ne.length,b?24:84);for(const Z of Bf(B,a,Wn,dt,ce=>He(ce,1.18,!1,!0))){const ce=He(Z,1.18,!1,!0);if(ce&&(ce.cap=Math.min(ce.cap??1/0,3.1+.42*Math.sin(ce.phase)),Ee(ce),++ht>=dt))break}const X=[],he=b?8:6;if(Me?.canopy&&(i!=="winter"||u==="now")){let Z=function(pe,me){const[Fe,Ze]=pe,Qe=$(H,pe)||Et(e.coverGrid,Fe,Ze)>=.52;if(de.some(Ye=>nt(Ye,pe,!0)<=me*me)||!Qe&&Et(e.coverGrid,Fe,Ze,"grass")>.5||!Me.canopy(Fe,Ze,Qe)||Ds(e.coverGrid,pe,me)||B.some(Ye=>nt(Ye,pe,!0)<=me*me)||ee.some(Ye=>nt(Ye,pe,!1)<(me+1.1)**2))return;const We=Ce(pe,me,!1,!0,null,!0);return We&&(We.mapped=Qe),We};const ce=[],G=he*.5,J=Math.floor((Wn-4)/he),fe=new Map,re=(pe,me)=>{const Fe=pe+":"+me;return fe.has(Fe)||fe.set(Fe,Z([a[0]+pe*he,a[1]+me*he],G)),fe.get(Fe)},O=(pe,me)=>{const Fe=Math.sin(pe*31.377+me*97.17)*12133;return Fe-Math.floor(Fe)};for(let pe=-J;pe<J;pe++)for(let me=-J;me<J;me++){if(!re(pe,me)||!re(pe+1,me)||!re(pe,me+1)||!re(pe+1,me+1))continue;const Fe=O(pe,me),Ze=O(me+73,pe-31),Qe=a[0]+(pe+.5+.2*(Fe-.5))*he,We=a[1]+(me+.5+.2*(Ze-.5))*he,Ye=he*(.49+.08*Fe),Ge=Z([Qe,We],Ye);if(!Ge)continue;const pt=2.2+1.15*Ze,xt=new mt(.78+.16*Fe,.84+.14*Ze,.75+.19*Fe),De=i==="summer"?vl(xt,Me.tone(Qe,We,Ge.mapped)):xt;ce.push({order:O(pe+111,me-43),row:[Ge.x,Ge.y-.15,Ge.z,Ye,pt,Ye*(.83+.18*Ze),Fe*6.283,De,0,null,void 0,Ge.phase]})}for(const pe of ce.sort((me,Fe)=>me.order-Fe.order).slice(0,b?112:220))X.push(pe.row),j.push({x:pe.row[0],z:pe.row[2],r:pe.row[3]})}const ae=b?N?920:380:N||H.length?2600:1100;if(Me||xe||H.length||e.coverGrid?.length||N)for(let Z=0;Z<ae&&ne.length<F;Z++){const ce=Z*2.399963,G=16+116*Math.sqrt(ye()),J=a[0]+G*Math.cos(ce),fe=a[1]+G*Math.sin(ce),re=[J,fe],[O,pe]=M(re),me=U(O,pe)>=.15,Fe=$(H,re);if(!Fe&&$(de,re))continue;const Ze=Fe||Et(e.coverGrid,J,fe)>=.52;if(!Ze&&Et(e.coverGrid,J,fe,"grass")>.5)continue;if(!Ze){if(me&&!Me&&!xe){if(A.some(We=>nt(We,re,!0)<225))continue}else if(!R(J,fe,me)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([We,Ye])=>R(J+We,fe+Ye,me)).length<(me?2:3))continue}const Qe=He(re,1.25+(Ze?2.85:2.35)*ye(),Ze||me);Qe&&Ee(Qe,ye()<(me||$(P,re)?.54:.44))}if(!ne.length&&!I.length&&!X.length)return null;const ie=new wo,le=new $a,Pe=new mt;ie.name="근경 식생·도로변 시설",ie.userData.siteBackdrop=!0,ie.userData.counts={trees:ne.length,roadside:Ke,poles:D.length,posts:T},ht&&(ie.userData.counts.orchardTrees=ht),X.length&&(ie.userData.counts.forestCells=X.length),ie.position.set(s/2,0,r/2),ie.scale.x=-1;function je(Z,ce,G,J){const fe=new so(ce,G,J.length);fe.name=Z,fe.receiveShadow=!0,fe.userData.siteBackdrop=fe.userData.__noGtao=!0,J.forEach(([re,O,pe,me,Fe,Ze,Qe,We],Ye)=>{le.position.set(re,O,pe),le.scale.set(me,Fe,Ze),J[Ye][9]?le.quaternion.copy(J[Ye][9]):le.rotation.set(0,Qe,0),le.updateMatrix(),fe.setMatrixAt(Ye,le.matrix),fe.setColorAt(Ye,Pe.set(We))}),ce.morphAttributes.position&&(J.forEach((re,O)=>fe.setMorphAt(O,{morphTargetInfluences:[re[8]?1:0]})),fe.morphTexture.needsUpdate=!0),ie.add(fe)}if(X.length){const Z=new wo,ce=Xs(Z,null);Z.userData.applySeason({season:i});const G=Ur(!1,!0);Qa(Z,"근경 항공 숲 수관",G,ce,"canopy");const J=Z.children.at(-1);Z.remove(J),J.geometry.setAttribute("treePhase",new Hs(Float32Array.from(X,fe=>fe[11]),1)),J.geometry.userData.cells=X.length,je(J.name,J.geometry,J.material,X),ie.children.at(-1).userData.estimated=!0}I.length&&je("도로변 전주·울타리 기둥",Tf(I),new qn,I);let _e;if(ne.length){const Z=Xs(ie,null);ie.userData.applySeason({season:i});const ce=[],G=[ne.filter(J=>!J[8]),ne.filter(J=>J[8]===1)];for(let J=0;J<2&&J<ne.length;J++){const fe=G[J];if(!fe.length)continue;const re=J===1,O=Ur(re,b);let pe=0;for(let Fe=1;Fe<O.pos.length;Fe+=3)pe=Math.max(pe,O.pos[Fe]);for(const Fe of fe)Fe[10]&&(Fe[4]=Math.min(Fe[4],Fe[10]/pe)),ce.push({x:Fe[0],z:Fe[2],r:Fe[3],h:pe*Fe[4],evergreen:re,phase:Fe[11]});Qa(ie,"근경 수목",O,Z,re?"pine":"broad");const me=ie.children.at(-1);ie.remove(me),me.geometry.setAttribute("treePhase",new Hs(Float32Array.from(fe,Fe=>Fe[11]),1)),je(me.name,me.geometry,me.material,fe)}if(delete ie.userData.treeShadows,l?.domElement&&(_e=ml([],ce,L)),_e){if(o||f?.level){const J=_e.mesh.geometry;_e.mesh.geometry=fr(J,L,!0),J.dispose()}_e.mesh.name="근경 수목 그림자",_e.paint(p,m,h?.dir?{dir:[-h.dir[0],h.dir[1],h.dir[2]]}:h,i),ie.add(_e.mesh)}}return{group:ie,poleEnds:ue,dispose(){ie.removeFromParent(),_e&&(ie.remove(_e.mesh),_e.dispose(),_e=null);for(const Z of ie.children)Z.dispose?.(),Z.geometry.dispose(),Z.material.dispose();ie.clear()}}}const Ro=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],Yo=512;function _0(e,t,o,n){return o!==0?!1:e?.some(a=>{if(!n.includes(a.jimok)||a.points?.length<3||!a.points)return!1;let s=1/0,r=1/0,c=-1/0,l=-1/0;for(const[i,u]of a.points){if(!Number.isFinite(i)||!Number.isFinite(u))return!1;s=Math.min(s,i),r=Math.min(r,u),c=Math.max(c,i),l=Math.max(l,u)}return c>=t[0]-150&&s<=t[0]+150&&l>=t[1]-150&&r<=t[1]+150})??!1}function V0(e,t=[0,0],o=1){return _0(e,t,o,["답","전"])}const Ms=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Z0=`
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
}`,W0=`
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
}`,G0=`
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
}`;function Xr(e,t){const o=new Hi(e,t,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of o.textures)n.minFilter=fn,n.magFilter=fn,n.wrapS=aa,n.wrapT=aa,n.generateMipmaps=!1;return o}function O0(e,t,o=[0,0]){const n=t?.image;if(!e?.render||!n?.width||!n?.height)return null;const a=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),s=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),r=Xr(a,s),c=Xr(a,s),l=new $t;l.setAttribute("position",new yt([-1,-1,0,3,-1,0,-1,3,0],3));const i=new uc(-1,1,1,-1,0,1),u=new hc,f=new Qt(l,null);f.frustumCulled=!1,u.add(f);const h=new ls({glslVersion:cs,vertexShader:Ms,fragmentShader:Z0,uniforms:{nearMap:{value:t},texel:{value:new vn(1/n.width,1/n.height)},castNeutral:{value:new vn(o[0]||0,o[1]||0)}},depthTest:!1,depthWrite:!1}),p=new ls({glslVersion:cs,vertexShader:Ms,fragmentShader:W0,uniforms:{featA:{value:c.textures[0]},featB:{value:c.textures[1]},stepUv:{value:new vn(1/a,1/s)}},depthTest:!1,depthWrite:!1}),m=new ls({glslVersion:cs,vertexShader:Ms,fragmentShader:G0,uniforms:{srcA:{value:r.textures[0]},srcB:{value:r.textures[1]},axisStep:{value:new vn(1/a,0)}},depthTest:!1,depthWrite:!1}),v=e.getRenderTarget(),d=e.autoClear;try{e.autoClear=!1,f.material=h,e.setRenderTarget(c),e.render(u,i),f.material=p,e.setRenderTarget(r),e.render(u,i),f.material=m,e.setRenderTarget(c),e.render(u,i),m.uniforms.srcA.value=c.textures[0],m.uniforms.srcB.value=c.textures[1],m.uniforms.axisStep.value.set(0,1/s),e.setRenderTarget(r),e.render(u,i)}catch{return r.dispose(),null}finally{e.setRenderTarget(v),e.autoClear=d,c.dispose(),h.dispose(),p.dispose(),m.dispose(),l.dispose()}return{weightA:r.textures[0],weightB:r.textures[1],width:a,height:s,bytes:a*s*4*2,dispose(){r.dispose()}}}const Q0=`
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
};`;async function X0(e,t,o){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Q0],{type:"text/javascript"})),a=new Worker(n);return new Promise((s,r)=>{const c=()=>{o?.removeEventListener("abort",l),a.terminate(),URL.revokeObjectURL(n)},l=()=>{c(),r(new DOMException("Aborted","AbortError"))};if(o?.aborted){l();return}o?.addEventListener("abort",l,{once:!0}),a.onmessage=i=>{c(),s(i.data?.ok?new Uint8Array(i.data.buffer):null)},a.onerror=()=>{c(),s(null)},a.postMessage({urls:e,size:t})})}async function Y0(e,t,o){const n=t*t*4,a=new Uint8Array(n*e.length),s=document.createElement("canvas");s.width=s.height=t;try{const r=s.getContext("2d",{willReadFrequently:!0});for(let c=0;c<e.length;c++){const l=await fetch(e[c],{mode:"same-origin",credentials:"omit",signal:o});if(!l.ok)throw new Error("material");const i=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||i.width!==t||i.height!==t)throw new Error("material size");r.drawImage(i,0,0),a.set(r.getImageData(0,0,t,t).data,c*n)}finally{i.close()}}return a}finally{s.width=s.height=0}}async function q0(e,t){const n=globalThis.location?.href??"http://127.0.0.1/",a=new URL("./pbr/ground/1024/drygrass_albedo.webp",n).href,s=await fetch(a,{mode:"same-origin",credentials:"omit",signal:e});if(!s.ok)throw new Error("straw");const r=await createImageBitmap(await s.blob(),{colorSpaceConversion:"none"}),c=new or(r);return c.addEventListener("dispose",()=>r.close?.()),c.colorSpace=ja,c.wrapS=c.wrapT=Lo,c.generateMipmaps=!0,c.minFilter=lo,c.magFilter=fn,c.anisotropy=t,c.needsUpdate=!0,c}async function Yr(e,t,o=Ro){const a=globalThis.location?.href??"http://127.0.0.1/",s=o.map(l=>new URL(`./ground-pbr/512/${l}.jpg`,a).href),r=await X0(s,Yo,e)??await Y0(s,Yo,e),c=new dc(r,Yo,Yo,o.length);return c.wrapS=c.wrapT=Lo,c.generateMipmaps=!0,c.minFilter=lo,c.magFilter=fn,c.anisotropy=t,c.needsUpdate=!0,c}function K0(e,t,o,n,a=[0,0],s=!1){const r=e.domElement;let c,l=!1,i=t;const u=new io(new Uint8Array([168,146,118,255]),1,1);u.colorSpace=ja,u.wrapS=u.wrapT=Lo,u.needsUpdate=!0;const f={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanResidueReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new _t(...n.dir).normalize()},fieldStraw:{value:u},fieldStrawReady:{value:0}};let h=!1,p=!1,m=null,v=Array.isArray(a)?a:[0,0];function d(M){p||(i=M,!(l||!M?.near?.texture)&&(m?.dispose(),m=O0(e,M.near.texture,v),f.scanWeightA.value=m?.weightA??null,f.scanWeightB.value=m?.weightB??null,f.scanWeightsReady.value=m?1:0))}d(t);async function g(){const M=c=new AbortController,{signal:L}=M,w=setTimeout(()=>M.abort(),14e3);try{const S=e.capabilities.getMaxAnisotropy?.()||1;let k=s?[...Ro,"residue","farmfurrow"]:Ro;const C=new AbortController,A=()=>C.abort();L.addEventListener("abort",A,{once:!0});const z=setTimeout(A,2500),P=q0(C.signal,S).catch(()=>null).finally(()=>{clearTimeout(z),L.removeEventListener("abort",A)});let H;try{try{H=await Yr(L,S,k)}catch(U){if(k===Ro||L.aborted)throw U;k=Ro,H=await Yr(L,S,k)}}catch(U){throw A(),P.then(N=>N?.dispose()),U}const B=await P;if(p||l||L.aborted||c!==M)throw H.dispose(),B?.dispose(),new Error("aborted");f.scanDetail.value=H,f.scanReady.value=1,f.scanResidueReady.value=k.length>Ro.length?1:0,B&&(f.fieldStraw.value&&f.fieldStraw.value!==u&&f.fieldStraw.value.dispose(),f.fieldStraw.value=B,f.fieldStrawReady.value=1),r.dataset.groundDetail=`${Yo}x${k.length}`,o()}catch{!p&&!l&&c===M&&(r.dataset.groundDetail="fallback")}finally{clearTimeout(w)}}function b(){c?.abort(),c=null,f.scanReady.value=f.scanWeightsReady.value=f.scanResidueReady.value=0,f.fieldStrawReady.value=0,f.scanDetail.value?.dispose(),f.scanDetail.value=null,f.fieldStraw.value&&f.fieldStraw.value!==u&&(f.fieldStraw.value.dispose(),f.fieldStraw.value=u),m?.dispose(),m=null,f.scanWeightA.value=f.scanWeightB.value=null,h&&delete r.dataset.groundDetail,h=!1}function x(){l=!0,b()}function y(){if(!(!l||p)){l=!1;try{d(i)}catch{m=null}o()}}return r.addEventListener?.("webglcontextlost",x),r.addEventListener?.("webglcontextrestored",y),{uniforms:f,setCast(M){v=Array.isArray(M)?M:[0,0]},updateAtlas(M){d(M)},consider(M){h||p||l||Math.abs(M.position.y)>260&&M.matrixWorld.elements[9]>.7||(h=!0,r.dataset.groundDetail="loading",g())},dispose(){p=!0,r.removeEventListener?.("webglcontextlost",x),r.removeEventListener?.("webglcontextrestored",y),i=null,b(),u.dispose()}}}const qr=`
 uniform highp sampler2DArray scanDetail;
 uniform sampler2D scanWeightA, scanWeightB;
 uniform vec3 scanLight;
 uniform float scanReady, scanWeightsReady, scanResidueReady;

 // 정삼각형 격자 무게중심 확률 패치 회전: 2m 타일 반복 줄무늬를 없애면서 미분(gx,gy)은 연속 유지
 void isoPatchCorner(vec2 vertex, vec2 p, vec2 dx, vec2 dy, float layer, float w, inout vec4 acc) {
  vec3 h = fract(vec3(vertex.xyx) * vec3(0.1031, 0.1030, 0.0973) + vec3(0.36, 0.62, 0.17 + layer * 0.19));
  h += dot(h, h.yzx + 33.33);
  h = fract((h.xxy + h.yzz) * h.zyx);
  vec2 axis = h.xy * 2.0 - 1.0;
  axis = dot(axis, axis) < 0.0001 ? vec2(1.0, 0.0) : normalize(axis);
  mat2 rot = mat2(axis, vec2(-axis.y, axis.x));
  mat2 frame = rot * (h.z < 0.28 ? 0.67 : 1.0);
  vec3 s = textureGrad(scanDetail, vec3(frame * p + h.yz, layer), frame * dx, frame * dy).rgb;
  acc += w * vec4(s.x - 0.5, (s.yz - 0.5) * 2.0 * rot, h.x - 0.5);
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
  vec4 acc = vec4(0.0);
  isoPatchCorner(cell + vec2(side), p, dx, dy, layer, bw.x, acc);
  isoPatchCorner(cell + vec2(1.0 - side, side), p, dx, dy, layer, bw.y, acc);
  isoPatchCorner(cell + vec2(side, 1.0 - side), p, dx, dy, layer, bw.z, acc);
  float gain = min(1.42, inversesqrt(dot(bw, bw)));
  float foot = max(length(dx), length(dy));
  float mipComp = 1.0 + 0.36 * smoothstep(0.0025, 0.018, foot) * (1.0 - smoothstep(0.06, 0.14, foot));
  vec3 grain = acc.xyz * (gain * mipComp);
  // Reuse the three patch seeds for metre-scale wear without another texture tap.
  // Dry soil varies most. Dark compacted patches have softer microrelief.
  // Keep the broad tone independent of mip compensation and fade it at distance.
  if (layer < 2.5) {
   float wear = acc.w * (1.0 - smoothstep(.025, .12, foot));
   float strength = layer < .5 ? .064 : (layer < 1.5 ? .045 : .094);
   grain.x += wear * strength;
   grain.yz *= 1.0 + wear * (layer > 1.5 ? .46 : .28);
  }
  return grain;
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

 float groundFinish(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint, out vec3 tint, bool parcelRows, bool mappedPaddy, bool exactField) {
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
  // Dry straw or exposed earth in a mapped agricultural parcel is not an
  // active green crop. The source colour is evidence, not the cadastral use.
  float dryField=landHint.y*smoothstep(-.02,.04,photoSrgb.r-photoSrgb.g)
    *smoothstep(.04,.12,photoSrgb.g-photoSrgb.b);
  float fieldBoost = landHint.y * nonPaved * 0.35;
  if (fieldBoost > 0.005) {
   float stripe = smoothstep(0.08, 0.35, w6);
   w2 += fieldBoost * dryField;
   w6 += fieldBoost * (1.0-dryField) * stripe;
   w5 += fieldBoost * (1.0-dryField) * (1.0 - stripe);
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
  float plants = max(greenPeak, max(landHint.x, landHint.y*(1.-dryField)));
  tint = vec3(1.) + w2 * vec3(.16,-.03,-.20) + w3 * vec3(.03,0.,-.04)
       + plants * (w4 * vec3(-.13,.08,-.28) + (w5+w6) * vec3(.02,.05,-.26));
  // Only boost confirmed soil layers with a warm red-brown source. Do not turn dry fields green.
  float ochre=smoothstep(.035,.115,photoSrgb.r-photoSrgb.g)*smoothstep(.02,.095,photoSrgb.g-photoSrgb.b)
    *clamp(w2+landHint.y*(w5+w6),0.,1.);
  tint=mix(tint,vec3(1.29,.96,.67),ochre);
  tint /= dot(tint,vec3(.2126,.7152,.0722));
  // Retain the photo hue on dry agricultural ground while keeping soil
  // microrelief; avoid turning a harvested paddy into a lush field.
  float sourceY=max(.001,dot(photoSrgb,vec3(.2126,.7152,.0722)));
  tint=mix(tint,photoSrgb/sourceY,.88*dryField);

  // The cover shader already supplies one row axis per agricultural
  // parcel. Retain crop colours but use soil microrelief underneath:
  // a second directional atlas creates crossed rows at walking height.
  float sourceRow=w6;
  if(parcelRows){
    w2 += w5 + w6;
    w5 = 0.0;
    w6 = 0.0;
  }
  // Cadastral use is a location, not a harvest date. Preserve the old
  // seven materials on generic land, yards, green fields and wet plots.
  float w7=0.,w8=0.;
  if((mappedPaddy||exactField) && scanResidueReady>.5 && scanWeightsReady>.5){
   float warmDry=landHint.y*smoothstep(-.035,.025,photoSrgb.r-photoSrgb.g)
      *smoothstep(.035,.11,photoSrgb.g-photoSrgb.b);
   // Bright sandy yards can overlap old agricultural parcels in the map.
   // Do not infer crop fibres from a pale, ambiguous source surface.
   float dryEvidence=warmDry*smoothstep(.16,.50,w2)*smoothstep(.22,.42,sourceY)
      *(1.-smoothstep(.57,.67,sourceY))
      *(1.-smoothstep(.012,.055,peakRatio));
   if(mappedPaddy) w7=w2*.91*dryEvidence;
   if(exactField) w8=w2*.82*dryEvidence*smoothstep(.08,.30,sourceRow)*smoothstep(.18,.48,length(dir2));
   w2-=w7+w8;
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
  if (w7 > 0.015) { detailAcc += w7 * 1.18 * sampleIsoLayer(en, 2.0, 7.0); activeW += w7; }
  if (w8 > 0.015) { detailAcc += w8 * 1.25 * sampleAlignedLayer(en, 2.1, 8.0, dir2); activeW += w8; }
  if (activeW > 0.001) detailAcc /= activeW;

  // 여러 재질이 50:50 섞이는 경계에서도 분산 감쇠(√(Σw²))로 결이 흐려지지 않게 대비 보정
  float w2Sum = w0*w0 + w1*w1 + w2*w2 + w3*w3 + w4*w4 + w5*w5 + w6*w6 + w7*w7 + w8*w8;
  detailAcc *= min(1.32, inversesqrt(max(0.25, w2Sum)));

  // Metric relief for exposed mineral surfaces only. Keep crop and turf contrast unchanged.
  float mineral = clamp(w0 + w1 + w2 + w3, 0., 1.);
  float closeRelief = mineral * (1.-smoothstep(.065,.36,length(fwidth(en))));
  detailAcc.x *= 1. + .31*closeRelief;
  vec2 slope = detailAcc.yz * (.62 + .24*closeRelief);
  vec2 horiz = mat2(blendGrid.x, blendGrid.y, blendGrid.y, -blendGrid.x) * slope;
  vec3 n = normalize(vec3(horiz.x, sqrt(max(0.12, 1.0 - dot(slope, slope))), horiz.y));
  float photoY = dot(photoSrgb, vec3(0.2126, 0.7152, 0.0722));
  // 짙은 건물·수목 그림자 속에서는 직사광 미세 음영을 줄이고 차폐 결(detailAcc.x) 위주로 표현
  float sunVis = smoothstep(0.08, 0.28, photoY);
  float deltaShade = (dot(n, scanLight) - scanLight.y) * sunVis;
  return 1.0 + (detailAcc.x * 1.05 + deltaShade * 0.52)*(1.+.24*ochre);
 }

 float groundFinish(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint, out vec3 tint, bool parcelRows, bool mappedPaddy) {
  return groundFinish(en,uvN,photoSrgb,landHint,tint,parcelRows,mappedPaddy,false);
 }
 float groundFinish(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint, out vec3 tint, bool parcelRows) {
  return groundFinish(en,uvN,photoSrgb,landHint,tint,parcelRows,false,false);
 }
 float computeGroundGrain(vec2 en, vec2 uvN, vec3 photoSrgb, vec2 landHint) {
  vec3 tint;
  return groundFinish(en,uvN,photoSrgb,landHint,tint,false);
 }
 vec3 applyRoadGrain(vec2 en, vec3 baseRgb, float surface) {
  // Array layer IDs differ from the road surface IDs. Never blend layers at boundaries.
  bool slab=surface==1.||surface==2., soil=surface==4., gravel=surface==3.||surface==6.;
  float layer=slab?1.:(soil?2.:(gravel?3.:0.));
  float sizeM=slab?2.7:(soil?2.15:(gravel?2.45:2.3));
  vec3 d=sampleIsoLayer(en,sizeM,layer);
  vec2 slope=d.yz*(slab?.54:(soil||gravel?.92:.71));
  vec2 horiz = mat2(blendGrid.x, blendGrid.y, blendGrid.y, -blendGrid.x) * slope;
  vec3 n = normalize(vec3(horiz.x, sqrt(max(0.12, 1.0 - dot(slope, slope))), horiz.y));
  float gain=slab?.86:(soil?1.27:(gravel?1.18:.99));
  float grain=1.+d.x*gain+(dot(n,scanLight)-scanLight.y)*(slab?.32:(soil||gravel?.55:.43));
  float keepPaint = smoothstep(0.51, 0.77, max(baseRgb.g, baseRgb.r));
  return mix(applyLuminanceGrain(baseRgb,grain),baseRgb,surface==0.?keepPaint:0.);
 }
`,Kr=[60,80],Ua=`smoothstep(${Kr[0]}.,${Kr[1]}.,length(blendView))`,ws=new WeakMap;function yl(e){return ws.has(e)||ws.set(e,{value:0}),ws.get(e)}function $r(e,t=0){yl(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0,eu(e)}const qo="paveAsphaltV1",$0=`
float paveHash(vec2 a){
  vec3 p=fract(a.xyx*.1031);
  p+=dot(p,p.yzx+33.33);
  return fract((p.x+p.y)*p.z);
}
float paveNoise(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(paveHash(i),paveHash(i+vec2(1.,0.)),f.x),
    mix(paveHash(i+vec2(0.,1.)),paveHash(i+vec2(1.,1.)),f.x),f.y);
}
`,J0=`
  // ${qo} — macro aggregate, wheel polish and a dusty edge on grey pavement only.
  float paveY=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
  float paveBias=abs(gl_FragColor.r-gl_FragColor.g)+abs(gl_FragColor.b-gl_FragColor.g);
  float paveGate=(1.-smoothstep(.034,.062,paveBias))*smoothstep(.18,.26,paveY)*(1.-smoothstep(.56,.70,paveY));
  if(paveGate>.001){
    vec2 paveP=enBlend;
    vec2 paveA=mat2(.829,-.559,.559,.829)*paveP;
    vec2 paveB=mat2(-.309,.951,-.951,-.309)*paveP;
    float paveN1=paveNoise(paveP*.22+vec2(4.2,-7.1));
    float paveN2=paveNoise(paveA*.13+vec2(2.2,11.));
    float paveN3=paveNoise(paveB*1.35+vec2(8.4,1.7));
    float paveN4=paveNoise(vec2(paveP.x*.055,paveP.y*.48)+vec2(3.3,9.));
    float paveN5=paveNoise(paveA*3.4);
    float paveProc=(paveN1-.5)*3.25+(paveN2-.5)*2.50+(paveN3-.5)*1.75+(paveN4-.5)*2.05+(paveN5-.5)*.85;
    float paveTrack=smoothstep(.42,.78,paveNoise(vec2(paveP.x*.62,paveP.y*.05)))*smoothstep(.38,.7,paveN4);
    float paveCrack=smoothstep(.74,.9,paveNoise(paveB*vec2(.4,2.6)))*smoothstep(.5,.72,paveN3);
    float paveLift=clamp(1.95+paveProc-paveTrack*.16-paveCrack*.14,.70,3.15);
    vec3 paveLin=pow(max(gl_FragColor.rgb,vec3(0.)),vec3(2.2))*paveLift;
    vec3 paveOut=pow(clamp(paveLin,vec3(0.),vec3(1.)),vec3(1./2.2));
    gl_FragColor.rgb=mix(gl_FragColor.rgb,paveOut,paveGate);
  }
`;function eu(e){e?.traverse?.(t=>{const o=t?.isMesh?t.material:null;if(!t?.userData?.reviewGround||!o?.isMaterial||o.userData?.[qo])return;o.userData[qo]=!0;const n=o.onBeforeCompile,a=o.customProgramCacheKey?.bind(o);o.customProgramCacheKey=()=>(a?a():"")+"|"+qo,o.onBeforeCompile=function(s,r){n.call(this,s,r);const c=s.fragmentShader,l="gl_FragColor.rgb=underSnow(gl_FragColor.rgb,enBlend,dot(photoRaw,vec3(.2126,.7152,.0722)),smoothstep(0.,5.,blendMargin(uvF,blendFarBounds))*(1.-paddyFlood));";!c.includes(l)||c.includes(qo)||(c.includes("float paveHash")||(s.fragmentShader=$0+s.fragmentShader),s.fragmentShader=s.fragmentShader.replace(l,l+`
`+J0))},o.needsUpdate=!0})}function tu(e,t,o,n,a){const s=new Map;function r(l){const i=t?.__neoTexCache?.near,u=l?.material;if(!i||u?.map!==i||!u.isMeshBasicMaterial||!u.transparent||!l.userData.siteBackdrop||s.has(l))return;const f=u.clone(),h=l.geometry.parameters,p=l.position,m=({position:v})=>new _t((v.x-p.x)/h.width,(v.z-p.z)/h.height,Math.max(v.y,2)/h.width);f.color.setHex(n?11780828:o==="rain"?7702166:o==="cloudy"?14936303:16777215),f.customProgramCacheKey=()=>u.customProgramCacheKey()+"|site-yard-v2-"+Number(n),f.onBeforeCompile=function(v,d){u.onBeforeCompile.call(this,v,d),v.uniforms.yardAerialRadius=yl(e),v.vertexShader=`varying vec3 blendView;
`+v.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(v.uniforms.yardKey={value:m(a[0])},v.uniforms.yardFill={value:m(a[1])},v.uniforms.yardRatio={value:new vn(1,h.height/h.width)}),v.fragmentShader=v.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Ua};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=f,s.set(l,()=>{l.material===f&&(l.material=u),f.dispose()})}for(const l of e.children)r(l);const c=l=>r(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of s.values())l();s.clear()}}const Ys=Math.PI/180,nu=2*Math.PI*6378137,ou=Math.atan(Math.sinh(Math.PI))/Ys,au=19,su=(e,t)=>(e%t+t)%t,Yn=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function ru(e,t){const o=2**t;return{n:o,step:e.metres/o,x:e.x*o,y:e.y*o}}function iu(e,t,o){const{c:n,s:a}=e;return[-t*n+o*a,-t*a-o*n]}function Ml(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function lu(e,t){return Ml(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function wl(e,t,[o,n,a]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[o,n],[o+a,n],[o+a,n+a],[o,n+a]]}}function qs(e,t,o,n,a){const{x:s,y:r,n:c,step:l}=ru(e,t),i=n/l,u=Math.floor(s-i),f=Math.ceil(s+i),h=Math.max(0,Math.floor(r-i)),p=Math.min(c,Math.ceil(r+i)),m=f-u,v=p-h;if(m<1||v<1||m>c||m*v>a)return null;const d=(x,y)=>iu(e,(x-s)*l,(r-y)*l),g=[];for(let x=h;x<p;x++)for(let y=u;y<f;y++){const M={z:t,x:su(y,c),y:x},L=[d(y,x),d(y+1,x),d(y+1,x+1),d(y,x+1)];g.push(wl({tile:M,col:y-u,row:x-h,inner:o,outer:n,corners:L},M,[0,0,1]))}const b={z:t,columns:m,rows:v,metresPerTile:l,west:(u-s)*l,north:(r-h)*l,corners:[d(u,h),d(f,h),d(f,p),d(u,p)]};return{cells:g,bounds:b}}function Jr(e={}){const{origin:t,offset:o=[0,0],bearing:n=180,nearRadius:a=170,farRadius:s=920,farZoom:r=16,maxTiles:c=74}=e||{},{longitude:l,latitude:i}=t||{};if(!Array.isArray(o)||o.length!==2||![l,i,n,a,s,...o].every(Number.isFinite)||Math.abs(l)>180||Math.abs(i)>ou||!(a>0&&s>a)||![16,17].includes(r)||!Number.isSafeInteger(c)||c<0)return Yn("invalid");const u=i*Ys,f=n%360*Ys,h=nu*Math.cos(u),p={metres:h,c:Math.cos(f),s:Math.sin(f),x:(l+180)/360+o[0]/h,y:(1-Math.asinh(Math.tan(u))/Math.PI)/2-o[1]/h};if(Math.abs(o[0])>h/2||s>=h/2||p.y-s/h<0||p.y+s/h>1)return Yn("extent");const m=qs(p,au,0,a,c);if(!m)return Yn("budget");const v=m.cells;for(let d=r;d>=16;d--){const g=qs(p,d,a,s,c-v.length);if(!g)continue;const b=g.cells;return{mode:"aerial",reason:null,frame:p,nearRadius:a,farRadius:s,farZoom:d,near:v,far:b,nearGrid:m.bounds,farGrid:g.bounds,tiles:[...v,...b].map(x=>x.tile)}}return Yn("budget")}function cu(e,t){if(e?.mode!=="aerial")return Yn(e?.reason||"invalid");const o=t?.tiles;if(!Array.isArray(o)||o.length!==e.tiles.length)return Yn("incomplete");const n=[...e.near,...e.far],a=[];for(let s=0;s<n.length;s++){const r=n[s],c=o[s];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return Yn("missing");if(!Ml(r.tile,c.tile))return Yn("mismatch");const l=lu(r.tile,c.source);if(!l)return Yn("mismatch");a.push(wl(r,c.source,l))}return{...e,near:a.slice(0,e.near.length),far:a.slice(e.near.length)}}function fu(e,{maxTiles:t=74,maxMiddleTiles:o=16}={}){if(e?.mode!=="aerial"||e.farZoom!==16||!Number.isSafeInteger(t)||!Number.isSafeInteger(o))return null;const n=Math.min(16,o,t-e.tiles.length);if(n<4)return null;const a=e.nearGrid,s=e.farGrid,r=f=>[f.west+f.columns*f.metresPerTile,f.north-f.rows*f.metresPerTile],[c,l]=r(a),[i,u]=r(s);for(const f of[400,360,320,280]){if(f<=e.nearRadius||f>=e.farRadius)continue;const h=qs(e.frame,17,e.nearRadius,f,n);if(!h||h.bounds.columns>4||h.bounds.rows>4)continue;const p=h.bounds,[m,v]=r(p);if(!(p.west>a.west||m<c||p.north<a.north||v>l)&&!(p.west<s.west-.001||m>i+.001||p.north>s.north+.001||v<u-.001))return{cells:h.cells,grid:p,tiles:h.cells.map(d=>d.tile),radius:f}}return null}function uu(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function hu({z:e,x:t,y:o}){const n=uu(e);if(![t,o].every(a=>Number.isInteger(a)&&a>=0&&a<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:o}}const Gn=({z:e,x:t,y:o})=>[e,o,t].join("/"),va=({z:e,x:t,y:o})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(o/2)});function ns(e){try{e?.close()}catch{return!1}}async function du(e,t,o,n){const a=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),s=a?.headers?.get("Content-Type")||"";if(n.aborted||!a?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(s))return a?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await a.blob();if(n.aborted||!(r?.size>=1024))return null;const c=await o(r,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(ns(c),null):c}function pu(e,t,o){return new Promise(n=>{const a=new AbortController;let s=!1;function r(i){if(s){ns(i);return}s=!0,clearTimeout(l),o.delete(c),n(i)}function c(){r(null),a.abort()}const l=setTimeout(c,t.timeoutMs);o.add(c),du(e,t.fetchImpl,t.decode,a.signal).then(r,()=>r(null))})}function mu(e,t,o){o.users++;const n=e.z!==t.z,a=o.image.width/(n?2:1),s=o.image.height/(n?2:1);let r=!1;return{tile:e,source:t,sw:a,sh:s,sx:n?e.x%2*a:0,sy:n?e.y%2*s:0,get bitmap(){return r?null:o.image},release(){r||(r=!0,--o.users===0&&(ns(o.image),o.image=null))}}}function gu({urlFor:e,fetchImpl:t,decode:o=s=>globalThis.createImageBitmap(s),timeoutMs:n=8e3,concurrency:a=4}={}){if(!Number.isInteger(a)||a<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const s=new Set;let r=0;function c(){for(;r<a&&s.size;){const f=s.values().next().value;s.delete(f),f()}}function l(f,h){return new Promise((p,m)=>{function v(){s.delete(d),p(null)}function d(){h.delete(v),r++,f().then(p,m).finally(()=>{r--,c()})}s.add(d),h.add(v),c()})}async function i(f,{signal:h,requireComplete:p=!1,request:m=t,tries:v=3,allowParent:d=!0}={}){if(!Number.isInteger(v)||v<1||v>3)throw new RangeError("Invalid retry limit");const g={fetchImpl:m,decode:o,timeoutMs:n},b=Array.from(f,hu),x=new Set;let y=!1;const M=new Map,L=new Map,w=()=>{for(const z of x)z();x.clear()};function S(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function k(z,P){if(!e||!m||h?.aborted)return null;let H;try{H=e({...z,path:Gn(z)})}catch{return null}if(!H)return null;for(let B=0;B<P&&!y&&!h?.aborted;B++){const U=await pu(H,g,x);if(U)return{image:U,users:0}}return null}async function C(z){const P=va(z),H=Gn(P);return M.has(H)||M.set(H,l(()=>k(P,1),x).then(B=>(L.set(H,B),B))),M.get(H)}async function A(z,P,H=!1){const B=[];for(const F of z){const E=Gn(F);L.has(E)||(L.set(E,null),B.push(F))}let U=0;async function N(){for(;U<B.length&&!y&&!h?.aborted;){const F=B[U++],E=await l(()=>k(F,P),x);L.set(Gn(F),E),H&&!E&&!y&&!h?.aborted&&(!d||!F.z||!await C(F))&&(y=!0,w())}}await Promise.all(Array.from({length:Math.min(a,B.length)},N)),S()}S(),h?.addEventListener("abort",w,{once:!0});try{const z=new Set(b.map(Gn)),P=p&&!b.some(U=>U.z>0&&z.has(Gn(va(U))));if(await A(b,v,P),y)return{tiles:b.map(()=>null),release(){}};const H=b.filter(U=>U.z>0&&!L.get(Gn(U)));d&&H.length&&await A(H.map(va),1),S();const B=b.map(U=>{const N=L.get(Gn(U))||!U.z||!d?U:va(U),F=L.get(Gn(N));return F?mu(U,N,F):null});return{tiles:B,release(){for(const U of B)U?.release()}}}finally{h?.removeEventListener("abort",w);for(const z of L.values())z&&!z.users&&ns(z.image);L.clear()}}async function u(f,h){return(await i([f],h)).tiles[0]}return{loadTile:u,loadTiles:i}}function vu(e=()=>Date.now()){let t=0,o=0,n=!1;function a(){return e()<t}async function s(r,c){if(a()||c?.aborted)return null;const l=new AbortController,i=()=>l.abort();c?.addEventListener("abort",i,{once:!0});function u(m=0){l.signal.aborted||(a()||(o=Math.min(4,o+1)),t=Math.max(t,e()+Math.max(m,15e3*2**(o-1))),i())}let f=0,h=setTimeout(()=>u(),4e3);async function p(m,v){let d;try{d=await globalThis.fetch(m,v)}catch(g){throw!v.signal.aborted&&++f>=4&&u(),g}if(!l.signal.aborted&&!v.signal.aborted){if(d.ok&&/^image\//i.test(d.headers.get("Content-Type")||""))clearTimeout(h),h=setTimeout(()=>u(),4e3),f=0,a()||(o=0);else if(d.status===401||d.status===403)n=!0,t=1/0,i();else if(d.ok)++f>=3&&u();else if(d.status===429||d.status>=500){const g=d.headers.get("Retry-After"),b=g&&/^\d+$/.test(g)?Number(g)*1e3:Date.parse(g)-e();(d.status===429||b>0||++f>=3)&&u(Number.isFinite(b)?b:0)}}return d}try{return await r(l.signal,p)}catch(m){if(!c?.aborted&&l.signal.aborted)return null;throw m}finally{clearTimeout(h),c?.removeEventListener("abort",i)}}return{run:s,blocked:a,refused:()=>n,remaining:()=>Math.max(0,t-e())}}const Ks=vu(),xu=Ks.remaining,ei=gu({urlFor:({path:e})=>sc({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Po=256;function xa(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function bu(e){const t=[],o=new AbortController;let n=!1;function a(){if(!n){n=!0,o.abort(),e?.removeEventListener("abort",a);for(const s of t.splice(0))s.dispose(),s.image.width=s.image.height=0}}return{textures:t,dispose:a,optional:o,alive:()=>!n}}function yu(e,t,o,n=.35){const a=new Uint8ClampedArray(e),s=t*4,r=1+4*n;for(let c=1;c<o-1;c++)for(let l=1;l<t-1;l++){const i=c*s+l*4;for(let u=0;u<3;u++){const f=i+u;e[f]=r*a[f]-n*(a[f-4]+a[f+4]+a[f-s]+a[f+s])}}return e}function Mu(e,t,o){if(!e||t<256*2||o<256*2||t%256||o%256||e.length!==t*o*4)return null;const a=[];for(let s=0;s<o;s+=256)for(let r=0;r<t;r+=256){let c=0,l=0;for(let i=s+4;i<s+256-4;i+=8)for(let u=r+4;u<r+256-4;u+=8){const f=(i*t+u)*4,h=f+4,p=f+t*4;if(!(e[f+3]<250||e[h+3]<250||e[p+3]<250)){for(let m=0;m<3;m++)c+=Math.abs(e[f+m]-e[h+m])+Math.abs(e[f+m]-e[p+m]);l++}}a.push(l>=800?Math.round(c/(3*l)*100)/100:null)}return{columns:t/256,rows:o/256,scores:a}}function Ss(e,t,o,n,[a,s],r,c=!1){const l=document.createElement("canvas");l.width=e.columns*Po,l.height=e.rows*Po;try{const i=l.getContext("2d");if(!i)throw new Error("No aerial canvas");for(let d=0;d<t.length;d++){const{col:g,row:b}=t[d],{bitmap:x,sx:y,sy:M,sw:L,sh:w}=o[n+d];i.drawImage(x,y,M,L,w,g*Po,b*Po,Po,Po)}let u,f;if(c){const d=i.getImageData(0,0,l.width,l.height);u=Mu(d.data,l.width,l.height),f=!u||u.scores.some(g=>g===null)?"unknown":u.scores.every(g=>g<1.5)?"insufficient":"available",f!=="insufficient"&&(yu(d.data,l.width,l.height),i.putImageData(d,0,0))}if(i.isContextLost?.())throw new Error("Aerial canvas lost");const h=new ia(l);r.push(h),h.colorSpace=Tn,h.flipY=!1;const p=e.west+a,m=e.north+s,v=t.reduce((d,g,b)=>d+ +(o[n+b].source.z===e.z),0);return{texture:h,west:p,north:m,east:p+e.columns*e.metresPerTile,south:m-e.rows*e.metresPerTile,sourceStats:{zoom:e.z,exact:v,total:t.length,...u?{detailGrid:u,detailEvidence:f}:{}}}}catch(i){throw l.width=l.height=0,i}}async function wu({pin:e,offset:t=[0,0],bearing:o=180,signal:n,middle:a=globalThis.window?.__neoMemTier===0}={}){if(xa(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const s={origin:e,offset:t,bearing:o,farRadius:850,farZoom:16};let r=Jr({...s,nearRadius:170});if(r.reason==="budget"&&(r=Jr({...s,nearRadius:150})),r.mode!=="aerial")return null;const c=[...t],{textures:l,dispose:i,optional:u,alive:f}=bu(n);let h,p=!1;try{if(h=await Ks.run((x,y)=>ei.loadTiles(r.tiles,{signal:x,request:y,requireComplete:!0}),n),!h)return null;xa(n);const m=cu(r,h);if(m.mode!=="aerial")return null;const v=Ss(m.nearGrid,m.near,h.tiles,0,c,l,!0),d=Ss(m.farGrid,m.far,h.tiles,m.near.length,c,l);xa(n),n?.addEventListener("abort",i,{once:!0}),p=!0;const g={complete:!0,near:v,far:d,dispose:i},b=a?fu(r):null;if(b){let x;g.loadMiddle=()=>x??=Promise.resolve().then(async()=>{let y;const M=setTimeout(()=>u.abort(),5e3);try{if(!f()||u.signal.aborted||(y=await Ks.run((w,S)=>ei.loadTiles(b.tiles,{signal:w,request:S,requireComplete:!0,tries:1,allowParent:!1}),u.signal),!f()||u.signal.aborted||!y||y.tiles.length!==b.tiles.length)||y.tiles.some((w,S)=>!w?.bitmap||w.source.z!==17||w.tile.z!==17||w.tile.x!==b.tiles[S].x||w.tile.y!==b.tiles[S].y))return null;const L=Ss(b.grid,b.cells,y.tiles,0,c,l);return g.middle=L,L}catch{return null}finally{clearTimeout(M),y?.release()}})}return g}catch(m){if(xa(n),m?.name==="AbortError")throw m;return null}finally{h?.release(),p||i()}}const Su=`
 float groundEyeColorWeight(float distanceM,float heightM){
  return (1.-smoothstep(30.,50.,distanceM))*(1.-smoothstep(3.,9.,heightM));
 }
 vec3 broadGroundColor(vec3 raw,vec3 broad,vec3 n1,vec3 n2,vec3 n3,vec3 n4){
  vec3 points[4]=vec3[4](n1,n2,n3,n4);
  const vec3 lw=vec3(.2126,.7152,.0722);
  float baseY=dot(broad,lw);
  vec3 baseHue=broad/max(.075,baseY);
  float matched=0.,votes=0.;
  for(int i=0;i<4;i++){
   vec3 v=points[i];float y=dot(v,lw);
   vec3 hue=v/max(.075,y);
   // Fade the vote across an 8% luminance range (about 2 m at 4%/m).
   // A slight colour cast on an adjacent roof must not tint neutral paving.
   float w=(1.-smoothstep(.14,.32,length(hue-baseHue)))
     *smoothstep(.0,.08,y-baseY)*(1.-smoothstep(.22,.32,y-baseY))
     *(1.-smoothstep(.62,.72,y));
   matched+=y*w;votes+=w;
  }
  float delta=matched/max(.001,votes)-baseY;
  float trust=smoothstep(1.,2.3,votes)*(1.-smoothstep(.46,.54,baseY));
  float lift=clamp(delta,0.,.18)*.83*trust;
  vec3 target=broad+baseHue*lift;
  return mix(raw,target,.90);
 }
`,ti=`
 float paddySourceFlood(vec3 raw){
  float y=dot(raw,vec3(.2126,.7152,.0722));
  return smoothstep(.035,.115,raw.b-raw.r)
    *(1.-smoothstep(.04,.12,abs(raw.g-raw.b)))*smoothstep(.17,.36,y);
 }
 // Only suppress the pavement colour correction if a separately mapped
 // natural surface is supported by a plausible green or dry-earth pixel.
 float naturalSourceChroma(vec3 raw){
  float y=dot(raw,vec3(.2126,.7152,.0722));
  float green=smoothstep(.025,.095,raw.g-raw.r)
    *smoothstep(-.045,.035,raw.g-raw.b);
  float earth=smoothstep(.045,.12,raw.r-raw.b)
    *smoothstep(.025,.085,raw.g-raw.b)
    *smoothstep(-.015,.035,raw.r-raw.g);
  return max(green,earth)*smoothstep(.08,.20,y);
 }
`,Lu=`
 vec3 withoutCast(vec3 c,vec2 tint){
  float bright=smoothstep(.62,.82,dot(c,vec3(.2126,.7152,.0722)));
  vec2 excess=clamp(vec2(c.g-c.r,c.b-c.r),vec2(0.),max(tint,vec2(0.)));
  vec2 cut=mix(tint,excess,bright);
  return vec3(c.r,clamp(c.gb-cut,0.,1.));
 }
`,ku=`
 float snowHash(vec2 a){vec3 p=fract(a.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
 float snowNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(snowHash(i),snowHash(i+vec2(1.,0.)),f.x),mix(snowHash(i+vec2(0.,1.)),snowHash(i+vec2(1.,1.)),f.x),f.y);}
 vec3 underSnow(vec3 c,vec2 at,float photoY,float amount){
  float drift=snowNoise(at*.17)*.5+snowNoise(at*.83+5.)*.32+snowNoise(at*3.7+11.)*.18;
  float lie=mix(.76,.94,smoothstep(.2,.6,drift))*mix(.8,1.,smoothstep(.10,.34,photoY));
  vec3 white=vec3(.82,.845,.87)*(.88+.13*clamp(photoY/.5,0.,1.));
  return mix(c,white,lie*amount);
 }
`,ni=3,Cu=`
uniform sampler2D fieldStraw;
uniform float fieldStrawReady;
float fieldHash(vec2 a){
 vec3 p=fract(vec3(a.xyx)*.1031);
 p+=dot(p,p.yzx+33.33);
 return fract((p.x+p.y)*p.z);
}
float fieldNoise(vec2 p){
 vec2 i=floor(p),f=fract(p);
 f=f*f*(3.-2.*f);
 return mix(mix(fieldHash(i),fieldHash(i+vec2(1.,0.)),f.x),mix(fieldHash(i+vec2(0.,1.)),fieldHash(i+vec2(1.,1.)),f.x),f.y);
}
vec3 fieldSample(vec2 en,float scale,float ang){
 float c=cos(ang),s=sin(ang);
 return texture2D(fieldStraw,mat2(c,-s,s,c)*en/scale).rgb;
}
vec3 fieldCarpet(vec2 en){
 const vec3 lw=vec3(.2126,.7152,.0722);
 vec3 fine=fieldSample(en,3.4,.28);
 vec3 mid=fieldSample(en,6.8,1.29);
 vec3 b1=fieldSample(en,9.5,.54);
 vec3 b2=fieldSample(en,13.5,1.69);
 vec2 enr=mat2(.9211,-.3894,.3894,.9211)*en;
 float gate=fieldNoise(enr*.11+3.);
 vec3 broad=b1*(.58+.22*gate)+b2*(.42-.22*gate);
 float y=dot(broad,lw);
 float y2=clamp(.592+(y-.592)*2.75,.38,.80);
 broad*=y2/max(y,.05);
 vec3 col=clamp(broad+(fine-mid)*.50,0.,1.);
 float n1=fieldNoise(enr*.17+2.);
 float n2=fieldNoise(enr*.093+6.4);
 float macro=clamp(1.+.50*(n1-.58)+.34*(n2-.58),.70,1.34);
 // The straw tile sits on the magenta side of neutral (G under the R/B
 // midpoint). (1, .99, 1.06) lowered G and lifted B, so harvested ground
 // read pink. This gain keeps the same relief and lands on warm ochre:
 // R-G ~13, G-B ~30, G above (R+B)/2, B-R still inside the dry-soil window.
 col=clamp(col*macro*vec3(.98,1.05,1.03),0.,1.);
 float wob=fieldNoise(enr*.47+4.)*6.283;
 float alive=smoothstep(.62,.86,fieldNoise(enr*.19+9.));
 col*=1.+sin(enr.y*4.8+wob)*.055*alive;
 return clamp(max(col,vec3(.17,.19,.14)),0.,1.);
}
`;function Au({radius:e=50,w:t,d:o,offset:n=[0,0],bearing:a=180}){if(![e,t,o,a,...n].every(Number.isFinite)||n.length!==2||t<=0||o<=0||e<40||e>70)throw Error("invalid geometry");const s=a*Math.PI/180;return{radius:e,inner:e-ni,outer:e+ni,x:t/2,z:o/2,c:Math.cos(s),s:Math.sin(s),east:n[0],north:n[1]}}function zu(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const o=!!(e.near||e.far),n=o?e.near:e,a=o?e.far:e;for(const s of[n,a]){const r=s?.texture?.image;if(!s?.texture?.isTexture||s.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![s.east,s.north,s.west,s.south].every(Number.isFinite)||s.east<=s.west||s.north<=s.south)throw Error("unavailable grid")}if(n.west<a.west||n.east>a.east||n.north>a.north||n.south<a.south)throw Error("misaligned bounds");if(Math.min(t.east-a.west,a.east-t.east,t.north-a.south,a.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:a}}function Pu(e,{near:t,far:o}){const n=a=>new ao(a.west,a.north,1/(a.east-a.west),1/(a.south-a.north));return{blendCentre:{value:new vn(e.x,e.z)},blendGrid:{value:new ao(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(o)},blendRange:{value:new vn(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:o.texture}}}function ba(e,t,o){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+o)}function Fu(e,t,o){const n=e.clone(),a=t==="ground"&&!!o.hallBoxes,s=!!o.scanReady&&["road","parking","ground","cover"].includes(t),r=!!o.blendMid;return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+(r?"|grid-blend-v32:":"|grid-blend-v31:")+t+s+a,n.onBeforeCompile=function(c,l){if(e.onBeforeCompile.call(this,c,l),(t==="cover"||t==="parking")&&!c.fragmentShader.includes("주변환경 1차")&&c.fragmentShader.includes("#include <color_fragment>")&&(c.fragmentShader=c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${dl};`)),a&&Object.assign(c.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new ao(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(c.uniforms,o),c.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+ba(c.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"||t==="parking"){c.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${s?qr:""}
   ${ti}
   `+ba(c.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Ua};
    float fade=min(siteFar,eyeFar);
    ${s?`
    if(scanReady>.5 && eyeFar<1. && ${t==="parking"?"true":"(halfWidth>0. && surface!=5. && (surface!=0. || flags.w==0.))"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb,${t==="parking"?"0.":"surface"});
      float exposed=(1.-dusting)*${t==="parking"?"(1.-stopper)":"(1.-joints)"};
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,exposed*(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){c.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+ba(c.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Ua});`);return}c.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   uniform float nearGroundColorEnabled, winterGround, groundSnow;
   ${ku}
   ${r?"uniform sampler2D blendMid; uniform vec4 blendMidBounds; uniform float blendMidReady;":""}
   ${s?qr:""}
   ${s&&["ground","cover"].includes(t)?Cu:""}
   ${Lu}   ${ti}
   ${Su}
   ${a?Pf:`uniform vec2 roadCast;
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
  `+ba(c.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Ua};
     // 항공사진은 가까운 곳에서도 그대로 보인다.
     // 예전엔 카메라 60~80m 안에서 사진을 끄고 7m 크기로 흐린 색(밉 4.6)만 써서 큰 네모 모자이크가 났다.
     // 사진을 끄는 곳은 우리 건물 바닥 둘레 2.5m 뿐이다. 지도 녹지·주차장 면(cover)도 같다.
     float siteFar=${t==="ground"||t==="cover"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=siteFar;
     vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
     vec2 uvN=(enBlend-blendNearBounds.xy)*blendNearBounds.zw;
     vec2 uvF=(enBlend-blendFarBounds.xy)*blendFarBounds.zw;
     float fBlend=photoWeight*smoothstep(0.,5.,blendMargin(uvF,blendFarBounds));
     float detailBlend=smoothstep(0.,8.,blendMargin(uvN,blendNearBounds));
     ${r?`     vec4 sampleBlend=blendSharp(blendNear,uvN);
     if(detailBlend<1.){
       vec4 low=texture2D(blendFar,uvF);
       if(blendMidReady>.5){
         vec2 uvM=(enBlend-blendMidBounds.xy)*blendMidBounds.zw;
         float m=smoothstep(0.,16.,blendMargin(uvM,blendMidBounds));
         if(m>.001)low=mix(low,texture2D(blendMid,uvM),m);
       }
       sampleBlend=mix(low,sampleBlend,detailBlend);
     }`:`     vec4 sampleBlend=detailBlend>=1.?blendSharp(blendNear,uvN):
       mix(texture2D(blendFar,uvF),blendSharp(blendNear,uvN),detailBlend);`}
     // On a steep face the top-down image is too foreshortened at eye
     // level. Retain the terrain finish when viewing that slope edge-on.
     ${t==="ground"&&c.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${t==="ground"&&c.fragmentShader.includes("float mappedSand=0.;")?`
      // Keep the aerial footprint but restore fine sand relief at walking height.
      float sandDetail=mappedSand*(1.-smoothstep(18.,70.,length(blendView)));
      fBlend*=1.-.57*sandDetail;
     `:""}
     vec3 photoSrgb=linearToOutputTexel(sampleBlend).rgb;
     // [2026-12-21 주변환경 1차] B1-② 청록 중화는 40~65m에서 0이 되지 않는다. 원경은 약 0.34까지 남긴다.
     vec3 photoRaw=photoSrgb;
     float farKeep=mix(1.,.34,smoothstep(48.,640.,length(blendView)));
     float paddyFlood=0.;
     ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?"if(enKind.z>2.5&&enKind.z<3.5)paddyFlood=paddySourceFlood(photoRaw);":""}
     float naturalMap=0.;
     ${t==="ground"&&c.fragmentShader.includes("vCover,vSlope")?"naturalMap=smoothstep(.25,.8,max(vCover.r,max(vCover.g,vCover.b)));":""}
     ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?"naturalMap=step(0.,enKind.z);":""}
     float naturalKeep=naturalMap*naturalSourceChroma(photoRaw);
     float castKeep=farKeep*(1.-max(paddyFlood,naturalKeep));
     photoSrgb=withoutCast(photoSrgb,vec2(roadCast.x,roadCast.x-roadCast.y)*castKeep);
     ${a?`
     float paintHint;
     float yardGround=detailBlend;
     ${c.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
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
     // Keep the fine source colour for material/row/season evidence, but
     // do not project its individual blobs into a low-angle walking view.
     vec3 materialPhoto=photoSrgb;
     ${s&&["ground","cover"].includes(t)?`
     float groundEye=groundEyeColorWeight(length(blendView),abs(dot(blendView,viewMatrix[1].xyz)));
     // Walking can leave the original pin's high-detail radius. Only the
     // close ground follows the eye: maintain material grain where source
     // detail exists, and mix the mapped surface where it does not.
     float outsideEyePatch=(1.-smoothstep(22.,42.,length(blendView)))
       *(1.-smoothstep(3.,9.,abs(dot(blendView,viewMatrix[1].xyz))))
       *smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     fBlend*=1.-.70*outsideEyePatch*(1.-detailBlend)*(1.-paddyFlood);
     float localWeight=nearGroundColorEnabled*groundEye*detailBlend*(1.-paddyFlood)${a?"*(1.-paintLift)*(1.-blobWeight)":""};
     if(localWeight>.01&&scanReady>.5&&scanWeightsReady>.5){
      vec2 shift=vec2(8.)*abs(blendNearBounds.zw);
      vec3 broad=linearToOutputTexel(textureLod(blendNear,uvN,4.7)).rgb;
      vec3 a=linearToOutputTexel(textureLod(blendNear,uvN+vec2(shift.x,0.),4.4)).rgb;
      vec3 b=linearToOutputTexel(textureLod(blendNear,uvN-vec2(shift.x,0.),4.4)).rgb;
      vec3 c=linearToOutputTexel(textureLod(blendNear,uvN+vec2(0.,shift.y),4.4)).rgb;
      vec3 d=linearToOutputTexel(textureLod(blendNear,uvN-vec2(0.,shift.y),4.4)).rgb;
      vec3 broadColor=broadGroundColor(photoRaw,broad,a,b,c,d);
      broadColor=withoutCast(broadColor,vec2(roadCast.x,roadCast.x-roadCast.y)*castKeep);
      ${a?"broadColor=mix(broadColor,vec3(dot(broadColor,vec3(.2126,.7152,.0722))),yardMix*.96);":""}
      // Where even wide source samples lie in shade, confirmed green
      // material can borrow the mapped terrain's lit luminance, not its hue.
      // The separate actual 3D shadows continue to supply local shadows.
      float greenWeight=texture2D(scanWeightA,uvN).w;
      float greenEvidence=smoothstep(.54,.83,greenWeight)*smoothstep(.005,.035,broadColor.g-max(broadColor.r,broadColor.b));
      float y=dot(broadColor,vec3(.2126,.7152,.0722));
      float groundY=dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722));
      float lift=max(0.,min(.38,groundY*.88)-y)*.85*greenEvidence;
      broadColor*=min(1.6,(y+lift)/max(.075,y));
      photoSrgb=mix(photoSrgb,broadColor,localWeight);
     }`:""}
     // Winter policy changes only mapped vegetation viewed from ground level, not overhead photography or water.
     ${["ground","cover"].includes(t)?`
     float winterEye=1.-smoothstep(4.,14.,abs(dot(blendView,viewMatrix[1].xyz)));
     // At eye level also accept strongly supported grass from the existing material map;
     // avoid speculating on grey pavement and on blue/grey standing water.
     float greenSource=smoothstep(.015,.065,photoRaw.g-photoRaw.r)*smoothstep(-.02,.04,photoRaw.g-photoRaw.b);
     ${s?"if(scanReady>.5&&scanWeightsReady>.5)greenSource=max(greenSource,smoothstep(.58,.83,texture2D(scanWeightA,uvN).w)*detailBlend);":""}
     ${a?"greenSource*=1.-max(yardMix,paintLift);":""}
     float drySurface=winterGround*winterEye*max(naturalMap,greenSource)*(1.-paddyFlood);
     float sourceY=dot(photoSrgb,vec3(.2126,.7152,.0722));
     vec3 dryMaterial=sourceY*vec3(1.30,1.08,.68);
     photoSrgb=mix(photoSrgb,dryMaterial,.90*drySurface);
     materialPhoto=mix(materialPhoto,dryMaterial,.90*drySurface);
     ${s?`
     // Dry harvested ground only. Grey apron, green cover, water and the
     // horizon stay on the photograph. Uniform branch keeps mip derivatives valid.
     float fieldEye=1.-smoothstep(4.,18.,abs(dot(blendView,viewMatrix[1].xyz)));
     float yField=dot(photoSrgb,vec3(.2126,.7152,.0722));
     float fieldEarth=smoothstep(.10,.16,photoSrgb.r-photoSrgb.b)
       *(1.-smoothstep(-.02,.03,photoSrgb.g-photoSrgb.r))
       *smoothstep(.30,.38,yField)*(1.-smoothstep(.48,.58,yField));
     float fieldMix=fieldStrawReady*fieldEye*fieldEarth*(1.-paddyFlood);
     if(fieldStrawReady>.5){
      vec3 carpet=fieldCarpet(enBlend);
      photoSrgb=mix(photoSrgb,carpet,fieldMix);
      materialPhoto=mix(materialPhoto,carpet,fieldMix);
     }
     `:""}
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,photoSrgb,fBlend);
     ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?`
     // Keep measured photo colours. Restore row relief lost in oblique mip levels.
     // [2026-12-21 주변환경 1차] B2-① 항공사진이 보이면(fBlend>=0.55) 인조 이랑을 끈다. 한 방향만 남긴다.
     if(enKind.z>1.5 && fBlend<0.55){
       float freq=enKind.z>3.5?1.571:(enKind.z>2.5?7.:3.2);
       float wave=cropPhase*freq;
       float fade=(1.-smoothstep(.65,2.9,fwidth(wave)))*(1.-smoothstep(28.,85.,length(blendView)));
       float depth=enKind.z>3.5?.14:(enKind.z>2.5?.045:.11);
       gl_FragColor.rgb*=1.+fBlend*fade*depth*cos(wave)*(1.-paddyFlood);
     }
     `:""}
     ${s?`
     // 건물 주변 150m 안에서만 7종 실사 디테일 밝기 결을 얹고, 150m 밖 원경은 지금 그대로 둔다.
     float radial150=1.-smoothstep(136.,150.,length(enBlend-blendGrid.zw));
     ${["ground","cover"].includes(t)?"radial150=max(radial150,outsideEyePatch);":""}
     float viewFade=1.-smoothstep(165.,245.,length(blendView));
     float nearWeight=fBlend*detailBlend*radial150*viewFade;
     if(scanReady>.5 && nearWeight>.004){

      vec2 landHint=${t==="ground"&&c.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":t==="cover"&&c.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,materialPhoto,landHint,tint,
        ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"},
        ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?"enKind.z>2.5&&enKind.z<3.5":"false"},
        ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?"enKind.z>2.1&&enKind.z<2.3":"false"});
      // [2026-12-21 주변환경 1차] B1-② 재질 당김도 40~65m에서 끊지 않는다. 청록 빼기는 위의 farKeep.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*farKeep;
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      // [2026-12-21 주변환경 1차] B1-② 지도 수면은 별도 메쉬. 이 바닥에서 파랑을 보호하지 않는다.
      float strength=mix(.30,.86,teal)*(1.-smoothstep(.68,.88,y));
      // [2026-12-22 주변환경 5a] 눌린 흰 얼룩 자리는 가중치 맵의 옛 흰색 분류가 흙·자갈 포장 톤을 회색으로 탈색하지 않게 하고 바닥 골재 결은 그대로 살린다.
      float amount=nearWeight*closeMix*strength*scanWeightsReady${["ground","cover"].includes(t)?"*(1.-drySurface)":""}${a?"*(1.-blobWeight)":""};
      // 답의 청회색 수면은 건조한 고랑과 녹색 보정을 억제한다. 물을 새로 만들지 않는다.
      ${t==="cover"&&c.fragmentShader.includes("varying float cropPhase;")?`
      if(enKind.z>2.5&&enKind.z<3.5){
        grain=mix(grain,1.,paddyFlood*.88);
        amount*=1.-paddyFlood;
      }`:""}
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${a?"grain=mix(grain,1.,.72*paintLift);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
     if(groundSnow>.5)gl_FragColor.rgb=underSnow(gl_FragColor.rgb,enBlend,dot(photoRaw,vec3(.2126,.7152,.0722)),smoothstep(0.,5.,blendMargin(uvF,blendFarBounds))*(1.-paddyFlood));
    }
  `)},n}function oi({ground:e,group:t,options:o,atlas:n,detail:a,verify:s,enableMiddle:r=!0}){const c=Au(o);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const l=zu(n,c),i=a?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanResidueReady:{value:0},scanLight:{value:new _t(.49,.72,.49)}}:null,u={...Pu(c,l),...i,...a?.uniforms,nearGroundColorEnabled:{value:1},winterGround:{value:+(o.season==="winter")},groundSnow:{value:+(o.weather==="snow")}},f=[];r&&n.loadMiddle&&(u.blendMid={value:l.far.texture},u.blendMidReady={value:0},u.blendMidBounds={value:u.blendFarBounds.value.clone()});const h=Array.isArray(o.roadCast)?o.roadCast:rr(l.near,o.yardRoads,o.offset||[0,0]);u.roadCast={value:new vn(h[0]||0,h[1]||0)};let p=null,m=null,v=!1;if(o.yards?.length){const y=o.yards.map(S=>new ao(...S));for(;y.length<8;)y.push(y[0]);u.hallBoxes={value:y};const M=Rf(o.yardEdges,o.offset||[0,0]),L=M.map(S=>new ao(...S));for(;L.length<8;)L.push(new ao(1e4,1e4,0,0));u.yardEdges={value:L},u.yardBlobMap={value:null},u.yardBlobBounds={value:new ao(0,0,0,0)},u.yardBlobReady={value:0};let w=!0;m=zf(l.near,{hallBoxes:o.yards.slice(0,8),yardEdges:M,roadCast:h},S=>{if(v){S.dispose();return}if(p?.dispose(),p=S,u.yardBlobMap.value=S.texture,u.yardBlobBounds.value=S.boundsVector,w||typeof requestAnimationFrame!="function")u.yardBlobReady.value=1;else{const k=performance.now(),C=()=>{v||(u.yardBlobReady.value=Math.min(1,(performance.now()-k)/400)||.001,o.onYardReady?.(),u.yardBlobReady.value<1&&requestAnimationFrame(C))};C()}o.onYardReady?.()}),w=!1}const d=e.onBeforeRender;function g(y){if(v||!u.blendMid||!y?.texture?.isTexture)return!1;const{west:M,east:L,north:w,south:S}=y,k=l.far,C=y.texture.image;return![M,L,w,S].every(Number.isFinite)||L<=M||w<=S||M<k.west-.001||L>k.east+.001||S<k.south-.001||w>k.north+.001||!C?.width||!C?.height?!1:(u.blendMid.value=y.texture,u.blendMidBounds.value.set(M,w,1/(L-M),1/(S-w)),u.blendMidReady.value=1,e.userData.aerialAtlasInfo&&(e.userData.aerialAtlasInfo.middle=y.sourceStats||null),!0)}function b(){if(!v){v=!0,m?.cancel(),p?.dispose(),p=null,e.onBeforeRender=d,delete e.userData.aerialAtlasInfo;for(const{mesh:y,material:M,mat:L}of f)y.material===L&&(y===e&&(M.map=L.map),y.material=M),L.dispose()}}function x(y,M){const{material:L}=y;if(Array.isArray(L)||y.isInstancedMesh)throw Error("unsupported surface");const w=Fu(L,M,u);f.push({mesh:y,material:L,mat:w})}try{x(e,"ground"),t.traverse(y=>{if(!y.isMesh)return;const M=y.geometry.attributes;if(M.roadInfo)x(y,"road");else if(M.parking)x(y,"parking");else{if(M.edge)return;M.cover?x(y,"cover"):y.name==="지도 해변"?x(y,"beach"):y.userData.siteBackdrop&&y.material.isMeshBasicMaterial&&y.material.map?.isCanvasTexture&&y.material.transparent&&!y.material.depthWrite&&y.renderOrder===4&&y.position.y===.145&&x(y,"shadow")}});for(const y of f)y.mesh.material=y.mat;if(typeof s!="function"||s()!==!0)throw Error("failed preflight");return e.userData.aerialAtlasInfo={near:l.near.sourceStats||null,far:l.far.sourceStats||null,middle:null},a&&(e.onBeforeRender=function(y,M,L,...w){d?.call(this,y,M,L,...w),a.consider(L)}),{restore:b,setMiddle:g}}catch(y){throw b(),y}}let ai="";function Ru(e,t,o,n){return[n&&e?.getShaderInfoLog?.(n),o&&e?.getShaderInfoLog?.(o),t&&e?.getProgramInfoLog?.(t)].map(s=>(s||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function Bu(e,t,o){const n=e.getContext();if(n.isContextLost())return!1;for(let u=0;;u++){const f=n.getError();if(f===n.NO_ERROR)break;if(u>=4||f!==n.INVALID_ENUM&&f!==n.INVALID_VALUE&&f!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const a=new Hi(2,2),s=e.getRenderTarget(),r=e.debug,c=r.onShaderError,l=r.checkShaderErrors;let i=!0;try{return r.onShaderError=(u,f,h,p)=>{i=!1,ai=Ru(u,f,h,p)},r.checkShaderErrors=!0,e.setRenderTarget(a),e.render(t,o),i||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",ai),i&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(s),r.checkShaderErrors=l,r.onShaderError=c,a.dispose()}}function ya(e=180){const n=Math.PI/180,a=(135-e)*n,s=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(a)*s,Math.sin(46.2*n),-Math.cos(a)*s]}}function Hu(e){return(e.buildings||[]).filter(o=>Number(o.height)>=40).length>=3||!e.buildings?.length?40:50}const Ma=new WeakMap;function Nu(e,t,o){let n=Ma.get(e);if(n?.key!==t){n?.controller.abort();const s=new AbortController,r=setTimeout(()=>s.abort(),3e4),c=wu({...o,signal:s.signal}).catch(()=>null).finally(()=>clearTimeout(r));n={key:t,controller:s,pending:c},Ma.set(e,n)}const a=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==a||Ma.get(e)!==n||(Ma.delete(e),n.controller.abort())}}}function Du({scene:e,skyScene:t,camera:o,renderer:n,w:a,d:s},r,c){const l=n.domElement;let i,u,f,h,p,m=0,v,d,g;function b(z){!l?.dataset||l.dataset.aerial===z||(z!=="fallback"&&delete l.dataset.aerialFail,l.dataset.aerial=z,l.dispatchEvent(new Event("neo-aerial")))}function x(){p?.dispose(),p=null,i?.release(),i=null}let y;function M(z,P,H,B,U){try{z.nature=E0({...P,w:a,d:s,level:H.level,atlas:U,renderer:n,sun:B,layout:H}),z.nature&&e.add(z.nature.group)}catch{z.nature?.dispose(),z.nature=null}try{const N=k0({...P,nearPoles:z.nature?.poleEnds,w:a,d:s,level:H.level,atlas:U,renderer:n,sun:B});N&&(N.group.name="site-horizon-belt",e.add(N.group),z.horizon=N)}catch{z.horizon=null}}function L(){y?.nature?.dispose(),y?.horizon?.dispose(),y=null}function w(z,P){L(),!(!z?.data||!P||z.regional||u)&&(y={},M(y,z,P,z.sun))}function S(z){const P=e.getObjectByName("site-weather-ground");P&&(P.visible=z)}function k(){clearTimeout(v),L(),++m,$r(e),S(!0),u&&(u.nature?.dispose(),u.horizon?.dispose(),u.layer.restore(),u.layout.setAerial(!1),u=null),b("off")}function C(){k(),h?.dispose(),h=null,f=null,p?.dispose(),p=null;const z=i;i=null,z&&queueMicrotask(z.release)}function A(z,P,H,B=!1){f!==z&&L();const{pin:U,offset:N=[0,0],bearing:F=180,data:E}=z;if(!P||!E||!U||z.regional||!is(globalThis.location)){C(),w(z,P);return}const j=[U.latitude,U.longitude,...N].join("/");if(d!==j&&(d=null),g&&g!==j&&(g=null,l?.dataset&&delete l.dataset.aerialQuality),g===j){w(z,P),b("fallback"),c();return}function D(){clearTimeout(v);const ne=xu(),Le=m;!ne||ne>3e5||d===j||(v=setTimeout(()=>{m!==Le||f!==z||globalThis.document?.hidden||(d=j,A(z,P,H,!0))},Math.max(3e4,ne+500)))}if(!B&&f===z){w(z,P),b("fallback"),D();return}f=null;const I=++m;j!==i?.key&&(x(),i=Nu(l,j,{pin:U,offset:N,bearing:F})),b("loading"),i.pending.then(ne=>{if(I===m){try{if(!ne||!is(globalThis.location)){f=z,x(),y||w(z,P),is(globalThis.location)&&l?.dataset&&(l.dataset.aerialFail="1",l.dataset.aerial==="fallback"&&l.dispatchEvent(new Event("neo-aerial"))),b("fallback"),D(),c();return}const Le=gf(ne.near,E);if(l?.dataset&&(l.dataset.aerialQuality=JSON.stringify(Le)),Le.fallback){g=j,f=z,x(),y||w(z,P),b("fallback"),c();return}const Ce=n.capabilities.getMaxAnisotropy?.()||1;for(const ee of[ne.near?.texture,ne.far?.texture])ee&&ee.anisotropy!==Ce&&(ee.anisotropy=Ce,ee.needsUpdate=!0);const T={w:a,d:s,bearing:F,offset:N,season:z.season,weather:z.weather,radius:Hu(E),yardEdges:E.walkFronts,yardRoads:E.roads,yards:vf(E.buildings,N),onYardReady:c};T.roadCast=rr(ne.near,E.roads,N);const _=!z.day||z.day==="now"?ya(F):z.sun;if(p)p.setCast?.(T.roadCast),p.updateAtlas?.(ne);else{const ee=V0(E.land,N,globalThis.window?.__neoMemTier);p=K0(n,ne,c,_?.dir?_:ya(F),T.roadCast,ee)}_?.dir&&p.uniforms.scanLight.value.set(..._.dir).normalize();const q={ground:r,group:P.group,options:T,atlas:ne,detail:p,verify:()=>Bu(n,e,o)};let V;try{V=oi(q)}catch(ee){if(!ne.loadMiddle)throw ee;V=oi({...q,enableMiddle:!1})}L(),u={layer:V,layout:P},M(u,z,P,_,ne),P.setAerial(!0,ne,T.roadCast),$r(e,T.radius),S(z.weather!=="snow"),(!z.day||z.day==="now")&&H(ya(F)),b("active");const K=u,Q=()=>{I!==m||u!==K||ne.loadMiddle?.().then(ee=>{!ee||I!==m||u!==K||(ee.texture.anisotropy!==Ce&&(ee.texture.anisotropy=Ce,ee.texture.needsUpdate=!0),V.setMiddle(ee)&&c())}).catch(()=>{})};ne.middle?Q():ne.loadMiddle&&setTimeout(Q,180),h??=rc({skyScene:t,renderer:n,wake:c}),h.show(ya(F),z).catch(()=>h?.pause())}catch{const Le=!!u;C(),f=z,Le&&H(z.sun),w(z,P),b("fallback")}c()}})}return{pause:k,show:A,showVector:w,dispose:C}}const $o={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},si={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Uu(e,t){const o=new AbortController,{signal:n}=o,a={url:e,texture:null,dispose(){o.abort(),a.texture?.dispose(),a.texture?.image.close(),a.texture=null}};return fetch(e,{signal:n}).then(async s=>{if(!s.ok||n.aborted)return;const r=await s.blob();if(n.aborted)return;const c=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const l=new or(c);l.flipY=!1,l.colorSpace=Tn,l.wrapS=Lo,l.needsUpdate=!0,a.texture=l}).catch(()=>{}),a}const Ls={clear:{clouds:.14,sunlight:1,range:22},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function ju(e){return()=>(e=e*16807%2147483647)/2147483647}function Iu(e){const t=Uint8Array.from({length:16384},()=>e()*256),o=new io(t,128,128,sr);return o.wrapS=o.wrapT=Lo,o.generateMipmaps=!0,o.magFilter=fn,o.minFilter=lo,o.needsUpdate=!0,o}const Sl=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Tu({profile:e,weather:t,night:o,season:n,mapped:a,grain:s,haze:r,horizon:c,lightDir:l,join:i}){return new Ja({side:vc,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,join:i,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:c},night:{value:o},cover:{value:e.clouds},lightDir:{value:l},sky:{value:o?new mt(529970):new mt(n.sky).lerp(r.value,e.clouds*.83)},autumn:{value:n===$o.autumn},photoWeight:{value:a||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Sl}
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
        float skyLuma=dot(col,vec3(.2126,.7152,.0722));
        col=mix(vec3(skyLuma),col,1.14);
        float boundary=join>0. ? .015 : .034;
        gl_FragColor=vec4(mix(horizon,col,smoothstep(0.,boundary,up)),1.);
        #include <colorspace_fragment>
      }`})}function Eu(e,t,o,n){const a=e.material,s=e.material=a.clone();return s.blending=mc,s.blendSrcAlpha=gc,s.customProgramCacheKey=()=>a.customProgramCacheKey()+"|site-pavement-v1",s.onBeforeCompile=function(r,c){a.onBeforeCompile.call(this,r,c),r.uniforms.siteJoin=t,r.uniforms.siteGrain=o,r.uniforms.siteSnow={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{a.map=s.map,e.material=a,s.dispose()}}function _u({w:e,d:t,h:o,size:n,weather:a,night:s,grain:r,haze:c,time:l}){const i=new Qt(new To(n*14,n*14),new Ja({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:c,time:l,height:{value:o},size:{value:n},halfSize:{value:new vn(e/2,t/2)},snow:{value:a==="snow"},rain:{value:a==="rain"},night:{value:s}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Sl}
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
      }`}));return i.name="site-weather-ground",i.rotation.x=-Math.PI/2,i.position.set(e/2,.039,t/2),i}function Vu({size:e,w:t,d:o,h:n,weather:a,random:s,time:r,renderer:c,night:l}){const i=a==="snow",u=i?1:2,f=(c?.domElement?.width<850?1900:3900)*(i?1:2),h=new Float32Array(f*u*3);for(let d=0;d<f;d++){const g=d*u*3;h[g]=s()-.5,h[g+1]=s(),h[g+2]=s()-.5,i||h.copyWithin(g+3,g,g+3)}const p=new $t;p.setAttribute("position",new ko(h,3));const m=new Ja({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:i},night:{value:l},size:{value:e},room:{value:new _t(t/2+.35,n+.45,o/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),v=i?new xc(p,m):new bc(p,m);return v.name=i?"site-snow":"site-rain",v.position.set(t/2,0,o/2),v.renderOrder=6,v.frustumCulled=!1,v}function Zu(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const a=Math.pow(e(),.83)*45,s=e()*2*Math.PI,r=Math.round(48+a*Math.cos(s)),c=Math.round(48+a*Math.sin(s)),l=72+e()*127+c*.51;for(let i=-2;i<=2;i++)for(let u=-2;u<=2;u++)i*i+u*u>2||t.set([l,l,l,255],((c+i)*96+r+u)*4)}const o=new io(t,96,96);return o.generateMipmaps=!0,o.magFilter=fn,o.minFilter=lo,o.needsUpdate=!0,o}function Wu({group:e,w:t,d:o,size:n,season:a,random:s,weather:r},c,l){const i=Ni.clamp(n*.5,10,19)+6.5,u=a===$o.winter;for(const f of[-1,0,1]){const h=new wo;h.name="site-trees",h.position.set(t/2+f*(t/2+i),0,f?o/2:o+i),h.rotation.y=f*Math.PI/2,e.add(h),c.push({line:h,side:f});const p=(f?o:t)+i*1.4,m=Math.min(18,Math.max(3,Math.floor(p/5.8))),v=new so(new Ns(.64,1,1,6),new qn({color:6508610}),m*9),d=new so(new Ns(1,1,.085,16),new qn({color:r==="snow"?14213869:6577746}),m),g=new so(new To,new qn({map:l,alphaTest:.43,side:jn}),m*99),b=new so(new To(5,5),new Ja({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);b.renderOrder=2,h.add(v,d,g,b);const x=new $a,y=new _t(0,1,0),M=new mt,L=(w,S,k,C)=>{const A=k.clone().sub(S);x.position.lerpVectors(S,k,.5),x.scale.set(C,A.length(),C),x.quaternion.setFromUnitVectors(y,A.normalize()),x.updateMatrix(),v.setMatrixAt(w,x.matrix)};for(let w=0;w<m;w++){const S=p*((w+.38+s()*.24)/m-.5),k=s()*3.1,C=3.9+s()*2.7,A=new _t(S,0,k),z=a.leaves[(w+f+1)%a.leaves.length];x.position.set(S,.043,k),x.rotation.set(0,0,0),x.scale.set(.76,1,.76),x.updateMatrix(),d.setMatrixAt(w,x.matrix),x.position.y=.055,x.rotation.x=-Math.PI/2,x.scale.set(1,1,1),x.updateMatrix(),b.setMatrixAt(w,x.matrix),L(9*w,A,new _t(S,C*.93,k),C*.018);for(let P=0;P<9;P++){const H=P*2.4+S,B=.45+P*.062,U=C*(u?(1-B)*.29:(1-B)*.41),N=new _t(S+U*Math.cos(H),C*B,k+U*Math.sin(H));P<8&&L(9*w+P+1,new _t(S,C*(B-.21),k),N,C*.006);for(let F=0;F<11;F++){x.position.copy(N),x.position.x+=(s()-.5)*1.5,x.position.z+=(s()-.5)*1.5,x.position.y+=s()*.55,x.rotation.set((s()-.5)*2,F*1.76,s()-.5);const E=C*(.19+s()*.13)*(u?1.3-B*.84:1);x.scale.set(E,E*(u?.75:1),1),x.updateMatrix();const j=w*99+P*11+F;g.setMatrixAt(j,x.matrix),M.setHex(z).multiplyScalar(.69+s()*.46+B*.31),r==="snow"&&M.lerp(new mt(15134450),F%3===0?.47:.12),g.setColorAt(j,M)}}}}}function Gu({scene:e,skyScene:t,camera:o,renderer:n,w:a,d:s,h:r,sun:c,sunRoof:l}){const i=e.userData.__neoBounds?.topH||r||4,u=Math.max(a,s,i,8),f=t?.children.find(w=>w.isMesh&&w.geometry.type==="SphereGeometry"),h=e.children.find(w=>w.userData.reviewGround),p=h?.material,m=e.children.find(w=>w.material?.isShadowMaterial)?.material,v={value:0};let d=null,g=0,b=null;function x(){b?.dispose(),b=null}function y(){if(!d)return;const{group:w,sky:S,original:k,lights:C,grain:A,foliage:z}=d;e.remove(w),e.fog=k.fog,k.resetPaving?.(),f&&(f.material=k.sky),p&&p.color.copy(k.ground),m&&(m.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:P,color:H,intensity:B}of C)P.color.copy(H),P.intensity=B;w.traverse(P=>{P.isInstancedMesh&&P.dispose(),P.material?.dispose(),P.geometry?.dispose()}),S?.dispose(),A.value.dispose(),z?.dispose(),d=null}function M(w){if(!d)return!1;const{animated:S,original:k,sky:C,sides:A}=d,z=b?.texture,P=z&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=z||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!z),o){const H=o.position,B=H.x-a/2,U=H.z-s/2,N=Math.hypot(B,H.y-i*.4,U);if(k.resetPaving&&!d.mapped&&(d.join.value=Math.min(.087,Math.abs(H.y)/(u*5.75))),n&&d.darkMap){const F=Ni.smoothstep(N/u,3,13);n.toneMappingExposure=k.exposure*(.235+.067*F)}e.fog.near=Math.max(u*.06,N-u*.89),e.fog.far=e.fog.near+d.range*Math.max(u,d.minSpan);for(const{line:F,side:E}of A)F.visible=H.y>i+9||(E?E*B:U)<Math.hypot(B,U)*.25}if(S){const H=performance.now();v.value+=Math.max(0,Math.min(.25,Number.isFinite(w)?w:(H-g)/1e3)),g=H}return S||!!P}function L(w){if(y(),!w){b&&queueMicrotask(()=>{d||x()});return}const{weather:S="clear",night:k=!1,mapped:C=!1}=w,A=Object.hasOwn(Ls,S)?Ls[S]:Ls.clear,z=Object.hasOwn($o,w.season)?$o[w.season]:$o.summer,P=ju(32873),H=(S==="rain"||S==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,B={sky:f?.material,fog:e.fog,ground:p?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},U=[c,l].filter(Boolean).map(K=>({light:K,color:K.color.clone(),intensity:K.intensity})),N=c?c.position.clone().sub(c.target.position).normalize():new _t(.5,.8,-.3).normalize(),F=new wo,E=[];F.name="site-atmosphere";const j={value:Iu(P)},D={value:new mt(Ui(S,k))},I=D.value.clone();if(!C&&S!=="fog"){const K=k?S==="snow"?6385798:2635592:S==="rain"?5002847:S==="snow"?14017002:9145999;I.lerp(new mt(K),.89)}const ne={value:0};!C&&S!=="fog"&&f&&p?.isMeshBasicMaterial&&o&&(B.resetPaving=Eu(h,ne,j,S==="snow"));const Le={size:u,w:a,d:s,h:i,season:z,profile:A,weather:S,night:k,mapped:C,group:F,renderer:n,random:P,time:v,grain:j,haze:D,horizon:I,lightDir:N,join:ne},Ce=f?Tu(Le):null,T=Ce&&!k&&!C&&S!=="fog"&&S!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(si,w.season)?si[w.season]:null;(b?.url||null)!==T&&(x(),T&&(b=Uu(T,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const _=C||T?null:Zu(P),q=w.data?.distantBuildings?.length?S==="clear"?91:104:42;d={original:B,group:F,sky:Ce,mapped:C,darkMap:k&&C,grain:j,foliage:_,lights:U,sides:E,join:ne,range:A.range,animated:H,minSpan:S==="fog"?10:C?q:17},f&&(f.material=Ce),e.fog=new pc(I,0,u*A.range),n&&(n.toneMappingExposure=B.exposure*(k?.205:S==="rain"?.73:1)),d.relight=()=>{c&&N.copy(c.position).sub(c.target.position).normalize();for(const{light:K}of U)K.intensity*=k?.52:A.sunlight,K.color.lerp(new mt(k?9418736:z.sun),k?1:.55)},d.relight(),p&&h.material.color.multiply(new mt(k?11780828:S==="rain"?7702166:S==="cloudy"?14936303:16777215)),m&&(m.opacity*=k?.44:A.sunlight),_&&Wu(Le,E,_);const V=[];if(k){const K=Math.max(9,Math.min(35,u*.86)),Q=new yr(16766639,K*K*3.42,K*3.6,2);Q.position.set(a*.72,i*1.45,-K);const ee=new yr(9812976,K*K*1.9,K*3.6,2);ee.position.set(-K*1.1,i*1.55,s*.91),C&&(Q.position.set(a*.76+K*.25,i*1.6,-K*.8),ee.position.set(-K*.76,i*1.68,s+K*.63),Q.intensity*=1.58,ee.intensity*=2.12),V.push(Q,ee),F.add(Q,ee)}C&&(B.resetPaving=tu(e,n,S,k,V)),(S==="rain"||S==="snow")&&F.add(_u(Le)),(S==="rain"||S==="snow")&&F.add(Vu(Le)),F.traverse(K=>{K.userData.siteBackdrop=!0,K.userData.__noGtao=!0}),e.add(F),g=performance.now(),M(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:L,update:M,relight:()=>d?.relight(),get grain(){return d?.grain.value},dispose(){y(),x()}}}const Ou=new Set(["residential","living_street","service","alley","driveway","parking_aisle"]),Qu=new Set(["asphalt","paved","concrete"]),ri=new Set(["unclassified","road"]),Xu=e=>Array.isArray(e)&&e.length===2&&e.every(Number.isFinite);function Yu(e){if(!Array.isArray(e)||e.length<2||!e.every(Xu))return{length:0,points:[]};const t=[];let o=0;for(let a=1;a<e.length;a++){const s=e[a-1],r=e[a];t.push(o+=Math.hypot(r[0]-s[0],r[1]-s[1]))}const n=a=>{const s=o*a,r=t.findIndex(f=>f>=s),c=r?t[r-1]:0;if(r<0)return e.at(-1);const l=e[r],i=e[r+1],u=(s-c)/(t[r]-c||1);return[l[0]+(i[0]-l[0])*u,l[1]+(i[1]-l[1])*u]};return{length:o,points:[n(.2),n(.5),n(.8)]}}function qu(e,t,o){if(!e||!["minor","unclassified"].includes(e.roadClass)||e.laneMarkings===!1||e.oneway===!0||e.paintFlow==="one-way"||e.ramp||e.bridge||e.tunnel||e.tracktype||e.service||[e.highway,e.subclass].some(h=>Ou.has(h))||t==="urban"||t==="industrial"||e.surface&&!Qu.has(e.surface)||e.lanes===1||e.lanes>2)return!1;const n=Number(e.width),a=e.lanes===2||e.paintTwoLanes===!0,s=e.estimated===!1;if(!Number.isFinite(n)||n<5.5||n>9||!a&&!s||e.surface==="concrete"&&!a)return!1;const r=ri.has(e.subclass)||ri.has(e.highway)||e.roadClass==="unclassified",c=Yu(e.points);if(c.length<(r?a?30:50:a?75:100)||!a&&!r&&(n<6.5||e.surface!=="asphalt"&&e.surface!=="paved"))return!1;const l=[...(o?.land||[]).filter(h=>["field","wood"].includes(h.kind)&&h.points?.length),...(o?.forestLots||[]).filter(h=>h.points?.length)],i=[[0,0],[30,0],[-30,0],[0,30],[0,-30]],u=h=>i.some(([p,m])=>Et(o?.coverGrid,h[0]+p,h[1]+m,"field")>.65||Et(o?.coverGrid,h[0]+p,h[1]+m,"wood")>.65),f=c.points.filter(h=>l.some(p=>nt(p,h,!0)<=45**2)||u(h)).length;return(o?.industrialZones||[]).some(h=>h.points?.length&&c.points.some(p=>nt(h,p,!0)<=20**2))?!1:r&&a&&t==="rural"||f>=2}const Ll=[["sonataDN8","sedan",12946,4910,1860,1445,2840,332,965,[.1,.36,.55,.78,955,204,58,.45,.29]],["k5DL3","sedan",6100,4905,1860,1445,2850,333,945,[.11,.37,.55,.77,951,203,55,.46,.31]],["k3BD","sedan",3550,4645,1800,1440,2700,318,915,[.13,.33,.55,.78,942,195,52,.46,.29]],["k8GL3","sedan",1700,5050,1880,1455,2895,350,980,[.1,.33,.54,.76,962,198,55,.45,.29]],["g80RG3","sedan",3600,5005,1925,1465,3010,352,885,[.12,.34,.52,.73,946,207,60,.43,.28]],["g70IK","sedan",820,4685,1850,1400,2835,326,805,[.14,.34,.51,.72,908,199,55,.42,.27]],["sm6LFD","sedan",1680,4855,1870,1460,2810,334,975,[.14,.32,.55,.78,961,194,54,.46,.28]]],$s={sonataDN8:[.583,.097,.351,.561,.781,.461,.183,.335,.552,.748,.693,.636,.293,.455],k5DL3:[.59,.096,.37,.566,.768,.47,.194,.344,.553,.742,.7,.641,.309,.461],k3BD:[.584,.132,.337,.566,.785,.47,.214,.336,.551,.759,.681,.625,.303,.474],k8GL3:[.601,.109,.345,.561,.768,.482,.174,.33,.545,.741,.694,.637,.293,.455],g80RG3:[.59,.115,.345,.522,.733,.488,.177,.314,.516,.703,.684,.621,.282,.433],g70IK:[.582,.136,.353,.511,.719,.498,.219,.333,.503,.694,.677,.632,.288,.43],sm6LFD:[.593,.147,.324,.568,.779,.502,.217,.316,.555,.75,.672,.633,.296,.464]},Bt="#14171d",Do="#7a8090",ro="#c3c8d2",zn="#2c313c",kn="#eef0f4",Qn="#d64541";function kl(e){const t=(r,c,l,i,u)=>{e.fillStyle=u,e.fillRect(r,c,l,i)},o=(r,c,l=0)=>{const i=new Path2D(r);return l?(e.strokeStyle=c,e.lineWidth=l,e.stroke(i)):(e.fillStyle=c,e.fill(i)),i};function n(r){e.save(),r(),e.translate(1e3,0),e.scale(-1,1),r(),e.restore()}function a(r,c=30){e.save(),e.clip(o(r,Bt));const l=new Path2D;for(let i=-400;i<1400;i+=c)l.moveTo(i,0),l.lineTo(i+380,400),l.moveTo(i,0),l.lineTo(i-380,400);e.strokeStyle=Do,e.lineWidth=4,e.stroke(l),e.restore()}const s=e.createLinearGradient(0,0,0,400);for(const[r,c]of[[0,"#0003"],[.18,"#fff1"],[.52,"#0002"],[.59,"#fff2"],[1,"#0005"]])s.addColorStop(r,c);return t(0,0,1e3,400,s),{rect:t,path:o,pair:n,mesh:a}}function Ku(e,t){const{rect:o,path:n,pair:a,mesh:s}=kl(e),r=t==="g80RG3";switch(o(0,376,1e3,24,Bt),t){case"sonataDN8":o(0,21,1e3,44,Bt),o(4,25,992,11,kn),s("M127 128H873L758 347H242Z",46),a(()=>{n("M0 82L182 94L221 154L8 132Z",zn),o(31,104,130,11,Do),n("M12 174H105L205 339L22 301Z",Bt),n("M105 149L221 344H347L190 316Z",ro)});break;case"k5DL3":n("M0 22L213 55L323 43H677L787 55L1000 22L844 124L706 115L628 145H372L294 115L156 124Z",Bt),s("M325 237H675L773 373H227Z"),a(()=>{n("M0 27L166 57L46 78L198 146L104 125L57 160",kn,11),n("M29 201L260 230L166 365H0Z",Bt),n("M79 222L53 343",Do,10)});break;case"k3BD":n("M0 25L245 75L358 52H642L755 75L1000 25L908 115L764 132H236L92 115Z",Bt),s("M291 212H709L855 377H145Z",40),a(()=>{for(let l=0;l<3;l++)n("M"+(19+l*63)+" "+(47+l*12)+"l36 10 -22 15",kn,7);n("M39 192L163 266L50 303Z",zn),o(70,257,60,9,kn)});break;case"k8GL3":o(33,31,934,34,Bt),o(69,28,862,9,kn),o(221,145,558,65,Bt),s("M234 279H766L932 372H68Z",31),a(()=>{n("M0 12H114L89 242L28 202Z",zn),n("M24 31H93L66 228L35 182",kn,13);for(let l=68;l<188;l+=39)o(29,l,29,18,Do);n("M7 262L88 334L186 356H31Z",Bt)});break;case"g80RG3":case"g70IK":{const l=r?"M196 43Q500 -19 804 43L739 196Q700 250 500 321Q300 250 261 196Z":"M230 35Q500 15 770 35L673 185L500 276L327 185Z";s(l,r?32:24),n(l,ro,9),a(()=>{for(const i of[39,102]){const u=r?186:208;n("M0 "+i+"l"+u+" 15 17 41H24Z",zn),n("M6 "+(i+6)+"l"+(u-12)+" 16",kn,10)}n(r?"M7 223L137 222L279 319L48 292Z":"M14 179Q185 139 258 322L65 286Z",Bt),n("M122 376L256 310L492 353H500V376Z",zn)});break}case"sm6LFD":n("M0 28Q500 75 1000 28L917 112L792 132L672 222H328L208 132L83 112Z",Bt);for(let l=0;l<4;l++){const i=209+l*39;n("M"+i+" "+(74+l*39)+"q"+(500-i)+" 26 "+(1e3-2*i)+" 0",Do,9)}a(()=>{n("M9 53L175 76L198 109H49Z",zn),n("M207 89L25 48Q15 170 150 191",kn,11),n("M46 305L132 242L247 320H47Z",zn),o(70,292,91,12,ro)}),o(258,263,484,115,Bt),e.beginPath(),e.ellipse(500,126,65,45,0,0,Math.PI*2),e.fillStyle=Bt,e.fill(),e.lineWidth=12,e.strokeStyle=ro,e.stroke()}const c=t==="k8GL3"?151:r?169:t==="sm6LFD"?267:203;o(337,c-6,326,75,Bt),o(356,c,288,60,kn)}function $u(e,t){const{rect:o,path:n,pair:a}=kl(e),s=t==="g70IK"||t==="g80RG3",r=/sonata|k8|k5/.test(t);if(o(0,360,1e3,40,Bt),!s&&t!=="sm6LFD"&&(o(0,33,1e3,29,Bt),o(4,38,992,11,Qn)),t==="sonataDN8"){o(0,29,1e3,156,zn),o(0,43,1e3,12,Qn);for(let l=180;l<840;l+=48)o(l,71,20,10,Do)}a(()=>{if(s){for(const l of[25,87])n("M0 "+l+"l320 15 -34 37L12 "+(l+31)+"Z",zn),n("M0 "+(l+6)+"l303 13 -48 15L10 "+(l+22)+"Z",Qn);n("M55 316L215 322L173 365L50 359Z",ro,9)}else if(t==="sm6LFD")n("M0 22L450 66L425 87L99 90L44 76Z",Bt),n("M18 28L437 67L397 76L92 75L51 59Z",Qn),o(92,51,67,12,ro);else if(t==="k3BD")n("M0 23L308 46L225 113L33 95Z",Qn),o(51,63,157,11,ro),n("M21 267L235 285L46 345Z",Bt);else{const l=t==="sonataDN8"?"M5 12L104 36L50 82L44 173L14 136Z":t==="k8GL3"?"M12 27L227 39L91 73L17 178L65 61Z":"M14 3L151 37L73 77L169 218L85 153L13 83Z";n(l,Bt,18),n(l,Qn),t==="k8GL3"&&n("M18 248V331H278",Bt,22)}o(52,298,133,12,Qn)});const c=r?253:158;o(342,c-8,316,75,zn),o(365,c,270,56,kn)}function Ju(e,t){if(!$s[t])return;e.save();const o=(1-$s[t][0]+.034)*400;if(e.translate(0,o),t==="g80RG3"||t==="g70IK")for(const n of[14,41])e.fillStyle=Qn,e.fill(new Path2D("M0 "+n+"l69 -4 -14 12 -55 3Z"));else e.fillStyle=Bt,e.fill(new Path2D(t==="k5DL3"?"M0 8L69 9L6 38L19 75L0 52Z":"M0 8L76 6L46 30L0 37Z")),e.fillStyle=Qn,e.fill(new Path2D("M0 12L69 10L27 21L0 23Z"));if(e.translate(0,-o),t==="g80RG3")for(const n of[173,197])e.fillStyle=zn,e.fillRect(658,n,78,12),e.fillStyle=kn,e.fillRect(660,n,75,4);else t==="g70IK"?(e.fillStyle=Bt,e.fill(new Path2D("M705 267L739 257L747 305H722Z"))):(t==="k5DL3"||t==="k8GL3")&&(e.strokeStyle=ro,e.lineWidth=6,e.stroke(new Path2D("M60 130Q140 116 237 59Q340 6 494 24")));e.restore()}const eh=Object.freeze(Object.defineProperty({__proto__:null,front:Ku,profiles:$s,rear:$u,rows:Ll,side:Ju},Symbol.toStringTag,{value:"Module"})),th=[["tucsonNX4","suv",7150,4640,1865,1665,2755,362,895,[.046,.18,.593,.765,1010,129,53,.432,.252]],["seltosSP2","suv",3100,4390,1800,1620,2630,343,865,[.031,.127,.625,.789,985,109,45,.442,.239]],["konaSX2","suv",2150,4350,1825,1580,2660,345,865,[.042,.173,.593,.779,957,128,53,.438,.231]],["palisadeLX2","suv",3750,4995,1975,1750,2900,389,955,[.023,.095,.589,.745,1074,113,42,.444,.268]],["gv70JK1","suv",1700,4715,1910,1630,2875,369,845,[.068,.235,.564,.721,982,156,71,.418,.229]],["gv80JX1","suv",1750,4940,1975,1715,2955,397,910,[.036,.149,.557,.704,1053,133,49,.417,.244]]],nh={tucsonNX4:[.64,.049,.171,.588,.772,.535,.088,.173,.58,.743,.711,.604,.257,.43],seltosSP2:[.643,.035,.125,.611,.785,.538,.077,.145,.596,.759,.682,.619,.235,.449],konaSX2:[.615,.042,.177,.591,.774,.531,.092,.19,.575,.752,.695,.592,.231,.437],palisadeLX2:[.668,.024,.091,.599,.746,.583,.057,.093,.585,.715,.645,.631,.265,.446],gv70JK1:[.629,.052,.228,.557,.727,.517,.132,.226,.548,.694,.689,.614,.241,.416],gv80JX1:[.646,.032,.152,.546,.708,.563,.083,.161,.534,.684,.678,.638,.25,.416]},It="#14171d",Mo="#7a8090",Kt="#c3c8d2",Bo="#eef0f4",Xn="#2c313c",Sn="#d64541";function ur(e){const t=(r,c,l=0)=>{const i=new Path2D(r);l?(e.lineWidth=l,e.strokeStyle=c,e.stroke(i)):(e.fillStyle=c,e.fill(i))},o=(r,c,l,i,u)=>{e.fillStyle=u,e.fillRect(r,c,l,i)},n=r=>{e.save(),r(),e.translate(1e3,0),e.scale(-1,1),r(),e.restore()};function a(r,c,l=!1){if(t(r,It),e.save(),e.clip(new Path2D(r)),l){let i="";for(let u=-200;u<1200;u+=46)i+="M"+u+" 0l390 310M"+u+" 0l-390 310";t(i,Mo,6)}else for(let i=32;i<335;i+=c)o(0,i,1e3,8,Mo),o(0,i+9,1e3,6,Xn);e.restore(),t(r,Kt,8)}function s(r){o(365,r-6,270,52,It),o(374,r,252,40,Bo)}return{path:t,rect:o,pair:n,grille:a,plate:s}}function oh(e,t){const{path:o,rect:n,pair:a,plate:s,grille:r}=ur(e);if(o("M0 0 Q475 53 1000 0V18 Q510 74 0 18Z","#0002"),o("M0 330H1000V400H0Z",It),t==="tucsonNX4")r("M25 30Q490 57 975 30L715 224H285Z",42),a(()=>{o("M34 39L200 56L223 85L84 71ZM99 94L236 104L251 134L144 124ZM174 151L257 148L278 180L223 179Z",Bo),o("M24 137L145 146L224 291L9 252Z",It),o("M57 150L123 165L158 208L69 198Z",Kt),o("M18 274L177 295L254 346L11 321Z",Xn)}),o("M184 224H816L884 350H116Z",It),n(197,355,606,25,Kt),s(215);else if(t==="seltosSP2")r("M151 35L849 35L714 171H286Z",31),a(()=>{o("M4 25L178 39L257 146L74 131Z",Xn),o("M7 36L192 59L236 87H351",Bo,10),o("M66 82L177 83L198 108H88Z",Kt),o("M50 209Q42 190 78 184H153L128 303H58Z",It);for(let c=208;c<283;c+=22)n(83,c,28,11,Mo)}),o("M140 352L222 243H778L860 352Z",It),o("M115 350L222 239H778L885 350",Kt,13),s(193);else if(t==="konaSX2")o("M0 30Q520 63 1000 30",It,20),o("M0 29Q520 62 1000 29",Bo,9),a(()=>{o("M0 82L168 138L197 172L106 342H0Z",Xn),o("M25 135L139 164L101 220H35Z",It),n(36,165,64,23,Kt);for(let c=228;c<290;c+=18)n(32,c,52,7,Mo)}),r("M253 167H747L853 327H147Z",29),o("M114 343H886L836 375H164Z",Kt),s(191);else if(t==="palisadeLX2"){r("M174 8H826L788 335Q500 372 212 335Z",38);for(let c=237;c<800;c+=66)n(c,16,8,302,Xn);a(()=>{o("M0 25L177 34L191 83L56 72ZM35 89H164V254H35Z",Xn),o("M12 31L105 45L121 75M78 97V241L51 255",Bo,16);for(let c=107;c<220;c+=43)n(112,c,36,25,Mo)}),n(144,363,712,14,Kt),s(238)}else{const c=t==="gv80JX1";r(c?"M259 69L330 12H670L741 69L680 219L500 290L320 219Z":"M288 74L343 25H657L712 74L642 195L500 256L358 195Z",0,!0),a(()=>{for(const l of[65,113]){const i=c?237:272;n(14,l,i,29,Xn),n(18,l+6,i-8,9,Bo)}o(c?"M19 190L236 197L288 245L155 311H7Z":"M51 192Q200 169 252 230L189 333H44Z",It),o("M11 331L174 330L285 269",Kt,8)}),o("M248 336L319 272H681L752 336Z",It),s(c?179:161)}}function ah(e,t){const{path:o,rect:n,pair:a,plate:s}=ur(e),r=t.startsWith("gv");n(0,278,1e3,122,r?Xn:It),n(210,337,580,27,Kt),r?(a(()=>{const c=t==="gv70JK1"?309:252;for(const l of[45,87])n(0,l,c,28,It),n(0,l+4,c-8,13,Sn);n(40,253,180,12,Sn),n(72,301,111,49,Kt),n(82,306,90,35,It)}),s(t==="gv70JK1"?247:271)):t==="palisadeLX2"?(a(()=>{o("M31 1H160L145 190L41 205Z",It),o("M41 1H156L114 45V185L48 191Z",Sn),n(118,63,16,89,Kt)}),n(143,273,714,12,Sn),s(103)):t==="konaSX2"?(n(0,8,1e3,22,It),n(0,15,1e3,9,Sn),a(()=>{o("M0 99L95 138L162 163L91 274H0Z",Xn),n(0,163,137,26,Sn),n(0,210,93,13,Mo)}),s(193)):(n(0,8,1e3,28,It),n(0,14,1e3,11,Sn),a(()=>{t==="seltosSP2"?(o("M15 25H167L129 149L43 184Z",It),o("M45 27V152L98 133V44",Sn,22)):(o("M0 26L100 131L88 33L190 136L167 27Z",It),o("M8 31L81 99L51 29L124 31L176 98L151 31Z",Sn)),n(47,301,119,13,Sn)}),s(82))}function sh(e,t){const{path:o}=ur(e);if(t==="tucsonNX4")o("M205 175L560 286L796 149L579 303Z","#0002"),o("M67 122L145 29L533 20",Kt,7);else if(t==="konaSX2")o("M0 206L92 214L142 160L278 176L342 318L657 312L727 187L1000 193V363H0Z","#0003"),o("M239 156L706 302L363 280Z","#fff3");else if(t==="palisadeLX2")o("M235 25L259 25L236 138L206 139Z",Kt);else if(t==="seltosSP2")o("M75 127L144 35L281 27L155 53Z",Kt);else for(const n of[167,185])o("M0 "+n+"h64",Sn,8),o("M1000 "+n+"h-79",Kt,8),t==="gv80JX1"&&o("M697 "+n+"h-70",Mo,7)}const rh=Object.freeze(Object.defineProperty({__proto__:null,front:oh,profiles:nh,rear:ah,rows:th,side:sh},Symbol.toStringTag,{value:"Module"})),ih=[["sparkM400","hatch",4900,3595,1595,1485,2385,286,695,[.043,.169,.59,.808,929,132,65,.436,.205]],["casperAX1","suv",1850,3595,1595,1575,2400,310,710,[.025,.091,.621,.788,994,95,45,.462,.217]],["tivoliX100","suv",2600,4225,1810,1615,2600,338,890,[.032,.119,.593,.757,1020,114,55,.445,.231]],["qm6HZG","suv",2450,4675,1845,1670,2705,361,985,[.04,.157,.588,.745,1030,131,56,.435,.231]],["niroSG2","suv",1650,4420,1825,1545,2720,337,895,[.042,.154,.587,.746,969,134,57,.461,.255]],["modelY","suv",1200,4750,1920,1624,2890,357,890,[.068,.316,.563,.812,987,174,92,.468,.289]]],lh={sparkM400:[.606,.036,.173,.602,.823,.462,.121,.209,.579,.779,.711,.612,.211,.436],casperAX1:[.607,.023,.091,.629,.789,.508,.08,.119,.614,.75,.658,.626,.209,.462],tivoliX100:[.62,.033,.109,.591,.758,.53,.073,.149,.578,.736,.681,.618,.231,.445],qm6HZG:[.648,.042,.157,.587,.759,.523,.087,.183,.572,.727,.696,.614,.249,.435],niroSG2:[.604,.038,.153,.575,.745,.496,.103,.182,.56,.718,.673,.608,.252,.461],modelY:[.611,.068,.307,.566,.814,.417,.153,.315,.549,.768,.697,.609,.288,.468]},vt="#14171d",go="#7a8090",jt="#c3c8d2",Dn="#eef0f4",qt="#d64541",Ko="#ef6b67";function hr(e){const t=(c,l,i=0)=>{const u=new Path2D(c);i?(e.strokeStyle=l,e.lineWidth=i,e.stroke(u)):(e.fillStyle=l,e.fill(u))},o=(c,l,i,u,f)=>{e.fillStyle=f,e.fillRect(c,l,i,u)},n=c=>{c(),e.save(),e.translate(1e3,0),e.scale(-1,1),c(),e.restore()},a=(c,l,i,u,f)=>{e.beginPath(),e.ellipse(c,l,i,i*1.16,0,0,Math.PI*2),f?(e.strokeStyle=u,e.lineWidth=f,e.stroke()):(e.fillStyle=u,e.fill())},s=c=>{o(350,c-5,300,61,vt),o(358,c,284,50,Dn)},r=e.createLinearGradient(0,0,0,190);return[jt,go,vt,jt].forEach((c,l)=>r.addColorStop(l/3,c)),e.lineJoin="round",e.lineCap="round",{path:t,rect:o,mirror:n,ring:a,plate:s,metal:r}}function ch(e,t){const{path:o,rect:n,mirror:a,ring:s,plate:r,metal:c}=hr(e);if(o("M0 0H1000V18Q450 53 0 18Z","#0001"),o("M0 331Q500 397 1000 331V400H0Z","#0004"),t==="casperAX1"){n(0,20,1e3,61,vt),o("M120 102H880L854 271H146Z",vt),o("M113 309L231 270H769L887 309V359H113Z",jt),n(188,307,624,42,vt),a(()=>{o("M24 30L229 49L246 66L43 55Z",Dn),s(141,187,91,vt),s(141,187,70,Dn,12),s(141,187,45,c),s(141,187,25,vt),s(313,178,50,jt),s(313,178,39,vt)}),r(224);return}if(t==="modelY"){a(()=>{o("M8 3Q146 10 270 108Q58 115 8 3Z",vt),o("M30 19Q105 36 232 93Q85 84 30 19Z",c),o("M24 26Q84 95 241 100",Dn,8),o("M32 214L205 266L57 268Z",vt),o("M57 234L165 259",go,7),o("M83 146L327 195L236 209Z","#0001")}),o("M112 332Q500 303 888 332L837 378H163Z",vt),r(215);return}if(t==="niroSG2"){o("M0 42H255L280 59H720L745 42H1000V136L732 84H268L0 136Z",vt),o("M160 374L215 262L272 220H728L785 262L840 374Z",vt);for(let i=259;i<365;i+=18)n(499-i,i,2*i+2,4,"#4a5162");a(()=>{o("M25 83H214L280 120L199 181H102L82 130L25 132Z",vt),o("M47 95H186L247 123L188 163H120L97 116H47Z",c),o("M23 81H85L114 134L139 100H213L257 121",Dn,10),o("M0 263L35 289L201 251L132 400H0Z",vt),o("M112 320L169 292",jt,11)}),r(246);return}if(t==="sparkM400"){o("M195 42H805L749 95H251Z",vt),o("M209 124Q500 108 791 124L716 341Q500 381 284 341Z",vt),o("M190 105L248 128H752L810 105M224 144L295 334H705L776 144",jt,10);for(let i=0;i<9;i++)n(252+i*7,148+i*21,496-i*14,6,"#2c313c");n(461,82,78,45,go),n(420,93,160,23,jt),a(()=>{o("M8 0L132 20L254 83L214 123L74 100Z",vt),o("M35 9L129 33L225 84L198 107L80 86Z",c),o("M43 36L96 80L205 97",Dn,8),o("M35 308Q59 161 151 194L217 316Z",vt),s(111,252,31,jt),s(111,252,20,go)}),r(180);return}const l=t==="qm6HZG";if(o(l?"M176 41H824L700 198H300Z":"M0 25H1000L809 87L500 101L191 87Z",vt),l){for(let i=0;i<4;i++)n(223+i*27,67+i*31,554-i*54,7,jt);s(500,111,54,vt),s(500,111,40,jt,9),o("M131 389L204 278H796L869 389Z",vt),n(238,328,524,20,go)}else{o("M125 359L249 175H751L875 359Z",vt);for(let i=0;i<6;i++)n(251-11*i,203+i*22,498+22*i,5,"#4a5162");o("M219 351H781L744 379H256Z",jt)}a(()=>{o("M2 18L256 49L288 114L85 126L21 100Z",vt),o("M29 32L236 64L260 97L114 110L44 92Z",c),o(l?"M257 65L61 36L31 66L88 176L217 187":"M31 46L71 97L221 106",Dn,9),o(l?"M34 232H157L212 314H65Z":"M0 166L154 198L104 353H0Z",vt),o(l?"M69 286L178 294":"M31 203L130 229M31 236L120 261M31 269L110 293",jt,9)}),r(l?223:212)}function fh(e,t){const{path:o,rect:n,mirror:a,ring:s,plate:r}=hr(e);if(o("M0 0H1000V45Q500 16 0 45Z","#0002"),o("M0 243Q500 269 1000 243V296L0 296Z","#0001"),o("M0 315Q500 351 1000 315V400H0Z",vt),t==="casperAX1"){n(0,0,1e3,64,vt),n(0,169,1e3,149,vt),a(()=>{for(let c=0;c<9;c++)n(22+c*40,13,31,31,qt);s(143,241,72,qt),s(143,241,54,vt),s(143,241,30,Ko)}),o("M63 381L179 319H821L937 381H855L790 355H210L145 381Z",jt),r(214);return}if(t==="niroSG2"){a(()=>{o("M0 0L74 0L35 85L16 93Z",qt),o("M0 238L92 278H229L148 349H0Z",vt),o("M12 254L69 293H190L175 310H54Z",qt)}),o("M265 379L327 354H673L735 379Z",jt),r(135);return}if(t==="sparkM400"){a(()=>{o("M0 4Q114 0 208 72L127 202L67 216L0 129Z",qt),o("M14 33L152 65L100 112H15Z",Ko),o("M47 120L153 106L110 160H68Z",Dn),o("M39 244L68 325",qt,13)}),r(121);return}if(t==="tivoliX100"){a(()=>{o("M0 0H205V206H96L54 54H0Z",qt),o("M0 14H177V185L156 167L122 51L0 26Z",Dn),o("M13 35L89 53L123 169",Ko,10)}),o("M183 356L247 317H753L817 356Z",jt),r(148);return}if(t==="qm6HZG"){a(()=>{o("M0 18L447 39L428 64L237 77L205 119H47Z",qt),o("M25 37L413 53L59 64L80 97H207",Ko,10),n(61,70,131,16,jt),n(54,269,143,10,qt),n(112,348,152,28,jt),n(124,354,128,17,vt)}),r(148);return}a(()=>{o("M0 36L292 47L335 101L187 96L128 132L0 113Z",vt),o("M8 47L268 57L296 83H175L115 112H7Z",qt),o("M33 66L207 70L148 87H43Z",jt),o("M28 311L161 323",qt,10)}),o("M210 132H790L689 239H311Z","#0002"),r(158)}function uh(e,t){const{path:o,rect:n}=hr(e);t==="casperAX1"?(o("M74 52L120 23L151 36L123 130L77 137Z",vt),n(100,61,17,35,go),o("M231 306H726L688 351H257Z",vt),o("M244 318H715",go,6)):t==="sparkM400"?(o("M0 99L69 112L116 164L0 228Z",qt),o("M177 36L205 50L191 103L147 105Z",vt),o("M26 142L54 163L27 181Z",jt)):t==="niroSG2"?(o("M0 152L101 25H166L90 127L123 203L0 238Z","#0004"),o("M11 170L40 93L119 24L71 91L82 171L52 230Z",qt),o("M67 188L54 96L109 32",Ko,8),o("M261 330L699 319L560 353H285Z",vt)):t==="qm6HZG"?(o("M682 173L795 155L779 207L712 195Z",vt),o("M681 171L797 152L811 120L948 115",jt,6),o("M0 127L115 136L92 165L0 163Z",qt)):t==="tivoliX100"?(o("M0 94L62 103L94 151L58 199L0 195Z",qt),o("M0 121L53 132L70 154",Dn,6),o("M85 231L197 171L273 187L369 261L271 212L178 201Z","#0002")):t==="modelY"&&(o("M155 122Q251 47 407 21Q562 9 767 157Q570 35 437 32Q304 36 155 122Z",vt),o("M254 300Q452 327 740 251L659 299L397 330Z","#0001"),o("M0 128L112 161L53 173H0Z",qt))}const hh=Object.freeze(Object.defineProperty({__proto__:null,front:ch,profiles:lh,rear:fh,rows:ih,side:uh},Symbol.toStringTag,{value:"Module"})),Cl=[eh,rh,hh],dh=Cl.flatMap(e=>e.rows),Al=new Map(Cl.flatMap(e=>e.rows.map(([t])=>[t,e]))),zl=new Set(["grandeurGN7","avanteCN7",...Ll.map(e=>e[0])]),ii={sonataDN8:[5,"swept"],k5DL3:[5,"fork"],k3BD:[5,"blade"],k8GL3:[8,"swept"],g80RG3:[10,"blade"],g70IK:[5,"fork"],sm6LFD:[10,"fork"],modelY:[10,"fan"],tucsonNX4:[5,"blade"],seltosSP2:[5,"swept"],konaSX2:[5,"fan"],palisadeLX2:[10,"fork"],gv70JK1:[5,"fan"],gv80JX1:[10,"swept"],sparkM400:[5,"fork"],casperAX1:[4,"blade"],tivoliX100:[5,"blade"],qm6HZG:[5,"fork"],niroSG2:[5,"fan"],sorentoMQ4:[5,"fork"],sportageNQ5:[5,"swept"],santafeMX5:[4,"blade"],grandeurGN7:[10,"fork"],avanteCN7:[5,"blade"],carnivalKA4:[6,"swept"],rayTAM:[4,"fork"],morningJA:[8,"blade"],soulSK3:[5,"fan"],stariaUS4:[6,"fan"],porter2:[6,"steel"],porter2Box:[6,"steel"]};function ph(e,t){const[o,n]=ii[t]||ii.sorentoMQ4,a=Math.PI*2,s="#14171d",r="#2c313c",c="#7a8090",l="#eef0f4",i=(d,...g)=>(g.forEach((b,x)=>d.addColorStop(x/(g.length-1),b)),d);function u(d,g,b=0,x=0){e.beginPath(),e.arc(b,x,d,0,a),e.fillStyle=g,e.fill()}function f(d,g,b=1){e.beginPath(),e.arc(0,0,d,0,a),e.strokeStyle=g,e.lineWidth=b,e.stroke()}function h(d,g){e.save();for(let b=0;b<d;b++)g(),e.rotate(a/d);e.restore()}function p(d,g){const b=new Path2D(d);e.fillStyle=g,e.fill(b)}e.save(),e.translate(80,80),u(80,i(e.createRadialGradient(0,0,54,0,0,80),s,r,s,r,s,"black")),f(61,s,1.5),f(72,"rgba(255,255,255,.055)",1.2),h(68,()=>{e.fillStyle="rgba(0,0,0,.35)",e.fillRect(-1,-79,2,4)});const m=i(e.createLinearGradient(-47,-32,41,38),c,l,"#9aa0ab",r,"#c3c8d2",l,c);u(56,m),u(53,s),f(51,c),u(42,i(e.createLinearGradient(-29,-26,27,29),s,c,r,s,c));for(let d=29;d<42;d+=3)f(d,"rgba(0,0,0,.27)");if(u(23,s),p("M-36 -18 Q-46 0 -36 18 L-28 14 L-26 -12 Z",r),n==="steel")u(48,m),f(36,c,3),h(6,()=>{u(7,l,0,-35),u(7,s,0,-36)}),u(27,r),u(24,m);else{const d={fork:["M-6 -8 L-6 -27 L-13 -53 L-5 -53 L0 -30 L5 -53 L13 -53 L6 -27 L6 -8Z","M-5 -10 L-4 -29 L-12 -52 L-8 -52 L1 -26 L1 -10Z M2 -25 L7 -52 L11 -52 Z"],swept:["M-8 -9 L-5 -39 L-15 -50 L4 -54 L9 -36 L2 -10Z","M-6 -12 L-3 -39 L-12 -50 L0 -52 L3 -40 L-1 -10Z"],blade:["M-7 -8 L-12 -50 L9 -53 L6 -12Z","M-5 -11 L-10 -49 L7 -52 L3 -36 L0 -12Z"],fan:["M-9 -10 L-17 -48 L4 -53 L14 -49 L5 -36 L4 -10Z","M-7 -12 L-14 -47 L-4 -51 L0 -30 L9 -48 L12 -47 L2 -25 L1 -12Z"]}[n];h(o,()=>{p(d[0],s),p(d[1],i(e.createLinearGradient(-8,-51,8,-10),l,c,"#c3c8d2",l,c))})}const v=n==="steel"?6:t==="rayTAM"||t==="morningJA"?4:5;u(15,s),f(14,c),h(v,()=>{u(2.3,"black",0,-10),u(1.7,m,0,-10)}),u(7,m),u(5,r),u(55,i(e.createLinearGradient(0,-53,0,53),"rgba(255,255,255,.14)","transparent","rgba(0,0,0,.27)","transparent")),e.restore()}function mh(e,t,o){const n=t==="porter2"||t==="porter2Box",a=n||t==="stariaUS4"||t==="rayTAM",s=zl.has(t),r="#14171d",c="#1c2028",l="#2c313c",i="#4a5162",u="#7a8090",f=(d,g,...b)=>{const x=e.createLinearGradient(0,d,0,d+g);return b.forEach((y,M)=>x.addColorStop(M/(b.length-1),y)),x};function h(d,g,b,x=1){const y=new Path2D(d);g&&(e.fillStyle=g,e.fill(y)),b&&(e.lineWidth=x,e.strokeStyle=b,e.stroke(y))}function p(d,g,b,x,y){e.fillStyle=y,e.fillRect(d,g,b,x)}function m(d,g,b){e.save(),e.translate(d,g),e.scale(b,b),p(-13,21,3,19,i),p(10,21,3,19,i),h("M-28 23 Q-26 0 -21 0 Q0 -5 21 0 Q26 0 28 23 Q27 29 21 29 H-21 Q-27 29 -28 23",f(-3,31,i,l,c,r),r),h("M-57 106 L-49 53 Q-46 34 -27 34 H27 Q46 34 49 53 L57 106Z",f(33,60,i,l,r),r),h("M-35 37 Q-26 46 -29 97 H29 Q26 46 35 37",c,r),e.restore()}if(e.save(),e.beginPath(),e.rect(0,0,400,160),e.clip(),p(0,0,400,160,f(0,160,r,l,c,r)),t!=="porter2Box"||o){e.save(),e.translate(200,a?28:40);const d=n?.81:t==="stariaUS4"?.52:s?.71:.65;e.scale(d,a?1:.78),h("M-163 74 L-138 7 Q-136 -4 0 -4 Q136 -4 138 7 L163 74Z",f(0,78,l,i,u,l),r,6),e.restore()}for(const d of[1,-1])e.save(),d<0&&(e.translate(400,0),e.scale(-1,1)),h("M3 105 L14 22 L55 40 L67 88Z",f(25,81,l,u,i),c,6),h("M62 92 L51 37 L75 44 L84 82Z",i,l,5),h("M0 0 H32 L9 135 H0Z",r),e.restore();if(!n)for(const d of[135,200,265])m(d,72,.6);const v=n?104:s?83:94;for(const d of[200-v,200+v])m(d,a?43:37,a?.87:1.06);if(o){m(200,83,.84),h("M0 114 Q200 101 400 114 V160 H0Z",f(108,39,l,r)),p(0,0,400,160,"rgba(20,23,29,.45)");for(let d=24;d<141;d+=11)h("M8 "+d+" q192 8 384 0",null,"rgba(154,160,171,.32)",.75);p(149,s?118:6,102,7,r),p(155,s?119:7,90,5,"#d64541"),s||h("M171 148 L277 134 M218 139 L350 129",null,r,5)}else{e.save(),e.translate(200+v,a?111:101),h("M-36 0 A36 28 0 1 1 36 0 A36 28 0 1 1 -36 0",null,r,7),h("M-35 -5 Q0 -1 35 -5 L12 5 L7 20 H-7 L-12 5Z",r),e.restore(),h("M0 99 Q145 114 241 101 Q297 78 341 101 L400 99 V160 H0Z",f(95,52,i,l,c,r),c,2),p(190,0,20,23,r),h("M168 20 Q200 16 232 20 L227 32 H173Z",r,l),p(0,0,400,160,f(0,162,"rgba(20,23,29,.72)","rgba(26,31,46,.20)","rgba(20,23,29,.32)"));for(const d of[15,191])e.save(),e.translate(d,0),h("M20 156 L122 141 M59 146 L176 139",null,r,5),h("M61 144 L176 137",null,i,1),e.restore()}if(h("M0 0 H400 V160 H0Z",null,r,10),o&&(t==="stariaUS4"||t==="soulSK3"))for(const d of[0,1]){if(e.save(),d&&(e.translate(400,0),e.scale(-1,1)),p(0,0,31,160,r),t==="stariaUS4")for(let g=46;g<160;g+=10)p(8,g,17,7,"#d64541"),p(12,g+1,9,3,"#ef6b67");else h("M9 4L12 116Q14 144 75 159",null,"#d64541",11);e.restore()}e.restore()}function gh(e,t,o){e.save(),e.beginPath(),e.rect(0,0,1e3,400),e.clip(),e.lineJoin="round";const n=(d,g,...b)=>{const x=e.createLinearGradient(0,d,0,g);return b.forEach((y,M)=>x.addColorStop(M/(b.length-1),y)),x},a="#14171d",s="#ffffff",r="#4a5162",c=n(20,181,"#7b8290","#1a1f2e","#14171d","#4a5162","#14171d"),l=n(305,390,"#2c313c","#c3c8d2","#7a8090","#2c313c"),i=(d,g,b,x,y)=>{e.fillStyle=y,e.fillRect(d,g,b,x)};function u(d,g,b=0){const x=new Path2D(d);return b?(e.lineWidth=b,e.strokeStyle=g,e.stroke(x)):(e.fillStyle=g,e.fill(x)),x}function f(d){e.save(),d(),e.translate(1e3,0),e.scale(-1,1),d(),e.restore()}function h(d){i(360,d-6,280,65,a),i(368,d,264,53,n(d,d+53,"#c3c8d2","#e4e6ea","#c3c8d2")),i(368,d,10,53,"#4a5162")}function p(d,g,b,x){for(let y=0;y<x;y++)i(d,g+y*16,b,4,"#2c313c")}function m(d,g,b){for(let x=0;x<3;x++){const y=g+x*(b+5);i(d,y,b+11,b,a),i(d+3,y+2,b+5,b-4,n(y,y+b,"#2c313c","#c3c8d2","#4a5162","#14171d")),i(d+7,y+b*.4,b-3,b*.25,s)}}function v(d,g){e.save(),e.clip(u(d,a));for(let b=0;b<6;b++){const x=29+b*29;for(let y=80+b%2*g/2;y<940;y+=g){const M=y+g*.5;u("M"+y+" "+x+"l7 9h"+(g-17)+"l7 -9",r,4),i(M-6,x+8,12,2,"#8f96a3")}}e.restore(),u(d,"#1a1f2e",6)}if(i(0,0,1e3,400,n(0,400,"#ffffff24","#ffffff00","#202c3a19","#ffffff12","#00000055")),i(0,361,1e3,39,a),t==="santafeMX5")u("M0 17H1000L923 143H77Z",c),i(196,27,608,103,a),p(199,34,602,6),i(213,70,574,17,"#9aa0ab"),i(213,73,574,8,s),i(464,51,72,55,a),i(115,205,770,62,a),i(206,316,588,73,a),p(215,323,570,4),f(()=>{i(87,30,170,97,c);for(const d of[94,218])i(d,35,32,86,"#c3c8d2"),i(d+4,38,24,80,s);i(119,68,107,21,s),i(78,202,92,159,a),i(83,211,4,144,r),i(170,265,61,94,o),i(0,344,76,18,a),i(0,366,206,17,l)}),h(247);else if(t==="sportageNQ5"){u("M0 4L190 40L500 58L810 40L1000 4L945 204L888 204L832 159L605 165L550 155H450L395 165L168 159L112 204H55Z",a);for(let d=160;d<846;d+=30)i(d,65,20,89,c),i(d,68,4,80,"#7b8290"),i(d,101,24,7,a);u("M0 331H104L164 223H246V266H754V223H836L896 331H1000V400H0Z",a),p(248,282,504,5),f(()=>{u("M15 20L201 59L148 73L125 188H65L55 83Z",c),m(81,76,29),u("M193 61L23 23L63 84L71 189",s,12),u("M105 341L167 231L238 233V345Z",r),u("M128 332L176 252H213V332Z",a),i(164,306,39,13,s),i(0,355,240,19,"#2c313c")}),h(181)}else t==="carnivalKA4"?(v("M159 29H841V115Q841 163 777 166H639L606 151H394L361 166H223Q159 163 159 115Z",52),u("M0 340Q97 260 198 254H802Q903 260 1000 340V400H0Z",a),i(0,353,1e3,31,l),p(161,268,678,5),f(()=>{u("M0 10L186 27L148 56V171L72 185L60 75Z",c),u("M5 16L270 33L86 39L78 172",s,10),m(95,54,31),u("M32 345L137 295L143 346Z",o),i(168,301,72,20,r),i(174,305,60,9,s)}),h(189)):(v("M123 33H877L824 149Q815 165 788 165H629L597 151H403L371 165H212Q185 165 176 149Z",37),u("M0 345H148L171 249Q176 232 212 232H788Q824 232 829 249L852 345H1000V400H0Z",a),p(189,245,622,7),f(()=>{u("M0 9L287 29L126 51L119 170L57 190L38 67Z",c),m(66,58,30),u("M277 35L19 20L50 59L57 180",s,11),u("M38 241L78 258L96 351H37Z",a),u("M50 260L57 338",r,5)}),u("M155 341H252L280 362H720L748 341H845V384H155Z",l),h(230));e.restore()}function vh(e,t,o){const n=e;n.save(),n.lineJoin="round";function a(m,v,...d){const g=n.createLinearGradient(0,m,0,m+v);return d.forEach((b,x)=>g.addColorStop(x/(d.length-1),b)),g}function s(m,v,d,g=2){const b=new Path2D(m);v&&(n.fillStyle=v,n.fill(b)),d&&(n.strokeStyle=d,n.lineWidth=g,n.stroke(b))}function r(m,v,d,g,b){n.fillStyle=b,n.fillRect(m,v,d,g)}function c(m){n.save(),m(),n.translate(1e3,0),n.scale(-1,1),m(),n.restore()}const l="#14171d",i="#c3c8d2",u="#f6f5f2",f=(m,v)=>a(m,v,"#7a8090",u,"#9aa0ab","#2c313c","#e4e6ea");function h(m){n.save(),n.translate(500,m),n.scale(.83,.83),s("M-49 0C-49 -28 49 -28 49 0C49 28 -49 28 -49 0Z",f(-22,44),"#4a5162",3),s("M-42 0C-42 -23 42 -23 42 0C42 23 -42 23 -42 0Z","#2c313c"),s("M-30 14L-12 -15L-4 -15L-9 -6Q2 0 18 -14L27 -14L11 14L2 15L7 4Q-5 -2 -23 14Z",f(-15,30)),n.restore()}function p(m,v,d){r(491-v/2,m-8,v+18,d+16,l),r(500-v/2,m,v,d,a(m,d,"#c3c8d2","#eef0f4","#c3c8d2")),r(500-v/2,m,11,d,"#4a5162")}if(r(0,0,1e3,400,a(0,400,"#29334633","#ffffff30","#8998a117","#ffffff28","#0c101744")),t==="stariaUS4"){s("M15 5Q500 30 985 5L976 22Q500 50 24 22Z",l),s("M23 9Q500 34 977 9L970 17Q500 44 30 17Z",u),h(65),s("M46 121Q51 95 98 96Q500 88 902 96Q949 95 954 121Q970 210 954 301Q950 338 906 340Q500 355 94 340Q50 338 46 301Q30 210 46 121Z",a(95,250,"#2c313c","#14171d","#14171d"),l,6),n.beginPath();for(let m=0;m<7;m++)for(let v=0;v<17-m%2;v++){const d=197+36*v+18*(m%2),g=110+21*m;n.moveTo(d,g),n.lineTo(d+29,g+7),n.lineTo(d+22,g+14),n.lineTo(d+4,g+6),n.closePath()}n.fillStyle=a(110,140,"#7a8090","#2c313c","#1c2028"),n.fill(),c(()=>{s("M67 127Q71 109 94 109H163Q179 109 179 126V307Q179 323 163 323H99Q66 323 64 289Z",a(110,213,"#4a5162","#14171d","#1c2028"),"#14171d",5);for(let m=0;m<2;m++)for(let v=0;v<3;v++){const d=78+m*45,g=122+v*40;r(d,g,40,36,l),r(d+5,g+3,30,27,f(g,33)),r(d+10,g+8,20,15,"#2c313c")}r(77,253,88,6,"#4a5162"),r(82,269,76,23,"#14171d")}),s("M40 400L65 375Q79 363 120 364Q500 379 880 364Q921 363 935 375L960 400Z",l),s("M88 370Q500 387 912 370L940 388Q500 405 60 388Z",f(370,29)),p(247,258,61)}else{s("M0 35Q500 56 1000 35",null,"#3c465269",4),s("M170 112Q500 130 830 112L806 159Q500 167 194 159Z",a(110,50,"#2c394750","#fff0")),s("M170 111Q500 129 830 111",null,"#4a5162",4),s("M186 242Q500 253 814 242",null,"#1a1f2e",8),s("M0 225L188 238M812 238L1000 225",null,"#4a5162",4),s("M0 236Q500 264 1000 236V400H0Z",o),r(0,253,1e3,147,a(253,147,"#ffffff44","#56637a12","#20263260")),s("M63 272L180 280Q212 281 235 317H765Q788 281 820 280L937 272Q954 278 943 333Q934 362 855 364L790 367L760 381Q500 394 240 381L210 367L145 364Q66 362 57 333Q46 278 63 272Z",l);for(let m=330;m<380;m+=14)r(224,m,552,4,"#4a5162");c(()=>{s("M40 226Q25 137 56 65Q65 50 92 55Q166 65 183 111Q202 155 197 233Z",f(55,178),"#2c313c",6),s("M56 105Q61 48 98 65Q152 74 171 111Z",a(65,46,u,i,u),l,3),s("M56 122L176 127L185 169L51 164Z",a(123,43,"#2c313c","#c3c8d2","#f6f5f2","#4a5162")),s("M52 174L186 179L187 222L52 217Z",f(174,50),"#4a5162");for(let m=0;m<8;m++)r(59+m*16,181,4,32,"#ffffff83");r(57,180,29,31,"#f59a48"),s("M75 289L166 295Q195 298 202 347L98 340Q74 339 75 289Z",f(291,55),"#4a5162",4);for(let m=90;m<180;m+=20)r(m,303,6,27,"#fff9")}),h(163),p(268,290,58)}n.restore()}function xh(e,t,o){const n="#14171d",a="#4a5162",s="#eef0f4";e.save(),e.lineJoin="round";function r(d,g,...b){const x=e.createLinearGradient(0,d,0,d+g);return b.forEach((y,M)=>x.addColorStop(M/(b.length-1),y)),x}const c=(d,g)=>r(d,g,"#8f96a3","#2c313c","#14171d","#4a5162","#1c2028"),l=(d,g)=>r(d,g,"#7a8090","#f6f5f2","#7b8290","#2c313c","#c3c8d2");function i(d,g,b,x=3){const y=new Path2D(d);return g&&(e.fillStyle=g,e.fill(y)),b&&(e.strokeStyle=b,e.lineWidth=x,e.stroke(y)),y}const u=(d,g,b)=>i(d,null,g,b);function f(d,g,b,x,y){e.fillStyle=y,e.fillRect(d,g,b,x)}function h(d){d(),e.save(),e.translate(1e3,0),e.scale(-1,1),d(),e.restore()}function p(d,g=280){const b=g*.207;f(495-g/2,d-5,g+10,b+11,n),f(500-g/2,d,g,b,r(d,b,"#c3c8d2","#f6f5f2","#c3c8d2")),f(501-g/2,d+1,g*.043,b-2,"#4a5162")}function m(d,g,b,x,y){e.save(),e.clip(i(d,n,a,4)),e.beginPath();for(let M=0;g<b;g+=x*.55,M++)for(let L=M%2?x*.5:0;L<1e3;L+=x)e.moveTo(L-x*.43,g),e.lineTo(L,g+x*.35),e.lineTo(L+x*.43,g),e.lineTo(L,g+x*.15),e.closePath();e.fillStyle=y,e.fill(),e.restore()}function v(d,g,b){for(e.save(),e.clip(i(d,n,a,5));g<b;g+=22)f(0,g,1e3,8,r(g,8,"#4a5162","#14171d"));e.restore()}if(f(0,0,1e3,400,r(0,400,"#ffffff22","#2331461a","#ffffff1f","#11172244")),t==="rayTAM"){i("M85 42 H915 L932 151 Q926 190 824 199 Q500 211 176 199 Q74 190 68 151 Z",n),i("M158 50 H362 L382 59 H618 L638 50 H842 L840 141 Q835 178 803 180 H647 L628 169 H372 L353 180 H197 Q165 178 160 141 Z",o);for(let d=76;d<164;d+=19)f(184,d,632,4,"#35435822"),f(184,d+4,632,2,"#ffffff60");h(()=>{i("M41 11 L163 33 L190 55 L158 81 L160 145 L182 188 L60 165 Q40 157 41 141 Z",c(12,168),n,6),u("M46 23 L166 47 L144 66 L148 151 L59 134",s,8);for(let d=0;d<3;d++)f(60+d*29,62+d*4,22,47,l(61,56));f(66,115,70,10,"#7b8290")}),v("M93 400 V352 Q93 297 150 297 H850 Q907 297 907 352 V400 Z",310,398),h(()=>f(110,318,35,82,c(319,80))),f(165,374,670,26,l(374,26)),p(249,323)}else t==="morningJA"?(i("M38 21 L238 56 H762 L962 21 L881 97 L757 103 H243 L119 97 Z",c(28,80)),u("M244 65 H342 L359 72 H641 L658 65 H756",l(60,15),8),v("M133 351 V267 L231 183 Q244 167 295 167 H705 Q756 167 769 183 L867 267 V351 L799 366 H201 Z",179,362),i("M160 246 L201 208 H799 L840 246 L794 276 H206 Z",c(206,72)),h(()=>{i("M39 15 L243 57 L240 95 H164 L130 149 L55 170 L39 151 Z",n),u("M225 61 L56 26 V152 L92 144",s,9);for(let d=0;d<3;d++)f(74,47+32*d,45,27,l(47+32*d,27)),f(82,54+32*d,22,10,s);i("M18 205 L50 239 L52 332 L140 345 L168 364 L26 344 Z",n),i("M136 269 L191 283 V351 H136 Z",c(271,80),a),u("M165 288 V339",l(290,49),10)}),p(220,317)):t==="soulSK3"?(u("M155 50 H845",a,8),m("M111 330 L219 204 H781 L889 330 L820 379 H180 Z",198,382,35,"#4a5162"),u("M210 382 H790","#b45309",8),h(()=>{i("M20 9 Q66 23 280 36 L368 51 L241 74 L100 69 Q34 67 20 9 Z",c(13,62),n),u("M41 28 Q142 45 273 46 L333 52",s,8);for(let d=0;d<5;d++)f(72+26*d,47,15,13,l(45,15));i("M48 139 Q49 115 87 115 H274 L253 150 H207 L130 244 H47 Z",n),i("M56 128 H166 L139 208 H57 Z",c(130,79)),f(65,139,75,16,l(137,22)),f(68,191,52,10,"#9aa0ab"),i("M285 115 H488 V151 H270 Z",n)}),p(225)):t==="avanteCN7"?(u("M25 0 Q94 52 206 62 Q500 74 794 62 Q906 52 975 0","#1a1f2e",7),m("M94 128 Q500 174 906 128 L812 253 Q500 271 188 253 Z",132,270,68,"#2c313c"),v("M123 303 L203 277 H797 L877 303 L776 359 H224 Z",284,357),h(()=>{i("M8 33 L196 107 L500 119 V156 L188 153 L109 182 L22 117 Z",c(45,124)),u("M16 52 L174 114 L500 122",s,9),u("M36 89 L158 134",l(85,50),10),i("M4 149 L183 264 L72 231 L14 204 Z",n),i("M39 222 L130 259 L65 321 Z",a),u("M82 340 L140 298 L246 350","#18263770",8)}),p(207)):t==="grandeurGN7"&&(u("M5 17 Q500 44 995 17",n,24),u("M8 22 Q500 49 992 22",s,10),m("M44 93 Q42 77 79 78 Q500 126 921 78 Q958 77 956 93 V231 Q956 271 921 271 Q500 292 79 271 Q44 271 44 231 Z",72,285,44,"#7a8090"),m("M35 282 Q500 317 965 282 L996 337 L895 348 L828 377 H172 L105 348 L4 337 Z",280,375,44,"#7a8090"),h(()=>{i("M47 110 Q49 89 79 89 L177 100 Q203 104 203 132 V234 Q203 265 180 267 L85 260 Q47 259 47 225 Z",c(90,170),l(90,170),6);for(let d=0;d<2;d++)f(67,113+d*46,112,36,l(113+d*46,36)),f(75,118+d*46,95,18,s)}),p(212));e.restore()}const Eo={sorentoMQ4:[.62,.034,.146,.598,.774,.545,.085,.15,.593,.745,.688,.604,.254,.455],sportageNQ5:[.61,.047,.198,.576,.765,.506,.081,.205,.568,.735,.681,.602,.254,.432],santafeMX5:[.66,.018,.064,.633,.765,.576,.038,.075,.618,.744,.64,.607,.218,.466],carnivalKA4:[.62,.027,.097,.607,.815,.505,.038,.104,.598,.79,.621,.57,.275,.49],grandeurGN7:[.57,.12,.35,.56,.773,.473,.194,.344,.546,.74,.68,.64,.298,.457],avanteCN7:[.59,.102,.39,.562,.785,.439,.197,.354,.557,.755,.707,.643,.304,.466],rayTAM:[.6,.022,.083,.687,.877,.505,.05,.088,.675,.843,.574,.548,.234,.48],morningJA:[.62,.05,.183,.597,.823,.515,.094,.195,.586,.795,.67,.607,.237,.458],soulSK3:[.625,.028,.098,.601,.791,.524,.058,.12,.59,.769,.674,.616,.22,.451],stariaUS4:[.497,.006,.042,.568,.872,.475,.051,.079,.558,.847,.569,.559,.312,.537],porter2:[.62,.618,.652,.87,.975,.559,.647,.664,.855,.946,.66,.611,0,.705]};Eo.porter2Box=Eo.porter2;for(const[e,t]of Al)Eo[e]=t.profiles[e];function bh(e){return Eo[e]}function yh(){const e=new Map,t=4,o=512;function n(s,r){const c=s+":"+r;return e.has(c)||e.set(c,{id:s,paint:r,n:e.size}),e.get(c).n}function a(s){const r=o*Math.min(t,e.size),c=340*Math.ceil(e.size/t);for(let h=0;h<s.length;h+=2)s[h]/=r,s[h+1]=1-s[h+1]/c;if(typeof document>"u"||typeof Path2D>"u")return null;const l=document.createElement("canvas"),i=e.size<=2?1.5:1;l.width=r*i,l.height=c*i;const u=l.getContext("2d");if(!u?.fillRect)return null;u.scale(i,i),u.fillStyle="#fff",u.fillRect(0,0,r,c);for(const{id:h,paint:p,n:m}of e.values()){const v="#"+p.toString(16).padStart(6,"0"),d=(b,x,y,M,L,w,S)=>{u.save(),u.translate(m%t*o+b,Math.floor(m/t)*340+x),u.scale(y/L,M/w),u.beginPath(),u.rect(0,0,L,w),u.clip(),u.fillStyle=v,u.fillRect(0,0,L,w),S(u,h,v),u.restore()},g=Al.get(h);d(6,4,312,110,1e3,400,g?g.front:/porter|staria/.test(h)?vh:/sorento|sportage|santafe|carnival/.test(h)?gh:xh),d(6,120,500,126,1e3,400,(b,x,y)=>{Mh(b,x,y),g?.side?.(b,x,y)}),h.startsWith("porter")||d(326,4,180,110,1e3,400,g?g.rear:wh);for(const b of[!1,!0])d(b?214:6,252,200,84,400,160,()=>mh(u,h,b));d(422,252,84,84,160,160,ph)}const f=new ia(l);return f.colorSpace=Tn,f.anisotropy=2,f}return{slot:n,texture:a}}function Mh(e,t,o){const[,,,,,,n,a,s,r,c,l,i,u]=Eo[t].map((H,B)=>B===10||B===11?400*(1-H):1e3*H),f=t.startsWith("porter"),h=zl.has(t),p=/santafe|ray|staria|porter|palisade|casper|seltos/.test(t),m="#14171d",v="#c3c8d2",d=/staria|carnival/.test(t),g=(H,B,U,N=2)=>{const F=new Path2D(H);return B&&(e.fillStyle=B,e.fill(F)),U&&(e.strokeStyle=U,e.lineWidth=N,e.stroke(F)),F};function b(H,B,...U){const N=e.createLinearGradient(0,H,0,B);return U.forEach((F,E)=>N.addColorStop(E/(U.length-1),F)),N}const x=t==="stariaUS4",y=t==="carnivalKA4",M=t==="rayTAM",L=b(310,348,"#4a5162","#eef0f4","#7a8090","#2c313c");e.lineJoin="round",e.fillStyle=b(l-22,365,"#fff0","#fff3","#0001","#0000","#1a1f2e19","#0002","#fff2","#0004"),e.fillRect(0,l-22,1e3,400-l);const w=f?624:12;g("M"+w+" "+(c+17)+" Q454 "+(l+8)+" 982 "+(l+12)+" L789 "+(l+19)+"Z","#fff6"),g("M"+w+" "+(c+18)+" Q500 "+(l+18)+" 952 "+(l+12),null,"#0002",2),f||(g("M206 305 Q500 299 815 272 L751 313 L266 324Z",b(270,325,"#0000","#0001","#fff3")),g("M17 323L312 321 Q549 322 931 308 L980 365H0Z",x||h||M?"#0001":m),g("M258 325 Q490 324 757 312 L727 322 L278 334Z",L),g("M288 341L727 332",null,"#0006",4)),t==="avanteCN7"&&g("M195 135L500 307L811 163L445 258Z","#24354626"),t==="sportageNQ5"&&g("M150 291L610 287L816 227L668 297Z","#0002");const S=h?24:p?22:25,k=h?"M"+n+" "+c+" Q"+(a-35)+" 34 "+(a+28)+" 28":"M"+n+" "+c+" L"+a+" "+(S+9)+" Q"+(a+4)+" "+S+" "+(a+21)+" "+S,C=t==="stariaUS4"?"M62 172 Q51 168 55 135 L71 55 Q74 38 98 38 L504 38 C610 36 690 93 822 149 Q850 167 822 176 L62 172Z":k+" Q"+(a+s)/2+" "+(h?5:S-6)+" "+(s-17)+" "+(S+4)+" Q"+s+" "+(S+6)+" "+(s+18)+" "+(S+16)+" L"+r+" "+l+" Q"+u+" "+(l+5)+" "+n+" "+c+"Z",A=g(C,b(22,l,"#14171d","#2c313c","#4a5162","#2c313c","#14171d"),h||d?v:m,5);e.save(),e.clip(A);const z=f?[747]:d?[164,369,u+72]:[i+46,u+65];for(const H of z){const B=x?72:f?56:h?48:58;e.save(),e.translate(H,B),g("M-33 150L-26 49Q-25 35 -11 35H18Q39 35 46 66L78 139Z","#14171d80"),g("M-15 37L-17 9Q-17 1 -8 1H13Q22 2 23 10L25 28Q24 34 18 34Z","#14171d88"),g("M-14 5Q0 -1 16 4L22 23",null,"#fff1",3),e.restore()}g("M"+(r-54)+" "+(l-1)+" l-22 -31 m-4 11l23 -20",null,"#14171d90",6),g("M0 27Q422 -4 861 11L819 84Q547 68 247 106L0 98Z","#ffffff10"),g("M0 80L245 25H378L70 121H0Z","#ffffff09"),g("M0 20L911 15L750 24H112Z","#fff2");for(const H of[u,i]){if(!H)continue;const B=x?5:H===i?d?16:10:11,U=x?0:H===u?-12:h?38:t==="carnivalKA4"?20:-18;g("M"+(H-B)+" 200 l"+U+" -195 h"+B*2+" l"+-U+" 195Z",H===i&&t==="carnivalKA4"?v:m)}e.restore(),t==="grandeurGN7"&&g("M196 123L280 44L264 126Z",m,v,4),t==="avanteCN7"&&g("M192 118L342 38L262 123Z",m,"#4a5162",3),(t==="sorentoMQ4"||t==="sportageNQ5")&&g("M"+n+" "+c+"l24 -26 1 23L"+r+" "+l,null,v,4),t==="carnivalKA4"&&g("M38 149L99 28L299 32L264 143L214 102L257 128L266 42L107 37Z",v),t==="carnivalKA4"&&g("M30 "+(c+29)+"L"+(u-49)+" "+(l+28),null,m,4),x&&(g("M69 28L493 26 Q613 21 798 130 Q622 34 492 36L69 35Z","#0003"),g("M72 177Q633 183 823 179L745 187L600 185Z","#fff6"),g("M54 195H306Q335 196 362 204L84 205Z","#0002"),g("M45 174L805 179",null,m,4),g("M45 194H419L463 188H498",null,"#0004",4),g("M0 26 L26 24 L22 231 H0Z",m),g("M0 100L14 97 L12 213H0Z","#d64541"),g("M316 55L316 156H459V55Z",null,"#fff2",3)),M&&g("M49 111L85 149L218 168L299 167L160 192L72 181Z","#0002"),t==="soulSK3"&&g("M0 21L180 39L128 60L18 58Z",m),t==="morningJA"&&g("M211 293L487 283L732 209L543 286Z","#fff4"),f&&(g("M612 27L641 66L639 178L614 198Z","#0004"),g("M924 168h44v8h-44Z","#e67e22"),g("M644 211Q766 236 943 214L906 241L705 258Z","#0001"),g("M641 318H739L725 343H629Z",m));const P=f?[n-5,r]:[i||225,u,r];for(const H of P){const B=f?H:x?H===r?744:H===i?313:H:H===r?H-33:H===u?H:H+67,U=x?174:c+(l-c)*(H-n)/(r-n),N="M"+H+" "+U+" Q"+(H-3)+" 232 "+B+" 317";if(e.save(),e.translate(2,0),g(N,null,"#fff4",2),e.restore(),g(N,null,"#14171d99",2),H===r)continue;const F=d&&H===i?u-56:H+14;e.save(),e.translate(F,x?203:y?l+21:U+20),e.lineCap="round",f?(g("M4 0V25",null,m,11),g("M6 1V20",null,"#7a8090",3)):(g("M-4 2Q2 -12 20 -9Q36 -9 40 2Q35 12 17 12Q1 12 -4 2",b(-10,12,"#0001","#0006","#0002","#fff6")),g("M1 2H34",null,"#14171d99",8),g("M0 0H34",null,h||d?v:o,6),g("M2 -2H31",null,"#fffb",2),g("M27 -2V3",null,"#0006",2)),e.restore()}if(!f){if(t==="santafeMX5"||t==="sportageNQ5"||t==="sorentoMQ4")for(const H of t==="sportageNQ5"?[219,807]:[220,810])g("M"+(H-100)+" 337 l15 -81 38 -46 97 0 40 46 12 81",null,m,18);M||t==="soulSK3"||t==="morningJA"?(g("M0 114Q63 134 52 175L0 222Z","#d64541"),g("M0 149L49 157L39 169L0 166Z",v)):x||g("M0 "+c+"l"+(h?92:52)+" -3 -17 14 -35 7H0Z","#d64541"),t==="stariaUS4"&&g("M885 194L996 204L998 216L911 209Z","#4a5162"),g("M1000 "+(400-Eo[t][5]*400)+"l-71 -9 18 15 53 7Z","#7a8090")}}function wh(e,t){const o="#14171d",n="#d64541",a="#ef6b67",s=(h,p,m,v,d)=>{e.fillStyle=d,e.fillRect(h,p,m,v)},r=/grandeur|avante|sportage|carnival|morning|santafe/.test(t),c=t==="santafeMX5",l=c?212:t==="grandeurGN7"?23:42;if(t==="stariaUS4"){s(0,0,1e3,19,o);for(const h of[0,930]){s(h,0,70,187,o);for(let p=4;p<182;p+=16)s(h+7,p,55,10,n);s(h+7,96,55,37,"#c3c8d2")}s(327,27,346,84,"#2c313c"),s(359,36,282,61,"#eef0f4"),s(0,293,1e3,7,"#0003"),s(0,365,1e3,35,o);return}const i=/sorento|ray|soul|staria/.test(t),u=e.createLinearGradient(0,0,0,400);if(u.addColorStop(0,"#0003"),u.addColorStop(.2,"#fff1"),u.addColorStop(.69,"#0002"),u.addColorStop(.75,"#fff2"),u.addColorStop(1,"#0005"),s(0,0,1e3,400,u),s(0,340,1e3,58,o),s(123,355,754,16,"#7a8090"),r){const h=t==="grandeurGN7"?12:26;s(0,l,1e3,h,o),s(15,l+3,970,h*.45,n)}t==="rayTAM"&&s(0,24,1e3,29,o),t==="soulSK3"&&s(0,0,1e3,53,o);for(const h of[0,1]){if(e.save(),h&&(e.translate(1e3,0),e.scale(-1,1)),t==="grandeurGN7")s(0,326,156,12,n);else if(t==="sportageNQ5"||t==="avanteCN7"){const p=new Path2D("M0 12L262 44L155 89L28 141Z");e.fillStyle=o,e.fill(p),e.fillStyle=n,e.fill(new Path2D("M0 19L260 48L70 59L20 109Z"))}else t==="soulSK3"?(e.fillStyle=o,e.fill(new Path2D("M0 0L80 0L236 63L500 78V105L169 89L0 27Z")),e.strokeStyle=n,e.lineWidth=17,e.stroke(new Path2D("M10 4Q60 61 186 75"))):i?(s(12,0,87,207,o),s(24,5,24,183,n),s(31,8,7,170,a),t==="sorentoMQ4"&&s(63,10,20,162,n),s(23,148,66,10,"#e4e6ea")):(s(0,l,190,57,o),s(12,l+9,165,29,n),s(18,l+11,153,6,a),c&&(s(26,l+3,16,45,a),s(136,l+3,16,45,a)),/carnival|morning/.test(t)&&s(20,l,18,106,n));s(42,310,96,14,n),s(123,96,3,188,"#24263190"),e.restore()}s(448,96,104,9,"#7b8290");const f=c||t==="carnivalKA4"||t==="rayTAM"?119:t==="grandeurGN7"?245:169;s(341,f-9,318,78,"#12182180"),s(367,f,266,57,"#eef0f4")}const Pl=[["sorentoMQ4","suv",9250,4815,1900,1695,2815,377,930,[.041,.121,.601,.755,1010,126,48,.441,.253]],["sportageNQ5","suv",8050,4685,1865,1660,2755,363,905,[.066,.166,.582,.749,1020,149,75,.429,.244]],["santafeMX5","suv",9735,4830,1900,1720,2815,382,910,[.021,.056,.615,.757,1015,98,32,.454,.222]],["grandeurGN7","sedan",15734,5035,1880,1460,2895,352,950,[.126,.339,.554,.752,955,164,91,.464,.268]],["avanteCN7","sedan",13191,4710,1825,1420,2720,321,910,[.144,.356,.553,.775,938,167,100,.456,0]],["carnivalKA4","mpv",8650,5155,1995,1775,3090,373,935,[.025,.082,.635,.795,1030,105,46,.487,.276]],["rayTAM","hatch",4250,3595,1595,1700,2520,291,675,[.024,.061,.648,.837,931,75,43,.473,.225]],["morningJA","hatch",9465,3595,1595,1485,2400,285,695,[.048,.143,.575,.789,912,137,70,.456,0]],["soulSK3","hatch",750,4195,1800,1600,2600,327,865,[.032,.083,.584,.762,1006,120,47,.443,.248]],["stariaUS4","van",1,5255,1995,1990,3275,352,945,[.017,.057,.69,.924,871,124,87,.514,.295]],["porter2","truck",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],["porter2Box","box",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],...dh].map(([e,t,o,n,a,s,r,c,l,i])=>({id:e,kind:t,weight:o,dimensions:[n,a,s,c].map(u=>u/1e3),wheelbase:r/1e3,over:l/1e3,roof:i})),li=new Map(Pl.map(e=>[e.id,e])),Sh=Pl.filter(e=>!["truck","box","van"].includes(e.kind));function Lh({model:e,length:t,width:o},n,a){const s=li.get(e);if(s)return s;if(n>=22216&&!(t<4.4||o<1.55))return li.get(n<25909?"porter2":n<26528?"stariaUS4":"porter2Box");const r=Sh.filter(l=>{const i=l.dimensions[0];return t<3.8&&o<1.9?i<3.8&&l.dimensions[1]<=1.6:!(t<4.4&&i>5||t>4.7&&i<4.3)});let c=a*r.reduce((l,i)=>l+i.weight,0);for(const l of r)if((c-=l.weight)<0)return l;return r[0]}function wa(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),((e^e>>>16)>>>0)/4294967296}function dr(e){const{x:t,z:o,roof:n}=e,a=e.seed??Math.imul(Math.round(t*2),73856093)^Math.imul(Math.round(o*2),19349663),s=Lh(e,wa(a)*26677,wa(a^233980)),r=wa(a^379189);let c=r<.35?16053488:r<.61?2238255:r<.82?5264732:11843770;if(n?.length===3&&n.every(l=>Number.isFinite(l)&&l>=0&&l<=255)){const[l,i,u]=n,f=(l+2*i+u)/4,h=Math.max(l,i,u),p=Math.min(l,i,u),m=h-p,v=l+i+u-h-2*p,d=u-l>35&&u-i>16,g=l-i>47&&l-u>36;m>=60&&m>=h*.35&&(!d&&!g||v>=m*.35||h<100)?c=Math.round(l)<<16|Math.round(i)<<8|Math.round(u):d?c=2641527:g?c=10366518:c=f<66?2238255:f<116?5264732:f<145?7502208:f<207?11843770:f<218?14869732:16053488}return{...s,paint:c,variant:wa(a^35420)>.5}}function ci(e,t){if(!e.length)return null;const o=yh(),n=[],a=[],s=[],r=[],c=[],l=[],i=new Map,u=1514272,f=4738645,h=11647685,p=10554649;for(const g of e){let $=function([se,Ae,Re],te,ze=0,Oe=0,Je=0){n.push(Oe,Je),r.push(ze),i.has(te)||i.set(te,new mt(te));const ot=i.get(te);return s.push(ot.r,ot.g,ot.b),a.push(b+y*se-M*Re,xe+Ae+ue*se+Me*Re,x+M*se+y*Re),a.length/3-1},de=function(se,Ae,Re,te,ze){const Oe=$(se,ze);$(Ae,ze),$(Re,ze),$(te,ze),c.push(Oe,Oe+1,Oe+2,Oe,Oe+2,Oe+3)},Se=function(se,Ae,Re,te,ze){return[[Ae,se,-te+ze],[Ae+ze,se,-te],[Re-ze,se,-te],[Re,se,-te+ze],[Re,se,te-ze],[Re-ze,se,te],[Ae+ze,se,te],[Ae,se,te-ze]]},O=function(se,Ae,Re=A){re.push([se,Ae,Re])},pt=function(se,Ae,Re){return Ye.map(te=>{const ze=se>=Te&&se<=Ke,Oe=ze?(se-Te)/(Ke-Te):(Xe-se)/(Xe-qe),Je=ze?.092*(1-te*te)*Math.sin(Math.PI*Oe):0,ot=se===Pe?(1-Pe)*z*.79*(1-te**4):0,W=[he(se)+ot+Je+J(se,Ae,te),Ae+Ge(te),We(se,Ae)*te];return Re===je?$(W,_e,2,He+(ze?100:308)+(ze?-te:te)*100,Ee+252+Oe*84):ce&&se>=Xe&&se<=Te&&Math.abs(te)<.9?$(W,je,2):$(W,A,1)})},De=function(se,Ae,Re,te,ze,Oe){de([se,Ae,Re-ze],[se,Ae+te,Re-ze],[se,Ae+te,Re+ze],[se,Ae,Re+ze],Oe)},$e=function(se,Ae,Re,te,ze,Oe){de([Ae,te,se],[Re,te,se],[Re,ze,se],[Ae,ze,se],Oe)},ft=function(se,Ae,Re,te,ze,Oe){for(const Je of[-1,1])$e(Je*ze,se,Ae,Re,te,Oe);for(const Je of[se,Ae])De(Je,Re,0,te-Re,ze,Oe);de([se,te,-ze],[Ae,te,-ze],[Ae,te,ze],[se,te,ze],Oe)};if(l.length>=384)break;const{x:b,z:x,c:y,s:M,mapped:L}=g,{id:w,wheelbase:S,over:k,kind:C,paint:A,dimensions:[z,P,H,B],variant:U}=dr(g),N=H,F=C==="truck"||C==="box",E=C==="van",j=C==="sedan",D=z/2,I=P/2,ne=S/2,Le=I-.095,Ce=D-k,T=Ce-S,_=(se,Ae)=>t?.(b+y*se-M*Ae,x+M*se+y*Ae)??0,q=_(Ce,Le),V=_(Ce,-Le),K=_(T,Le),Q=_(T,-Le),ee=(q+V+K+Q)/4,ue=(q+V-K-Q)/(4*ne),Me=(q+K-V-Q)/(4*Le);if(Math.abs(q+Q-V-K)>.08||Math.abs(_(Ce-ne,0)-ee)>.055||!Number.isFinite(ee+ue+Me)||Math.hypot(ue,Me)>(g.nativeEvidence===!0?.2:.14))continue;const xe=ee-ue*(Ce-ne)+(L?.076:0);l.push({id:w,kind:C,paint:A,x:b,z:x,c:y,s:M,base:xe});const R=l.length<=8;if(l.length>24){const Ae=(be,ve,ke,Y,ge)=>Se(be,ve,ke,Y,.14).map(we=>$(we,ge)),Re=(be,ve)=>{for(let ke=0;ke<8;ke++){const Y=(ke+1)%8;c.push(be[ke],ve[ke],ve[Y],be[ke],ve[Y],be[Y])}},te=Ae(.12,-D,D,I,u),ze=Ae(N*.59,-D,D,I,A);Re(te,ze);const Oe=j?-D*.73:-D+.08,Je=F?D-1.76:Oe,ot=Ae(N*.6,Je,D*(E||F?.9:.62),I-.04,2701377),W=Ae(N,Je+.18,D*(E||F?.76:.29),I-.18,A);Re(ze,ot),Re(ot,W);for(let be=1;be<7;be++)c.push(W[0],W[be+1],W[be]);for(const be of[-1,1]){for(const ve of[Ce,T]){const ke=be*(I+.01);de([ve-B,.02,ke],[ve+B,.02,ke],[ve+B,B*1.75,ke],[ve-B,B*1.75,ke],u)}for(const ve of[-1,1]){const ke=ve*(D+.01),Y=be*(I-.17),ge=be*(I-.53);de([ke,.35*N,Y],[ke,.35*N,ge],[ke,.46*N,ge],[ke,.46*N,Y],ve<0?p:h)}}continue}const ye=o.slot(w,A),He=ye%4*512+6,Ee=Math.floor(ye/4)*340,[Ue,qe,Xe,Te,Ke,ht,,,,,dt,X]=bh(w),he=se=>z*se-D,ae=he(qe),ie=N*X,le=F?qe:0,Pe=1-(E?.073:F?.024:j?.061:.049),je=U?2570055:2306112,_e=16777215,Z=new mt(A).multiplyScalar(.48).getHex(),ce=w==="modelY",G=ce?.146:w==="santafeMX5"||w==="rayTAM"?.038:E?.107:j?.122:.084,J=(se,Ae,Re)=>{const te=Math.max(0,1-(se-le)*z/(E?.86:.56)),ze=Math.abs(Re);return F?0:te*te*((E?.159:G*.86)*ze**5+(E?.066:.042)*ze*ze+.078*Math.max(0,.46-Ae)**2)},fe=N-(j?.056:.043),re=[];F||(O(0,N*(Ue-.034)),R&&O(qe*.54,N*(Ue-.006))),O(qe,N*Ue);const pe=(se,Ae,Re,te)=>se+(Ae-se)*Re+te*Math.sin(Re*Math.PI);for(const se of R?[.25,.55,.84,1]:[.47,1])O(qe+(Xe-qe)*se,pe(N*Ue,fe-.043,se,j?.052:.032),F?A:je);for(const se of R?[.12,.32,.52,.71,.87,1]:[.44,1])O(Xe+(Te-Xe)*se,fe-.043+(ce?.084:.045)*Math.sin(Math.PI*se));const me=N*(ce?.554:E?.625:F?.595:j?.625:.605);for(const se of R?[.14,.42,.72,1]:[.42,1])O(Te+(Ke-Te)*se,pe(fe-.043,me,se,E?.132:j?.062:.038),je);for(const se of R?[.28,.75,1]:[1])O(Ke+(Pe-Ke)*se,pe(me,N*ht,se,j?.021:.012));const Fe=F?.26:j?.155:E?.207:.194,Ze=(se,Ae,Re=!1)=>{for(let te=1;te<se.length;te++){const ze=Re?Ae:se,Oe=Re?se:Ae;c.push(ze[te-1],Oe[te-1],Oe[te],ze[te-1],Oe[te],ze[te])}},Qe=R?[0,.09,.18,.34,.48,.59,.68,.82,.935,1]:[0,.18,.48,.68,.86,1],We=(se,Ae)=>{const Re=N*(dt+(X-dt)*se),te=ce?.225:j?.201:F?.085:E?.179:w==="santafeMX5"?.112:.157,ze=Math.max(0,(Ae-Re)/(N-Re)),Oe=Math.max(0,(Re-Ae)/(Re-Fe)),Je=te*(.32*ze+.68*ze**2)+.038*Oe**3+.018*Math.exp(-(((Oe-.48)/.22)**2)),ot=(E?.029:.023)*Math.pow(Math.abs(2*se-1),2);return I-Je-ot-G*Math.max(0,1-(se-le)*z/.47)**2};for(const se of[-1,1]){let Ae;for(const[Re,te]of re){const ze=Qe.map(Oe=>{const Je=Fe+(te-Fe)*Oe;return $([he(Re)+J(Re,Je,1),Je,se*We(Re,Je)],_e,1,He+Re*500,Ee+120+126*(1-Je/N))});Ae&&Ze(Ae,ze,se<0),Ae=ze}}const Ye=R?[-1,-.945,-.848,-.69,-.39,0,.39,.69,.848,.945,1]:[-1,-.85,-.54,0,.54,.85,1],Ge=se=>.044*(1-.38*se*se-.62*se**6);let xt;for(let se=1;se<re.length;se++){const[Ae,Re,te]=re[se];(!xt||re[se-1][2]!==te)&&(xt=pt(re[se-1][0],re[se-1][1],te));const ze=pt(Ae,Re,te);Ze(xt,ze,!0),xt=ze}for(const se of[!0,!1]){const[Ae,Re]=se?re.at(-1):re[0];let te;for(const ze of Qe){const Oe=Fe+(Re-Fe)*ze,Je=Ye.map(ot=>{const W=se?(1-Ae)*z*(1-ot**4)*(ze===1?.79:ze===0?.64:.92+.08*Math.sin(ze*Math.PI)):J(Ae,Oe,ot)+(F?0:.05*(1-ot*ot)*Math.sin(Math.PI*2*ze)**2);return $([he(Ae)+W,Oe+Ge(ot)*ze,We(Ae,Oe)*ot],!se&&F?A:_e,1,!se&&F?0:He+(se?156*(1+ot):320+90*(1+ot)),se?Ee+4+110*(1-ze):F?0:Ee+4+110*(1-ze))});te&&Ze(te,Je,!se),te=Je}}if(F){if(ft(-D+.05,ae,.26,.48,I-.12,u),ft(-D+.23,ae-.19,.44,.81,I-.26,f),C==="box")ft(-D,ae-.025,.78,2.38,I-.01,A);else{ft(-D,ae-.025,.78,.895,I-.01,A);for(const se of[-1,1])$e(se*(I-.01),-D,ae-.025,.89,1.13,A);De(-D,.88,0,.25,I-.01,A)}if(C==="box"){let se;for(const[Ae,Re,te]of[[ae,2.34,.745],[ae+.34,2.31,.725],[ae+.71,2.17,.688],[ae+1.01,1.94,.648]]){const ze=[[-te,1.912],[-te,Re-.04],[-te+.08,Re],[0,Re+.024],[te-.08,Re],[te,Re-.04],[te,1.912]].map(([Oe,Je])=>$([Ae,Je,Oe],A,1));se&&Ze(se,ze,!0),se=ze}for(const Ae of[-1,1]){const Re=Ae*I;for(const te of[.78,2.34])$e(Re,-D,ae-.025,te,te+.04,h);for(const te of[-D,-D+.74,ae-.89,ae-.08])$e(Re,te,te+.042,.78,2.38,f);for(const te of[.93,1.54,2.17])$e(Re+Ae*.005,-D+.7,-D+.82,te,te+.066,h);$e(Re,ae-.98,ae-.94,1.02,1.64,f)}for(const Ae of[-I+.07,0,I-.07])De(-D-.006,.79,Ae,1.58,.022,f)}else for(const se of[-1,1]){for(const Ae of[.815,1.035])$e(I*se,-D,ae-.02,Ae,Ae+.025,Z);for(const Ae of[-D+.04,-D+1.35,ae-.12])$e(I*se,Ae,Ae+.05,.81,1.12,h)}if(C==="truck"){const se=ae-.025;ft(-D+.018,se,.889,.905,I-.027,f);for(const Ae of[-1,1]){const Re=Ae*(I-.041);de([-D,.9,Re],[se,.9,Re],[se,1.13,Re],[-D,1.13,Re],Z),de([-D,1.13,Re],[se,1.13,Re],[se,1.13,Re+Ae*.033],[-D,1.13,Re+Ae*.033],A),$e(Re,-D+.12,se-.12,.62,.705,h)}De(-D+.025,.9,0,.23,I-.04,A)}}if(C==="truck"){const se=Ae=>{const Re=(Ae-N*Ue)/(fe-.043-N*Ue);return ae+(he(Xe)-ae)*Re-.044};de([se(1.31),1.31,-.61],[se(1.31),1.31,.61],[se(1.787),1.787,.61],[se(1.787),1.787,-.61],je);for(let Ae=-1;Ae<=1;Ae++)De(se(1.31)-.008,1.32,Ae*.28,.46,.018,A);for(let Ae=-2;Ae<=2;Ae++)De(-D-.008,.812,Ae*.347,.29,.017,h)}de([-D+.12,Fe,-I+.09],[D-.13,Fe,-I+.09],[D-.13,Fe,I-.09],[-D+.12,Fe,I-.09],u);for(const se of[-1,1]){const Ae=se*(We(Ke,me)-.12);if(de([he(Ke)+.016,me+.023,Ae],[he(Ke)-.012,me+.047,Ae],[he(Ke)-.026,me+.063,0],[he(Ke)+.006,me+.051,0],u),C==="suv"&&w!=="modelY"||C==="mpv"){const Re=se*(I-.238),te=ze=>[he(Xe+(Te-Xe)*ze),fe-.002+.046*Math.sin(Math.PI*ze),Re];for(const ze of[0,.25,.5,.75]){const Oe=te(ze),Je=te(ze+.25);de(Oe,Je,[Je[0],Je[1]-.04,Re],[Oe[0],Oe[1]-.04,Re],f),de(Oe,Je,[Je[0],Je[1],Re-se*.034],[Oe[0],Oe[1],Re-se*.034],h)}}}F&&De(-D-.009,.36,0,.108,.213,14212058);for(const se of[-1,1]){F&&(De(-D-.012,.36,se*(I-.31),.125,.161,p),De(-D-.017,.378,se*(I-.27),.085,.047,h),De(-D-.017,.373,se*(I-.19),.102,.031,16095816));const Ae=he(Ke)-(F?.14:E?.56:.24),Re=ie+.04,te=(W,be,ve)=>[Ae+W,Re+be,se*(I+ve)];de(te(-.05,0,-.1),te(.05,0,-.1),te(.04,.08,.098),te(-.04,.08,.098),u);const ze=[[-.035,0],[.122,.006],[.155,.071],[.128,.122],[.003,.134],[-.035,.095]],Oe=(W,be)=>ze.map(([ve,ke])=>$(te(W,ke*(F?1.7:1),ve),be)),Je=Oe(-.041,u),ot=Oe(.039,F||E?u:A);Ze([...Je,Je[0]],[...ot,ot[0]]);for(const[W,be]of[[Je,f],[ot,F||E?u:A]]){const ve=$(te(W===Je?-.042:.081,F?.11:.07,.06),be);for(let ke=0;ke<6;ke++)c.push(W[ke],W[(ke+1)%6],ve)}for(const W of[T,Ce]){const be=F&&W===T?.257:B,ve=R?20:12,ke=(Ie,Be,Ne,Ve,lt=ve)=>Array.from({length:lt},(ct,rt)=>{const st=rt*Math.PI*2/ve,et=Math.cos(st),it=Math.sin(st),Rt=[W+et*Ie*be,be+it*Ie*be,se*(I+Be-.016)];return Ve?$(Rt,_e,Ve,He+458+et*Ne*40,Ee+294-it*Ne*40):$(Rt,u)});let Y=ke(1,-.202,0,0);const ge=(Ie,Be,Ne,Ve)=>{const lt=ke(Ie,Be,Ne,Ve);Ze(Y.concat(Y[0]),lt.concat(lt[0]),se<0),Y=lt};ge(1,.002,0,0),Y=ke(1,.002,1,3),R&&ge(.9,.023,.9,3),ge(.69,.022,.69,3),R&&ge(.55,.008,.55,3);const we=$([W,be,se*(I+.01)],_e,3,He+458,Ee+294);for(let Ie=0;Ie<ve;Ie++)c.push(we,Y[Ie],Y[(Ie+1)%ve]);if(!F||W===Ce){const Ie=ke(1.105,.004,0,0,ve/2+1),Be=ke(1,.003,0,0,ve/2+1);Ze(Ie,Be,se<0)}}}const wt=Se(.012,-D+.154,D-.175,I-.048,.31),Pt=$([0,.012,0],1053205);for(let se=0;se<8;se++)c.push(Pt,$(wt[se],3356476),$(wt[(se+1)%8],3356476))}if(!a.length)return null;const m=new $t;m.setAttribute("position",new yt(a,3)),m.setAttribute("color",new yt(s,3)),m.setAttribute("carFinish",new yt(r,1));const v=o.texture(n);m.setAttribute("uv",new yt(n,2)),m.setIndex(c),m.computeVertexNormals();const d=new Qt(m,new bo({map:v,vertexColors:!0,roughness:.39,side:jn}));return v&&d.material.addEventListener("dispose",()=>v.dispose()),d.material.onBeforeCompile=g=>{g.vertexShader=`attribute float carFinish; varying float vCarFinish;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCarFinish=carFinish;`),g.fragmentShader=`varying float vCarFinish;
`+g.fragmentShader.replace("#include <map_fragment>",`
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
      #include <opaque_fragment>`)},d.name="항공 주차 차량 추정",d.userData.siteBackdrop=!0,d.receiveShadow=!0,d.userData.count=l.length,d.userData.vehicles=l,d}function fi(e,[t,o],n=!1){if(!e?.texture?.image||typeof document>"u")return null;const a=document.createElement("canvas"),{west:s,east:r,south:c,north:l}=e,i=Math.min(2*an,Math.max(192,Math.ceil(2*Math.max(t-s,r-t,l-o,o-c)))),u=i*2;try{a.width=a.height=u;const f=a.getContext("2d",{willReadFrequently:!0});return n&&(f.imageSmoothingEnabled=!1),f.drawImage(e.texture.image,i+2*(s-t),i+2*(o-l),2*(r-s),2*(l-c)),{rgba:f.getImageData(0,0,u,u).data,e:t,n:o,size:u,at(p,m){const v=Math.floor(i+2*(p-t)),d=Math.floor(i+2*(o-m));return v>=0&&d>=0&&v<u&&d<u?4*(d*u+v):-1}}}catch{return null}finally{a.width=a.height=0}}function Fl(e={}){return!(e.width<4.5||e.width>8||e.lanes===1||e.lanes>2||e.laneMarkings===!1||e.oneway||e.paintFlow==="one-way"||e.bridge||e.tunnel||e.ramp||!["minor","residential","unclassified","tertiary"].includes(e.roadClass)||e.service||e.tracktype||e.surface&&!["asphalt","concrete","paved"].includes(e.surface)||cr(e).lanes||e.highway==="living_street"||e.subclass==="living_street"||!Number.isFinite(e.width))}function kh(e,t,[o,n],[a,s]){if(!e||!Fl(t))return!1;const r=Math.hypot(a-o,s-n);if(r<9||r>120)return!1;const c=(a-o)/r,l=(s-n)/r,i=e.rgba,u=f=>f<0||i[f+3]<250?-999:Math.min(i[f],i[f+1])-i[f+2];for(const f of[0,.5,-.5]){let h=0;for(let p=0;p<12;p++){const m=r*(p+.5)/12,v=o+m*c-f*l,d=n+m*l+f*c,g=e.at(v,d),b=e.at(v-l,d+c),x=e.at(v+l,d-c),y=u(b),M=u(x);if(g<0||Math.abs(y)>=24||Math.abs(M)>=24)continue;const L=i[g+1]-Math.max(i[b+1],i[x+1]);if(u(g)<80&&L<30)continue;const w=i[g]-i[g+1];w>=0&&w<62&&u(g)>2*w&&u(g)>Math.max(18,Math.max(y,M)+14)&&i[g]>100&&h++}if(h>=9)return!0}return!1}function ks(e,t,o=2.5){const n=[];for(const a of e){if(!a.points?.length)continue;const s=t?o:(a.width||5)/2+o;let r=1/0,c=-1/0,l=-1/0,i=1/0;for(const[u,f]of a.points)r=Math.min(r,u),c=Math.max(c,u),i=Math.min(i,f),l=Math.max(l,f);n.push({item:a,l:r-s,r:c+s,b:i-s,t:l+s,limit:s*s})}return a=>{for(const s of n)if(!(a[0]<s.l||a[0]>s.r||a[1]<s.b||a[1]>s.t)&&nt(s.item,a,t)<s.limit)return!0;return!1}}function Ch(e,t,o){const n=t.rgba,a=[];e.sort((s,r)=>s.x-r.x);for(let s=0;s<e.length;s++){const r=e[s];for(let c=s+1;c<e.length&&e[c].x-r.x<23;c++){const l=e[c],i=l.x-r.x,u=l.y-r.y,f=Math.hypot(i,u);if(f<10||f>23)continue;const h=i/f,p=u/f;if(Math.abs(h*r.c+p*r.s)>.42||Math.abs(h*l.c+p*l.s)>.42)continue;let m=[];for(let v=Math.ceil(f/2.85);v<=f/2.3;v++)for(const d of[1,-1]){const g=-p*d,b=h*d,x=[];let y=255,M=0,L=0,w=0;for(let S=0;S<=v;S++){const k=r.x+i*S/v,C=r.y+u*S/v,A=(F,E=0)=>t.at(k+g*F+h*E,C+b*F+p*E),z=A(-3.75),P=n[z+1];if(z<0||n[z+3]!==255||P<57||P>186||Math.abs(P-n[z])>32||Math.abs(P-n[z+2])>32||(y=Math.min(y,P),M=Math.max(M,P),M-y>32))break;const H=[];let B=0;for(const F of[-.45,0,.45])for(let E=-2;E<=2;E+=.5){const j=A(E,F);j<0||n[j+3]!==255||(n[j+1]<P-38&&B++,(Math.abs(E)<=1||E===-2)&&H.push(j))}if(!S||S===v){x.push({x:k,y:C,c:g,s:b,roof:S?l.roof:r.roof});continue}if(H.length!==18||B<3||!o(k,C))continue;H.sort((F,E)=>n[F+1]-n[E+1]);const U=H[13],N=n[U+1];if(N>P+45)L++;else if(N<P-36&&B>=14)w++;else continue;Math.max(n[U],N,n[U+2])-Math.min(n[U],N,n[U+2])>60||x.push({x:k,y:C,c:g,s:b,roof:[n[U],N,n[U+2]]})}x.length>=Math.max(5,.7*(v+1))&&L>=1&&w&&x.length>m.length&&x[0].x===r.x&&Math.hypot(x.at(-1).x-l.x,x.at(-1).y-l.y)<.1&&(m=x)}m.length&&a.push(...m)}}return a}function Ah(e,t,o){const n=[[],[],[]];let a=!1,s=!1;for(let r=-4;r<=4;r++){let c=0;for(let l=-1;l<=1;l++){const i=t(r*.5,l*.5);if(i<0||e[i+3]!==255)return null;const u=e[i],f=e[i+1],h=e[i+2],p=(u+2*f+h)/4,m=u-f>47&&u-h>36?1:h-u>35&&h-f>16?2:0;if(!(!m&&Math.max(u,f,h)-Math.min(u,f,h)>42)){if(!m&&p<o-30&&Math.abs(r)>=2&&Math.abs(r)<=3){c++;continue}(m||p>o+27||p<o-22)&&n[m].push([u,f,h,r,l,p])}}c>=2&&(r<0?a=!0:s=!0)}if(!a||!s)return null;for(const r of[n[1],n[2],n[0]]){if(r.length<9)continue;r.sort((i,u)=>i[5]-u[5]);const c=r[r.length>>1],l=r.filter(i=>Math.abs(i[5]-c[5])<32);if(!(l.length<9||l.filter(i=>Math.abs(i[3])<=1).length<5||!l.some(i=>i[3]<=-3)||!l.some(i=>i[3]>=3)||!l.some(i=>i[4]<0)||!l.some(i=>i[4]>0))){if(c[5]<o-22&&r===n[0]){let i=0;for(const u of[-1.5,-1,1,1.5])for(const f of[-.5,0,.5])e[t(u,f)+1]<c[5]-14&&i++;if(i<4)continue}return c.slice(0,3)}}return null}function zh(e,t,o){const{rgba:n,e:a,n:s,size:r=384}=t,c=[],l=new Set,i=r/4,u=h=>h>=0&&n[h+3]===255&&n[h+1]>=52&&n[h+1]<=185&&Math.max(n[h],n[h+1],n[h+2])-Math.min(n[h],n[h+1],n[h+2])<=34;e.sort((h,p)=>Math.hypot(h.x-a,h.y-s)-Math.hypot(p.x-a,p.y-s));for(const h of[...e.filter(p=>p.family===1).slice(0,180),...e.filter(p=>p.family!==1).slice(0,96)])for(const p of[0,Math.PI/2,h.angle,h.angle+Math.PI/2,Math.PI/4,3*Math.PI/4]){const m=Math.cos(p),v=Math.sin(p);for(const d of[-1.5,-1,-.5,0,.5,1,1.5]){const g=h.x+m*d,b=h.y+v*d;if(Math.abs(g-a)>i-4||Math.abs(b-s)>i-4||Math.hypot(g-a,b-s)>an)continue;const x=Math.round(g*2)+":"+Math.round(b*2)+":"+Math.round((p+Math.PI*2)%Math.PI*8);if(l.has(x))continue;l.add(x);const y=(N,F)=>t.at(g+m*N-v*F,b+v*N+m*F),M=[],L=[];for(const N of[-3,3])for(const F of[-.65,0,.65])M.push(y(N,F));for(const N of[-1.45,1.45])for(const F of[-1.25,0,1.25])L.push(y(F,N));const w=M.filter(u).map(N=>n[N+1]).sort((N,F)=>N-F);if(w.length<5||w.at(-1)-w[0]>32)continue;const S=w[w.length>>1];if(L.filter(N=>u(N)&&Math.abs(n[N+1]-S)<=32).length<4)continue;if(h.family!==1){const N=Ah(n,y,S);N&&o(g,b)&&c.push({x:g,y:b,c:m,s:v,score:34-Math.abs(d),roof:N});continue}let k=0,C=0,A=0,z=0,P=0;const H=[];for(let N=-2;N<=2;N+=.5){let F=0;for(const E of[-.5,0,.5]){const j=y(N,E);if(j<0||n[j+3]!==255)continue;A++;const D=n[j+1],I=Math.max(n[j],D,n[j+2])-Math.min(n[j],D,n[j+2])<48;I&&D>Math.max(168,S+42)?(k++,Math.abs(N)<=1&&z++,H.push([n[j],D,n[j+2]])):I&&D<S-34&&(C++,F++)}F>=2&&P++}if(A!==27||k<8||z<4||C<3||P<2||!o(g,b))continue;const B=k+Math.min(C,8)*1.3+z*.7-Math.abs(d)*.1,U=[0,1,2].map(N=>H.map(F=>F[N]).sort((F,E)=>F-E)[H.length>>1]);c.push({x:g,y:b,c:m,s:v,score:B,roof:U})}}const f=[];for(const h of c.sort((p,m)=>m.score-p.score))f.some(p=>Math.abs((h.x-p.x)*h.c+(h.y-p.y)*h.s)<1.8&&Math.abs((h.y-p.y)*h.c-(h.x-p.x)*h.s)<1.25)||f.push(h);return f.filter(h=>f.some(p=>{const m=p.x-h.x,v=p.y-h.y,d=Math.abs(v*h.c-m*h.s);return h!==p&&d>=2.1&&d<=3.8&&Math.abs(m*h.c+v*h.s)<=1.2&&Math.abs(h.c*p.s-h.s*p.c)<.3}))}function Ph(e,t,o){const{size:n,rgba:a,e:s,n:r}=e;if(!t.length||!n)return;const c=n/2;for(const l of t){let i=0,u=0,f=0,h=n,p=0,m=n,v=0;for(let b=0;b<l.points.length;b++){const[x,y]=l.points[b],[M,L]=l.points[(b+1)%l.points.length],w=Math.hypot(x-M,y-L);w>i&&(i=w,u=(x-M)/w,f=(y-L)/w);const S=c+2*(x-s),k=c-2*(y-r);h=Math.min(h,S),p=Math.max(p,S),m=Math.min(m,k),v=Math.max(v,k)}if(i<5)continue;const d=[[],[]];for(const[b,[x,y]]of[[u,f],[-f,u]].entries()){const M=[];for(let C=-1;C<=1;C++)for(let A=-4;A<=4;A++)M.push(4*(Math.round(A*x-C*y)-n*Math.round(A*y+C*x)));const L=[];for(const C of[-1,1])for(let A=-2;A<=2;A++)L.push(4*(Math.round(A*x-C*y*2.55)-n*Math.round(A*y+C*x*2.55)));const w=Math.round(6*x)-n*Math.round(6*y),S=[];for(let C=Math.max(7,Math.ceil(m));C<=Math.min(n-8,v);C++)for(let A=Math.max(7,Math.ceil(h));A<=Math.min(n-8,p);A++){const z=4*(C*n+A);if(!a[z+3]||!a[z+4*w+3]||!a[z-4*w+3])continue;const P=a[z+4*w+1],H=a[z-4*w+1],B=Math.max(P,H);if(B<80||B>183||Math.min(P,H)<25)continue;let U=0,N=0,F=0,E=0,j=0,D=0;for(let Ce=0;Ce<27;Ce++){const T=z+M[Ce],_=a[T+1];_>B+32&&_>177&&U++,_<B-38&&N++,(_<B-24||_>B+27)&&E++,Ce>=10&&Ce<=16&&Math.abs(_-B)>25&&D++,_>B+15&&F++}if(D<4||E<14||N<3||!(U>=5||N>=14||F>=9&&N>=5))continue;for(const Ce of L)Math.abs(a[z+Ce+1]-B)>28&&j++;if(j>8||E-2*j<7)continue;const I=s+(A+.5-c)/2,ne=r-(C+.5-c)/2,Le=E+D+Math.min(U,N)*1.5-j*1.8;S.push({x:I,y:ne,idx:z,score:Le,floor:B})}S.sort((C,A)=>A.score-C.score);const k=new Set;for(const{x:C,y:A,idx:z,score:P,floor:H}of S){if(k.has(z)||nt(l,[C,A],!0)!==0)continue;const B=M.map(D=>z+D).sort((D,I)=>a[D+1]-a[I+1]),U=[],N=[];for(const D of B){if(a[D+3]!==255)continue;const I=a[D],ne=a[D+1],Le=a[D+2];I>110&&I-ne>47&&I-Le>36&&U.push(D),Le>90&&Le-I>35&&Le-ne>16&&N.push(D)}const F=U.length>N.length?U:N,E=F.length>=7&&Math.min(U.length,N.length)<=2?F[F.length>>1]:B[a[B[21]+1]>185?22:15],j=[a[E],a[E+1],a[E+2]];if(F.length<7&&j[1]<H-52&&j[1]<110){const D=Math.min(35,Math.max(0,H-112));for(let I=0;I<3;I++)j[I]=Math.max(0,j[I]-D)}d[b].push([C,A,x,y,j,P]);for(let D=-4;D<=4;D++)for(let I=-7;I<=7;I++)k.add(z+4*(Math.round(I*x-D*y)-n*Math.round(I*y+D*x)))}}const g=Math.max(...d.map(b=>b.length));for(const b of d)if(b.length>=g*.65)for(const x of b)o(...x)}}function Fh(e,t,o){const{rgba:n,e:a,n:s,size:r=384}=e,c=r/4,l=new Set;for(const i of t){if(i.bridge||i.tunnel||i.ramp||!i.points?.length||i.width<2.5||["motorway","trunk","footway","path","cycleway"].includes(i.roadClass))continue;const u=(i.width||5)*.5;for(let f=1;f<i.points.length;f++){const[h,p]=i.points[f-1],[m,v]=i.points[f],d=Math.hypot(m-h,v-p);if(d<2)continue;const g=(m-h)/d,b=(v-p)/d,x=(a-h)*g+(s-p)*b;if(!(x<-c*1.42||x>d+c*1.42||Math.abs((a-h)*b-(s-p)*g)>c*1.42+u+6))for(const y of[-1,1]){const M=-y*b,L=y*g,w=4*(Math.round(6*M)-r*Math.round(6*L)),S=4*(Math.round(3*g)-r*Math.round(3*b)),k=[];for(let A=-1;A<=1;A++)for(let z=-3;z<=3;z++)k.push(4*(Math.round(z*M+A*g)-r*Math.round(z*L+A*b)));const C=[-4,-3,3,4].map(A=>[-2,-1,0,1,2].map(z=>4*(Math.round(z*M+A*g)-r*Math.round(z*L+A*b))));for(let A=Math.max(0,x-c*1.42);A<d&&A<x+c*1.42;A+=.5)for(let z=u+2.5;z<=u+5.5;z+=.5){const P=h+g*A+M*z,H=p+b*A+L*z;if(Math.abs(P-a)>c-3||Math.abs(H-s)>c-3)continue;const B=e.at(P,H);if(B<0||n[B+3]!==255)continue;const U=n[B+1];if(U<43||Math.abs(n[B]-n[B+2])>52||U-Math.min(n[B+1+S],n[B+1-S])<24)continue;let N=0,F=255;for(let _=0;_<C.length;_++){let q=0;for(const V of C[_])q+=n[B+V+3]===255?n[B+V+1]:255;_%2&&(N=Math.max(N,Math.min(F,q/5))),F=q/5}if(N>84||U-N<21)continue;let E=0,j=0,D=0;for(let _=0;_<k.length;_++){const q=B+k[_],V=n[q+1];n[q+3]!==255||V<N+19||Math.max(n[q],V,n[q+2])-Math.min(n[q],V,n[q+2])>54||(E++,_>=7&&_<14&&D++,j+=V)}if(E<10||D<4||j/E-N<28||Math.min(n[B+1-w],n[B+1+w])>N+22)continue;const I=B+":"+Math.round(Math.atan2(L,M)*4);if(l.has(I))continue;l.add(I);const ne=k.map(_=>B+_).sort((_,q)=>n[_+1]-n[q+1])[15],Le=Math.min(1.85,124/Math.max(1,N)),Ce=[0,1,2].map(_=>Math.min(255,Math.round(n[ne+_]*Le))),T=E+D+(j/E-N)*.18;T>=25&&n[ne+1]-Math.max(n[ne],n[ne+2])<10&&o(P,H,M,L,Ce,T)}}}}}function Rh(e,t){if(!e?.points?.length)return()=>!1;const o=Rl(e,t);return n=>o(n,Bl(n))}function Rl(e,t){const o=e.points.map(t),n=(e.holes||[]).map(l=>l.map(t)),a=Math.min(...o.map(l=>l[0])),s=Math.max(...o.map(l=>l[0])),r=Math.min(...o.map(l=>l[1])),c=Math.max(...o.map(l=>l[1]));return(l,{h:i,k:u,r:f})=>{const{x:h,z:p,c:m,s:v}=l;if(h+f<=a||h-f>=s||p+f<=r||p-f>=c)return!1;const d=([g,b])=>[(g-h)*m+(b-p)*v,-(g-h)*v+(b-p)*m];try{return Cc(o.map(d),n.map(g=>g.map(d)),[["west",-i],["east",i],["south",-u],["north",u]]).some(g=>Math.abs(cn(g.points))-g.holes.reduce((b,x)=>b+Math.abs(cn(x)),0)>1e-5)}catch{return!1}}}function Bl(e){const[t,o]=dr(e).dimensions,n=t/2,a=o/2;return{h:n,k:a,r:Math.hypot(n,a)}}function Bh(e){return[...new Set([...e.full?.buildings||[],...e.buildings||[],...e.extra||[],...e.distantBuildings||[]])]}function Hl(e,t){const o=e.filter(n=>n?.points?.length>=3&&n.points.every(a=>a?.length===2&&a.every(Number.isFinite))).map(n=>Rl(n,t));return n=>{if(!o.length)return!1;const a=Bl(n);return o.some(s=>s(n,a))}}function Sa(e,t,o,n,a){const s=e.rgba,r=(b,x)=>e.at(t+n*b-a*x,o+a*b+n*x);let c,l;for(const b of[-1,1]){let x=255,y=0,M=0,L=0;for(const w of[3.25,4.75,6.25])for(const S of[-1,0,1]){const k=r(b*w,S);if(k<0||s[k+3]!==255)continue;const C=s[k],A=s[k+1],z=s[k+2];A<78||A>184||Math.max(C,A,z)-Math.min(C,A,z)>36||(x=Math.min(x,A),y=Math.max(y,A),M+=A,L++)}if(L>=8&&y-x<=32){c=M/L,l=b;break}}if(!c)return;let i=0,u=0,f=255,h=0;const p=[];for(let b=-3;b<=3;b++)for(const x of[-.5,0,.5]){const y=r(b*.5,x);if(y<0||s[y+3]!==255)return;const M=s[y+1];M<c-32&&i++,M>c+40&&u++,f=Math.min(f,M),h=Math.max(h,M),p.push(y)}const m=i>=15&&h-f>=20&&h-f<78,v=u>=8&&i+u>=14&&h-f>=80;if(!m&&!v)return;let d=0;for(const b of[-1.35,1.35])for(const x of[-1,0,1]){const y=r(x,b);y>=0&&s[y+3]===255&&Math.abs(s[y+1]-c)<32&&d++}if(d<2)return;p.sort((b,x)=>s[b+1]-s[x+1]);const g=p[u>=8?16:11];return{roof:[s[g],s[g+1],s[g+2]],direction:l,floor:c,darkBody:m,span:h-f}}function Nl(e,t,o,n,a,s=2.5){if(!e)return[];const r=t.parking||[],c=Bh(t),l=[...c,...(t.land||[]).filter(T=>["water","field","wood","park","grass","beach"].includes(T.kind)),...t.forestLots||[]],i=ks(t.full?.roads||t.roads,!1,s),u=ks(l,!0,s),f=T=>!!t.targetParcel?.points?.length&&nt(t.targetParcel,T,!0)===0,h=[],p=[],m=[],v=ks(l.filter(T=>!T.jimok||T.kind!=="field"),!0,s),{rgba:d,e:g,n:b,size:x=384}=e,y=[],M=new Uint8Array(x*x);for(let T=6;T<x-6;T++)for(let _=6;_<x-6;_++){const q=T*x+_,V=q*4,K=d[V],Q=d[V+1],ee=d[V+2];if(d[V+3]!==255)continue;const ue=(K+2*Q+ee)/4;ee>90&&ee-K>35&&ee-Q>16?M[q]=4:K>110&&K-Q>47&&K-ee>36?M[q]=5:Math.max(K,Q,ee)-Math.min(K,Q,ee)<55&&Q-K<43&&Q-ee<43&&(ue>181?M[q]=1:ue<94?M[q]=2:M[q]=ue>=120?3:6)}const L=new Int32Array(M.length);for(let T=0;T<M.length;T++){if(!M[T])continue;const _=M[T];M[T]=0,L[0]=T;let q=1;for(let ae=0;ae<q;ae++){const ie=L[ae];for(let le=0;le<4;le++){const Pe=ie+(le===0?1:le===1?-1:le===2?x:-x);M[Pe]===_&&(L[q++]=Pe,M[Pe]=0)}}if(q<8||q>49)continue;let V=0,K=0;for(let ae=0;ae<q;ae++)V+=L[ae]%x,K+=Math.floor(L[ae]/x);V/=q,K/=q;const Q=Math.round(K)*x+Math.round(V);let ee=0;for(let ae=0;ae<q;ae++)Math.abs(L[ae]%x-V)<=1.5&&Math.abs(Math.floor(L[ae]/x)-K)<=1.5&&ee++;if(ee<3||!L.subarray(0,q).includes(Q)&&ee<6)continue;let ue=0,Me=0,xe=0;for(let ae=0;ae<q;ae++){const ie=L[ae]%x-V,le=K-Math.floor(L[ae]/x);ue+=ie*ie,Me+=le*le,xe+=ie*le}const R=Math.atan2(2*xe,ue-Me)/2,$=Math.cos(R),de=Math.sin(R);let Se=0,ye=0;for(let ae=0;ae<q;ae++){const ie=L[ae]%x-V,le=K-Math.floor(L[ae]/x);Se=Math.max(Se,Math.abs($*ie+de*le)),ye=Math.max(ye,Math.abs($*le-de*ie))}if(Se+=.5,ye+=.5,(_===1||_===4||_===5||_===3&&q>=9&&Se<=3||_===2&&q>=18&&Se>=3.5&&Se<=5.5&&ye<=2.5)&&Se>=1.5&&Se<=6.1&&ye>=.8&&ye<=3.6){const ae=g+(V+.5-x/2)/2,ie=b-(K+.5-x/2)/2;m.push({x:ae,y:ie,angle:R,family:_})}if(q<11||Se<2.1||Se>6.1||ye<1.04||ye>3.6||Se<ye||q<.42*4*Se*ye)continue;const He=g+(V+.5-x/2)/2,Ee=b-(K+.5-x/2)/2,Ue=[He,Ee],qe=Math.hypot(He-g,Ee-b);if(s===2.5&&(_===1||_===2)&&Se>=2.6&&Se<=5.8&&ye<=2.8&&Se>1.3*ye&&q>=.49*4*Se*ye&&!r.some(ae=>nt(ae,Ue,!0)<9)){const ae=Sa(e,He,Ee,$,de);if(ae&&!u(Ue)&&!i(Ue)&&!f(Ue)){const[ie,le]=o(Ue),[Pe,je]=o([He+$,Ee+de]);(Math.abs(ie)>=n/2+3||Math.abs(le)>=a/2+3)&&h.push({east:He,north:Ee,axisX:$,axisY:de,proof:ae,x:ie,z:le,c:Pe-ie,s:je-le,dist:qe,roof:ae.roof,length:Se,width:ye,seed:Math.imul(Math.round(He*2),73856093)^Math.imul(Math.round(Ee*2),19349663)})}}if(qe>an)continue;const Xe=r.some(ae=>nt(ae,Ue,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([ie,le])=>nt(ae,[He+ie*$-le*de,Ee+ie*de+le*$],!0)===0));if(Xe&&(!L.subarray(0,q).includes(Q)||Se<2.5||ye>2.6||Se<1.4*ye||q<.51*4*Se*ye))continue;if(!Xe){if(r.some(ie=>nt(ie,Ue,!0)<9)||q<.43*4*Se*ye)continue;let ae=0;for(const ie of[-3,3])for(const le of[-.8,0,.8]){const Pe=e.at(He+ie*$-le*de,Ee+ie*de+le*$),je=Math.max(d[Pe],d[Pe+1],d[Pe+2]),_e=Math.min(d[Pe],d[Pe+1],d[Pe+2]);Pe>=0&&d[Pe+3]===255&&_e>42&&je<195&&je-_e<53&&ae++}if(ae<2)continue}const Te=ae=>Array.from(L.subarray(0,q),ie=>d[4*ie+ae]).sort((ie,le)=>ie-le)[q>>1],Ke=[Te(0),Te(1),Te(2)];if(!Xe&&Ke[1]-Ke[0]>=8&&Ke[1]-Ke[2]>=14&&!Sa(e,He,Ee,$,de))continue;if(_===2&&Ke[1]>=60&&Math.max(...Ke)-Math.min(...Ke)<12){let ae=255,ie=0;for(let le=0;le<q;le++){const Pe=d[4*L[le]+1];ae=Math.min(ae,Pe),ie=Math.max(ie,Pe)}if(ie-ae<10)continue}if(_!==1){let ae=0;for(const ie of[-1,1])for(const le of[-1,0,1]){const Pe=ie*(ye*.5+.55),je=e.at(He+le*$-Pe*de,Ee+le*de+Pe*$);if(je<0||d[je+3]!==255)continue;const _e=(Ke[0]+2*Ke[1]+Ke[2]-d[je]-2*d[je+1]-d[je+2])/4;(_===2||_===6?_e<=-18:_===3?Math.abs(_e)>27:Math.max(...Ke.map((Z,ce)=>Math.abs(Z-d[je+ce])))>44)&&ae++}if(ae<(_===3?4:2))continue}const[ht,dt]=o(Ue),[X,he]=o([He+$,Ee+de]);Math.abs(ht)<n/2+3&&Math.abs(dt)<a/2+3||i(Ue)||f(Ue)||(_===1&&Se>=2.4&&Se>1.3*ye&&!v(Ue)&&p.push({x:He,y:Ee,c:$,s:de,roof:Ke}),!u(Ue)&&y.push({x:ht,z:dt,c:X-ht,s:he-dt,dist:qe,mapped:Xe,roof:Ke,length:Se,width:ye,seed:Math.imul(Math.round(He*2),73856093)^Math.imul(Math.round(Ee*2),19349663)}))}const w=[],S=new Set,k=new Map;y.sort((T,_)=>T.x-_.x);for(let T=0,_=-1;T<y.length;T++){const q=y[T];for(;y[_+1].x<q.x-4.2;)_++;let V,K;for(let Q=_+1;Q<y.length&&y[Q].x-q.x<=4.2;Q++){const ee=y[Q];if(Math.abs(ee.z-q.z)>4.2||q.mapped!==ee.mapped)continue;const ue=ee.x-q.x,Me=ee.z-q.z,xe=Math.abs(Me*q.c-ue*q.s);xe<2.1||xe>3.8||Math.abs(ue*q.c+Me*q.s)>(q.mapped?1.1:1.7)||Math.abs(q.c*ee.s-q.s*ee.c)>(q.mapped?.25:.52)||(Me*q.c-ue*q.s<0?V=ee:K=ee)}if(q.mapped&&(V||K)||V&&K){if(V&&K){const Q=K.x-V.x,ee=K.z-V.z,ue=Math.hypot(Q,ee),Me=ee/ue,xe=-Q/ue;for(const R of[q,V,K]){const $=R.c*Me+R.s*xe;Math.abs($)>.8&&k.set(R,$>0?[Me,xe]:[-Me,-xe])}}S.add(q),V&&S.add(V),K&&S.add(K)}}for(const{x:T,y:_,c:q,s:V,roof:K}of Ch(p,e,(Q,ee)=>{const[ue,Me]=o([Q,ee]);return(Math.abs(ue)>=n/2+3||Math.abs(Me)>=a/2+3)&&!v([Q,ee])&&!i([Q,ee])&&!f([Q,ee])})){const[Q,ee]=o([T,_]),[ue,Me]=o([T+q,_+V]);S.add({x:Q,z:ee,c:ue-Q,s:Me-ee,dist:Math.hypot(T-g,_-b),roof:K,length:4.5,width:1.9,seed:Math.imul(Math.round(T*2),73856093)^Math.imul(Math.round(_*2),19349663)})}for(const{x:T,y:_,c:q,s:V,roof:K}of zh(m,e,(Q,ee)=>{const[ue,Me]=o([Q,ee]),xe=[Q,ee];return(Math.abs(ue)>=n/2+3||Math.abs(Me)>=a/2+3)&&!u(xe)&&!i(xe)&&!f(xe)&&(!r.some(R=>nt(R,xe,!0)<9)||r.some(R=>nt(R,xe,!0)===0))})){const Q=r.some(R=>nt(R,[T,_],!0)===0);if(Q&&!r.some(R=>[[-2,-1],[-2,1],[2,-1],[2,1]].every(([$,de])=>nt(R,[T+q*$-V*de,_+V*$+q*de],!0)===0)))continue;const[ee,ue]=o([T,_]),[Me,xe]=o([T+q,_+V]);S.add({mapped:Q,x:ee,z:ue,c:Me-ee,s:xe-ue,dist:Math.hypot(T-g,_-b),roof:K,length:4.5,width:1.9,seed:Math.imul(Math.round(T*2),73856093)^Math.imul(Math.round(_*2),19349663)})}const C=[];Ph(e,r,(T,_,q,V,K,Q)=>{const[ee,ue]=o([T,_]),[Me,xe]=o([T+q,_+V]);return Math.abs(ee)<n/2+3&&Math.abs(ue)<a/2+3||u([T,_])||i([T,_])||f([T,_])?!1:(C.push({x:ee,z:ue,c:Me-ee,s:xe-ue,dist:Math.hypot(T-g,_-b),roof:K,score:Q,mapped:!0,length:4.5,width:1.9}),!0)});const A=[];Fh(e,t.full?.roads||t.roads,(T,_,q,V,K,Q)=>{const[ee,ue]=o([T,_]),[Me,xe]=o([T+q,_+V]);Math.abs(ee)<n/2+3&&Math.abs(ue)<a/2+3||u([T,_])||i([T,_])||f([T,_])||A.push({x:ee,z:ue,c:Me-ee,s:xe-ue,dist:Math.hypot(T-g,_-b),roof:K,score:Q,mapped:!1,length:4.5,width:1.9})});const z=[],P=new Map,H=(T,_)=>T*4096+_;function B(T,_){const q=Math.floor(T.x/11),V=Math.floor(T.z/11);for(let K=q-1;K<=q+1;K++)for(let Q=V-1;Q<=V+1;Q++)if(P.get(H(K,Q))?.some(_))return!0;return!1}for(const T of A.sort((_,q)=>q.score-_.score)){if(B(T,q=>Math.abs((q.x-T.x)*T.c+(q.z-T.z)*T.s)<4.7&&Math.abs((q.z-T.z)*T.c-(q.x-T.x)*T.s)<2.1))continue;const _=H(Math.floor(T.x/11),Math.floor(T.z/11));P.has(_)||P.set(_,[]),P.get(_).push(T),z.push(T)}const U=z.filter(T=>B(T,_=>{const q=_.x-T.x,V=_.z-T.z,K=Math.abs(q*T.s-V*T.c);return K>=2.1&&K<=10&&Math.abs(q*T.c+V*T.s)<1.1&&Math.abs(T.c*_.s-T.s*_.c)<.22}));C.sort((T,_)=>T.x-_.x);let N=0;for(const T of C){for(T.matches=0;C[N].x<T.x-9;)N++;for(let _=N;_<C.length&&C[_].x<T.x+9;_++){const q=C[_],V=q.x-T.x,K=q.z-T.z;if(Math.abs(K)>9||Math.abs(T.c*q.s-T.s*q.c)>.2)continue;const Q=Math.abs(V*T.s-K*T.c);Q>1.95&&Q<8.4&&Math.abs(V*T.c+K*T.s)<1.35&&T.matches++}}const F=C.filter(T=>T.matches>0&&T.score>=14&&(T.matches>=2||T.score>=23||T.roof[1]>180));h.sort((T,_)=>T.x-_.x);const E=new Set;let j=320;for(let T=0;T<h.length;T++){const _=h[T];for(let q=T+1;q<h.length&&h[q].x-_.x<=11.6;q++){const V=h[q],K=V.x-_.x,Q=V.z-_.z,ee=Math.abs(K*_.s-Q*_.c);if(ee>=2.1&&ee<=11.5&&Math.min(Math.abs(K*_.c+Q*_.s),Math.abs(K*V.c+Q*V.s))<1.5&&Math.abs(_.c*V.s-_.s*V.c)<.32){E.add(_),E.add(V);const ue=Math.hypot(K,Q),Me=Math.round(ue/2.6);if(Me<2||ue/Me<2.2||ue/Me>3.2)continue;const xe=(V.east-_.east)/ue,R=(V.north-_.north)/ue;for(let $=1;$<Me&&j>0;$++,j--){const de=_.east+xe*ue*$/Me,Se=_.north+R*ue*$/Me,ye=Sa(e,de,Se,-R,xe)?.roof;if(!ye||r.some(Xe=>nt(Xe,[de,Se],!0)<9)||u([de,Se])||i([de,Se])||f([de,Se]))continue;const[He,Ee]=o([de,Se]),[Ue,qe]=o([de-R,Se+xe]);Math.abs(He)<n/2+3&&Math.abs(Ee)<a/2+3||E.add({x:He,z:Ee,c:Ue-He,s:qe-Ee,dist:Math.hypot(de-g,Se-b),roof:ye,length:4.5,width:1.9,seed:Math.imul(Math.round(de*2),73856093)^Math.imul(Math.round(Se*2),19349663)})}}}}let D=640;for(const T of h){if(D<=0)break;const{east:_,north:q,axisX:V,axisY:K,proof:Q}=T;for(const ee of[-1,1])for(const ue of[2.65,5.3])for(const Me of[0,-.5,.5]){if(--D<0)break;const xe=_-K*ee*ue+V*Me,R=q+V*ee*ue+K*Me,$=Sa(e,xe,R,V,K);if(!$||$.direction!==Q.direction||Math.abs(Q.floor-$.floor)>24||Q.darkBody&&$.darkBody&&Math.min(Q.span,$.span)>55)continue;const{roof:de}=$;if(r.some(He=>nt(He,[xe,R],!0)<9)||u([xe,R])||i([xe,R])||f([xe,R]))continue;const[Se,ye]=o([xe,R]);if(!(Math.abs(Se)<n/2+3&&Math.abs(ye)<a/2+3)){E.add(T),E.add({x:Se,z:ye,c:T.c,s:T.s,dist:Math.hypot(xe-g,R-b),roof:de,length:4.5,width:1.9,seed:Math.imul(Math.round(xe*2),73856093)^Math.imul(Math.round(R*2),19349663)});break}}}const I=new Map,ne=(T,_)=>T*4096+_;if(!S.size&&!F.length&&!U.length&&!E.size)return[];const Le=Hl(c,o),Ce=Rh(t.targetParcel,o);for(const T of[...S,...F.sort((_,q)=>q.matches-_.matches||q.score-_.score),...U,...E]){if(k.has(T)&&([T.c,T.s]=k.get(T)),Ce(T)||Le(T))continue;const _=Math.floor(T.x/6),q=Math.floor(T.z/6);let V=!1;for(let Q=_-1;Q<=_+1&&!V;Q++)for(let ee=q-1;ee<=q+1;ee++)if(I.get(ne(Q,ee))?.some(ue=>Math.abs((ue.x-T.x)*T.c+(ue.z-T.z)*T.s)<4.7&&Math.abs((ue.z-T.z)*T.c-(ue.x-T.x)*T.s)<2.1)){V=!0;break}if(V)continue;const K=ne(_,q);I.has(K)||I.set(K,[]),I.get(K).push(T),w.push(T)}return w.sort((T,_)=>T.dist-_.dist)}function Hh(e,t,o){const n=t.roof;if(!n||Math.max(...n)-Math.min(...n)>48)return!1;const a=n[1]>=205&&Math.min(...n)>=175,s=n[1]<=85&&Math.max(...n)<=108,r=!a&&!s;if(r&&(n[1]<=85||n[1]>=205||Math.max(...n)-Math.min(...n)>28))return!1;const c=e.rgba,l=g=>g>=0&&c[g+3]===255?.2126*c[g]+.7152*c[g+1]+.0722*c[g+2]:NaN,i=(g,b)=>l(e.at(...o([t.x+t.c*g-t.s*b,t.z+t.s*g+t.c*b]))),u=[],f=[];for(let g=-1.5;g<=1.5;g+=.5)for(const b of[-.5,0,.5])u.push(i(g,b));for(const g of[-1.45,1.45])for(const b of[-1.25,-.65,0,.65,1.25])f.push(i(b,g));for(const g of[-3,3])for(const b of[-.6,0,.6])f.push(i(g,b));if([...u,...f].some(g=>!Number.isFinite(g)))return!1;const h=g=>g.slice().sort((b,x)=>b-x)[g.length>>1],p=h(f),m=h(u),v=u.filter(g=>Math.abs(g-p)>26).length,d=Math.max(...u)-Math.min(...u);if(r){if(v<16||d<42||Math.abs(m-p)<32)return!1;const g=.2126*n[0]+.7152*n[1]+.0722*n[2],b=x=>h(u.slice(x*3,x*3+3));return[2,3,4].some(x=>Math.abs(b(x)-g)>22)?!1:Math.min(b(0),b(1))<=g-35&&Math.min(b(5),b(6))<=g-35}return Math.abs(m-p)>=25&&v>=16&&d>=42&&u.filter(g=>a?g-p>30:p-g>25).length>=(a?4:10)}function Nh(e,t){const o=Hl([...(e.land||[]).filter(a=>["water","field","wood","park","grass","beach"].includes(a.kind)),...e.forestLots||[]],t),n=(e.full?.roads||e.roads||[]).filter(a=>a?.points?.length>=2).map(a=>({r:(a.width||5)/2+.12,points:a.points.map(t)}));return a=>{if(o(a))return!1;const{x:s,z:r,c,s:l}=a,[i,u]=dr(a).dimensions,f=i/2,h=u/2,p=([v,d])=>[(v-s)*c+(d-r)*l,-(v-s)*l+(d-r)*c],m=Math.hypot(f,h);for(const v of n){const d=m+v.r;for(let g=1;g<v.points.length;g++){const b=v.points[g-1],x=v.points[g];if(!(Math.min(b[0],x[0])>s+d||Math.max(b[0],x[0])<s-d||Math.min(b[1],x[1])>r+d||Math.max(b[1],x[1])<r-d)&&ra(p(b),p(x),f+v.r,h+v.r))return!1}}return!0}}function Dh(e,t,o,n,a,s){const r=Nh(t,o),c=Nl(e,t,o,a,s,.2).filter(l=>Hh(e,l,n)&&r(l));return c.filter(l=>l.mapped||c.some(i=>{const u=i.x-l.x,f=i.z-l.z,h=Math.abs(u*l.s-f*l.c);return l!==i&&h>=2.1&&h<=6.5&&Math.abs(u*l.c+f*l.s)<1.7&&Math.abs(l.c*i.s-l.s*i.c)<.35})).map(l=>({...l,nativeEvidence:!0}))}function Uh(e,t){const o=e.slice();for(const n of t){if(o.length>=384)break;o.some(a=>Math.hypot(n.x-a.x,n.z-a.z)<2.05||Math.abs((a.x-n.x)*n.c+(a.z-n.z)*n.s)<4.2&&Math.abs((a.z-n.z)*n.c-(a.x-n.x)*n.s)<1.7)||o.push(n)}return o}function jh(e,t,o){if(!e)return null;const n=[];for(const c of[-1,0,1])for(const l of[-1,0,1]){const i=e.at(t+c,o+l);i<0||e.rgba[i+3]!==255||n.push([e.rgba[i],e.rgba[i+1],e.rgba[i+2]])}if(n.length<6)return null;const a=[0,1,2].map(c=>n.map(l=>l[c]).sort((l,i)=>l-i)[n.length>>1]),s=(a[0]+2*a[1]+a[2])/4;return s<18||s>180||a[1]-a[0]<16||a[1]-a[2]<-7?null:n.filter(c=>Math.max(...c.map((l,i)=>Math.abs(l-a[i])))<=24&&c[1]-c[0]>=12&&c[1]-c[2]>=-9).length>=6?a:null}function Ih(e,t,o){const n=e?.geometry,a=n?.attributes.pathTint,s=n?.attributes.position,r=n?.attributes.color;if(!a||!s||!r)return()=>0;const c=[];for(let p=0;p<a.count;p++)a.getX(p)===1&&c.push(p);if(!c.length)return()=>0;const l=new Float32Array(c.length*3);c.forEach((p,m)=>l.set([r.getX(p),r.getY(p),r.getZ(p)],m*3));const i=t*Math.PI/180,u=Math.cos(i),f=Math.sin(i),h=new mt;return p=>{const m=new Map;let v=0;for(let d=0;d<c.length;d++){const g=c[d],b=s.getX(g),x=s.getZ(g),y=o[0]-u*b-f*x,M=o[1]+f*b-u*x,L=Math.round(y*2)/2,w=Math.round(M*2)/2,S=L+","+w;p&&!m.has(S)&&m.set(S,jh(p,L,w));const k=m.get(S),C=d*3;k?(h.setRGB(...k.map(A=>A/255),Tn),r.setXYZ(g,.28*l[C]+.72*h.r,.28*l[C+1]+.72*h.g,.28*l[C+2]+.72*h.b),v++):r.setXYZ(g,l[C],l[C+1],l[C+2])}return r.needsUpdate=!0,e.userData.sourceTintPathVertices=v,v}}const Dl=e=>e?.estimated===!0&&["minor","residential","unclassified","service","track"].includes(e.roadClass)&&(!e.surface||["paved","concrete","unpaved","ground","earth","dirt","gravel","fine_gravel","compacted"].includes(e.surface))&&!e.bridge&&!e.tunnel&&!e.ramp&&!e.lanes&&!e.oneway&&Number.isFinite(e.width)&&e.width>=2.2&&e.width<=6.5,Jo=e=>.2126*e[0]+.7152*e[1]+.0722*e[2],Th=e=>e&&Jo(e)>=105&&Jo(e)<=222&&Math.max(...e)-Math.min(...e)<=48&&e[1]-e[0]<=18&&e[1]-e[2]<=39&&e[2]-e[0]<=12,ui=e=>[0,1,2].map(t=>e.map(o=>o[t]).sort((o,n)=>o-n)[e.length>>1]);function Eh(e,t,o){const n=e.at(t,o),a=e.rgba;return n>=0&&a[n+3]===255?[a[n],a[n+1],a[n+2]]:null}function _h(e,t,o,n){if(!e||!Dl(t))return null;const a=n[0]-o[0],s=n[1]-o[1],r=Math.hypot(a,s);if(r<5||r>120)return null;const c=a/r,l=s/r,i=Math.min(1.2,t.width*.23),u=t.width*.5+1.2,f=[];for(let p=0;p<9;p++){const m=r*(p+.5)/9,v=o[0]+c*m,d=o[1]+l*m,g=L=>Eh(e,v-l*L,d+c*L),b=[g(-i),g(0),g(i)],x=[g(-u),g(u)];if(!b.every(Th)||x.some(L=>!L))continue;const y=ui(b),M=Jo(y);b.some(L=>Math.abs(Jo(L)-M)>28)||x.some(L=>M-Jo(L)<18)||f.push(y)}if(f.length<7)return null;const h=ui(f);return f.filter(p=>Math.max(...p.map((m,v)=>Math.abs(m-h[v])))<=28).length<7?null:h}function Vh(e,t){const o=e?.geometry?.attributes.color;if(!o||!t.length)return()=>0;const n=t.map(r=>r.vertices??Uint32Array.from({length:6},(c,l)=>r.first+l)),a=n.map(r=>Float32Array.from(Array.from(r).flatMap(c=>[o.getX(c),o.getY(c),o.getZ(c)]))),s=new mt;return r=>{let c=0;const l=[];return t.forEach((i,u)=>{const f=_h(r,i.line,i.a,i.b),h=a[u];f&&(s.setRGB(...f.map(p=>p/255),Tn),c++,l.length<64&&l.push({a:i.a,b:i.b,width:i.line.width,rgb:f,roadClass:i.line.roadClass}));for(let p=0;p<n[u].length;p++)for(let m=0;m<3;m++){const v=h[p*3+m];o.array[n[u][p]*3+m]=f?v*.26+[s.r,s.g,s.b][m]*.74:v}}),o.needsUpdate=!0,e.userData.ruralRoadToneSpans=c,e.userData.ruralRoadToneEvidence=l,c}}function Zh(e,...t){const o=e.attributes.position.count,n=new Map,a=[];for(const r of t)for(const c of r){c.vertices=new Uint32Array(0);const l=c.first;!Number.isInteger(l)||l<0||l+6>o||l%3!==0||(n.has(l)||(n.set(l,a.length),a.push({spans:[],indices:[]})),a[n.get(l)].spans.push(c))}if(!a.length)return()=>{};const s=new Uint32Array(o);for(const[r,c]of n)s.fill(c+1,r,r+6);return e.setAttribute("roadEvidenceId",new ko(s,1)),()=>{const r=e.attributes.roadEvidenceId;if(r)for(let c=0;c<r.count;c++){const l=r.getX(c)-1;l>=0&&l<a.length&&a[l].indices.push(c)}for(const c of a){const l=Uint32Array.from(c.indices);for(const i of c.spans)i.vertices=l}e.deleteAttribute("roadEvidenceId")}}function Wh(e,t,o){if(!!o==!!t.active)return!1;t.active=!!o;for(const n of t.vertices??[])e.setXYZ(n,e.getX(n),o?2:0,o?3:0);return!0}function Gh(e,t,o,n,a){return!n||a||!e.official||e.industrial===!1||e.building||e.holes?.length||e.landmark||e.sign||e.size||e.residential||e.levels||e.housingFloors||e.roofEvidence||e.registryHeight||e.explicitHeight||e.estimated!==!0||e.floors!==1||e.height!==3||e.useGroup&&e.useGroup!=="unknown"||t<240||o<17||t/o<6?0:ji(t,o>=30||t>=420?"warehouse":"factory")}function Oh(e,t,o,n,a){const s=(i,u)=>-e(i,u);s.connected=!0;let r=-1/0,c=1/0;for(const i of t)for(let u=0;u<i.length;u++){const f=i.at(u-1),h=i[u];r=Math.max(r,-Ya(s,...f,...h)),a&&(c=Math.min(c,Ya(e,...f,...h)))}const l=a?Math.min(o,Math.max(c+.32,r-n+Math.min(2.4,n*.35))):o;return Math.max(l,r-n+.23)}function Qh(e,t,o){return!e.estimated||e.registryHeight||e.explicitHeight||e.size||e.roofEvidence||e.levels||e.housingFloors||e.residential||e.holes?.length||e.landmark||e.sign||e.industrial===!1||e.building||e.useGroup&&e.useGroup!=="unknown"?t:!e.official&&!e.floors&&o>=4e3&&t===8?ji(o,"warehouse"):e.official?e.floors===2&&t===6&&o>=420?7.5:e.floors!==1||t!==3?t:o<100?4:o<400?5.5:7:t}const Lt=200;function Xh(e){if(e.length<180||e.length>2800||e.some(d=>d%Lt===0||d%Lt===Lt-1||d<Lt||d>=Lt*(Lt-1)))return null;let t;for(let d=0;d<90;d+=2){const g=d*Math.PI/180,b=Math.cos(g),x=Math.sin(g);let y=1/0,M=-1/0,L=1/0,w=-1/0;for(const A of e){const z=A%Lt+.5,P=Math.floor(A/Lt)+.5,H=z*b+P*x,B=P*b-z*x;y=Math.min(y,H),M=Math.max(M,H),L=Math.min(L,B),w=Math.max(w,B)}const S=M-y+1,k=w-L+1,C=S*k;(!t||C<t.area)&&(t={c:b,s:x,w:S,d:k,area:C,u:(y+M)/2,v:(L+w)/2})}if(e.length<t.area*.7||Math.min(t.w,t.d)<9||Math.max(t.w,t.d)>75)return null;const{w:o,d:n,c:a,s,u:r,v:c}=t,l=new Uint16Array(Math.ceil(o)),i=new Uint16Array(Math.ceil(n));for(const d of e){const g=d%Lt+.5,b=Math.floor(d/Lt)+.5;l[Math.floor(g*a+b*s-r+o/2)]++,i[Math.floor(b*a-g*s-c+n/2)]++}function u(d,g){let b=0,x=d.length;for(;b<x&&d[b]<g*.55;)b++;for(;x>b&&d[x-1]<g*.55;)x--;return[b,x]}const[f,h]=u(l,n),[p,m]=u(i,o);if(h-f<9||m-p<9||(h-f)*(m-p)<170)return null;let v=0;t.u+=(f+h-o)/2,t.v+=(p+m-n)/2,t.w=h-f,t.d=m-p;for(const d of e){const g=d%Lt+.5,b=Math.floor(d/Lt)+.5;Math.abs(g*a+b*s-t.u)<=t.w/2&&Math.abs(b*a-g*s-t.v)<=t.d/2&&v++}return v<.89*t.w*t.d||v<.9*e.length?null:t}function Yh(e,t=[0,0]){if(e?.length!==4*Lt*Lt)return[];const o=new Uint8Array(Lt*Lt),n=[];for(let a=0;a<o.length;a++){const s=a*4,r=e[s],c=e[s+1],l=e[s+2];e[s+3]===255&&r>=122&&c>=135&&l>=135&&c>=r-8&&l>=c-12&&l-r<65&&(o[a]=1)}for(let a=0;a<o.length;a++){let m=function(y,M){const[L,w]=p(y,M);if(L<0||w<0||L>=Lt||w>=Lt)return NaN;const S=(Math.floor(w)*Lt+Math.floor(L))*4;return e[S+3]===255?(e[S]+e[S+1]+e[S+2])/3:NaN};if(!o[a])continue;o[a]=0;const s=[a];for(let y=0;y<s.length;y++){const M=s[y];for(const L of[M-Lt,M+Lt,M-1,M+1])!o[L]||Math.abs(M%Lt-L%Lt)>1||(o[L]=0,s.push(L))}const r=Xh(s);if(!r)continue;const{c,s:l,w:i,d:u,u:f,v:h}=r,p=(y,M)=>[(f+y)*c-(h+M)*l,(f+y)*l+(h+M)*c];let v=0,d=0;for(const y of[-1,1])for(const M of[!0,!1]){let L=0,w=0;for(let S=-5;S<=5;S++){const k=z=>M?m(y*(i/2+z),u*S/13):m(i*S/13,y*(u/2+z)),C=k(-2),A=k(2);C-A>30&&L++,A<90&&C-A>55&&w++}L>=8&&v++,w>=7&&d++}if(v<3||!d)continue;const g=(y,M)=>{const[L,w]=p(y,M);return[t[0]+L-Lt/2,t[1]+Lt/2-w]},b=(i-1)/2,x=(u-1)/2;n.push({area:s.length,points:[g(-b,-x),g(b,-x),g(b,x),g(-b,x)],c,s:l,l:b,h:x,centre:g(0,0)})}return n}function qh(e,t,o){const n=[],a=[...t.full?.buildings||t.buildings,...t.extra||[],...(t.land||[]).filter(s=>["water","wood","field","park"].includes(s.kind)),...t.parking||[],...t.forestLots||[]];for(const{area:s,points:r,c,s:l,l:i,h:u,centre:[f,h]}of e){if(Math.hypot(f-o[0],h-o[1])>85||4*i*u<180||!t.buildings.some(d=>d.industrial===!0&&d.points?.length&&nt(d,[f,h],!0)<6400))continue;const p=([d,g])=>[(d-f)*c-(g-h)*l,(d-f)*l+(g-h)*c];if(a.some(d=>d.points?.length&&Io(d.points.map(p),i*2,u*2))||(t.full?.roads||t.roads).some(d=>{const g=oa(d)+.5;return d.points.some((b,x)=>x&&ra(p(d.points[x-1]),p(b),i+g,u+g))}))continue;const m=Nc(r,[],s);if(m<=3)continue;const v={points:r,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:m,floors:1};if(n.push(v),a.push(v),n.length===3)break}return n}function Kh(e,t,o){if(!e?.texture?.image||typeof document>"u"||!t.buildings.some(a=>a.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=Lt;const a=n.getContext("2d",{willReadFrequently:!0}),{west:s,north:r,east:c,south:l}=e;a.drawImage(e.texture.image,s-o[0]+Lt/2,o[1]-r+Lt/2,c-s,r-l);const i=Yh(a.getImageData(0,0,Lt,Lt).data,o);return qh(i,t,o)}catch{return[]}finally{n.width=n.height=0}}function hi(e){const t=e.points.map(n=>n[0]),o=e.points.map(n=>n[1]);return{block:e,x0:Math.min(...t),x1:Math.max(...t),y0:Math.min(...o),y1:Math.max(...o),area:Math.abs(cn(e.points))/2}}function $h(e,t){const o=e.filter(a=>a.publicData&&a.useGroup==="factory"&&a.explicitHeight&&a.height>0&&a.floors>0&&!a.holes?.length&&a.points?.length>=3).map(hi),n=new Set;if(!o.length)return n;for(const a of e){if(!a.publicData||a.useGroup!=="unknown"||!a.estimated||a.explicitHeight||a.registryHeight||a.landmark||a.sign||a.holes?.length||!a.points||a.points.length<3||a.height!==3*a.floors)continue;const s=hi(a);if(!(s.area>0))continue;let r=null;for(const c of o){if(a.floors!==c.block.floors||a.height>=c.block.height||s.x1<=c.x0||c.x1<=s.x0||s.y1<=c.y0||c.y1<=s.y0)continue;const l=Math.min(s.area,c.area),i=Math.max(s.area,c.area);if(!(l<.65*i))try{const f=la.intersection([a.points],[c.block.points]).reduce((h,[p,...m])=>h+Math.abs(cn(p))/2-m.reduce((v,d)=>v+Math.abs(cn(d))/2,0),0);if(f<.85*s.area||f<.65*c.area)continue;if(r){r=null;break}r=c.block}catch{r=null;break}}r&&t(r)&&n.add(a)}return n}function Ul(e,t,o,n=!1){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const a=(f,h)=>Math.hypot(f[0]-h[0],f[1]-h[1]),s=e.map((f,h)=>a(f,e[(h+1)%4]));if(Math.min(...s)<3)return null;const r=n&&t===10,c=r?Math.sin(Math.PI/18):.08;for(let f=0;f<4;f++){if(r&&s[f]>1.25*s[(f+2)%4])return null;const[h,p]=e[f],m=e[(f+1)%4],v=e[(f+3)%4];if(Math.abs((m[0]-h)*(v[0]-h)+(m[1]-p)*(v[1]-p))>c*s[f]*s[(f+3)%4])return null}const l=s[0]<s[1]?0:1,i=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,u=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:l,rise:Math.min(i,o*(t>=9?.3:.28),s[l]*u)}}function La(e,t,o){let n=!1;for(let a=0,s=e.length-1;a<e.length;s=a++){const[r,c]=e[a],[l,i]=e[s];c>o!=i>o&&t<(l-r)*(o-c)/(i-c)+r&&(n=!n)}return n}function Jh(e,t,o,n){const a=(n?.[0]||0)*255,s=(n?.[1]||0)*255;return[e,Math.max(0,Math.min(255,t-a)),Math.max(0,Math.min(255,o-(a-s)))]}function Cs(e){if(!e.length)return 0;const t=e.slice().sort((n,a)=>n-a),o=t.length>>1;return t.length%2?t[o]:(t[o-1]+t[o])/2}function di(e){if(e.length<5)return e;const t=e.map(a=>a.l).sort((a,s)=>a-s),o=t[Math.floor(t.length*.2)],n=e.filter(a=>a.l>=o);return n.length>=5?n:e}function pi(e){return new mt().setRGB(Cs(e.map(t=>t.r))/255,Cs(e.map(t=>t.g))/255,Cs(e.map(t=>t.b))/255,"srgb")}function ed(e,t,o,n,a){if(!La(e,o,n)||t.some(s=>La(s,o,n)))return 0;if(!(a>0))return 2;for(const[s,r]of[[a,0],[-a,0],[0,a],[0,-a]])if(!La(e,o+s,n+r)||t.some(c=>La(c,o+s,n+r)))return 1;return 2}function td({points:e,holes:t=[]},o,n=[0,0]){let a=1/0,s=-1/0,r=1/0,c=-1/0;for(const[S,k]of e)a=Math.min(a,S),s=Math.max(s,S),r=Math.min(r,k),c=Math.max(c,k);const l=Math.min(Math.max(s-a,0),Math.max(c-r,0)),i=Math.min(1.2,Math.max(.35,l*.12)),u=[],f=[],h=[];let p=0,m=0,v=0,d=0,g=0,b=0,x=0,y=0,M;for(let S=1;S<8;S++)for(let k=1;k<8;k++){const C=a+(s-a)*S/8,A=r+(c-r)*k/8,z=ed(e,t,C,A,i);if(!z)continue;p++;const P=S>=3&&S<=5&&k>=3&&k<=5;P&&m++;const H=o(C,A);if(!H)continue;const[B,U,N]=Jh(H[0],H[1],H[2],n),F={r:B,g:U,b:N,l:.2126*B+.7152*U+.0722*N};if(U>B*1.2&&U>N*1.2){P&&v++,d++,g+=B,b+=U,x+=N,y+=B*B+U*U+N*N,h.push(F),ArrayBuffer.isView(H)&&(M??=new Map,M.has(H.buffer)||M.set(H.buffer,new Set),M.get(H.buffer).add(H.byteOffset));continue}(z===2?u:f).push(F)}if(d>=16&&d>=.82*p&&m>=4&&v>=.75*m&&(!M||[...M.values()].some(S=>S.size>=12))){const S=g/d,k=b/d,C=x/d;if(y/d-S*S-k*k-C*C<=432)return pi(di(h))}const L=u.length>=5?u:u.concat(f),w=di(L);return w.length<5?null:pi(w)}function mi(e){if(!e)return null;try{return nd(e)}catch{return null}}function nd({texture:e,west:t,east:o,north:n,south:a}){const s=document.createElement("canvas");s.width=s.height=512;const r=s.getContext("2d",{willReadFrequently:!0});r.drawImage(e.image,0,0,512,512);const c=r.getImageData(0,0,512,512).data;return s.width=s.height=0,(l,i)=>{const u=Math.floor((l-t)*512/(o-t)),f=Math.floor((n-i)*512/(n-a)),h=(u+f*512)*4;return u>=0&&u<512&&f>=0&&f<512&&c[h+3]===255?c.subarray(h,h+3):null}}function od(e,t,o=[0,0]){let n;if(t){const a=mi(t.near),s=mi(t.far);(a||s)&&(n=(r,c)=>a?.(r,c)??s?.(r,c))}for(const a of e){if(a.far){ad(a);continue}const s=a.mesh.geometry.attributes.color;for(const r of a.parts){if(!r.roof)continue;const{block:c,end:l,original:i}=r.roof,u=n&&td(c,n,o),f=u?i.clone().lerp(u,.87):i;for(let h=r.start;h<l;h++)s.setXYZ(h,f.r,f.g,f.b);for(const{start:h,end:p,original:m}of r.roof.trim||[]){const v=u?f.clone().multiplyScalar(.9):m;for(let d=h;d<p;d++)s.setXYZ(d,v.r,v.g,v.b)}}s.needsUpdate=!0}}function ad(e){const t=e.mesh?.geometry,o=t?.attributes?.color,n=t?.attributes?.position;if(!o||!n||o.count!==n.count)return;t.userData.skylineBase||(t.userData.skylineBase=Float32Array.from(o.array));const a=t.userData.skylineBase;for(let s=0;s<o.count;s++){const[r,c,l]=Ac(a[s*3],a[s*3+1],a[s*3+2],n.getX(s),n.getZ(s));o.setXYZ(s,r,c,l)}o.needsUpdate=!0}function sd([e,t,o,n],a,s,r){const c=(m,v)=>Math.hypot(v[0]-m[0],v[2]-m[2]),l=(c(e,t)+c(n,o))/2,i=Math.min(8,Math.max(1,Math.round(l/7))),u=Math.max(1,Math.round((c(e,n)+c(t,o))/3)),f=8,h=(m,v,d,g,b)=>[m[0]+d*(v[0]-m[0]),m[1]+g,m[2]+d*(v[2]-m[2]),b,d*i,-3,m[6]],p=[];for(let m=0;m<i;m++){const v=(m+.5)/i,d=h(e,t,v,0,0),g=h(n,o,v,0,u);let b,x;for(let y=0;y<=f;y++){const M=(m+y/f)/i,L=a*(1-(2*y/f-1)**2),w=h(e,t,M,L,0),S=h(n,o,M,L,u);y&&(s(b,w,S,x),p.push([b,d,w],[x,S,g])),b=w,x=S}}r(p)}function rd(e,t,o,n){const a=[],s=new Set;if(!t?.length)return s;for(const r of e){const c=r.points;if(!r.roofFallback||r.roof!=="flat"||!r.estimated||r.useGroup!=="unknown"||r.registryHeight||r.explicitHeight||r.height>4||c?.length!==4||n?.has(r))continue;const l=Ul(c,at.greenhouse,r.height,!0);if(!l)continue;const[i,u]=c[l.i],[f,h]=c[(l.i+1)%4],[p,m]=c[(l.i+3)%4],[v,d]=c[(l.i+2)%4],g=(Math.hypot(f-i,h-u)+Math.hypot(v-p,d-m))/2,b=(p-i+v-f)/2,x=(m-u+d-h)/2,y=Math.hypot(b,x);if(g<4||g>10||y<16||y<2.8*g||o?.some(w=>c.some(S=>nt(w,S,!0)===0))||tl(r,r.height,t)!==at.barn)continue;const[M,L]=c.reduce(([w,S],[k,C])=>[w+k/4,S+C/4],[0,0]);a.push({block:r,cx:M,cy:L,w:g,l:y,dx:b/y,dy:x/y})}for(const r of a){let c,l;for(const i of a){if(i===r||Math.abs(r.dx*i.dy-r.dy*i.dx)>.09||Math.abs(i.w-r.w)>.2*r.w||Math.abs(i.l-r.l)>.15*r.l)continue;const u=i.cx-r.cx,f=i.cy-r.cy,h=u*r.dy-f*r.dx,p=Math.abs(h)-(i.w+r.w)/2;p<-.1||p>4||Math.abs(u*r.dx+f*r.dy)>.15*r.l||(h<0?c=i:l=i)}if(c&&l)for(const i of[c,r,l])s.add(i.block)}return s}function id(e,t){let o=1/0,n;for(let a=0;a<e.length;a++){const s=e.at(a-1),r=e[a],c=r[0]-s[0],l=r[1]-s[1],i=Math.hypot(c,l);if(i<3)continue;const u=-l/i,f=c/i,h=(s[0]+r[0])/2,p=(s[1]+r[1])/2,m=v=>{v<o&&(o=v,n={a:s,b:r,i:a,x:h,z:p,nx:u,nz:f,width:i})};m(200-Math.min(i,100));for(const[v,d,g,b,x]of t){if(Math.abs(h-v)>80+Math.abs(g)||Math.abs(p-d)>80+Math.abs(b))continue;const y=Math.min(1,Math.max(0,((h-v)*g+(p-d)*b)*x)),M=v+y*g-h,L=d+y*b-p,w=Math.hypot(M,L),S=(u*M+f*L)/w;w<70&&S>.45&&m(w+14*(1-S)-Math.min(20,i)*.28)}}return n}function ld(e,t){const o=[];for(const n of e){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const a=n.points.map(t);for(let s=1;s<a.length;s++){const[r,c]=a[s-1],l=a[s][0]-r,i=a[s][1]-c,u=l*l+i*i;if(u>.01&&o.push([r,c,l,i,1/u]),o.length>=1200)return o}}return o}function gi(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function cd({a:e,b:t,nx:o,nz:n,height:a,levels:s,base:r=0,owner:c,shops:l,project:i},u){const f=Math.hypot(t[0]-e[0],t[1]-e[1]),h=a/s;if(!Number.isInteger(s)||s<1||!Number.isFinite(h)||h<1.8||!(f>=1))return;const p=new Map;for(const m of l){const{name:v,kind:d,floor:g=1}=m;if(!Number.isInteger(g)||g<1||g>s||typeof v!="string"||!v.trim())continue;p.has(g)||p.set(g,new Map);let b=1/0;if(i&&m.point?.every(Number.isFinite)){const[x,y]=i(m.point);b=(x-e[0])*n-(y-e[1])*o}p.get(g).set(v,{name:v,kind:d,along:b})}for(const[m,v]of p){const d=m>1,g=.86*f/v.size;let b=0;const x=[...v.values()];i&&x.sort((y,M)=>y.along-M.along||y.name.localeCompare(M.name,"ko"));for(const{name:y,kind:M}of x){const L=d?null:W1(y,M),w=d?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,L?.height??.28*h)),S=r+(d?(m-.46)*h:Math.min(h-.19-w/2,.81*h)),k=.07+.86*(b+++.5)/v.size;u.push({profile:L,owner:c,name:y,kind:M,glass:d,nx:o,nz:n,y:S,h:w,w:g*.96,x:e[0]+(t[0]-e[0])*k+o*.065,z:e[1]+(t[1]-e[1])*k+n*.065})}}}function fd(e,{profile:t,name:o,kind:n,glass:a,w:s,h:r},c,l,i,u){if(e.save(),e.translate(c,l),e.scale(i/s,u/r),t){G1(e,t,s,r),e.restore();return}const f=!a&&/pharmacy|약국/.test(n)&&s>2*r?r:0;a||(e.fillStyle=gi(n),e.fillRect(0,0,s,r),e.fillStyle="#ffffff25",e.fillRect(0,0,s,.06*r),f&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,f,r),e.font="bold "+.75*r+"px sans-serif",e.fillStyle=gi(n),e.fillText("약",f/2,r/2)));const h=(s-f)*.89,p=(s+f)/2;e.font="bold "+.68*r+"px sans-serif",e.fillStyle="#ffffff",a&&(e.lineWidth=r*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(o,p,r/2,h)),e.fillText(o,p,r/2,h),e.restore()}const ka=()=>{};function ud(e,t){if(!globalThis.document||!t?.length)return ka;const o=[];for(const x of t)x.shops?.length&&cd(x,o);if(!o.length)return ka;const n=document.createElement("canvas"),a=Math.ceil(Math.sqrt(o.length/6)),s=Math.ceil(o.length/a),r=Math.min(768,Math.floor(2048/a)),c=Math.min(128,Math.floor(2048/s));if(c<10)return ka;n.width=a*r,n.height=s*c;const l=n.getContext("2d");if(!l)return ka;l.textAlign="center",l.textBaseline="middle";const i=[],u=[],f=[];o.forEach((x,y)=>{const{x:M,y:L,z:w,nx:S,nz:k,w:C,h:A}=x,z=y%a*r+3,P=Math.floor(y/a)*c+3;fd(l,x,z,P,r-6,c-6);for(const[B,U]of[[0,0],[1,0],[1,1],[0,1]]){const N=(B-.5)*C;i.push(M+k*N,L+(U-.5)*A,w-S*N),u.push((z+(e.scale.x<0?1-B:B)*(r-6))/n.width,1-(P+(1-U)*(c-6))/n.height)}const H=y*4;f.push(H,H+1,H+2,H,H+2,H+3)});const h=new $t;h.setAttribute("position",new yt(i,3)),h.setAttribute("uv",new yt(u,2)),h.setIndex(f);const p=new ia(n);p.colorSpace=Tn,p.anisotropy=4;const m=new ar({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),v=new Qt(h,m);v.name="지도 상호 · 간판과 유리 글자",v.userData.siteBackdrop=v.userData.__noGtao=!0,e.add(v);let d=!1;function g(){if(d)return;let x=0;const y=h.index;for(let M=0;M<o.length;M++)o[M].owner?.mesh?.visible!==!1&&(y.array.set(f.slice(M*6,M*6+6),x),x+=6);y.needsUpdate=!0,h.setDrawRange(0,x),v.visible=x>0}g();function b(){d||(d=!0,e.remove(v),h.dispose(),m.dispose(),p.dispose())}return b.sync=g,b}function hd(e,t,o,n,a,s,r){const c=a-o,l=r-n;let[i,u]=e.at(-1);for(const[f,h]of e){const p=f-i,m=h-u,v=c*m-l*p;if(Math.abs(v)>1e-8){const d=((i-o)*m-(u-n)*p)/v;if(d>0&&d<1&&1.2+d*(s-1.2)<t+.25){const g=((i-o)*l-(u-n)*c)/v;if(g>=0&&g<=1)return!0}}i=f,u=h}return!1}function vi({mesh:e,parts:t},o,n,a,s,r){let c=!1,l=0;for(const h of t){const p=r||!o.some(([m,v])=>h.rings.some(d=>hd(d,h.H,m,v,n,a,s)));p&&l++,h.mesh.visible!==p&&(h.mesh.visible=p,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const i=e.geometry;if(l===t.length&&!i.index)return!0;if(!i.index){const h=i.attributes.position.count,p=h<65535?new Uint16Array(h):new Uint32Array(h);i.setIndex(new ko(p,1).setUsage(yc))}const u=i.index;let f=0;for(const h of t)if(h.mesh.visible)for(let p=h.start;p<h.end;p++)u.array[f++]=p;return u.needsUpdate=!0,i.setDrawRange(0,f),!0}const xi=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function dd(e){const t=new Map,o=[];function n(a,s,r){const c=a,l=s==="ipark2021";if(t.has(c))return t.get(c);const i=document.createElement("canvas"),u=s==="raemian2021"?384:128;i.width=l?u:512,i.height=l?512:u;const f=i.getContext("2d");if(!f)return;f.translate(i.width/2,i.height/2),l&&f.rotate(Math.PI/2),f.textAlign="center",f.textBaseline="middle",f.fillStyle="#25313a",f.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,f.measureText(a).width));f.font="bold "+h+"px sans-serif",f.fillText(a,0,0);const p=new ia(i);p.colorSpace=Tn,p.anisotropy=4;const m=new ar({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,m),xi.has(s)&&globalThis.Image){const v=new Image;v.onload=()=>{if(!t.has(c))return;const d=s==="ipark2021"?500/v.naturalWidth:1.14,g=v.naturalWidth*d,b=v.naturalHeight*d;if(f.clearRect(-256,-u/2,512,u),f.drawImage(v,-g/2,-b/2,g,b),l){const x=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>x,m.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+x)},m.needsUpdate=!0}m.userData.mark=s,p.needsUpdate=!0,e?.()},v.src=xi.get(s),m.addEventListener("dispose",()=>{v.onload=null})}return m}return{add(a,s,r,c,l,i,u,f,h){if(!globalThis.document||!r)return;const p=Math.hypot(i,u);if(Us(p)<6)return;const m=h?.mark,v=n(r,m,h?.inverse);if(!v)return;const d=m==="ipark2021"?4:m==="raemian2021"?.75:.25,g=.5+(h?.stripe??.24)*.5,b=f*(h?.signHeight??.78),x=Math.min(p*(2-2*g-.09),d===4?2.3:m?7.6:9.6,(f-b-.55)*2/d);if(x<=0)return;const y=new Qt(new To(x,x*d),v);y.name="단지 외벽 · "+r,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(c+i*g-u*.07/p,b+(s.base||0),l+u*g+i*.07/p),y.rotation.y=-Math.atan2(u,i),y.scale.x=-1,o.push({owner:s,mesh:y}),a.add(y)},show(a){for(const{mesh:s,owner:r}of o)s.visible=r.mesh.visible;for(const s of t.values())s.opacity=a?.48:.95},dispose(){for(const a of t.values())a.map.dispose(),a.dispose();t.clear()}}}const pd=900,Ca=.72,bi=12;function md(e){const t=e.length,o=e.map(([c,l],i)=>{const[u,f]=e[(i+1)%t],h=Math.hypot(u-c,f-l);return{x:c,z:l,l:h,dx:(u-c)/h,dz:(f-l)/h}});let n=1/0,a=1;const s=[];for(let c=0;c<t;c++){const l=o.at(c-1),i=o[c],u=1+l.dx*i.dx+l.dz*i.dz;if(u<.22)return null;const f=(l.dz+i.dz)/u,h=-(l.dx+i.dx)/u;a=Math.max(a,Math.hypot(f,h)),s.push([f,h]);for(const p of o){if(p===l||p===i)continue;const m=i.x-p.x,v=i.z-p.z,d=Math.max(0,Math.min(p.l,m*p.dx+v*p.dz));n=Math.min(n,Math.hypot(m-d*p.dx,v-d*p.dz))}}const r=Math.min(.26,.41*n/a);return r>=.075?{edges:o,inner:s.map(([c,l],i)=>[o[i].x+r*c,o[i].z+r*l])}:null}function gd(e){const t=e.reduce((r,c)=>r+c.x,0)/e.length,o=e.reduce((r,c)=>r+c.z,0)/e.length;let n=null,a=-1/0;function s(r,c){let l=!1,i=1/0;for(const f of e){const h=r-f.x,p=c-f.z,m=Math.max(0,Math.min(f.l,h*f.dx+p*f.dz));i=Math.min(i,Math.hypot(h-m*f.dx,p-m*f.dz)),f.z>c!=f.z+f.dz*f.l>c&&h<p*f.dx/f.dz&&(l=!l)}const u=Math.min(i,6)-.06*Math.hypot(r-t,c-o);l&&i>4.16&&u>a+1e-6&&(a=u,n=[r,c])}s(t,o);for(const r of e)r.l>7&&s(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return n}function vd({ring:e,H:t,U:o,V:n,shell:a,roof:s,quad:r,budget:c}){const l=e.length,i=2*l;if(l>36||i>c)return null;const u=md(e);if(!u)return null;const{inner:f,edges:h}=u,p=s.clone().multiplyScalar(.52),m=a.clone().multiplyScalar(1.09),v=([S,k])=>{const C=S-e[0][0],A=k-e[0][1];return[S,t+Ca,k,(C*o+A*n)/4,(-C*n+A*o)/4,-1]},d=([S,k],C)=>[S,t+C,k];for(let S=0,k=l-1;S<l;k=S++)r(v(e[k]),v(e[S]),v(f[S]),v(f[k]),m),r(d(f[S],0),d(f[k],0),d(f[k],Ca),d(f[S],Ca),p);const g={rise:Ca,quads:i};if(t<24||c-i<bi)return g;const b=gd(h);if(!b)return g;const x=(S,k,C,A=!1)=>[b[0]+S*o-k*n,t+C,b[1]+S*n+k*o,S/3,k/3,A?-1:0],y=(S,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,z])=>x(A*(2.45+k),z*(1.65+k),S,C)),M=y(.035,0),L=y(1.93,0),w=y(2.12,.09);r(...y(.035,.29),p);for(let S=0,k=3;S<4;k=S++)r(M[k],M[S],L[S],L[k],a),r(L[k],L[S],w[S],w[k],p);r(...y(2.12,.09,!0),m);for(const S of[-1.68,1.68])r(x(-1.5,S,.93),x(-.1,S,.93),x(-.1,S,1.52),x(-1.5,S,1.52),p);return g.quads+=bi,g}const jl=new Set(["trunk","primary","secondary","tertiary"]),xd=new Set(["minor","residential","unclassified","service"]),bd=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),yd=new Set(["school","university","college","kindergarten","civic","government","public"]),Md=new Set(["school","kindergarten","hospital","civic"]),wd=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,os=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Kn=e=>!!e&&e!=="no"&&e!=="0",as=e=>Kn(e.bridge)||Kn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Sd(e){const t=jl.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Kn(e.motorroad);return(t||xd.has(e.roadClass))&&!Kn(e.ramp)&&!Kn(e.motorroad)&&!as(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function yi(e){return!e?.roadClass||Kn(e.ramp)||Kn(e.motorroad)||as(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!jl.has(e.roadClass)?!1:cr(e).centerline}function Ld(e){return bd.has(e?.roadClass)&&!Kn(e.ramp)&&!Kn(e.motorroad)&&!as(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function kd(e,t){const o=e?.points;if(![1,2,3].includes(e?.kind)||as(e)||!Array.isArray(o)||o.length<2||o.length>48||!o.every(os))return;const n=o.map(t),[a,s]=n[0],[r,c]=n.at(-1),l=Math.hypot(r-a,c-s);if(!Number.isFinite(l)||l<2||l>74)return;const i=(r-a)/l,u=(c-s)/l;let f=0;for(const[h,p]of n){const m=(h-a)*i+(p-s)*u;if(m<f-.06||Math.abs((h-a)*u-(p-s)*i)>.62)return;f=m}return{x:a,z:s,dx:i,dz:u,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Js(e,t,o=Sd){const n=[];for(const a of e.roads){if(!a||!o(a)||!Array.isArray(a.points)||a.points.length<2)continue;if(n.length+a.points.length>6144)return[];if(!a.points.every(os))continue;const s=a.points.map(t),r=a.width/2,c=ll(s,r+.45),l=[];let i=0;for(let u=1;u<s.length;u++){const[f,h]=s[u-1],[p,m]=s[u],v=Math.hypot(p-f,m-h);if(!Number.isFinite(v)||v<.01)continue;const d=(p-f)/v,g=(m-h)/v,b={x:f,z:h,dx:d,dz:g,len:v,start:i,r,line:a,edges:l,p:c[u-1],q:c[u]};l.push(b),n.push(b),i+=v}}return n}function Cd(e,t){const o=[];for(const n of t){const a=n.dz*e.dx-n.dx*e.dz;if(Math.abs(a)<.86)continue;const s=e.x-n.x,r=e.z-n.z,c=(r*e.dx-s*e.dz)/a;if(c<-.001||c>n.len+.001)continue;const l=(r*n.dx-s*n.dz)/a,i=l*Math.abs(a),u=(e.length-l)*Math.abs(a);if(Math.min(i,u)<n.r*.48)continue;const f=n.start+Math.max(0,Math.min(c,n.len));if(o.some(v=>v.e.line===n.line&&Math.abs(v.at-f)<.01))continue;if(o.length>=4)return[];const h=n.r-.42,p=-Math.min(h,(a>0?i:u)-.12),m=Math.min(h,(a>0?u:i)-.12);m-p<2||o.push({e:n,at:f,s:l,lo:p,hi:m,skew:(n.dx*e.dx+n.dz*e.dz)/a})}return o.sort((n,a)=>n.s-a.s),o.some((n,a)=>a&&n.s-o[a-1].s<n.e.r+o[a-1].e.r-.1)?[]:o}function Il(e,{e:t,at:o,lo:n,hi:a,skew:s},r,c,l){const i=Math.min(e.half,t.r*.88),u=e.kind===1?[[-i,-i+.14],[i-.14,i]]:e.kind===3?[[-i,-.16],[.16,i]]:[[-i,i]],f=e.kind===1?1:Math.max(3,Math.round((a-n)/.92)),h=(a-n)/f,p=e.kind===1?0:.245*h,m=[];let v=1/0,d=-1/0;for(let g=0;g<f;g++){const b=n+g*h+p,x=n+(g+1)*h-p,y=o+(b+x)*s*.5,M=e.kind===1?(x-b)*s*.5:0;for(const[L,w]of u){const S=y+L,k=y+w,C=S-Math.abs(M),A=k+Math.abs(M);if(v=Math.min(v,C),d=Math.max(d,A),C<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const z of t.edges){if(z.start>=A)break;if(z.start+z.len<=C)continue;if(z.dx*t.dx+z.dz*t.dz<.955||m.length>=l)return;const P=(B,U)=>{const N=Math.min(1,Math.max(0,(B-z.start)/z.len)),F=(z.p?.[0]??z.dz)*(1-N)+(z.q?.[0]??z.dz)*N,E=(z.p?.[1]??-z.dx)*(1-N)+(z.q?.[1]??-z.dx)*N;return[z.x+z.dx*z.len*N+U*F,.132,z.z+z.dz*z.len*N+U*E]},H=[P(S+M,x),P(S-M,b),P(k-M,b),P(k+M,x)];if(![0,2].some(B=>H.every(U=>U[B]>(B===0?r:c)/2+.35)||H.every(U=>U[B]<-(B===0?r:c)/2-.35)))return;m.push(H)}}}return m.length?{pieces:m,start:v,end:d}:null}function As(e,t,o){const n=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(o-e.z)*e.dz));return(e.x+e.dx*n-t)**2+(e.z+e.dz*n-o)**2}function Mi(e,t){if(!Array.isArray(e)||e.length<3||!e.every(os))return null;let o=0,n=0;for(const a of e){const[s,r]=t(a);o+=s,n+=r}return[o/e.length,n/e.length]}function Ad(e,t,o,n,a,s,r,c,l){const i=Js(e,t,yi);if(!i.length||r.length>=c)return;const u=Js(e,t,Ld),f=new Map;for(const b of i)f.has(b.line)||f.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...f.values()];function p(b,x,y){if(r.length>=c||x<2.4||x>b.total-2.4)return!1;const M=a.get(b.line)||[];if(M.some(([D,I])=>x>D-y&&x<I+y))return!1;const L=b.edges.find(D=>x>=D.start&&x<=D.start+D.len);if(!L||L.r<2.75)return!1;const w=x-L.start,S=L.x+L.dx*w,k=L.z+L.dz*w;if(l.some(D=>{const I=Math.hypot(D[0]-S,D[1]-k),ne=D.length>=4?Math.abs(D[2]*L.dx+D[3]*L.dz)>.7:!0;return I<(ne?10.5:4.8)}))return!1;const C=-L.dz,A=L.dx,z=L.r+1.2,P=S-C*z,H=k-A*z,B=S+C*z,U=k+A*z;if(ra([P,H],[B,U],o/2+.45,n/2+.45))return!1;for(const D of u){if(D.line===b.line)continue;const I=(D.r+1.05)**2;if(As(D,S,k)<I||As(D,S-C*(L.r*.7),k-A*(L.r*.7))<I||As(D,S+C*(L.r*.7),k+A*(L.r*.7))<I)return!1}const N={x:P,z:H,dx:C,dz:A,length:z*2,kind:2,half:1.65},F=L.r-.42;if(F*2<2)return!1;const E={e:L,at:x,s:z,lo:-F,hi:F,skew:0},j=Il(N,E,o,n,c-r.length);return!j||M.some(([D,I])=>D<j.end+.1&&I>j.start-.1)?!1:(M.push([j.start-.1,j.end+.1]),a.set(b.line,M),l.push([S,k,L.dx,L.dz]),s&&qi(s,N,E),r.push(...j.pieces),!0)}function m(b,x,y){let M=1/0,L=0;for(const w of b.edges){const S=Math.max(0,Math.min(w.len,(x-w.x)*w.dx+(y-w.z)*w.dz)),k=(w.x+w.dx*S-x)**2+(w.z+w.dz*S-y)**2;k<M&&(M=k,L=w.start+S)}return{dist:Math.sqrt(M),station:L}}const v=[];for(const b of[...e.buildings||[],...e.extra||[]]){if(!yd.has(b?.building))continue;const x=Mi(b.points,t);x&&v.push(x)}for(const b of e.places||[])os(b?.point)&&(b.category?Md.has(b.category):wd.test(String(b.name||"").trim()))&&v.push(t(b.point));v.sort((b,x)=>b[0]*b[0]+b[1]*b[1]-x[0]*x[0]-x[1]*x[1]);for(const[b,x]of v){if(r.length>=c)break;let y=null,M=null;for(const L of h){const w=m(L,b,x);w.dist<=48&&(!M||w.dist<M.dist)&&(y=L,M=w)}if(y){for(const L of[0,-5.5,5.5,-11,11])if(p(y,M.station+L,26))break}}const d=[];for(const b of h)for(const x of b.edges)for(const y of u){if(y.line===b.line||!yi(y.line))continue;const M=x.dx*y.dz-x.dz*y.dx,L=Math.abs(M);if(L<.34)continue;const w=y.x-x.x,S=y.z-x.z,k=(w*y.dz-S*y.dx)/M,C=(w*x.dz-S*x.dx)/M;if(k<-y.r*.85||k>x.len+y.r*.85||C<-x.r*.85||C>y.len+x.r*.85)continue;const A=x.start+Math.max(0,Math.min(x.len,k)),z=x.x+x.dx*Math.max(0,Math.min(x.len,k)),P=x.z+x.dz*Math.max(0,Math.min(x.len,k));if(d.some(j=>j.chain===b&&Math.abs(j.at-A)<22))continue;const H=Math.abs(x.dx*y.dx+x.dz*y.dz),B=(y.r+x.r*H)/L+3.4,U=y.start+C,N=y.edges.at(-1).start+y.edges.at(-1).len-U,F=U>x.r+8&&N>x.r+8&&y.edges.every(j=>j.start+j.len<=U-x.r-8||j.start>=U+x.r+8||y.dx*j.dx+y.dz*j.dz>.995),E=x.r>=4.25&&y.r>=3.75&&A>B+8&&b.total-A>B+8&&F;d.push({chain:b,at:A,ix:z,iz:P,setback:B,fourWay:E,d2:z*z+P*P})}d.sort((b,x)=>b.d2-x.d2);for(const b of d){if(r.length>=c)break;const x=[b.at-b.setback,b.at+b.setback].map(M=>{const L=b.chain.edges.find(k=>M>=k.start&&M<=k.start+k.len),w=L?L.x+L.dx*(M-L.start):b.ix,S=L?L.z+L.dz*(M-L.start):b.iz;return{st:M,d2:w*w+S*S}}).sort((M,L)=>M.d2-L.d2);let y=0;for(const{st:M}of x)if(p(b.chain,M,24)&&(y++,!b.fourWay||y>=2))break}const g=[];for(const b of e.buildings||[]){if(!b||b.industrial)continue;const x=Mi(b.points,t);x&&h.some(y=>m(y,x[0],x[1]).dist<=45)&&g.push(x)}if(g.length>=5){const b=new Uint8Array(g.length),x=[];for(let y=0;y<g.length;y++){if(b[y])continue;const M=[g[y]];b[y]=1;for(let L=y+1;L<g.length;L++)!b[L]&&Math.hypot(g[L][0]-g[y][0],g[L][1]-g[y][1])<=38&&(b[L]=1,M.push(g[L]));if(M.length>=5){const L=M.reduce((S,k)=>S+k[0],0)/M.length,w=M.reduce((S,k)=>S+k[1],0)/M.length;x.push([L,w])}}x.sort((y,M)=>y[0]*y[0]+y[1]*y[1]-M[0]*M[0]-M[1]*M[1]);for(const[y,M]of x){if(r.length>=c)break;let L=null,w=null;for(const S of h){const k=m(S,y,M);k.dist<=45&&(!w||k.dist<w.dist)&&(L=S,w=k)}if(L){for(const S of[0,-6,6,-12,12])if(p(L,w.station+S,38))break}}}}function zd(e,t,o,n,a=new Map,s){if(!e?.roads?.length)return[];const r=globalThis.window?.__neoMemTier?176:416,c=[],l=new Map,i=[];if(Array.isArray(e.crossings)&&e.crossings.length){const u=Js(e,t);if(u.length){let f=18e4;const h=new Map;for(const m of e.crossings){const v=kd(m,t);if(!v)continue;const d=v.x+v.dx*v.length,g=v.z+v.dz*v.length;if(ra([v.x,v.z],[d,g],o/2+.35,n/2+.35))continue;const b=[v.x.toFixed(3)+","+v.z.toFixed(3),d.toFixed(3)+","+g.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=v.kind||(v.distance=Math.hypot(v.x+d,v.z+g)/2,h.set(b,v))}const p=[...h.values()].sort((m,v)=>m.distance-v.distance||v.kind-m.kind);for(const m of p.slice(0,192)){if((f-=u.length)<0||c.length>=r)break;for(const v of Cd(m,u)){const d=v.e.line,g=l.get(d)||[];if((f-=v.e.edges.length*(m.kind===1?2:Math.ceil(v.e.r*2.3)*(m.kind===3?2:1)))<0)break;const b=Il(m,v,o,n,r-c.length);if(!b||g.some(([y,M])=>y<b.end+.1&&M>b.start-.1))continue;g.push([b.start-.1,b.end+.1]),l.set(d,g);const x=v.at-v.e.start;i.push([v.e.x+v.e.dx*x,v.e.z+v.e.dz*x,v.e.dx,v.e.dz]),s&&qi(s,m,v),c.push(...b.pieces)}}}}Ad(e,t,o,n,l,s,c,r,i);for(const[u,f]of l)a.set(u,[...a.get(u)||[],...f].sort((h,p)=>h[0]-p[0]));return c}const Pd=new mt(5398890),Fd=new mt(12502728),zs=new mt(3752776),Aa=.12,Fo=.24,za=.31;function Rd(e,t,o,n,a,s=Pd){const r=[];for(const[h,p]of e){const m=r.at(-1);if(!m){r.push({x:h,z:p,along:0});continue}const v=h-m.x,d=p-m.z,g=Math.hypot(v,d);g<.01||(m.n=[d/g,-v/g],r.push({x:h,z:p,along:m.along+g}))}if(r.length<2)return;const c=r.at(-1).along,l=Math.min(1.5,c/3),i=[],u=[],f=t+.45;for(let h=0;h<r.length;h++){const p=r[h],m=r[h-1]?.n||p.n,v=p.n||m,d=m[0]*v[0]+m[1]*v[1];p.nx=d<-.5?v[0]:(m[0]+v[0])/(1+d),p.nz=d<-.5?v[1]:(m[1]+v[1])/(1+d),i.push([p.x-p.nx*t,p.z-p.nz*t]),u.push([p.x+p.nx*t,p.z+p.nz*t])}a.push({pts:i.concat(u.reverse()),H:Fo});for(let h=1;h<r.length;h++){const p=r[h-1],m=r[h],v=m.along-p.along,d=(b,x,y,M=0,L=0)=>{const w=(b-p.along)/v,S=Math.max(0,Math.min(1,b/l,(c-b)/l));return[p.x+(m.x-p.x)*w+x*(p.nx+(m.nx-p.nx)*w),y===0?0:Aa+(y-Aa)*S,p.z+(m.z-p.z)*w+x*(p.nz+(m.nz-p.nz)*w),x,b,M,L]},g=b=>n(d(b,-f,Aa),d(b,f,Aa),d(b,f,0),d(b,-f,0),zs);h===1&&g(0),h===r.length-1&&g(c);for(const[b,x,y]of il(o,p.along,v)){let M=p.along+b*v;const L=p.along+x*v;for(const w of[l,c-l,L])if(!(w<=M||w>L)){n(d(M,t,Fo,t,y),d(M,-t,Fo,t,y),d(w,-t,Fo,t,y),d(w,t,Fo,t,y),s);for(const S of[-1,1]){const k=(C,A,z,P,H)=>n(d(M,C*S,A),d(w,C*S,A),d(w,z*S,P),d(M,z*S,P),H);k(t,Fo,t+.12,za,zs),k(t+.12,za,f,za,Fd),k(f,za,f,0,zs)}M=w}}}}const wi=new WeakMap,Ut=32,Dt=1,Mt=2*Ut/Dt+1,Yt=(e,t,o=0)=>{const n=Math.sin(e*127.1+t*311.7+o*74.7)*43758.5453;return n-Math.floor(n)},ea=(e,t,o)=>e+(t-e)*o,vo=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));function ta(e,t,o){const n=Math.floor(e),a=Math.floor(t),s=vo(e-n),r=vo(t-a);return ea(ea(Yt(n,a,o),Yt(n+1,a,o),s),ea(Yt(n,a+1,o),Yt(n+1,a+1,o),s),r)}const Si=new Set(["construction","fill","brownfield","bare_ground","soil","dirt"]);function Ps(e,t,o=0){return e.filter(n=>n.points?.length>=(t?3:2)).map(n=>{let a=1/0,s=-1/0,r=1/0,c=-1/0;for(const[i,u]of n.points)a=Math.min(a,i),s=Math.max(s,i),r=Math.min(r,u),c=Math.max(c,u);const l=t?o:oa(n)+o;return{a:n,l:a-l,r:s+l,b:r-l,t:c+l,closed:t,m:l}})}function Li(e,t){const o=new Map;for(const n of e){const a=Math.max(Math.floor((t[0]-124)/12),Math.floor(n.l/12)),s=Math.min(Math.floor((t[0]+124)/12),Math.floor(n.r/12)),r=Math.max(Math.floor((t[1]-124)/12),Math.floor(n.b/12)),c=Math.min(Math.floor((t[1]+124)/12),Math.floor(n.t/12));for(let l=a;l<=s;l++)for(let i=r;i<=c;i++){const u=l+","+i;let f=o.get(u);f||o.set(u,f=[]),f.push(n)}}return(n,a)=>(o.get(Math.floor(n/12)+","+Math.floor(a/12))||[]).some(r=>n>=r.l&&n<=r.r&&a>=r.b&&a<=r.t&&nt(r.a,[n,a],r.closed)<=r.m*r.m)}function Fs(e,t,o){let n=0,a=0,s=0,r=255,c=0;if(!e?.rgba)return null;for(const[l,i]of[[0,0],[-.45,-.45],[.45,-.45],[-.45,.45],[.45,.45]]){const u=e?.at(t+l,o+i),f=e?.rgba;if(!(u>=0)||f[u+3]<250)continue;const h=f[u],p=f[u+1],m=f[u+2],v=.213*h+.715*p+.072*m;r=Math.min(r,v),c=Math.max(c,v),s+=v,h-p>=5&&p-m>=5&&h-m>=16&&h-m<=84&&h>=65&&h<=215&&p>=46&&p<=190&&v>=45&&v<=185?n++:Math.abs(h-p)<=9&&Math.abs(p-m)<=8&&v>70&&v<170&&a++}return n>=4&&a<=1&&c-r>=2&&c-r<95?s/5:null}function*Bd({data:e,grid:t,bearing:o,offset:n,cacheKey:a,mode:s="ordinary",confirmed:r}){const c=o+":"+n.join(",")+":"+s;r&&(a=null);const l=o*Math.PI/180,i=Math.cos(l),u=Math.sin(l),f=(F,E)=>[n[0]-i*F-u*E,n[1]+u*F-i*E],h=e.land||[],p=Li(Ps(h.filter(F=>s==="construction"?F.kind==="construction"||F.kind==="fill":Si.has(F.kind)),!0,0),n),m=Li([...Ps([...h.filter(F=>!Si.has(F.kind)),...e.forestLots||[],...e.buildings||[],...e.extra||[],...e.parking||[],...e.estates||[]],!0,.9),...Ps(e.roads||[],!1,1)],n),v=Mt*Mt,d=new Uint8Array(v),g=new Uint8Array(v),b=new Float32Array(v),x=new Float32Array(v),y=new Float32Array(v),M=new Float32Array(v);let L=0,w=0,S=0,k=0,C=0;const A=(F,E)=>m(F,E)||Et(e.coverGrid,F,E,"field")>.3||Et(e.coverGrid,F,E,"wood")>.3||Et(e.coverGrid,F,E,"grass")>.3,z=(F,E)=>{const[j,D]=f(F,E);return!A(j,D)&&(p(j,D)||!!r?.(F,E,j,D)||s==="ordinary"&&Fs(t,j,D)!==null)};if(a&&typeof a=="object"){const F=wi.get(a);if(F?.data===e&&F.key===c)return{...F.result,allows:z,reused:!0}}let P=0,H=0;const B=new Map;for(let F=-96;F<=96;F+=4)for(let E=-96;E<=96;E+=4){if(E===-96&&(yield),Math.hypot(F,E)>96)continue;const[j,D]=f(F,E);if(A(j,D)||!p(j,D)&&!r?.(F,E,j,D)&&(s==="construction"||Fs(t,j,D)===null))continue;const I=Math.round(F/16),ne=Math.round(E/16),Le=I+","+ne,Ce=B.get(Le)||{x:I*16,z:ne*16,count:0};Ce.count++,B.set(Le,Ce)}const U=[...B.values()].sort((F,E)=>E.count-F.count||Math.hypot(F.x,F.z)-Math.hypot(E.x,E.z));!r&&U[0]?.count>=5&&!U.some(F=>Math.hypot(F.x,F.z)<=16&&F.count>=4)&&(P=U[0].x,H=U[0].z);for(let F=0;F<Mt;F++)for(let E=0;E<Mt;E++){E||(yield);const j=-Ut+F*Dt,D=-Ut+E*Dt,[I,ne]=f(j+P,D+H),Le=F*Mt+E;if(Math.hypot(j,D)>Ut)continue;if(A(I,ne)){k++;continue}const Ce=p(I,ne)||!!r?.(j+P,D+H,I,ne),T=Fs(t,I,ne);!Ce&&(s==="construction"||T===null)||(d[Le]=Ce?2:1,S++,Ce&&w++,T!==null&&C++)}for(let F=1;F<Mt-1;F++)for(let E=1;E<Mt-1;E++){E===1&&(yield);const j=F*Mt+E;if(!d[j])continue;let D=0;for(let q=-1;q<=1;q++)for(let V=-1;V<=1;V++)D+=+!!d[(F+q)*Mt+E+V];if(D<7)continue;g[j]=1,L++;const[I,ne]=f(-Ut+F*Dt+P,-Ut+E*Dt+H),Le=ta(I/7,ne/7,17),Ce=ta(I/14,ne/14,5),T=ta(I/2.2,ne/2.2,8),_=Math.max(0,Math.min(1.5,.08+1.22*Math.pow(vo((Le+.45*Ce-.39)/.85),1.25)+.14*(T-.5)));b[j]=s==="ordinary"?.05+.25*_/1.5:_,x[j]=Le,y[j]=Ce,M[j]=T}const N={valid:g,heights:b,shade:x,hue:y,wet:M,count:L,explicit:w,cx:P,cz:H,rawCount:S,blocked:k,pixelCount:C,scoutBest:U[0]?.count||0,scoutBins:U.length};return a&&typeof a=="object"&&wi.set(a,{data:e,key:c,result:N}),{...N,allows:z,reused:!1}}function*Hd({data:e,grid:t,bearing:o=180,offset:n=[0,0],w:a,d:s,baseLevel:r,cacheKey:c,low:l=!1,mode:i="ordinary",confirmed:u}){if(!e||typeof r!="function"||!(a>0&&s>0&&Number.isFinite(a+s)))return null;const f=yield*Bd({data:e,grid:t,bearing:o,offset:n,cacheKey:c,mode:i,confirmed:u});if(f.count<12)return{failure:!0,stats:{evidence:f.count,rawCount:f.rawCount,blocked:f.blocked,pixelCount:f.pixelCount,scoutBest:f.scoutBest,scoutBins:f.scoutBins,explicit:f.explicit}};const h=new Float32Array(Mt*Mt),p=new Uint8Array(Mt*Mt),m=new Uint8Array((Mt-1)*(Mt-1)),v=[],d=[],g=[],b=[],x=new mt,y=(V,K)=>Math.max(Math.abs(V)-a/2,Math.abs(K)-s/2),M=(V,K)=>V*Mt+K;for(let V=1;V<Mt-2;V++)for(let K=1;K<Mt-2;K++){K===1&&(yield);const Q=[M(V,K),M(V+1,K),M(V+1,K+1),M(V,K+1)],ee=-Ut+V*Dt+f.cx,ue=-Ut+K*Dt+f.cz;if(!(!Q.every(Me=>f.valid[Me])||[y(ee,ue),y(ee+Dt,ue),y(ee+Dt,ue+Dt),y(ee,ue+Dt)].some(Me=>Me<.05))){m[V*(Mt-1)+K]=1;for(const Me of Q)p[Me]=1}}const L=[8149567,8806466,6902331,12693397,10060905,10260864].map(V=>new mt(V));let w=1/0,S=-1/0,k=0;for(let V=0;V<Mt;V++)for(let K=0;K<Mt;K++){K||(yield);const Q=M(V,K),ee=-Ut+V*Dt+f.cx,ue=-Ut+K*Dt+f.cz,Me=y(ee,ue),xe=f.shade[Q],R=f.hue[Q],$=f.wet[Q];let de=0;if(p[Q])for(let Ue=-1;Ue<=1;Ue++)for(let qe=-1;qe<=1;qe++)f.valid[M(V+Ue,K+qe)]&&de++;const Se=vo((de-5)/4)*vo((Me-1.5)/2.2),ye=p[Q]?Math.min(i==="ordinary"?.3:1.5,.016+f.heights[Q]*Se):0;h[Q]=ye,p[Q]&&(w=Math.min(w,ye),S=Math.max(S,ye));const He=p[Q]?r(ee,ue):0;v.push(ee,He+ye,ue);const Ee=xe<.31?0:xe<.44?2:xe>.66?3:R>.6?5:R>.44?4:1;x.copy(L[Ee]).lerp(L[(Ee+1)%6],(i==="ordinary"?.32:.18)*$),g.push(x.r,x.g,x.b),b.push(xe,R,$)}for(let V=0;V<Mt-1;V++)for(let K=0;K<Mt-1;K++)if(m[V*(Mt-1)+K]){const Q=M(V,K),ee=M(V+1,K),ue=M(V+1,K+1),Me=M(V,K+1);d.push(Q,ue,ee,Q,Me,ue),k++}if(k<6)return{failure:!0,stats:{evidence:f.count,rawCount:f.rawCount,scoutBest:f.scoutBest,cellCount:k}};yield;const C=new $t;C.setAttribute("position",new yt(v,3)),C.setAttribute("color",new yt(g,3)),C.setAttribute("soilInfo",new yt(b,3)),C.setIndex(new Mr(d,1)),C.computeVertexNormals();const A=new bo({vertexColors:!0,roughness:.98});A.customProgramCacheKey=()=>"site28-soil-v4",A.onBeforeCompile=V=>{V.uniforms.soilHalfSize={value:[a/2,s/2]},V.vertexShader=`varying vec2 soilXZ; varying vec3 soilVar; attribute vec3 soilInfo;
`+V.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
soilXZ=position.xz; soilVar=soilInfo;`),V.fragmentShader=`varying vec2 soilXZ;
    varying vec3 soilVar;
    uniform vec2 soilHalfSize;
    float soilHash(vec2 p){
      vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      p3+=dot(p3,p3.yzx+33.33);
      return fract((p3.x+p3.y)*p3.z);
    }
    float soilNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);
      f=f*f*(3.-2.*f);
      return mix(mix(soilHash(i),soilHash(i+vec2(1,0)),f.x),
                 mix(soilHash(i+vec2(0,1)),soilHash(i+vec2(1)),f.x),f.y);
    }
    `+V.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float bend=1.6*sin(soilXZ.y*.12)+.7*sin(soilXZ.y*.31);
      float lane=abs(soilXZ.x-bend-4.0);
      float rut=(1.-smoothstep(.15,.29,abs(lane-.87)))*smoothstep(.22,.44,soilVar.y);
      float repeatRut=(1.-smoothstep(.13,.24,abs(abs(soilXZ.x-bend-5.6)-.87)))*smoothstep(.48,.67,soilVar.z);
      float ruts=max(rut,repeatRut);
      float rim=(1.-smoothstep(.08,.20,abs(lane-1.16)))*smoothstep(.22,.44,soilVar.y);
      vec2 uvSoil=mat2(.8,.6,-.6,.8)*soilXZ;
      float texel=length(fwidth(uvSoil));
      float rough=soilNoise(uvSoil*2.9);
      float grit=soilNoise(soilXZ*10.8+rough);
      float granule=soilNoise(uvSoil*51.+grit);
      float low=(rough-.5)*.45*(1.-smoothstep(.10,.50,texel));
      float mid=(grit-.5)*.58*(1.-smoothstep(.04,.16,texel));
      float high=(granule-.5)*.92*(1.-smoothstep(.012,.06,texel));
      float packed=1.-.46*ruts;
      diffuseColor.rgb*=max(.31,1.+low+(mid+high)*packed)*(1.-.21*ruts+.09*rim);
      float wallDist=max(abs(soilXZ.x)-soilHalfSize.x,abs(soilXZ.y)-soilHalfSize.y);
      // The compacted perimeter uses the wet-earth palette, never pale gravel.
      float compacted=1.-smoothstep(.35,2.6,wallDist+.54*(rough-.5));
      diffuseColor.rgb=mix(diffuseColor.rgb,min(diffuseColor.rgb,vec3(.22,.137,.076)*(1.+low+mid+high)),compacted);
      diffuseColor.rgb*=mix(.5,1.,smoothstep(.0,.48,wallDist));
      `)};const z=new Qt(C,A);z.name="실제 근거 · 흙더미 미세지형 후보",z.userData.siteBackdrop=z.userData.__noGtao=!0,z.receiveShadow=!0;function P(V,K){if(Math.abs(V-f.cx)>=Ut||Math.abs(K-f.cz)>=Ut)return 0;const Q=(V-f.cx+Ut)/Dt,ee=(K-f.cz+Ut)/Dt,ue=Math.floor(Q),Me=Math.floor(ee),xe=Q-ue,R=ee-Me;if(!m[ue*(Mt-1)+Me])return 0;const $=M(ue,Me),de=M(ue+1,Me),Se=M(ue+1,Me+1),ye=M(ue,Me+1);return(1-Math.max(xe,R))*h[$]+Math.min(xe,R)*h[Se]+(xe>R?(xe-R)*h[de]:(R-xe)*h[ye])}let H=null;const B=[];{const V=[],K=[],Q=[],ee=[],ue=($,de)=>{const Se=Math.round(($-f.cx+Ut)/Dt),ye=Math.round((de-f.cz+Ut)/Dt);if(Se<1||ye<1||Se>=Mt-1||ye>=Mt-1||!f.allows($,de))return null;const He=M(Se,ye);if(f.valid[He])return He;for(let Ee=-1;Ee<=1;Ee++)for(let Ue=-1;Ue<=1;Ue++){const qe=M(Se+Ee,ye+Ue);if(f.valid[qe])return qe}return null},Me=($,de)=>Math.max(Math.abs($)-a/2,Math.abs(de)-s/2),xe=($,de)=>ea(.034,.017,vo((Me($,de)-.15)/1.25)),R=[[-a/2-1.5,-a/2-.025,-s/2-1.5,s/2+1.5],[a/2+.025,a/2+1.5,-s/2-1.5,s/2+1.5],[-a/2,a/2,-s/2-1.5,-s/2-.025],[-a/2,a/2,s/2+.025,s/2+1.5]];for(const[$,de,Se,ye]of R){const He=Math.max(1,Math.ceil((de-$)/.25)),Ee=Math.max(1,Math.ceil((ye-Se)/.25)),Ue={x0:$,x1:de,z0:Se,z1:ye,nx:He,nz:Ee,cells:new Uint8Array(He*Ee)},qe=(de-$)/He,Xe=(ye-Se)/Ee;for(let Te=0;Te<He;Te++)for(let Ke=0;Ke<Ee;Ke++){(Te*Ee+Ke)%32===0&&(yield);const ht=$+Te*qe,dt=Se+Ke*Xe,X=[[ht,dt],[ht+qe,dt],[ht+qe,dt+Xe],[ht,dt+Xe]],he=X.map(([ie,le])=>ue(ie,le));if(he.some(ie=>ie===null))continue;Ue.cells[Te*Ee+Ke]=1;const ae=V.length/3;for(let ie=0;ie<4;ie++){const[le,Pe]=X[ie],je=he[ie],_e=f.shade[je],Z=f.hue[je],ce=f.wet[je];V.push(le,r(le,Pe)+xe(le,Pe),Pe);const G=_e<.31?0:_e<.44?2:_e>.66?3:Z>.6?5:Z>.44?4:1;x.copy(L[G]).lerp(L[(G+1)%6],.32*ce),K.push(x.r,x.g,x.b),Q.push(_e,Z,ce)}ee.push(ae,ae+2,ae+1,ae,ae+3,ae+2)}B.push(Ue)}if(ee.length){const $=new $t;$.setAttribute("position",new yt(V,3)),$.setAttribute("color",new yt(K,3)),$.setAttribute("soilInfo",new yt(Q,3)),$.setIndex(new Mr(ee,1)),$.computeVertexNormals(),H=new Qt($,A),H.name="확인 흙 · 평평한 건물 접지 연결",H.userData.siteBackdrop=H.userData.__noGtao=!0,H.receiveShadow=!0}}const U=(V,K)=>{for(const Q of B)if(V>=Q.x0&&V<Q.x1&&K>=Q.z0&&K<Q.z1){const ee=Math.min(Q.nx-1,Math.floor((V-Q.x0)/(Q.x1-Q.x0)*Q.nx)),ue=Math.min(Q.nz-1,Math.floor((K-Q.z0)/(Q.z1-Q.z0)*Q.nz));if(Q.cells[ee*Q.nz+ue])return ea(.034,.017,vo((Math.max(Math.abs(V)-a/2,Math.abs(K)-s/2)-.15)/1.25))}return 0},N=(V,K)=>Math.max(P(V,K),U(V,K)),F=Mt-3,E=new Mc(1,0),j=new bo({color:16777215,roughness:1}),D=new so(E,j,l?60:144),I=new $a;let ne=0;for(let V=0;V<F*F&&ne<D.instanceMatrix.count;V++){V%256===0&&(yield);const K=V*193%(F*F),Q=1+Math.floor(K/F),ee=1+K%F,ue=M(Q,ee),Me=-Ut+Q*Dt+f.cx,xe=-Ut+ee*Dt+f.cz,R=Math.abs(h[ue]-h[ue+1])+Math.abs(h[ue]-h[ue+Mt]);if(!(!m[Q*(Mt-1)+ee]||y(Me,xe)<1.8||R<(i==="ordinary"?.022:.12)||ta(Me/5,xe/5,31)<.56))for(let $=0;$<3&&ne<D.instanceMatrix.count;$++){const de=Me+.12+.74*Yt(Q,ee,35+$),Se=xe+.12+.74*Yt(Q,ee,39+$),ye=P(de,Se);if(ye<=.02)continue;const He=.025+(i==="ordinary"?.06:.17)*Math.pow(Yt(Q,ee,43+$),2);I.position.set(de,r(de,Se)+ye+He*.45,Se),I.scale.set(He,He*.57,He*.86),I.rotation.set(Yt(Q,ee,11+$),Yt(Q,ee,12+$)*6.28,Yt(Q,ee,14+$)),I.updateMatrix(),D.setMatrixAt(ne,I.matrix),x.copy(L[2]).lerp(L[5],Yt(Q,ee,16+$)),D.setColorAt(ne,x),ne++}}D.count=ne,D.name="증거 있는 흙비탈 돌 군집",D.userData.siteBackdrop=D.userData.__noGtao=!0,D.receiveShadow=!0,D.castShadow=!1;const Le=new $t;Le.setAttribute("position",new yt([-.019,0,0,.018,0,0,.04,.18,.02,0,0,-.018,0,0,.018,.02,.16,.035,-.02,0,-.01,.02,0,.01,-.04,.13,.02],3)),Le.computeVertexNormals();const Ce=new bo({color:10457704,roughness:1,side:2}),T=new so(Le,Ce,l?18:48);let _=0;for(let V=0;V<F*F&&_<T.instanceMatrix.count;V++){V%256===0&&(yield);const K=V*193%(F*F),Q=1+Math.floor(K/F),ee=1+K%F,ue=M(Q,ee),Me=-Ut+Q*Dt+f.cx,xe=-Ut+ee*Dt+f.cz;if(!m[Q*(Mt-1)+ee]||y(Me,xe)<1.7||ta(Me/7,xe/7,61)<.65||Yt(Q,ee,62)<.75||f.valid[ue-Mt]&&f.valid[ue+Mt]&&f.valid[ue-1]&&f.valid[ue+1]&&Math.abs(h[ue]-h[ue+1])<.08)continue;const R=Me+.2+.6*Yt(Q,ee,64),$=xe+.2+.6*Yt(Q,ee,65),de=N(R,$);if(de<=.016)continue;const Se=.7+.6*Yt(Q,ee,66);I.position.set(R,r(R,$)+de,$),I.rotation.set(0,Yt(Q,ee,67)*6.28,0),I.scale.set(Se,Se,Se),I.updateMatrix(),T.setMatrixAt(_++,I.matrix)}T.count=_,T.name="드문 맨땅 가장자리 잡풀",T.userData.siteBackdrop=T.userData.__noGtao=!0,T.receiveShadow=!0;const q={mode:i,contactTriangles:H?.geometry.index.count/3||0,evidence:f.count,explicit:f.explicit,scoutBest:f.scoutBest,scoutBins:f.scoutBins,rawCount:f.rawCount,blocked:f.blocked,cellCount:k,vertices:C.attributes.position.count,triangles:d.length/3,stones:ne,weeds:_,minHeight:w,maxHeight:S,reused:f.reused};return{mesh:z,rock:D,contact:H,weeds:T,height:N,stats:q,dispose(){z.removeFromParent(),D.removeFromParent(),H?.removeFromParent(),H?.geometry.dispose(),C.dispose(),A.dispose(),E.dispose(),j.dispose(),D.dispose(),T.removeFromParent(),Le.dispose(),Ce.dispose(),T.dispose()}}}function Nd(e,t){const o=Hd(e),n=e.low?3:5;let a,s=0,r=0;function c(){const l=performance.now();let i;do i=o.next();while(!i.done&&performance.now()-l<n);if(s++,r=Math.max(r,performance.now()-l),!i.done){a=setTimeout(c,0);return}const u=i.value;u?.stats&&Object.assign(u.stats,{slices:s,worstSliceMs:r}),t(u)}return a=setTimeout(c,0),()=>{clearTimeout(a),o.return()}}const Dd=`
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
  }else if(kind>10.5&&kind<11.5){
    // Concrete shoulder drain: the shallow open channel stays on the
    // existing grade, with darker bed and bright low concrete rims.
    float joint=1.-smoothstep(.003,.012+pixel*.15,abs(fract(uv.x/1.2+.5)-.5)*1.2);
    tone=mix(vec3(.245,.25,.24),vec3(.49,.495,.48),smoothstep(.025,.105,v))
      *(1.+.19*speckle-.22*joint*closeUp);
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
    if(kind>11.5)field=vec3(dot(field,vec3(.2126,.7152,.0722))+.075);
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
`;function Ud(){const e=new qn({side:jn}),t={value:0},o={value:0};return e.customProgramCacheKey=()=>"site-street-edge-10",e.userData.weather=n=>{t.value=+(n==="rain"),o.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:o}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Dd)},e}function ki(e,t,o){if(!e.length)return null;const n=[],a=[];let s=0,r=0;function c(h,p,m){for(const v of[h,p,m])n.push(v[0],v[1],v[2]),a.push(v[3],v[4],v[5],v[6])}function l(h,p,m,v){c(h,p,m),c(m,v,h)}const i=t([0,0]);for(const{a:h,b:p,width:m,kind:v,height:d,agri:g,stone:b,residential:x,dropA:y,dropB:M,side:L,normalA:w,normalB:S,bands:k,backLimit:C,roadRetaining:A,roadDrain:z,lowSide:P}of e){let K=function(R,$,de,Se,ye,He){const Ee=Xe=>[[-de,Se],[-de,ye],[de,ye],[de,Se]].map(([Te,Ke])=>{const ht=V(Xe,Te,Ke);return ht[6]=He,ht}),Ue=Ee(R),qe=Ee($);for(let Xe=0;Xe<4;Xe++){const Te=(Xe+1)%4;l(Ue[Xe],Ue[Te],qe[Te],qe[Xe])}l(...Ue),l(...qe.reverse())},xe=function(R){I?I!==2&&l(...R):(l(R[0],R[1],R[3],R[6]),c(R[1],R[2],R[3]),l(R[3],R[4],R[5],R[6]))};const[H,B]=t(h),[U,N]=t(p),F=Math.hypot(U-H,N-B),E=(U-H)/F,j=(N-B)/F,D=m*.5,I=v==="retaining"&&A?12:v==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[v],ne=I===2?g?-(d??1.5):d??1.31:D,Le=R=>{if(!R)return[-j,E];const $=t(R);return[$[0]-i[0],$[1]-i[1]]},Ce=Le(w),T=Le(S),_=A&&P?Le(P):null,q=_&&_[0]*Ce[0]+_[1]*Ce[1]<0?-1:1,V=(R,$,de)=>{const Se=R/F,ye=Ce[0]*(1-Se)+T[0]*Se,He=Ce[1]*(1-Se)+T[1]*Se,Ee=H+E*R+ye*$,Ue=B+j*R+He*$,qe=_&&o?o(H+E*R+_[0]*.5,B+j*R+_[1]*.5)-o(Ee,Ue):0;return[Ee,de+qe,Ue,R,I?de:$*L,ne,I]};if(I?r+=F:s+=F,v==="guardrail"){const R=Math.max(1,Math.ceil(F/5));for(let $=0;$<R;$++)K(F*$/R,F*($+1)/R,.065,.45,.77,7);for(let $=.2;$<F;$+=2.5)K(Math.max(0,$-.065),Math.min(F,$+.065),.055,-.35,.83,7);continue}if(v==="retaining"){const R=d??2,$=A?R:o?Math.min(1.65,Math.max(1.05,R*.45)):R,de=A?-.28:o?-1.25:-.45,Se=Math.max(1,Math.ceil(F/4));for(let ye=0;ye<Se;ye++){const He=F*ye/Se,Ee=F*(ye+1)/Se;if(b&&!A){K(He,Ee,.24,de,$,10);continue}if(K(He,Ee,.15,de,$,A?12:8),K(He,Ee,.175,$,$+.08,9),z&&_){const Ue=Te=>[[.19,.14],[.25,.14],[.3,.018],[.6,.018],[.65,.14],[.71,.14]].map(([Ke,ht])=>{const dt=V(Te,q*Ke,ht);return dt[6]=11,dt}),qe=Ue(He),Xe=Ue(Ee);for(let Te=1;Te<qe.length;Te++)l(qe[Te-1],qe[Te],Xe[Te],Xe[Te-1])}}continue}if(v==="block"){const R=d??1.18;if(K(0,F,.105,0,R,4),K(0,F,.125,R,R+.06,6),R>=1.3&&F>=2.4){const $=Math.max(1,Math.round(F/3.2));for(let de=0;de<=$;de++){const Se=.18+(F-.36)*de/$;K(Se-.16,Se+.16,.16,0,R+.12,5),K(Se-.19,Se+.19,.19,R+.12,R+.18,6)}}continue}if(x){const R=v==="hedge",$=d!=null?d-.085:R?1.1:v==="wall"?1.44:1.03;if(K(0,F,R?.23:.135,0,$,4),K(0,F,R?.27:.175,$,$+.085,6),d==null&&F>=.5){const de=Math.max(1,Math.round((F-.5)/4.2));for(let Se=0;Se<=de;Se++){const ye=.25+(F-.5)*Se/de;if(Se&&F<1.05)break;K(ye-.206,ye+.206,.206,0,$+.24,5),K(ye-.245,ye+.245,.245,$+.24,$+.34,6)}}if(!R)continue}const Q=k?.length?Vf(k,F):null,ee=R=>{const $=v==="hedge",de=v==="fence",Se=Math.min(1,y?R:1,M?F-R:1);if(!I){const qe=Q?.depth(R)??0,Xe=C??D,Te=Math.min(Se,1-qe),Ke=.126+.144*Te,ht=[V(R,(-D-.15)*L,.06),V(R,(-D-.15)*L,Ke-.022),V(R,(-D-.127)*L,Ke),V(R,(-D-.025)*L,Ke),V(R,-D*L,.126+.124*Te),V(R,Xe*L,.126+.124*Se),V(R,Xe*L,.06)];if(qe)for(const dt of ht)dt[6]=-qe;return ht}const ye=$?(x?1.49:.94)+.055*Math.sin((H+B+R)*1.7):d??1.31,He=$?(x?.22:D)*(.81+.07*Math.sin(H+3*R+B)):D;if(de)return[V(R,0,0),V(R,0,ye)];const Ee=x?1.185:0,Ue=x?.2:D;return[V(R,-Ue,Ee),V(R,-He,ye),V(R,He,ye),V(R,Ue,Ee)]},ue=[0];if(v==="hedge")for(let R=1.6;R<F-.25;R+=1.6)ue.push(R);if(!I){const R=Math.min(1,F/2);y&&ue.push(R),M&&F-R>ue.at(-1)&&ue.push(F-R)}if(Q){ue.push(...Q.rows),ue.sort((R,$)=>R-$);for(let R=ue.length-1;R>0;R--)ue[R]-ue[R-1]<.001&&ue.splice(R,1)}ue.push(F);let Me=ee(0);w||xe(Me);for(const R of ue.slice(1)){const $=ee(R);for(let de=1;de<$.length;de++)l(Me[de-1],Me[de],$[de],$[de-1]);Me=$}S||xe(Me)}const u=new $t;u.setAttribute("position",new yt(n,3)),u.setAttribute("edge",new yt(a,4)),o?qa(u,o):u.computeVertexNormals();const f=new Qt(u,Ud());return f.name="지도 보도와 단지 경계",Object.assign(f.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:s,boundaryMetres:r}),f.receiveShadow=!0,f}function jd(e,t,o,n,a,s){const r=e.flat(),c=new Map,l=f=>[...r[f],0];function i(f,h){const p=Math.min(f,h)*r.length+Math.max(f,h);if(c.has(p))return c.get(p);const m=r[f].map((g,b)=>(g+r[h][b])/2);let v=1/0;for(const g of e)v=Math.min(v,na(g,m,!0).min);const d=[...m,Math.sqrt(v)];return c.set(p,d),d}function u(f,h,p){for(const[m,v,d]of[f,h,p])n.push(m,o,v),a.push(.105,.109,.102),s.push(d)}for(const[f,h,p]of t){if(r.length>192){u([...r[f],.4],[...r[p],.4],[...r[h],.4]);continue}const m=i(f,p),v=i(p,h),d=i(h,f);u(l(f),m,d),u(m,l(p),v),u(d,v,l(h)),u(m,v,d)}}function Id(e,t){e.geometry.setAttribute("bankDistance",new yt(t,1)),e.material.onBeforeCompile=o=>{o.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),o.fragmentShader=`varying vec3 creek;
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
      `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
roughnessFactor=mix(.56,.96,bank);`)}}function Ci(e,t,{far:o=!1}={}){if(!e?.points?.length||!t?.rgba||!Number.isFinite(t.e)||!Number.isFinite(t.n))return{reason:"coverage"};const n=e.points,a=(t.size||384)/4,s=Math.max(Math.min(...n.map(d=>d[0])),t.e-a),r=Math.min(Math.max(...n.map(d=>d[0])),t.e+a),c=Math.max(Math.min(...n.map(d=>d[1])),t.n-a),l=Math.min(Math.max(...n.map(d=>d[1])),t.n+a);if(!(r>s&&l>c))return{reason:"coverage"};const i=Math.max(1.5,(r-s)/12,(l-c)/12),u=[];if(o&&(!Number.isFinite(t.metresPerPixel)||t.metresPerPixel<=0))return{reason:"coverage"};const f=o?Math.max(.36,t.metresPerPixel*.7):.36;let h=0;for(let d=s+i/2;d<r;d+=i)for(let g=c+i/2;g<l;g+=i){const b=na(n,[d,g],!0);if(!b.inside||b.min<f||(e.holes||[]).some(L=>{const w=na(L,[d,g],!0);return w.inside||w.min<f}))continue;h++;const x=t.at(d,g);if(x<0||t.rgba[x+3]!==255)continue;const y=[t.rgba[x],t.rgba[x+1],t.rgba[x+2]],M=(y[0]+y[1]*2+y[2])/4;M<18||M>235||o&&(M>170||Math.max(y[1],y[2])-y[0]<12||y[1]-y[2]>36)||u.push(y)}if(u.length<(o?8:5)||o&&u.length<h*.68)return{reason:"coverage"};const p=d=>d.sort((g,b)=>g-b)[d.length>>1],m=[0,1,2].map(d=>p(u.map(g=>g[d]))),v=d=>Math.max(...d.map((g,b)=>Math.abs(g-m[b])));return p(u.map(v))>(o?26:36)?{reason:"mixed"}:{rgb:u.reduce((d,g)=>v(g)<v(d)?g:d,u[0])}}function Td(e,t=[0,0]){const o=e?.texture?.image,{west:n,east:a,south:s,north:r}=e||{},[c,l]=t;if(!o?.width||!o.height||![n,a,s,r,c,l].every(Number.isFinite)||a<=n||r<=s)return null;try{const i=o.getContext("2d").getImageData(0,0,o.width,o.height).data,u=4*Math.max(c-n,a-c,l-s,r-l);return{rgba:i,e:c,n:l,size:u,metresPerPixel:Math.max((a-n)/o.width,(r-s)/o.height),at(f,h){const p=Math.floor((f-n)/(a-n)*o.width),m=Math.floor((r-h)/(r-s)*o.height);return p<0||m<0||p>=o.width||m>=o.height?-1:4*(m*o.width+p)}}}catch{return null}}function Ed(e,t,o){const n=Ci(e,t);if(n.rgb)return{rgb:n.rgb,source:"near"};if(n.reason!=="coverage")return null;const a=Ci(e,typeof o=="function"?o():o,{far:!0});return a.rgb?{rgb:a.rgb,source:"far"}:null}function _d(e){const t=e.attributes.position.array,o=256,n=new Uint8Array(o*o);let a=1/0,s=1/0,r=-1/0,c=-1/0;for(let v=0;v<t.length;v+=3){const d=t[v],g=t[v+2];d<a&&(a=d),d>r&&(r=d),g<s&&(s=g),g>c&&(c=g)}const l=Math.max(12,(r-a+c-s)*.02);a-=l,s-=l,r+=l,c+=l;const i=Math.max(1,r-a),u=Math.max(1,c-s),f=v=>[(t[v*3]-a)/i*o,(t[v*3+2]-s)/u*o];for(let v=0;v<t.length;v+=9){const[d,g]=f(v/3),[b,x]=f(v/3+1),[y,M]=f(v/3+2),L=(x-M)*(d-y)+(y-b)*(g-M);if(!L)continue;const w=Math.max(0,Math.floor(Math.min(d,b,y))),S=Math.min(o-1,Math.ceil(Math.max(d,b,y))),k=Math.max(0,Math.floor(Math.min(g,x,M))),C=Math.min(o-1,Math.ceil(Math.max(g,x,M)));for(let A=k;A<=C;A++)for(let z=w;z<=S;z++){const P=z+.5,H=A+.5,B=((x-M)*(P-y)+(y-b)*(H-M))/L,U=((M-g)*(P-y)+(d-y)*(H-M))/L,N=1-B-U;(B>=-.001&&U>=-.001&&N>=-.001||B<=.001&&U<=.001&&N<=.001)&&(n[A*o+z]=1)}}let h=0;for(let v=0;v<n.length;v++)h+=n[v];const p=new Uint8Array(o*o);if(h>8){const v=new Float32Array(o*o),d=i/o,g=u/o;for(let x=0;x<v.length;x++)v[x]=n[x]?1e6:0;const b=(x,y,M,L,w)=>{const S=y+L,k=M+w;if(S<0||k<0||S>=o||k>=o)return;const C=v[k*o+S]+Math.hypot(L*d,w*g);C<v[x]&&(v[x]=C)};for(let x=0;x<o;x++)for(let y=0;y<o;y++){const M=x*o+y;b(M,y,x,-1,0),b(M,y,x,0,-1),b(M,y,x,-1,-1),b(M,y,x,1,-1)}for(let x=o-1;x>=0;x--)for(let y=o-1;y>=0;y--){const M=x*o+y;b(M,y,x,1,0),b(M,y,x,0,1),b(M,y,x,1,1),b(M,y,x,-1,1)}for(let x=0;x<p.length;x++)p[x]=Math.min(255,Math.round(v[x]*8))}else p.fill(255);const m=new io(p,o,o,sr,nr);return m.wrapS=m.wrapT=aa,m.magFilter=m.minFilter=fn,m.generateMipmaps=!1,m.colorSpace=wc,m.flipY=!1,m.needsUpdate=!0,{map:m,scale:new vn(1/i,1/u),origin:new vn(-a/i,-s/u)}}function Vd(e,t,o){const n=e.geometry.attributes.color,a=n.array.slice();e.geometry.setAttribute("waterEN",new yt(o,2)),e.material.polygonOffset=!0,e.material.polygonOffsetFactor=-1,e.material.polygonOffsetUnits=-1,e.material.customProgramCacheKey=()=>"inland-water-v2";const s=_d(e.geometry);return e.material.addEventListener("dispose",()=>s.map.dispose()),e.material.onBeforeCompile=r=>{r.uniforms=r.uniforms||{},r.uniforms.inlandShore={value:s.map},r.uniforms.inlandScale={value:s.scale},r.uniforms.inlandOrigin={value:s.origin},r.vertexShader=`attribute vec2 waterEN; varying vec2 inlandEN; varying highp vec2 inlandLocal; varying vec3 inlandWorld;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
inlandEN=waterEN;
inlandLocal=position.xz;
inlandWorld=(modelMatrix*vec4(position,1.)).xyz;`),r.fragmentShader=`varying vec2 inlandEN;
    varying highp vec2 inlandLocal;
    varying vec3 inlandWorld;
    uniform sampler2D inlandShore;
    uniform vec2 inlandScale;
    uniform vec2 inlandOrigin;
    vec3 inlandColor;
    float inlandRipple;
    float inlandHash(vec2 p){
      vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      h+=dot(h,h.yzx+33.33);
      return fract((h.x+h.y)*h.z);
    }
    float inlandNoise(vec2 p){
      vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
      return mix(mix(inlandHash(i),inlandHash(i+vec2(1.,0.)),f.x),
        mix(inlandHash(i+vec2(0.,1.)),inlandHash(i+1.),f.x),f.y);
    }
    `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      float inlandFoot=max(length(dFdx(inlandEN)),length(dFdy(inlandEN)));
      float inlandFade=1.-smoothstep(.45,3.4,inlandFoot);
      vec2 inlandQ=mat2(.83,.55,-.55,.83)*inlandEN;
      // Fine capillaries die before they alias. Longer crossing trains stay
      // visible on a distant reservoir and are not aligned with one axis.
      float inlandChop=inlandNoise(inlandQ*vec2(.72,1.8));
      float inlandCross=inlandNoise(inlandEN*vec2(1.25,.64)+inlandChop*.62);
      inlandRipple=(.7*inlandChop+.3*inlandCross-.5)*2.*inlandFade;
      vec2 p=inlandLocal;
      vec2 ddx=dFdx(p),ddy=dFdy(p);
      float spanX=max(length(ddx),1e-4);
      float spanY=max(length(ddy),1e-4);
      // Bank noise stays a few metres wide. Ripples are shaded in pixel space:
      // a grazing view quantises world metres per pixel, which flattened every
      // world-space train into one grey band.
      vec2 bankFreq=clamp(1./(max(vec2(spanX,spanY),vec2(.03))*vec2(3.4,3.1)),vec2(1.1),vec2(8.));
      float distanceFade=mix(.72,1.,1.-smoothstep(.45,8.,min(spanX,spanY)));
      vec2 s=gl_FragCoord.xy;
      // Elongated along a diagonal wind, with a shorter cross-chop. A thin
      // reservoir turns a vertical wavelength into a horizon stripe, and a
      // pure sine pair locks into a lattice, so this stays warped noise.
      vec2 along=vec2(.84,.54),across=vec2(-.54,.84);
      float nA=inlandNoise(vec2(dot(s,along)*.085,dot(s,across)*.20));
      float nB=inlandNoise(vec2(dot(s,along)*.15,dot(s,across)*.07)+nA*2.2);
      float nC=inlandNoise(mat2(.48,-.88,.88,.48)*s*vec2(.26,.22)+nB);
      float rip=smoothstep(.26,.74,nA)*.46+smoothstep(.30,.78,nB)*.32+smoothstep(.42,.86,nC)*.22;
      float wind=(rip-.47)*2.*distanceFade;
      float spark=smoothstep(.62,.9,nC)*distanceFade;
      vec3 water=vec3(.070,.135,.175)*(1.+wind*.28+inlandRipple*.02);
      water+=vec3(.016,.018,.016)*spark;
      vec3 viewDir=normalize(cameraPosition-inlandWorld);
      float fres=pow(1.-clamp(viewDir.y,0.,1.),2.2);
      water=mix(water,vec3(.10,.16,.22),fres*.06);
      float metres=texture2D(inlandShore,p*inlandScale+inlandOrigin).r*31.875;
      float wob=(inlandNoise(p*bankFreq*vec2(1.7,1.15))-.5)*11.+(inlandNoise(p*bankFreq*vec2(3.4,2.2)+6.)-.5)*4.5;
      float shore=metres+wob;
      float wet=1.-smoothstep(.2,16.,shore);
      float damp=smoothstep(-.4,7.5,shore);
      float grit=inlandNoise(p*bankFreq*vec2(2.6,2.1)+4.);
      float pebble=smoothstep(.58,.88,inlandNoise(p*bankFreq*vec2(3.3,2.8)+13.));
      vec3 dry=vec3(.50,.354,.179);
      vec3 soil=vec3(.30,.20,.10)*mix(vec3(.88,.96,1.02),vec3(1.16,.98,.84),grit);
      soil=mix(soil,soil*vec3(1.22,1.04,.78),pebble*.7);
      vec3 bank=mix(dry,soil,damp);
      float foam=smoothstep(.15,1.05,shore)*(1.-smoothstep(1.7,3.6,shore));
      foam*=smoothstep(.58,.92,inlandNoise(p*vec2(.9,1.35)+3.));
      bank=mix(bank,vec3(.40,.38,.34),foam*.35);
      inlandColor=clamp(mix(water,bank,clamp(wet,0.,1.)),vec3(.028),vec3(.62,.55,.40));
      diffuseColor.rgb=inlandColor;`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(.46+.06*inlandRipple,.38,.72);`).replace("vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;","vec3 outgoingLight = inlandColor;")},(r,c,l)=>{n.array.set(a);const i=new mt;let u=0,f=0,h;const p=()=>h===void 0?h=Td(c,l):h;if(r||c)for(const{area:m,start:v,end:d}of t){const g=Ed(m,r,p);if(!g)continue;const{rgb:b,source:x}=g;x==="far"&&f++,i.setRGB(...b.map(y=>y/255),Tn);for(let y=v;y<d;y++)n.setXYZ(y,i.r,i.g,i.b);u++}n.needsUpdate=!0,e.userData.sampledWaterAreas=u,e.userData.sampledFarWaterAreas=f}}const to=.06,Ai={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Zd={beach:to+.001,estate:to-.02,field:to-.002,grass:to,park:to+.002,wood:to+.004,water:to+.006};function Ka([e,t],o){let n=!1;for(let a=0,s=o.length-1;a<o.length;s=a++){const[r,c]=o[s],[l,i]=o[a];c>t!=i>t&&e<r+(l-r)*(t-c)/(i-c)&&(n=!n)}return n}function Uo([e,t],o,n,a=!0){for(let s=a?0:1,r=a?o.length-1:0;s<o.length;r=s++){const[c,l]=o[r],i=o[s][0]-c,u=o[s][1]-l,f=Math.max(0,Math.min(1,((e-c)*i+(t-l)*u)/(i*i+u*u||1)));if((e-c-i*f)**2+(t-l-u*f)**2<n*n)return!0}return!1}function Pa(e,{points:t,holes:o},n){return Uo(e,t,n)||Ka(e,t)&&!o?.some(a=>a?.length>=3&&Ka(e,a)&&!Uo(e,a,n))}function Fa(e,t,o,n,a,s){if(!o.length)return;const r=new $t;r.setAttribute("position",new yt(o,3)),r.setAttribute("color",new yt(n,3)),r.computeVertexNormals();const c=new bo({vertexColors:!0,roughness:a,side:jn}),l=new Qt(r,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Wd(e){const t=e.filter(a=>a.kind==="park"&&a.points?.length);if(t.length<2||t.length>32)return t;const o=t.map(a=>Pn(a,s=>s,2048)?.rings).filter(Boolean);if(o.length<2||o.flat(2).length>4096)return t;const n=a=>Math.round(a*1e6)/1e6;try{return la.union(...o.map(a=>a.map(s=>s.map(([r,c])=>[n(r),n(c)])))).map(([a,...s])=>({kind:"park",points:a,holes:s}))}catch{return t}}function Tl([e]){const t=e.map(n=>n[0]),o=e.map(n=>n[1]);return[Math.min(...t),Math.min(...o),Math.max(...t),Math.max(...o)]}function Gd(e,t){const[o,n,a,s]=Tl(e.rings),r=t.filter(({box:[c,l,i,u]})=>c<a&&l<s&&i>o&&u>n);if(!r.length)return[e];try{return la.difference(e.rings,...r.map(c=>c.rings)).map(([c,...l])=>Pn({points:c,holes:l},i=>i,8192)).filter(Boolean)}catch{return[e]}}function Od(e,t,o,n){const{rings:a}=e;if(!Io(a[0],o,n,a.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const s=o/2+.4,r=n/2+.4;try{return la.difference(a,[[[-s,-r],[s,-r],[s,r],[-s,r]]]).map(([l,...i])=>Pn({points:l,holes:i},u=>u,2048)).filter(Boolean)}catch{return[]}}const oo=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Qd(e,t,o=!1){const n=e.points.map(u=>u[0]),a=e.points.map(u=>u[1]),s=o&&e.kind==="wood"?6.5:9,r=s*.22,c=Math.max(...n),l=Math.max(...a),i=[];for(let u=Math.floor(Math.min(...n)/s)*s;u<=c;u+=s)for(let f=Math.floor(Math.min(...a)/s)*s;f<=l;f+=s){const h=Math.round(u*487+f),p=[u+oo(h)*2*r-r,f+oo(h+1)*2*r-r];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?i.push({seed:h,p,d:(p[0]-t[0])**2+(p[1]-t[1])**2}):yield{seed:h,p}}if(e.kind==="wood")yield*i.sort((u,f)=>oo(u.seed+31)-oo(f.seed+31));else if(e.kind==="estate"){for(const u of i)u.rank=Math.sqrt(u.d)+oo(u.seed+15)*83;yield*i.sort((u,f)=>u.rank-f.rank)}else yield*i.sort((u,f)=>u.d-f.d)}function Xd({data:e,edges:t=[],bearing:o=0,offset:n=[0,0],w:a,d:s,shore:r,level:c,continuous:l=!1}){const i=new wo;i.name="현장 수면·녹지",i.userData.siteBackdrop=!0;const u=(e.forestLots||[]).filter(R=>R?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!u.length)return i;const f=R=>In(R,o,n),h=[],p=[],m=[],v=[],d=[],g=[],b=[],x=[],y=[],M=[],L=[],w=[],S=[],k=[],C=[],A=[],z=o*Math.PI/180,P=Math.cos(z),H=Math.sin(z),B=[],U=(e.full?.land||e.land||[]).filter(R=>R.kind==="water"&&R.points?.length),N=Wd(e.land||[]).sort((R,$)=>nt(R,n,!0)-nt($,n,!0)),F=(e.estates||[]).filter(R=>R.points.length<=512).sort((R,$)=>nt(R,n,!0)-nt($,n,!0)).slice(0,20).map(R=>({...R,kind:"estate"})),E=(e.land||[]).filter(R=>R.kind==="field"&&R.points?.length).map(R=>Pn(R,f,2048)).filter(Boolean).map(({rings:R})=>({rings:R,box:Tl(R)}));for(const R of[...N,...(e.land||[]).filter($=>$.kind!=="park"),...F]){if(r&&R.kind==="beach"||!Object.hasOwn(Ai,R.kind)||!R.points?.length)continue;const $=Pn(R,f,2048);if(!$)continue;const de=R.kind==="water"&&R.ocean===!0;let Se=Od($,de?"ocean":R.kind,a,s);if(de&&b.push(R),l&&R.kind==="wood"&&e.coverGrid?.some(Xe=>R.points.every(([Te,Ke])=>Te>=Xe.west-.01&&Te<=Xe.east+.01&&Ke>=Xe.south-.01&&Ke<=Xe.north+.01))){Se.length&&B.push(R);continue}if(R.kind==="wood"&&E.length&&(Se=Se.flatMap(Xe=>Gd(Xe,E))),!Se.length)continue;const ye=R.kind==="water",He=new mt(R.jimok==="답"?9672540:R.jimok==="과"?9279574:Ai[R.kind]),Ee=Zd[R.kind]+(R.kind==="field"&&R.jimok?.003:0),Ue=R.kind==="field"?R.rowNormal??Di(R.points):null,qe=M.length/3;for(const{rings:Xe,faces:Te}of Se){if(ye&&R.channel){jd(Xe,Te,Ee,w,S,k);continue}const Ke=Xe.flat();for(const[ht,dt,X]of Te)for(const he of[ht,X,dt]){const[ae,ie]=Ke[he];if(de){d.push(ae,Ee+(c?.seaDatum??0),ie),g.push(n[0]-P*ae-H*ie,n[1]+H*ae-P*ie);continue}if(R.kind==="beach"){m.push(ae,Ee,ie),v.push(He.r,He.g,He.b);continue}if(!ye){const le=n[0]-P*ae-H*ie,Pe=n[1]+H*ae-P*ie;p.push(le,Pe,R.kind==="estate"?-1:Ue?R.jimok==="답"?3:R.jimok==="과"?4:R.jimok==="전"?2.2:2:R.kind==="wood"?1:0),h.push(Ue?le*Ue[0]+Pe*Ue[1]:0)}(ye?M:x).push(ae,Ee,ie),(ye?L:y).push(He.r,He.g,He.b),ye&&A.push(n[0]-P*ae-H*ie,n[1]+H*ae-P*ie)}}M.length/3>qe&&C.push({area:R,start:qe,end:M.length/3}),(R.kind==="wood"||R.kind==="park"||R.kind==="estate")&&B.push(R)}for(const R of u)B.push(R);const j=()=>{Fa(i,"지도 녹지",x,y,.96);const R=i.getObjectByName("지도 녹지");return R&&R.geometry.setAttribute("cover",new yt(p,3)),R&&R.geometry.setAttribute("rowPhase",new yt(h,1)),Xs(i,R)};Fa(i,"지도 수면",M,L,.34);const D=i.getObjectByName("지도 수면");if(D&&(i.userData.sampleInlandWater=Vd(D,C,A)),Fa(i,"지도 수로",w,S,.56),w.length&&Id(i.children.at(-1),k),m.length){Fa(i,"지도 해변",m,v,1);const R=i.children.at(-1).material;R.onBeforeCompile=$=>{$.vertexShader=`varying vec2 sandPoint;
`+$.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),$.fragmentShader=`varying vec2 sandPoint;
`+$.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(d.length){const R=new $t;R.setAttribute("position",new yt(d,3)),R.setAttribute("uv",new yt(g,2));const $=new Qt(R,Dc(i,b,r));$.name="지도 바다 · 해안선",$.userData.siteBackdrop=$.userData.__noGtao=!0,i.add($)}if(!B.length)return j(),i;const I=new Set,ne=Os(),Le=Os(),Ce=e.full||e,T=t.map(R=>({points:[R.a,R.b],radius:R.width/2})),_=(e.buildings||[]).filter(R=>R.residential&&R.sign&&R.height>=18),q=[...Ce.buildings||[],...e.extra||[]],V=(Ce.land||[]).filter(R=>R.points?.length),K=[...new Set([...V,...e.land||[]])].filter(R=>R.kind==="field"&&R.points?.length);let Q=0;const ee=!!(l||u.length),ue=ee?220:96;let Me=B.filter(R=>R.kind==="wood").length;for(const R of B){const $=R.kind==="estate",de=R.kind==="park",Se=de?48:$?96:ue;let ye=Se;if(R.kind==="wood"&&(ye=I.size+Math.ceil((Se-I.size)/Math.max(1,Me)),Me--),!(I.size>=ye))for(const{p:He,seed:Ee}of Qd(R,n,ee)){if(I.size>=ye)break;const Ue=de?1.68+oo(Ee+2)*1.2:$?1.72+oo(Ee+2)*1.28:1.8+oo(Ee+2)*1.55;if($){if(Q>=48)break;if(!_.some(Te=>{const Ke=nt(Te,He,!0);return Ke>16&&Ke<361})||V.some(Te=>Pa(He,Te,Ue)))continue}if(I.has(Ee)||!Ka(He,R.points)||Uo(He,R.points,Ue)||R.holes?.some(Te=>Ka(He,Te)||Uo(He,Te,Ue))||K.some(Te=>Pa(He,Te,Ue))||U.some(Te=>Pa(He,Te,Ue))||q.some(Te=>Pa(He,Te,Ue))||T.some(Te=>Uo(He,Te.points,Te.radius+($?Ue:.4),!1))||Ce.roads?.some(Te=>Uo(He,Te.points,Ue+(Te.width||5)/2+.5,!1)))continue;const[qe,Xe]=f(He);if(!(Math.abs(qe)<a/2+Ue+1&&Math.abs(Xe)<s/2+Ue+1)){if(I.add(Ee),$){Q++;const[Te,Ke]=He,ht=(dt,X)=>{const he=Te+X*Ue*Math.cos(dt),ae=Ke+X*Ue*Math.sin(dt),[ie,le]=f([he,ae]);x.push(ie,to-.008,le),y.push(.14,.21,.075),p.push(he,ae,-2-X),h.push(0)};for(let dt=0;dt<10;dt++)ht(0,0),ht((dt+1)*Math.PI/5,1),ht(dt*Math.PI/5,1)}S1(de||l&&!$?ne:Le,qe,Xe,Ue,Ee,o*Math.PI/180,R.kind==="wood",c?.(qe,Xe)??0)}}}const xe=j();return Qa(i,"공원 조경 · 위치 추정",ne,xe),Qa(i,"수림 표현 · 위치 추정",Le,xe),i}const Yd=.076;function qd(e){let t=0,o=1,n=0;for(let a=0,s=e.length-1;a<e.length;s=a++){const r=e[a][0]-e[s][0],c=e[a][1]-e[s][1],l=Math.hypot(r,c);if(l>t){t=l;const i=r<0||r===0&&c<0?-1:1;o=r*i/l,n=c*i/l}}return[o,n]}function er(e){let t=1/0,o=1/0,n=-1/0,a=-1/0;for(const[s,r]of e)t=Math.min(t,s),n=Math.max(n,s),o=Math.min(o,r),a=Math.max(a,r);return[t,o,n,a]}function Kd(e,t,o,n,a){const{rings:s}=e,[r,c,l,i]=er(s[0]),u=[];if(t>0&&o>0&&Io(s[0],t,o,s.slice(1))){const f=t/2+.4,h=o/2+.4;u.push([[[-f,-h],[f,-h],[f,h],[-f,h]]])}for(const f of n)f.r<=r||f.l>=l||f.t<=c||f.b>=i||u.push(f.rings);for(const f of a)f.r<=r||f.l>=l||f.t<=c||f.b>=i||u.push(f.rings);if(!u.length)return[e];try{return la.difference(s,...u).map(([h,...p])=>Pn({points:h,holes:p},m=>m,2048)).filter(Boolean)}catch{return[e]}}const $d=`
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

  vec2 spinA=mat2(.829,-.559,.559,.829)*groundUV;
  vec2 spinB=mat2(-.309,.951,-.951,-.309)*groundUV;
  float fine=1.-smoothstep(.04,.16,pixel);
  float nMacro=noiseSite(groundUV*.15+vec2(3.1,6.4));
  float nMid=noiseSite(spinA*1.15);
  float nGrit=noiseSite(spinB*3.3);
  float nBand=noiseSite(groundUV*vec2(.08,.58)+vec2(4.4,patina));
  float proc=(nMacro-.5)*2.05+(nMid-.5)*1.25+(nBand-.5)*1.35+(nGrit-.5)*.48*fine+(patina-.5)*.34;
  float parkLift=clamp(2.08+proc,.58,3.40);
  diffuseColor.rgb*=clamp((.97+.44*(aggregate-.5)+.15*(patina-.5))*parkLift,.55,3.35);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.21,.22),stopper*.82);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.90,.89,.84),paint);
  float damp=siteWet*clamp(.78+.36*(patina-.5),.55,1.);
  diffuseColor.rgb*=1.-damp*.35;
  float dusting=siteSnow*smoothstep(.24,.78,aggregate+.20*(patina-.5));
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.62,.68,.74),dusting*(1.-paint*.35));
`;function Jd(){const e={value:0},t={value:0},o={value:0},n=new bo({color:4671820,roughness:.94,side:jn});return n.customProgramCacheKey=()=>"site-parking-v2",n.userData.apply=a=>{e.value=+!!a?.night,t.value=+(a?.weather==="rain"),o.value=+(a?.weather==="snow")},n.onBeforeCompile=(a,s)=>{if(Object.assign(a.uniforms,{siteNight:e,siteWet:t,siteSnow:o}),a.vertexShader=`attribute vec4 parking;
varying vec3 sitePos;
varying vec4 vParking;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;
vParking=parking;`),a.fragmentShader=`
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
    `+a.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 groundUV=sitePos.xz;
      float pores=hashSite(floor(groundUV*29.));
      float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
      ${$d}
    `),a.fragmentShader.includes("asphaltAlbedo"))return;const r=hl(),c=s?.capabilities?.getMaxAnisotropy?.()||8;for(const l of[r.albedo,r.rough])l.anisotropy=Math.min(16,c);Object.assign(a.uniforms,{asphaltAlbedo:{value:r.albedo},asphaltRough:{value:r.rough}}),a.fragmentShader=`uniform sampler2D asphaltAlbedo,asphaltRough;
`+a.fragmentShader,a.fragmentShader=a.fragmentShader.replace("float dusting=siteSnow",`
      vec2 parkP=sitePos.xz;
      float lA=dot(texture2D(asphaltAlbedo,parkP/2.8).rgb,vec3(.2126,.7152,.0722));
      float lB=dot(texture2D(asphaltAlbedo,mat2(.788,-.616,.616,.788)*parkP/8.1).rgb,vec3(.2126,.7152,.0722));
      float rel=mix(lA,lB,.45)/.1105;
      float scan=clamp(mix(1.,rel,.74),.66,1.50);
      diffuseColor.rgb*=mix(scan,1.,clamp(paint,0.,1.)*.7);
      float dusting=siteSnow`),a.fragmentShader=a.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      roughnessFactor=clamp(mix(roughnessFactor,texture2D(asphaltRough,sitePos.xz/2.8).g,.55),.74,.99);`)},n}function e2({data:e,project:t,w:o=0,d:n=0,level:a}){if(!e)return null;const s=(Array.isArray(e.parking)?e.parking:[]).filter(y=>Array.isArray(y?.points)&&y.points.length>=3);if(!s.length)return null;const r=[...e.buildings||[],...e.extra||[]],c=[];for(const y of r){if(!y?.points?.length||y.size)continue;const M=Pn(y,t,512);if(!M)continue;const[L,w,S,k]=er(M.rings[0]);c.push({rings:M.rings,l:L-.2,b:w-.2,r:S+.2,t:k+.2})}const l=[],i=[],u=[],f=[],h=[];let p=0,m=0;const v=new Set;for(const y of s.slice(0,64)){const M=Pn(y,t,2048);if(!M)continue;const L=M.rings[0],w=Math.abs(cn(L))/2;if(w<28)continue;const[S,k,C,A]=er(L),z=[Math.round((S+C)*2),Math.round((k+A)*2),Math.round(w/4)].join(":");if(v.has(z))continue;v.add(z);let[P,H]=qd(L),B=-H,U=P,N=1/0,F=-1/0,E=1/0,j=-1/0;for(const[Q,ee]of L){const ue=Q*P+ee*H,Me=Q*B+ee*U;N=Math.min(N,ue),F=Math.max(F,ue),E=Math.min(E,Me),j=Math.max(j,Me)}if(j-E>F-N){[P,H,B,U]=[B,U,-P,-H],N=1/0,F=-1/0,E=1/0,j=-1/0;for(const[Q,ee]of L){const ue=Q*P+ee*H,Me=Q*B+ee*U;N=Math.min(N,ue),F=Math.max(F,ue),E=Math.min(E,Me),j=Math.max(j,Me)}}const D=F-N,I=j-E,ne=(N+F)*.5,Le=(E+j)*.5,Ce=Math.max(0,D*.5-1.05),T=Math.max(0,I*.5-1.05),_=I>=13.5&&D>=5.5?2:I>=6.2&&D>=5?1:0,q=_===2?T:_===1?-T:0,K=Kd(M,o,n,c,u).filter(Q=>Math.abs(cn(Q.rings[0]))/2>=18);if(K.length){u.push({rings:M.rings,l:S,b:k,r:C,t:A}),h.push({points:L,holes:M.rings.slice(1),halfU:Ce,l:S,r:C,t:A,bt:k}),p++;for(const Q of K)m+=Math.abs(cn(Q.rings[0]))/2;for(const Q of K){const ee=Q.rings.flat();for(const[ue,Me,xe]of Q.faces)for(const R of[ue,xe,Me]){const[$,de]=ee[R],Se=$*P+de*H-ne,ye=$*B+de*U-Le;l.push($,Yd,de),f.push(p-1),i.push(Se,ye,Ce,q)}}}}if(!l.length)return null;const d=new $t;d.setAttribute("position",new yt(l,3)),d.setAttribute("parking",new yt(i,4)),d.setAttribute("lotId",new yt(f,1)),a?qa(d,a):d.computeVertexNormals();const g=d.attributes.lotId.array;d.deleteAttribute("lotId");const b=Jd();b.userData.setVehicles=(y=[])=>{const M=h.map(w=>y.some(({x:S,z:k})=>S>=w.l&&S<=w.r&&k>=w.bt&&k<=w.t&&nt(w,[S,k],!0)===0)?0:w.halfU),L=d.attributes.parking;for(let w=0;w<L.count;w++)L.setZ(w,M[g[w]]);L.needsUpdate=!0};const x=new Qt(d,b);return x.name="지도 주차장",Object.assign(x.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:p,areaM2:Math.round(m)}),x.receiveShadow=!0,x}function t2({data:e,bearing:t=180,offset:o=[0,0],w:n,d:a,terrain:s,connected:r=!1,wake:c}){const l=j0({terrain:s,data:e,bearing:t,offset:o,w:n,d:a,connected:r});let i=null,u;const f=l&&Object.assign((G,J)=>l(G,J)+(i?.height(G,J)||0),l),h=new wo;h.name="현장 주변 · 지도 윤곽",h.userData.siteBackdrop=!0,h.position.set(n/2,0,a/2),h.scale.x=-1;const p=t*Math.PI/180,m=Math.cos(p),v=Math.sin(p),d=G=>In(G,t,o),g=p0(),b=[],x=dd(c);let y=!1,M=!1;const L=[];function w(){if(x.show(y),M)for(const G of L)G.visible=!1}const S=f?.connected?Uc(e,s):null,{visual:k,junctions:C}=Gs(e),A=new Map,z=zd(k,d,n,a,C,A),P=[],H=rl(k,d,n,a,o,A,s,P),B=Xd({data:k,edges:H,bearing:t,offset:o,w:n,d:a,shore:S,level:f,continuous:!!f?.connected});if(h.add(B),f)for(const G of B.children)(G.name==="지도 녹지"||G.name==="지도 해변"||G.name==="지도 수로")&&qa(G.geometry,f);const U=e2({data:k,project:d,w:n,d:a,level:f});U&&h.add(U);const N=new Map,F=[],E=new Map;function j(G){return N.has(G)||N.set(G,{pos:[],rgb:[],attr:[]}),N.get(G)}function D(G,J,fe,re,O){for(const pe of[J,fe,re])G.pos.push(pe[0],pe[1],pe[2]),G.attr.push(pe[3]||0,pe[4]||0,pe[5]||0,pe[6]||0);for(let pe=0;pe<3;pe++)G.rgb.push(O.r,O.g,O.b)}function I(G,J,fe,re,O,pe){D(G,J,fe,re,pe),D(G,re,O,J,pe)}let ne=pd,Le=0,Ce=0,T=0,_=0,q=0;const V=e.extra?[...e.buildings,...e.extra]:e.buildings,K=$h(V,G=>{const J=Pn(G,d);if(!J)return!1;const{rings:fe}=J;return!Io(fe[0],n,a,fe.slice(1))||!G.size&&br(fe,n,a)}),Q=ts(e),ee=(e.land||[]).filter(G=>G.kind==="field"&&G.points?.length&&["전","답","과"].includes(G.jimok)),ue=zc(V,e.shops),Me=rd(V,ee,e.industrialZones,ue),xe=ld(e.roads||[],d),R=[],$=f?.connected?e.distantBuildings:null;let de=0;function Se(G,J){for(let fe=0;fe<G.length+(J?.length||0);fe++){const re=fe>=G.length,O=re?J[fe-G.length]:G[fe];if(!re&&K.has(O))continue;const pe=Pn(O,d);if(!pe)continue;const{rings:me,faces:Fe}=pe;if(Io(me[0],n,a,me.slice(1))){if(O.roofEvidence)continue;if(re||O.size||!br(me,n,a)){!re&&!O.size&&T++;continue}}const Ze=me[0].reduce(([ut,bt],[St,zt])=>[ut+St,bt+zt],[0,0]),Qe=ue.get(O),We=Qe?.length&&!O.residential&&!O.industrial,Ye=O.estimated&&!O.explicitHeight&&!O.registryHeight&&O.floors&&O.height===O.floors*3,Ge=!O.building&&O.landmark?.category==="school"&&!O.residential&&O.industrial!==!0&&(!O.useGroup||["school","unknown"].includes(O.useGroup)),pt=O.building==="house"?2.8:O.building==="greenhouse"?3.1:O.building==="barn"?3.8:O.building==="religious"?4.2:Ge||O.building==="school"?3.6:We||O.building==="retail"?3.5:3;let De=O.industrial&&O.floors===1&&O.estimated&&!O.registryHeight&&!O.explicitHeight?Math.max(6,O.height):Ye?pt*O.floors:Math.min(re?650:400,Math.max(2,Number(O.height)||7));const $e=j(O.roofEvidence?"aerial-halls":re?"skyline":Math.round(Math.atan2(Ze[0],Ze[1])*12/Math.PI));let ft=f?f(Ze[0]/me[0].length,Ze[1]/me[0].length):0;const wt=me[0],Pt=wt.reduce((ut,bt,St)=>{const zt=wt[(St+1)%wt.length];return Math.max(ut,Math.hypot(bt[0]-zt[0],bt[1]-zt[1]))},0),se=Math.abs(cn(me[0]))/2,Ae=!!(e?.industrialZones?.length&&O.points?.length&&e.industrialZones.some(ut=>nt(ut,O.points[0],!0)===0)),Re=!re&&f?.connected&&Gh(O,se,Pt,Ae||Q==="industrial",We);Re&&(De=Re);const te={mesh:{visible:!0},start:$e.pos.length/3,rings:me,H:De+ft,base:ft};($e.parts??=[]).push(te),!re&&!O.roofEvidence&&E.set(O,te);const{kind:ze,seed:Oe,pitch:Je,levels:ot,ux:W,uy:be,shell:ve,roof:ke,accent:Y,design:ge,hall:we}=u0(O.points,De,O),Ie=!re&&!We&&Qf(O,De,{levels:ot,area:se,span:Pt,district:Q,inIndustrialZone:Ae,data:e});te.use=We?at.shop:Xf(O,De,{kind:ze,levels:ot,hall:we,district:Q,area:se,span:Pt,inIndustrialZone:Ae,crops:re?null:ee,ruralHouse:Ie}),te.ruralHouse=Ie&&te.use===at.house,te.ruralHouse&&(te.wallPaint=13),Ge&&(te.use===at.factory||te.use===at.warehouse)&&(te.use=at.school);const Be=te.use===at.barn&&Me.has(O);Be&&(te.use=at.greenhouse);const Ne=!!ge||!!O.levels||!!O.sign&&O.residential===!0&&De>=18,Ve=te.use===at.house&&Of(O);te.brickHouse=Ve;const{shell:lt,roof:ct}=c0(te.use,Oe,ve,ke,Ne,Ve,te.ruralHouse);if(te.use===at.other&&O.official&&O.useGroup==="office"&&!Ne&&(te.wallPaint=12),f?.connected&&!re&&!O.size&&!O.roofEvidence&&(te.use===at.factory||te.use===at.warehouse||Ge&&te.use===at.school)){!Ge&&(Ae||Q==="industrial")&&(De=Qh(O,De,se));const ut=O.estimated&&!O.explicitHeight&&!O.registryHeight&&(O.floors===1||O.floors===2)&&De>=4&&!O.holes?.length;ft=Oh(f,me,ft,De,ut),te.hallPlinth=!0,te.base=ft,te.H=ft+De}const rt=re?null:id(me[0],xe);Qe&&rt&&!O.industrial&&!O.residential&&R.push({...rt,project:d,base:ft,height:De-.23,levels:ot,shops:Qe,owner:te});const st=new mt(lt),et=new mt(ct),it=st.clone().multiplyScalar(.68),Rt=!re&&!O.size&&!Ne&&[at.house,at.factory,at.warehouse,at.barn].includes(te.use),Ht=(ut,bt)=>{Rt&&te.roof&&(te.roof.trim??=[]).push({start:ut,end:$e.pos.length/3,original:bt})},kt=me.flat(),Ct=ze===4&&!te.ruralHouse||te.use===at.factory||te.use===at.warehouse||te.use===at.barn,Nt=-W*m+be*v,Jt=-W*v-be*m,un=ut=>{const[bt,St]=kt[ut],zt=bt-kt[0][0],rn=St-kt[0][1];return[bt,De,St,(zt*Nt+rn*Jt)/(Ct?.72:3.6),(-zt*Jt+rn*Nt)/5,Ct?-2:-1,Oe]},Fn=O.estimated!==!1,sn=[at.house,at.factory,at.warehouse,at.religious,at.greenhouse,at.barn].includes(te.use),xn=O.roofFallback===!0,bn=!!(O.registryHeight||O.explicitHeight);let At=(Be||O.roof!=="flat"||xn)&&(Be||te.ruralHouse||O.industrial||O.building||xn&&sn||f?.connected&&(we>0||sn))&&!re&&!O.size&&Fn&&me.length===1&&(ot<=2||te.use===at.religious&&ot<=3)&&Ul(kt,te.use,De,Be);if(At&&bn&&(Be||te.use===at.greenhouse)&&(At=null),At&&bn){const ut=Math.min(At.rise,Math.max(0,De-2));ut<.15?At=null:(At={...At,rise:ut},De-=ut)}const Co=!!(At&&bn),co=At&&te.use===at.greenhouse&&ot===1&&(Be||!O.roof);if(co){if(f){const bt=(St,zt)=>-f(St,zt);bt.connected=f.connected;for(let St=0;St<kt.length;St++)ft=Math.max(ft,-Ya(bt,...kt.at(St-1),...kt[St]));te.base=ft,te.H=ft+De}const ut=[0,1,2,3].map(bt=>un((bt+At.i)%4));sd(ut,At.rise,(...bt)=>I($e,...bt,et),bt=>{te.H+=At.rise,Co&&(te.H=ft+De+At.rise),te.roof={block:O,end:$e.pos.length/3,original:et};for(const St of bt)D($e,...St.map(zt=>zt.slice(0,3)),st)})}else if(At){const[ut,bt,St,zt]=[0,1,2,3].map(Xt=>un((Xt+At.i)%4)),rn=(Xt,Rn)=>Xt.map((tn,Wt)=>Wt===1?De+At.rise:(tn+Rn[Wt])/2),Vt=rn(ut,bt),Zt=rn(St,zt);I($e,ut,Vt,Zt,zt,et),I($e,Vt,bt,St,Zt,et),te.H+=At.rise,Co&&(te.H=ft+De+At.rise),te.roof={block:O,end:$e.pos.length/3,original:et};const gt=Xt=>Xt.slice(0,3),en=(Xt,Rn,tn)=>{if(!Rt||!te.roof){D($e,gt(Xt),gt(Rn),gt(tn),st);return}const Wt=gt(tn);Wt[1]-=Math.min(.16,At.rise*.25),D($e,gt(Xt),gt(Rn),Wt,st);const hn=$e.pos.length/3;D($e,gt(Xt),Wt,gt(tn),it),D($e,Wt,gt(Rn),gt(tn),it),Ht(hn,it)};en(ut,bt,Vt),en(St,zt,Zt)}else{!re&&!O.size&&!O.roofEvidence&&(te.use===at.factory||te.use===at.warehouse)&&f?.limitRoof?.(me,ft+De);for(const[ut,bt,St]of Fe)D($e,un(ut),un(St),un(bt),et);!re&&!O.size&&(te.roof={block:O,end:$e.pos.length/3,original:et})}const $n=!re&&O.residential&&De>=18&&me.length===1&&ne>0&&vd({ring:me[0],H:De,U:Nt,V:Jt,shell:st,roof:et,quad:(...ut)=>I($e,...ut),budget:ne});if($n&&(ne-=$n.quads),!re)for(const ut of me)b.push({pts:ut,H:De,owner:te});const Jn=!re&&O.sign?Pc(me[0],Nt,Jt):null;for(const ut of me)for(let bt=0,St=ut.length-1;bt<ut.length;St=bt++){const[zt,rn]=ut[St],[Vt,Zt]=[ut[bt][0]-zt,ut[bt][1]-rn],gt=Math.hypot(Vt,Zt);if(gt<1e-6)continue;const en=ut===me[0]&&bt===rt?.i,Xt=te.use===at.factory||te.use===at.warehouse||te.use===at.barn,Rn=xe.length||!we?en:ut===me[0]&&Vt*Nt+Zt*Jt<-.8*we,tn=(O.industrial===!0||["factory","warehouse","barn"].includes(O.building)||(Ae||Q==="industrial")&&!O.residential&&gt>=9)&&!O.holes?.length,Wt=(De-.23)/Math.max(1,ot),hn=Xt&&Rn&&!re&&gt>=6&&De>=3&&(ot===1&&we>0||tn&&ot<=2&&Wt>=2.7),Bn=Xt?4.6:te.use===at.greenhouse?3.2:te.use===at.shop?3.3:te.use===at.religious?3.8:3.55,fo=re?Math.max(1,Math.round(gt/Je)):hn?Math.max(gt>=6?3:1,2*Math.floor(gt/Bn/2)+1):te.use===at.house?en?Math.min(4,Math.max(1,Math.round(gt/4.2))):Math.max(1,Math.min(2,Math.floor(gt/6.5))):Math.max(1,Math.round(gt/(en?Bn:Bn*1.4))),uo=hn?6+Math.min(.86,4.2/Wt):ze+.1+.8*((Oe+(bt+1)*.61803398875)%1),ho=(nn,yn,Ao)=>[zt+nn*Vt,yn,rn+nn*Zt,nn*fo-(hn||en&&te.use===at.shop?Math.floor(fo/2):0),yn*ot/(re?De:De-.23),Ao,Oe],En=(nn,yn,Ao,_o)=>I($e,ho(0,nn,_o),ho(1,nn,_o),ho(1,yn,_o),ho(0,yn,_o),Ao);if(!re&&(O.levels||O.sign&&De>=18)&&ut===me[0]){const nn=new mt(Y??7049602),yn=new mt(10197902),Ao=Us(gt);if(Ao<16&&(!O.housingFloors||Math.abs(Vt*Nt+Zt*Jt)<gt*.4)){if(En(0,3,yn,0),En(3,De-.23,st,0),Jn?.has(bt)){const Ot=h.children.length;x.add(h,te,O.sign,zt,rn,Vt,Zt,De,ge),h.children.length>Ot&&L.push(h.children[Ot])}const Hn=(Ot,wn)=>[zt+Ot*Vt-Zt*.04/gt,wn,rn+Ot*Zt+Vt*.04/gt],Gt=ge?.stripe??.24,Mn=De*(ge?.rise??1)-.23,_n=(Ot,wn,Vo,Nn,zo)=>I($e,Hn(Ot,Vo),Hn(wn,Vo),Hn(wn,Nn),Hn(Ot,Nn),zo);_n(.025,Gt,3,Mn,nn),ge&&(_n(Gt+.01,Gt+.027,3,De-.23,it),_n(.86,.98,3,Math.min(.39*De,15),nn),.13*De>3&&_n(Gt+.027,.86,3,Math.min(.13*De,5.5),yn))}else if(Ao<6)En(0,De-.23,st,gt>=2.1?uo:0);else{const Hn=Math.max(1,Math.round((gt+1e-9)/12)),Gt=(Mn,_n,Ot,wn)=>[zt+Mn*Vt-Ot*Zt/gt,_n,rn+Mn*Zt+Ot*Vt/gt,Mn*Hn*3,_n*ot/(De-.23),wn,Oe];for(let Mn=0;Mn<Hn;Mn++){const _n=Mn/Hn,Ot=(Mn+1/3)/Hn,wn=(Mn+1)/Hn,Vo=(Nn,zo,pr,mr,El,ca)=>I($e,Gt(Nn,pr,zo,ca),Gt(mr,pr,zo,ca),Gt(mr,De-.23,zo,ca),Gt(Nn,De-.23,zo,ca),El);Vo(_n,0,0,Ot,nn,uo),Vo(Ot,.57,0,wn,st,uo);for(const Nn of[Ot,wn])I($e,Gt(Nn,0,0,0),Gt(Nn,0,.57,0),Gt(Nn,De-.23,.57,0),Gt(Nn,De-.23,0,0),it);I($e,Gt(Ot,De-.23,0,0),Gt(wn,De-.23,0,0),Gt(wn,De-.23,.57,0),Gt(Ot,De-.23,.57,0),et)}}}else{const nn=O.residential&&De>=18&&Us(gt)<=16&&Math.abs(Vt*Nt+Zt*Jt)<.2*gt,yn=!re&&!nn&&gt>2&&De>=2.6&&De<3.5&&te.use!==at.other&&(!we||te.use===at.house||te.use===at.shop||te.use===at.greenhouse||te.use===at.barn);yn&&(te.low??=[]).push($e.pos.length/3),(en||hn)&&(te.front??=[]).push($e.pos.length/3),En(0,re?De:De-.23,st,!nn&&gt>2&&(De>=3.5||(we>0||yn)&&!re)?uo:0)}if(!re)if($n)En(De-.23,De+$n.rise,st,0);else{const nn=$e.pos.length/3;En(De-.23,De,it,0),Ht(nn,it)}}if(f){for(let ut=te.start*3+1;ut<$e.pos.length;ut+=3)$e.pos[ut]+=ft;for(const ut of me)for(let bt=0;bt<ut.length;bt++){const[St,zt]=ut.at(bt-1),[rn,Vt]=ut[bt],Zt=Math.ceil(Math.hypot(rn-St,Vt-zt)/(re?16:6));let gt=St,en=zt;for(let Xt=1;Xt<=Zt;Xt++){const Rn=Xt/Zt,tn=St+(rn-St)*Rn,Wt=zt+(Vt-zt)*Rn,hn=Ya(f,gt,en,tn,Wt)-.2;if(hn<ft-.2){const Bn=co||te.hallPlinth?Math.max(hn,ft-.32):hn;if(I($e,[gt,Bn,en],[tn,Bn,Wt],[tn,ft,Wt],[gt,ft,en],it),Bn>hn){const fo=(uo,ho,En)=>[uo,ho,En,Math.hypot(uo-St,En-zt),Bn-ho,0,-1];I($e,fo(gt,hn,en),fo(tn,hn,Wt),fo(tn,Bn,Wt),fo(gt,Bn,en),it)}}gt=tn,en=Wt}}}te.end=$e.pos.length/3,!O.roofEvidence&&(re?de++:O.size?Ce++:Le++)}}Se(V,$);const ye=j("roads");for(const G of e.roads){const J=oa(G);let fe;for(const re of G.points){const O=d(re);if(fe&&ra(fe,O,n/2+J,a/2+J)){G.bridge===!0?q++:_++;break}fe=O}}const He=[],Ee=[];for(const G of k.roads){const J=qu(G,Q,e)?{...G,ruralThrough:!0}:G,{paving:fe,curb:re,margin:O}=g.startRoad(J,ye.pos.length/3),pe=G.points.map(d),me=oa(G);if(G.bridge===!0){Rd(pe,me,C.get(G),(...We)=>I(ye,...We),b,fe);continue}const Fe=ll(pe,me+O),Ze=Fl(J);let Qe=0;for(let We=1;We<pe.length;We++){const[Ye,Ge]=pe[We-1],[pt,xt]=pe[We],De=pt-Ye,$e=xt-Ge,ft=Math.hypot(De,$e);if(ft<.01)continue;const wt=(se,Ae,Re,te=0,ze=0)=>{const Oe=Fe[We-1],Je=Fe[We],ot=$e/ft,W=-De/ft;return[Ye+De*se+Ae*((Oe?.[0]??ot)*(1-se)+(Je?.[0]??ot)*se),Re,Ge+$e*se+Ae*((Oe?.[1]??W)*(1-se)+(Je?.[1]??W)*se),Ae,Qe+ft*se,te,ze]},Pt=G.roadClass==="path"?.106:.12;for(const[se,Ae,Re]of[[me+O,.087,re],[me,Pt,fe]]){const te=se===me?me:0;for(const[ze,Oe,Je]of te?il(C.get(G),Qe,ft):[[0,1,0]]){if(Je&&te&&Ze&&ft*(Oe-ze)>=9){const ot=G.points[We-1],W=G.points[We],be=ve=>[ot[0]+ve*(W[0]-ot[0]),ot[1]+ve*(W[1]-ot[1])];He.push({first:ye.pos.length/3,line:G,a:be(ze),b:be(Oe)})}if(te&&ft*(Oe-ze)>=5&&Dl(G)){const ot=G.points[We-1],W=G.points[We],be=ve=>[ot[0]+ve*(W[0]-ot[0]),ot[1]+ve*(W[1]-ot[1])];Ee.push({first:ye.pos.length/3,line:G,a:be(ze),b:be(Oe)})}I(ye,wt(ze,se,Ae,te,Je),wt(ze,-se,Ae,te,Je),wt(Oe,-se,Ae,te,Je),wt(Oe,se,Ae,te,Je),Re)}for(const ze of We===1?[0,1]:[1]){if(Fe[We-1+ze])continue;const Oe=Je=>[Ye+De*ze+se*Math.cos(Je*Math.PI/6),Ae-.009,Ge+$e*ze+se*Math.sin(Je*Math.PI/6)];for(let Je=0;Je<12;Je++)D(ye,wt(ze,0,Ae-.009),Oe(Je),Oe(Je+1),Re)}}Qe+=ft}}for(const{line:G,tris:J}of g1(k.roads,d)){const{paving:fe}=g.startRoad({...G,lanes:1,width:3},ye.pos.length/3);for(const[re,O,pe]of J)D(ye,re,O,pe,fe)}if(z.length){g.startRoad({surface:"asphalt"},ye.pos.length/3);const G=new mt(15329503);for(const[J,fe,re,O]of z)I(ye,J,fe,re,O,G)}function Ue(){for(const[G,J]of N){if(!J.pos.length)continue;const fe=new $t;if(fe.setAttribute("position",new yt(J.pos,3)),fe.setAttribute("color",new yt(J.rgb,3)),fe.computeVertexNormals(),fe.setAttribute("street",new yt(J.attr,4)),G!=="roads"){const O=new Uint8Array(J.pos.length/3);for(const pe of J.parts){const me=pe.brickHouse?80:0;O.fill((pe.wallPaint??pe.use)+me,pe.start,pe.end);for(const Fe of pe.low||[])O.fill((pe.ruralHouse?13:pe.use)+20+me,Fe,Fe+6);for(const Fe of pe.front||[])O.fill(O[Fe]+40,Fe,Fe+6)}fe.setAttribute("facadeUse",new Bs(O,1))}if(G==="roads"){g.bindRoads(fe);const O=Zh(fe,He,Ee);f&&qa(fe,f),O()}const re=new Qt(fe,G==="roads"?g.road:g.wall);re.userData.siteBackdrop=!0,re.userData.__noGtao=!0,re.receiveShadow=!0,h.add(re),J.mesh=re,G==="skyline"&&(re.name="원경 건물"),G!=="roads"&&F.push({mesh:re,parts:J.parts,far:G==="skyline",outside:!1})}N.clear()}Ue();const qe=F.length,Xe=b.length,Te=ki(H,d,f);Te&&h.add(Te);const Ke=ki(P,d,f);Ke&&(Ke.visible=!1,Ke.name="걸어보기 · 공장 진입로 양옆 추정 철망",h.add(Ke));const ht=[[0,0],[-n/2,-a/2],[n/2,-a/2],[-n/2,a/2],[n/2,a/2]],dt=an-Math.max(Math.abs(o[0]),Math.abs(o[1]));let X,he,ae,ie,le;const Pe=Ih(ye.mesh,t,o),je=Vh(ye.mesh,Ee);function _e(G,J){if(ae===G&&ie===J)return;clearTimeout(le),ae=G,ie=J;const fe=fi(G,o),re=ye.mesh?.geometry.attributes.roadInfo;u?.(),u=null,i?.dispose(),i=null,delete h.userData.dirtDetail;const O=G?.sourceStats;if(fe&&l?.connected&&O?.zoom===19&&O.total>0&&O.exact===O.total){const Qe=(e.land||[]).some(Ge=>Ge.kind==="construction"||Ge.kind==="fill")?"construction":"ordinary",We=(e.confirmedOrdinarySoil||[]).filter(Ge=>Ge.points?.length>=3),Ye=Qe==="ordinary"&&We.length?(Ge,pt,xt,De)=>We.some($e=>nt($e,[xt,De],!0)===0):void 0;u=Nd({data:e,grid:fe,bearing:t,offset:o,w:n,d:a,baseLevel:l,cacheKey:G.texture.image,mode:Qe,confirmed:Ye,low:(globalThis.window?.__neoMemTier||0)>=2},Ge=>{u=null,!(!Ge||Ge.failure)&&(i=Ge,h.add(Ge.mesh,Ge.rock,Ge.weeds),Ge.contact&&h.add(Ge.contact),h.userData.dirtDetail=Ge.stats,c?.())})}let pe=!1,me=0;if(re)for(const Qe of He){const We=fe&&kh(fe,Qe.line,Qe.a,Qe.b);We&&me++,Wh(re,Qe,We)&&(pe=!0)}pe&&(re.needsUpdate=!0),B.userData.sampleInlandWater?.(fe,J,o),Pe(fe),je(fe),he&&(he.removeFromParent(),he.geometry.dispose(),he.material.dispose(),he=null);const Fe=fe?Nl(fe,e,d,n,a):[];fe&&(he=ci(Fe,f)),he&&h.add(he),U?.material.userData.setVehicles(he?.userData.vehicles),h.userData.aerialPaint=me,h.userData.aerialCars=he?.userData.count||0;const Ze=G?.sourceStats;Ze?.zoom===19&&Ze.total>0&&Ze.exact===Ze.total&&globalThis.window&&(window.__neoMemTier??0)<2&&Fe.length<384&&(le=setTimeout(()=>{if(ae!==G||ie!==J)return;const Qe=fi(G,o,!0);if(!Qe)return;const Ye=Dh(Qe,e,d,$e=>{const[ft,wt]=In($e,360-t);return[ft+o[0],wt+o[1]]},n,a),Ge=new Set((he?.userData.vehicles||[]).map($e=>$e.x+":"+$e.z)),pt=Fe.filter($e=>Ge.has($e.x+":"+$e.z)),xt=Uh(pt,Ye);if(xt.length<=pt.length)return;const De=ci(xt,f);if(!De||De.userData.count<=(he?.userData.count||0)){De?.geometry.dispose(),De?.material.dispose();return}he&&(he.removeFromParent(),he.geometry.dispose(),he.material.dispose()),he=De,h.add(he),U?.material.userData.setVehicles(he.userData.vehicles),h.userData.aerialCars=he.userData.count,c?.()},220))}const Z=ml(b,B.userData.treeShadows,f);if(Z&&f){const G=Z.mesh.geometry;Z.mesh.geometry=fr(G,f,!0),G.dispose()}Z&&h.add(Z.mesh);const ce=ud(h,R);return{group:h,shore:S,count:Le,distantCount:de,illustrated:Ce,omitted:T,cutRoads:_,cutBridges:q,walls:b,level:f,setAerial(G,J,fe){jc(S,G?J?.far:null,o);const re=F.splice(qe);for(const{mesh:pe}of re)pe.removeFromParent(),pe.geometry.dispose();if(b.length=Xe,G&&Q==="industrial"&&J?.near){const pe=Kh(J.near,e,o);pe.length&&(Se(pe,null),Ue())}h.userData.inferredHalls=F[qe]?.parts.length||0,(re.length||h.userData.inferredHalls)&&(X=null,Z?.refresh());const O=G&&J?.near?Array.isArray(fe)?fe:rr(J.near,e.roads,o):[0,0];od(F,G?J:null,O),_e(G?J?.near:null,G?J?.far:null),g.setAerial(G),M=G===!0,w()},baseAt:(G,J,fe)=>E.get(G)?.base??f?.(J,fe)??0,displayed:G=>!!E.get(G)?.mesh?.visible,lighting(G){B.userData.applyWater?.(G),B.userData.applySeason?.(G),U?.material.userData.apply?.(G),Te?.material.userData.weather(G.weather),Ke?.material.userData.weather(G.weather),g.apply(G),y=G.night;const J=G.sun;Z?.paint(G.weather,G.night,J?.dir?{dir:[-J.dir[0],J.dir[1],J.dir[2]]}:J,G.season)},update(G,J=!1){Ke&&(Ke.visible=J);const fe=n/2-G.position.x,re=G.position.z-a/2,O=G.position.y;if(!X||X.x!==fe||X.z!==re||X.h!==O||X.walking!==J){X={x:fe,h:O,z:re,walking:J};let pe=!1;for(const me of F)if(me.far){const Fe=Math.max(Math.hypot(fe,re),Math.hypot(n,a)/2)>=dt;(Fe||me.outside)&&vi(me,ht,fe,O,re,J),me.outside=Fe}else vi(me,ht,fe,O,re,J)&&(pe=!0);pe&&(ce.sync?.(),Z?.refresh())}w()},dispose(){clearTimeout(le),u?.(),u=null,i?.dispose(),i=null,h.removeFromParent(),Z?.dispose(),B.removeFromParent();for(const G of B.children)G.geometry.dispose(),G.material.dispose();ce();for(const G of h.children)G.geometry.dispose();he?.material.dispose(),ae=null,U?.material.dispose(),Te?.material.dispose(),Ke?.material.dispose(),x.dispose(),g.dispose(),S?.dispose()}}}function n2(e,t){if(!e?.sun||!t?.sun)return!1;const o=e.sun,n=t.sun;if(o.alt!==n.alt||o.az!==n.az||!o.dir||!n.dir||o.dir.length!==n.dir.length||o.dir.some((s,r)=>s!==n.dir[r]))return!1;const a=Object.keys(e);return a.length===Object.keys(t).length&&a.every(s=>s==="sun"||Object.hasOwn(t,s)&&Object.is(e[s],t[s]))}function p2(e,t,o,n){const{scene:a,camera:s,w:r,d:c}=e;let l,i,u,f,h,p;const m=a.children.find(P=>P.userData.reviewGround),v=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,d=a.children.filter(P=>P.userData.yardStripe),g=new Set,b={value:null},x=[-.55,.64,.53],y=v?Du(e,m,n):null;let M=null,L=null;function w(){if(!(!i?.group.visible||!p))return m?.geometry?.orbitSurface?.(r/2-s.position.x,s.position.z-c/2)}function S(){M&&s.near===M.near&&(s.near=M.base,s.updateProjectionMatrix()),M=null}function k(){if(S(),!!u){y?.pause(),t.walkSurface=null,t.siteSolids=null,p?.(),p=null,h?.apply(null),l?.apply(null),f&&(f.visible=!1),i&&(i.group.visible=!1);for(const P of g)P.visible=!0;g.clear()}}function C(){if(u){if(i){i.group.visible=!0;for(const H of d)H.visible&&(g.add(H),H.visible=!1);i.update(s,!!(t.fp?.on||t.fp?.trans)),i.lighting(u);const P=new Map;for(const{pts:H,owner:B}of i.walls||[])P.has(B)||P.set(B,[]),P.get(B).push(H.map(([U,N])=>[r/2-U,c/2+N]));t.siteSolids=[...P.values()]}if(f&&(f.visible=!0),l.apply({...u,mapped:!!i}),b.value=u.sun?.dir||x,i?.level&&!p&&(p=T0(a,i.level,{...u,w:r,d:c,groundSun:b,grain:l.grain,shore:i.shore})),p){const P=i.level,H=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:c/2,radius:H,height(B,U){const N=r/2-B,F=U-c/2,E=H/Math.max(H,Math.hypot(N,F));return P(N*E,F*E)}}}h.apply(u),p?y?.show(u,i,P=>{const H={...u,sun:P};t.siteSun=P?.alt>0?P:null,o(t.siteSun?"현장":"기본"),i.lighting(H),l.relight(),b.value=P?.dir||x}):(y?.dispose(),y?.showVector(u,i)),n()}}function A(P,H=!1){if(H&&n2(u,P)||!P&&!u)return;if(k(),(!P?.data||u?.data!==P.data||u?.terrain!==P.terrain||u?.bearing!==P.bearing||u?.offset!==P.offset)&&(i?.dispose(),i=null),(!f||!P||u?.terrain!==P.terrain||u?.offset!==P.offset||u?.bearing!==P.bearing||u?.data!==P.data||u?.season!==P.season||u?.weather!==P.weather||u?.night!==P.night)&&(f?.dispose(),f=null),u=t.siteContext=P,!u){y?.dispose(),o("기본");return}try{l??=Gu(e),h??=ic(e),P.data&&!i&&(i=t2({...P,w:r,d:c,connected:v,wake:n}),a.add(i.group)),P.terrain&&!f&&(f=Ic({...P,w:r,d:c,waterOnly:!!i?.level?.connected,shore:i?.shore,seaDatum:i?.level?.seaDatum??0}),f&&a.add(f)),t.siteSun=P.sun?.alt>0?P.sun:null,o(t.siteSun?"현장":"기본"),C()}catch(U){throw k(),y?.dispose(),f?.dispose(),f=null,i?.dispose(),i=null,u=t.siteContext=null,o("기본"),U}}function z(){k(),y?.dispose(),f?.dispose(),f=null,l?.dispose(),i?.dispose(),h?.dispose(),h=null,i=null,l=null,u=null}return t.siteContext&&A(t.siteContext),{beforeFrame(P){return L=P,n(),()=>{L===P&&(L=null)}},apply:A,suspend:k,resume:C,dispose:z,active:()=>!!u,clearOrbit(){const P=w();P&&Number.isFinite(P.minimum)&&(s.position.y=Math.max(s.position.y,P.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(P,H)=>!!i?.group.visible&&tf(e,t,P,H,!!globalThis.__rot90),summary:()=>i?{buildings:i.count,...i.illustrated?{illustrated:i.illustrated}:{},omitted:i.omitted,cutRoads:i.cutRoads,...i.cutBridges?{cutBridges:i.cutBridges}:{}}:null,update(){if(!u||document.hidden)return!1;const P=L;if(P&&(L=null,P(),!u))return!1;if(i&&!t.fp?.on&&!t.fp?.trans&&s.position.y>40){const H=M&&s.near===M.near?M.base:s.near,B=s.position.y-(w()?.ground??0),U=Math.max(H,Math.min(12,B/32));U!==s.near&&(s.near=U,s.updateProjectionMatrix(),M={base:H,near:U})}else S();return i?.update(s,!!(t.fp?.on||t.fp?.trans)),i&&_c(e.renderer.domElement,s,u.bearing),ef(e,u,i,t.fp?.on||t.fp?.trans),!!l.update()||!!P}}}const Ra=(e,t,o)=>Math.max(t,Math.min(o,e));function o2({data:e,bearing:t=180,offset:o=[0,0]},n,a,s){const r=w=>In(w,t,o),c=[];for(const w of e.extra?[...e.buildings,...e.extra]:e.buildings){const S=lc(w,r);if(!S||Io(S[0],n,a,S.slice(1)))continue;const k=Math.sqrt(nt(w,o,!0)),C=Ra(w.height||5,2,400);let A=0,z=0;for(const P of S[0])A+=P[0],z+=P[1];c.push({distance:k,height:C,angle:Math.atan2(A,z)})}c.sort((w,S)=>w.distance-S.distance);const l=e.roads.map(w=>Math.sqrt(nt(w,o,!1))).sort((w,S)=>w-S),i=Math.max(n,a),u=c.slice(0,4),f=Math.max(0,...u.map(w=>w.height)),h=u[0]?.distance||0,p=l.length?Math.min(l[0]+9,u.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,i*10.2),Math.max(p,h+Math.min(35,14+f*.35),Math.min(1.8*h+20,(u.at(-1)?.distance||0)+12))));let v=Math.PI-.58,d=-1/0;for(let w=0;w<12;w++){const S=Math.PI-.58+w*Math.PI/6;let k=0;for(const C of u){const A=Math.cos(S-C.angle);k+=(A>.65?-3:-A)/(1+C.distance/50)}k>d&&(d=k,v=S)}const g=es({data:e,bearing:t,offset:o},n,a).filter(w=>w.kind!=="road"&&w.distance<100),b=g.filter((w,S)=>g.findIndex(k=>k.name===w.name)===S).slice(0,3);let x=m;if(b.length){let w=0,S=0;for(const k of b){const C=k.height>20?1.85:1;w+=C*k.x/k.distance,S+=C*k.z/k.distance,x=Math.max(x,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(w,S)>.45&&(v=Math.atan2(-w,-S))}const y=b.length&&e.extra?.length?1.06:Ra(.84+f*.002,.84,1.04),M=s>=1.8,L=Math.max(x*2/Ra(s,.42,1.22),Math.hypot(n,a)*(M?1.85:1.55)/Ra(s,.42,1));return{rx:y,ry:v,span:L,vx9:M?-.15:0,vy9:M?.087:0}}function m2(e,t,o,n,a){if(!e?.data)return!1;const{rx:s,ry:r,span:c,vx9:l,vy9:i}=o2(e,t,o,n.aspect),u={rx:s,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:i};if(!a(u))return!1;const h=2*(Math.hypot(n.position.x-t/2,n.position.z-o/2)/Math.cos(s))*Math.tan(n.fov*Math.PI/360);return a({...u,dk9:Math.max(1.5,c/h)})}export{d2 as Controls,m2 as moveOverview,p2 as siteView};
