const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Ht,bT as In,j as X,cD as La,cG as Yi,e as Ki,r as $i,_ as Ji}from"./index-CKVAdt_M.js";import{bM as tr,bN as vo,bO as er,bP as la,bQ as nr,bR as or,bS as ni,bT as oi,bU as os,bV as ar,bW as sr,bX as ir,bY as rr,bZ as lr,b_ as ai,b$ as as,c0 as cr,c1 as ss,c2 as fr,c3 as ur,c4 as hr,c5 as dr,c6 as pr,c7 as Qa,c8 as Jt,c9 as Pa,ca as Je,cb as bn,cc as Vo,cd as mr,ce as is,cf as Xn,cg as ta,ch as rs,ci as gr,cj as xr}from"./usePreviewWarm-hvvkIQHp.js";import{V as Ce,D as Dn,k as si,l as vr,L as tn,w as Ho,ar as Cn,al as br,I as ja,y as En,B as _e,F as ue,ay as Rn,x as yn,M as Be,f as te,az as ii,m as uo,t as Za,r as Yn,s as ea,J as Kn,aw as ri,aA as li,X as Ua,ao as Gn,ap as Xa,R as ho,aB as ci,ah as $n,b as cn,O as yr,o as wr,aC as ca,aD as fa,aE as Mr,W as fi,aF as Sr,S as po,a9 as ui,n as mo,aG as kr,aH as ls,C as Ar,aI as Cr,T as zr,a5 as hi,aJ as Lr,a2 as Pr,aK as jr}from"./vendor-three-Bqw9Q3Fk.js";import{n as na,f as Ur,s as eo,l as cs,a as di,t as We,b as rn,c as pi,i as go,d as Fr}from"./siteSources-retry-DixIwgmj.js";import{l as ua,a as Ir,b as Rr,s as en,h as mi,c as Br,d as Dr,e as gi,f as Er,g as _r,m as Nr,t as Vr}from"./siteEnvironment-retry-BjXPgLXX.js";import{b as fs}from"./siteLocator-retry-BkUbVPRx.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-CrR8N_ZO.js";function Hr(t,e,r){const n=t*Math.PI/180,s=Math.sin(n),a=Math.cos(n);return Math.atan2(-s*e-a*r,a*e-s*r)*180/Math.PI}const To=new WeakMap;function xi(t,e){t.style.setProperty("--north",e+"deg")}function Tr(t,e){const r=To.get(t)||{};return r.node=e,To.set(t,r),r.angle!=null&&xi(e,r.angle),()=>{r.node===e&&(r.node=null)}}function Wr(t,e,r){if(!t||!Number.isFinite(r))return;e.updateMatrixWorld();const n=e.matrixWorld.elements,s=Math.round(Hr(r,n[0],n[2])*10)/10;let a=To.get(t);a||To.set(t,a={}),s!==a.angle&&(a.angle=s,a.node&&xi(a.node,s))}const Zn=new WeakMap,Ee=new Ce,Gr=135;function Or(t,e=!1,r=!1){return r?1.04:!Number.isFinite(t)||t<=0?1:e?t<=35?1:Math.max(.82,Math.round((1-(t-35)*.18/100)*1e3)/1e3):t<=90?1:Math.max(.78,Math.round((1-(t-90)*.22/470)*1e3)/1e3)}function qr(t,e,r=!1){return r?8:t>0&&e>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(t*e)/46))):16}function Qr(t){const e=Zn.get(t);e&&(e.signature="",e.nodeSizes.clear())}function us(t){const e=Zn.get(t);e?.expanded&&(e.expanded=null,e.signature="",e.nodeSizes.clear())}function Zr(t,e,r={}){const n={host:e,expanded:null,onExpand:r.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};Zn.set(t,n);let s=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},i=(u,h)=>{for(let p=n.visibleRects.length-1;p>=0;p--){const m=n.visibleRects[p];if(m.kind!=="road"&&u>=m.left-6&&u<=m.right+6&&h>=m.top-6&&h<=m.bottom+6)return m.name}return null},f=u=>{!u.isPrimary||u.button!==0||(s={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},l=u=>{s&&(s.id!==u.pointerId||Math.hypot(u.clientX-s.x,u.clientY-s.y)>6)&&(s=null)},o=u=>{const h=s;if(s=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const p=i(u.clientX,u.clientY);p?(a(n.expanded===p?null:p),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},c=()=>{s=null};return typeof t?.addEventListener=="function"&&(t.addEventListener("pointerdown",f,{capture:!0,passive:!0}),t.addEventListener("pointermove",l,{capture:!0,passive:!0}),t.addEventListener("pointerup",o,{capture:!0}),t.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof t?.removeEventListener=="function"&&(t.removeEventListener("pointerdown",f,!0),t.removeEventListener("pointermove",l,!0),t.removeEventListener("pointerup",o,!0),t.removeEventListener("pointercancel",c,!0)),Zn.get(t)===n&&Zn.delete(t)}}function hs(t,e,r,n,s=16){const a=new Set,i=[];for(const f of t){const{name:l,half:o}=f;let{x:c,y:u}=f;const h=f.boxH??30,p=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),m=l.replace(/\s+/gu,"").toLowerCase();if(!a.has(m)){if(f.expanded){if(c<-24||c>e+24||u<4||u>r+24)continue;const x=Math.min(o+6,e/2),d=Math.max(e-o-6,e/2),g=Math.min(Math.max(28,h+2),r-6);c=Math.max(x,Math.min(d,c)),u=Math.max(g,Math.min(r-6,u))}else if(c<o+5||c>e-o-5||u<Math.max(28,h+2)||u>r-6||n.some(([x,d,g,b])=>c+o>x&&c-o<g&&u>d&&u-h<b))continue;if(!i.some(x=>Math.abs(c-x.x)<o+x.half+6&&Math.abs(u-x.y)<Math.max(p,x.gapY??34))&&(i.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(m),i.length>=s))break}}return i}function Xr([t,e,r],[n,s,a],i){const f=n-t,l=a-r;if(s<.75*Math.hypot(f,l))return!0;for(const{pts:o,H:c,owner:u}of i){const h=u?.H??c;if(h<=Math.min(e,s)||!u?.mesh?.visible)continue;let[p,m]=o.at(-1);for(const[x,d]of o){const g=x-p,b=d-m,v=f*b-l*g;if(Math.abs(v)>1e-8){const y=((p-t)*b-(m-r)*g)/v;if(y>0&&y<1&&e+y*(s-e)<h){const w=((p-t)*l-(m-r)*f)/v;if(w>=0&&w<=1)return!0}}p=x,m=d}}return!1}function Yr(t,e,r){const[n,s,a,i]=r?[e.top-t.top,t.right-e.right,e.bottom-t.top,t.right-e.left]:[e.left-t.left,e.top-t.top,e.right-t.left,e.bottom-t.top];return[n-4,s-4,a+4,i+4]}function Kr(t,e,r){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const[i,f]=t[s],[l,o]=t[a];f>r!=o>r&&e<(l-i)*(r-f)/(o-f)+i&&(n=!n)}return n}const ds=new WeakMap;function $r(t){let e=ds.get(t);if(!e){e=[1/0,1/0,-1/0,-1/0];for(const[r,n]of t.pts)e[0]=Math.min(e[0],r),e[1]=Math.min(e[1],n),e[2]=Math.max(e[2],r),e[3]=Math.max(e[3],n);ds.set(t,e)}return e}function Jr([t,e,r],[n,s,a],i,f=2.5){const l=n-t,o=a-r,c=Math.hypot(l,o);if(c<4)return!1;const u=Math.min(t,n),h=Math.max(t,n),p=Math.min(r,a),m=Math.max(r,a);for(const x of i||[]){const{pts:d,H:g,owner:b}=x,[v,y,w,A]=$r(x);if(w<u||v>h||A<p||y>m)continue;const k=b?.H??g;if(k<=Math.min(e,s)||b?.mesh?.visible===!1||Kr(d,t,r))continue;let[M,S]=d.at(-1);for(const[C,z]of d){const j=C-M,L=z-S,D=l*L-o*j;if(Math.abs(D)>1e-8){const F=((M-t)*L-(S-r)*j)/D;if(F*c>f&&F<.98&&e+F*(s-e)<k){const H=((M-t)*o-(S-r)*l)/D;if(H>=0&&H<=1)return!0}}M=C,S=z}}return!1}function tl([t,e,r],[n,s,a],i,f,l){let o=.01,c=.99;const u=[[t,n,0,i],[e,s,0,f],[r,a,0,l]];for(const[h,p,m,x]of u){const d=p-h;if(Math.abs(d)<1e-8){if(h<=m||h>=x)return!1;continue}let g=(m-h)/d,b=(x-h)/d;if(g>b&&([g,b]=[b,g]),o=Math.max(o,g),c=Math.min(c,b),o>=c)return!1}return!0}function el(t,e,r,n,s,a,i){let f=1/0,l=1/0,o=-1/0,c=-1/0,u=0;for(const y of[0,e])for(const w of[0,n])for(const A of[0,r]){if(Ee.set(y,w,A).project(t),Ee.z<-1||Ee.z>1)continue;u++;const k=(Ee.x+1)*s/2,M=(1-Ee.y)*a/2;f=Math.min(f,k),o=Math.max(o,k),l=Math.min(l,M),c=Math.max(c,M)}Ee.set(e/2,Math.min(2,n*.5),r/2).project(t);const h=(Ee.x+1)*s/2,p=(1-Ee.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/i,p-22/i,h+24/i,p+20/i];const m=s*.46,x=a*.44,d=Math.min(m,Math.max(44/i,o-f+14/i)),g=Math.min(x,Math.max(40/i,c-l+12/i)),b=(f+o)/2,v=(l+c)/2;return[b-d/2,v-g/2,b+d/2,v+g/2]}function nl({renderer:t,camera:e,w:r,d:n,h:s,scene:a},i,f,l){const o=t.domElement,c=Zn.get(o);if(!c)return;const{host:u}=c,h=!!l;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,e.updateMatrixWorld();const p=e.matrixWorld.elements.join(",")+"|"+e.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===p&&c.layout===f&&c.width===o.width&&c.height===o.height)return;c.layout!==f&&(c.places=na(i,r,n),c.nodeSizes.clear());const m=c.width!==o.width||c.height!==o.height;c.walking!==h&&(c.walking=h,u.setAttribute?.("data-walking",String(h)),c.nodeSizes.clear(),c.blockedCache=null),m&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:p,width:o.width,height:o.height});const x=u.clientWidth,d=u.clientHeight;if(!(x>0&&d>0))return;const g=u.getBoundingClientRect(),b=!!globalThis.__rot90,v=g[b?"height":"width"]/x||1,y=[...u.children],w=new Map;for(const _ of y){const V=_.dataset?.place;V&&w.set(V,_)}const A=[],k=a?.userData?.__neoBounds?.topH||s||5;h||A.push(el(e,r,n,k,x,d,v));const M=u.parentElement?.querySelector?.(".ns-stamp");M&&M.offsetWidth>0&&A.push([M.offsetLeft-6,M.offsetTop-5,M.offsetLeft+M.offsetWidth+6,d]),A.push([0,0,x,Math.min(d*.12,46/v)],[0,d-42/v,x,d]);const S=typeof performance<"u"?performance.now():0;if(!c.blockedCache||S-c.blockedAt>220){const _=[],q=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],it=(g.width||x)*.85,nt=(g.height||d)*.85,ct=new Set,vt=bt=>{if(!bt||ct.has(bt)||bt===u||bt===o||bt===M||bt.contains?.(u)||bt.contains?.(o))return;ct.add(bt);const ft=bt.getBoundingClientRect?.();ft&&ft.width>0&&ft.height>0&&(ft.width<it||ft.height<nt)&&_.push(Yr(g,ft,b))};for(const bt of q)vt(bt);for(const bt of[o?.parentElement,o?.parentElement?.parentElement])for(const ft of bt?.children||[]){const Lt=ft.getBoundingClientRect?.();Lt&&Lt.width>0&&Lt.height>0&&Lt.width<(g.width||x)*.55&&Lt.height<(g.height||d)*.35&&vt(ft)}c.blockedCache=_,c.blockedAt=S}const C=[...A.map(_=>_.map(V=>V*v)),...c.blockedCache],z=[r/2-e.position.x,e.position.y,e.position.z-n/2],j=[e.position.x,e.position.y,e.position.z],L=c.expanded?[...c.places.filter(_=>_.name===c.expanded),...c.places.filter(_=>_.name!==c.expanded)]:c.places,D=[],F=[];for(const _ of L){const V=h&&_.kind==="road",q=f.baseAt?.(_.block,_.x,_.z)??0;if(!h&&_.kind==="road"&&Xr([_.x,q+1,_.z],z,f.walls)||_.block&&!f.displayed(_.block))continue;const it=w.get(_.name);if(!it)continue;let nt=c.nodeSizes.get(it);nt||(nt={w:it.offsetWidth||64,h:it.offsetHeight||26},c.nodeSizes.set(it,nt));const ct=c.expanded===_.name,vt=V?[.06]:h?[Math.min(Math.max(_.height*.45,3.8),8.5),Math.max(3.6,_.height+1)]:_.height>14?[_.height+1.2,_.height*.55,_.height*.25]:[_.height>0?_.height+(_.kind==="park"?4:1.2):_.kind==="park"?4:_.kind==="road"?1:3.5];for(const[bt,ft]of V?_.walkPoints:[[_.x,_.z],..._.near?[_.near]:[]]){if(V){const et=Math.hypot(bt-z[0],ft-z[2]);if(et<3||et>28)continue}const Lt=r/2-bt,xt=n/2+ft;for(const et of vt){const yt=et+(V?f.baseAt?.(null,bt,ft)??0:q),Z=Math.hypot(Lt-e.position.x,yt-e.position.y,xt-e.position.z);if(h&&Z>Gr||(h||e.position.y<k+6)&&tl(j,[Lt,yt,xt],r,k,n)||(Ee.set(Lt,yt,xt).project(e),Ee.z>1||Ee.z<-1))continue;const gt=(1+Ee.x)*x/2,tt=(1-Ee.y)*d/2;if(!ct&&(gt<0||gt>x||tt<0||tt>d)||Jr([bt,yt,ft],z,f.walls,V?0:h?2.5:15))continue;const _t=_.kind==="road"?1:Or(Z,h,ct),Mt=nt.w*v*_t/2,Ft=nt.h*v*_t,Dt={..._,node:it,x:gt*v,y:tt*v,half:Mt,boxH:Ft,scaleFactor:_t,camDist:Z,expanded:ct};V?(Dt.y+=Ft/2,Dt.score=Math.abs(gt/x-.5)+Math.abs(tt/d-.68)+Math.abs(Z-9)*.015,F.push(Dt)):D.push(Dt)}}}const H=qr(x*v,d*v,h),T=hs(D,x*v,d*v,C,H);if(F.length&&T.length<H){F.sort((V,q)=>V.score-q.score);const _=C.concat(T.map(V=>[V.x-V.half-6,V.y-V.boxH-6,V.x+V.half+6,V.y+6]));T.push(...hs(F,x*v,d*v,_,1))}const E=new Map;for(const _ of T)E.set(_.node,_);const K=[];for(const _ of y){const V=E.get(_);if(!V){_.style.visibility="hidden";continue}_.style.visibility="visible";const q=Math.round(V.x/v*2)/2,it=Math.round(V.y/v*2)/2,nt=V.scaleFactor??1;_.style.transform=nt===1?`translate(${q}px,${it}px) translate(-50%, -100%)`:`translate(${q}px,${it}px) translate(-50%, -100%) scale(${nt})`;const ct=V.expanded||V.camDist<=140?1:Math.max(.86,Math.round((1-(V.camDist-140)*.14/450)*100)/100);if(_.style.opacity=ct===1?"":String(ct),!b&&Number.isFinite(g.left)&&Number.isFinite(g.top))K.push({name:V.name,kind:V.kind,left:g.left+V.x-V.half,right:g.left+V.x+V.half,top:g.top+V.y-V.boxH,bottom:g.top+V.y});else if(b&&typeof _.getBoundingClientRect=="function"){const vt=_.getBoundingClientRect();K.push({name:V.name,kind:V.kind,left:vt.left,right:vt.right,top:vt.top,bottom:vt.bottom})}}c.visibleRects=K}function ol({camera:t,renderer:e,w:r,d:n,h:s,scene:a,canApproach:i},f,l,o,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:p,height:m}=e.domElement.getBoundingClientRect();if(!(p>0&&m>0))return!1;const x=a.userData.__neoBounds?.topH||s||4,d=new Ce;let g=1/0,b=-1/0,v=1/0,y=-1/0;for(const k of[0,r])for(const M of[0,x])for(const S of[0,n]){if(d.set(k,M,S).project(t),!(d.z>=-1&&d.z<=1))return!1;const C=u+p*(1+(c?d.y:d.x))/2,z=h+m*(1+(c?d.x:-d.y))/2;g=Math.min(g,C),b=Math.max(b,C),v=Math.min(v,z),y=Math.max(y,z)}if(b-g>p*.46||y-v>m*.46)return!1;const w=(l-(g+b)/2)/Math.max(22,(b-g)*.55),A=(o-(v+y)/2)/Math.max(22,(y-v)*.55);return w*w+A*A<=1&&i?.(l,o)!==!1}function al(t,e,r){let n;const s=()=>{n=null};function a(o){if(s(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=e();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function i(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&s()}function f(o){i(o);const c=n;if(s(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=e();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&r(u)&&u.site.finishBuildingTap()}const l={pointerdown:a,pointermove:i,pointerup:f,pointercancel:s,wheel:s,blur:o=>{o.target===t&&s()},resize:s};for(const[o,c]of Object.entries(l))t.addEventListener(o,c,{capture:!0,passive:!0});return()=>{s();for(const[o,c]of Object.entries(l))t.removeEventListener(o,c,!0)}}const sl={spring:"04",summer:"07",autumn:"10",winter:"01"},il=t=>["winter","spring","summer","autumn","winter"][Math.floor(t/3)];function Hn(t,e=Date.now()){const r=new Date(e+324e5).toISOString(),{pin:n,season:s,day:a,bearing:i,forecast:f}=t,l=s==="now"?r.slice(0,10):r.slice(0,5)+sl[s]+"-15",o=a==="now"?r.slice(11,16):a,c=h=>tr({...n,date:l,time:h,bearing:i});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...t,sun:u,night:!1,season:s==="now"?il(+l.slice(5,7)):s,weather:f?.weather||t.weather}}function rl(t,e,r,n=globalThis){let s=!1,a,i,f;const l=()=>{s||(s=!0,a?.(),i!==void 0&&n.clearTimeout(i),e=r=a=i=f=null)},o=c=>{if(s)return;const u=r;l(),u(c)};return t.then(c=>{if(s)return;const u=e();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);f=c,c.detail.then(h=>{s||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),i=n.setTimeout(()=>o(f),100)}),l}const ll={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function cl(t,e,r,n,s){const a=t[e-1],i=t[e];let f=a[0]+r*(i[0]-a[0]),l=a[1]+r*(i[1]-a[1]),o=0;for(let c=s>0?e:e-1;c>=0&&c<t.length&&o<n;c+=s){const[u,h]=t[c],p=Math.hypot(u-f,h-l);if(!p)continue;const m=Math.min(n-o,p);f+=(u-f)*m/p,l+=(h-l)*m/p,o+=m}return{x:f,y:l,length:o}}function fl({road:t,index:e,along:r,len:n},s){if(typeof s?.elevation!="function"||t.bridge)return;const a=m=>cl(t.points,e,r/n,50,m),i=a(-1),f=a(1),l=i.length+f.length,o=f.x-i.x,c=f.y-i.y;if(l+1e-9<Math.max(50,(s.resolution||30)*1.6)||Math.hypot(o,c)<.9*l)return;const u=s.elevation(f.x,f.y)-s.elevation(i.x,i.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,l*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function ul(t,e,r){const n=Ur(t,e);if(!n)return"";const s=n.road,a=s.width>0?"폭 "+(s.estimated?"약 ":"")+Math.round(s.width*10)/10+"m":"";return["인접 도로",ll[s.surface],s.lanes&&s.lanes+"차로",a,fl(n,r)].filter(Boolean).join(" · ")}const hl={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Wo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ve=[0,0];function Go(t,e){return X.jsxs(X.Fragment,{children:[t&&X.jsxs("span",{children:[X.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",X.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",X.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),e&&X.jsxs("span",{children:[X.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",X.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function dl({shown:t,children:e,overlap:r,canvas:n}){const[s,a]=Ht.useState(!1);Ht.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const i=Ht.useRef(null);In.useLayoutEffect(()=>{const o=i.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const p=()=>{const x=c.getBoundingClientRect(),d=h.getBoundingClientRect().top;if(!x.height)return;const g=(x.bottom-d+8)*c.offsetHeight/x.height;o.style.setProperty("--credit-bottom",Math.max(8,g)+"px")},m=new ResizeObserver(p);return m.observe(c),m.observe(h),p(),()=>m.disconnect()},[n]),Ht.useEffect(()=>{const o=i.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),Ht.useEffect(()=>{function o(c){const u=i.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(t.data?.source?.includes("OpenMapTiles")||t.terrain?.coast?.length),l=r?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return X.jsx("div",{className:"ns-origin",children:X.jsxs("details",{ref:i,className:r?"ns-attention":void 0,children:[X.jsx("summary",{"aria-label":l,title:l,children:"ⓘ"}),X.jsxs("div",{className:"ns-sources",children:[(s||t.data?.viaWorld||t.data?.parcels)&&X.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),X.jsxs("span",{children:[t.data?.terrainOnly?"주변 건물·도로 미확인":t.data?t.data.missing?"일부 누락":t.data.truncated?"일부 표시":"현장 예상도":t.emptyMap?"지도 자료 없음 · 날씨만":t.regional?"지역 날씨만 · 주변 예시":t.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",t.detail?"불러오는 중":t.forecast?t.forecast.time.slice(11)+" · "+Wo[t.forecast.weather]:Wo[t.weather]+" 예시"]}),e,X.jsx("strong",{children:"자료 출처"}),X.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(t.data?.official&&!t.data?.viaWorld||t.officialAddress)&&X.jsxs("span",{children:[X.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",t.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),t.data&&(t.data.extra||t.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&X.jsxs("span",{children:[X.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(t.data.extra?.length||t.data.buildings.some(o=>o.levels||o.registryHeight))&&X.jsxs(X.Fragment,{children:[" · ",X.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(t.data?.places?.some(o=>o.housing)||t.data?.buildings.some(o=>o.housingFloors))&&X.jsxs("span",{children:[X.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",X.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",X.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!t.data?.roads?.length&&X.jsxs("span",{children:[X.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",X.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!t.data.crossings?.length&&X.jsxs(X.Fragment,{children:[" · ",X.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),t.regional&&X.jsx(ai,{}),t.osm&&!f&&X.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Go(f,t.forecast),t.terrain?.partial&&X.jsx("span",{children:"지형 일부 누락"}),t.terrain&&X.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[t.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function pl({canvas:t,action:e,onPress:r}){const n=Ht.useRef(null),[s,a]=Ht.useState(null);return In.useLayoutEffect(()=>{const i=t.closest(".quote-shell")||t.parentElement.parentElement,f=()=>a(i.querySelector(".ns-dial-slot"));f();const l=new MutationObserver(f);return l.observe(i,{subtree:!0,childList:!0}),()=>l.disconnect()},[t]),In.useLayoutEffect(()=>s?Tr(t,n.current):void 0,[t,s]),s&&La.createPortal(X.jsx("button",{type:"button",className:"ns-compass","aria-label":e,title:e,ref:n,onPointerDown:i=>i.stopPropagation(),onClick:r,children:X.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((i,f)=>X.jsx("b",{style:{"--turn":f*90+"deg"},children:X.jsx("i",{children:i})},i)),X.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[X.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),X.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),s)}function ml({category:t}){switch(t){case"station":return X.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[X.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),X.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return X.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[X.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),X.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return X.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[X.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),X.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return X.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:X.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function gl({canvas:t,state:e,dimensions:r,onWake:n}){const s=Ht.useRef(null),[a,i]=Ht.useState(null),f=a?.data===e?.data?a?.name:null,l=Ht.useRef(e?.data),o=Ht.useRef(n);In.useLayoutEffect(()=>{l.current=e?.data,o.current=n}),In.useLayoutEffect(()=>Zr(t,s.current,{onExpand:h=>i(h?{data:l.current,name:h}:null)}),[t]),Ki(!!f,()=>{us(t),i(null)},{esc:!0}),In.useLayoutEffect(()=>{f||us(t),Qr(t),o.current?.()},[t,f,e,r]);const c=Ht.useMemo(()=>na(e,...r),[e,r]),u=Ht.useMemo(()=>c.filter((h,p)=>c.findIndex(m=>m.name===h.name)===p),[c]);return X.jsx("div",{className:"ns-places",ref:s,children:u.map(h=>{const p=h.kind==="road",m=!p&&f===h.name;return X.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":m?"true":void 0,children:p?h.name:X.jsxs(X.Fragment,{children:[X.jsx(ml,{category:h.category}),X.jsx("em",{className:"ns-place-name",children:m?h.name:h.shortName||h.name}),m?X.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?X.jsx("small",{children:h.range}):null]})},h.name)})})}function xl({data:t,offset:e,setOffset:r,bearing:n,dimensions:s,addressPin:a}){const[i,f]=s,l=Ht.useMemo(()=>ni(t,n,e,i,f),[t,n,e,i,f]),o=Ht.useMemo(()=>oi(t,a,e),[t,a,e]),c=dr(t),u=t.roads.filter(b=>b.bridge),[h,p]=Ht.useState(null),m=pr(t,n,e,i,f),x=b=>b.map(([v,y])=>v+","+-y).join(" "),d=Ht.useRef(null),g=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(d.current.getScreenCTM().inverse()),y=[Math.round(v.x),-Math.round(v.y)];if(Qa(t,y))return p(t);p(null),r(y)};return X.jsxs(X.Fragment,{children:[X.jsxs("div",{className:"ns-plan",children:[X.jsxs("svg",{ref:d,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:g,children:[t.gaps?.map(({west:b,east:v,north:y,south:w},A)=>X.jsx("rect",{x:b,y:-y,width:v-b,height:y-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+A)),t.land?.map((b,v)=>X.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),t.roads.map((b,v)=>!b.bridge&&X.jsx("polyline",{points:x(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),u.length>0&&X.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((b,v)=>X.jsx("polyline",{points:x(b.points),strokeWidth:b.width+1.8,stroke:fs.edge},"edge"+v)),u.map((b,v)=>X.jsx("polyline",{"data-bridge":"",points:x(b.points),strokeWidth:b.width,stroke:fs.deck},"deck"+v))]}),t.buildings.map((b,v)=>X.jsx("path",{d:[b.points,...b.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),X.jsxs("g",{transform:"translate("+e[0]+" "+-e[1]+") rotate("+n+")",children:[X.jsx("rect",{x:-i/2,y:-f/2,width:i,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),X.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),X.jsx("circle",{r:"2",fill:"white"})]}),X.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[X.jsx("text",{x:"110",y:"-69",children:"↑ N"}),X.jsx("text",{x:"-120",y:"70",children:"50 m"}),X.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),X.jsx("div",{className:"ns-credit",children:Go(!0,!1)})]}),(l.building||l.road||l.bridge)&&X.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&t.buildings.length>0&&X.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),X.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&X.jsxs("small",{className:"ns-coverage",role:"status",children:[h===t?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",m?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&X.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),X.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),X.jsxs("div",{className:"nr-row",children:[X.jsxs("small",{children:["동 ",e[0],"m · 북 ",e[1],"m"]}),X.jsx("button",{type:"button",onClick:()=>{p(null),r(Ve)},children:"중심 복원"})]})]})}function ah({onSiteRegion:t,commit:e,beginScene:r,records:n,setRecords:s,api:a,active:i,hidden:f,close:l,clearRef:o,onLight:c,photoMode:u}){const[h,p]=Ht.useState(""),[m,x]=Ht.useState([]),[d,g]=Ht.useState(vo),b=!!d.city&&!h.trim(),v=m.length>0&&!m[0].regional&&(m[0].verifyOnMap||m[0].lot),y=Ht.useRef(null);Ht.useEffect(()=>()=>y.current?.abort(),[i,n]);const[w,A]=Ht.useState(null),[k,M]=Ht.useState(null),[S,C]=Ht.useState(Ve),[z,j]=Ht.useState(null),L=Ht.useMemo(()=>er(k,S),[k,S]),[D,F]=Ht.useState("now"),[H,T]=Ht.useState("now"),[E,K]=Ht.useState("clear"),[_,V]=Ht.useState(null),[q,it]=Ht.useState(!0),nt=Ht.useMemo(()=>eo(L,S,_),[L,S,_]),ct=nt??_??180,vt=Ht.useMemo(()=>ul(L,S,w),[L,S,w]),[bt,ft]=Ht.useState(null),[Lt,xt]=Ht.useState(""),[et,yt]=Ht.useState(""),[Z,gt]=Ht.useState(null),[tt,_t]=Ht.useState(null),[Mt,Ft]=Ht.useState(null),Dt=Ht.useRef(null),Tt=Ht.useRef(null),Qt=Ht.useRef(null),[Zt,jt]=Ht.useState(!1);In.useImperativeHandle(e,()=>pt);function Wt(P,B=tt){const Q=P.read();P.overview(B)&&(Qt.current||(Qt.current=Q),jt(!0))}function Kt(P){return!Qt.current||!P?.move(Qt.current)?!1:(Qt.current=null,jt(!1),!0)}Ht.useEffect(()=>{if(!(!Zt||f||u||!tt?.data))return al(window,()=>a.current?.review,Kt)},[a,Zt,f,u,tt?.data]);const Nt=()=>a.current?.review,Y=la.address||!!n,ht=()=>{y.current?.abort(),Dt.current?.abort(),Dt.current=null,yt("")};function Ct(){Kt(Nt()),ht(),_t(null),Ft(null),Nt()?.site.apply(null)}Ht.useEffect(()=>{if(!tt?.data)return;const P=a.current?.review?.element;if(!P)return;const B=()=>{const Q=a.current?.review;Q?.element===P&&Ft(Q.site.summary())};return P.addEventListener("neo-site-layout",B),B(),()=>P.removeEventListener("neo-site-layout",B)},[a,tt?.data]),Ht.useEffect(()=>{o.current=Ct}),Ht.useEffect(()=>{u&&Kt(a.current?.review)},[a,u]),Ht.useEffect(()=>()=>{o.current=null,Dt.current?.abort()},[o]);function ut(P){at(),p(P),y.current=cr(P,d,n,B=>{!B[0].exact&&(!B[0].regional||B[0].lot)&&x(B)})}function at(){Ct(),V(null),j(null),x([]),M(null),A(null),C(Ve),ft(null),xt("")}function O(P){at(),j(P),d.province||p(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6))}async function st(P,B){ht();const Q=new AbortController;Dt.current=Q,yt(P),xt("");try{const I=await B(Q.signal);Q.signal.aborted||I()}catch(I){Q.signal.aborted||xt(I instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":I.message||"지금은 불러올 수 없습니다.")}finally{Dt.current===Q&&ht()}}async function pt(P,B,Q,I,N,W){r?.();const G={...P,bearing:eo(P.data)??180,season:"now",day:"now",offset:Ve,weather:"clear"},ot=await nr(Nt,N,Ut=>Ut.site.apply(Hn(G)));if(N.aborted||!ot)return;const{pin:dt,regional:St}=G;(G.data?.extra?.length||G.data?.places?.length&&na(G,...ot.dimensions).some(Ut=>Ut.kind!=="road"&&Ut.distance<100))&&Wt(ot,G),W&&t?.(W),g(Q),V(null),C(Ve),p(Q.province?I:B||dt.latitude.toFixed(6)+", "+dt.longitude.toFixed(6)),j({...dt,addressPin:G.addressPin,regional:St,osm:G.osm,officialAddress:G.officialAddress}),it(!St),M(G.data),A(G.terrain),ft(G.forecast),_t(G),Ft(ot.site.summary()),c(ot.light()),xt(St?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":G.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":G.data?!G.detail&&!G.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function R(){if(at(),g(vo),p(""),!navigator.geolocation)return xt("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");st("위치 확인 중",async()=>{const P=await new Promise((I,N)=>navigator.geolocation.getCurrentPosition(I,()=>N(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),B=ss(P.coords.latitude+", "+P.coords.longitude);if(!B)throw new Error("국내 위치만 지원합니다.");const Q=fr(B,P.coords.accuracy);return()=>{Q.exact?(j(Q),p(B.latitude+", "+B.longitude)):x([Q]),xt(Q.label+" · 지도에서 위치를 확인해 주세요.")}})}function U(P){const B=P||h;Tt.current?.querySelector('input[type="search"]')?.blur();const Q=!d.province&&ss(B,{allowCenter:!1});if(Q)return O(Q);at(),st("주소 찾는 중",async I=>{const N=await ur(B,I,n,d),[W]=N;if(N.length===1&&!W.confirmPlace&&!W.regional&&!W.missingRoads?.length&&(W.source!=="Esri_KR"||W.singleBuilding)){const G=await ua(W,I,D==="now"&&H==="now"&&E==="clear",!0,!0);return()=>{j(W),M(G.data),it(!0),A(G.terrain),ft(G.forecast),wt({...G,offset:Ve,bearing:eo(G.data)??180,season:D,day:H,weather:E})}}return()=>{x(N),N.length?N[0].warning&&!(N[0].lot&&N[0].verifyOnMap)?xt(N[0].warning):N[0].regional&&!b&&xt("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):xt("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function J(P){gt(null),st("현장 이동 중",async B=>{const Q=await ua(P,B,D==="now"&&H==="now"&&E==="clear",!0,!0);return()=>{j(P),it(!0),C(Ve),M(Q.data),A(Q.terrain),ft(Q.forecast),g(vo),x([]),p(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6)),wt({...Q,offset:Ve,bearing:_??eo(Q.data)??180,season:D,day:H,weather:E})}})}function $(){st("주변 지도 읽는 중",async P=>{const[B,Q]=await Promise.allSettled([Ir(z,P),Rr(z,{signal:P})]);if(B.status==="rejected")throw B.reason;const I=B.value,N=[];return hr(I)?(Q.status==="rejected"&&N.push("먼 지형은 불러오지 못했습니다."),()=>{M(I),A(Q.value||null),it(!0),C(Ve),S!==Ve&&ft(null),xt(N.join(" "))}):()=>xt(I.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const lt=z&&or(z,S);function rt(){Ct(),ft(null),st("예보 확인 중",async P=>{const B=await cs(lt,{signal:P,accepted:!0});return()=>{ft(B),T("now"),F("now")}})}Ht.useEffect(()=>{i||ht()},[i]);function kt(){if(!z&&(h.trim()||d.province||m.length)){if(!m.length)return U();const B=Tt.current?.querySelector(".ns-options");B?.scrollIntoView({block:"nearest"}),B?.querySelector("button")?.focus({preventScroll:!0});return}if(z&&!k&&!bt&&!tt)return st("선택한 현장 불러오는 중",async B=>{const Q=await ua(z,B,z.regional||D==="now"&&H==="now"&&E==="clear",!1,!0);return()=>{M(Q.data),it(!z.regional),A(Q.terrain),ft(Q.forecast),wt({...Q,osm:Q.osm||z.osm,offset:Ve,bearing:eo(Q.data,Ve,_)??_??180,season:D,day:H,weather:E})}});if(bt&&bt.expiresAt<=Date.now())return ft(null),xt("예보가 만료되었습니다. 다시 조회해 주세요.");const P={officialAddress:z?.officialAddress||z?.source==="Esri_KR",addressPin:as(z),regional:!!z?.regional,osm:z?.osm||z?.source==="OpenStreetMap",pin:lt||{latitude:36.8,longitude:127},bearing:ct,season:D,day:H,weather:E,data:q?L:null,terrain:q?w:null,offset:S,forecast:bt};tt?.detail&&P.data&&tt.data===P.data&&tt.offset===P.offset&&tt.pin?.latitude===P.pin.latitude&&tt.pin?.longitude===P.pin.longitude&&tt.forecast===P.forecast&&tt.terrain===P.terrain&&tt.season===P.season&&tt.day===P.day&&tt.weather===P.weather&&(P.detail=tt.detail),wt(P)}function wt(P){const B=Nt();if(!B)return xt("3D 화면을 준비 중입니다.");try{const Q=Hn(P);B.site.apply(Q),P.data&&(!tt?.data||Zt&&(P.data!==tt.data||P.offset!==tt.offset||P.bearing!==tt.bearing))&&Wt(B,P),P.data||Kt(B),_t(P),Ft(B.site.summary()),c(B.light()),P.detail&&Dt.current&&(Dt.current=null,yt("")),l()}catch{Ct(),xt("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Ht.useEffect(()=>{if(!tt?.detail||i)return;let P=!1;const B=rl(tt.detail,()=>a.current?.review?.site,({forecast:Q,terrain:I,data:N=tt.data,detail:W=null})=>{if(P||!a.current?.review)return;const G={...tt,detail:W,forecast:Q,terrain:I,data:N};try{a.current.review.site.apply(Hn(G),!0),N!==tt.data&&(M(N),Ft(a.current.review.site.summary())),ft(Q),A(I),_t(G),W||xt(Q?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ot={...tt,detail:W};a.current.review.site.apply(Hn(ot)),_t(ot),xt(W?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{P=!0,B()}},[a,tt,i]),Ht.useEffect(()=>{if(!tt)return;const P=new AbortController;let B=!1;async function Q(){if(!(document.hidden||B||P.signal.aborted)){B=!0;try{let N=tt;if(tt.forecast)try{const W=await cs(tt.pin,{signal:P.signal,accepted:!0});if(P.signal.aborted)return;(W.time!==tt.forecast.time||W.expiresAt!==tt.forecast.expiresAt)&&(N={...tt,forecast:W},_t(N),ft(G=>G===tt.forecast?W:G))}catch{if(P.signal.aborted)return;if(ft(null),tt.data){const W={...tt,forecast:null};a.current?.review?.site.apply(Hn(W)),_t(W),xt("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Kt(a.current?.review),_t(null),a.current?.review?.site.apply(null),xt("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(N.day==="now"||N!==tt)&&a.current?.review?.site.apply(Hn(N),!0)}catch{Kt(a.current?.review),_t(null),xt("현장을 다시 적용해 주세요.")}finally{B=!1}}}const I=setInterval(Q,6e4);return document.addEventListener("visibilitychange",Q),()=>{clearInterval(I),P.abort(),document.removeEventListener("visibilitychange",Q)}},[a,tt]);const Pt=(P,B,Q,I)=>X.jsx("div",{className:"ns-choices",role:"group","aria-label":P,children:Object.entries(B).map(([N,W])=>X.jsx("button",{type:"button","aria-pressed":String(Q)===N,onClick:()=>I(N),children:W},N))}),[zt,It]=Nt()?.dimensions||[],Ot=Ht.useMemo(()=>tt?.data?.full&&zt&&It?ni(tt.data,tt.bearing,tt.offset,zt,It):null,[tt,zt,It]),mt=Mt?.cutRoads||Ot?.road,At=Mt?.omitted||Ot?.building,Xt=Mt?.cutBridges||Ot?.bridge,Yt=Xt?mt?"도로·교량":"교량":"도로",ce=Ht.useMemo(()=>oi(tt?.data,tt?.addressPin,tt?.offset),[tt]),ee=Nt()?.bounds(),oe=!!(tt&&z&&!u&&!tt.regional&&!f&&!et);return Ht.useEffect(()=>(os(oe?()=>gt([{...tt.pin,label:"현재 현장",addressPin:tt.addressPin,osm:tt.osm,officialAddress:tt.officialAddress}]):null),()=>os(null)),[oe,tt]),X.jsxs(X.Fragment,{children:[Z&&tt&&!f&&X.jsx(ar,{api:a,bearing:tt.bearing,points:Z,initialIndex:0,onPick:J,onClose:()=>gt(null)}),tt?.data?.places?.length>0&&!u&&ee&&Nt().element.parentElement&&La.createPortal(X.jsx(gl,{canvas:Nt().element,state:tt,dimensions:Nt().dimensions,onWake:()=>Nt()?.site?.wake?.()}),Nt().element.parentElement),tt&&!f&&ee&&Nt().element.parentElement&&La.createPortal(X.jsxs("div",{className:"ns-stamp","data-bearing":tt.bearing,"data-buildings":tt.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,ee.width-24)+"px"},children:[tt.data&&!u&&X.jsx(pl,{canvas:Nt().element,action:Zt?"내 건물 확대":"주변 조감도",onPress:()=>Zt?Kt(Nt()):Wt(Nt())}),X.jsxs(dl,{canvas:Nt().element,shown:tt,overlap:!!(mt||Xt||At),children:[tt.data?.missing||tt.data?.truncated||!tt.data&&tt.emptyMap?X.jsx("span",{className:"ns-risk",children:tt.emptyMap?"지도 자료 없음":tt.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,mt||Xt||At?X.jsx("span",{className:"ns-risk",children:mt||Xt?Yt+" 겹침 가능 · "+(At?"건물 겹침 가능":Xt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):ce?X.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Nt().element.parentElement),i&&X.jsxs("div",{className:"ns-editor",ref:Tt,children:[X.jsxs("div",{className:"nr-row",children:[X.jsx("b",{children:"현장 위치"}),tt?.data&&!u&&X.jsx("button",{type:"button",onClick:()=>{Zt?Kt(Nt()):Wt(Nt()),l()},children:Zt?"내 건물 확대":"주변 조감도"}),X.jsx("button",{type:"button",onClick:R,children:"내 위치"})]}),X.jsx(sr,{region:d,onChange:P=>{at(),g(P),p("")}}),X.jsxs("div",{className:"ns-search",children:[X.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:ir(d),onKeyDown:P=>{P.key==="Enter"&&!P.nativeEvent.isComposing&&(h.trim()||b)&&!et&&(P.preventDefault(),U())},onChange:P=>ut(P.target.value)}),X.jsx(Yi,{label:"주소",disabled:!!et,onText:P=>ut(rr(P))},JSON.stringify([d.province,d.city,d.town,et,h])),!v&&X.jsx("button",{type:"button",disabled:!h.trim()&&!b||!!et,onClick:()=>U(),children:b?"지도":Y?"검색":"위치 설정"})]}),m.length>0&&X.jsx(lr,{api:a,bearing:_,openMap:b&&m[0]?.regional,points:m,onPick:O,onDirect:J,editor:!0,onAlternate:P=>{const B=d.town&&(!/[읍면]$/.test(d.town)||d.village)?P.number:P.address;p(B),U(B)}}),(d.province||m[0]?.regional||z?.regional)&&X.jsx(ai,{}),m[0]?.source==="OpenStreetMap"&&Go(!0,!1),X.jsxs("details",{children:[X.jsx("summary",{children:"주소로 위치 찾기"}),X.jsx("small",{children:la.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),X.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),X.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),X.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:P=>{const B=P.target.files[0];B&&(at(),s(null),st("주소록 확인 중",async()=>{if(B.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const Q=JSON.parse(await B.text());if(!Array.isArray(Q)||!Q.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{s(Q),xt("주소록 "+Q.length+"건을 열었습니다.")}}))}})]}),z&&X.jsxs(X.Fragment,{children:[X.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),X.jsxs("div",{className:"nr-grid two",children:[!z.regional&&X.jsx("button",{type:"button",disabled:!!et,onClick:$,children:"주변 지도 보기"}),la.weather&&X.jsx("button",{type:"button",disabled:!!et,onClick:rt,children:"현재 예보 조회"})]})]}),et&&X.jsx("div",{role:"status",children:et}),Lt&&X.jsx("div",{role:"status",className:"ns-notice",children:Lt}),k&&X.jsxs(X.Fragment,{children:[zt&&It?X.jsx(xl,{addressPin:as(z),data:L,offset:S,setOffset:P=>{ht(),ft(null),C(P)},bearing:ct,dimensions:[zt,It]}):X.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&X.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",X.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),X.jsxs("label",{children:[X.jsx("input",{type:"checkbox",checked:q,onChange:P=>it(P.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),X.jsxs("b",{children:["건물 정면",nt!=null&&" · 도로 평행 "+Math.round(ct*10)%3600/10+"°"]}),X.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[nt!=null&&X.jsx("button",{type:"button","aria-pressed":_==null,onClick:()=>V(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((P,B)=>X.jsx("button",{type:"button","aria-pressed":(nt==null?ct:_)===B*90,onClick:()=>V(B*90),children:P},P))]}),vt&&X.jsx("small",{className:"ns-street",children:vt}),k&&nt==null&&X.jsxs("label",{children:["도로 방향 미확인 · ",ct,"° ",X.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ct,onChange:P=>V(+P.target.value)})]}),X.jsx("b",{children:"계절과 시간"}),Pt("계절",{now:"현재",...hl},D,P=>{F(P),ft(null)}),Pt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},H,T),X.jsx("b",{children:"날씨"}),Pt("날씨",Wo,bt?"":E,P=>{K(P),ft(null)}),bt&&X.jsxs("div",{className:"ns-forecast",children:[X.jsxs("b",{children:[Wo[bt.weather]," · ",bt.temperature," °C · 풍속 ",bt.wind," m/s"]}),X.jsxs("small",{children:[bt.time.replace("T"," ")," 한국 시각부터 ",bt.periodHours,"시간 예보 · 강수량 ",bt.precipitation,"mm"]}),Go(!1,!0)]}),X.jsxs("small",{children:["한국 시각 기준 · ",z?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",q&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Mt&&tt?.data===L&&q&&tt.bearing===ct&&tt.offset===S&&X.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Mt.buildings,"개",Mt.illustrated?" · 대장 면적 기반 배치 추정 "+Mt.illustrated+"개":""," · 겹친 윤곽 ",Mt.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Mt.cutRoads,"곳",Mt.cutBridges?" · 교량 "+Mt.cutBridges+"곳":""]}),X.jsxs("div",{className:"ns-actions",children:[X.jsx("button",{type:"button",onClick:()=>{at(),g(vo),s(null),p(""),T("now"),F("now"),K("clear"),c(Nt()?.light()),l()},children:"기본 복원"}),X.jsx("button",{type:"button",disabled:!!et,onClick:kt,children:"3D에 적용"})]})]})]})}function vl(t,[e,r]=[0,0]){const n=[];for(const s of t||[]){if(!s||s.residential||s.size||s.industrial!==!0||!Array.isArray(s.points)||s.points.length<3)continue;let a=1/0,i=-1/0,f=1/0,l=-1/0;for(const c of s.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){a=NaN;break}a=Math.min(a,c[0]),i=Math.max(i,c[0]),f=Math.min(f,c[1]),l=Math.max(l,c[1])}if(!(i-a>=6&&l-f>=6&&i-a<=250&&l-f<=250))continue;const o=Math.hypot(Math.max(a-e,e-i,0),Math.max(f-r,r-l,0));o<130&&n.push({dist:o,box:[(a+i)/2,(f+l)/2,(i-a)/2,(l-f)/2]})}return n.sort((s,a)=>s.dist-a.dist).slice(0,8).map(s=>s.box)}const bl=.2126,yl=.7152,wl=.0722,ps=Array.from({length:12},(t,e)=>{const r=e*Math.PI/6;return[Math.cos(r),Math.sin(r)]}),bo=Array.from({length:18},(t,e)=>{const r=e*Math.PI/18;return[Math.cos(r),Math.sin(r)]}),ms=Array.from({length:9},(t,e)=>{const r=e*Math.PI/9;return[Math.cos(r),Math.sin(r)]});function He(t){return t<0?0:t>1?1:t}function Se(t,e,r){return t<e?e:t>r?r:t}function be(t,e,r){return t+(e-t)*r}function On(t,e,r){const n=He((r-t)/(e-t));return n*n*(3-2*n)}function gs(t,e,r){return bl*t+yl*e+wl*r}function Ml(t,e,r){let n=1e4;for(let s=0;s<8;s++){const a=t?.[s];if(!a||!(a[2]>0)||!(a[3]>0))continue;const i=Math.abs(e-a[0])-a[2],f=Math.abs(r-a[1])-a[3];n=Math.min(n,Math.hypot(Math.max(i,0),Math.max(f,0))+Math.min(Math.max(i,f),0))}return n}function Sl(t,e,r,n,s){const a=Math.max(s,0),i=a*a;let f=1e4;for(let l=0;l<8;l++){const o=e?.[l];if(!o)continue;const c=o[2]*o[2]+o[3]*o[3];if(!(c>=.01))continue;const u=r-o[0],h=n-o[1],p=He((u*o[2]+h*o[3])/c),m=u-o[2]*p,x=h-o[3]*p;f=Math.min(f,m*m+x*x)}return Math.max(1-On(900,1600,i),1-On(100,256,f))}function kl(t,e=[],r=[]){if(!t||!e?.length)return null;let n=1/0,s=-1/0,a=1/0,i=-1/0;for(let f=0;f<8;f++){const l=e[f];!l||!(l[2]>0)||!(l[3]>0)||(n=Math.min(n,l[0]-l[2]-48),s=Math.max(s,l[0]+l[2]+48),a=Math.min(a,l[1]-l[3]-48),i=Math.max(i,l[1]+l[3]+48))}for(let f=0;f<8;f++){const l=r?.[f];if(!l||!(l[2]*l[2]+l[3]*l[3]>=.01))continue;const o=Math.min(l[0],l[0]+l[2]),c=Math.max(l[0],l[0]+l[2]),u=Math.min(l[1],l[1]+l[3]),h=Math.max(l[1],l[1]+l[3]);n=Math.min(n,o-24),s=Math.max(s,c+24),a=Math.min(a,u-24),i=Math.max(i,h+24)}return n=Math.max(n,t.west),s=Math.min(s,t.east),a=Math.max(a,t.south),i=Math.min(i,t.north),s-n>=4&&i-a>=4?{west:n,east:s,south:a,north:i}:null}function Do(t,e,r,n){let s=1/0,a=0;for(let i=0;i<ms.length;i++){const[f,l]=ms[i];let o=1/0,c=-1/0,u=1/0,h=-1/0;for(let g=0;g<t.length;g++){const b=t[g],v=b%e,y=(b-v)/e,w=(v+.5)*r,A=(y+.5)*n,k=w*f+A*l,M=-w*l+A*f;k<o&&(o=k),k>c&&(c=k),M<u&&(u=M),M>h&&(h=M)}const p=c-o+r*.85,m=h-u+n*.85,x=Math.min(p,m),d=Math.max(p,m);x<s&&(s=x),d>a&&(a=d)}return{minW:s,maxL:a}}function Al(t,e,r,n,s){const a=e*r,i=new Uint8Array(t),f=new Uint8Array(a),l=new Int32Array(a);let o=0,c=0;const u=m=>{!i[m]&&!f[m]&&(f[m]=1,l[c++]=m)};for(let m=0;m<e;m++)u(m),u((r-1)*e+m);for(let m=0;m<r;m++)u(m*e),u(m*e+e-1);for(;o<c;){const m=l[o++],x=m%e,d=(m-x)/e;x>0&&u(m-1),x+1<e&&u(m+1),d>0&&u(m-e),d+1<r&&u(m+e)}const h=n*s,p=[];for(let m=0;m<a;m++){if(i[m]||f[m])continue;const x=[];for(o=0,c=0,f[m]=1,l[c++]=m;o<c;){const d=l[o++],g=d%e,b=(d-g)/e;x.push(d),g>0&&!i[d-1]&&!f[d-1]&&(f[d-1]=1,l[c++]=d-1),g+1<e&&!i[d+1]&&!f[d+1]&&(f[d+1]=1,l[c++]=d+1),b>0&&!i[d-e]&&!f[d-e]&&(f[d-e]=1,l[c++]=d-e),b+1<r&&!i[d+e]&&!f[d+e]&&(f[d+e]=1,l[c++]=d+e)}if(x.length*h<=8.5){const{minW:d}=Do(x,e,n,s);if(d<=1.85)for(let g=0;g<x.length;g++)i[x[g]]=1,p.push(x[g])}}return p}function yo(t,e,r,n,s,a){n.fill(0);const i=e*r;for(let f=0;f<i;f++){if(!t[f]||n[f])continue;let l=0,o=0;const c=[];for(n[f]=1,s[o++]=f;l<o;){const u=s[l++],h=u%e,p=(u-h)/e;c.push(u);for(let m=-1;m<=1;m++){const x=p+m;if(!(x<0||x>=r))for(let d=-1;d<=1;d++){if(!d&&!m)continue;const g=h+d;if(g<0||g>=e)continue;const b=x*e+g;t[b]&&!n[b]&&(n[b]=1,s[o++]=b)}}}a(c)}}function wo(t,e,r,n=1){let s=new Float32Array(t),a=new Float32Array(e*r);for(let i=0;i<n;i++){for(let f=0;f<r;f++){const l=f*e;for(let o=0;o<e;o++){const c=o>0?o-1:0,u=o+1<e?o+1:e-1;a[l+o]=.25*s[l+c]+.5*s[l+o]+.25*s[l+u]}}for(let f=0;f<r;f++){const l=(f>0?f-1:0)*e,o=f*e,c=(f+1<r?f+1:r-1)*e;for(let u=0;u<e;u++)s[o+u]=.25*a[l+u]+.5*a[o+u]+.25*a[c+u]}}return s}function xs({bounds:t,hallBoxes:e=[],yardEdges:r=[],roadCast:n=[0,0],cellM:s=.5,sampleSrgb:a}={}){if(!t||typeof a!="function"||!e?.length)return null;const{west:i,east:f,south:l,north:o}=t,c=f-i,u=o-l;if(!(c>=4&&u>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(s||.5,Math.max(c,u)/512))),p=Math.max(8,Math.round(c/h)),m=Math.max(8,Math.round(u/h)),x=c/p,d=u/m,g=p*2,b=m*2,v=x*.5,y=d*.5,w=n?.[0]||0,A=w-(n?.[1]||0),k=new Float32Array(g*b),M=new Float32Array(g*b),S=new Float32Array(g*b),C=new Float32Array(g*b);for(let P=0;P<b;P++){const B=o-(P+.5)*y,Q=P*g;for(let I=0;I<g;I++){const N=i+(I+.5)*v,W=a(N,B),G=He(W[0]),ot=He(W[1]-w),dt=He(W[2]-A),St=Q+I;M[St]=G,S[St]=ot,C[St]=dt,k[St]=gs(G,ot,dt)}}const z=p*m,j=new Float32Array(z),L=new Float32Array(z),D=new Float32Array(z),F=new Float32Array(z),H=new Float32Array(z),T=new Float32Array(z),E=new Float32Array(z),K=new Float32Array(z);for(let P=0;P<m;P++){const B=o-(P+.5)*d,Q=P*2*g,I=Q+g;for(let N=0;N<p;N++){const W=i+(N+.5)*x,G=N*2,ot=Q+G,dt=ot+1,St=I+G,Ut=St+1,Vt=.25*(M[ot]+M[dt]+M[St]+M[Ut]),qt=.25*(S[ot]+S[dt]+S[St]+S[Ut]),Et=.25*(C[ot]+C[dt]+C[St]+C[Ut]),Rt=k[ot],ae=k[dt],me=k[St],ye=k[Ut];let ke=Rt,de=-1;for(const ve of[ae,me,ye])ve>=ke?(de=ke,ke=ve):ve>de&&(de=ve);const Bt=P*p+N;j[Bt]=Vt,L[Bt]=qt,D[Bt]=Et,F[Bt]=.25*(Rt+ae+me+ye),H[Bt]=.5*(ke+de);const ie=Math.max(Vt,qt,Et),he=Math.min(Vt,qt,Et),ze=On(.035,.095,(qt-Math.max(Vt,Et))/Math.max(.08,qt));T[Bt]=(1-On(.1,.22,ie-he))*(1-ze);const xe=Ml(e,W,B);E[Bt]=xe,K[Bt]=Sl(e,r,W,B,xe)}}const _=(p>>1)+2,V=(m>>1)+2,q=new Float32Array(_*V),it=new Float32Array(_*V),nt=new Float32Array(_*V),ct=new Float32Array(_*V),vt=new Float32Array(36),bt=new Int32Array(36);for(let P=0;P<V;P++){const B=Se(P*2,0,m-1);for(let Q=0;Q<_;Q++){const I=Se(Q*2,0,p-1),N=B*p+I,W=P*_+Q,G=E[N];let ot=0;for(const dt of[3.5,7.5,11.5])for(let St=0;St<12;St++){const Ut=Math.round(I+ps[St][0]*dt/x),Vt=Math.round(B-ps[St][1]*dt/d);if(Ut<0||Ut>=p||Vt<0||Vt>=m)continue;const qt=Vt*p+Ut,Et=E[qt];if(!(Et>1.8||Et>G+1))continue;let Rt=ot++;const ae=F[qt];for(;Rt>0&&vt[Rt-1]>ae;)vt[Rt]=vt[Rt-1],bt[Rt]=bt[Rt-1],Rt--;vt[Rt]=ae,bt[Rt]=qt}if(ot>=3){ct[W]=vt[Math.min(ot-1,Math.floor(ot*.72))];const dt=Math.max(1,Math.ceil(ot*.45));let St=0,Ut=0,Vt=0,qt=0;for(let Et=0;Et<dt;Et++){const Rt=bt[Et],ae=.05+On(.05,.14,vt[Et]);St+=j[Rt]*ae,Ut+=L[Rt]*ae,Vt+=D[Rt]*ae,qt+=ae}q[W]=St/qt,it[W]=Ut/qt,nt[W]=Vt/qt}else q[W]=j[N],it[W]=L[N],nt[W]=D[N],ct[W]=F[N]}}let ft=new Float32Array(z),Lt=new Float32Array(z),xt=new Float32Array(z);const et=new Float32Array(z),yt=new Float32Array(z);for(let P=0;P<m;P++){const B=P*.5,Q=Math.floor(B),I=B-Q,N=Math.min(V-1,Q+1);for(let W=0;W<p;W++){const G=W*.5,ot=Math.floor(G),dt=G-ot,St=Math.min(_-1,ot+1),Ut=Q*_+ot,Vt=Q*_+St,qt=N*_+ot,Et=N*_+St,Rt=P*p+W;ft[Rt]=be(be(q[Ut],q[Vt],dt),be(q[qt],q[Et],dt),I),Lt[Rt]=be(be(it[Ut],it[Vt],dt),be(it[qt],it[Et],dt),I),xt[Rt]=be(be(nt[Ut],nt[Vt],dt),be(nt[qt],nt[Et],dt),I),yt[Rt]=be(be(ct[Ut],ct[Vt],dt),be(ct[qt],ct[Et],dt),I)}}ft=wo(ft,p,m,1),Lt=wo(Lt,p,m,1),xt=wo(xt,p,m,1);for(let P=0;P<z;P++)et[P]=gs(ft[P],Lt[P],xt[P]);const Z=(P,B,Q)=>{const I=(B-i)/v-.5,N=(o-Q)/y-.5,W=Math.floor(I),G=Math.floor(N),ot=I-W,dt=N-G,St=Se(W,0,g-1),Ut=Se(W+1,0,g-1),Vt=Se(G,0,b-1),qt=Se(G+1,0,b-1),Et=Vt*g,Rt=qt*g;return be(be(P[Et+St],P[Et+Ut],ot),be(P[Rt+St],P[Rt+Ut],ot),dt)},gt=new Uint8Array(z),tt=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],_t=[.88,1,1.14],Mt=[-.5,-.25,0,.25,.5],Ft=41,Dt=.22,Tt=20,Qt=new Float32Array(Ft),Zt=new Float32Array(Ft),jt=new Float32Array(Ft),Wt=(P,B)=>{const Q=B/Dt+Tt,I=Se(Math.floor(Q),0,Ft-2),N=He(Q-I);return P[I]+(P[I+1]-P[I])*N};for(let P=0;P<m;P++){const B=o-(P+.5)*d;for(let Q=0;Q<p;Q++){const I=P*p+Q;if(K[I]<=.005||T[I]<=.22||H[I]<.42)continue;let N=F[I];for(let ot=-2;ot<=2;ot++){const dt=P+ot;if(!(dt<0||dt>=m))for(let St=-2;St<=2;St++){const Ut=Q+St;Ut>=0&&Ut<p&&F[dt*p+Ut]<N&&(N=F[dt*p+Ut])}}if(H[I]-N<.024)continue;const W=i+(Q+.5)*x;let G=!1;for(let ot=0;ot<bo.length&&!G;ot++){const[dt,St]=bo[ot],Ut=-St,Vt=dt;for(let qt=0;qt<tt.length&&!G;qt++){const Et=tt[qt];for(let Rt=0;Rt<Ft;Rt++){const ae=(Rt-Tt)*Dt,me=W+dt*ae,ye=B+St*ae,ke=Z(k,me+Ut*Et[0],ye+Vt*Et[0]),de=Z(k,me+Ut*Et[1],ye+Vt*Et[1]),Bt=Z(k,me+Ut*Et[2],ye+Vt*Et[2]),ie=Z(k,me+Ut*Et[3],ye+Vt*Et[3]),he=Z(k,me+Ut*Et[4],ye+Vt*Et[4]);Qt[Rt]=.2*(ke+de+Bt+ie+he),Zt[Rt]=.5*(ke+de),jt[Rt]=.5*(ie+he)}for(let Rt=0;Rt<_t.length&&!G;Rt++){const ae=_t[Rt],me=.5*ae;for(let ye=0;ye<Mt.length&&!G;ye++){const ke=Mt[ye]*ae;for(const de of[0,-1,1,-2,2]){const Bt=ke+de*ae,ie=Wt(Qt,Bt-ae),he=Wt(Qt,Bt),ze=Wt(Qt,Bt+ae);if(Math.min(ie,he,ze)<.43||Math.max(ie,he,ze)-Math.min(ie,he,ze)>.21)continue;const xe=Wt(Qt,Bt-3*me),ve=Wt(Qt,Bt-me),we=Wt(Qt,Bt+me),Ge=Wt(Qt,Bt+3*me);if(ie-xe<.012||ie-ve<.012||he-ve<.012||he-we<.012||ze-we<.012||ze-Ge<.012)continue;const Ie=Wt(Zt,Bt-ae),nn=Wt(Zt,Bt),Oe=Wt(Zt,Bt+ae),ge=Wt(Zt,Bt-me),fn=Wt(Zt,Bt+me);if(Math.min(Ie-ge,nn-ge,nn-fn,Oe-fn)<.008)continue;const zn=Wt(jt,Bt-ae),Ln=Wt(jt,Bt),ra=Wt(jt,Bt+ae),$t=Wt(jt,Bt-me),ne=Wt(jt,Bt+me);if(Math.min(zn-$t,Ln-$t,Ln-ne,ra-ne)>=.008){G=!0;break}}}}}}G&&(gt[I]=1)}}const Kt=new Uint8Array(z);for(let P=0;P<m;P++)for(let B=0;B<p;B++)if(gt[P*p+B])for(let Q=-3;Q<=3;Q++){const I=P+Q;if(!(I<0||I>=m))for(let N=-3;N<=3;N++)N*N+Q*Q<=10&&B+N>=0&&B+N<p&&(Kt[I*p+B+N]=1)}const Nt=new Uint8Array(z),Y=new Uint8Array(z);for(let P=0;P<z;P++){if(Kt[P]||K[P]<=.005||E[P]<.32||T[P]<=.34)continue;const B=H[P],Q=B-et[P];B>=.48&&Q>=.085&&(Nt[P]=1,B>=.57&&Q>=.155&&(Y[P]=1))}const ht=new Uint8Array(z),Ct=new Int32Array(z),ut=new Uint8Array(z),at=x*d;yo(Nt,p,m,ht,Ct,P=>{if(!P.some(I=>Y[I]))return;const{minW:B}=Do(P,p,x,d),Q=P.length*at;if(B>6.4||Q>115&&B>4.8)for(let I=0;I<P.length;I++){const N=P[I],W=H[N]-yt[N];W>=.13&&(ut[N]=W>=.18?2:1)}else for(let I=0;I<P.length;I++)ut[P[I]]=2});const O=new Uint8Array(z);yo(ut,p,m,ht,Ct,P=>{if(P.some(B=>ut[B]===2))for(let B=0;B<P.length;B++)O[P[B]]=1});const st=new Uint8Array(z);for(let P=0;P<m;P++)for(let B=0;B<p;B++)if(O[P*p+B])for(let Q=-1;Q<=1;Q++){const I=P+Q;if(!(I<0||I>=m))for(let N=-1;N<=1;N++){const W=B+N;if(W<0||W>=p)continue;const G=I*p+W;!Kt[G]&&K[G]>.005&&T[G]>.28&&(st[G]=1)}}const pt=new Uint8Array(g*b);for(let P=0;P<m;P++){const B=P*2*g,Q=B+g;for(let I=0;I<p;I++){const N=P*p+I;if(!st[N])continue;const W=Math.max(.41,et[N]+.065),G=I*2;k[B+G]>=W&&(pt[B+G]=1),k[B+G+1]>=W&&(pt[B+G+1]=1),k[Q+G]>=W&&(pt[Q+G]=1),k[Q+G+1]>=W&&(pt[Q+G+1]=1)}}const R=Al(pt,g,b,v,y),U=new Uint8Array(O),J=new Float32Array(k);for(let P=0;P<R.length;P++){const B=R[P],Q=B%g,I=(B-Q)/g,N=Q>>1,W=I>>1,G=W*p+N;U[G]=1;let ot=.75;for(let dt=-2;dt<=2;dt++){const St=Se(W+dt,0,m-1);for(let Ut=-2;Ut<=2;Ut++){const Vt=Se(N+Ut,0,p-1);ot=Math.max(ot,H[St*p+Vt])}}for(let dt=-1;dt<=1;dt++){const St=Se(I+dt,0,b-1);for(let Ut=-1;Ut<=1;Ut++){const Vt=Se(Q+Ut,0,g-1),qt=St*g+Vt;J[qt]<ot&&(J[qt]=ot)}}}const $=new Uint8Array(z);for(let P=0;P<m;P++){const B=o-(P+.5)*d;for(let Q=0;Q<p;Q++){const I=P*p+Q;if(!U[I])continue;const N=i+(Q+.5)*x,W=et[I];let G=!1;for(let ot=0;ot<bo.length&&!G;ot++){const[dt,St]=bo[ot],Ut=-St,Vt=dt;let qt=0,Et=Z(J,N,B);for(const Bt of[-.32,-.16,.16,.32]){const ie=Z(J,N+dt*Bt,B+St*Bt);ie>Et&&(Et=ie,qt=Bt)}const Rt=N+dt*qt,ae=B+St*qt,me=Math.min(Z(J,Rt-dt*.48,ae-St*.48),Z(J,Rt-dt*.76,ae-St*.76)),ye=Math.min(Z(J,Rt+dt*.48,ae+St*.48),Z(J,Rt+dt*.76,ae+St*.76)),ke=Math.max(.042,(Et-W)*.58);if(Math.min(Et-me,Et-ye)<ke)continue;let de=0;for(const Bt of[1,-1])for(let ie=1;ie<=7;ie++){const he=Bt*ie*.45,ze=Rt+Ut*he,xe=ae+Vt*he;let ve=0,we=Z(J,ze,xe);for(const fn of[-.15,.15]){const zn=Z(J,ze+dt*fn,xe+St*fn);zn>we&&(we=zn,ve=fn)}if(Math.abs(we-Et)>.18)break;const Ge=ze+dt*ve,Ie=xe+St*ve,nn=Math.min(Z(J,Ge-dt*.48,Ie-St*.48),Z(J,Ge-dt*.76,Ie-St*.76)),Oe=Math.min(Z(J,Ge+dt*.48,Ie+St*.48),Z(J,Ge+dt*.76,Ie+St*.76)),ge=Math.max(.038,(we-W)*.54);if(Math.min(we-nn,we-Oe)<ge)break;de++}de*.45>=2.5&&(G=!0)}G&&($[I]=1)}}const lt=new Uint8Array(z);for(let P=0;P<z;P++)U[P]&&!$[P]&&!Kt[P]&&(lt[P]=1);const rt=new Uint8Array(z);for(let P=0;P+1<m;P++){const B=P*p,Q=B+p;for(let I=0;I+1<p;I++)lt[B+I]&&lt[B+I+1]&&lt[Q+I]&&lt[Q+I+1]&&(rt[B+I]=rt[B+I+1]=rt[Q+I]=rt[Q+I+1]=1)}const kt=new Uint8Array(lt);for(let P=0;P<m;P++)for(let B=0;B<p;B++){const Q=P*p+B;if(!kt[Q]||rt[Q])continue;let I=0;for(let N=-1;N<=1;N++){const W=P+N;if(!(W<0||W>=m))for(let G=-1;G<=1;G++)(G||N)&&B+G>=0&&B+G<p&&lt[W*p+B+G]&&I++}I<=1&&(kt[Q]=0)}const wt=new Uint8Array(z);yo(kt,p,m,ht,Ct,P=>{if(!P.some(N=>rt[N])||P.length*at<.65)return;const{minW:Q,maxL:I}=Do(P,p,x,d);if(!(Q<.75&&I>2.4)&&!(Q>6.4))for(let N=0;N<P.length;N++)wt[P[N]]=1});const Pt=new Uint8Array(z),zt=new Uint8Array(z);for(let P=0;P<m;P++)for(let B=0;B<p;B++)if(wt[P*p+B])for(let Q=-2;Q<=2;Q++){const I=P+Q;if(!(I<0||I>=m))for(let N=-2;N<=2;N++){const W=B+N;W<0||W>=p||(Math.hypot(N*x,Q*d)<=1.05&&(Pt[I*p+W]=1),Math.abs(N)<=1&&Math.abs(Q)<=1&&(zt[I*p+W]=1))}}const It=new Uint8Array(z),Ot=new Uint8Array(wt),mt=new Uint8Array(z);for(let P=0;P<z;P++)$[P]&&(zt[P]?Kt[P]||(Ot[P]=1):Pt[P]||(mt[P]=1));yo($,p,m,ht,Ct,P=>{if(!P.some(Q=>zt[Q])){for(let Q=0;Q<P.length;Q++)It[P[Q]]=1;return}const B=[];for(let Q=0;Q<P.length;Q++)mt[P[Q]]&&B.push(P[Q]);if(B.length>=3){const{maxL:Q}=Do(B,p,x,d);if(Q>=2.35){for(let I=0;I<P.length;I++)zt[P[I]]||(It[P[I]]=1);return}}for(let Q=0;Q<P.length;Q++)Kt[P[Q]]||(Ot[P[Q]]=1)});const At=new Uint8Array(z),Xt=Math.min(.82,Math.max(.62,Math.hypot(x,d)*.98)),Yt=Math.max(1,Math.ceil(Xt/x)),ce=Math.max(1,Math.ceil(Xt/d));for(let P=0;P<m;P++)for(let B=0;B<p;B++)if(Ot[P*p+B])for(let Q=-ce;Q<=ce;Q++){const I=P+Q;if(!(I<0||I>=m))for(let N=-Yt;N<=Yt;N++){if(Math.hypot(N*x,Q*d)>Xt)continue;const W=B+N;if(W<0||W>=p)continue;const G=I*p+W;!Kt[G]&&!It[G]&&(At[G]=1)}}let ee=new Float32Array(z);for(let P=0;P<z;P++)At[P]&&(ee[P]=1);for(let P=0;P<4;P++){ee=wo(ee,p,m,1);for(let B=0;B<z;B++)At[B]?ee[B]=1:(Kt[B]||It[B])&&(ee[B]=0)}const oe=new Uint8Array(z*4);for(let P=0;P<z;P++){const B=P*4,Q=On(0,.92,ee[P])*K[P];oe[B]=Math.round(He(ft[P])*255),oe[B+1]=Math.round(He(Lt[P])*255),oe[B+2]=Math.round(He(xt[P])*255),oe[B+3]=Math.round(He(Q)*255)}return{width:p,height:m,bounds:{west:i,east:f,south:l,north:o},dxM:x,dyM:d,data:oe}}function Cl(t,e,r,n){const{width:s,height:a,data:i}=t,f=(r-e.west)/(e.east-e.west),l=(e.north-n)/(e.north-e.south),o=He(f)*s-.5,c=He(l)*a-.5,u=Math.floor(o),h=Math.floor(c),p=o-u,m=c-h,x=Se(u,0,s-1),d=Se(u+1,0,s-1),g=Se(h,0,a-1),b=Se(h+1,0,a-1),v=(g*s+x)*4,y=(g*s+d)*4,w=(b*s+x)*4,A=(b*s+d)*4;return[0,1,2].map(k=>be(be(i[v+k],i[y+k],p),be(i[w+k],i[A+k],p),m)/255)}function zl(t,{hallBoxes:e=[],yardEdges:r=[],roadCast:n=[0,0]}={}){const s=t?.texture?.image;if(!s?.width||!s?.height||!e?.length)return null;const a=kl(t,e,r);if(!a)return null;let i=null;if(s.data?.length>=s.width*s.height*4)i=xs({bounds:a,hallBoxes:e,yardEdges:r,roadCast:n,sampleSrgb:(h,p)=>Cl(s,t,h,p)});else if(typeof document<"u"){const h=a.east-a.west,p=a.north-a.south,m=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(h,p)/512))),x=Math.max(8,Math.round(h/m)),d=Math.max(8,Math.round(p/m)),g=x*2,b=d*2,v=document.createElement("canvas");try{v.width=g,v.height=b;const y=v.getContext("2d",{willReadFrequently:!0});if(!y)return null;const w=t.east-t.west,A=t.north-t.south,k=(a.west-t.west)/w*s.width,M=(t.north-a.north)/A*s.height,S=h/w*s.width,C=p/A*s.height;y.drawImage(s,k,M,S,C,0,0,g,b);const z=y.getImageData(0,0,g,b).data,j=h/g,L=p/b;i=xs({bounds:a,hallBoxes:e,yardEdges:r,roadCast:n,cellM:m,sampleSrgb:(D,F)=>{const H=(D-a.west)/j-.5,T=(a.north-F)/L-.5,E=Math.floor(H),K=Math.floor(T),_=H-E,V=T-K,q=Se(E,0,g-1),it=Se(E+1,0,g-1),nt=Se(K,0,b-1),ct=Se(K+1,0,b-1),vt=(nt*g+q)*4,bt=(nt*g+it)*4,ft=(ct*g+q)*4,Lt=(ct*g+it)*4;return[0,1,2].map(xt=>be(be(z[vt+xt],z[bt+xt],_),be(z[ft+xt],z[Lt+xt],_),V)/255)}})}catch{return null}finally{v.width=v.height=0}}if(!i)return null;const f=new Dn(i.data,i.width,i.height,si,vr);f.minFilter=tn,f.magFilter=tn,f.wrapS=Ho,f.wrapT=Ho,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const{west:l,north:o,east:c,south:u}=i.bounds;return{texture:f,blobMap:i,boundsVector:new Cn(l,o,1/(c-l),1/(u-o)),dispose(){f.dispose()}}}const Ll=`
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
`;function Pl(t,e,r){if(t?.length!==25600*4||!Array.isArray(e))return[0,0];const n=new Map;for(const f of e)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let l=1;l<f.points.length;l++){const[o,c]=f.points[l-1],u=f.points[l][0]-o,h=f.points[l][1]-c,p=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let m=0;m<p;m++){const x=(m+.5)/p,d=Math.floor(o+u*x-r[0]+80),g=Math.floor(r[1]-c-h*x+80);if(d<0||d>=160||g<0||g>=160)continue;const b=4*(160*g+d),v=t[b],y=t[b+1],w=t[b+2];t[b+3]!==255||y<55||y>175||Math.max(v,y,w)-Math.min(v,y,w)>36||n.set(b,[y-v,y-w])}}const s=[...n.values()];if(s.length<16)return[0,0];const[a,i]=[0,1].map(f=>s.map(l=>l[f]).sort((l,o)=>l-o)[Math.floor(s.length/2)]);return a<7||i<2||i>15||s.filter(([f,l])=>Math.abs(f-a)<=7&&Math.abs(l-i)<=5).length<s.length*.6?[0,0]:[a/255,i/255]}function Ya(t,e,r){if(typeof document>"u"||!t?.texture?.image||!e?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const s=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:i,east:f,south:l}=t;return s.drawImage(t.texture.image,a-r[0]+80,r[1]-i+80,f-a,i-l),Pl(s.getImageData(0,0,160,160).data,e,r)}catch{return[0,0]}finally{n.width=n.height=0}}function jl(t,e){const r=[];for(const s of t||[]){const{a,b:i}=s||{};if(s?.kind!=="fence"||!a||!i||![a[0],a[1],i[0],i[1]].every(Number.isFinite))continue;const f=i[0]-a[0],l=i[1]-a[1];Math.hypot(f,l)<2||r.push([a[0],a[1],f,l])}const n=([s,a,i,f])=>Math.hypot(s+i/2-e[0],a+f/2-e[1]);return r.sort((s,a)=>n(s)-n(a)).slice(0,8)}function Ul(t,e,r,n,s){if(!(n>0))return[];const a=t.filter(m=>m.jimok==="과"&&m.points?.length>=3).map(m=>({a:m,d:Jt(m,e,!0)})).filter(m=>m.d<r*r).sort((m,x)=>m.d-x.d),i=[];let f=3200;for(const{a:m}of a){const[x,d]=di(m.points),g=Math.hypot(x,d),b=x/g,v=d/g,y=([F,H])=>F*b+H*v,w=([F,H])=>H*b-F*v,A=F=>{const H=m.points.map(F),T=Math.min(...H),E=Math.max(...H);return[(T+E)/2,(E-T)/2]},[k,M]=A(y),[S,C]=A(w),z=Math.max(1.3-M,y(e)-k-r),j=Math.min(M-1.3,y(e)-k+r),L=Math.max(1.3-C,w(e)-S-r),D=Math.min(C-1.3,w(e)-S+r);for(let F=Math.ceil(z/5);F<=j/5&&f>0;F++)for(let H=Math.ceil(L/4);H<=D/4&&f>0;H++,f--){const T=[b*(k+F*5)-v*(S+H*4),v*(k+F*5)+b*(S+H*4)],E=Math.hypot(T[0]-e[0],T[1]-e[1]);if(E>r)continue;const K=Pa(m.points,T,!0);!K.inside||K.min<1.69||m.holes?.some(_=>{const V=Pa(_,T,!0);return V.inside||V.min<1.69})||i.push({p:T,d:E,plot:m,column:F})}if(!f)break}const l=i.sort((m,x)=>m.d-x.d);if(l.length<=n)return l.map(m=>m.p);const o=[];let c=0;for(;c<l.length&&o.length<Math.floor(n/3)&&c<n*5;){const{p:m}=l[c++];(!s||s(m))&&o.push(m)}if(l.splice(0,c),!l.length)return o;const u=Math.ceil(l.length/(n-o.length)),h=new Map;for(const{plot:m,column:x,p:d}of l){h.has(m)||h.set(m,new Map);const g=h.get(m);g.has(x)||g.set(x,[]),g.get(x).push(d)}const p=[];for(const m of h.values()){const x=Array.from(m.values()).flat(),d=Math.ceil(x.length/4);for(let g=0;g<d;g++){const b=g%u;p.push({rank:b+(g+.5)/d,points:x.slice(4*g,4*g+4)})}}return o.concat(p.sort((m,x)=>m.rank-x.rank).flatMap(m=>m.points)).slice(0,n*5)}const vi=14,ln=34,Oo=135,qn=1.24,bi=t=>t/2+(t<=6?2.1:4.6);function qo(t,e,r,n,s=8){if(!t||t.sign!==e.sign||Math.abs(e.station-t.station-ln)>.01||Math.cos(e.angle-t.angle)<.94)return;for(let i=2;i<=ln-2;i++){const f=i/ln,l=r(t.en.map((o,c)=>o+(e.en[c]-o)*f),1.14);if(!l||t.top+(e.top-t.top)*f-2.48*f*(1-f)-l.y<5)return}if(n===null)return!0;const a=new Ce(0,1,0);for(let i=0;i<t.studs.length;i++){const f=t.studs[i],l=e.studs[i];let o=new Ce(f[0],t.top,f[2]);for(let c=1;c<=s;c++){const u=c/s,h=new Ce(f[0]+(l[0]-f[0])*u,t.top+(e.top-t.top)*u-2.48*u*(1-u),f[2]+(l[2]-f[2])*u),p=h.clone().sub(o),m=p.length(),x=new br().setFromUnitVectors(a,p.normalize()),d=h.clone().lerp(o,.5);n.push([d.x,d.y,d.z,.032,m,.032,0,2698545,!1,x]),o=h}}return!0}const no=(t,e)=>t[0]-e[0]||t[1]-e[1],pn=t=>t[0]+","+t[1],Fl=(t,e,r)=>{const n=e[0]-t[0],s=e[1]-t[1],a=r[0]-e[0],i=r[1]-e[1];return n*a+s*i>0&&Math.abs(n*i-s*a)<1e-7},Il=Math.tan(Math.PI/8);function Fa(t,e,r){const n=e[0]-t[0],s=e[1]-t[1],a=r[0]-e[0],i=r[1]-e[1],f=n*a+s*i;return f>0&&Math.abs(n*i-s*a)<=f*Il}const Rl=(t,e)=>t.width===e.width&&t.roadClass===e.roadClass&&t.layer===e.layer&&t.level===e.level&&(!t.name||!e.name||t.name===e.name)&&["bridge","tunnel","ramp","motorroad"].every(r=>!!t[r]==!!e[r]);function Ia(t){return yi(t)}const Bl=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Dl(t,e){return!Bl.has(t.roadClass)||!(t.width>=3&&t.width<=40)||t.tunnel||t.ramp||t.motorroad||t.oneway||t.paintFlow==="one-way"||t.sidewalk==="left"||t.sidewalk==="right"||t.sidewalkLeft!==t.sidewalkRight||t.walkWidthLeft!==t.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(r=>t[r]===e[r])}function El(t){if(t.roads.length<2)return t;const e=new Map;if(yi(t.roads,e,t.full?.roads),!e.size)return t;function r(s){const a=new Set,i=[];for(const f of s){const l=e.get(f);l?a.has(l)||(a.add(l),i.push(l)):i.push(f)}return i}const n={...t,roads:r(t.roads)};return t.full?.roads&&(n.full={...t.full,roads:r(t.full.roads)}),n}function yi(t,e,r){const n=[],s=new Map;for(const l of t){if(!l?.points?.length||!l.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of l.points){const h=o.at(-1);(!h||no(h,u))&&o.push(u)}if(o.length<2)continue;const c={...l,points:o,sourceRoad:l};n.push(c);for(const u of[0,o.length-1]){const h=pn(o[u]);s.has(h)||s.set(h,[]),s.get(h).push({row:c,i:u})}}for(const{points:l}of n)for(let o=1;o<l.length-1;o++)s.delete(pn(l[o]));if(r&&r.length>t.length){const l=new Set(t);for(const o of r)if(!l.has(o))for(const c of o.points)s.get(pn(c))?.some(u=>u.row.bridge)&&s.delete(pn(c))}const a=new Map;for(const l of s.values()){if(l.length!==2)continue;const[o,c]=l;if(o.row===c.row||!Rl(o.row,c.row)||e&&!Dl(o.row,c.row))continue;const u=({row:h,i:p})=>h.points[p?p-1:1];Fa(u(o),o.row.points[o.i],u(c))&&a.set(pn(o.row.points[o.i]),l)}const i=new Set,f=[];for(const l of n){if(i.has(l))continue;const o=a.has(pn(l.points[0]));if(o&&a.has(pn(l.points.at(-1)))||e&&!o&&!a.has(pn(l.points.at(-1))))continue;const c=[];let u=l,h=o;const p=[];for(;u&&!i.has(u);){i.add(u),c.push(u.sourceRoad);const x=h?u.points.slice().reverse():u.points;for(const g of x){const b=p.at(-1),v=p.at(-2);b&&!no(b,g)||(v&&Fl(v,b,g)&&Math.hypot(g[0]-v[0],g[1]-v[1])<2e3&&p.pop(),p.push(g))}const d=a.get(pn(x.at(-1)))?.find(g=>g.row!==u);u=d?.row,h=!!d?.i}no(p[0],p.at(-1))>0&&p.reverse();const m={...l.sourceRoad,points:p};if(e){if(c.length>1)for(const x of c)e.set(x,m)}else f.push(m)}if(!e){for(const l of n)i.has(l)||f.push(l.sourceRoad);return f.sort((l,o)=>no(l.points[0],o.points[0])||no(l.points.at(-1),o.points.at(-1))||l.width-o.width)}}function _l(t){if(!t.some(s=>s[8]))return new ja;const e=new ja(1,1,1,4,1,4),r=e.attributes.position.clone(),n=e.attributes.normal.clone();for(let s=0;s<r.count;s++){const a=r.getX(s),i=r.getZ(s),f=Math.max(Math.abs(a),Math.abs(i));if(!f)continue;const l=Math.hypot(a,i);r.setX(s,f*a/l),r.setZ(s,f*i/l),n.getY(s)||n.setXYZ(s,a/l,0,i/l)}return e.morphAttributes.position=[r],e.morphAttributes.normal=[n],e}function wi(t,e,{e:r,s:n}){const s=r.dx*e.dz-r.dz*e.dx,a=Math.min(e.half,r.r*.88)*Math.abs(s),i=t.get(r.line)||[];for(const f of[-1,1]){const l=n+f*r.r/s,o=Math.min(1.5,.38*r.r);l<-o||l>e.length+o||i.push({c:e,side:f,at:l,half:a})}i.length&&t.set(r.line,i)}function Nl(t,e,r,n){if(!e?.length)return[];const{a:s,b:a,normalA:i,normalB:f,side:l,width:o}=t,c=[(s[1]-a[1])/n,(a[0]-s[0])/n],u=(v,y=c)=>v.map((w,A)=>w-l*(o/2+.15)*y[A]),h=u(s,i),p=u(a,f),[m,x]=r(h),[d,g]=r(p),b=[];for(const v of e){if(v.side!==l)continue;const{c:y,at:w,half:A}=v,k=(d-m)*y.dz-(g-x)*y.dx;if(Math.abs(k)<.76*Math.hypot(d-m,g-x)||Math.abs(k)<.01)continue;const M=((y.x-m)*y.dz-(y.z-x)*y.dx)/k,S=(m-y.x+(d-m)*M)*y.dx+(x-y.z+(g-x)*M)*y.dz;if(Math.abs(S-w)>1.6)continue;const C=M*n,z=A*n/Math.abs(k);if(C+z+1.2<0||C-z-1.2>n)continue;const j=h.map((F,H)=>F+(p[H]-F)*M),L=(p[0]-h[0])/n,D=(p[1]-h[1])/n;b.push({lo:C-z,hi:C+z,point:j,tx:L,tz:D})}return b}function Vl(t,e,r){return t.roadClass!=="path"||t.width>3||t.tunnel||t.bridge?!1:r.some(({lo:n,hi:s,point:a,tx:i,tz:f})=>{if(e<=n-1.2||e>=s+1.2)return!1;const l=Math.hypot(i,f);for(let o=1;o<t.points.length;o++){const[c,u]=t.points[o-1],h=t.points[o][0]-c,p=t.points[o][1]-u,m=h*f-p*i;if(!m||Math.abs(m)<.5*l*Math.hypot(h,p))continue;const x=((a[0]-c)*f-(a[1]-u)*i)/m;if(Math.abs(x-Math.max(0,Math.min(1,x)))*Math.hypot(h,p)>1.5)continue;const d=((a[0]-c)*p-(a[1]-u)*h)/m;if(Math.abs(d)<=(s-n)/2)return!0}return!1})}function Hl(t,e){const r=[];for(const{lo:s,hi:a}of t)for(const i of[s-1.2,s,a,a+1.2])i>.001&&i<e-.001&&r.push(i);function n(s){let a=0;for(const{lo:i,hi:f}of t)a=Math.max(a,1-Math.max(i-s,s-f,0)/1.2);return a}return{rows:r,depth:n}}const Gt=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Tl=new Set(["school","university","kindergarten","college"]),Wl=new Set(["civic","government","public","hospital","train_station"]),Gl=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Mi=new Set(["greenhouse","glasshouse"]),Si=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ka=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Ol(t){return Ka.has(t?.building)||t?.useGroup==="house"}const ki=new Set(["retail","supermarket","commercial","office","hotel"]),Qo=new Set(["factory","industrial","manufacture"]),Ra=new Set(["warehouse","hangar","shed"]);function Ai(t){if(!Array.isArray(t)||t.length<3)return{area:0,span:0};let e=0;for(let r=0,n=t.length-1;r<t.length;n=r++)e=Math.max(e,Math.hypot(t[r][0]-t[n][0],t[r][1]-t[n][1]));return{area:Math.abs(We(t))/2,span:e}}function oa(t){if(!t)return null;const e=t.extra?[...t.buildings||[],...t.extra]:t.buildings||[];if(!e.length)return null;const r=t.industrialZones||[];let n=0,s=0,a=0,i=0,f=0,l=t.shops?.length||0,o=0,c=0;for(const m of e){if(m?.size)continue;const x=m?.building,{area:d,span:g}=Ai(m?.points),b=Number(m?.height)||0,v=Number(m?.floors||m?.levels||m?.housingFloors)||0,y=r.length>0&&Array.isArray(m?.points)&&m.points.length>0&&r.some(w=>Jt(w,m.points[0],!0)===0);(b>=16||v>=5)&&o++,m?.industrial===!0||Qo.has(x)||Ra.has(x)||!m?.residential&&(y||!x&&v<=3&&(!b||b<=15)&&(g>=20&&d>=240||(v===1||!v&&b>0&&b<=9.5)&&g>=18&&d>=200))&&m?.industrial!==!1?(s++,a+=d,c+=d,(m?.industrial===!0||Qo.has(x))&&n++):Mi.has(x)||Si.has(x)?(i++,c+=d):Ka.has(x)||m?.residential&&v>0&&v<=3?(f++,c+=d):ki.has(x)?(l++,c+=d):(m?.residential||x==="apartments")&&(c+=d)}const h=(t.land||[]).some(m=>m?.kind==="field"||m?.kind==="wood")||t.forestLots?.length>0;return r.length>0&&s>=1||(a>=4e3||n>=3)&&(s>=3&&(s>=(f+l)*.35||a>=c*.4)||s>=2&&l<=3&&o<=2)?"industrial":(i>=1||h||e.length>=2&&e.length<30&&f>=1)&&o<=2&&l<4?"rural":e.length>=3||l>0||o>0?"urban":null}function Ci(t,e,r){const n=t.points;if(!r?.length||!n||n.length<3||n.length>32||t.holes?.length||t.size||t.sign||t.useGroup&&t.useGroup!=="unknown"||t.building||t.residential||t.industrial!=null||t.floors!==1||!(e>=2&&e<=5))return null;const s=n.reduce(([i,f],[l,o])=>[i+l/n.length,f+o/n.length],[0,0]);if(!r.some(i=>Jt(i,s,!0)===0&&n.every(([f,l])=>Jt(i,[.8*f+.2*s[0],.8*l+.2*s[1]],!0)===0)))return null;if(n.length===4&&!t.roof&&!t.registryHeight&&!t.explicitHeight&&e<=4){const{span:i,area:f}=Ai(n),l=f/i;if(i>=22&&l>=4&&l<=10&&i>=3.5*l&&n.every(([o,c],u)=>{const[h,p]=n[(u+1)%4],[m,x]=n[(u+3)%4];return Math.abs((h-o)*(m-o)+(p-c)*(x-c))<.06*f}))return Gt.greenhouse}return Gt.barn}function ql(t,e,{kind:r,levels:n,hall:s,district:a,area:i=0,span:f=0,inIndustrialZone:l=!1,crops:o}={}){const c=Gt,u=t.building;if(t.housingFloors||t.levels||t.residential&&(t.official||t.sign))return c.apartment;if(Mi.has(u))return c.greenhouse;if(Si.has(u))return c.barn;if(Gl.has(u))return c.religious;if(Tl.has(u))return c.school;if(Wl.has(u))return c.civic;if(t.industrial===!0)return Ra.has(u)?c.warehouse:Qo.has(u)?c.factory:s>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if(Ka.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(ki.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(t.useGroup))return c.other;if(t.residential)return n>=5||e>=16?c.apartment:c.house;if(!l&&n===1){const h=Ci(t,e,o);if(h)return h}if(t.industrial!==!1){if(Ra.has(u))return c.warehouse;if(Qo.has(u))return c.factory;if(s>0&&n===1)return s>=32?c.warehouse:c.factory}return t.size?c.other:(l||a==="industrial")&&n<=4&&e<=18&&t.industrial!==!1?(f>=30||i>=420)&&n===1?c.warehouse:c.factory:a==="rural"?n===1&&f>=17&&i>=150&&t.industrial!==!1?c.warehouse:n<=2&&e<=9?c.house:n<=4?c.shop:c.other:a==="urban"?n<=8&&e<=30?c.shop:c.other:e>=6&&e<=20&&n>=2&&n<=5&&r!==5?c.shop:c.other}const zi=new Set(["primary","secondary","tertiary"]),Li=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Ql=new Set(["asphalt","paved"]),Zl=new Set(["driveway","parking_aisle","alley"]),Xl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),Zo=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3),io=t=>t!=null&&!["no","false","0"].includes(String(t));function Yl(t){return t.frontage===!1?!1:(zi.has(t.roadClass)||t.roadClass==="minor"||t.roadClass==="service")&&!io(t.bridge)&&!io(t.tunnel)&&!t.tracktype&&!io(t.ramp)&&!io(t.motorroad)&&![t.subclass,t.highway].some(e=>e==="motorway"||e==="trunk"||e?.endsWith?.("_link"))&&(!t.surface||Li.has(t.surface))&&Number.isFinite(t.width)&&t.width>=1.5&&t.width<=40}function Ba(t,e){const r=e>0?t.walkWidthLeft:t.walkWidthRight;return Number.isFinite(r)&&r>=.8&&r<=10?r:null}function ha(t,e){const r=e>0?t.sidewalkLeft:t.sidewalkRight;return r!=null?r==="yes":t.sidewalk==null?Ba(t,e)!=null?!0:t.sidewalkLeft==null&&t.sidewalkRight==null&&Ba(t,-e)==null?null:!1:["both","yes",e>0?"left":"right"].includes(t.sidewalk)}function Kl(t){const e=[],r=new Set;for(const n of t.slice(0,650)){if(!n||r.has(n))continue;r.add(n);const s=n.points;if(!Array.isArray(s)||s.length<3||s.length>128||!s.every(Zo))continue;let a=0,i=0;for(const[o,c]of s)a+=o,i+=c;const f=Number(n.floors??n.levels??n.housingFloors)||0,l=Xl.has(n.building)||f>=3||Number(n.height)>=9;e.push([a/s.length,i/s.length,l])}return e}function $l(t){const e=[];if(!Array.isArray(t))return e;for(const r of t.slice(0,300))Zo(r?.point)&&e.push(r.point);return e}function Jl({a:t,dx:e,dy:r,length:n},s,a){let i=0,f=0;for(const[l,o,c]of s){const u=l-t[0],h=o-t[1],p=u*e+h*r;if(p>=-30&&p<=n+30&&Math.abs(e*h-r*u)<=60){if(++i>=3)return!0;c&&f++}}return!!(i>=2&&(f>=1||a.some(([l,o])=>{const c=l-t[0],u=o-t[1],h=c*e+u*r;return h>=-25&&h<=n+25&&Math.abs(e*u-r*c)<=48})))}function tc({line:t,a:e,dx:r,dy:n,length:s},a,i){if(t.roadClass!=="minor"||t.width<5.5||t.lanes===1||t.highway==="living_street"||t.subclass==="living_street"||Zl.has(t.service)||t.surface&&!Ql.has(t.surface)||a.length<6)return!1;let f=0,l=0,o=0;for(const[c,u,h]of a){const p=c-e[0],m=u-e[1],x=p*r+m*n,d=Math.abs(r*m-n*p);x>=-25&&x<=s+25&&d<=55&&(f++,h&&o++,x>=-18&&x<=s+18&&d<=36&&l++)}return!!(a.length>=10&&f>=6&&l>=3||f>=4&&l>=2&&(o>=2||i.some(([c,u])=>{const h=c-e[0],p=u-e[1],m=h*r+p*n;return m>=-25&&m<=s+25&&Math.abs(r*p-n*h)<=45})))}function ec(t,e){const{line:r,a:n,dx:s,dy:a,length:i}=t;let f=0,l;for(const o of e){if(o.line===r||!(o.oneway||t.oneway)||Math.abs(o.dx*s+o.dy*a)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*s+u*a,p=h+o.length*(o.dx*s+o.dy*a),m=Math.max(0,Math.min(h,p)),x=Math.min(i,Math.max(h,p));if(x<=m)continue;const d=x-m<Math.min(4,.6*i,.6*o.length);if(d&&(t.explicit||o.explicit||!t.oneway||!o.oneway))continue;const g=((m+x)*.5-h)/(p-h),b=s*u-a*c+g*o.length*(s*o.dy-a*o.dx),v=(r.width+o.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const y=b>0?1:2;if(d){const w=l;if(l={q:o,side:y,span:x-m},!w||w.side!==y||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*s+o.dy*a)<1-1e-8||w.span+x-m<i-1e-8)continue}f|=y}return f}function nc(t,e,r){if(!t||t.index+1!==e.index)return;const n=t.dx*e.dx+t.dy*e.dy;if(n<-1e-9)return;const s=(t.dx*e.dy-t.dy*e.dx)/(1+n),a=r*s;(n<.5?(Math.abs(r)+e.edge.width/2)*Math.abs(s):Math.abs(a))>.45*Math.min(t.length,e.length)||(t.edge.normalB=e.edge.normalA=[-(t.dy+e.dy)/(1+n),(t.dx+e.dx)/(1+n)],t.edge.b=e.edge.a=[e.edge.a[0]+e.dx*a,e.edge.a[1]+e.dy*a])}function oc(t){if(!Array.isArray(t?.roads))return[];const e=[...Array.isArray(t.full?.buildings)?t.full.buildings:Array.isArray(t.buildings)?t.buildings:[],...Array.isArray(t.extra)?t.extra:[]],r=Kl(e),n=$l(t.shops),s=oa(t)==="urban",a=[],i=[];let f=2048;const l=[],o=[];for(const u of t.roads.slice(0,650)){if(!u||!Yl(u)||!Array.isArray(u.points))continue;const h=ha(u,1),p=ha(u,-1),m=h!==null||p!==null;(h||p?l:o).push({line:u,explicit:m})}for(const{line:u,explicit:h}of l.concat(o).slice(0,130)){const p=io(u.oneway)||u.paintFlow==="one-way";for(let m=1;m<u.points.length&&f>0&&a.length<768;m++,f--){const x=u.points[m-1],d=u.points[m];if(!Zo(x)||!Zo(d))continue;const g=d[0]-x[0],b=d[1]-x[1],v=Math.hypot(g,b);v>=.05&&a.push({line:u,explicit:h,oneway:p,index:m,a:x,b:d,dx:g/v,dy:b/v,length:v})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:h,a:p,b:m,dx:x,dy:d,explicit:g}=u,b=h.lanes>=4&&h.width>=10&&(Li.has(h.surface)||!h.surface&&s),v=zi.has(h.roadClass)&&h.width>=5&&(b||s&&Jl(u,r,n)),y=s&&tc(u,r,n);if(!g&&!v&&!y)continue;const w=ec(u,a),A=h.width>=10||h.lanes>=4?2.4:!g&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const k of[1,-1]){if(w&(k>0?1:2)||ha(h,k)===!1)continue;const M=Ba(h,k)??A,S=k*(h.width*.5+M*.5+.15),C=([L,D])=>[L-d*S,D+x*S],z={a:C(p),b:C(m),width:M,owner:h,side:k},j=c.get(k);if(j?.line===h&&nc(j,{...u,edge:z},S),c.set(k,{...u,edge:z}),i.push(z),i.length===384)return i}}return i}const vs=t=>Number.isFinite(t)&&Math.abs(t)<=Je+.01,ac=t=>Array.isArray(t)&&t.length===2&&vs(t[0])&&vs(t[1]),$a=(t,e)=>Array.isArray(t)&&t.length>=e&&t.length<=256&&t.every(ac),da=t=>$a(t,3)&&Math.abs(We(t))>2,pa=(t,e)=>Array.isArray(t)?t.slice(0,e):[],Xo=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),Da=(t,e,r)=>[t[0]+(e[0]-t[0])*r,t[1]+(e[1]-t[1])*r];function sc({latitude:t,longitude:e}={}){const r=[[0,-Je],[0,Je],[1,-Je],[1,Je]];if(Number.isFinite(t)&&Number.isFinite(e)){const n=t*Math.PI/180,s=2**14,a=2*Math.PI*6378137*Math.cos(n)/s,i=(e+180)*s/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*s/2;r.push([0,(Math.round(i)-i)*a],[1,(f-Math.round(f))*a])}return(n,s)=>r.some(([a,i])=>Math.abs(n[a]-i)<.05&&Math.abs(s[a]-i)<.05)}function Eo(t,e,r,n){const s=Xo(e,r);if(s<2)return!1;const a=(r[0]-e[0])/s,i=(r[1]-e[1])/s,f=u=>(u[0]-e[0])*a+(u[1]-e[1])*i,l=u=>(u[0]-e[0])*i-(u[1]-e[1])*a,o=f(t.a),c=f(t.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=s+1.5&&Math.abs(o-c)>=.96*Xo(t.a,t.b)&&Math.max(Math.abs(l(t.a)),Math.abs(l(t.b)))<=n}function ic(t,e,r,n){const s=t.full?.roads||t.roads;if(!Array.isArray(s)||s.length>650||t.missing||t.gaps?.length)return;let a=4e5;for(const i of e){if(!["wall","fence"].includes(i.kind))continue;const f=Da(i.a,i.b,.5);for(const l of r){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((h,p)=>{const m=o[(p+1)%o.length];return!n(h,m)&&Eo(i,h,m,8)}))continue;const c=Jt(l,f,!0);if(c<.25||c>64)continue;s.every(h=>!$a(h?.points,2)||(a-=h.points.length,a<0)?!1:Jt(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(i.residential=!0);break}}}function rc(t){const e=[],r=sc(t?.origin||{}),n=new Set;let s=1600;function a(o,c,u,h=!1,p,m=!1,x=!1){const d=Xo(o,c);if(d<.5||d>s||e.length>=160||r(o,c))return;const g=[o,c].map(b=>b.map(v=>Math.round(v*10)).join(",")).sort().join("/");n.has(g)||(n.add(g),s-=d,e.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(p)&&p>=.4&&p<=6?{height:p}:{},...u==="fence"&&m?{agri:!0}:{},...u==="retaining"&&x?{stone:!0}:{},...h?{residential:!0}:{}}))}t:for(const o of pa(t?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!$a(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(r(u,h)||e.some(p=>Eo(p,u,h,1.6)||Eo({a:u,b:h},p.a,p.b,1.6)))continue}if(a(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),e.length>=160||s<.5)break t}if(!t?.estates?.length&&!e.length)return e;const i=pa(t.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!da(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(We(o.points))>=240});if(!i.length)return e;if(!t.estates?.length)return ic(t,e,i,r),e;const f=e.filter(o=>["wall","fence"].includes(o.kind));let l=5e5;for(const o of pa(t.estates,20)){if(!da(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(da))continue;const h=u.reduce((m,x)=>m+x.length,c.length),p=m=>(l-=h,l>=0&&Jt(o,m,!0)===0);if(!i.some(m=>m.points.every(p))){if(l<0)break;continue}for(let m=0;m<c.length;m++){const x=c[m],d=c[(m+1)%c.length],g=Xo(x,d);if(r(x,d))continue;for(const M of f)!M.residential&&Eo(M,x,d,1.5)&&(M.residential=!0);if(g<6||e.length>=160||s<.5)continue;const b=(d[0]-x[0])/g,v=(d[1]-x[1])/g,y=M=>(M[0]-x[0])*b+(M[1]-x[1])*v,w=M=>Math.abs((M[0]-x[0])*v-(M[1]-x[1])*b)<1.5;if(e.some(M=>w(M.a)&&w(M.b)&&Math.min(y(M.a),y(M.b))<g&&Math.max(y(M.a),y(M.b))>0))continue;const A=Math.ceil(g/32),k=Math.min(3,g*.2)/g;for(let M=0;M<A&&(a(Da(x,d,M/A+k),Da(x,d,(M+1)/A-k),"hedge",!0),!(e.length>=160||s<.5));M++);}}return e}const lc=new Set(["primary","secondary","tertiary","trunk","minor","service"]),bs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ys=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3);function cc(t,e,r,n,s,a){const i=a*a;for(const f of t){const l=f.b[0]-f.a[0],o=f.b[1]-f.a[1],c=Math.hypot(l,o);if(c<.4||Math.abs((l*n+o*s)/c)<.85)continue;const u=Math.max(0,Math.min(1,((e-f.a[0])*l+(r-f.a[1])*o)/(c*c))),h=f.a[0]+l*u-e,p=f.a[1]+o*u-r;if(h*h+p*p<=i)return!0}return!1}function fc(t,e,r,n,s){for(const a of t){if(a.owner!==e||a.side!==r)continue;const i=a.b[0]-a.a[0],f=a.b[1]-a.a[1],l=i*i+f*f;if(l<.01)continue;const o=((n-a.a[0])*i+(s-a.a[1])*f)/l;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function uc(t,e,r=[],n=[]){const s=e?.elevation;if(typeof s!="function"||!Array.isArray(t?.roads))return[];const a=[];let i=1400;for(const f of t.roads.slice(0,160)){if(a.length>=96||i<4)break;if(!f||f.bridge||f.tunnel||!lc.has(f.roadClass)||bs.has(f.highway)||bs.has(f.subclass))continue;const l=Number(f.width);if(!Number.isFinite(l)||l<3.5||l>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=l*.5;for(let c=1;c<f.points.length&&a.length<96&&i>=4;c++){const u=f.points[c-1],h=f.points[c];if(!ys(u)||!ys(h))continue;const p=h[0]-u[0],m=h[1]-u[1],x=Math.hypot(p,m);if(x<3.5)continue;const d=p/x,g=m/x,b=Math.max(1,Math.ceil(x/6));for(const v of[1,-1]){const y=-g*v,w=d*v,A=[];for(let k=0;k<b;k++){const M=k/b,S=(k+1)/b,C=(M+S)*.5,z=u[0]+p*C,j=u[1]+m*C;if(Math.max(Math.abs(z),Math.abs(j))>Je-4)continue;const L=fc(r,f,v,z,j),D=s(z+y*o,j+w*o),F=s(z+y*(o+L+4.5),j+w*(o+L+4.5)),H=s(z+y*(o+L+9),j+w*(o+L+9));if(![D,F,H].every(Number.isFinite))continue;const T=H-D,E=F-D;let K=null,_=0,V=0;if(T>=2&&E>=.65?(K="retaining",_=o+(L>0?L+.42:.52),V=Math.min(4.2,Math.max(2,Math.round(T*10)/10))):T<=-2&&E<=-.65&&L===0&&(K="guardrail",_=o+.36,V=.83),!K)continue;const q=z+y*_,it=j+w*_;if(cc(n,q,it,d,g,2.4))continue;const nt=A[A.length-1];nt&&nt.kind===K&&Math.abs(nt.offsetDist-_)<.35&&Math.abs(nt.t1-M)<1e-6?(nt.t1=S,nt.height=Math.max(nt.height,V)):A.push({t0:M,t1:S,kind:K,offsetDist:_,height:V})}for(const k of A){if(a.length>=96||i<4)break;const M=(k.t1-k.t0)*x;if(M<4)continue;const S=Math.min(M,i),C=k.t0+S/x,z=[u[0]+p*k.t0+y*k.offsetDist,u[1]+m*k.t0+w*k.offsetDist],j=[u[0]+p*C+y*k.offsetDist,u[1]+m*C+w*k.offsetDist];i-=S,a.push({a:z,b:j,kind:k.kind,width:k.kind==="guardrail"?.16:.3,height:k.height,owner:f})}}}}return a}function Pi(t,e,r,n,s=[0,0],a,i=null,f=null){const l=oc(t),o=rc(t),c=[],u=i?uc(t,i,l,o):[];if(!l.length&&!o.length&&!u.length&&!(f&&t.walkFronts?.length))return c;const h=(S,C)=>S&&S[0]*S[0]+S[1]*S[1]>4/3?Math.hypot(...S)*(C/2+.15):0,p=l.reduce((S,C)=>Math.max(S,C.width*.5+.75,h(C.normalA,C.width),h(C.normalB,C.width)),2),m=new Map,x=S=>Math.floor(S/14),d=t.full||t;let g=42e3,b=12e5;function v(S,C,z=!1,j=!1,L=!1,D=!1){const F=S.points;if(!F?.length)return;let H=1/0,T=1/0,E=-1/0,K=-1/0;for(const[q,it]of F)H=Math.min(H,q),E=Math.max(E,q),T=Math.min(T,it),K=Math.max(K,it);const _=C+p,V={row:S,r:C,closed:z,gate:j,building:L,road:D,cost:F.length+(S.holes||[]).reduce((q,it)=>q+it.length,0)};for(let q=x(H-_);q<=x(E+_);q++)for(let it=x(T-_);it<=x(K+_);it++){if(--g<0)return;const nt=q*100+it;m.has(nt)||m.set(nt,[]),m.get(nt).push(V)}}for(const S of d.roads||[])S.bridge||v(S,Math.min(20,S.width/2||2.5)+.33,!1,!1,!1,!0);for(const S of d.buildings||[])v(S,.32,!0,!1,!0);for(const S of t.extra||[])v(S,.32,!0,!1,!0);for(const S of d.land||[])["water","beach"].includes(S.kind)&&v(S,.3,!0);for(const S of t.gates||[])v({points:[S]},2.5,!1,!0);const y=new Set;for(const S of t.roads||[])!S.bridge&&Jt(S,s,!1)<(S.width/2)**2&&y.add(S);const w=(S,C,z,j,L,D=!1,F="walk",H=C)=>{const[T,E]=e(S);if(Math.max(Math.abs(S[0]),Math.abs(S[1]))+C>Je||Qa(t,S)||!y.has(z)&&Math.abs(T)<r/2+C+1&&Math.abs(E)<n/2+C+1)return!1;const K=F==="guardrail"||F==="retaining";for(const{row:_,r:V,closed:q,gate:it,building:nt,road:ct,cost:vt}of m.get(x(S[0])*100+x(S[1]))||[]){if(_===z||it&&F==="walk"||D&&nt)continue;if((b-=vt)<0)return!1;const bt=it?(_.points[0][0]-S[0])**2+(_.points[0][1]-S[1])**2:Jt(_,S,q),ft=K&&ct?Math.max(.5,V-.33+H+.08):V+C;if(bt<ft*ft&&!(L.length&&Vl(_,j,L)))return!1}return!0},A=(S,C,z,j,L,D,F,H)=>{if(w(S,C,D,F,H))return z;if(!w(S,C,D,F,H,!0))return 0;const T=S[0]-j*(z*.5+.15),E=S[1]-L*(z*.5+.15),K=(m.get(x(S[0])*100+x(S[1]))||[]).filter(V=>V.building);for(const V of K)if((b-=V.cost)<0||Jt(V.row,[T,E],!0)<.22*.22)return 0;const _=[z,1.5,1.15,.85].filter((V,q,it)=>V<=z&&(q===0||it[q-1]-V>.05));t:for(const V of _){const q=(V+.15)*.5,it=T+j*q,nt=E+L*q;for(const ct of K){if((b-=ct.cost)<0)return 0;if(Jt(ct.row,[it,nt],!0)<(q+.12)**2)continue t}return V}return 0};let k=9e3;function M(S){const{a:C,b:z,owner:j,kind:L="walk",residential:D,side:F,normalA:H,normalB:T}=S,E=S.width??(L==="hedge"?.76:D?.5:.24),K=z[0]-C[0],_=z[1]-C[1],V=Math.hypot(K,_);if(!(V>.05))return;const q=Math.ceil(V/1.25),it=gt=>[C[0]+K*gt/q,C[1]+_*gt/q],nt=L==="walk"?-_/V*(F||1):0,ct=L==="walk"?K/V*(F||1):0,vt=L==="walk"&&j?Nl(S,a?.get(j),e,V):[],bt=Math.hypot(E/2,V/(2*q)),ft=h(H,E),Lt=h(T,E),xt=ft&&!w(C,ft,j,0,vt,!1,L,E/2),et=Lt&&!w(z,Lt,j,V,vt,!1,L,E/2);let yt=-1,Z=E;for(let gt=0;gt<=q;gt++){if(--k<0||b<0||g<0||c.length>=420)return;const _t=gt<q&&!(gt===0&&xt)&&!(gt===q-1&&et)?L==="walk"?A(it(gt+.5),bt,E,nt,ct,j,(gt+.5)*V/q,vt):w(it(gt+.5),bt,j,(gt+.5)*V/q,vt,!1,L,E/2)?E:0:0;if(_t>0)yt<0?(yt=gt,Z=_t):_t<Z&&(Z=_t);else if(yt>=0){if((gt-yt)*V/q>=Math.min(V,L==="retaining"?4.8:L==="guardrail"?3.2:L==="walk"?1.6:.8)){const Mt={a:it(yt),b:it(gt),kind:L,width:E,...S.height!=null?{height:S.height}:{},...S.agri?{agri:!0}:{},...S.stone?{stone:!0}:{},residential:D,side:F,dropA:yt>0,dropB:gt<q,...L==="walk"&&Z<E-1e-6?{backLimit:Z-E*.5}:{},normalA:yt===0?H:null,normalB:gt===q?T:null},Ft=yt*V/q;if(vt.length&&(Mt.bands=vt.filter(Dt=>Dt.hi+1.2>Ft&&Dt.lo-1.2<gt*V/q).map(Dt=>({lo:Dt.lo-Ft,hi:Dt.hi-Ft}))),L==="walk"&&(Mt.normalA||Mt.normalB)){const Dt=jt=>jt?(K*jt[0]+_*jt[1])/V:0,Tt=F*(Dt(Mt.normalB)-Dt(Mt.normalA)),Qt=(gt-yt)*V/q,Zt=Mt.backLimit??E/2;Qt+Math.min((-E/2-.15)*Tt,Zt*Tt)>.001?c.push(Mt):Tt<0&&Mt.dropA!==Mt.dropB&&!Mt.bands?.length&&(Mt.backLimit=Math.min(Zt,(Qt-.02)/-Tt),c.push(Mt))}else c.push(Mt)}yt=-1,Z=E}}}for(const S of l)M(S);for(const{a:S,b:C,width:z}of c)v({points:[S,C]},z/2);for(const S of o)M(S);for(const S of u)M(S);if(f&&t.walkFronts?.length){const S=c.length;for(const C of c)C.kind!=="walk"&&v({points:[C.a,C.b]},C.width/2+.25);for(const C of t.walkFronts)M(C);for(const C of c.splice(S))Math.hypot(C.a[0]-C.b[0],C.a[1]-C.b[1])>=2&&f.push(C)}return c}const ma=t=>Number.isInteger(t?.lanes)&&t.lanes>=2?2.4:2.75;function ws(t,e){const r=[],n=new Map;for(const a of t){const i=a.width/2;if(!(i>=1.25))continue;let f=0;for(let l=1;l<a.points.length;l++){const[o,c]=a.points[l-1],[u,h]=a.points[l],p=Math.hypot(u-o,h-c);p<.01||(r.push({line:a,x:o,z:c,u,v:h,start:f,length:p,r:i,dx:(u-o)/p,dz:(h-c)/p,left:Math.min(o,u)-i,right:Math.max(o,u)+i,low:Math.min(c,h)-i,high:Math.max(c,h)+i}),f+=p)}}function s(a,i,f,l,o){const c=a.r>=ma(a.line);if(!c&&!(e&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(i,a.length)),h=(f.r+a.r*o+.55)/l,p=Math.min(18,h);let m=u-p,x=u+p;if(e&&a.r>=1.5){const g=e.get(a.line)||[];g.push([m,x]),e.set(a.line,g)}if(!c)return;const d=n.get(a.line)||[];if(h>18){let g=Math.max(-i,-h),b=Math.min(a.length-i,h);const v=a.dx*f.dx+a.dz*f.dz;if(Math.abs(v)>1e-8){const y=(a.x+i*a.dx-f.x)*f.dx+(a.z+i*a.dz-f.z)*f.dz,w=a.r*l+.55,A=(-w-y)/v,k=(f.length+w-y)/v,M=(-.55-y)*v,S=(f.length+.55-y)*v,C=(f.r+.55)*l;g=Math.max(g,Math.min(A,k),Math.min(M,S)-C),b=Math.min(b,Math.max(A,k),Math.max(M,S)+C)}b>g&&(m=Math.min(m,a.start+i+g),x=Math.max(x,a.start+i+b))}d.push([m,x]),n.set(a.line,d)}r.sort((a,i)=>a.left-i.left);for(let a=0;a<r.length;a++){const i=r[a];for(let f=a+1;f<r.length&&r[f].left<=i.right;f++){const l=r[f];if(i.line===l.line||i.high<l.low||i.low>l.high||i.r<ma(i.line)&&l.r<ma(l.line)&&!e||i.line.bridge===!0!=(l.line.bridge===!0))continue;const o=i.dx*l.dz-i.dz*l.dx,c=Math.abs(o);if(c<.14)continue;const u=l.x-i.x,h=l.z-i.z,p=(u*l.dz-h*l.dx)/o,m=(u*i.dz-h*i.dx)/o,x=l.r+(i.line.roadClass&&l.line.roadClass?1.2:0),d=i.r+(i.line.roadClass&&l.line.roadClass?1.2:0);if(p<-x||p>i.length+x||m<-d||m>l.length+d)continue;const g=Math.abs(i.dx*l.dx+i.dz*l.dz);s(i,p,l,c,g),s(l,m,i,c,g)}}for(const a of n.values())a.sort((i,f)=>i[0]-f[0]);return n}const Ea=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),hc=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function dc(t,e){if(!Array.isArray(t)||t.length<2)return t;const r=[];for(const a of t){const i=(a?.width||0)/2;if(!(!a||a.bridge===!0||Ea.has(a.roadClass)||!(i>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[l,o]=a.points[f-1],[c,u]=a.points[f],h=Math.hypot(c-l,u-o);h<.05||r.push({line:a,x:l,y:o,dx:(c-l)/h,dy:(u-o)/h,len:h,r:i})}}if(!r.length)return t;let n=!1;const s=t.map(a=>{const i=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Ea.has(a.roadClass)||!(f>=1.25)||!Array.isArray(i)||i.length<2)return a;let l=null;for(const c of[0,i.length-1]){const u=i[c],h=i[c===0?1:c-1],p=u[0]-h[0],m=u[1]-h[1],x=Math.hypot(p,m);if(x<.05)continue;const d=p/x,g=m/x;let b=!1,v=null,y=1/0;for(const w of r){if(w.line===a)continue;const A=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),k=w.x+w.dx*A,M=w.y+w.dy*A,S=Math.hypot(k-u[0],M-u[1]);if(S<=.05){b=!0;break}if(S>w.r+1.8)continue;const C=d*w.dy-g*w.dx;if(Math.abs(C)<.24)continue;const j=w.x-u[0],L=w.y-u[1],D=(j*w.dy-L*w.dx)/C,F=(j*g-L*d)/C,H=w.r+Math.max(2.4,f*.8);if(D<=0||D>H||F<-.8||F>w.len+.8)continue;const T=Math.max(0,Math.min(w.len,F)),E=D+Math.abs(F-T);E<y&&(y=E,v=[w.x+w.dx*T,w.y+w.dy*T])}!b&&v&&(l??=i.map(w=>[w[0],w[1]]),l[c]=v)}if(!l)return a;n=!0;const o={...a,points:l};return e?.set(a,o),o});return n?s:t}function pc(t,e){if(!Array.isArray(t)||t.length<2)return[];const r=[];for(const f of t){const l=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Ea.has(f.roadClass)||hc.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(l>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(e);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[p,m]=o[c],x=Math.hypot(p-u,m-h);x>=1.2&&r.push({line:f,x:u,z:h,u:p,v:m,len:x,r:l,dx:(p-u)/x,dz:(m-h)/x})}}if(r.length<2)return[];const n=new Map,s=72;let a=null;for(let f=0;f<r.length;f++){const l=r[f];for(let o=f+1;o<r.length;o++){const c=r[o];if(l.line===c.line)continue;const u=l.dx*c.dz-l.dz*c.dx;if(Math.abs(u)<.32)continue;const p=c.x-l.x,m=c.z-l.z,x=(p*c.dz-m*c.dx)/u,d=(p*l.dz-m*l.dx)/u;if(x<-c.r*.6||x>l.len+c.r*.6||d<-l.r*.6||d>c.len+l.r*.6)continue;const g=l.x+l.dx*Math.max(0,Math.min(l.len,x)),b=l.z+l.dz*Math.max(0,Math.min(l.len,x)),v=g*g+b*b;if(a&&v>a.distance)continue;const y=Math.round(g*2)+":"+Math.round(b*2);let w=n.get(y);const A=[];if(x>1.4&&A.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:x}),l.len-x>1.4&&A.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-x}),d>1.4&&A.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:d}),c.len-d>1.4&&A.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-d}),!(A.length<2)){for(const k of A)k.ang=Math.atan2(k.dz,k.dx);A.sort((k,M)=>k.ang-M.ang);for(let k=0;k<A.length;k++){const M=A[k],S=A[(k+1)%A.length];if(M.line===S.line)continue;let C=S.ang-M.ang;if(C<=0&&(C+=Math.PI*2),C<.48||C>2.62)continue;const z=Math.round(M.ang*20)+":"+Math.round(S.ang*20);if(w?.corners.has(z))continue;const j=Math.sin(C),L=Math.cos(C),D=(S.r+M.r*L)/j,F=(M.r+S.r*L)/j,H=Math.min(4.6,Math.max(1.8,Math.min(M.r,S.r)*.9)),T=H/Math.tan(C/2);if(D+T>M.avail+1.2||F+T>S.avail+1.2)continue;if(!w&&(w={centre:y,distance:v,corners:new Map},n.set(y,w),n.size>s&&(n.delete(a.centre),a=null),n.size===s))for(const tt of n.values())(!a||tt.distance>a.distance)&&(a=tt);const E=[-M.dz,M.dx],K=g+M.dx*D+E[0]*M.r,_=b+M.dz*D+E[1]*M.r,V=K+M.dx*T,q=_+M.dz*T,it=K+S.dx*T,nt=_+S.dz*T,ct=V+E[0]*H,vt=q+E[1]*H,bt=Math.atan2(q-vt,V-ct);let ft=Math.atan2(nt-vt,it-ct)-bt;for(;ft>Math.PI;)ft-=Math.PI*2;for(;ft<-Math.PI;)ft+=Math.PI*2;const Lt=4,xt=[];for(let tt=0;tt<=Lt;tt++){const _t=bt+ft*tt/Lt;xt.push([ct+Math.cos(_t)*H,vt+Math.sin(_t)*H])}const et=K+(g-K)*.12,yt=_+(b-_)*.12,Z=M.r<=S.r?M.line:S.line,gt=[];for(let tt=0;tt<Lt;tt++)gt.push([[et,.1192,yt],[xt[tt][0],.1192,xt[tt][1]],[xt[tt+1][0],.1192,xt[tt+1][1]]]);w.corners.set(z,{line:Z,tris:gt})}}}}const i=[];for(const f of[...n.values()].sort((l,o)=>l.distance-o.distance))if(i.length+f.corners.size<=s&&i.push(...f.corners.values()),i.length===s)break;return i}function ji(t,e,r){if(!t)return[[0,1,1]];const n=[];let s=0;for(const[a,i]of t){if(a>=e+r)break;const f=Math.max(0,(a-e)/r),l=Math.min(1,(i-e)/r);l<=s||(f>s&&n.push([s,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(s,f),l,0]),s=l)}return s<1&&n.push([s,1,1]),n}function Ui(t,e){const r=[];for(let n=1;n<t.length-1;n++){const[s,a]=t[n],i=t[n-1],f=t[n+1],l=s-i[0],o=a-i[1],c=f[0]-s,u=f[1]-a,h=Math.hypot(l,o),p=Math.hypot(c,u);if(Math.min(h,p)<.01)continue;const m=1+(l*c+o*u)/(h*p);m<.5||e*Math.abs(l*u-o*c)/(h*p*m)>.45*Math.min(h,p)||(r[n]=[(o/h+u/p)/m,-(l/h+c/p)/m])}return r}const mc=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Fi(t,e,r){const n=t.points;if(t.bridge||!mc.has(t.roadClass)||n.length<3||r.left<4)return t;const s=t.width,a=s/2;if(!(s>=3&&s<=40))return t;const i=[n[0]];let f=0;for(let l=1;l<n.length-1;l++){const o=n[l],[c,u]=o,h=c-n[l-1][0],p=u-n[l-1][1],m=n[l+1][0]-c,x=n[l+1][1]-u,d=Math.hypot(h,p),g=Math.hypot(m,x);f+=d;const b=Math.atan2(h*x-p*m,h*m+p*x),v=Math.abs(b);if(v<.045||v>1.96||Math.min(d,g)<.85){i.push(o);continue}const y=Math.tan(v/2),w=Math.min(Math.max(13,s*3.1),.43*Math.min(d,g)/y,Math.min(3.4,s*.29)/(1-Math.cos(v/2))),A=w*y,k=Math.max(3,Math.ceil(v/.063));if(w<a+3.2||k>r.left||e?.some(([L,D])=>L<f+A&&D>f-A)){i.push(o);continue}const M=h/d,S=p/d,C=Math.sign(b),z=c-M*A,j=u-S*A;i.push([z,j]);for(let L=1;L<k;L++){const D=v*L/k,F=w*Math.sin(D),H=C*w*(1-Math.cos(D));i.push([z+M*F-S*H,j+S*F+M*H])}i.push([c+A*m/g,u+A*x/g]),r.left-=k}return i.push(n.at(-1)),i.length===n.length?t:{...t,points:i}}function _a(t){const e=El(t),r=new Map,n=dc(e.roads,r),s=n===e.roads?e:{...e,roads:n},a=new Map,i=ws(s.roads,a),f={left:640},l=s.roads.map((c,u)=>{const h=Fi(c,a.get(c),f);return h!==c&&r.set(e.roads[u],h),h});if(!r.size)return{visual:e,junctions:i};const o={...e,roads:l};return e.full&&(o.full={...e.full,roads:e.full.roads.map(c=>r.get(c)||c)}),{visual:o,junctions:ws(l)}}const kn=1024,Ne=kn/2;let gc,xc;function Ms(t=!1){const e=new Uint8Array(kn*kn*4);let r=3417;const n=()=>(r=r*16807%2147483647)/2147483647;for(let s=0;s<4;s++){let f=function(c,u,h,p,m,x){const d=Math.cos(m),g=Math.sin(m),b=Math.ceil(Math.abs(d*h)+Math.abs(g*p)),v=Math.ceil(Math.abs(g*h)+Math.abs(d*p)),y=1/(h*h),w=1/(p*p);for(let A=Math.max(4,Math.floor(u)-v);A<=Math.min(Ne-5,u+v);A++){const k=A-u;for(let M=Math.max(4,Math.floor(c)-b);M<=Math.min(Ne-5,c+b);M++){const S=M-c,C=d*S+g*k,z=d*k-g*S;if(C*C*y+z*z*w>1||t&&x&&!a&&Math.abs(z)>p*(1-C*C*y))continue;const j=(i+A*kn+M)*4;x&&A>(a?54:88)?(e[j]=Math.min(225,t?x*(z>0?1.18:.71):Math.max(e[j],x*(z>0?1.04:.84))),e[j+2]=255):x||(e[j+1]=255),e[j+3]=255}}},l=function(c,u,h,p,m,x){const d=Math.cos(h)*p,g=Math.sin(h)*p;if(f(c+d*.5,u+g*.5,p*.56,m,h,0),c+=d,u+=g,x>0){const b=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let v=-1;v<=1;v++){const y=h+b+v*(.48+n()*.6),w=v===0?.75+n()*.12:.55+n()*.24;l(c-v*v*d*.19,u-v*v*g*.19,y,p*w,m*.7,x-1)}}if(x<=2){const b=76+n()*66+.035*u;for(let v=0;v<(x?9:19);v++){const y=n()*6.283,w=Math.sqrt(n())*(x?16:27),A=3.2+n()*4.8;f(c+Math.cos(y)*w,u+Math.sin(y)*w,A,A*(.34+.28*n()),y+n()*.8,b*(.58+n()*.58))}}},o=function(c,u,h,p,m,x){const d=Math.cos(h)*p,g=Math.sin(h)*p;f(c+d*.5,u+g*.5,p*.55,m,h,0);const b=c+d,v=u+g;if(x>0){const y=x>=3?3:2;for(let w=0;w<y;w++){const A=(w+.35)/y,k=c+d*A,M=u+g*A;for(const S of[-1,1]){const C=h+S*(.72+.28*n())+(n()-.5)*.18;o(k,M,C,p*(.54-.12*A)*(1+.18*n()),m*.66,x-1)}}o(b,v,h+(n()-.5)*.16,p*(.64+.1*n()),m*.72,x-1)}if(x<=2){const y=68+n()*58+.032*v,w=x?14:26;for(let A=0;A<w;A++){const k=h+(n()-.5)*2.35,M=Math.sqrt(n())*(x?14:23),S=5.5+n()*6.5;f(b+Math.cos(k)*M,v+Math.sin(k)*M,S,S*(.14+.09*n()),k,y*(.54+n()*.54))}}};const a=s>=2,i=Ne*((s&1)+(s>>1)*kn);if(t){let c=function(h,p,m,x,d){const g=Math.cos(m)*x,b=Math.sin(m)*x;if(f(h+g*.5,p+b*.5,x*.53,.9+d*1.1,m,0),d)for(let v=-1;v<=1;v++){const y=v===0?1:.54+.36*n(),w=v*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-m);c(h+g*y,p+b*y,m+w,x*(v===0?.78:.63+.15*n()),d-1)}else{const v=85+n()*100,y=a?28:11;for(let w=0;w<y;w++){const A=w/y,k=m+(w%2?1:-1)*((a?.88-.55*A:.45)+.86*n()),M=a?9+14*n():10+11*n(),S=h+g*A+Math.cos(k)*M*.84,C=p+b*A+Math.sin(k)*M*.84;f(S,C,M,M*(a?.095:.38+.19*n()),k,v*(.65+.58*n()))}}};const u=a?s===2?.16:-.12:0;c(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])c(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{l(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!t){const c=new Float32Array(Ne*Ne);for(const u of[51,22,9,4]){const h=Math.ceil(Ne/u)+1,p=Float32Array.from({length:h*h},()=>n()-.5),m=u>30?90:u>15?74:54;for(let x=0;x<Ne;x++){const d=x/u,g=d%1;for(let b=0;b<Ne;b++){const v=b/u,y=v%1,w=Math.floor(v)+Math.floor(d)*h;c[x*Ne+b]+=m*((1-g)*((1-y)*p[w]+y*p[w+1])+g*((1-y)*p[w+h]+y*p[w+h+1]))}}}for(let u=0;u<Ne;u++)for(let h=0;h<Ne;h++){const p=(i+u*kn+h)*4;if(!e[p+2])continue;const m=c[u*Ne+h];e[p]=Math.max(14,Math.min(225,e[p]*.66+m*1.75)),m<-51&&(e[p+2]=0)}}}return e}function Ii(t=!1){const e=t?xc??=Ms(!0):gc??=Ms(),r=new Dn(e,kn,kn);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=tn,r.needsUpdate=!0,r}const vc=new te(7231815),bc=new te(7886916),yc=[4877107,5798203,4152878,5337399].map(t=>new te(t)),wc=[3694395,4549955,3167542].map(t=>new te(t)),ga=2*Math.PI,Na=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Mc(t,e,r,n,s,a,i,f=0,l=null){const{pos:o,rgb:c,norm:u,uv:h,index:p}=t;let m=1021+((s+187009)%174659+174659)%174659;const x=()=>(m=m*16807%2147483647)/2147483647;x(),x(),x();const d=l===!0||x()<(i?.46:.24)&&l!==!1,g=d?wc:yc,b=g[Math.floor(x()*g.length)],v=d?bc:vc,y=n*(d?3.35+.75*x():2.78+.82*x()),w=a+ga*x();t.shadows.push({x:e,z:r,r:n,h:y,evergreen:d});function A(C,z,j,L,D,F,H,T,E,K,_){return o.push(e+C,f+z,r+j),u.push(L,D,F),c.push(H.r*T,H.g*T,H.b*T),h.push(E,K,_),o.length/3-1}function k(C){p.push(C,C+1,C+2,C+2,C+3,C)}const M=o.length/3,S=d?y*.82:y*.68;for(let C=0;C<6;C++){const z=w+C*ga/6,j=Math.cos(z),L=Math.sin(z);A(.072*n*j,0,.072*n*L,j,0,L,v,.52,C,0,-1),A((d?.018:.022)*n*j,S,(d?.018:.022)*n*L,j,0,L,v,.82,C,S,-1);const D=M+C*2,F=M+(C+1)%6*2;p.push(D,D+1,F,D+1,F+1,F)}for(let C=0;C<10;C++){const z=w+2.39996*C,j=Math.cos(z),L=Math.sin(z),D=C/9,F=d?y*(.18+.54*D):y*(.245+.21*D),H=d?.76*(1-.74*D)+.05:.72*(1-D)+.13*x(),T=n*Math.sqrt(Math.max(.04,1-H*H))*(d?.62*(1-.42*D):.92),E=d?Math.min(y*1.02,F+y*(.28-.08*D)+.06*y*(x()-.5)):y*(.7+.31*D+.19*(x()-.5)),K=n*H;if(C<5){const q=o.length/3;for(let it=0;it<3;it++){const nt=z+ga*it/3,ct=Math.cos(nt),vt=Math.sin(nt);A(n*.042*ct,F,n*.042*vt,ct,0,vt,v,.66,it,F,-1)}A(j*K*.72,F+(E-F)*.72,L*K*.72,j,0,L,v,.72,1,E,-1),p.push(q,q+1,q+3,q+1,q+2,q+3,q+2,q,q+3)}const _=(d?2:0)+Math.floor(x()*2),V=(i?.78:.86)*(.72+.28*x());k(o.length/3);for(const[q,it]of[[-1,0],[1,0],[1,1],[-1,1]]){const nt=d&&it>0?.52:1,ct=j*K*it-L*T*q*nt,vt=L*K*it+j*T*q*nt,bt=(_%2+.5+.496*q)*.5,ft=(Math.floor(_/2)+.004+.992*it)*.5,Lt=Math.min(.92,V*(.34+.48*it+.12*D));A(ct,F+(E-F)*it,vt,j*.82-L*q,-.12+.78*it,L*.82+j*q,b,Lt,bt,ft,d?1:0)}}}const xa=new Map;function Sc(t,e){let r=xa.get(e);r||(r={texture:Ii(e),users:0},xa.set(e,r)),r.users++;function n(){t.removeEventListener("dispose",n),--r.users===0&&(xa.delete(e),r.texture.dispose())}return t.addEventListener("dispose",n),r.texture}function Va(t,e,r,n,s=null){if(!r.pos.length)return;const a=new _e;for(const[o,c]of Object.entries({position:r.pos,normal:r.norm,color:r.rgb,spray:r.uv}))a.setAttribute(o,new ue(c,3));a.setIndex(r.index);const i=new Rn({side:yn,vertexColors:!0}),f=Sc(i,!!s);i.customProgramCacheKey=()=>"map-tree-sprays-v5-"+s,i.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=t.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),s&&(o.vertexShader=`attribute float treePhase; varying float variety; varying vec3 limbLocal;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
          limbLocal=position;
          limbLocal.xz+=.11*vec2(cos(phase),sin(phase));
          float profile=step(0.,sin(phase));
          variety=profile;
          float h=clamp(position.y/${s==="pine"?"3.08":"2.68"},0.,1.);
          float reach=length(position.xz);
          float turn=.22*sin(h*5.+phase);
          mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          float width=${s==="pine"?"mix(.96, .72+.21*(1.-h),profile)":"mix(1.,.48+.36*h,profile)"};
          transformed.xz=twist*position.xz*width*(.95+.05*sin(phase+h*9.));
          float curve=${s==="pine"?"mix(-.17+.13*sin(phase+h*10.),-.045,profile)":"mix(-.31,.26,profile)"};
          transformed.y=clamp(position.y+smoothstep(.0,.2,h)*(1.-smoothstep(.78,1.,h))*reach*(curve+.14*sin(phase+position.x*5.+position.z*3.)),0.,${s==="pine"?"3.08":"2.68"});
        #endif
      `)),o.fragmentShader=`
      ${s?"varying float variety; varying vec3 limbLocal;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at,-1.15).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        ${s?`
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
      #endif`)};const l=new Be(a,i);l.name=e,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(t.userData.treeShadows??=[]).push(...r.shadows),t.add(l)}function kc(t,e=!1){const r=Na();let n=t?20117:8581;const s=()=>(n=n*16807%2147483647)/2147483647,a=new te(t?7362117:6773584),i=(t?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(d=>new te(d)),f=Math.PI*2,l=t?3.08:2.68;function o([d,g,b],v,y,w,A,k,M,S,C){const z=1/Math.max(1,Math.hypot(d,b));return r.pos.push(d*z,Math.min(l,g),b*z),r.norm.push(v,y,w),r.rgb.push(A.r*k,A.g*k,A.b*k),r.uv.push(M,S,C),r.pos.length/3-1}function c([d,g,b],v,y,w){return[d+Math.cos(v)*y,g+w,b+Math.sin(v)*y]}function u(d,g,b,v,y=4){const w=Math.atan2(g[2]-d[2],g[0]-d[0]),A=Math.atan2(Math.hypot(g[2]-d[2],g[0]-d[0]),g[1]-d[1]),k=r.pos.length/3;for(let M=0;M<y;M++){const S=f*M/y,C=Math.cos(S),z=Math.sin(S),j=C*Math.cos(A)*Math.cos(w)-z*Math.sin(w),L=C*Math.cos(A)*Math.sin(w)+z*Math.cos(w),D=-C*Math.sin(A);for(const T of[d,g]){const E=T===d?b:v;o([T[0]+E*j,T[1]+E*D,T[2]+E*L],j,D,L,a,.68+T[1]*.12,M,T[1],-1)}const F=k+2*M,H=k+2*((M+1)%y);r.index.push(F,F+1,H,F+1,H+1,H)}}function h(d,g,b,v,y){const w=(t?2:0)+(s()<.5?0:1),A=i[Math.floor(s()*3)],k=l-d[1],M=c(d,g,b,Math.min(v,k*(.72+.27*s()))),S=(s()-.5)*Math.min(y*.48,Math.max(0,l-M[1])),C=r.pos.length/3;for(const[z,j]of[[-1,0],[1,0],[1,1],[-1,1]]){const L=c(j?M:d,g+Math.PI/2,y*z,S*z),D=Math.cos(g)-Math.sin(g)*z*.74,F=Math.sin(g)+Math.cos(g)*z*.74,H=(.57+.69*L[1]/l)*(.67+.52*j);o(L,D,.23+.73*j,F,A,H,(w%2+.5+.494*z)*.5,(Math.floor(w/2)+.006+.988*j)*.5,t?1:0)}r.index.push(C,C+1,C+2,C,C+2,C+3)}const p=d=>[.038*Math.sin(d*6),d*l,.047*Math.sin(d*4)],m=t?e?18:29:e?12:16;let x=p(0);for(let d=0;d<m;d++){const g=d/(m-1),b=t?.22+.67*g:.235+.37*g,v=p(b),y=d*2.39996+.45*s(),w=j=>.065*Math.pow(1-j,.84)+.005;if(d===0){const j=p(.046),L=p(.12);u(x,j,.119,.078,9),u(j,L,.078,w(.12),9),u(L,v,w(.12),w(b),9)}else u(x,v,w(x[1]/l),w(b),5);x=v;const A=t?.13+.68*(1-g):.76*(1-.68*g)+.1*s(),k=t?.04+.15*s():.34+.27*s()-.17*g,M=c(v,y,.49*A,k*.37),S=c(M,y+.6*(s()-.5),.4*A,k*.63),C=(t?.021:.037)*(1-.56*g);if(!e&&d<6){const j=c(v,y+.15*Math.sin(d*3.7),A*.23,k*.31);u(v,j,C*1.14,C*.84),u(j,M,C*.84,C*.68)}else u(v,M,C,C*.68);u(M,S,C*.72,C*.28,3);const z=e||t?2:3;for(let j=0;j<z;j++){const L=y+(j%2?-1:1)*(.52+.6*s())*(j===2?.1:1),D=j===z-1?S:M,F=c(D,L,A*(t?.06:j===2?.14:.33),k*(j===2?.15:.55));u(D,F,C*.42,.004,3);const H=.19+.24*s();if(t){const T=s(),E=.1+.21*T+.19*g;h(F,L,H*(1.12-.27*g),E,(.35-.15*g)*(.82+.32*T)),e||h(F,L+(j?-1:1)*(1.06+.4*T),H*.67,.39-.16*T+.08*g,.15+.1*T)}else h(F,L,H,.43+.32*s(),.38),h(F,L+1.2,H*.52,.57,.31)}}for(let d=0;d<5;d++)h(x,d*f/5,.18,l-x[1],t?.15:.32);return r}const Ac={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Cc=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([t,e])=>e.map(r=>[r,t]))),zc=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Lc=new Set(["motorway","trunk","primary","secondary","tertiary"]),Pc=new Set(["driveway","parking_aisle","alley"]);function Ja(t={}){const e=t.roadClass,r=e==="track",n=zc.has(e),s=r&&!t.surface&&/^grade[2-5]$/.test(t.tracktype),[a,i]=Ac[Cc.get(t.surface)||(s?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(t.tracktype),l=Number.isInteger(t.lanes)&&t.lanes>0&&t.lanes<=12?t.lanes:0,o=Lc.has(e),c=t.oneway===!1,u=t.oneway===!0||!c&&(t.paintFlow==="one-way"||e==="motorway"||t.ramp===!0),h=Number(t.width)||0,p=e==="living_street"||t.highway==="living_street"||t.subclass==="living_street"||Pc.has(t.service),m=a===1&&!(l>=2||(o||t.estimated===!1)&&h>=5.5)||a===2&&l<2,x=!!t.tracktype&&!o&&l<2,d=e==="service"&&l<2;let g=0;!f&&!n&&!r&&!p&&!m&&!x&&!d&&l!==1&&(l>=2?g=!o&&!u&&h>0&&h<4.5?0:l:(t.lanes==null||t.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(t.estimated===!1?g=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):g=2));const b=g?u?2:1:0;return{surface:a,base:i,natural:f,track:r,walk:n,lanes:g,flow:b,centerline:g>=2&&b===1,edgeLine:g>=2&&(h>=5||o)}}function jc(t){const{surface:e,base:r,natural:n,track:s,walk:a,lanes:i,flow:f}=Ja(t),l=new te(r);e===0&&!t.surface&&(s||a)&&l.setHex(s?9012346:9737101);const o=n||a||s?.12:.45,c=o<.45?l.clone().multiplyScalar(.69):new te(8948104);return{paving:l,curb:c,margin:o,info:[e,i,f,a?2:s?1:0]}}function Uc(){const t=[];return{startRoad(e,r){const n=jc(e);return t.push({first:r,info:n.info}),n},bindRoads(e){const r=e.attributes.position.count,n=new Uint8Array(r*4);for(let s=0;s<t.length;s++){const{first:a,info:i}=t[s],f=t[s+1]?.first??r;for(let l=a;l<f;l++)n.set(i,l*4)}e.setAttribute("roadInfo",new ii(n,4)),t.length=0}}}const Fc=`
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
`,Ic=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Rc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Bc(t){if(typeof t!="string"||t.length>100)return;const e=t.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(e))return;const r=Ic.filter(o=>o[1].test(e));if(r.length!==1)return;const[n,,s,a,i,f,l]=r[0];return{id:n,shell:s,accent:a,roof:i,stripe:f,signHeight:l,rise:1,...Rc.get(e)}}function Yo(t){return Math.abs(t-6)<1e-9?6:Math.abs(t-16)<1e-9?16:t}function Dc(t,e,r){const n=new Map;for(let s=0,a=t.length-1;s<t.length;a=s++){const[i,f]=t[a],l=t[s][0]-i,o=t[s][1]-f,c=Math.hypot(l,o),u=Yo(c);if(u<6||u>=16||Math.abs(l*e+o*r)>=c*.4)continue;const h=Math.sign(l*r-o*e),p=h*((i+l*.5)*e+(f+o*.5)*r)+c*.35;(!n.has(h)||n.get(h).score<p)&&n.set(h,{score:p,i:s})}return new Set([...n.values()].map(s=>s.i))}const Ri="vec3(1.064,0.993,0.921)",Ec=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],_c=[8424592,9606806,7572872,8750981,9605258],Te=t=>t-Math.floor(t),Ss=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ks=[10066585,11579308,6776937,8882311,7829625],Nc=[7631989,6579558,8947847,7895417],Vc=[9656905,8281418,10252884],Hc=[14275267,13353131,13816524],Tc=[4936024,8277308,4152954,7107191],Wc=[12696496,11183257,7764865,9335139,11906721],Gc=[7830913,8685704,7173241],Oc=[13813942,13221545,10841435],qc=[6187891,7886410],Qc=[9195843,8214346,12170151],Zc=[4935767,7030846],Xc=[13025975,11647681,10331821],Yc=[6055276,4287317,8014911];function Kc(t,e,r,n,s=!1,a=!1){if(s)return{shell:r,roof:n};const i=l=>l[Math.min(l.length-1,Math.floor(Te(e*17.31)*l.length))],f=l=>l[Math.min(l.length-1,Math.floor(Te(e*11.73)*l.length))];if(t===Gt.factory||t===Gt.warehouse){const l=t===Gt.warehouse?Math.floor(Te(e*13.7)*4):Math.floor(Te(e*17.31)*ks.length);return{shell:ks[l],roof:f(Nc)}}if(t===Gt.house){const l=a&&Te(e*3.7)<.52;return{shell:i(l?Vc:Hc),roof:f(Tc)}}return t===Gt.shop?{shell:i(Wc),roof:f(Gc)}:t===Gt.school?{shell:i(Oc),roof:f(qc)}:t===Gt.religious?{shell:i(Qc),roof:f(Zc)}:t===Gt.greenhouse?{shell:13293272,roof:12372686}:t===Gt.barn?{shell:i(Xc),roof:f(Yc)}:t===Gt.civic?{shell:i([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:r,roof:n}}const Ha=1e-9,Bi=t=>t>=17-Ha;function $c(t,e,r,n,s,a){if(r<3||e?.industrial===!1||r>=10&&!e?.industrial||!Bi(n)||e?.residential||e?.levels||e?.housingFloors||e?.sign||e?.size||e?.holes?.length||e?.floors&&e.floors!==1)return 0;let i=1/0,f=-1/0,l=1/0,o=-1/0;for(const[h,p]of t){const m=h*s+p*a,x=p*s-h*a;i=Math.min(i,m),f=Math.max(f,m),l=Math.min(l,x),o=Math.max(o,x)}const c=f-i,u=o-l;return u>=8-Ha&&n>=c*.85-Ha&&Math.abs(We(t))>=1.8*c*u?n:0}function Jc(t,e,r){let n=1/0,s=1/0,a=0,i=1,f=0;for(let d=0,g=t.length-1;d<t.length;g=d++){const[b,v]=t[d],y=b-t[g][0],w=v-t[g][1];n=Math.min(n,b),s=Math.min(s,v);const A=Math.hypot(y,w);if(!A||A<a)continue;const k=y<0||y===0&&w<0?-1:1,M=y*k/A,S=w*k/A;(A>a||M>i||M===i&&S>f)&&(a=A,i=M||0,f=S||0)}const l=Te(Math.sin(Math.round(n*10)*.73+Math.round(s*10)*.31+e*1.7)*4573.49),o=Te(l*23.37),c=$c(t,r,e,a,i,f),u=r?.residential?5:c?4:r?.floors?1:e<10&&Bi(a)?4:e>24?o<.52?3:o<.84?5:2:e>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(Te(l*13.51)*5),p=u===4||r?.industrial===!0?[6585223,9017241,8161685][h%3]:_c[Math.floor(Te(l*9.81)*5)],m=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*Te(l*41)),x=r?.levels||r?.floors||r?.housingFloors||Math.min(100,Math.max(1,Math.round(e/[3.35,3.6,3.95,6.5,3.1][u-1])));if(r?.sign&&r.residential&&e>=18){let d=0;for(const w of r.sign)d=Math.imul(d,31)+w.charCodeAt(0)>>>0;const g=Bc(r.sign);if(g)return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,ux:i,uy:f,design:g,shell:g.shell,accent:g.accent,roof:g.roof};const[b,v,y]=Ss[d%Ss.length];return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,roof:y,shell:b,accent:v,ux:i,uy:f}}return r?.levels?{kind:u,seed:l,pitch:3.8,levels:x,roof:8557194,shell:14473937,ux:i,uy:f}:{kind:u,seed:l,pitch:m,levels:x,roof:p,shell:Ec[u-1][h],ux:i,uy:f,hall:c}}const tf=`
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
`,ef=`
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
`;function nf(){const t={value:0},e={value:0},r={value:0},n={value:0},s=f=>{const l=new ea({vertexColors:!0,side:yn,roughness:f?.98:.8});return l.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:t,siteWet:e,siteSnow:r});const c=`varying vec3 sitePos; varying vec4 siteUV;
`+(f?`varying vec4 surfaceInfo;
`:`varying float siteUse,siteAlong;
`);o.vertexShader=c+(f?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${f?"surfaceInfo=roadInfo;":"siteUse=facadeUse;siteAlong=dot(position.xz,length(normal.xz)>.001?normalize(vec2(normal.z,-normal.x)):vec2(1.,0.));"}`),o.fragmentShader=c+`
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
        `+(f?Fc:tf)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${Ri};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ef}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=s(!0),i=s(!1);return{road:a,wall:i,...Uc(),setAerial(f){n.value=+(f===!0)},apply(f){t.value=+!!f.night,e.value=+(f.weather==="rain"),r.value=+(f.weather==="snow")},dispose(){a.dispose(),i.dispose()}}}function of(t,e,r,n,s,a){if(!t||!(a>0)||!n&&!s)return 1;const i=t(e,r),f=a*.66;if(!Number.isFinite(i))return 1;let l=0,o=f;for(const c of[.5,1,1.5,2.25]){const u=t(e+n*f*c,r+s*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-i);if(h<=0)return l+(c-l)*o/(o-h);l=c,o=h}return l}function Di(t,e=[],r){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,s=320,a=document.createElement("canvas");a.width=a.height=n;const i=a.getContext("2d");if(!i)return null;const f=new uo(a),l=new Za({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new Be(new Yn(s,s),l);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(p,m,x,d){u=[p,m,x,d];const[g,b,v]=x?.dir||[.42,.76,-.35],y=-g/Math.max(b,.26),w=-v/Math.max(b,.26),A=[y.toFixed(2),w.toFixed(2),m,p,d].join("/");if(A!==c){c=A,i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,n,n),i.setTransform(n/s,0,0,n/s,n/2,n/2),i.fillStyle="white",i.globalAlpha=m?.06:p==="clear"?.35:.14,i.beginPath();for(const{pts:k,H:M,owner:S}of t){if(S?.mesh?.visible===!1)continue;const C=y*M,z=w*M;for(let j=0,L=k.length-1;j<k.length;L=j++){const[D,F]=k[L],[H,T]=k[j];(H-D)*z-(T-F)*C<=0||(i.moveTo(D,F),i.lineTo(H,T),i.lineTo(H+C,T+z),i.lineTo(D+C,F+z),i.closePath())}}i.fill(),i.strokeStyle="white";for(const{x:k,z:M,r:S,h:C,evergreen:z,phase:j=0}of e){if(Math.abs(k)>s/2+30||Math.abs(M)>s/2+30)continue;const L=C*of(r,k,M,y,w,C),D=y*L*.66,F=w*L*.66;i.fillStyle="white";for(const[E,K]of[[.6,.075],[.38,.13],[.21,.26]])i.globalAlpha=K,i.beginPath(),i.arc(k,M,E*S,0,Math.PI*2),i.fill();const H=m?.025:p==="clear"?.14:.063,T=z?1:d==="winter"?.06:d==="spring"?.78:1;if(i.ellipse){i.globalAlpha=H*1.6,i.lineWidth=Math.max(.17,S*.12),i.beginPath(),i.moveTo(k,M),i.lineTo(k+D,M+F),i.stroke(),i.lineWidth=.13,i.globalAlpha=H;for(let E=0;E<18;E++){const K=E*2.39996+k*.81+M*.57,_=E/18,V=z?.26+.7*_:.43+.51*_,q=S*(Math.sin(j)>0?.78:1)*(z?.94-.68*_:.82-.4*_)*(.86+.14*Math.sin(E*17+k)),it=k+V*y*L+q*Math.cos(K),nt=M+V*w*L+q*Math.sin(K);if(i.globalAlpha=H*.68,i.beginPath(),i.moveTo(k+V*y*L*.68,M+V*w*L*.68),i.lineTo(it,nt),i.stroke(),T>.1){i.globalAlpha=H*T;const ct=S*(.28+.1*Math.sin(K));i.beginPath(),i.ellipse(it,nt,ct,.64*ct,K,0,Math.PI*2),i.fill()}}}i.globalAlpha=H*T;for(let E=0;E<5;E++){const K=E*2.4+k,_=E?.39*S:0;i.beginPath(),i.arc(k+D*(.64+.17*E)+_*Math.cos(K),M+F*(.64+.17*E)+_*Math.sin(K),S*(E?.47:.62)*(z?1.2-.15*E:1),0,Math.PI*2),i.fill()}}i.lineJoin="round",i.strokeStyle="white";for(const{pts:k,owner:M}of t)if(M?.mesh?.visible!==!1){i.beginPath();for(const[S,C]of k)i.lineTo(S,C);i.closePath();for(const[S,C]of[[6,.065],[3,.105],[1,.22]])i.lineWidth=S,i.globalAlpha=C,i.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),l.dispose(),f.dispose()}}}function af({grid:t,step:e,extent:r,span:n,data:s,offset:a,bearing:i,w:f,d:l,protectedAt:o}){if(!s?.buildings?.length||oa(s)!=="industrial")return;const c=i*Math.PI/180,u=Math.cos(c),h=Math.sin(c),p=new Map,m=new Map;function x(g){if(!g.points?.length)return!0;if(m.has(g))return m.get(g);let b=!1;const v=g.points.map(y=>bn(y,i,a));for(let y=1;y<v.length;y++){const[w,A]=v[y-1],[k,M]=v[y],S=Math.hypot(w-k,A-M),C=Math.ceil(S/e);let z;for(let j=0;j<=C&&S>0;j++){const L=(w+(k-w)*j/C)/e+r,D=(A+(M-A)*j/C)/e+r,F=Math.floor(L),H=Math.floor(D),T=L-F,E=D-H,K=F*n+H;if(F<0||H<0||F>=n-1||H>=n-1)continue;const _=(1-Math.max(T,E))*t[K]+Math.min(T,E)*t[K+n+1]+(T>E?(T-E)*t[K+n]:(E-T)*t[K+1]);z!=null&&Math.abs(_-z)>.22*S/C&&(b=!0),z=_}}return m.set(g,!b),!b}for(const g of[...s.buildings,...s.extra||[]]){if(!g.official||g.size||g.holes?.length||g.residential||g.floors!==1||g.industrial===!1||g.landmark||g.sign||g.roofEvidence||!g.points?.length||g.building&&!["factory","warehouse","industrial","hangar"].includes(g.building)||!g.building&&g.useGroup&&g.useGroup!=="unknown"||Math.abs(We(g.points))<8e3)continue;const b=g.points.map(F=>bn(F,i,a)),v={points:b},y=b.map(F=>F[0]),w=b.map(F=>F[1]),A=[],k=[],M=r-2,S=Math.max(-M,Math.floor(Math.min(...y)/e)-6),C=Math.min(M,Math.ceil(Math.max(...y)/e)+6),z=Math.max(-M,Math.floor(Math.min(...w)/e)-6),j=Math.min(M,Math.ceil(Math.max(...w)/e)+6);for(let F=S;F<=C;F++)for(let H=z;H<=j;H++){const T=F*e,E=H*e,K=Math.sqrt(Jt(v,[T,E],!0));if(K>=e*6)continue;const _=(F+r)*n+H+r;K||k.push(t[_]),A.push({k:_,x:T,z:E,gap:K})}if(k.length<5||(k.sort((F,H)=>F-H),k.at(-1)-k[0]<Math.max(10,g.height||0)))continue;const L=k.length>=40&&k.at(-1)-k[0]>20,D=k[Math.floor(k.length/2)];for(const{k:F,x:H,z:T,gap:E}of A){if(Math.max(Math.abs(H)-f/2,Math.abs(T)-l/2)<=e||o(H,T))continue;const K=[a[0]-H*u-T*h,a[1]+H*h-T*u];if(s.roads?.some(it=>(!L||it.bridge||it.tunnel||it.width>10||x(it))&&it.points?.length&&Jt(it,K,!1)<(Math.SQRT2*e+Vo(it))**2)||!L&&E>=e*4)continue;const _=Math.max(0,(E/e-1.45)/(L?6-1.45:2.55)),V=1-_*_*(3-2*_);if(V<1e-6)continue;const q=p.get(F)||{sum:0,weight:0,blend:0};L&&(q.severe=!0),q.sum+=D*V,q.weight+=V,q.blend=Math.max(q.blend,V),p.set(F,q)}}if(!p.size)return;const d=t.slice();for(const[g,b]of p)d[g]+=Math.min(b.severe?18:1.5,(b.sum/b.weight-t[g])*b.blend);for(let g=0;g<50;g++){let b=!1;for(const v of p.keys())for(const y of[v-1,v+1,v-n,v+n]){const w=Math.max(p.get(v).severe?e/3:e/4,Math.abs(t[v]-t[y])),A=d[v]-d[y];if(Math.abs(A)<=w+.001)continue;const k=Math.sign(A)*(Math.abs(A)-w);(d[v]-t[v])*k<=0||(d[v]-=Math.sign(k)*Math.min(Math.abs(k),Math.abs(d[v]-t[v])),b=!0)}if(!b){t.set(d);return}}}function sf({offset:t,light:e,locate:r,palette:n,interior:s}){const a=e?16:10,i=Math.floor(540/a),f=new Map,l=new Map,o=new Map,c=[],u=[],h=[];function p(w,A){const k=w*512+A;if(!f.has(k)){const M=t[0]+a*w,S=t[1]+a*A,C=Math.hypot(w,A)*a>=110&&Math.hypot(w,A)*a<=540?r([M,S],a*.72):null;f.set(k,C)}return f.get(k)}const m=[],x=new Set;function d(w,A){const k=w*512+A;if(l.has(k))return l.get(k);const[M,S,C]=p(w,A),z=c.length/3,j=Math.sin(w*31.377+A*97.17)*12133,L=j-Math.floor(j);c.push(M,S+8+2*L,C),m.push(S);const D=new te(n[Math.floor(L*n.length)]).multiplyScalar(.72+.35*L);return u.push(D.r,D.g,D.b),l.set(k,z),z}function g(w,A){const k=Math.min(w,A)*65536+Math.max(w,A);o.delete(k)||o.set(k,[w,A])}for(let w=-i;w<i;w++)for(let A=-i;A<i;A++){if(!p(w,A)||!p(w+1,A)||!p(w+1,A+1)||!p(w,A+1)||!p(w+.5,A+.5))continue;const k=d(w,A),M=d(w,A+1),S=d(w+1,A+1),C=d(w+1,A);x.add(w*512+A),h.push(k,M,S,k,S,C),g(k,M),g(M,S),g(S,C),g(C,k)}if(!h.length)return null;const b=h.length/6,v=new Set;for(const[w,A]of o.values())v.add(w),v.add(A);for(const w of v){const A=c[w*3+1]-m[w];c[w*3+1]=m[w]+1.3+(A-8)*1.35}if(s)for(const w of x)[1,-1,512,-512,511,-511,513,-513].every(A=>x.has(w+A))&&s.add(w);for(const[w,A]of o.values()){const k=c.length/3;for(const M of[w,A])c.push(c[3*M],m[M]-1,c[3*M+2]),u.push(...u.slice(3*M,3*M+3).map(S=>S*.32));h.push(A,w,k,A,k,k+1)}const y=new _e;return y.setAttribute("position",new ue(c,3)),y.setAttribute("color",new ue(u,3)),y.setIndex(h),y.computeVertexNormals(),y.userData.cells=b,y}function rf([t,e],r,n,s){const a=n?16:10;return s.has(Math.floor((t-r[0])/a)*512+Math.floor((e-r[1])/a))}function lf(t){const e=Math.sqrt(t),r=new Map;function n(a){const i=Math.floor(a[0]/e)*65536+Math.floor(a[1]/e),f=r.get(i);f?f.push(a):r.set(i,[a])}function s([a,i],f){const l=Math.floor(a/e),o=Math.floor(i/e);for(let c=l-1;c<=l+1;c++)for(let u=o-1;u<=o+1;u++){const h=r.get(c*65536+u);if(h){for(const p of h)if((a-p[0])**2+(i-p[1])**2<f)return!0}}return!1}return{add:n,crowded:s}}const Bn=480,As=32;function Ei(t,e){const r=[0];for(let n=e;n<t&&n<=Bn;n+=e)r.push(n);for(let n=Bn+As;n<t&&n<=2080;n+=As)r.push(n);return r.push(t),[...r.slice(1).reverse().map(n=>-n),...r]}function Cs(t,e,r,n){if(!t?.length)return null;const s=Ei(2112,n),a=s.length,i=new Uint8Array(a*a),f=l=>{let o=0,c=a-1;for(;c-o>1;){const u=o+c>>1;s[u]<=l?o=u:c=u}return o};for(const l of t){const o=Array.from({length:a},()=>[]);for(const c of[l.points,...l.holes||[]]){if(!c?.length)continue;let[u,h]=bn(c.at(-1),r,e);for(const p of c){const[m,x]=bn(p,r,e),d=Math.min(h,x),g=Math.max(h,x),b=v=>h===x?u:u+(m-u)*(v-h)/(x-h);for(let v=f(d),y=f(g);v<=y;v++){const w=s[v];d<=w&&w<g&&o[v].push(b(w));const A=h===x?u:b(Math.max(d,w)),k=h===x?m:b(Math.min(g,s[v+1]));if(Math.max(A,k)<s[0]||Math.min(A,k)>s.at(-1)||d>s.at(-1)||g<s[0])continue;const M=f(Math.min(A,k)),S=f(Math.max(A,k))+1;for(let C=M;C<=S;C++)i[v*a+C]=i[(v+1)*a+C]=1}u=m,h=x}}o.forEach((c,u)=>{c.sort((h,p)=>h-p);for(let h=1;h<c.length;h+=2){const p=f(c[h-1]),m=f(c[h]);for(let x=p;x<=m;x++)s[x]>=c[h-1]&&s[x]<=c[h]&&(i[u*a+x]=1)}})}return(l,o)=>!!i[f(o)*a+f(l)]}function cf(t){if(!t?.texture?.image||typeof document>"u")return null;const e=document.createElement("canvas"),r=256;try{e.width=e.height=r;const n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,r,r);const s=n.getImageData(0,0,r,r).data;return(a,i,f=!1)=>{const l=Math.floor((a-t.west)*r/(t.east-t.west)),o=Math.floor((t.north-i)*r/(t.north-t.south));if(l<0||l>=r||o<0||o>=r)return null;const c=4*(l+o*r),u=s[c],h=s[c+1],p=s[c+2];return s[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>p*1.15&&h-p>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>p*1.04&&h-p>4}}catch{return null}finally{e.width=e.height=0}}function oo(t,e){const r=new Map,n=f=>Math.floor(f/48);function s(f,l=0,o=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,p=-1/0;for(const[d,g]of f.points)c=Math.min(c,d),h=Math.max(h,d),u=Math.min(u,g),p=Math.max(p,g);const m=l+13,x={item:f,radius:l,road:o};for(let d=n(Math.max(c-m,t[0]-e));d<=n(Math.min(h+m,t[0]+e));d++)for(let g=n(Math.max(u-m,t[1]-e));g<=n(Math.min(p+m,t[1]+e));g++){const b=d*1e4+g;r.has(b)||r.set(b,[]),r.get(b).push(x)}}return{add:s,blocked:(f,l)=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:c,road:u})=>Jt(o,f,!u)<(c+l+.65)**2),contains:f=>r.get(n(f[0])*1e4+n(f[1]))?.some(({item:l})=>Jt(l,f,!0)===0)}}function _o(t,e=ri,r=!1){const n=new Rn({color:t,side:e});return n.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${r?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function ff(t,e){const r=_o(16777215,ri,!0),n=r.onBeforeCompile,s=Ii();return r.userData.crownLayer=!0,e&&(r.defines={...r.defines,WINTER_STAND:1}),r.addEventListener("dispose",()=>s.dispose()),r.customProgramCacheKey=()=>(t?"horizon-ridge-v4":"horizon-crowns-v5")+(e?"-winter":""),r.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:s},a.uniforms.canopyRange={value:t||3200},t&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},r}function uf({data:t,nearPoles:e=[],terrain:r,level:n,bearing:s=180,offset:a=[0,0],w:i=0,d:f=0,atlas:l,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!t||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const p=h>0||o?.capabilities?.maxTextureSize<2048,m=t.full||t,x=[...m.roads||t.roads||[],...t.distantRoads||[]],d=(t.forestLots||[]).filter(Y=>Y?.points?.length),g=[...new Set([...m.land||[],...t.land||[]])],b=[...g.filter(Y=>Y.kind==="wood"&&Y.points?.length),...d],v=[...m.buildings||t.buildings||[],...t.extra||[],...t.distantBuildings||[]],y=!!(n?.connected&&typeof r?.elevation=="function"),w=y&&v.length>0||d.length>0,{add:A,blocked:k}=oo(a,y?1800:601),M=oo(a,y?1800:601);for(const Y of g)Y.kind==="field"&&M.add(Y,2);const S=(Y,ht)=>pi(t.coverGrid,Y,ht)||M.blocked(Y,ht);for(const Y of v)A(Y);for(const Y of[...g,...t.distantBeach||[],...r?.coast||[]])(!Y.kind||Y.kind==="water"||Y.kind==="beach"||Y.ocean)&&A(Y,3);for(const Y of x)A(Y,(Y.width||5)/2,!0);const C=Y=>bn(Y,s,a),z=([Y,ht])=>Math.hypot(Y-a[0],ht-a[1]),j=(Y,ht,Ct=600,ut=140+ht)=>{if(z(Y)<ut||z(Y)>Ct-ht||Qa(t,Y)||k(Y,ht))return;const[at,O]=C(Y);if(Math.abs(at)<i/2+ht+15&&Math.abs(O)<f/2+ht+15)return;const st=n?.(at,O)??0;if(Number.isFinite(st))return[at,st,O]},L=new Kn,D=[],F=[],H=[],T=[],E=[];L.name="원경 · 수목과 전주 위치 추정",L.position.set(i/2,0,f/2),L.scale.x=-1,L.userData.siteBackdrop=!0;let K=419;const _=()=>(K=K*16807%2147483647)/2147483647,V=cf(l?.far),q=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],it=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],nt=[],ct=([Y,ht])=>{const Ct=Math.sin(Y*2.41+ht*5.83)*10427.47,ut=Ct-Math.floor(Ct),at=ut<.46+.21*Math.cos(Y/28)+.19*Math.sin(ht/35);nt.push(Math.abs(Math.floor(Ct))%2,Number(at),ut);const O=at?it:q;return{isConifer:at,color:new te(O[Math.floor(_()*O.length)]).multiplyScalar(.82+_()*.2)}},vt=p?w?880:245:w?3e3:680,bt=oo(a,y?1800:601),ft=oo(a,y?1800:601);for(const Y of b){bt.add(Y);for(const ht of Y.holes||[])ft.add({points:ht})}for(const Y of g)Y.kind==="grass"&&ft.add(Y);const Lt=(Y,ht)=>{if(!n)return 0;const[Ct,ut]=C([Y,ht]),at=n(Ct+12,ut),O=n(Ct-12,ut),st=n(Ct,ut+12),pt=n(Ct,ut-12);return[at,O,st,pt].every(Number.isFinite)?Math.hypot(at-O,st-pt)/24:0},xt=(Y,ht)=>{if(!n)return 0;const[Ct,ut]=C([Y,ht]),at=n(Ct,ut);return Number.isFinite(at)?at:0},et=(Y,ht,Ct=!1)=>{const ut=[Y,ht];if(bt.contains(ut))return!0;if(ft.contains(ut))return!1;if(rn(t.coverGrid,Y,ht)>.5)return!0;if(rn(t.coverGrid,Y,ht,"grass")>.5)return!1;const at=!Ct&&Lt(Y,ht)>=.12;return V?.(Y,ht,at)??(w&&at&&xt(Y,ht)>12&&rn(t.coverGrid,Y,ht,"field")<.3)},yt={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Z=new Set;if(y&&(b.length||t.coverGrid?.length||V)){const Y=sf({offset:a,light:p,interior:Z,palette:[...it,...q],locate(ht,Ct){const[ut,at]=ht;if(!(!bt.contains(ht)&&(ft.contains(ht)||rn(t.coverGrid,ut,at,"grass")>.5||!(rn(t.coverGrid,ut,at)>.55||V?.(ut,at,!0)&&Lt(ut,at)>.15)))&&!(S(ht,Ct)||ft.blocked(ht,Ct)))return j(ht,Ct,600,100)}});if(Y){const ht=_o(16777215,yn);ht.vertexColors=!0;const Ct=ht.onBeforeCompile;ht.customProgramCacheKey=()=>"forest-mass-2",ht.onBeforeCompile=ut=>{Ct(ut),ut.uniforms.forestRange={value:yt[u]??yt.clear},ut.vertexShader=`varying vec3 forestPosition;
`+ut.vertexShader.replace("#include <begin_vertex>",`
          #include <begin_vertex>
          forestPosition=position;`),ut.fragmentShader=`varying vec3 forestPosition;uniform float forestRange;
`+ut.fragmentShader.replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/forestRange));
          #endif`).replace("#include <color_fragment>",`
          #include <color_fragment>
          vec2 f=forestPosition.xz;
          float broad=sin(f.x*.89+sin(f.y*.71))*sin(f.y*1.43+cos(f.x*.6));
          float leaf=sin(f.x*3.1+f.y*1.2)*cos(f.y*4.-f.x*2.);
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},jt(new Be(Y,ht),"산림 수관")}}const gt=w?24:9,tt=lf(gt);function _t(Y,ht=600,Ct=!1){if(E.length>=vt||!Ct&&Z.size&&rf(Y,a,p,Z))return;const ut=ht>600&&z(Y)>480,at=Ct?1.38+.55*_():(ut?2.75:2.15)+_()*(ut?2.45:2.1),O=j(Y,at,ht);if(!O||S(Y,at*1.06)||tt.crowded(Y,ht>600?gt:9))return;E.push(Y),tt.add(Y);const{isConifer:st,color:pt}=ct(Y),[R,U,J]=O,$=at*(st?2.8+_()*1.35:2.3+_()*1.35),lt=_()*Math.PI*2;D.push([R,U+$*.5,J,at*(st?1.82:2.12),$,1,lt,pt]),ht<=600&&F.push([R,U+$*.17-.3,J,.2,$*.35+.6,.2,lt,4932411])}if(y&&(V||t.coverGrid?.length||b.length)){const Y=p?84:160,ht=Math.floor(vt*.8),Ct=[];for(let ut=0;ut<Y;ut++){const at=ut*(p?31:61)%Y*2*Math.PI/Y,O=Math.cos(at),st=Math.sin(at);let pt=-1/0,R;const U=[];for(let J=180;J<1740;J+=p?60:32){const $=[a[0]+J*O,a[1]+J*st];if(!et(...$)||S($,6))continue;const lt=j($,6,1800);if(!lt)continue;const rt=(lt[1]+10)/J;rt>pt&&(pt=rt,R=$),w&&J<1580&&lt[1]>8&&U.length<11&&Lt(...$)>=.105&&U.push($)}R&&Ct.push({i:ut,c:O,s:st,centre:R,bands:U.filter(J=>J!==R)})}for(let ut=0;ut<=11&&E.length<ht;ut++)for(const{i:at,c:O,s:st,centre:pt,bands:R}of Ct){if(E.length>=ht)break;if(ut>R.length)continue;const U=ut===0?pt:R[(at+ut-1)%R.length],J=U===pt?p?3:6:p?1:2;for(let $=0;$<J&&E.length<ht;$++){const lt=($-(J-1)/2)*6.9+2*Math.sin($*5+at),rt=_()*12-6;let kt=[U[0]-st*lt+O*rt,U[1]+O*lt+st*rt];if(!et(...kt)||S(kt,6))continue;let wt=j(kt,6,1800);if(!wt)continue;if(ut>0&&bt.contains(kt)){const Xt=((at+$+ut)%2?1:-1)*(9+rt*.48),Yt=[kt[0]+O*Xt,kt[1]+st*Xt],ce=bt.contains(Yt)&&!S(Yt,6)&&j(Yt,6,1800);ce&&Math.abs(ce[1]-wt[1])<7&&(kt=Yt,wt=ce)}const{isConifer:Pt,color:zt}=ct(kt),[It,Ot,mt]=wt,At=11.5+_()*10;D.push([It,Ot+At*.45,mt,(Pt?7.8:9.4)+_()*2.8,At,1,0,zt]),E.push(kt),tt.add(kt)}}}const Mt=E.length,Ft={left:640},Dt=Ia(x).map(Y=>Fi(Y,null,Ft));if(b.length||t.coverGrid?.length||V){const Y=Math.min(vt,E.length+(p?32:96)),ht=(at,O)=>et(at,O,!0),Ct=[];for(const at of Dt){if(at.bridge||at.tunnel||at.ramp||at.motorroad||!(at.width>=2&&at.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(at.roadClass))continue;let O=6;for(let st=1;st<at.points.length;st++){const[pt,R]=at.points[st-1],U=at.points[st][0]-pt,J=at.points[st][1]-R,$=Math.hypot(U,J);if($>0&&$<2e3){for(;O<$;O+=11)for(const lt of[-1,1]){const rt=lt*(at.width/2+5.7),kt=[pt+(O*U-rt*J)/$,R+(O*J+rt*U)/$],wt=z(kt);wt>142&&wt<480&&Ct.push({p:kt,dist:wt,ux:U/$,uy:J/$})}O-=$}}}let ut=0;for(const{p:at,ux:O,uy:st}of Ct.sort((pt,R)=>pt.dist-R.dist)){if(E.length>=Y||++ut>1200)break;const[pt,R]=at;ht(pt,R)&&ht(pt-2*O,R-2*st)&&ht(pt+2*O,R+2*st)&&_t(at,600,!0)}}const Tt=w?3800:2300;if(V||b.length||t.coverGrid?.length)for(let Y=0;Y<Tt&&E.length<vt;Y++){const ht=Y*2.39996323,Ct=145+450*_(),ut=a[0]+Ct*Math.cos(ht),at=a[1]+Ct*Math.sin(ht);if(!et(ut,at))continue;const O=4+Math.floor((w?10:9)*_());for(let st=0;st<O;st++){const pt=ut+_()*34-17,R=at+_()*24-12;et(pt,R)&&_t([pt,R])}}if(w)for(let Y=0;Y<5400&&E.length<vt;Y++){const ht=(Y+317)*2.39996323,Ct=220+1360*Math.sqrt(_()),ut=a[0]+Ct*Math.cos(ht),at=a[1]+Ct*Math.sin(ht);if(Lt(ut,at)<.1||xt(ut,at)<=8||!et(ut,at))continue;const O=2+Math.floor(4*_());for(let st=0;st<O&&E.length<vt;st++){const pt=ut+_()*36-18,R=at+_()*36-18;Lt(pt,R)>=.095&&et(pt,R)&&_t([pt,R],1650)}}const Qt=oo(a,601);E.forEach((Y,ht)=>{z(Y)<=606&&Qt.add({points:[Y,Y]},D[ht][3]/2,!0)});const Zt=(Y,ht)=>{if(Qt.blocked(Y,ht))return;const Ct=j(Y,ht,600,0);return Ct&&{y:Ct[1]}};for(const Y of Dt){if(T.length>=(p?28:70))break;const ht=Y.width||5;if(Y.bridge||Y.tunnel||Y.ramp||Y.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(Y.roadClass)||ht<2||ht>17||!Y.points?.length)continue;let Ct=vi,ut=0,at;for(let O=1;O<Y.points.length;O++){const[st,pt]=Y.points[O-1],R=Y.points[O][0]-st,U=Y.points[O][1]-pt,J=Math.hypot(R,U);if(J>0&&J<3e3){for(;Ct<J&&!(T.length>=(p?28:70));Ct+=ln,ut+=ln){const $=bi(ht),lt=[st+(Ct*R-$*U)/J,pt+(Ct*U+$*R)/J];if(z(lt)+qn<=Oo){const At=e.find(Yt=>Yt.sign===1&&Yt.width===ht&&Yt.roadClass===Y.roadClass&&Math.hypot(Yt.en[0]-lt[0],Yt.en[1]-lt[1])<.01);if(!At){at=null;continue}const Xt={...At,station:ut,near:!0};at&&!at.near&&qo(at,Xt,Zt,F,4),at=Xt;continue}const rt=j(lt,qn,600,0);if(!rt||T.some(At=>Math.hypot(At[0]-lt[0],At[1]-lt[1])<28))continue;T.push(lt);const[kt,wt,Pt]=rt,zt=10.9+.9*Math.sin(lt[0]+lt[1]),It=Math.PI/2-Math.atan2(U,R)-s*Math.PI/180;H.push([kt,wt+zt*.5-.35,Pt,.34,zt+.7,.34,It,7960171]),F.push([kt,wt+zt-.6,Pt,2.3,.22,.22,It,5262920]);const Ot=[-.91,-.49,.49,.91].map(At=>[kt+Math.cos(It)*At,wt+zt-.37,Pt-Math.sin(It)*At,.13,.24,.13,0,7831413]);F.push(...Ot);const mt={station:ut,angle:It,sign:1,en:lt,top:wt+zt-.25,studs:Ot};qo(at,mt,Zt,F,4),at=mt}Ct-=J}}}function jt(Y,ht){Y.name=ht,Y.userData.siteBackdrop=Y.userData.__noGtao=!0;const Ct=Y.material.userData.crownLayer?D.reduce((ut,at)=>Math.max(ut,at[1]),-1/0)+190:56;Y.onBeforeRender=(ut,at,O)=>{Y.geometry.setDrawRange(0,O.matrixWorld.elements[13]>=Ct?0:1/0)},L.add(Y)}function Wt(Y,ht,Ct,ut=_o(16777215)){const at=new Gn(ht,ut,Y.length),O=new Xa,st=new te;Y.forEach(([pt,R,U,J,$,lt,rt,kt],wt)=>{O.position.set(pt,R,U),O.scale.set(J,$,lt),Y[wt][9]?O.quaternion.copy(Y[wt][9]):O.rotation.set(0,rt,0),O.updateMatrix(),at.setMatrixAt(wt,O.matrix),at.setColorAt(wt,st.set(kt))}),jt(at,Ct)}if(D.length){const Y=new Yn;Y.setAttribute("stand",new li(new Float32Array(nt),3)),Wt(D,Y,"원경 수관",ff(y?yt[u]??yt.clear:0,c==="winter"))}H.length&&Wt(H,new Ua(.5,.5,1,16),"원경 전주 몸통"),F.length&&Wt(F,new ja,"원경 줄기와 전주");const Kt=new Set([...t.buildings||[],...t.extra||[],...n?.connected?t.distantBuildings||[]:[]]),Nt=[];for(const Y of v){if(Nt.length>(p?3500:9600))break;if(Kt.has(Y)||!(Y.height>0&&Y.height<=650)||!Y.points?.length||Y.points.some(O=>z(O)<140||z(O)>600))continue;const ht=en(Y,C,96);if(!ht)continue;const Ct=ht.rings.flat(),ut=Ct.map(([O,st])=>n?.(O,st)??0),at=ut.reduce((O,st)=>O+st,0)/ut.length+Number(Y.height);if(!(!Number.isFinite(at)||Math.max(...ut)>=at)){for(const O of ht.faces)for(const st of O)Nt.push(Ct[st][0],at,Ct[st][1]);for(const O of ht.rings)for(let st=0;st<O.length;st++){const[pt,R]=O[st],[U,J]=O.at(st-1),$=Math.min(n?.(pt,R)??0,n?.(U,J)??0)-.5;Nt.push(pt,$,R,pt,at,R,U,at,J,pt,$,R,U,at,J,U,$,J)}Kt.add(Y)}}if(Nt.length){const Y=new _e;Y.setAttribute("position",new ue(Nt,3)),Y.computeVertexNormals(),jt(new Be(Y,_o(10328718,yn)),"원경 미표시 건물")}return L.children.length?(L.userData.detailCounts={trees:E.length,poles:T.length,ridgeTrees:Mt},{group:L,dispose(){L.removeFromParent();for(const Y of L.children)Y.dispose?.(),Y.geometry.dispose(),Y.material.dispose();L.clear()}}):null}function hf(t,e,r,n,s){const a=new Map,i=new Map,f=new Map,l=s?1:-1;for(let u=0;u<e.length/3;u++){const h=l*e[3*u],p=-e[3*u+1],m=e[3*u+2];for(const x of t)m>x.h&&x.contains(h,p)&&a.set(u,Math.min(a.get(u)??1/0,x.h))}if(!a.size)return n;const o=[],c=(u,h,p)=>{if(e[3*u+2]===p)return u;if(e[3*h+2]===p)return h;u>h&&([u,h]=[h,u]);const m=u===h?i:f,x=u+","+h;if(m.has(x))return m.get(x);const d=u===h?0:(p-e[3*u+2])/(e[3*h+2]-e[3*u+2]),g=(v,y,w)=>v[y*u+w]*(1-d)+v[y*h+w]*d,b=e.length/3;return e.push(g(e,3,0),g(e,3,1),p),r.push(g(r,2,0),g(r,2,1)),m.set(x,b),b};for(let u=0;u<n.length;u+=3){const h=n[u],p=n[u+1],m=n[u+2];if(!a.has(h)&&!a.has(p)&&!a.has(m)){o.push(h,p,m);continue}const x=Math.min(a.get(h)??1/0,a.get(p)??1/0,a.get(m)??1/0),d=[h,p,m],g=[],b=[];for(let v=0;v<3;v++){const y=d[v],w=d[(v+1)%3],A=e[3*y+2]-x,k=e[3*w+2]-x;if(A<=0&&g.push(y),A>=0&&b.push(c(y,y,x)),A*k<0){const M=c(y,w,x);g.push(M),b.push(M)}}for(const v of[g,b])for(let y=2;y<v.length;y++)o.push(v[0],v[y-1],v[y])}return o}function df(t,e,r,n){let s=1/0,a=-1/0,i=1/0,f=-1/0;for(const[c,u]of e[0])s=Math.min(s,c),a=Math.max(a,c),i=Math.min(i,u),f=Math.max(f,u);if(Math.max(-s,a,-i,f)>=Bn-n)return;const l={points:e[0],holes:e.slice(1)},o=(c,u)=>c>=s&&c<=a&&u>=i&&u<=f&&Jt(l,[c,u],!0)===0;for(let c=Math.ceil(s/n)*n;c<=a;c+=n)for(let u=Math.ceil(i/n)*n;u<=f;u+=n)if(t(c,u)>r-.1&&o(c,u)){(t.caps??=[]).push({h:r-.1,contains:o});return}}const Ke=256;let zs;function pf(){const t=new Uint8Array(Ke*Ke*4);let e=2917;const r=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<t.length;n+=4)t[n]=48+r()*19,t[n+1]=r()*255,t[n+2]=90+r()*90,t[n+3]=255;for(let n=0;n<540;n++){const s=r()*Ke,a=r()*Ke,i=4+r()*9,f=115+r()*112,l=40+155*r();for(let o=Math.floor(a-i);o<=a+i;o++)for(let c=Math.floor(s-i);c<=s+i;c++){const u=(c-s)/i,h=(o-a)/i,p=u*u+h*h;if(p>.9+r()*.19)continue;const m=4*((o+Ke)%Ke*Ke+(c+Ke)%Ke),x=f*(.54+.38*Math.sqrt(Math.max(0,1-p))-.24*u+.18*h)*(.82+r()*.25);t[m]=Math.min(255,x),t[m+2]=l}}return t}function _i(){zs??=pf();const t=new Dn(zs,Ke,Ke);return t.wrapS=t.wrapT=ho,t.generateMipmaps=!0,t.minFilter=En,t.magFilter=tn,t.needsUpdate=!0,t}const Ls={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function Ni(t,e){const r=new Ce(1,1,1);if(t.userData.leafSeason={value:1},t.userData.applySeason=({season:a,weather:i})=>{t.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,r.fromArray(Ls[a]||Ls.summer),i==="snow"?r.lerp(new Ce(1.16,1.18,1.22),.42):i==="rain"&&r.multiplyScalar(.83)},!e)return r;const n=_i(),s=e.material;return s.addEventListener("dispose",()=>n.dispose()),s.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:r},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},r}const Vi=1520,$e=1024,ao=$e/Vi,va=new WeakMap;function mf(t){const e=new Uint8Array($e*$e);let r=18e5;for(const{points:n,width:s}of t){const a=Math.min(18,Math.max(.65,s*ao*.5));for(let i=1;i<n.length;i++){let[f,l]=n[i-1],[o,c]=n[i];const u=Math.abs(o-f)<Math.abs(c-l);u&&([f,l]=[l,f],[o,c]=[c,o]),f>o&&([f,l,o,c]=[o,c,f,l]);const h=(o-f)*ao,p=(c-l)*ao;if(!(h>0))continue;const m=h*h+p*p;f=f*ao+($e-1)/2,l=l*ao+($e-1)/2;const x=Math.max(0,Math.ceil(f-a-1)),d=Math.min($e-1,f+h+a+1);for(let g=x;g<=d;g++){const b=l+p*Math.min(1,Math.max(0,(g-f)/h)),v=(a+1)*1.415,y=Math.max(0,Math.ceil(b-v)),w=Math.min($e-1,b+v);for(let A=y;A<=w;A++){if(--r<0)return null;const k=Math.max(0,Math.min(1,((g-f)*h+(A-l)*p)/m)),M=Math.sqrt((g-f-h*k)**2+(A-l-p*k)**2),S=u?g*$e+A:A*$e+g;e[S]=Math.max(e[S],Math.min(255,Math.round(255*(a+.5-M))))}}}}return e}function gf(t){if(!t?.length)return null;va.has(t)||va.set(t,mf(t));const e=va.get(t);if(!e)return null;const r=new Dn(e,$e,$e,ci);return r.generateMipmaps=!0,r.minFilter=En,r.magFilter=tn,r.needsUpdate=!0,r}function xf(t,{data:e,bearing:r=180,offset:n=[0,0]}){const s=t.attributes.position,a=new Uint8Array(s.count*3),i=r*Math.PI/180,f=Math.cos(i),l=Math.sin(i),o=e?.coverGrid;if(o)for(let c=0;c<s.count;c++){const u=s.getX(c),h=s.getY(c),p=n[0]+u*f+h*l,m=n[1]-u*l+h*f;a[3*c]=Math.round(rn(o,p,m)*255),a[3*c+1]=Math.round(rn(o,p,m,"field")*255),a[3*c+2]=Math.round(rn(o,p,m,"grass")*255)}t.setAttribute("siteCover",new $n(a,3,!0))}function vf(t){const e=t.attributes.position,r=new Uint8Array(e.count).fill(255),n=t.siteGridCount??e.count;let s=1;for(;s<n&&e.getX(s)===e.getX(0);)s++;if(s>2&&n%s===0){const a=n/s;for(let i=0;i<n;i++){const f=Math.floor(i/s),l=i%s,o=e.getZ(i),c=e.getX(i),u=e.getY(i);let h=0;for(let p=-1;p<=1;p+=2){let m=0,x=0;for(let d=0;d<3;d++){const b=p*(d===0?1:d===1?3:8),v=i+b*s,y=i+b;f+b>=0&&f+b<a&&(m=Math.max(m,(e.getZ(v)-o)/Math.abs(e.getX(v)-c))),l+b>=0&&l+b<s&&(x=Math.max(x,(e.getZ(y)-o)/Math.abs(e.getY(y)-u)))}h+=Math.min(1,m)+Math.min(1,x)}r[i]=Math.round(255*(1-.23*h))}}t.setAttribute("siteSky",new $n(r,1,!0))}const Ps={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},js={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},bf=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,yf=`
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
    float tail=smoothstep(${Je-12}.,${Je}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Br}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Dr).toFixed(3)};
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
`;function wf(t,{w:e,d:r,grain:n,data:s,geometry:a,shore:i,weather:f="clear",season:l="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:p=[0,0]}){const m=t.material,x=m.clone();vf(a);const d=gf(s?.distantRoads),g=_i(),b=h*Math.PI/180,v=new Float32Array([Math.cos(b),Math.sin(b),...p]),y=S=>{const C=new te(S);return f==="snow"&&C.lerp(new te(14937070),.81),f==="rain"&&C.multiplyScalar(.62),o&&C.multiply(new te(3687519)),{value:C}},[w,A,k,M]=(Ps[l]||Ps.summer).map(y);return x.customProgramCacheKey=()=>m.customProgramCacheKey()+"|site-plane-1",x.onBeforeCompile=function(S,C){m.onBeforeCompile.call(this,S,C),Object.assign(S.uniforms,{siteRoad:{value:d},sitePaving:y(7567226),siteShore:{value:i||null},siteSand:y(14929832),siteGrid:{value:v},siteFoliage:{value:g},siteNoise:{value:n},sitePad:{value:new cn(e/2,r/2)},siteSunDir:u||{value:new Ce(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:A,siteGrass:k,siteSoil:M,siteHaze:{value:new te(mi(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:js[f]??js.clear}}),S.vertexShader=bf+S.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),S.fragmentShader=yf+S.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},t.material=x,()=>{t.material===x&&(m.map=x.map,t.material=m),d?.dispose(),g.dispose(),x.dispose()}}function Mf(t,e,r){const n=t.indexOf(0),s=e.indexOf(0),a=e.length;let i,f;const l={minimum:-1/0,ground:0};return(o,c)=>{if(o===i&&c===f||(i=o,f=c,l.minimum=-1/0,l.ground=0,n<0||s<0||!Number.isFinite(o)||!Number.isFinite(c)))return l;const u=o<0?-1:1,h=c<0?-1:1;let p=n-(o<0?1:0),m=s-(c<0?1:0),x=0;function d(g,b){l.minimum=Math.max(l.minimum,(b-.2)/g+1.7),g===1&&(l.ground=b)}for(;p>=0&&p+1<t.length&&m>=0&&m+1<a;){const g=o===0?1/0:t[o>0?p+1:p]/o,b=c===0?1/0:e[c>0?m+1:m]/c,v=Math.min(g,b,1),y=t[p+1]-t[p],w=e[m+1]-e[m],A=p*a+m,k=r.getZ(A),M=r.getZ(A+a+1),S=o/y-c/w;if(S!==0){const L=(t[p]/y-e[m]/w)/S;L>x&&L<v&&d(L,k+(M-k)*(o*L-t[p])/y)}const C=(o*v-t[p])/y,z=(c*v-e[m])/w,j=r.getZ(A+(C>z?a:1));if(d(v,k*(1-Math.max(C,z))+j*Math.abs(C-z)+M*Math.min(C,z)),v===1)break;g<=b&&(p+=u),b<=g&&(m+=h),x=v}return l}}const pe=16,so=t=>t<=0?0:t>=1?1:t*t*(3-2*t);function Sf({terrain:t,bearing:e=180,offset:r=[0,0],w:n,d:s,data:a,connected:i=!1}){if(typeof t?.elevation!="function")return null;const f=t.elevation(...r);if(!Number.isFinite(f))return null;const l=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let A=1/0,k=1/0,M=-1/0,S=-1/0;for(const[C,z]of w.points)A=Math.min(A,C),M=Math.max(M,C),S=Math.max(S,z),k=Math.min(k,z);return{a:w,l:A-44,b:k-44,r:M+44,t:S+44}}),o=e*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=i?Bn/pe:16,p=2*h+1,m=new Float32Array(p*p),x=i?Cs(t.coast,r,e,pe):null,d=i&&t.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,g=Cs(d,r,e,pe);let b=0;function v(w,A){const k=Math.hypot(w,A);if(k>=2064||x?.(w,A))return 0;const M=r[0]-w*c-A*u,S=r[1]+w*u-A*c,C=Math.max(Math.abs(w)-n/2,Math.abs(A)-s/2);let z=so((C-pe)/32);if(i&&(z*=so((2064-k)/220)),g?.(w,A)&&(z*=.12),i||(z*=so((243-k)/55)*so((224-Math.max(Math.abs(M),Math.abs(S)))/45)),!z)return 0;for(const{a:H,l:T,b:E,r:K,t:_}of l){if(M<T||M>K||S<E||S>_)continue;const V=Math.sqrt(Jt(H,[M,S],!0));if(z=Math.min(z,so((V-23)/21)),z===0)break}if(!z)return 0;const j=k>2e3?2e3/k:1,L=r[0]+(M-r[0])*j,D=r[1]+(S-r[1])*j,F=t.edgeWeight?.(L,D)??1;return F?((t.surfaceElevation??t.elevation)(L,D)-f)*F*z:0}for(let w=-h;w<=h;w++)for(let A=-h;A<=h;A++){const k=v(w*pe,A*pe);if(!Number.isFinite(k))return null;m[(w+h)*p+A+h]=k,b=Math.max(b,Math.abs(k))}if(i&&b>=6&&af({grid:m,step:pe,extent:h,span:p,data:a,offset:r,bearing:e,w:n,d:s,protectedAt:(w,A)=>{if(x?.(w,A)||g?.(w,A))return!0;const k=[r[0]-w*c-A*u,r[1]+w*u-A*c];return l.some(({a:M})=>Jt(M,k,!0)<44**2)||a.land?.some(M=>["field","wood","beach","water"].includes(M.kind)&&M.points?.length&&Jt(M,k,!0)===0)}}),!i&&b<.25)return null;function y(w,A){if(i&&Math.max(Math.abs(w),Math.abs(A))>=Bn){const D=v(w,A);return Number.isFinite(D)?D:0}const k=w/pe+h,M=A/pe+h,S=Math.floor(k),C=Math.floor(M);if(S<0||S>=p-1||C<0||C>=p-1)return 0;const z=k-S,j=M-C,L=S*p+C;return(1-Math.max(z,j))*m[L]+Math.min(z,j)*m[L+p+1]+(z>j?(z-j)*m[L+p]:(j-z)*m[L+1])}return i&&(y.connected=!0,y.limitRoof=(w,A)=>df(y,w,A,pe)),y}function Ko(t,e,r,n,s){let a=Math.min(t(e,r),t(n,s));t.connected&&Math.max(Math.abs(e),Math.abs(r),Math.abs(n),Math.abs(s))>=Bn&&(a=Math.min(a,t((e+n)/2,(r+s)/2)));for(let i=0;i<3;i++){const f=i===0?e:i===1?r:e-r,l=i===0?n:i===1?s:n-s,o=Math.max(f,l);for(let c=(Math.floor(Math.min(f,l)/pe)+1)*pe;c<o;c+=pe){const u=(c-f)/(l-f);a=Math.min(a,t(e+(n-e)*u,r+(s-r)*u))}}return a}function $o(t,e){if(!e)return;const r=Object.entries(t.attributes).filter(([l])=>l!=="normal"),n=r.map(()=>[]),s=t.attributes.position,a=l=>r.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),i=l=>{let o=0;for(let c=0;c<r.length;c++){const u=r[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?l[o]+e(l[0],l[2]):l[o])}};function f(l,o){if(o===3){for(let b=2;b<l.length;b++)i(l[0]),i(l[b-1]),i(l[b]);return}const c=b=>o===0?b[0]:o===1?b[2]:b[0]-b[2];let u=1/0,h=-1/0;for(const b of l)u=Math.min(u,c(b)),h=Math.max(h,c(b));const p=Math.round((u+h)/(2*pe))*pe;if(p<=u+1e-5||p>=h-1e-5)return f(l,o+1);const m=[],x=[];let d=l.at(-1),g=c(d)-p;for(const b of l){const v=c(b)-p;if(g*v<0){const y=g/(g-v),w=d.map((A,k)=>A+(b[k]-A)*y);m.push(w),x.push(w)}v<=0&&m.push(b),v>=0&&x.push(b),d=b,g=v}m.length>=3&&f(m,o),x.length>=3&&f(x,o)}for(let l=0;l<s.count;l+=3)f([a(l),a(l+1),a(l+2)],0);r.forEach(([l,o],c)=>t.setAttribute(l,new $n(new o.array.constructor(n[c]),o.itemSize,o.normalized))),t.deleteAttribute("normal"),t.computeVertexNormals()}function kf(t){const e=t.attributes.position.array,r=t.index.array,n=new Float32Array(e.length);for(let a=0;a<r.length;a+=3){const i=3*r[a],f=3*r[a+1],l=3*r[a+2],o=e[l]-e[f],c=e[l+1]-e[f+1],u=e[l+2]-e[f+2],h=e[i]-e[f],p=e[i+1]-e[f+1],m=e[i+2]-e[f+2],x=c*m-u*p,d=u*h-o*m,g=o*p-c*h;for(let b=a;b<a+3;b++){const v=3*r[b];n[v]+=x,n[v+1]+=d,n[v+2]+=g}}for(let a=0;a<n.length;a+=3){const i=n[a],f=n[a+1],l=n[a+2],o=1/(Math.sqrt(i*i+f*f+l*l)||1);n[a]=i*o,n[a+1]=f*o,n[a+2]=l*o}const s=new $n(n,3);s.needsUpdate=!0,t.setAttribute("normal",s)}function ts(t,e,r=!1,n=!1){const{width:s,height:a}=t.parameters,i=e.connected?Bn/pe:16,f=v=>{if(e.connected)return Ei(n?Math.max(v/2,2112):v/2,pe);const y=[-v/2];for(let w=-i;w<=i;w++)Math.abs(w*pe)<v/2&&y.push(w*pe);return y.push(v/2),y},l=f(s),o=f(a),c=[],u=[],h=[],p=o.length;function m(v,y){const w=r?v:-v,A=-y,k=c.length/3;return c.push(w,A,e(v,y)),u.push(w/s+.5,A/a+.5),k}for(const v of l)for(const y of o)m(v,y);function x(v,y,w){r?h.push(v,w,y):h.push(v,y,w)}for(let v=0;v<l.length-1;v++)for(let y=0;y<p-1;y++){const w=v*p+y,A=w+p,k=w+p+1,M=w+1,S=l[v],C=o[y],z=l[v+1],j=o[y+1];if(z-S===pe&&j-C===pe||Math.max(Math.abs(S),Math.abs(C),Math.abs(z),Math.abs(j))>i*pe){x(w,A,k),x(w,k,M);continue}const L=pe*(Math.floor(S/pe)-Math.floor(C/pe));if(S-j>=L||z-C<=L){x(w,A,k),x(w,k,M);continue}const D=[[w,S,C],[A,z,C],[k,z,j],[M,S,j]],F=[],H=[];for(let T=0;T<4;T++){const[E,K,_]=D[T],[,V,q]=D[(T+1)%4],it=K-_-L,nt=V-q-L;if(it>=0&&F.push(E),it<=0&&H.push(E),it*nt<0){const ct=m(K+(V-K)*it/(it-nt),_+(q-_)*it/(it-nt));F.push(ct),H.push(ct)}}for(const T of[F,H])for(let E=2;E<T.length;E++)x(T[0],T[E-1],T[E])}const d=new _e,g=c.length/3,b=e.caps?hf(e.caps,c,u,h,r):h;return b!==h&&(d.siteGridCount=g),d.setAttribute("position",new ue(c,3)),d.setAttribute("uv",new ue(u,2)),d.setIndex(b),kf(d),d.parameters={...t.parameters},n&&!r&&(d.orbitSurface=Mf(l,o,d.attributes.position)),d}function Af(t,e,r){if(!e)return;const n=new Map;function s(i){if(!i?.isMesh||i.geometry.type!=="PlaneGeometry"||i.rotation.x!==-Math.PI/2||!i.userData.reviewGround&&!i.material.isShadowMaterial&&i.name!=="site-weather-ground"&&!(i.userData.siteBackdrop&&i.position.y===.025))return;const f=i.geometry,l=ts(f,e,!1,!!i.userData.reviewGround);let o;e.connected&&i.userData.reviewGround&&r?.grain&&i.material?.isMeshBasicMaterial&&(xf(l,r),o=wf(i,{...r,geometry:l})),n.set(i,{original:f,placed:l,reset:o}),i.geometry=l}const a=i=>s(i.child);return t.traverse(s),t.addEventListener("childadded",a),()=>{t.removeEventListener("childadded",a);for(const[i,{original:f,placed:l,reset:o}]of n)o?.(),i.geometry===l&&(i.geometry=f),l.dispose();n.clear()}}function Us(t){if(!t?.texture?.image||typeof document>"u")return null;const e=256,r=document.createElement("canvas");try{r.width=r.height=e;const n=r.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,e,e);const s=n.getImageData(0,0,e,e).data;return(a,i,f=!1)=>{const l=Math.floor(e*(a-t.west)/(t.east-t.west)),o=Math.floor(e*(t.north-i)/(t.north-t.south));if(!(l>=0&&o>=0&&l<e&&o<e))return null;const c=4*(l+o*e),u=s[c],h=s[c+1],p=s[c+2];return s[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>p*1.16&&h-p>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>p*1.05&&h-p>4}}catch{return null}finally{r.width=r.height=0}}const ro=t=>t?.points?.length&&t.points.every(e=>e?.length===2&&e.every(Number.isFinite)),ba=(t,e,r)=>[...new Set([...t||[],...e||[],...r||[]])].filter(ro),Mn=Oo;function Cf({data:t,terrain:e,level:r,bearing:n=180,offset:s=[0,0],w:a,d:i,atlas:f,renderer:l,season:o,layout:c,sun:u,weather:h,night:p}={}){if(!t||!(a>0&&i>0)||!s.every(Number.isFinite)||!Number.isFinite(n))return null;const m=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,x=$i(m),d=l?.capabilities?.maxTextureSize??4096;if(x<2||d<1024)return null;const g=x===2||d<2048,b=g?6:12,v=g?28:64,y=R=>bn(R,n,s),w=r||c?.level||(()=>0),A=t.full||t,k=(t.roads||[]).filter(ro),{visual:M}=_a({...t,roads:k,full:t.full&&{...A,roads:A.roads||k}}),S=Pi(M,y,a,i,s),C=ba(A.buildings,t.buildings,t.extra),z=ba(A.land,t.land,t.distantBeach),j=(t.forestLots||[]).filter(ro),L=[...z.filter(R=>R.kind==="wood"),...j],D=z.filter(R=>R.kind==="field"),F=(R,U)=>{if(!r&&!c?.level)return 0;const J=w(R+4,U),$=w(R-4,U),lt=w(R,U+4),rt=w(R,U-4);return[J,$,lt,rt].every(Number.isFinite)?Math.hypot(J-$,lt-rt)/8:0};let H=j.length>0;if(!H&&(r||c?.level))for(let R=0;R<16;R++){const U=R*Math.PI/8;if(F(85*Math.cos(U),85*Math.sin(U))>=.14){H=!0;break}}const T=g?H?108:38:H||L.length?320:180,E=[],K=[],_=[],V=[],q=[];function it(R,U=0,J=!0,$=!1){let lt=1/0,rt=-1/0,kt=1/0,wt=-1/0;for(const[It,Ot]of R.points)lt=Math.min(lt,It),rt=Math.max(rt,It),kt=Math.min(kt,Ot),wt=Math.max(wt,Ot);const[Pt,zt]=s;Pt<lt-Mn-U||Pt>rt+Mn+U||zt<kt-Mn-U||zt>wt+Mn+U||E.push({row:R,l:lt-U,r:rt+U,b:kt-U,t:wt+U,pad:U,closed:J,fence:$})}for(const R of[...C,...(t.distantBuildings||[]).filter(ro)])it(R,.45);for(const R of[...z,...(e?.coast||[]).filter(ro)])(!R.kind||R.ocean||["water","beach"].includes(R.kind))&&it(R,1);for(const R of ba(A.roads,M.roads,t.distantRoads))it(R,(R.width||5)/2+.45,!1);for(const R of S)it({points:[R.a,R.b]},R.width/2+.22,!1,R.kind==="fence");for(const R of t.gates||[])it({points:[R]},2.5,!1);for(const R of t.gaps||[])it({points:[[R.west,R.north],[R.east,R.north],[R.east,R.south],[R.west,R.south]]});c?.group?.traverse?.(R=>{for(const U of R.userData.treeShadows||[])K.push(U)});function nt(R,U,J=!1,$=!1,lt=null){const[rt,kt]=R,[wt,Pt]=y(R);if(Math.hypot(wt,Pt)+U>Mn||Math.max(Math.abs(rt),Math.abs(kt))+U>Je||Math.abs(wt)<a/2+15+U&&Math.abs(Pt)<i/2+15+U)return;for(const At of E){if(rt+U<At.l||rt-U>At.r||kt+U<At.b||kt-U>At.t||J&&At.fence)continue;if((At.row.points.length===1?(rt-At.row.points[0][0])**2+(kt-At.row.points[0][1])**2:Jt(At.row,R,At.closed))<=(At.pad+U)**2)return}const zt=$?.61:1;if(K.some(At=>At!==lt&&(At.x-wt)**2+(At.z-Pt)**2<((At.r+U)*zt+($?0:.28))**2))return;const It=w(wt,Pt);if(!Number.isFinite(It))return;const Ot=$?1.35:.65,mt=$?.35:.1;for(const[At,Xt]of[[U,0],[0,U],[-U,0],[0,-U]]){const Yt=w(wt+At,Pt+Xt);if(!Number.isFinite(Yt)||Math.abs(Yt-It)>U*Ot+mt)return}return{x:wt,y:It,z:Pt,r:U,phase:rt*2.137+kt*4.711}}let ct=0;const vt=S.filter(R=>R.kind==="fence").sort((R,U)=>{const J=((R.a[0]+R.b[0])*.5-s[0])**2+((R.a[1]+R.b[1])*.5-s[1])**2,$=((U.a[0]+U.b[0])*.5-s[0])**2+((U.a[1]+U.b[1])*.5-s[1])**2;return J-$}),bt=g?2.4:2;for(const R of vt){if(ct>=v)break;const[U,J]=R.a,$=R.b[0]-U,lt=R.b[1]-J,rt=Math.hypot($,lt),kt=Math.max(1,Math.ceil(rt/bt)),wt=R.height??1.4,Pt=R.agri?.075:.095,zt=R.agri?4020292:5988711,It=R.agri?6060131:9212568;for(let Ot=0;Ot<=kt&&ct<v;Ot++){const mt=nt([U+$*Ot/kt,J+lt*Ot/kt],.12,!0);if(!mt)continue;const{x:At,y:Xt,z:Yt}=mt;K.push(mt),ct++,V.push([At,Xt+wt*.5-.11,Yt,Pt,wt+.22,Pt,0,zt],[At,Xt+wt+.02,Yt,Pt*1.34,.06,Pt*1.34,0,It])}}const ft=(R,U)=>R[0]-U[0]||R[1]-U[1],Lt=Ia(k);let xt=Lt;Lt.length===k.length?M.roads!==k&&(xt=Ia(M.roads)):Lt.some(R=>R.points.length>2)&&(xt=_a({roads:Lt}).visual.roads);const et=[],yt=[];for(const R of xt){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!["minor","service","tertiary","secondary"].includes(R.roadClass)||!(R.width>=2&&R.width<=14)||_.length>=b)continue;let U=vi,J=0,$;const lt=R.points.reduce((rt,kt,wt,Pt)=>wt?rt+Math.hypot(kt[0]-Pt[wt-1][0],kt[1]-Pt[wt-1][1]):0,0);for(let rt=1;rt<R.points.length&&_.length<b;rt++){const[kt,wt]=R.points[rt-1],Pt=R.points[rt][0]-kt,zt=R.points[rt][1]-wt,It=Math.hypot(Pt,zt);if(It>0&&It<2e3){for(;U<It&&_.length<b;U+=ln){if(J+U<4||lt-J-U<4||U<4&&rt>1&&!Fa(R.points[rt-2],R.points[rt-1],R.points[rt])||It-U<4&&rt+1<R.points.length&&!Fa(R.points[rt-1],R.points[rt],R.points[rt+1]))continue;const Ot=J+U,mt=-Math.atan2(zt,Pt)-n*Math.PI/180+Math.PI/2,At=ee=>[kt+(U*Pt-ee*zt)/It,wt+(U*zt+ee*Pt)/It],Xt=bi(R.width),Yt=At(Xt);if(Math.hypot(Yt[0]-s[0],Yt[1]-s[1])+qn>Mn)continue;const ce=$?.sign===-1&&Math.abs(Ot-$.station-ln)<.01;for(let ee=ce?-1:0;ee<=1;ee++){const oe=ee===0?1:-1,P=oe===1?Yt:At(-Xt),B=nt(P,qn);if(!B||_.some(ot=>Math.hypot(ot.x-B.x,ot.z-B.z)<23))continue;const{x:Q,y:I,z:N}=B,W=8.65+.36*Math.sin(Q+N);if(ee<0&&!qo($,{sign:oe,station:Ot,angle:mt,en:P,top:I+W-.13},(ot,dt)=>nt(ot,dt,!1,!1,$.pos),null))continue;_.push(B),V.push([Q,I+W/2-.3,N,.21,W+.6,.21,0,10328462,!0],[Q,I+W-.43,N,2.15,.13,.13,mt,7169886]);for(const ot of[-.91,-.49,.49,.91])V.push([Q+Math.cos(mt)*ot,I+W-.25,N-Math.sin(mt)*ot,.11,.24,.11,0,7831413]);const G={pos:B,en:P,sign:oe,angle:mt,width:R.width,roadClass:R.roadClass,station:Ot,top:I+W-.13,studs:V.slice(-4)};if(qo($,G,(ot,dt)=>nt(ot,dt,!1,!1,$.pos),V)&&et.push({points:[$.en,P],bottom:Math.min($.top,G.top)-.62}),$=G,yt.push(G),oe===1&&Math.hypot(Q,N)>Oo-ln-qn)for(const ot of[-ln,ln]){if(G.station+ot<0||G.station+ot>lt)continue;const dt=[P[0]+ot*Pt/It,P[1]+ot*zt/It],[St,Ut]=y(dt);if(Math.hypot(St,Ut)+qn<=Oo)continue;const Vt=w(St,Ut);Number.isFinite(Vt)&&et.push({points:[P,dt],bottom:Math.min(G.top,Vt+9.75)-.62})}K.push(B);break}}J+=It,U-=It}}}const Z=Us(f?.near),gt=Us(f?.far),tt=(R,U,J=!1)=>Z?.(R,U,J)??gt?.(R,U,J),_t=(R,U)=>R.some(J=>Jt(J,U,!0)===0),Mt=z.filter(R=>R.kind==="grass").concat(L.flatMap(R=>(R.holes||[]).map(U=>({points:U}))));let Ft=13791;const Dt=()=>(Ft=Ft*16807%2147483647)/2147483647;function Tt(R,U,J=!1,$=!1){if(!$&&(pi(t.coverGrid,R,U)||D.some(rt=>Jt(rt,R,!0)<=U*U)))return;const lt=nt(R,U,!1,J);if(lt){for(const rt of et)if(Jt(rt,R,!1)<(U+1.1)**2&&(lt.cap=Math.min(lt.cap??1/0,rt.bottom-lt.y-1.85),lt.cap<2))return;return lt}}function Qt(R,U=!1){K.push(R);const{x:J,y:$,z:lt,r:rt}=R,kt=U?.58+rt*(.64+.46*Dt()):.48+rt*(.55+.5*Dt()),wt=U?rt*(.76+.22*Dt()):rt*(.72+.28*Dt());q.push([J,$-.15,lt,rt,kt,wt,Dt()*6.283,new te(.72+.24*Dt(),.75+.22*Dt(),.7+.22*Dt()),U?1:0,null,R.cap,R.phase])}const Zt=oa(t),jt=Zt!=="rural"||!!Z,Wt=[],Kt=[[2,0],[-2,0],[0,2],[0,-2]];for(const R of jt?xt:[]){if(R.bridge||R.tunnel||R.ramp||R.motorroad||!(R.width>=2&&R.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(R.roadClass))continue;const U=[];let J=6;for(let $=1;$<R.points.length;$++){const[lt,rt]=R.points[$-1],kt=R.points[$][0]-lt,wt=R.points[$][1]-rt,Pt=Math.hypot(kt,wt);if(Pt>0&&Pt<2e3){for(;J<Pt;J+=11){const zt=J;for(const It of[-1,1]){const Ot=It*(R.width/2+3.1),mt=[lt+(zt*kt-Ot*wt)/Pt,rt+(zt*wt+Ot*kt)/Pt],At=Math.hypot(mt[0]-s[0],mt[1]-s[1]);At<Mn&&U.push({p:mt,dist:At,tangent:[kt/Pt,wt/Pt]})}}J-=Pt}}U.sort(($,lt)=>$.dist-lt.dist||ft($.p,lt.p)),U.forEach(($,lt)=>Wt.push({...$,rank:lt}))}for(const{p:R,tangent:U}of Wt.sort((J,$)=>J.rank-$.rank||J.dist-$.dist||ft(J.p,$.p))){if(q.length>=(g?16:32))break;let J=R;if(Zt!=="industrial"&&Z&&Z(...R)!==null){let rt=-1;for(const kt of[0,-2,2,-4,4]){const wt=[R[0]+kt*U[0],R[1]+kt*U[1]];if(!Z(...wt)||_t(D,wt))continue;let Pt=0,zt=0;for(const[Ot,mt]of Kt)Z(wt[0]+Ot,wt[1]+mt)&&Pt++,Z(wt[0]+Ot*2.6,wt[1]+mt*2.6)&&zt++;if(Pt<3||zt===4||Zt==="rural"&&zt>=3||[-5,-3,3,5].every(Ot=>Z(wt[0]+Ot*U[0],wt[1]+Ot*U[1])))continue;const It=Pt-zt*.45-Math.abs(kt)*.09;It>rt&&(J=wt,rt=It)}if(rt<0)continue}else if(Zt==="rural")continue;if(_t(D,J))continue;const $=1.32+Dt()*1.15;if(Zt==="industrial"&&!(tt(...J)&&Kt.filter(([rt,kt])=>tt(J[0]+rt,J[1]+kt)).length>=3))continue;const lt=Tt(J,$);!lt||q.some(([rt,,kt])=>Math.hypot(lt.x-rt,lt.z-kt)<8)||Qt(lt,!1)}const Nt=q.length;let Y=0;const ht=Math.min(T-q.length,g?24:84);for(const R of Ul(D,s,Mn,ht,U=>Tt(U,1.18,!1,!0))){const U=Tt(R,1.18,!1,!0);if(U&&(U.cap=Math.min(U.cap??1/0,3.1+.42*Math.sin(U.phase)),Qt(U),++Y>=ht))break}const Ct=g?H?920:380:H||L.length?2600:1100;if(Z||gt||L.length||t.coverGrid?.length||H)for(let R=0;R<Ct&&q.length<T;R++){const U=R*2.399963,J=16+116*Math.sqrt(Dt()),$=s[0]+J*Math.cos(U),lt=s[1]+J*Math.sin(U),rt=[$,lt],[kt,wt]=y(rt),Pt=F(kt,wt)>=.15,zt=_t(L,rt);if(!zt&&_t(Mt,rt))continue;const It=zt||rn(t.coverGrid,$,lt)>=.52;if(!It&&rn(t.coverGrid,$,lt,"grass")>.5)continue;if(!It){if(Pt&&!Z&&!gt){if(C.some(mt=>Jt(mt,rt,!0)<225))continue}else if(!tt($,lt,Pt)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([mt,At])=>tt($+mt,lt+At,Pt)).length<(Pt?2:3))continue}const Ot=Tt(rt,1.25+(It?2.85:2.35)*Dt(),It||Pt);Ot&&Qt(Ot,Dt()<(Pt||_t(j,rt)?.54:.44))}if(!q.length&&!V.length)return null;const ut=new Kn,at=new Xa,O=new te;ut.name="근경 식생·도로변 시설",ut.userData.siteBackdrop=!0,ut.userData.counts={trees:q.length,roadside:Nt,poles:_.length,posts:ct},Y&&(ut.userData.counts.orchardTrees=Y),ut.position.set(a/2,0,i/2),ut.scale.x=-1;function st(R,U,J,$){const lt=new Gn(U,J,$.length);lt.name=R,lt.receiveShadow=!0,lt.userData.siteBackdrop=lt.userData.__noGtao=!0,$.forEach(([rt,kt,wt,Pt,zt,It,Ot,mt],At)=>{at.position.set(rt,kt,wt),at.scale.set(Pt,zt,It),$[At][9]?at.quaternion.copy($[At][9]):at.rotation.set(0,Ot,0),at.updateMatrix(),lt.setMatrixAt(At,at.matrix),lt.setColorAt(At,O.set(mt))}),U.morphAttributes.position&&($.forEach((rt,kt)=>lt.setMorphAt(kt,{morphTargetInfluences:[rt[8]?1:0]})),lt.morphTexture.needsUpdate=!0),ut.add(lt)}V.length&&st("도로변 전주·울타리 기둥",_l(V),new Rn,V);let pt;if(q.length){const R=Ni(ut,null);ut.userData.applySeason({season:o});const U=[],J=[q.filter($=>!$[8]),q.filter($=>$[8]===1)];for(let $=0;$<2&&$<q.length;$++){const lt=J[$];if(!lt.length)continue;const rt=$===1,kt=kc(rt,g);let wt=0;for(let zt=1;zt<kt.pos.length;zt+=3)wt=Math.max(wt,kt.pos[zt]);for(const zt of lt)zt[10]&&(zt[4]=Math.min(zt[4],zt[10]/wt)),U.push({x:zt[0],z:zt[2],r:zt[3],h:wt*zt[4],evergreen:rt,phase:zt[11]});Va(ut,"근경 수목",kt,R,rt?"pine":"broad");const Pt=ut.children.at(-1);ut.remove(Pt),Pt.geometry.setAttribute("treePhase",new li(Float32Array.from(lt,zt=>zt[11]),1)),st(Pt.name,Pt.geometry,Pt.material,lt)}if(delete ut.userData.treeShadows,l?.domElement&&(pt=Di([],U,w)),pt){if(r||c?.level){const $=pt.mesh.geometry;pt.mesh.geometry=ts($,w,!0),$.dispose()}pt.mesh.name="근경 수목 그림자",pt.paint(h,p,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),ut.add(pt.mesh)}}return{group:ut,poleEnds:yt,dispose(){ut.removeFromParent(),pt&&(ut.remove(pt.mesh),pt.dispose(),pt=null);for(const R of ut.children)R.dispose(),R.geometry.dispose(),R.material.dispose();ut.clear()}}}const Ta=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],lo=512,ya=`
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
}`,Lf=`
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
}`,Pf=`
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
}`;function Fs(t,e){const r=new fi(t,e,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of r.textures)n.minFilter=tn,n.magFilter=tn,n.wrapS=Ho,n.wrapT=Ho,n.generateMipmaps=!1;return r}function jf(t,e,r=[0,0]){const n=e?.image;if(!t?.render||!n?.width||!n?.height)return null;const s=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),i=Fs(s,a),f=Fs(s,a),l=new _e;l.setAttribute("position",new ue([-1,-1,0,3,-1,0,-1,3,0],3));const o=new yr(-1,1,1,-1,0,1),c=new wr,u=new Be(l,null);u.frustumCulled=!1,c.add(u);const h=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:zf,uniforms:{nearMap:{value:e},texel:{value:new cn(1/n.width,1/n.height)},castNeutral:{value:new cn(r[0]||0,r[1]||0)}},depthTest:!1,depthWrite:!1}),p=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:Lf,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new cn(1/s,1/a)}},depthTest:!1,depthWrite:!1}),m=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:Pf,uniforms:{srcA:{value:i.textures[0]},srcB:{value:i.textures[1]},axisStep:{value:new cn(1/s,0)}},depthTest:!1,depthWrite:!1}),x=t.getRenderTarget(),d=t.autoClear;try{t.autoClear=!1,u.material=h,t.setRenderTarget(f),t.render(c,o),u.material=p,t.setRenderTarget(i),t.render(c,o),u.material=m,t.setRenderTarget(f),t.render(c,o),m.uniforms.srcA.value=f.textures[0],m.uniforms.srcB.value=f.textures[1],m.uniforms.axisStep.value.set(0,1/a),t.setRenderTarget(i),t.render(c,o)}catch{return i.dispose(),null}finally{t.setRenderTarget(x),t.autoClear=d,f.dispose(),h.dispose(),p.dispose(),m.dispose(),l.dispose()}return{weightA:i.textures[0],weightB:i.textures[1],width:s,height:a,bytes:s*a*4*2,dispose(){i.dispose()}}}const Uf=`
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
};`;async function Ff(t,e,r){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Uf],{type:"text/javascript"})),s=new Worker(n);return new Promise((a,i)=>{const f=()=>{r?.removeEventListener("abort",l),s.terminate(),URL.revokeObjectURL(n)},l=()=>{f(),i(new DOMException("Aborted","AbortError"))};if(r?.aborted){l();return}r?.addEventListener("abort",l,{once:!0}),s.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},s.onerror=()=>{f(),a(null)},s.postMessage({urls:t,size:e})})}async function If(t,e,r){const n=e*e*4,s=new Uint8Array(n*t.length),a=document.createElement("canvas");a.width=a.height=e;try{const i=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<t.length;f++){const l=await fetch(t[f],{mode:"same-origin",credentials:"omit",signal:r});if(!l.ok)throw new Error("material");const o=await createImageBitmap(await l.blob(),{colorSpaceConversion:"none"});try{if(r.aborted||o.width!==e||o.height!==e)throw new Error("material size");i.drawImage(o,0,0),s.set(i.getImageData(0,0,e,e).data,f*n)}finally{o.close()}}return s}finally{a.width=a.height=0}}async function Rf(t,e){const n=globalThis.location?.href??"http://127.0.0.1/",s=Ta.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await Ff(s,lo,t)??await If(s,lo,t),i=new Mr(a,lo,lo,Ta.length);return i.wrapS=i.wrapT=ho,i.generateMipmaps=!0,i.minFilter=En,i.magFilter=tn,i.anisotropy=e,i.needsUpdate=!0,i}function Bf(t,e,r,n,s=[0,0]){const a=t.domElement;let i,f=!1,l=e;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ce(...n.dir).normalize()}};let c=!1,u=!1,h=null,p=Array.isArray(s)?s:[0,0];function m(v){u||(l=v,!(f||!v?.near?.texture)&&(h?.dispose(),h=jf(t,v.near.texture,p),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}m(e);async function x(){const v=i=new AbortController,{signal:y}=v,w=setTimeout(()=>v.abort(),14e3);try{const A=t.capabilities.getMaxAnisotropy?.()||1,k=await Rf(y,A);if(u||y.aborted)throw k.dispose(),new Error("aborted");o.scanDetail.value=k,o.scanReady.value=1,a.dataset.groundDetail=`${lo}x${Ta.length}`,r()}catch{!u&&!f&&i===v&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(w)}}function d(){i?.abort(),i=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,c&&delete a.dataset.groundDetail,c=!1}function g(){f=!0,d()}function b(){if(!(!f||u)){f=!1;try{m(l)}catch{h=null}r()}}return a.addEventListener?.("webglcontextlost",g),a.addEventListener?.("webglcontextrestored",b),{uniforms:o,setCast(v){p=Array.isArray(v)?v:[0,0]},updateAtlas(v){m(v)},consider(v){c||u||f||Math.abs(v.position.y)>260&&v.matrixWorld.elements[9]>.7||(c=!0,a.dataset.groundDetail="loading",x())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",g),a.removeEventListener?.("webglcontextrestored",b),l=null,d()}}}const Is=`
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
`;async function Df(t){const e="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:r},n]=await Promise.all([Ji(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(e,{signal:t,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||t.aborted)return null;const s=await n.arrayBuffer();if(t.aborted||s.byteLength!==1435119)return null;const{data:a,width:i,height:f,type:l}=new r().parse(s);if(i!==1024||f!==512||a.length!==4*i*f)return null;const o=new Dn(a,i,f,si,l);return o.colorSpace=Sr,o.wrapS=ho,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=En,o.magFilter=tn,o.needsUpdate=!0,new po({side:ui,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new te},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Rs(t,e){return!!t&&!!e&&(!e.day||e.day==="now")&&!e.night&&(e.weather??"clear")==="clear"&&Number.isFinite(t.alt)&&t.alt>0&&t.alt<90&&t.dir?.length===3&&[t.dir[0],t.dir[1],t.dir[2]].every(Number.isFinite)&&t.dir[1]>0&&Math.hypot(t.dir[0],t.dir[2])>0}function Ef({skyScene:t,renderer:e,wake:r}){const n=t?.children.find(g=>g.isMesh&&g.geometry?.type==="SphereGeometry"),s=e?.domElement;let a=0,i=null,f=null,l=null,o=null,c,u=!1;function h(){a++,i&&n.material===f&&(n.material=i),i=null}function p(){s?.dataset?.aerial!=="active"&&h()}s?.addEventListener?.("neo-aerial",p);function m(){if(!l){const g=o=new AbortController;c=setTimeout(()=>g.abort(),12e3),l=Df(g.signal).then(b=>b&&(u||g.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):f=b).catch(()=>null).finally(()=>clearTimeout(c))}return l}async function x(g,b=g){const v=i?.uniforms??n?.material?.uniforms,y=v?.night?.value||(v?.cover?.value??0)>.5;if(u||y||!n||s?.dataset?.aerial!=="active"||!Rs(g,b))return h(),!1;const w=++a,A=n.material,k=f||await m();if(!k||u||w!==a||s.dataset.aerial!=="active"||n.material!==A||!Rs(g,b))return!1;A!==k&&(i=A);const M=k.uniforms;return M.horizon.value.copy(i.uniforms?.horizon?.value??new te(12374749)),M.yaw.value=609.5/1024-Math.atan2(g.dir[2],g.dir[0])/(2*Math.PI),M.targetAlt.value=g.alt*Math.PI/180,n.material=k,r?.(),!0}function d(){u||(u=!0,h(),s?.removeEventListener?.("neo-aerial",p),clearTimeout(c),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=l=o=null)}return{show:x,pause:h,dispose:d}}const Bs=[60,80],No=`smoothstep(${Bs[0]}.,${Bs[1]}.,length(blendView))`,wa=new WeakMap;function Hi(t){return wa.has(t)||wa.set(t,{value:0}),wa.get(t)}function Ds(t,e=0){Hi(t).value=Number.isFinite(e)&&e>=40&&e<=70?e:0}function _f(t,e,r,n,s){const a=new Map;function i(l){const o=e?.__neoTexCache?.near,c=l?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!l.userData.siteBackdrop||a.has(l))return;const u=c.clone(),h=l.geometry.parameters,p=l.position,m=({position:x})=>new Ce((x.x-p.x)/h.width,(x.z-p.z)/h.height,Math.max(x.y,2)/h.width);u.color.setHex(n?11780828:r==="rain"?7702166:r==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(x,d){c.onBeforeCompile.call(this,x,d),x.uniforms.yardAerialRadius=Hi(t),x.vertexShader=`varying vec3 blendView;
`+x.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(x.uniforms.yardKey={value:m(s[0])},x.uniforms.yardFill={value:m(s[1])},x.uniforms.yardRatio={value:new cn(1,h.height/h.width)}),x.fragmentShader=x.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${No};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=u,a.set(l,()=>{l.material===u&&(l.material=c),u.dispose()})}for(const l of t.children)i(l);const f=l=>i(l.child);return t.addEventListener("childadded",f),()=>{t.removeEventListener("childadded",f);for(const l of a.values())l();a.clear()}}const Wa=Math.PI/180,Nf=2*Math.PI*6378137,Vf=Math.atan(Math.sinh(Math.PI))/Wa,Hf=19,Tf=(t,e)=>(t%e+e)%e,xn=t=>({mode:"base",reason:t,near:[],far:[],tiles:[]});function Wf(t,e){const r=2**e;return{n:r,step:t.metres/r,x:t.x*r,y:t.y*r}}function Gf(t,e,r){const{c:n,s}=t;return[-e*n+r*s,-e*s-r*n]}function Ti(t,e){return!!t&&!!e&&t.z===e.z&&t.x===e.x&&t.y===e.y}function Of(t,e){return Ti(t,e)?[0,0,1]:!e||e.z!==t.z-1||e.x!==Math.floor(t.x/2)||e.y!==Math.floor(t.y/2)?null:[t.x%2/2,t.y%2/2,.5]}function Wi(t,e,[r,n,s]){return{...t,source:{z:e.z,x:e.x,y:e.y},uv:[[r,n],[r+s,n],[r+s,n+s],[r,n+s]]}}function Es(t,e,r,n,s){const{x:a,y:i,n:f,step:l}=Wf(t,e),o=n/l,c=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(i-o)),p=Math.min(f,Math.ceil(i+o)),m=u-c,x=p-h;if(m<1||x<1||m>f||m*x>s)return null;const d=(v,y)=>Gf(t,(v-a)*l,(i-y)*l),g=[];for(let v=h;v<p;v++)for(let y=c;y<u;y++){const w={z:e,x:Tf(y,f),y:v},A=[d(y,v),d(y+1,v),d(y+1,v+1),d(y,v+1)];g.push(Wi({tile:w,col:y-c,row:v-h,inner:r,outer:n,corners:A},w,[0,0,1]))}const b={z:e,columns:m,rows:x,metresPerTile:l,west:(c-a)*l,north:(i-h)*l,corners:[d(c,h),d(u,h),d(u,p),d(c,p)]};return{cells:g,bounds:b}}function qf(t={}){const{origin:e,offset:r=[0,0],bearing:n=180,nearRadius:s=170,farRadius:a=920,farZoom:i=16,maxTiles:f=74}=t||{},{longitude:l,latitude:o}=e||{};if(!Array.isArray(r)||r.length!==2||![l,o,n,s,a,...r].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Vf||!(s>0&&a>s)||![16,17].includes(i)||!Number.isSafeInteger(f)||f<0)return xn("invalid");const c=o*Wa,u=n%360*Wa,h=Nf*Math.cos(c),p={metres:h,c:Math.cos(u),s:Math.sin(u),x:(l+180)/360+r[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-r[1]/h};if(Math.abs(r[0])>h/2||a>=h/2||p.y-a/h<0||p.y+a/h>1)return xn("extent");const m=Es(p,Hf,0,s,f);if(!m)return xn("budget");const x=m.cells;for(let d=i;d>=16;d--){const g=Es(p,d,s,a,f-x.length);if(!g)continue;const b=g.cells;return{mode:"aerial",reason:null,frame:p,nearRadius:s,farRadius:a,farZoom:d,near:x,far:b,nearGrid:m.bounds,farGrid:g.bounds,tiles:[...x,...b].map(v=>v.tile)}}return xn("budget")}function Qf(t,e){if(t?.mode!=="aerial")return xn(t?.reason||"invalid");const r=e?.tiles;if(!Array.isArray(r)||r.length!==t.tiles.length)return xn("incomplete");const n=[...t.near,...t.far],s=[];for(let a=0;a<n.length;a++){const i=n[a],f=r[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return xn("missing");if(!Ti(i.tile,f.tile))return xn("mismatch");const l=Of(i.tile,f.source);if(!l)return xn("mismatch");s.push(Wi(i,f.source,l))}return{...t,near:s.slice(0,t.near.length),far:s.slice(t.near.length)}}function Zf(t){if(!Number.isInteger(t)||t<0||!Number.isSafeInteger(2**t))throw new RangeError("Invalid zoom");return 2**t}function Xf({z:t,x:e,y:r}){const n=Zf(t);if(![e,r].every(s=>Number.isInteger(s)&&s>=0&&s<n))throw new RangeError("Invalid tile");return{z:t,x:e,y:r}}const mn=({z:t,x:e,y:r})=>[t,r,e].join("/"),Mo=({z:t,x:e,y:r})=>({z:t-1,x:Math.floor(e/2),y:Math.floor(r/2)});function aa(t){try{t?.close()}catch{return!1}}async function Yf(t,e,r,n){const s=await e(t,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=s?.headers?.get("Content-Type")||"";if(n.aborted||!s?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return s?.body?.cancel?.()?.catch?.(()=>!1),null;const i=await s.blob();if(n.aborted||!(i?.size>=1024))return null;const f=await r(i,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(aa(f),null):f}function Kf(t,e,r){return new Promise(n=>{const s=new AbortController;let a=!1;function i(o){if(a){aa(o);return}a=!0,clearTimeout(l),r.delete(f),n(o)}function f(){i(null),s.abort()}const l=setTimeout(f,e.timeoutMs);r.add(f),Yf(t,e.fetchImpl,e.decode,s.signal).then(i,()=>i(null))})}function $f(t,e,r){r.users++;const n=t.z!==e.z,s=r.image.width/(n?2:1),a=r.image.height/(n?2:1);let i=!1;return{tile:t,source:e,sw:s,sh:a,sx:n?t.x%2*s:0,sy:n?t.y%2*a:0,get bitmap(){return i?null:r.image},release(){i||(i=!0,--r.users===0&&(aa(r.image),r.image=null))}}}function Jf({urlFor:t,fetchImpl:e,decode:r=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:s=4}={}){if(!Number.isInteger(s)||s<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:e,decode:r,timeoutMs:n},i=new Set;let f=0;function l(){for(;f<s&&i.size;){const h=i.values().next().value;i.delete(h),h()}}function o(h,p){return new Promise((m,x)=>{function d(){i.delete(g),m(null)}function g(){p.delete(d),f++,h().then(m,x).finally(()=>{f--,l()})}i.add(g),p.add(d),l()})}async function c(h,{signal:p,requireComplete:m=!1}={}){const x=Array.from(h,Xf),d=new Set;let g=!1;const b=new Map,v=new Map,y=()=>{for(const S of d)S();d.clear()};function w(){if(p?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function A(S,C){if(!t||!e||p?.aborted)return null;let z;try{z=t({...S,path:mn(S)})}catch{return null}if(!z)return null;for(let j=0;j<C&&!g&&!p?.aborted;j++){const L=await Kf(z,a,d);if(L)return{image:L,users:0}}return null}async function k(S){const C=Mo(S),z=mn(C);return b.has(z)||b.set(z,o(()=>A(C,1),d).then(j=>(v.set(z,j),j))),b.get(z)}async function M(S,C,z=!1){const j=[];for(const F of S){const H=mn(F);v.has(H)||(v.set(H,null),j.push(F))}let L=0;async function D(){for(;L<j.length&&!g&&!p?.aborted;){const F=j[L++],H=await o(()=>A(F,C),d);v.set(mn(F),H),z&&!H&&!g&&!p?.aborted&&(!F.z||!await k(F))&&(g=!0,y())}}await Promise.all(Array.from({length:Math.min(s,j.length)},D)),w()}w(),p?.addEventListener("abort",y,{once:!0});try{const S=new Set(x.map(mn)),C=m&&!x.some(L=>L.z>0&&S.has(mn(Mo(L))));if(await M(x,3,C),g)return{tiles:x.map(()=>null),release(){}};const z=x.filter(L=>L.z>0&&!v.get(mn(L)));z.length&&await M(z.map(Mo),1),w();const j=x.map(L=>{const D=v.get(mn(L))||!L.z?L:Mo(L),F=v.get(mn(D));return F?$f(L,D,F):null});return{tiles:j,release(){for(const L of j)L?.release()}}}finally{p?.removeEventListener("abort",y);for(const S of v.values())S&&!S.users&&aa(S.image);v.clear()}}async function u(h,p){return(await c([h],p)).tiles[0]}return{loadTile:u,loadTiles:c}}const tu=Jf({urlFor:({path:t})=>mr({path:t}),fetchImpl:(...t)=>globalThis.fetch(...t)}),Tn=256;function So(t){if(t?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function eu(t){const e=[];function r(){t?.removeEventListener("abort",r);for(const n of e.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:e,dispose:r}}function nu(t,e,r,n=.35){const s=new Uint8ClampedArray(t),a=e*4,i=1+4*n;for(let f=1;f<r-1;f++)for(let l=1;l<e-1;l++){const o=f*a+l*4;for(let c=0;c<3;c++){const u=o+c;t[u]=i*s[u]-n*(s[u-4]+s[u+4]+s[u-a]+s[u+a])}}return t}function _s(t,e,r,n,[s,a],i,f=!1){const l=document.createElement("canvas");l.width=t.columns*Tn,l.height=t.rows*Tn;try{const o=l.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let p=0;p<e.length;p++){const{col:m,row:x}=e[p],{bitmap:d,sx:g,sy:b,sw:v,sh:y}=r[n+p];o.drawImage(d,g,b,v,y,m*Tn,x*Tn,Tn,Tn)}if(f){const p=o.getImageData(0,0,l.width,l.height);nu(p.data,l.width,l.height),o.putImageData(p,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new uo(l);i.push(c),c.colorSpace=mo,c.flipY=!1;const u=t.west+s,h=t.north+a;return{texture:c,west:u,north:h,east:u+t.columns*t.metresPerTile,south:h-t.rows*t.metresPerTile}}catch(o){throw l.width=l.height=0,o}}async function ou({pin:t,offset:e=[0,0],bearing:r=180,signal:n}={}){if(So(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const s=qf({origin:t,offset:e,bearing:r,nearRadius:150,farRadius:850,farZoom:16});if(s.mode!=="aerial")return null;const a=[...e],{textures:i,dispose:f}=eu(n);let l,o=!1;try{l=await tu.loadTiles(s.tiles,{signal:n,requireComplete:!0}),So(n);const c=Qf(s,l);if(c.mode!=="aerial")return null;const u=_s(c.nearGrid,c.near,l.tiles,0,a,i,!0),h=_s(c.farGrid,c.far,l.tiles,c.near.length,a,i);return So(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(So(n),c?.name==="AbortError")throw c;return null}finally{l?.release(),o||f()}}const Ns=3;function au({radius:t=50,w:e,d:r,offset:n=[0,0],bearing:s=180}){if(![t,e,r,s,...n].every(Number.isFinite)||n.length!==2||e<=0||r<=0||t<40||t>70)throw Error("invalid geometry");const a=s*Math.PI/180;return{radius:t,inner:t-Ns,outer:t+Ns,x:e/2,z:r/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function su(t,e){if(t?.complete!==!0)throw Error("incomplete atlas");const r=!!(t.near||t.far),n=r?t.near:t,s=r?t.far:t;for(const a of[n,s]){const i=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(i?.width)||!Number.isInteger(i?.height)||i.width<1||i.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<s.west||n.east>s.east||n.north>s.north||n.south<s.south)throw Error("misaligned bounds");if(Math.min(e.east-s.west,s.east-e.east,e.north-s.south,s.north-e.north)<e.outer+12)throw Error("incomplete footprint");return{near:n,far:s}}function iu(t,{near:e,far:r}){const n=s=>new Cn(s.west,s.north,1/(s.east-s.west),1/(s.south-s.north));return{blendCentre:{value:new cn(t.x,t.z)},blendGrid:{value:new Cn(t.c,t.s,t.east,t.north)},blendNearBounds:{value:n(e)},blendFarBounds:{value:n(r)},blendRange:{value:new cn(t.inner,t.outer)},blendNear:{value:e.texture},blendFar:{value:r.texture}}}function ko(t,e,r){const n=t.indexOf(e);if(n<0||t.indexOf(e,n+1)>=0)throw Error("unsupported shader");return t.replace(e,e+`
`+r)}function ru(t,e,r){const n=t.clone(),s=e==="ground"&&!!r.hallBoxes,a=!!r.scanReady&&["road","parking","ground","cover"].includes(e);return n.userData={...t.userData},n.customProgramCacheKey=()=>t.customProgramCacheKey()+"|grid-blend-v18:"+e+a+s,n.onBeforeCompile=function(i,f){if(t.onBeforeCompile.call(this,i,f),(e==="cover"||e==="parking")&&!i.fragmentShader.includes("주변환경 1차")&&i.fragmentShader.includes("#include <color_fragment>")&&(i.fragmentShader=i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${Ri};`)),s&&Object.assign(i.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new Cn(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(i.uniforms,r),i.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+ko(i.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),e==="road"||e==="parking"){i.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Is:""}
   `+ko(i.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${No};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${e==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(e==="shadow"){i.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+ko(i.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${No});`);return}i.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Is:""}
   ${s?Ll:`uniform vec2 roadCast;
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
  `+ko(i.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${No};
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
     ${e==="ground"&&i.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${e==="ground"&&i.fragmentShader.includes("float mappedSand=0.;")?`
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
     ${s?`
     float paintHint;
     float yardGround=detailBlend;
     ${i.fragmentShader.includes("vCover,vSlope")?"yardGround*=1.-smoothstep(.08,.42,max(vCover.r,max(vCover.g,vCover.b)));":""}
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
     ${e==="cover"&&i.fragmentShader.includes("varying float cropPhase;")?`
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

      vec2 landHint=${e==="ground"&&i.fragmentShader.includes("vCover,vSlope")?"vec2(smoothstep(.28,.78,max(vCover.r,vCover.b)),smoothstep(.28,.78,vCover.g))":e==="cover"&&i.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>-.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      vec3 tint;
      float grain=groundFinish(enBlend,uvN,photoSrgb,landHint,tint,
        ${e==="cover"&&i.fragmentShader.includes("varying float cropPhase;")?"enKind.z>1.5":"false"});
      // [2026-12-21 주변환경 1차] B1-② 재질 당김도 40~65m에서 끊지 않는다. 청록 빼기는 위의 farKeep.
      float eyeLevel=1.-smoothstep(4.,12.,abs(dot(blendView,viewMatrix[1].xyz)));
      float closeMix=eyeLevel*farKeep;
      float y=dot(photoSrgb,vec3(.2126,.7152,.0722));
      float teal=smoothstep(.01,.08,min(photoSrgb.g,photoSrgb.b)-photoSrgb.r);
      // [2026-12-21 주변환경 1차] B1-② 지도 수면은 별도 메쉬. 이 바닥에서 파랑을 보호하지 않는다.
      float strength=mix(.30,.86,teal)*(1.-smoothstep(.68,.88,y));
      // [2026-12-22 주변환경 5a] 눌린 흰 얼룩 자리는 가중치 맵의 옛 흰색 분류가 흙·자갈 포장 톤을 회색으로 탈색하지 않게 하고 바닥 골재 결은 그대로 살린다.
      float amount=nearWeight*closeMix*strength*scanWeightsReady${s?"*(1.-blobWeight)":""};
      // 답의 청회색 수면은 건조한 고랑과 녹색 보정을 억제한다. 물을 새로 만들지 않는다.
      ${e==="cover"&&i.fragmentShader.includes("varying float cropPhase;")?`
      if(enKind.z>2.5&&enKind.z<3.5){
        float flood=smoothstep(.035,.115,photoSrgb.b-photoSrgb.r)
          *(1.-smoothstep(.04,.12,abs(photoSrgb.g-photoSrgb.b)))*smoothstep(.17,.36,y);
        grain=mix(grain,1.,flood*.88);
        amount*=1.-flood;
      }`:""}
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${s?"grain=mix(grain,1.,.72*paintLift);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function lu({ground:t,group:e,options:r,atlas:n,detail:s,verify:a}){const i=au(r);if(!t?.isMesh||!e?.isGroup||!t.userData.reviewGround)throw Error("no existing surface");const f=su(n,i),l=s?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ce(.49,.72,.49)}}:null,o={...iu(i,f),...l,...s?.uniforms},c=[],u=Array.isArray(r.roadCast)?r.roadCast:Ya(f.near,r.yardRoads,r.offset||[0,0]);o.roadCast={value:new cn(u[0]||0,u[1]||0)};let h=null;if(r.yards?.length){const g=r.yards.map(y=>new Cn(...y));for(;g.length<8;)g.push(g[0]);o.hallBoxes={value:g};const b=jl(r.yardEdges,r.offset||[0,0]),v=b.map(y=>new Cn(...y));for(;v.length<8;)v.push(new Cn(1e4,1e4,0,0));o.yardEdges={value:v},h=zl(f.near,{hallBoxes:r.yards.slice(0,8),yardEdges:b,roadCast:u}),o.yardBlobMap={value:h?.texture??null},o.yardBlobBounds={value:h?.boundsVector??new Cn(0,0,0,0)},o.yardBlobReady={value:h?1:0}}const p=t.onBeforeRender;let m=!1;function x(){if(!m){m=!0,h?.dispose(),h=null,t.onBeforeRender=p;for(const{mesh:g,material:b,mat:v}of c)g.material===v&&(g===t&&(b.map=v.map),g.material=b),v.dispose()}}function d(g,b){const{material:v}=g;if(Array.isArray(v)||g.isInstancedMesh)throw Error("unsupported surface");const y=ru(v,b,o);c.push({mesh:g,material:v,mat:y})}try{d(t,"ground"),e.traverse(g=>{if(!g.isMesh)return;const b=g.geometry.attributes;if(b.roadInfo)d(g,"road");else if(b.parking)d(g,"parking");else{if(b.edge)return;b.cover?d(g,"cover"):g.name==="지도 해변"?d(g,"beach"):g.userData.siteBackdrop&&g.material.isMeshBasicMaterial&&g.material.map?.isCanvasTexture&&g.material.transparent&&!g.material.depthWrite&&g.renderOrder===4&&g.position.y===.145&&d(g,"shadow")}});for(const g of c)g.mesh.material=g.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return s&&(t.onBeforeRender=function(g,b,v,...y){p?.call(this,g,b,v,...y),s.consider(v)}),{restore:x}}catch(g){throw x(),g}}let Vs="";function cu(t,e,r,n){return[n&&t?.getShaderInfoLog?.(n),r&&t?.getShaderInfoLog?.(r),e&&t?.getProgramInfoLog?.(e)].map(a=>(a||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function fu(t,e,r){const n=t.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const s=new fi(2,2),a=t.getRenderTarget(),i=t.debug,f=i.onShaderError,l=i.checkShaderErrors;let o=!0;try{return i.onShaderError=(c,u,h,p)=>{o=!1,Vs=cu(c,u,h,p)},i.checkShaderErrors=!0,t.setRenderTarget(s),t.render(e,r),o||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",Vs),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{t.setRenderTarget(a),i.checkShaderErrors=l,i.onShaderError=f,s.dispose()}}function Ao(t=180){const n=Math.PI/180,s=(135-t)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(s)*a,Math.sin(46.2*n),-Math.cos(s)*a]}}function uu(t){return(t.buildings||[]).filter(r=>Number(r.height)>=40).length>=3||!t.buildings?.length?40:50}const Co=new WeakMap;function hu(t,e,r){let n=Co.get(t);if(n?.key!==e){n?.controller.abort();const a=new AbortController,i=setTimeout(()=>a.abort(),3e4),f=ou({...r,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(i));n={key:e,controller:a,pending:f},Co.set(t,n)}const s=n.owner={};return{key:e,pending:n.pending,release(){n.owner!==s||Co.get(t)!==n||(Co.delete(t),n.controller.abort())}}}function du({scene:t,skyScene:e,camera:r,renderer:n,w:s,d:a},i,f){const l=n.domElement;let o,c,u,h,p,m=0;function x(M){!l?.dataset||l.dataset.aerial===M||(l.dataset.aerial=M,l.dispatchEvent(new Event("neo-aerial")))}function d(){p?.dispose(),p=null,o?.release(),o=null}let g;function b(M,S,C,z,j){try{M.nature=Cf({...S,w:s,d:a,level:C.level,atlas:j,renderer:n,sun:z,layout:C}),M.nature&&t.add(M.nature.group)}catch{M.nature?.dispose(),M.nature=null}try{const L=uf({...S,nearPoles:M.nature?.poleEnds,w:s,d:a,level:C.level,atlas:j,renderer:n,sun:z});L&&(L.group.name="site-horizon-belt",t.add(L.group),M.horizon=L)}catch{M.horizon=null}}function v(){g?.nature?.dispose(),g?.horizon?.dispose(),g=null}function y(M,S){v(),!(!M?.data||!S||M.regional||c)&&(g={},b(g,M,S,M.sun))}function w(){v(),++m,Ds(t),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),x("off")}function A(){w(),h?.dispose(),h=null,u=null,p?.dispose(),p=null;const M=o;o=null,M&&queueMicrotask(M.release)}function k(M,S,C){v();const{pin:z,offset:j=[0,0],bearing:L=180,data:D}=M;if(!S||!D||!z||M.regional||!is(globalThis.location)){A(),y(M,S);return}if(u===M){y(M,S),x("fallback");return}u=null;const F=[z.latitude,z.longitude,...j].join("/"),H=++m;F!==o?.key&&(d(),o=hu(l,F,{pin:z,offset:j,bearing:L})),x("loading"),o.pending.then(T=>{if(H===m){try{if(!T||!is(globalThis.location)){u=M,d(),y(M,S),x("fallback"),f();return}const E=n.capabilities.getMaxAnisotropy?.()||1;for(const q of[T.near?.texture,T.far?.texture])q&&q.anisotropy!==E&&(q.anisotropy=E,q.needsUpdate=!0);const K={w:s,d:a,bearing:L,offset:j,radius:uu(D),yardEdges:D.walkFronts,yardRoads:D.roads,yards:vl(D.buildings,j)};K.roadCast=Ya(T.near,D.roads,j);const _=!M.day||M.day==="now"?Ao(L):M.sun;p?(p.setCast?.(K.roadCast),p.updateAtlas?.(T)):p=Bf(n,T,f,_?.dir?_:Ao(L),K.roadCast),_?.dir&&p.uniforms.scanLight.value.set(..._.dir).normalize(),c={layer:lu({ground:i,group:S.group,options:K,atlas:T,detail:p,verify:()=>fu(n,t,r)}),layout:S},b(c,M,S,_,T),S.setAerial(!0,T,K.roadCast),Ds(t,K.radius),(!M.day||M.day==="now")&&C(Ao(L)),x("active"),h??=Ef({skyScene:e,renderer:n,wake:f}),h.show(Ao(L),M).catch(()=>h?.pause())}catch{const E=!!c;A(),u=M,E&&C(M.sun),y(M,S),x("fallback")}f()}})}return{pause:w,show:k,showVector:y,dispose:A}}const co={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Hs={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function pu(t,e){const r=new AbortController,{signal:n}=r,s={url:t,texture:null,dispose(){r.abort(),s.texture?.dispose(),s.texture?.image.close(),s.texture=null}};return fetch(t,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const i=await a.blob();if(n.aborted)return;const f=await createImageBitmap(i,0,512,2048,512,e?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const l=new zr(f);l.flipY=!1,l.colorSpace=mo,l.wrapS=ho,l.needsUpdate=!0,s.texture=l}).catch(()=>{}),s}const Ma={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function mu(t){return()=>(t=t*16807%2147483647)/2147483647}function gu(t){const e=Uint8Array.from({length:16384},()=>t()*256),r=new Dn(e,128,128,ci);return r.wrapS=r.wrapT=ho,r.generateMipmaps=!0,r.magFilter=tn,r.minFilter=En,r.needsUpdate=!0,r}const Gi=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function xu({profile:t,weather:e,night:r,season:n,mapped:s,grain:a,haze:i,horizon:f,lightDir:l,join:o}){return new po({side:ui,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:i,horizon:{value:f},night:{value:r},cover:{value:t.clouds},lightDir:{value:l},sky:{value:r?new te(529970):new te(n.sky).lerp(i.value,t.clouds*.83)},autumn:{value:n===co.autumn},photoWeight:{value:s||e==="fog"?0:e==="rain"||e==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Gi}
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
      }`})}function vu(t,e,r,n){const s=t.material,a=t.material=s.clone();return a.blending=Ar,a.blendSrcAlpha=Cr,a.customProgramCacheKey=()=>s.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(i,f){s.onBeforeCompile.call(this,i,f),i.uniforms.siteJoin=e,i.uniforms.siteGrain=r,i.uniforms.siteSnow={value:n},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{s.map=a.map,t.material=s,a.dispose()}}function bu({w:t,d:e,h:r,size:n,weather:s,night:a,grain:i,haze:f,time:l}){const o=new Be(new Yn(n*14,n*14),new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:i,haze:f,time:l,height:{value:r},size:{value:n},halfSize:{value:new cn(t/2,e/2)},snow:{value:s==="snow"},rain:{value:s==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Gi}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(t/2,.039,e/2),o}function yu({size:t,w:e,d:r,h:n,weather:s,random:a,time:i,renderer:f,night:l}){const o=s==="snow",c=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let d=0;d<u;d++){const g=d*c*3;h[g]=a()-.5,h[g+1]=a(),h[g+2]=a()-.5,o||h.copyWithin(g+3,g,g+3)}const p=new _e;p.setAttribute("position",new $n(h,3));const m=new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:i,snow:{value:o},night:{value:l},size:{value:t},room:{value:new Ce(e/2+.35,n+.45,r/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),x=o?new Lr(p,m):new Pr(p,m);return x.name=o?"site-snow":"site-rain",x.position.set(e/2,0,r/2),x.renderOrder=6,x.frustumCulled=!1,x}function wu(t){const e=new Uint8Array(36864);for(let n=0;n<1040;n++){const s=Math.pow(t(),.83)*45,a=t()*2*Math.PI,i=Math.round(48+s*Math.cos(a)),f=Math.round(48+s*Math.sin(a)),l=72+t()*127+f*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||e.set([l,l,l,255],((f+o)*96+i+c)*4)}const r=new Dn(e,96,96);return r.generateMipmaps=!0,r.magFilter=tn,r.minFilter=En,r.needsUpdate=!0,r}function Mu({group:t,w:e,d:r,size:n,season:s,random:a,weather:i},f,l){const o=hi.clamp(n*.5,10,19)+6.5,c=s===co.winter;for(const u of[-1,0,1]){const h=new Kn;h.name="site-trees",h.position.set(e/2+u*(e/2+o),0,u?r/2:r+o),h.rotation.y=u*Math.PI/2,t.add(h),f.push({line:h,side:u});const p=(u?r:e)+o*1.4,m=Math.min(18,Math.max(3,Math.floor(p/5.8))),x=new Gn(new Ua(.64,1,1,6),new Rn({color:6508610}),m*9),d=new Gn(new Ua(1,1,.085,16),new Rn({color:i==="snow"?14213869:6577746}),m),g=new Gn(new Yn,new Rn({map:l,alphaTest:.43,side:yn}),m*99),b=new Gn(new Yn(5,5),new po({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),m);b.renderOrder=2,h.add(x,d,g,b);const v=new Xa,y=new Ce(0,1,0),w=new te,A=(k,M,S,C)=>{const z=S.clone().sub(M);v.position.lerpVectors(M,S,.5),v.scale.set(C,z.length(),C),v.quaternion.setFromUnitVectors(y,z.normalize()),v.updateMatrix(),x.setMatrixAt(k,v.matrix)};for(let k=0;k<m;k++){const M=p*((k+.38+a()*.24)/m-.5),S=a()*3.1,C=3.9+a()*2.7,z=new Ce(M,0,S),j=s.leaves[(k+u+1)%s.leaves.length];v.position.set(M,.043,S),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),d.setMatrixAt(k,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(k,v.matrix),A(9*k,z,new Ce(M,C*.93,S),C*.018);for(let L=0;L<9;L++){const D=L*2.4+M,F=.45+L*.062,H=C*(c?(1-F)*.29:(1-F)*.41),T=new Ce(M+H*Math.cos(D),C*F,S+H*Math.sin(D));L<8&&A(9*k+L+1,new Ce(M,C*(F-.21),S),T,C*.006);for(let E=0;E<11;E++){v.position.copy(T),v.position.x+=(a()-.5)*1.5,v.position.z+=(a()-.5)*1.5,v.position.y+=a()*.55,v.rotation.set((a()-.5)*2,E*1.76,a()-.5);const K=C*(.19+a()*.13)*(c?1.3-F*.84:1);v.scale.set(K,K*(c?.75:1),1),v.updateMatrix();const _=k*99+L*11+E;g.setMatrixAt(_,v.matrix),w.setHex(j).multiplyScalar(.69+a()*.46+F*.31),i==="snow"&&w.lerp(new te(15134450),E%3===0?.47:.12),g.setColorAt(_,w)}}}}}function Su({scene:t,skyScene:e,camera:r,renderer:n,w:s,d:a,h:i,sun:f,sunRoof:l}){const o=t.userData.__neoBounds?.topH||i||4,c=Math.max(s,a,o,8),u=e?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),h=t.children.find(k=>k.userData.reviewGround),p=h?.material,m=t.children.find(k=>k.material?.isShadowMaterial)?.material,x={value:0};let d=null,g=0,b=null;function v(){b?.dispose(),b=null}function y(){if(!d)return;const{group:k,sky:M,original:S,lights:C,grain:z,foliage:j}=d;t.remove(k),t.fog=S.fog,S.resetPaving?.(),u&&(u.material=S.sky),p&&p.color.copy(S.ground),m&&(m.opacity=S.shadow),n&&(n.toneMappingExposure=S.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:L,color:D,intensity:F}of C)L.color.copy(D),L.intensity=F;k.traverse(L=>{L.isInstancedMesh&&L.dispose(),L.material?.dispose(),L.geometry?.dispose()}),M?.dispose(),z.value.dispose(),j?.dispose(),d=null}function w(k){if(!d)return!1;const{animated:M,original:S,sky:C,sides:z}=d,j=b?.texture,L=j&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=j||S.sky.map,C.uniforms.withPhoto.value=!!S.sky.map,C.uniforms.strip.value=!!j),r){const D=r.position,F=D.x-s/2,H=D.z-a/2,T=Math.hypot(F,D.y-o*.4,H);if(S.resetPaving&&!d.mapped&&(d.join.value=Math.min(.087,Math.abs(D.y)/(c*5.75))),n&&d.darkMap){const E=hi.smoothstep(T/c,3,13);n.toneMappingExposure=S.exposure*(.235+.067*E)}t.fog.near=Math.max(c*.06,T-c*.89),t.fog.far=t.fog.near+d.range*Math.max(c,d.minSpan);for(const{line:E,side:K}of z)E.visible=D.y>o+9||(K?K*F:H)<Math.hypot(F,H)*.25}if(M){const D=performance.now();x.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(D-g)/1e3)),g=D}return M||!!L}function A(k){if(y(),!k){b&&queueMicrotask(()=>{d||v()});return}const{weather:M="clear",night:S=!1,mapped:C=!1}=k,z=Object.hasOwn(Ma,M)?Ma[M]:Ma.clear,j=Object.hasOwn(co,k.season)?co[k.season]:co.summer,L=mu(32873),D=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,F={sky:u?.material,fog:t.fog,ground:p?.color.clone(),shadow:m?.opacity,exposure:n?.toneMappingExposure},H=[f,l].filter(Boolean).map(xt=>({light:xt,color:xt.color.clone(),intensity:xt.intensity})),T=f?f.position.clone().sub(f.target.position).normalize():new Ce(.5,.8,-.3).normalize(),E=new Kn,K=[];E.name="site-atmosphere";const _={value:gu(L)},V={value:new te(mi(M,S))},q=V.value.clone();if(!C&&M!=="fog"){const xt=S?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;q.lerp(new te(xt),.89)}const it={value:0};!C&&M!=="fog"&&u&&p?.isMeshBasicMaterial&&r&&(F.resetPaving=vu(h,it,_,M==="snow"));const nt={size:c,w:s,d:a,h:o,season:j,profile:z,weather:M,night:S,mapped:C,group:E,renderer:n,random:L,time:x,grain:_,haze:V,horizon:q,lightDir:T,join:it},ct=u?xu(nt):null,vt=ct&&!S&&!C&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Hs,k.season)?Hs[k.season]:null;(b?.url||null)!==vt&&(v(),vt&&(b=pu(vt,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const bt=C||vt?null:wu(L),ft=k.data?.distantBuildings?.length?M==="clear"?91:104:42;d={original:F,group:E,sky:ct,mapped:C,darkMap:S&&C,grain:_,foliage:bt,lights:H,sides:K,join:it,range:z.range,animated:D,minSpan:M==="fog"?10:C?ft:17},u&&(u.material=ct),t.fog=new kr(q,0,c*z.range),n&&(n.toneMappingExposure=F.exposure*(S?.205:M==="rain"?.73:1)),d.relight=()=>{f&&T.copy(f.position).sub(f.target.position).normalize();for(const{light:xt}of H)xt.intensity*=S?.52:z.sunlight,xt.color.lerp(new te(S?9418736:j.sun),S?1:.55)},d.relight(),p&&h.material.color.multiply(new te(S?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),m&&(m.opacity*=S?.44:z.sunlight),bt&&Mu(nt,K,bt);const Lt=[];if(S){const xt=Math.max(9,Math.min(35,c*.86)),et=new ls(16766639,xt*xt*3.42,xt*3.6,2);et.position.set(s*.72,o*1.45,-xt);const yt=new ls(9812976,xt*xt*1.9,xt*3.6,2);yt.position.set(-xt*1.1,o*1.55,a*.91),C&&(et.position.set(s*.76+xt*.25,o*1.6,-xt*.8),yt.position.set(-xt*.76,o*1.68,a+xt*.63),et.intensity*=1.58,yt.intensity*=2.12),Lt.push(et,yt),E.add(et,yt)}C&&(F.resetPaving=_f(t,n,M,S,Lt)),(M==="rain"||M==="snow")&&E.add(bu(nt)),(M==="rain"||M==="snow")&&E.add(yu(nt)),E.traverse(xt=>{xt.userData.siteBackdrop=!0,xt.userData.__noGtao=!0}),t.add(E),g=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:A,update:w,relight:()=>d?.relight(),get grain(){return d?.grain.value},dispose(){y(),v()}}}function ku(t,e,r){t.save(),t.beginPath(),t.rect(0,0,1e3,400),t.clip(),t.lineJoin="round";const n=(d,g,...b)=>{const v=t.createLinearGradient(0,d,0,g);return b.forEach((y,w)=>v.addColorStop(w/(b.length-1),y)),v},s="#14171d",a="#ffffff",i="#4a5162",f=n(20,181,"#7b8290","#1a1f2e","#14171d","#4a5162","#14171d"),l=n(305,390,"#2c313c","#c3c8d2","#7a8090","#2c313c"),o=(d,g,b,v,y)=>{t.fillStyle=y,t.fillRect(d,g,b,v)};function c(d,g,b=0){const v=new Path2D(d);return b?(t.lineWidth=b,t.strokeStyle=g,t.stroke(v)):(t.fillStyle=g,t.fill(v)),v}function u(d){t.save(),d(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function h(d){o(360,d-6,280,65,s),o(368,d,264,53,n(d,d+53,"#c3c8d2","#e4e6ea","#c3c8d2")),o(368,d,10,53,"#4a5162")}function p(d,g,b,v){for(let y=0;y<v;y++)o(d,g+y*16,b,4,"#2c313c")}function m(d,g,b){for(let v=0;v<3;v++){const y=g+v*(b+5);o(d,y,b+11,b,s),o(d+3,y+2,b+5,b-4,n(y,y+b,"#2c313c","#c3c8d2","#4a5162","#14171d")),o(d+7,y+b*.4,b-3,b*.25,a)}}function x(d,g){t.save(),t.clip(c(d,s));for(let b=0;b<6;b++){const v=29+b*29;for(let y=80+b%2*g/2;y<940;y+=g){const w=y+g*.5;c("M"+y+" "+v+"l7 9h"+(g-17)+"l7 -9",i,4),o(w-6,v+8,12,2,"#8f96a3")}}t.restore(),c(d,"#1a1f2e",6)}if(o(0,0,1e3,400,n(0,400,"#ffffff24","#ffffff00","#202c3a19","#ffffff12","#00000055")),o(0,361,1e3,39,s),e==="santafeMX5")c("M0 17H1000L923 143H77Z",f),o(196,27,608,103,s),p(199,34,602,6),o(213,70,574,17,"#9aa0ab"),o(213,73,574,8,a),o(464,51,72,55,s),o(115,205,770,62,s),o(206,316,588,73,s),p(215,323,570,4),u(()=>{o(87,30,170,97,f);for(const d of[94,218])o(d,35,32,86,"#c3c8d2"),o(d+4,38,24,80,a);o(119,68,107,21,a),o(78,202,92,159,s),o(83,211,4,144,i),o(170,265,61,94,r),o(0,344,76,18,s),o(0,366,206,17,l)}),h(247);else if(e==="sportageNQ5"){c("M0 4L190 40L500 58L810 40L1000 4L945 204L888 204L832 159L605 165L550 155H450L395 165L168 159L112 204H55Z",s);for(let d=160;d<846;d+=30)o(d,65,20,89,f),o(d,68,4,80,"#7b8290"),o(d,101,24,7,s);c("M0 331H104L164 223H246V266H754V223H836L896 331H1000V400H0Z",s),p(248,282,504,5),u(()=>{c("M15 20L201 59L148 73L125 188H65L55 83Z",f),m(81,76,29),c("M193 61L23 23L63 84L71 189",a,12),c("M105 341L167 231L238 233V345Z",i),c("M128 332L176 252H213V332Z",s),o(164,306,39,13,a),o(0,355,240,19,"#2c313c")}),h(181)}else e==="carnivalKA4"?(x("M159 29H841V115Q841 163 777 166H639L606 151H394L361 166H223Q159 163 159 115Z",52),c("M0 340Q97 260 198 254H802Q903 260 1000 340V400H0Z",s),o(0,353,1e3,31,l),p(161,268,678,5),u(()=>{c("M0 10L186 27L148 56V171L72 185L60 75Z",f),c("M5 16L270 33L86 39L78 172",a,10),m(95,54,31),c("M32 345L137 295L143 346Z",r),o(168,301,72,20,i),o(174,305,60,9,a)}),h(189)):(x("M123 33H877L824 149Q815 165 788 165H629L597 151H403L371 165H212Q185 165 176 149Z",37),c("M0 345H148L171 249Q176 232 212 232H788Q824 232 829 249L852 345H1000V400H0Z",s),p(189,245,622,7),u(()=>{c("M0 9L287 29L126 51L119 170L57 190L38 67Z",f),m(66,58,30),c("M277 35L19 20L50 59L57 180",a,11),c("M38 241L78 258L96 351H37Z",s),c("M50 260L57 338",i,5)}),c("M155 341H252L280 362H720L748 341H845V384H155Z",l),h(230));t.restore()}function Au(t,e,r){const n=t;n.save(),n.lineJoin="round";function s(m,x,...d){const g=n.createLinearGradient(0,m,0,m+x);return d.forEach((b,v)=>g.addColorStop(v/(d.length-1),b)),g}function a(m,x,d,g=2){const b=new Path2D(m);x&&(n.fillStyle=x,n.fill(b)),d&&(n.strokeStyle=d,n.lineWidth=g,n.stroke(b))}function i(m,x,d,g,b){n.fillStyle=b,n.fillRect(m,x,d,g)}function f(m){n.save(),m(),n.translate(1e3,0),n.scale(-1,1),m(),n.restore()}const l="#14171d",o="#c3c8d2",c="#f6f5f2",u=(m,x)=>s(m,x,"#7a8090",c,"#9aa0ab","#2c313c","#e4e6ea");function h(m){n.save(),n.translate(500,m),n.scale(.83,.83),a("M-49 0C-49 -28 49 -28 49 0C49 28 -49 28 -49 0Z",u(-22,44),"#4a5162",3),a("M-42 0C-42 -23 42 -23 42 0C42 23 -42 23 -42 0Z","#2c313c"),a("M-30 14L-12 -15L-4 -15L-9 -6Q2 0 18 -14L27 -14L11 14L2 15L7 4Q-5 -2 -23 14Z",u(-15,30)),n.restore()}function p(m,x,d){i(491-x/2,m-8,x+18,d+16,l),i(500-x/2,m,x,d,s(m,d,"#c3c8d2","#eef0f4","#c3c8d2")),i(500-x/2,m,11,d,"#4a5162")}if(i(0,0,1e3,400,s(0,400,"#29334633","#ffffff30","#8998a117","#ffffff28","#0c101744")),e==="stariaUS4"){a("M15 5Q500 30 985 5L976 22Q500 50 24 22Z",l),a("M23 9Q500 34 977 9L970 17Q500 44 30 17Z",c),h(65),a("M46 121Q51 95 98 96Q500 88 902 96Q949 95 954 121Q970 210 954 301Q950 338 906 340Q500 355 94 340Q50 338 46 301Q30 210 46 121Z",s(95,250,"#2c313c","#14171d","#14171d"),l,6),n.beginPath();for(let m=0;m<7;m++)for(let x=0;x<17-m%2;x++){const d=197+36*x+18*(m%2),g=110+21*m;n.moveTo(d,g),n.lineTo(d+29,g+7),n.lineTo(d+22,g+14),n.lineTo(d+4,g+6),n.closePath()}n.fillStyle=s(110,140,"#7a8090","#2c313c","#1c2028"),n.fill(),f(()=>{a("M67 127Q71 109 94 109H163Q179 109 179 126V307Q179 323 163 323H99Q66 323 64 289Z",s(110,213,"#4a5162","#14171d","#1c2028"),"#14171d",5);for(let m=0;m<2;m++)for(let x=0;x<3;x++){const d=78+m*45,g=122+x*40;i(d,g,40,36,l),i(d+5,g+3,30,27,u(g,33)),i(d+10,g+8,20,15,"#2c313c")}i(77,253,88,6,"#4a5162"),i(82,269,76,23,"#14171d")}),a("M40 400L65 375Q79 363 120 364Q500 379 880 364Q921 363 935 375L960 400Z",l),a("M88 370Q500 387 912 370L940 388Q500 405 60 388Z",u(370,29)),p(247,258,61)}else{a("M0 35Q500 56 1000 35",null,"#3c465269",4),a("M170 112Q500 130 830 112L806 159Q500 167 194 159Z",s(110,50,"#2c394750","#fff0")),a("M170 111Q500 129 830 111",null,"#4a5162",4),a("M186 242Q500 253 814 242",null,"#1a1f2e",8),a("M0 225L188 238M812 238L1000 225",null,"#4a5162",4),a("M0 236Q500 264 1000 236V400H0Z",r),i(0,253,1e3,147,s(253,147,"#ffffff44","#56637a12","#20263260")),a("M63 272L180 280Q212 281 235 317H765Q788 281 820 280L937 272Q954 278 943 333Q934 362 855 364L790 367L760 381Q500 394 240 381L210 367L145 364Q66 362 57 333Q46 278 63 272Z",l);for(let m=330;m<380;m+=14)i(224,m,552,4,"#4a5162");f(()=>{a("M40 226Q25 137 56 65Q65 50 92 55Q166 65 183 111Q202 155 197 233Z",u(55,178),"#2c313c",6),a("M56 105Q61 48 98 65Q152 74 171 111Z",s(65,46,c,o,c),l,3),a("M56 122L176 127L185 169L51 164Z",s(123,43,"#2c313c","#c3c8d2","#f6f5f2","#4a5162")),a("M52 174L186 179L187 222L52 217Z",u(174,50),"#4a5162");for(let m=0;m<8;m++)i(59+m*16,181,4,32,"#ffffff83");i(57,180,29,31,"#f59a48"),a("M75 289L166 295Q195 298 202 347L98 340Q74 339 75 289Z",u(291,55),"#4a5162",4);for(let m=90;m<180;m+=20)i(m,303,6,27,"#fff9")}),h(163),p(268,290,58)}n.restore()}function Cu(t,e,r){const n="#14171d",s="#4a5162",a="#eef0f4";t.save(),t.lineJoin="round";function i(d,g,...b){const v=t.createLinearGradient(0,d,0,d+g);return b.forEach((y,w)=>v.addColorStop(w/(b.length-1),y)),v}const f=(d,g)=>i(d,g,"#8f96a3","#2c313c","#14171d","#4a5162","#1c2028"),l=(d,g)=>i(d,g,"#7a8090","#f6f5f2","#7b8290","#2c313c","#c3c8d2");function o(d,g,b,v=3){const y=new Path2D(d);return g&&(t.fillStyle=g,t.fill(y)),b&&(t.strokeStyle=b,t.lineWidth=v,t.stroke(y)),y}const c=(d,g,b)=>o(d,null,g,b);function u(d,g,b,v,y){t.fillStyle=y,t.fillRect(d,g,b,v)}function h(d){d(),t.save(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function p(d,g=280){const b=g*.207;u(495-g/2,d-5,g+10,b+11,n),u(500-g/2,d,g,b,i(d,b,"#c3c8d2","#f6f5f2","#c3c8d2")),u(501-g/2,d+1,g*.043,b-2,"#4a5162")}function m(d,g,b,v,y){t.save(),t.clip(o(d,n,s,4)),t.beginPath();for(let w=0;g<b;g+=v*.55,w++)for(let A=w%2?v*.5:0;A<1e3;A+=v)t.moveTo(A-v*.43,g),t.lineTo(A,g+v*.35),t.lineTo(A+v*.43,g),t.lineTo(A,g+v*.15),t.closePath();t.fillStyle=y,t.fill(),t.restore()}function x(d,g,b){for(t.save(),t.clip(o(d,n,s,5));g<b;g+=22)u(0,g,1e3,8,i(g,8,"#4a5162","#14171d"));t.restore()}if(u(0,0,1e3,400,i(0,400,"#ffffff22","#2331461a","#ffffff1f","#11172244")),e==="rayTAM"){o("M85 42 H915 L932 151 Q926 190 824 199 Q500 211 176 199 Q74 190 68 151 Z",n),o("M158 50 H362 L382 59 H618 L638 50 H842 L840 141 Q835 178 803 180 H647 L628 169 H372 L353 180 H197 Q165 178 160 141 Z",r);for(let d=76;d<164;d+=19)u(184,d,632,4,"#35435822"),u(184,d+4,632,2,"#ffffff60");h(()=>{o("M41 11 L163 33 L190 55 L158 81 L160 145 L182 188 L60 165 Q40 157 41 141 Z",f(12,168),n,6),c("M46 23 L166 47 L144 66 L148 151 L59 134",a,8);for(let d=0;d<3;d++)u(60+d*29,62+d*4,22,47,l(61,56));u(66,115,70,10,"#7b8290")}),x("M93 400 V352 Q93 297 150 297 H850 Q907 297 907 352 V400 Z",310,398),h(()=>u(110,318,35,82,f(319,80))),u(165,374,670,26,l(374,26)),p(249,323)}else e==="morningJA"?(o("M38 21 L238 56 H762 L962 21 L881 97 L757 103 H243 L119 97 Z",f(28,80)),c("M244 65 H342 L359 72 H641 L658 65 H756",l(60,15),8),x("M133 351 V267 L231 183 Q244 167 295 167 H705 Q756 167 769 183 L867 267 V351 L799 366 H201 Z",179,362),o("M160 246 L201 208 H799 L840 246 L794 276 H206 Z",f(206,72)),h(()=>{o("M39 15 L243 57 L240 95 H164 L130 149 L55 170 L39 151 Z",n),c("M225 61 L56 26 V152 L92 144",a,9);for(let d=0;d<3;d++)u(74,47+32*d,45,27,l(47+32*d,27)),u(82,54+32*d,22,10,a);o("M18 205 L50 239 L52 332 L140 345 L168 364 L26 344 Z",n),o("M136 269 L191 283 V351 H136 Z",f(271,80),s),c("M165 288 V339",l(290,49),10)}),p(220,317)):e==="soulSK3"?(c("M155 50 H845",s,8),m("M111 330 L219 204 H781 L889 330 L820 379 H180 Z",198,382,35,"#4a5162"),c("M210 382 H790","#b45309",8),h(()=>{o("M20 9 Q66 23 280 36 L368 51 L241 74 L100 69 Q34 67 20 9 Z",f(13,62),n),c("M41 28 Q142 45 273 46 L333 52",a,8);for(let d=0;d<5;d++)u(72+26*d,47,15,13,l(45,15));o("M48 139 Q49 115 87 115 H274 L253 150 H207 L130 244 H47 Z",n),o("M56 128 H166 L139 208 H57 Z",f(130,79)),u(65,139,75,16,l(137,22)),u(68,191,52,10,"#9aa0ab"),o("M285 115 H488 V151 H270 Z",n)}),p(225)):e==="avanteCN7"?(c("M25 0 Q94 52 206 62 Q500 74 794 62 Q906 52 975 0","#1a1f2e",7),m("M94 128 Q500 174 906 128 L812 253 Q500 271 188 253 Z",132,270,68,"#2c313c"),x("M123 303 L203 277 H797 L877 303 L776 359 H224 Z",284,357),h(()=>{o("M8 33 L196 107 L500 119 V156 L188 153 L109 182 L22 117 Z",f(45,124)),c("M16 52 L174 114 L500 122",a,9),c("M36 89 L158 134",l(85,50),10),o("M4 149 L183 264 L72 231 L14 204 Z",n),o("M39 222 L130 259 L65 321 Z",s),c("M82 340 L140 298 L246 350","#18263770",8)}),p(207)):e==="grandeurGN7"&&(c("M5 17 Q500 44 995 17",n,24),c("M8 22 Q500 49 992 22",a,10),m("M44 93 Q42 77 79 78 Q500 126 921 78 Q958 77 956 93 V231 Q956 271 921 271 Q500 292 79 271 Q44 271 44 231 Z",72,285,44,"#7a8090"),m("M35 282 Q500 317 965 282 L996 337 L895 348 L828 377 H172 L105 348 L4 337 Z",280,375,44,"#7a8090"),h(()=>{o("M47 110 Q49 89 79 89 L177 100 Q203 104 203 132 V234 Q203 265 180 267 L85 260 Q47 259 47 225 Z",f(90,170),l(90,170),6);for(let d=0;d<2;d++)u(67,113+d*46,112,36,l(113+d*46,36)),u(75,118+d*46,95,18,a)}),p(212));t.restore()}const fo={sorentoMQ4:[.62,.034,.146,.598,.774,.545,.085,.15,.593,.745,.688,.604,.254,.455],sportageNQ5:[.61,.047,.198,.576,.765,.506,.081,.205,.568,.735,.681,.602,.254,.432],santafeMX5:[.66,.018,.064,.633,.765,.576,.038,.075,.618,.744,.64,.607,.218,.466],carnivalKA4:[.62,.027,.097,.607,.815,.505,.038,.104,.598,.79,.621,.57,.275,.49],grandeurGN7:[.57,.12,.35,.56,.773,.473,.194,.344,.546,.74,.68,.64,.298,.457],avanteCN7:[.59,.102,.39,.562,.785,.439,.197,.354,.557,.755,.707,.643,.304,.466],rayTAM:[.6,.022,.083,.687,.877,.505,.05,.088,.675,.843,.574,.548,.234,.48],morningJA:[.62,.05,.183,.597,.823,.515,.094,.195,.586,.795,.67,.607,.237,.458],soulSK3:[.625,.028,.098,.601,.791,.524,.058,.12,.59,.769,.674,.616,.22,.451],stariaUS4:[.497,.006,.042,.568,.872,.475,.051,.079,.558,.847,.569,.559,.312,.537],porter2:[.62,.618,.652,.87,.975,.559,.647,.664,.855,.946,.66,.611,0,.705]};fo.porter2Box=fo.porter2;function zu(t){return fo[t]}function Lu(){const t=new Map,e=4,r=512;function n(a,i){const f=a+":"+i;return t.has(f)||t.set(f,{id:a,paint:i,n:t.size}),t.get(f).n}function s(a){const i=r*Math.min(e,t.size),f=340*Math.ceil(t.size/e);for(let u=0;u<a.length;u+=2)a[u]/=i,a[u+1]=1-a[u+1]/f;if(typeof document>"u"||typeof Path2D>"u")return null;const l=document.createElement("canvas");l.width=i,l.height=f;const o=l.getContext("2d");if(!o?.fillRect)return null;o.fillStyle="#fff",o.fillRect(0,0,i,f);for(const{id:u,paint:h,n:p}of t.values()){const m="#"+h.toString(16).padStart(6,"0"),x=(d,g,b)=>{o.save(),o.translate(p%e*r+6,Math.floor(p/e)*340+d),o.scale(.5,g/400),o.beginPath(),o.rect(0,0,1e3,400),o.clip(),o.fillStyle=m,o.fillRect(0,0,1e3,400),b(o,u,m),o.restore()};x(6,134,/porter|staria/.test(u)?Au:/sorento|sportage|santafe|carnival/.test(u)?ku:Cu),x(146,115,Pu),u.startsWith("porter")||x(267,67,ju)}const c=new uo(l);return c.colorSpace=mo,c.anisotropy=2,c}return{slot:n,texture:s}}function Pu(t,e,r){const[,,,,,,n,s,a,i,f,l,o,c]=fo[e].map((S,C)=>C===10||C===11?400*(1-S):1e3*S),u=e.startsWith("porter"),h=/grandeur|avante/.test(e),p=/santafe|ray|staria|porter/.test(e),m="#14171d",x="#c3c8d2",d=/staria|carnival/.test(e),g=(S,C,z,j=2)=>{const L=new Path2D(S);return C&&(t.fillStyle=C,t.fill(L)),z&&(t.strokeStyle=z,t.lineWidth=j,t.stroke(L)),L};function b(S,C,...z){const j=t.createLinearGradient(0,S,0,C);return z.forEach((L,D)=>j.addColorStop(D/(z.length-1),L)),j}t.fillStyle=b(120,380,"#0000","#fff3","#0000","#1823391c","#0003","#fff1","#0004"),t.fillRect(0,100,1e3,300),g("M"+(u?632:50)+" 329 L935 319 L947 363 H36Z",h||e==="stariaUS4"?"#0001":m),g("M180 331L755 325",null,d?x:"#fff6",3),e==="avanteCN7"&&g("M195 135L500 307L811 163L445 258Z","#24354626"),e==="sportageNQ5"&&g("M150 291L610 287L816 227L668 297Z","#0002");const y=h?24:p?22:25,w=h?"M"+n+" "+f+" Q"+(s-35)+" 34 "+(s+28)+" 28":"M"+n+" "+f+" L"+s+" "+(y+9)+" Q"+(s+4)+" "+y+" "+(s+21)+" "+y,A=e==="stariaUS4"?"M62 172 Q51 168 55 135 L71 55 Q74 38 98 38 L504 38 C610 36 690 93 822 149 Q850 167 822 176 L62 172Z":w+" Q"+(s+a)/2+" "+(h?5:y-6)+" "+(a-17)+" "+(y+4)+" Q"+a+" "+(y+6)+" "+(a+18)+" "+(y+16)+" L"+i+" "+l+" Q"+c+" "+(l+5)+" "+n+" "+f+"Z",k=g(A,b(24,l,"#1a1f2e","#4a5162","#4a5162","#2c313c","#1a1f2e"),h||d?x:m,5);t.save(),t.clip(k),g("M0 5L805 0L250 133L0 130Z","#ffffff0d");for(const S of[c,o]){if(!S)continue;const C=e==="stariaUS4"?5:S===o?d?16:10:11,z=S===c?-12:h?38:e==="carnivalKA4"?20:-18;g("M"+(S-C)+" 200 l"+z+" -195 h"+C*2+" l"+-z+" 195Z",S===o&&e==="carnivalKA4"?x:m)}t.restore(),e==="grandeurGN7"&&g("M196 123L280 44L264 126Z",m,x,4),e==="avanteCN7"&&g("M192 118L342 38L262 123Z",m,"#4a5162",3),(e==="sorentoMQ4"||e==="sportageNQ5")&&g("M"+n+" "+f+"l24 -26 1 23L"+i+" "+l,null,x,4),e==="carnivalKA4"&&g("M38 149L99 28L299 32L264 143L214 102L257 128L266 42L107 37Z",x),e==="carnivalKA4"&&g("M30 "+(f+29)+"L"+(c-49)+" "+(l+28),null,m,4),e==="stariaUS4"&&(g("M45 174L805 179",null,m,4),g("M45 194H419L463 188H498",null,"#0004",4),g("M0 26 L26 24 L22 231 H0Z",m),g("M0 100L14 97 L12 213H0Z","#d64541"),g("M301 55L298 156H459V55Z",null,"#fff2",3)),!u&&e!=="stariaUS4"&&g("M25 "+(f+13)+"L930 "+(l+7),null,"#0003",2);const M=u?[n-5,i]:[o||225,c,i];for(const S of M){const C=e==="stariaUS4"?S:S===i?S-20:S===c?S:S+67;if(g("M"+S+" "+l+" Q"+S+" 232 "+C+" 317",null,"#111924a0",1.7),S!==i){const z=d&&S===o?c-56:S+14;g("M"+z+" "+(l+20)+"h33",null,"#14171ca6",8),g("M"+z+" "+(l+18)+"h31",null,x,4)}}if(!u){if(e==="santafeMX5"||e==="sportageNQ5"||e==="sorentoMQ4")for(const S of e==="sportageNQ5"?[219,807]:[220,810])g("M"+(S-100)+" 337 l15 -81 38 -46 97 0 40 46 12 81",null,m,18);e!=="stariaUS4"&&g("M0 "+f+"l"+(h?92:52)+" -3 -17 14 -35 7H0Z","#b45309"),e==="stariaUS4"&&g("M885 194L996 204L998 216L911 209Z","#4a5162"),g("M1000 "+(400-fo[e][5]*400)+"l-71 -9 18 15 53 7Z","#7a8090")}}function ju(t,e){const r="#14171d",n="#d64541",s="#ef6b67",a=(h,p,m,x,d)=>{t.fillStyle=d,t.fillRect(h,p,m,x)},i=/grandeur|avante|sportage|carnival|morning|santafe/.test(e),f=e==="santafeMX5",l=f?212:e==="grandeurGN7"?23:42;if(e==="stariaUS4"){a(0,0,1e3,19,r);for(const h of[0,930]){a(h,0,70,187,r);for(let p=4;p<182;p+=16)a(h+7,p,55,10,n);a(h+7,96,55,37,"#c3c8d2")}a(327,27,346,84,"#2c313c"),a(359,36,282,61,"#eef0f4"),a(0,293,1e3,7,"#0003"),a(0,365,1e3,35,r);return}const o=/sorento|ray|soul|staria/.test(e),c=t.createLinearGradient(0,0,0,400);if(c.addColorStop(0,"#0003"),c.addColorStop(.2,"#fff1"),c.addColorStop(.69,"#0002"),c.addColorStop(.75,"#fff2"),c.addColorStop(1,"#0005"),a(0,0,1e3,400,c),a(0,340,1e3,58,r),a(123,355,754,16,"#7a8090"),i){const h=e==="grandeurGN7"?12:26;a(0,l,1e3,h,r),a(15,l+3,970,h*.45,n)}e==="rayTAM"&&a(0,24,1e3,29,r),e==="soulSK3"&&a(0,0,1e3,53,r);for(const h of[0,1]){if(t.save(),h&&(t.translate(1e3,0),t.scale(-1,1)),e==="grandeurGN7")a(0,326,156,12,n);else if(e==="sportageNQ5"||e==="avanteCN7"){const p=new Path2D("M0 12L262 44L155 89L28 141Z");t.fillStyle=r,t.fill(p),t.fillStyle=n,t.fill(new Path2D("M0 19L260 48L70 59L20 109Z"))}else e==="soulSK3"?(t.fillStyle=r,t.fill(new Path2D("M0 0L80 0L236 63L500 78V105L169 89L0 27Z")),t.strokeStyle=n,t.lineWidth=17,t.stroke(new Path2D("M10 4Q60 61 186 75"))):o?(a(12,0,87,207,r),a(24,5,24,183,n),a(31,8,7,170,s),e==="sorentoMQ4"&&a(63,10,20,162,n),a(23,148,66,10,"#e4e6ea")):(a(0,l,190,57,r),a(12,l+9,165,29,n),a(18,l+11,153,6,s),f&&(a(26,l+3,16,45,s),a(136,l+3,16,45,s)),/carnival|morning/.test(e)&&a(20,l,18,106,n));a(42,310,96,14,n),a(123,96,3,188,"#24263190"),t.restore()}a(448,96,104,9,"#7b8290");const u=f||e==="carnivalKA4"||e==="rayTAM"?119:e==="grandeurGN7"?245:169;a(341,u-9,318,78,"#12182180"),a(367,u,266,57,"#eef0f4")}const Ga=[["sorentoMQ4","suv",108830,4815,1900,1695,2815,377,930,[.041,.121,.601,.755,1010,126,48,.441,.253]],["sportageNQ5","suv",82945,4685,1865,1660,2755,363,905,[.066,.166,.582,.749,1020,149,75,.429,.244]],["santafeMX5","suv",57889,4830,1900,1720,2815,382,910,[.021,.056,.615,.757,1015,98,32,.454,.222]],["grandeurGN7","sedan",71775,5035,1880,1460,2895,352,950,[.126,.339,.554,.752,955,164,91,.464,.268]],["avanteCN7","sedan",79335,4710,1825,1420,2720,321,910,[.144,.356,.553,.775,938,167,100,.456,0]],["carnivalKA4","mpv",78218,5155,1995,1775,3090,373,935,[.025,.082,.635,.795,1030,105,46,.487,.276]],["rayTAM","hatch",48654,3595,1595,1700,2520,291,675,[.024,.061,.648,.837,931,75,43,.473,.225]],["morningJA","hatch",15500,3595,1595,1485,2400,285,695,[.048,.143,.575,.789,912,137,70,.456,0]],["soulSK3","hatch",4200,4195,1800,1600,2600,327,865,[.032,.083,.584,.762,1006,120,47,.443,.248]],["stariaUS4","van",1,5255,1995,1990,3275,352,945,[.017,.057,.69,.924,871,124,87,.514,.295]],["porter2","truck",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],["porter2Box","box",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]]].map(([t,e,r,n,s,a,i,f,l,o])=>({id:t,kind:e,weight:r,dimensions:[n,s,a,f].map(c=>c/1e3),wheelbase:i/1e3,over:l/1e3,roof:o})),Uu=Ga.slice(0,9);function Fu({model:t,length:e,width:r},n,s){const a=Ga.find(l=>l.id===t);if(a)return a;if(n>=22216&&!(e<4.4||r<1.55))return Ga[n<25909?10:n<26528?9:11];const i=Uu.filter(l=>{const o=l.dimensions[0];return e<3.8&&r<1.9?o<4.2:!(e<4.4&&o>5||e>4.7&&o<4.3)});let f=s*i.reduce((l,o)=>l+o.weight,0);for(const l of i)if((f-=l.weight)<0)return l;return i[0]}function Sa(t){return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}function Iu(t){const{x:e,z:r,roof:n}=t,s=t.seed??Math.imul(Math.round(e*2),73856093)^Math.imul(Math.round(r*2),19349663),a=Fu(t,Sa(s)*26677,Sa(s^233980));let i=15330022;if(n){const[f,,l]=n,o=Math.max(...n),c=Math.min(...n);o-c<36?i=c>165?c>205?16053488:14869732:o<65?2238255:o>148?11843770:7502208:i=f>l?10366518:2641527}return{...a,paint:i,variant:Sa(s^35420)>.5}}function Ru(t,e){if(!t.length)return null;const r=Lu(),n=[],s=[],a=[],i=[],f=[],l=[],o=new Map,c=1514272,u=4738645,h=11647685,p=10554649;for(const g of t.slice(0,24)){let Mt=function([I,N,W],G,ot=0,dt=0,St=0){n.push(dt,St),i.push(ot),o.has(G)||o.set(G,new te(G));const Ut=o.get(G);return a.push(Ut.r,Ut.g,Ut.b),s.push(b+y*I-w*W,tt+N+Z*I+gt*W,v+w*I+y*W),s.length/3-1},Ft=function(I,N,W,G,ot){const dt=Mt(I,ot);Mt(N,ot),Mt(W,ot),Mt(G,ot),f.push(dt,dt+1,dt+2,dt,dt+2,dt+3)},Dt=function(I,N,W,G,ot){return[[N,I,-G+ot],[N+ot,I,-G],[W-ot,I,-G],[W,I,-G+ot],[W,I,G-ot],[W-ot,I,G],[N+ot,I,G],[N,I,G-ot]]},wt=function(I,N,W=z){kt.push([I,N,W])},Yt=function(I,N,W){return At.map(G=>{const ot=W===U&&(Math.abs(G)<.935||K&&I<Kt&&Math.abs(G)<1),dt=W===U&&Math.abs(G)===.935,St=I>=Nt&&I<=Y,Ut=St?(I-Nt)/(Y-Nt):(Kt-I)/(Kt-Wt),Vt=Ut>.98?594460:Ut>.67?1450801:Ut>.25?H?5597301:4412773:1581871,qt=St?.082*(1-G*G)*Math.sin(Math.PI*Ut):0,Et=I===R?(1-R)*j*.79*(1-G**4):0;return Mt([at(I)+Et+qt,N+Xt(G),mt(I,N)*G],ot?Vt:dt?c:z,ot?2:1)})},ee=function(I,N,W,G,ot,dt){Ft([I,N,W-ot],[I,N+G,W-ot],[I,N+G,W+ot],[I,N,W+ot],dt)},oe=function(I,N,W,G,ot,dt){Ft([N,G,I],[W,G,I],[W,ot,I],[N,ot,I],dt)},P=function(I,N,W,G,ot,dt){for(const St of[-1,1])oe(St*ot,I,N,W,G,dt);for(const St of[I,N])ee(St,W,0,G-W,ot,dt);Ft([I,G,-ot],[N,G,-ot],[N,G,ot],[I,G,ot],dt)};const{x:b,z:v,c:y,s:w,mapped:A}=g,{id:k,wheelbase:M,over:S,kind:C,paint:z,dimensions:[j,L,D,F],variant:H}=Iu(g),T=D,E=C==="truck"||C==="box",K=C==="van",_=C==="sedan",V=j/2,q=L/2,it=M/2,nt=q-.095,ct=V-S,vt=ct-M,bt=(I,N)=>e?.(b+y*I-w*N,v+w*I+y*N)??0,ft=bt(ct,nt),Lt=bt(ct,-nt),xt=bt(vt,nt),et=bt(vt,-nt),yt=(ft+Lt+xt+et)/4,Z=(ft+Lt-xt-et)/(4*it),gt=(ft+xt-Lt-et)/(4*nt);if(Math.abs(ft+et-Lt-xt)>.08||Math.abs(bt(ct-it,0)-yt)>.055||!Number.isFinite(yt+Z+gt)||Math.hypot(Z,gt)>.14)continue;const tt=yt-Z*(ct-it)+(A?.076:0);l.push({id:k,kind:C,paint:z,x:b,z:v,c:y,s:w,base:tt});const _t=l.length<=8,Tt=r.slot(k,z),Qt=Tt%4*512+6,Zt=Math.floor(Tt/4)*340,[jt,Wt,Kt,Nt,Y,ht,,,,,Ct,ut]=zu(k),at=I=>j*I-V,O=at(Wt),st=T*ut,pt=E?Wt:0,R=1-(K?.073:E?.024:_?.061:.049),U=H?2570055:2306112,J=16777215,$=new te(z).multiplyScalar(.48).getHex(),lt=k==="santafeMX5"||k==="rayTAM"?.038:K?.057:_?.155:.089,rt=T-(_?.056:.043),kt=[];E||(wt(0,T*(jt-.034)),wt(Wt*.54,T*(jt-.006))),wt(Wt,T*jt);const Pt=(I,N,W,G)=>I+(N-I)*W+G*Math.sin(W*Math.PI);for(const I of[.25,.55,.84,1])wt(Wt+(Kt-Wt)*I,Pt(T*jt,rt-.043,I,_?.052:.032),E?z:U);for(const I of[.12,.46,.81,1])wt(Kt+(Nt-Kt)*I,rt-.043+.045*Math.sin(Math.PI*I));const zt=T*(K?.625:E?.595:_?.625:.605);for(const I of[.14,.42,.72,1])wt(Nt+(Y-Nt)*I,Pt(rt-.043,zt,I,K?.132:_?.062:.038),U);for(const I of[.28,.75,1])wt(Y+(R-Y)*I,Pt(zt,T*ht,I,_?.021:.012));const It=E?.26:_?.155:K?.207:.194,Ot=(I,N,W=!1)=>{for(let G=1;G<I.length;G++){const ot=W?N:I,dt=W?I:N;f.push(ot[G-1],dt[G-1],dt[G],ot[G-1],dt[G],ot[G])}},mt=(I,N)=>{const W=T*(Ct+(ut-Ct)*I),G=_?.185:E?.063:K?.103:k==="santafeMX5"?.082:.133;return q-Math.max(0,(N-W)/(T-W))*G-.05*Math.max(0,1-(N-It)/.26)-lt*Math.max(0,1-(I-pt)*j/.33)**2};for(const I of[-1,1]){let N;for(const[W,G]of kt){const ot=[0,.18,.48,.68,.86,1].map(dt=>{const St=It+(G-It)*dt;return Mt([at(W),St,I*mt(W,St)],J,1,Qt+W*500,Zt+146+115*(1-St/T))});N&&Ot(N,ot,I<0),N=ot}}const At=[-1,-.935,-.8,-.48,0,.48,.8,.935,1],Xt=I=>.045*(1-I*I);let ce;for(let I=1;I<kt.length;I++){const[N,W,G]=kt[I];(!ce||kt[I-1][2]!==G)&&(ce=Yt(kt[I-1][0],kt[I-1][1],G));const ot=Yt(N,W,G);Ot(ce,ot,!0),ce=ot}for(const I of[!0,!1]){const[N,W]=I?kt.at(-1):kt[0];let G;for(const ot of[0,.18,.48,.68,.86,1]){const dt=It+(W-It)*ot,St=At.map(Ut=>{const Vt=I?(1-N)*j*(1-Ut**4)*(ot===1?.79:ot===0?.64:1):0;return Mt([at(N)+Vt,dt+Xt(Ut)*ot,mt(N,dt)*Ut],!I&&E?z:J,1,!I&&E?0:Qt+250*(1+Ut),I?Zt+6+134*(1-ot):E?0:Zt+267+67*(1-ot))});G&&Ot(G,St,!I),G=St}}if(E){if(P(-V+.05,O,.26,.48,q-.12,c),P(-V+.23,O-.19,.44,.81,q-.26,u),C==="box")P(-V,O-.025,.78,2.38,q-.01,z);else{P(-V,O-.025,.78,.895,q-.01,z);for(const I of[-1,1])oe(I*(q-.01),-V,O-.025,.89,1.13,z);ee(-V,.88,0,.25,q-.01,z)}if(C==="box"){let I;for(const[N,W,G]of[[O,2.34,.745],[O+.34,2.31,.725],[O+.71,2.17,.688],[O+1.01,1.94,.648]]){const ot=[[-G,1.912],[-G,W-.04],[-G+.08,W],[0,W+.024],[G-.08,W],[G,W-.04],[G,1.912]].map(([dt,St])=>Mt([N,St,dt],z,1));I&&Ot(I,ot,!0),I=ot}for(const N of[-1,1]){const W=N*q;for(const G of[.78,2.34])oe(W,-V,O-.025,G,G+.04,h);for(const G of[-V,-V+.74,O-.89,O-.08])oe(W,G,G+.042,.78,2.38,u);for(const G of[.93,1.54,2.17])oe(W+N*.005,-V+.7,-V+.82,G,G+.066,h);oe(W,O-.98,O-.94,1.02,1.64,u)}for(const N of[-q+.07,0,q-.07])ee(-V-.006,.79,N,1.58,.022,u)}else for(const I of[-1,1]){for(const N of[.815,1.035])oe(q*I,-V,O-.02,N,N+.025,$);for(const N of[-V+.04,-V+1.35,O-.12])oe(q*I,N,N+.05,.81,1.12,h)}if(C==="truck"){const I=O-.025;P(-V+.018,I,.889,.905,q-.027,u);for(const N of[-1,1]){const W=N*(q-.041);Ft([-V,.9,W],[I,.9,W],[I,1.13,W],[-V,1.13,W],$),Ft([-V,1.13,W],[I,1.13,W],[I,1.13,W+N*.033],[-V,1.13,W+N*.033],z),oe(W,-V+.12,I-.12,.62,.705,h)}ee(-V+.025,.9,0,.23,q-.04,z)}}if(C==="truck"){const I=N=>{const W=(N-T*jt)/(rt-.043-T*jt);return O+(at(Kt)-O)*W-.044};Ft([I(1.31),1.31,-.61],[I(1.31),1.31,.61],[I(1.787),1.787,.61],[I(1.787),1.787,-.61],U);for(let N=-1;N<=1;N++)ee(I(1.31)-.008,1.32,N*.28,.46,.018,z);for(let N=-2;N<=2;N++)ee(-V-.008,.812,N*.347,.29,.017,h)}if(k==="soulSK3")for(const I of[-1,1]){const N=(W,G)=>[at(Wt+(Kt-Wt)*W)-.01,T*jt+(rt-T*jt-.043)*W+.032*Math.sin(W*Math.PI),I*(q-.035-.15*W-G)];Ft(N(0,0),N(.95,0),N(.95,.073),N(0,.073),p)}if(K){for(const I of[-1,1]){const N=(W,G)=>[at(Wt+(Kt-Wt)*W)-.012,T*jt+(rt-T*jt-.043)*W+.032*Math.sin(Math.PI*W),I*(q-.058-G-.058*W)];Ft(N(0,0),N(1,0),N(1,.142),N(0,.142),c);for(let W=0;W<10;W++){const G=W*.057,ot=(dt,St)=>{const Ut=N(dt,St);return Ut[0]-=.007,Ut};Ft(ot(G,.016),ot(G+.042,.016),ot(G+.042,.119),ot(G,.119),p)}}P(at(Kt)-.079,at(Kt)+.114,T-.117,T-.051,q-.151,c)}Ft([-V+.12,It,-q+.09],[V-.13,It,-q+.09],[V-.13,It,q-.09],[-V+.12,It,q-.09],c);for(const I of[-1,1]){const N=I*(mt(Y,zt)-.12);if(Ft([at(Y)+.016,zt+.023,N],[at(Y)-.012,zt+.047,N],[at(Y)-.026,zt+.063,0],[at(Y)+.006,zt+.051,0],c),C==="suv"||C==="mpv"){const W=I*(q-.238),G=ot=>[at(Kt+(Nt-Kt)*ot),rt-.002+.046*Math.sin(Math.PI*ot),W];for(const ot of[0,.25,.5,.75]){const dt=G(ot),St=G(ot+.25);Ft(dt,St,[St[0],St[1]-.04,W],[dt[0],dt[1]-.04,W],u),Ft(dt,St,[St[0],St[1],W-I*.034],[dt[0],dt[1],W-I*.034],h)}}}E&&ee(-V-.009,.36,0,.108,.213,14212058);for(const I of[-1,1]){E&&(ee(-V-.012,.36,I*(q-.31),.125,.161,p),ee(-V-.017,.378,I*(q-.27),.085,.047,h),ee(-V-.017,.373,I*(q-.19),.102,.031,16095816));const N=at(Y)-(E?.14:K?.56:.24),W=st+.04,G=(Vt,qt,Et)=>[N+Vt,W+qt,I*(q+Et)];Ft(G(-.05,0,-.1),G(.05,0,-.1),G(.04,.08,.098),G(-.04,.08,.098),c);const ot=[[-.035,0],[.122,.006],[.155,.071],[.128,.122],[.003,.134],[-.035,.095]],dt=(Vt,qt)=>ot.map(([Et,Rt])=>Mt(G(Vt,Rt*(E?1.7:1),Et),qt)),St=dt(-.041,c),Ut=dt(.039,E||K?c:z);Ot([...St,St[0]],[...Ut,Ut[0]]);for(const[Vt,qt]of[[St,u],[Ut,E||K?c:z]]){const Et=Mt(G(Vt===St?-.042:.081,E?.11:.07,.06),qt);for(let Rt=0;Rt<6;Rt++)f.push(Vt[Rt],Vt[(Rt+1)%6],Et)}for(const Vt of[vt,ct]){let ae=function(Bt,ie,he,ze,xe,ve=Et){let we=Mt(Rt(0,Bt,ie),xe),Ge=Mt(Rt(0,he,ze),xe);for(let Ie=1;Ie<=ve;Ie++){const nn=Mt(Rt(Ie,Bt,ie),xe),Oe=Mt(Rt(Ie,he,ze),xe);f.push(we,nn,Oe,we,Oe,Ge),we=nn,Ge=Oe}};const qt=E&&Vt===vt?.257:F,Et=_t?20:12,Rt=(Bt,ie,he)=>[Vt+Math.cos(Bt*Math.PI*2/Et)*ie*qt,qt+Math.sin(Bt*Math.PI*2/Et)*ie*qt,I*he];(!E||Vt===ct)&&ae(1,.004+q,1.13,.006+q,_?$:c,Et/2),ae(1,q-.2,1,q+.02,c),ae(1,q+.02,.66,q+.023,2237224),ae(.66,q+.023,.6,q+.026,h);const me=Mt(Rt(0,0,q+.021),u);let ye=Mt(Rt(0,.6,q+.021),c);for(let Bt=1;Bt<=Et;Bt++){const ie=Mt(Rt(Bt,.6,q+.021),c);f.push(me,ye,ie),ye=ie}const ke=E?6:_?10:k==="santafeMX5"||k==="sportageNQ5"||k==="soulSK3"?5:8;for(let Bt=0;Bt<Et;Bt+=Et/ke)Ft(Rt(Bt,.62,q+.027),Rt(Bt+(ke===5?2.1:1.03),.62,q+.027),Rt(Bt+1.13,.18,q+.033),Rt(Bt-.25,.18,q+.033),h);const de=Mt(Rt(0,0,q+.042),u);for(let Bt=0;Bt<8;Bt++)f.push(de,Mt(Rt(Bt*Et/8,.205,q+.036),h),Mt(Rt((Bt+1)*Et/8,.205,q+.036),h))}}const B=Dt(.012,-V+.105,V-.12,q+.015,.24),Q=Mt([0,.012,0],1053205);for(let I=0;I<8;I++)f.push(Q,Mt(B[I],3356476),Mt(B[(I+1)%8],3356476))}if(!s.length)return null;const m=new _e;m.setAttribute("position",new ue(s,3)),m.setAttribute("color",new ue(a,3)),m.setAttribute("carFinish",new ue(i,1));const x=r.texture(n);m.setAttribute("uv",new ue(n,2)),m.setIndex(f),m.computeVertexNormals();const d=new Be(m,new ea({map:x,vertexColors:!0,roughness:.5,side:yn}));return x&&d.material.addEventListener("dispose",()=>x.dispose()),d.material.onBeforeCompile=g=>{g.vertexShader=`attribute float carFinish; varying float vCarFinish;
`+g.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vCarFinish=carFinish;`),g.fragmentShader=`varying float vCarFinish;
`+g.fragmentShader.replace("#include <map_fragment>",`
      #ifdef USE_MAP
        vec4 vehiclePaint=texture2D(map,vMapUv);
        if(vMapUv.x>0.)diffuseColor*=vehiclePaint;
      #endif
    `).replace("#include <opaque_fragment>",`
      if(vCarFinish>.5){
        vec3 rayCar=normalize(vViewPosition);
        vec3 reflCar=inverseTransformDirection(reflect(-rayCar,normal),viewMatrix);
        float upCar=reflCar.y;
        float edgeCar=pow(1.-clamp(dot(normal,rayCar),0.,1.),3.);
        float horizonCar=1.-smoothstep(.015,.19,abs(upCar-.11));
        float skyCar=smoothstep(.00,.20,upCar);
        vec3 tintCar=mix(vec3(.035,.043,.048),vec3(.35,.49,.64),skyCar);
        tintCar+=horizonCar*vec3(.37,.39,.41);
        float nearCar=1.-smoothstep(24.,62.,length(vViewPosition));
        if(vCarFinish>1.5){
          float cloudCar=smoothstep(.38,.82,sin(reflCar.z*15.+upCar*11.)*.28+sin(reflCar.x*9.-upCar*18.)*.24+.36);
          outgoingLight=outgoingLight*.65+tintCar*(.055+.22*edgeCar+.11*cloudCar)*nearCar+vec3(.004,.006,.009);
        }else{
          outgoingLight=outgoingLight*(.90+.09*skyCar)+tintCar*(.035+.19*edgeCar)*nearCar;
        }
      }
      #include <opaque_fragment>`)},d.name="항공 주차 차량 추정",d.userData.siteBackdrop=!0,d.receiveShadow=!0,d.userData.count=l.length,d.userData.vehicles=l,d}const Me=384;function Bu(t,[e,r]){if(!t?.texture?.image||typeof document>"u")return null;const n=document.createElement("canvas"),{west:s,east:a,south:i,north:f}=t;try{n.width=n.height=Me;const l=n.getContext("2d",{willReadFrequently:!0});return l.drawImage(t.texture.image,192+2*(s-e),192+2*(r-f),2*(a-s),2*(f-i)),{rgba:l.getImageData(0,0,Me,Me).data,e,n:r,at(c,u){const h=Math.floor(192+2*(c-e)),p=Math.floor(192+2*(r-u));return h>=0&&p>=0&&h<Me&&p<Me?4*(p*Me+h):-1}}}catch{return null}finally{n.width=n.height=0}}function Du(t,e,[r,n],[s,a]){if(!t||e.width<4.5||e.width>8||e.lanes||e.oneway||e.paintFlow==="one-way"||e.bridge||e.tunnel||e.ramp||!["minor","residential","unclassified","tertiary"].includes(e.roadClass)||e.service||e.tracktype||e.surface&&!["asphalt","concrete","paved"].includes(e.surface)||Ja(e).lanes||e.highway==="living_street"||e.subclass==="living_street")return!1;const i=Math.hypot(s-r,a-n);if(i<9||i>120)return!1;const f=(s-r)/i,l=(a-n)/i,o=t.rgba,c=u=>u<0||o[u+3]<250?-999:Math.min(o[u],o[u+1])-o[u+2];for(const u of[0,.5,-.5]){let h=0;for(let p=0;p<12;p++){const m=i*(p+.5)/12,x=r+m*f-u*l,d=n+m*l+u*f,g=t.at(x,d),b=t.at(x-l,d+f),v=t.at(x+l,d-f),y=c(b),w=c(v);if(g<0||Math.abs(y)>=24||Math.abs(w)>=24)continue;const A=o[g+1]-Math.max(o[b+1],o[v+1]);if(c(g)<80&&A<30)continue;const k=o[g]-o[g+1];k>=0&&k<62&&c(g)>2*k&&c(g)>Math.max(18,Math.max(y,w)+14)&&o[g]>100&&h++}if(h>=9)return!0}return!1}function Eu(t,e,r,n,s){if(!t)return[];const a=e.parking||[],i=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(d=>["water","field","wood","park","grass","beach"].includes(d.kind)),...e.forestLots||[]],f=e.full?.roads||e.roads,{rgba:l,e:o,n:c}=t,u=[],h=new Uint8Array(Me*Me);for(let d=0;d<h.length;d++){const g=d*4,b=l[g],v=l[g+1],y=l[g+2];if(l[g+3]!==255)continue;const w=Math.max(b,v,y),A=Math.min(b,v,y);A>165&&w-A<36?h[d]=1:w<65&&w-A<25?h[d]=2:A>=120&&w<178&&w-A<23?h[d]=3:y>90&&y-b>35&&y-v>16?h[d]=4:b>110&&b-v>47&&b-y>36&&(h[d]=5)}const p=new Int32Array(h.length);for(let d=0;d<h.length&&u.length<96;d++){if(!h[d])continue;const g=h[d];h[d]=0,p[0]=d;let b=1;for(let nt=0;nt<b;nt++){const ct=p[nt];for(let vt=0;vt<4;vt++){const bt=ct+(vt===0?1:vt===1?-1:vt===2?Me:-Me);h[bt]===g&&Math.abs(bt%Me-ct%Me)<=1&&(p[b++]=bt,h[bt]=0)}}if(b<15||b>45)continue;let v=0,y=0;for(let nt=0;nt<b;nt++)v+=p[nt]%Me,y+=Math.floor(p[nt]/Me);if(v/=b,y/=b,!p.subarray(0,b).includes(Math.round(y)*Me+Math.round(v)))continue;let w=0,A=0,k=0;for(let nt=0;nt<b;nt++){const ct=p[nt]%Me-v,vt=y-Math.floor(p[nt]/Me);w+=ct*ct,A+=vt*vt,k+=ct*vt}const M=Math.atan2(2*k,w-A)/2,S=Math.cos(M),C=Math.sin(M);let z=0,j=0;for(let nt=0;nt<b;nt++){const ct=p[nt]%Me-v,vt=y-Math.floor(p[nt]/Me);z=Math.max(z,Math.abs(S*ct+C*vt)),j=Math.max(j,Math.abs(S*vt-C*ct))}if(z+=.5,j+=.5,z<2.8||z>5.2||j<1.2||j>2.35||z<1.7*j||b<.58*4*z*j)continue;const L=o+(v+.5-192)/2,D=c-(y+.5-192)/2,F=[L,D],H=Math.hypot(L-o,D-c);if(H>88)continue;const T=a.some(nt=>Jt(nt,F,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([ct,vt])=>Jt(nt,[L+ct*S-vt*C,D+ct*C+vt*S],!0)===0));if(!T){if(a.some(ct=>Jt(ct,F,!0)<9)||b<.66*4*z*j)continue;let nt=0;for(const ct of[-3,3])for(const vt of[-.8,0,.8]){const bt=t.at(L+ct*S-vt*C,D+ct*C+vt*S),ft=Math.max(l[bt],l[bt+1],l[bt+2]),Lt=Math.min(l[bt],l[bt+1],l[bt+2]);bt>=0&&l[bt+3]===255&&Lt>42&&ft<162&&ft-Lt<30&&nt++}if(nt<4)continue}const E=nt=>Array.from(p.subarray(0,b),ct=>l[4*ct+nt]).sort((ct,vt)=>ct-vt)[b>>1],K=[E(0),E(1),E(2)];if(g!==1){let nt=0;for(const ct of[-1,1])for(const vt of[-1,0,1]){const bt=ct*(j*.5+.55),ft=t.at(L+vt*S-bt*C,D+vt*C+bt*S);if(ft<0||l[ft+3]!==255)continue;const Lt=K[1]-l[ft+1];(g===2?Lt<-34:g===3?Lt>32:Math.max(...K.map((xt,et)=>Math.abs(xt-l[ft+et])))>44)&&nt++}if(nt<5)continue}const[_,V]=r(F),[q,it]=r([L+S,D+C]);Math.abs(_)<n/2+3&&Math.abs(V)<s/2+3||i.some(nt=>nt.points?.length&&Jt(nt,F,!0)<6.25)||f.some(nt=>Jt(nt,F,!1)<((nt.width||5)/2+2.5)**2)||u.push({x:_,z:V,c:q-_,s:it-V,dist:H,mapped:T,roof:K,length:z,width:j,seed:Math.imul(Math.round(L*2),73856093)^Math.imul(Math.round(D*2),19349663)})}const m=[],x=new Set;for(const d of u){let g,b;for(const v of u){if(d.mapped!==v.mapped)continue;const y=v.x-d.x,w=v.z-d.z,A=Math.abs(w*d.c-y*d.s);A<2.1||A>3.8||Math.abs(y*d.c+w*d.s)>1.1||Math.abs(d.c*v.s-d.s*v.c)>.22||(w*d.c-y*d.s<0?g=v:b=v)}(d.mapped&&(g||b)||g&&b)&&(x.add(d),g&&x.add(g),b&&x.add(b))}for(const d of[...x].sort((g,b)=>g.dist-b.dist))if(m.some(g=>Math.abs((g.x-d.x)*d.c+(g.z-d.z)*d.s)<4.7&&Math.abs((g.z-d.z)*d.c-(g.x-d.x)*d.s)<2.1)||m.push(d),m.length===24)break;return m}function _u(t,e,r,n,s){return!n||s||!t.official||t.industrial===!1||t.building||t.holes?.length||t.landmark||t.sign||t.size||t.residential||t.levels||t.housingFloors||t.roofEvidence||t.registryHeight||t.explicitHeight||t.estimated!==!0||t.floors!==1||t.height!==3||t.useGroup&&t.useGroup!=="unknown"||e<240||r<17||e/r<6?0:gi(e,r>=30||e>=420?"warehouse":"factory")}function Nu(t,e,r,n,s){const a=(o,c)=>-t(o,c);a.connected=!0;let i=-1/0,f=1/0;for(const o of e)for(let c=0;c<o.length;c++){const u=o.at(c-1),h=o[c];i=Math.max(i,-Ko(a,...u,...h)),s&&(f=Math.min(f,Ko(t,...u,...h)))}const l=s?Math.min(r,Math.max(f+.32,i-n+Math.min(2.4,n*.35))):r;return Math.max(l,i-n+.23)}function Vu(t,e,r){return!t.estimated||t.registryHeight||t.explicitHeight||t.size||t.roofEvidence||t.levels||t.housingFloors||t.residential||t.holes?.length||t.landmark||t.sign||t.industrial===!1||t.building||t.useGroup&&t.useGroup!=="unknown"?e:!t.official&&!t.floors&&r>=4e3&&e===8?gi(r,"warehouse"):t.official?t.floors===2&&e===6&&r>=420?7.5:t.floors!==1||e!==3?e:r<100?4:r<400?5.5:7:e}const le=200;function Hu(t){if(t.length<180||t.length>2800||t.some(d=>d%le===0||d%le===le-1||d<le||d>=le*(le-1)))return null;let e;for(let d=0;d<90;d+=2){const g=d*Math.PI/180,b=Math.cos(g),v=Math.sin(g);let y=1/0,w=-1/0,A=1/0,k=-1/0;for(const z of t){const j=z%le+.5,L=Math.floor(z/le)+.5,D=j*b+L*v,F=L*b-j*v;y=Math.min(y,D),w=Math.max(w,D),A=Math.min(A,F),k=Math.max(k,F)}const M=w-y+1,S=k-A+1,C=M*S;(!e||C<e.area)&&(e={c:b,s:v,w:M,d:S,area:C,u:(y+w)/2,v:(A+k)/2})}if(t.length<e.area*.7||Math.min(e.w,e.d)<9||Math.max(e.w,e.d)>75)return null;const{w:r,d:n,c:s,s:a,u:i,v:f}=e,l=new Uint16Array(Math.ceil(r)),o=new Uint16Array(Math.ceil(n));for(const d of t){const g=d%le+.5,b=Math.floor(d/le)+.5;l[Math.floor(g*s+b*a-i+r/2)]++,o[Math.floor(b*s-g*a-f+n/2)]++}function c(d,g){let b=0,v=d.length;for(;b<v&&d[b]<g*.55;)b++;for(;v>b&&d[v-1]<g*.55;)v--;return[b,v]}const[u,h]=c(l,n),[p,m]=c(o,r);if(h-u<9||m-p<9||(h-u)*(m-p)<170)return null;let x=0;e.u+=(u+h-r)/2,e.v+=(p+m-n)/2,e.w=h-u,e.d=m-p;for(const d of t){const g=d%le+.5,b=Math.floor(d/le)+.5;Math.abs(g*s+b*a-e.u)<=e.w/2&&Math.abs(b*s-g*a-e.v)<=e.d/2&&x++}return x<.89*e.w*e.d||x<.9*t.length?null:e}function Tu(t,e=[0,0]){if(t?.length!==4*le*le)return[];const r=new Uint8Array(le*le),n=[];for(let s=0;s<r.length;s++){const a=s*4,i=t[a],f=t[a+1],l=t[a+2];t[a+3]===255&&i>=122&&f>=135&&l>=135&&f>=i-8&&l>=f-12&&l-i<65&&(r[s]=1)}for(let s=0;s<r.length;s++){let m=function(y,w){const[A,k]=p(y,w);if(A<0||k<0||A>=le||k>=le)return NaN;const M=(Math.floor(k)*le+Math.floor(A))*4;return t[M+3]===255?(t[M]+t[M+1]+t[M+2])/3:NaN};if(!r[s])continue;r[s]=0;const a=[s];for(let y=0;y<a.length;y++){const w=a[y];for(const A of[w-le,w+le,w-1,w+1])!r[A]||Math.abs(w%le-A%le)>1||(r[A]=0,a.push(A))}const i=Hu(a);if(!i)continue;const{c:f,s:l,w:o,d:c,u,v:h}=i,p=(y,w)=>[(u+y)*f-(h+w)*l,(u+y)*l+(h+w)*f];let x=0,d=0;for(const y of[-1,1])for(const w of[!0,!1]){let A=0,k=0;for(let M=-5;M<=5;M++){const S=j=>w?m(y*(o/2+j),c*M/13):m(o*M/13,y*(c/2+j)),C=S(-2),z=S(2);C-z>30&&A++,z<90&&C-z>55&&k++}A>=8&&x++,k>=7&&d++}if(x<3||!d)continue;const g=(y,w)=>{const[A,k]=p(y,w);return[e[0]+A-le/2,e[1]+le/2-k]},b=(o-1)/2,v=(c-1)/2;n.push({area:a.length,points:[g(-b,-v),g(b,-v),g(b,v),g(-b,v)],c:f,s:l,l:b,h:v,centre:g(0,0)})}return n}function Wu(t,e,r){const n=[],s=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...e.parking||[],...e.forestLots||[]];for(const{area:a,points:i,c:f,s:l,l:o,h:c,centre:[u,h]}of t){if(Math.hypot(u-r[0],h-r[1])>85||4*o*c<180||!e.buildings.some(d=>d.industrial===!0&&d.points?.length&&Jt(d,[u,h],!0)<6400))continue;const p=([d,g])=>[(d-u)*f-(g-h)*l,(d-u)*l+(g-h)*f];if(s.some(d=>d.points?.length&&Xn(d.points.map(p),o*2,c*2))||(e.full?.roads||e.roads).some(d=>{const g=Vo(d)+.5;return d.points.some((b,v)=>v&&ta(p(d.points[v-1]),p(b),o+g,c+g))}))continue;const m=Er(i,[],a);if(m<=3)continue;const x={points:i,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:m,floors:1};if(n.push(x),s.push(x),n.length===3)break}return n}function Gu(t,e,r){if(!t?.texture?.image||typeof document>"u"||!e.buildings.some(s=>s.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=le;const s=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:i,east:f,south:l}=t;s.drawImage(t.texture.image,a-r[0]+le/2,r[1]-i+le/2,f-a,i-l);const o=Tu(s.getImageData(0,0,le,le).data,r);return Wu(o,e,r)}catch{return[]}finally{n.width=n.height=0}}function Ts(t){const e=t.points.map(n=>n[0]),r=t.points.map(n=>n[1]);return{block:t,x0:Math.min(...e),x1:Math.max(...e),y0:Math.min(...r),y1:Math.max(...r),area:Math.abs(We(t.points))/2}}function Ou(t,e){const r=t.filter(s=>s.publicData&&s.useGroup==="factory"&&s.explicitHeight&&s.height>0&&s.floors>0&&!s.holes?.length&&s.points?.length>=3).map(Ts),n=new Set;if(!r.length)return n;for(const s of t){if(!s.publicData||s.useGroup!=="unknown"||!s.estimated||s.explicitHeight||s.registryHeight||s.landmark||s.sign||s.holes?.length||!s.points||s.points.length<3||s.height!==3*s.floors)continue;const a=Ts(s);if(!(a.area>0))continue;let i=null;for(const f of r){if(s.floors!==f.block.floors||s.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const l=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(l<.65*o))try{const u=go.intersection([s.points],[f.block.points]).reduce((h,[p,...m])=>h+Math.abs(We(p))/2-m.reduce((x,d)=>x+Math.abs(We(d))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(i){i=null;break}i=f.block}catch{i=null;break}}i&&e(i)&&n.add(s)}return n}function Oi(t,e,r,n=!1){if(t.length!==4||![3,4,5,9,10,11].includes(e))return null;const s=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=t.map((u,h)=>s(u,t[(h+1)%4]));if(Math.min(...a)<3)return null;const i=n&&e===10,f=i?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(i&&a[u]>1.25*a[(u+2)%4])return null;const[h,p]=t[u],m=t[(u+1)%4],x=t[(u+3)%4];if(Math.abs((m[0]-h)*(x[0]-h)+(m[1]-p)*(x[1]-p))>f*a[u]*a[(u+3)%4])return null}const l=a[0]<a[1]?0:1,o=e===3?1.65:e===9?2.5:e===10?1.35:e===11?2.25:2.8,c=e===3?.21:e===9?.24:e===10?.15:e===11?.14:.075;return{i:l,rise:Math.min(o,r*(e>=9?.3:.28),a[l]*c)}}function zo(t,e,r){let n=!1;for(let s=0,a=t.length-1;s<t.length;a=s++){const[i,f]=t[s],[l,o]=t[a];f>r!=o>r&&e<(l-i)*(r-f)/(o-f)+i&&(n=!n)}return n}function qu(t,e,r,n){const s=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[t,Math.max(0,Math.min(255,e-s)),Math.max(0,Math.min(255,r-(s-a)))]}function ka(t){if(!t.length)return 0;const e=t.slice().sort((n,s)=>n-s),r=e.length>>1;return e.length%2?e[r]:(e[r-1]+e[r])/2}function Ws(t){if(t.length<5)return t;const e=t.map(s=>s.l).sort((s,a)=>s-a),r=e[Math.floor(e.length*.2)],n=t.filter(s=>s.l>=r);return n.length>=5?n:t}function Gs(t){return new te().setRGB(ka(t.map(e=>e.r))/255,ka(t.map(e=>e.g))/255,ka(t.map(e=>e.b))/255,"srgb")}function Qu(t,e,r,n,s){if(!zo(t,r,n)||e.some(a=>zo(a,r,n)))return 0;if(!(s>0))return 2;for(const[a,i]of[[s,0],[-s,0],[0,s],[0,-s]])if(!zo(t,r+a,n+i)||e.some(f=>zo(f,r+a,n+i)))return 1;return 2}function Zu({points:t,holes:e=[]},r,n=[0,0]){let s=1/0,a=-1/0,i=1/0,f=-1/0;for(const[M,S]of t)s=Math.min(s,M),a=Math.max(a,M),i=Math.min(i,S),f=Math.max(f,S);const l=Math.min(Math.max(a-s,0),Math.max(f-i,0)),o=Math.min(1.2,Math.max(.35,l*.12)),c=[],u=[],h=[];let p=0,m=0,x=0,d=0,g=0,b=0,v=0,y=0,w;for(let M=1;M<8;M++)for(let S=1;S<8;S++){const C=s+(a-s)*M/8,z=i+(f-i)*S/8,j=Qu(t,e,C,z,o);if(!j)continue;p++;const L=M>=3&&M<=5&&S>=3&&S<=5;L&&m++;const D=r(C,z);if(!D)continue;const[F,H,T]=qu(D[0],D[1],D[2],n),E={r:F,g:H,b:T,l:.2126*F+.7152*H+.0722*T};if(H>F*1.2&&H>T*1.2){L&&x++,d++,g+=F,b+=H,v+=T,y+=F*F+H*H+T*T,h.push(E),ArrayBuffer.isView(D)&&(w??=new Map,w.has(D.buffer)||w.set(D.buffer,new Set),w.get(D.buffer).add(D.byteOffset));continue}(j===2?c:u).push(E)}if(d>=16&&d>=.82*p&&m>=4&&x>=.75*m&&(!w||[...w.values()].some(M=>M.size>=12))){const M=g/d,S=b/d,C=v/d;if(y/d-M*M-S*S-C*C<=432)return Gs(Ws(h))}const A=c.length>=5?c:c.concat(u),k=Ws(A);return k.length<5?null:Gs(k)}function Os(t){if(!t)return null;try{return Xu(t)}catch{return null}}function Xu({texture:t,west:e,east:r,north:n,south:s}){const a=document.createElement("canvas");a.width=a.height=512;const i=a.getContext("2d",{willReadFrequently:!0});i.drawImage(t.image,0,0,512,512);const f=i.getImageData(0,0,512,512).data;return a.width=a.height=0,(l,o)=>{const c=Math.floor((l-e)*512/(r-e)),u=Math.floor((n-o)*512/(n-s)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function Yu(t,e,r=[0,0]){let n;if(e){const s=Os(e.near),a=Os(e.far);(s||a)&&(n=(i,f)=>s?.(i,f)??a?.(i,f))}for(const s of t){if(s.far)continue;const a=s.mesh.geometry.attributes.color;for(const i of s.parts){if(!i.roof)continue;const{block:f,end:l,original:o}=i.roof,c=n&&Zu(f,n,r),u=c?o.clone().lerp(c,.87):o;for(let h=i.start;h<l;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function Ku([t,e,r,n],s,a,i){const f=(m,x)=>Math.hypot(x[0]-m[0],x[2]-m[2]),l=(f(t,e)+f(n,r))/2,o=Math.min(8,Math.max(1,Math.round(l/7))),c=Math.max(1,Math.round((f(t,n)+f(e,r))/3)),u=8,h=(m,x,d,g,b)=>[m[0]+d*(x[0]-m[0]),m[1]+g,m[2]+d*(x[2]-m[2]),b,d*o,-3,m[6]],p=[];for(let m=0;m<o;m++){const x=(m+.5)/o,d=h(t,e,x,0,0),g=h(n,r,x,0,c);let b,v;for(let y=0;y<=u;y++){const w=(m+y/u)/o,A=s*(1-(2*y/u-1)**2),k=h(t,e,w,A,0),M=h(n,r,w,A,c);y&&(a(b,k,M,v),p.push([b,d,k],[v,M,g])),b=k,v=M}}i(p)}function $u(t,e,r,n){const s=[],a=new Set;if(!e?.length)return a;for(const i of t){const f=i.points;if(!i.roofFallback||i.roof!=="flat"||!i.estimated||i.useGroup!=="unknown"||i.registryHeight||i.explicitHeight||i.height>4||f?.length!==4||n?.has(i))continue;const l=Oi(f,Gt.greenhouse,i.height,!0);if(!l)continue;const[o,c]=f[l.i],[u,h]=f[(l.i+1)%4],[p,m]=f[(l.i+3)%4],[x,d]=f[(l.i+2)%4],g=(Math.hypot(u-o,h-c)+Math.hypot(x-p,d-m))/2,b=(p-o+x-u)/2,v=(m-c+d-h)/2,y=Math.hypot(b,v);if(g<4||g>10||y<16||y<2.8*g||r?.some(k=>f.some(M=>Jt(k,M,!0)===0))||Ci(i,i.height,e)!==Gt.barn)continue;const[w,A]=f.reduce(([k,M],[S,C])=>[k+S/4,M+C/4],[0,0]);s.push({block:i,cx:w,cy:A,w:g,l:y,dx:b/y,dy:v/y})}for(const i of s){let f,l;for(const o of s){if(o===i||Math.abs(i.dx*o.dy-i.dy*o.dx)>.09||Math.abs(o.w-i.w)>.2*i.w||Math.abs(o.l-i.l)>.15*i.l)continue;const c=o.cx-i.cx,u=o.cy-i.cy,h=c*i.dy-u*i.dx,p=Math.abs(h)-(o.w+i.w)/2;p<-.1||p>4||Math.abs(c*i.dx+u*i.dy)>.15*i.l||(h<0?f=o:l=o)}if(f&&l)for(const o of[f,i,l])a.add(o.block)}return a}function Ju(t,e){let r=1/0,n;for(let s=0;s<t.length;s++){const a=t.at(s-1),i=t[s],f=i[0]-a[0],l=i[1]-a[1],o=Math.hypot(f,l);if(o<3)continue;const c=-l/o,u=f/o,h=(a[0]+i[0])/2,p=(a[1]+i[1])/2,m=x=>{x<r&&(r=x,n={a,b:i,i:s,x:h,z:p,nx:c,nz:u,width:o})};m(200-Math.min(o,100));for(const[x,d,g,b,v]of e){if(Math.abs(h-x)>80+Math.abs(g)||Math.abs(p-d)>80+Math.abs(b))continue;const y=Math.min(1,Math.max(0,((h-x)*g+(p-d)*b)*v)),w=x+y*g-h,A=d+y*b-p,k=Math.hypot(w,A),M=(c*w+u*A)/k;k<70&&M>.45&&m(k+14*(1-M)-Math.min(20,o)*.28)}}return n}function t0(t,e){const r=[];for(const n of t){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const s=n.points.map(e);for(let a=1;a<s.length;a++){const[i,f]=s[a-1],l=s[a][0]-i,o=s[a][1]-f,c=l*l+o*o;if(c>.01&&r.push([i,f,l,o,1/c]),r.length>=1200)return r}}return r}const Fe=[255,255,255],Lo=[32,34,39],qs=[102,46,145],e0=[155,203,58],Fn=[11,66,130],gn=[255,194,23],n0=[0,109,86],Aa=[203,39,47],o0=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Fe,qs,1.05,[[0,.16,qs],[.84,.16,e0]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Fe,1.02,[[0,.1,Fn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Fe,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,n0],[.67,.26,Aa]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Lo,gn,1,[[.89,.11,gn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,gn,Fn,1.08,[[0,.15,Fn],[.85,.15,Fn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Aa,Fe,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,gn,Fe,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Fn,Fe,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Lo,gn,1,[[.86,.14,gn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Fe,1,[[.88,.12,Aa]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Lo,gn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Lo,Fe,1.08,[[.93,.07,gn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Fe,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Fe,1.12,[[0,.12,gn]],"left"],["bank",/^신한은행/,[18,75,173],Fe,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Fe,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Fe,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Fe,Fn,1,[[0,.085,Fn]],"center"]],Qs=t=>"rgb("+t.join(",")+")";function a0(t,e){for(const[r,n,s,a,i,f,l]of o0){if(e!==r&&!(e==="store"&&r==="convenience"))continue;const o=n.exec(t);if(!o)continue;const c=t.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:s,letter:a,height:i,stripes:f,layout:l}}}function s0(t,e,r,n){const{title:s,branch:a,board:i,letter:f,stripes:l,layout:o}=e,c=(x,d,g,b,v)=>{t.fillStyle=Qs(x),t.fillRect(d,g,b,v)};c(i,0,0,r,n);for(const[x,d,g]of l)c(g,0,n*x,r,n*d);const u=o==="left",h=o==="plate",p=a?.54:h?.79:.84,m=u?r*.08:a?r*.36:r*.5;h&&c(Fe,.08*r,0,.84*r,n),t.textAlign=u?"left":"center",t.font="bold "+.68*n+"px sans-serif",t.fillStyle=Qs(f),t.fillText(s,m,n*.51,r*p),a&&(t.font="bold "+.34*n+"px sans-serif",t.textAlign="right",t.fillText(a,r*.89,n*.54,r*.245))}function Zs(t){return/pharmacy|약국/.test(t)?"#3a1716":/bank|은행/.test(t)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(t)?"#173326":/convenience|supermarket|편의점|마트/.test(t)?"#4a5162":/cafe|restaurant|카페|음식/.test(t)?"#3a2614":"#1c2028"}function i0({a:t,b:e,nx:r,nz:n,height:s,levels:a,base:i=0,owner:f,shops:l,project:o},c){const u=Math.hypot(e[0]-t[0],e[1]-t[1]),h=s/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const p=new Map;for(const m of l){const{name:x,kind:d,floor:g=1}=m;if(!Number.isInteger(g)||g<1||g>a||typeof x!="string"||!x.trim())continue;p.has(g)||p.set(g,new Map);let b=1/0;if(o&&m.point?.every(Number.isFinite)){const[v,y]=o(m.point);b=(v-t[0])*n-(y-t[1])*r}p.get(g).set(x,{name:x,kind:d,along:b})}for(const[m,x]of p){const d=m>1,g=.86*u/x.size;let b=0;const v=[...x.values()];o&&v.sort((y,w)=>y.along-w.along||y.name.localeCompare(w.name,"ko"));for(const{name:y,kind:w}of v){const A=d?null:a0(y,w),k=d?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,A?.height??.28*h)),M=i+(d?(m-.46)*h:Math.min(h-.19-k/2,.81*h)),S=.07+.86*(b+++.5)/x.size;c.push({profile:A,owner:f,name:y,kind:w,glass:d,nx:r,nz:n,y:M,h:k,w:g*.96,x:t[0]+(e[0]-t[0])*S+r*.065,z:t[1]+(e[1]-t[1])*S+n*.065})}}}function r0(t,{profile:e,name:r,kind:n,glass:s,w:a,h:i},f,l,o,c){if(t.save(),t.translate(f,l),t.scale(o/a,c/i),e){s0(t,e,a,i),t.restore();return}const u=!s&&/pharmacy|약국/.test(n)&&a>2*i?i:0;s||(t.fillStyle=Zs(n),t.fillRect(0,0,a,i),t.fillStyle="#ffffff25",t.fillRect(0,0,a,.06*i),u&&(t.fillStyle="#f6f5f2",t.fillRect(0,0,u,i),t.font="bold "+.75*i+"px sans-serif",t.fillStyle=Zs(n),t.fillText("약",u/2,i/2)));const h=(a-u)*.89,p=(a+u)/2;t.font="bold "+.68*i+"px sans-serif",t.fillStyle="#ffffff",s&&(t.lineWidth=i*.075,t.strokeStyle="#14171d",t.lineJoin="round",t.strokeText(r,p,i/2,h)),t.fillText(r,p,i/2,h),t.restore()}const Po=()=>{};function l0(t,e){if(!globalThis.document||!e?.length)return Po;const r=[];for(const v of e)v.shops?.length&&i0(v,r);if(!r.length)return Po;const n=document.createElement("canvas"),s=Math.ceil(Math.sqrt(r.length/6)),a=Math.ceil(r.length/s),i=Math.min(768,Math.floor(2048/s)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Po;n.width=s*i,n.height=a*f;const l=n.getContext("2d");if(!l)return Po;l.textAlign="center",l.textBaseline="middle";const o=[],c=[],u=[];r.forEach((v,y)=>{const{x:w,y:A,z:k,nx:M,nz:S,w:C,h:z}=v,j=y%s*i+3,L=Math.floor(y/s)*f+3;r0(l,v,j,L,i-6,f-6);for(const[F,H]of[[0,0],[1,0],[1,1],[0,1]]){const T=(F-.5)*C;o.push(w+S*T,A+(H-.5)*z,k-M*T),c.push((j+(t.scale.x<0?1-F:F)*(i-6))/n.width,1-(L+(1-H)*(f-6))/n.height)}const D=y*4;u.push(D,D+1,D+2,D,D+2,D+3)});const h=new _e;h.setAttribute("position",new ue(o,3)),h.setAttribute("uv",new ue(c,2)),h.setIndex(u);const p=new uo(n);p.colorSpace=mo,p.anisotropy=4;const m=new Za({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),x=new Be(h,m);x.name="지도 상호 · 간판과 유리 글자",x.userData.siteBackdrop=x.userData.__noGtao=!0,t.add(x);let d=!1;function g(){if(d)return;let v=0;const y=h.index;for(let w=0;w<r.length;w++)r[w].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(w*6,w*6+6),v),v+=6);y.needsUpdate=!0,h.setDrawRange(0,v),x.visible=v>0}g();function b(){d||(d=!0,t.remove(x),h.dispose(),m.dispose(),p.dispose())}return b.sync=g,b}function c0(t,e,r,n,s,a,i){const f=s-r,l=i-n;let[o,c]=t.at(-1);for(const[u,h]of t){const p=u-o,m=h-c,x=f*m-l*p;if(Math.abs(x)>1e-8){const d=((o-r)*m-(c-n)*p)/x;if(d>0&&d<1&&1.2+d*(a-1.2)<e+.25){const g=((o-r)*l-(c-n)*f)/x;if(g>=0&&g<=1)return!0}}o=u,c=h}return!1}function Xs({mesh:t,parts:e},r,n,s,a,i){let f=!1,l=0;for(const h of e){const p=i||!r.some(([m,x])=>h.rings.some(d=>c0(d,h.H,m,x,n,s,a)));p&&l++,h.mesh.visible!==p&&(h.mesh.visible=p,f=!0)}if(!f)return!1;if(t.visible=l>0,!l)return!0;const o=t.geometry;if(l===e.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,p=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new $n(p,1).setUsage(jr))}const c=o.index;let u=0;for(const h of e)if(h.mesh.visible)for(let p=h.start;p<h.end;p++)c.array[u++]=p;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const Ys=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function f0(t){const e=new Map,r=[];function n(s,a,i){const f=s,l=a==="ipark2021";if(e.has(f))return e.get(f);const o=document.createElement("canvas"),c=a==="raemian2021"?384:128;o.width=l?c:512,o.height=l?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),l&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(s).width));u.font="bold "+h+"px sans-serif",u.fillText(s,0,0);const p=new uo(o);p.colorSpace=mo,p.anisotropy=4;const m=new Za({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(e.set(f,m),Ys.has(a)&&globalThis.Image){const x=new Image;x.onload=()=>{if(!e.has(f))return;const d=a==="ipark2021"?500/x.naturalWidth:1.14,g=x.naturalWidth*d,b=x.naturalHeight*d;if(u.clearRect(-256,-c/2,512,c),u.drawImage(x,-g/2,-b/2,g,b),l){const v=i?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";m.customProgramCacheKey=()=>v,m.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},m.needsUpdate=!0}m.userData.mark=a,p.needsUpdate=!0,t?.()},x.src=Ys.get(a),m.addEventListener("dispose",()=>{x.onload=null})}return m}return{add(s,a,i,f,l,o,c,u,h){if(!globalThis.document||!i)return;const p=Math.hypot(o,c);if(Yo(p)<6)return;const m=h?.mark,x=n(i,m,h?.inverse);if(!x)return;const d=m==="ipark2021"?4:m==="raemian2021"?.75:.25,g=.5+(h?.stripe??.24)*.5,b=u*(h?.signHeight??.78),v=Math.min(p*(2-2*g-.09),d===4?2.3:m?7.6:9.6,(u-b-.55)*2/d);if(v<=0)return;const y=new Be(new Yn(v,v*d),x);y.name="단지 외벽 · "+i,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*g-c*.07/p,b+(a.base||0),l+c*g+o*.07/p),y.rotation.y=-Math.atan2(c,o),y.scale.x=-1,r.push({owner:a,mesh:y}),s.add(y)},show(s){for(const{mesh:a,owner:i}of r)a.visible=i.mesh.visible;for(const a of e.values())a.opacity=s?.48:.95},dispose(){for(const s of e.values())s.map.dispose(),s.dispose();e.clear()}}}const u0=900,jo=.72,Ks=12;function h0(t){const e=t.length,r=t.map(([f,l],o)=>{const[c,u]=t[(o+1)%e],h=Math.hypot(c-f,u-l);return{x:f,z:l,l:h,dx:(c-f)/h,dz:(u-l)/h}});let n=1/0,s=1;const a=[];for(let f=0;f<e;f++){const l=r.at(f-1),o=r[f],c=1+l.dx*o.dx+l.dz*o.dz;if(c<.22)return null;const u=(l.dz+o.dz)/c,h=-(l.dx+o.dx)/c;s=Math.max(s,Math.hypot(u,h)),a.push([u,h]);for(const p of r){if(p===l||p===o)continue;const m=o.x-p.x,x=o.z-p.z,d=Math.max(0,Math.min(p.l,m*p.dx+x*p.dz));n=Math.min(n,Math.hypot(m-d*p.dx,x-d*p.dz))}}const i=Math.min(.26,.41*n/s);return i>=.075?{edges:r,inner:a.map(([f,l],o)=>[r[o].x+i*f,r[o].z+i*l])}:null}function d0(t){const e=t.reduce((i,f)=>i+f.x,0)/t.length,r=t.reduce((i,f)=>i+f.z,0)/t.length;let n=null,s=-1/0;function a(i,f){let l=!1,o=1/0;for(const u of t){const h=i-u.x,p=f-u.z,m=Math.max(0,Math.min(u.l,h*u.dx+p*u.dz));o=Math.min(o,Math.hypot(h-m*u.dx,p-m*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<p*u.dx/u.dz&&(l=!l)}const c=Math.min(o,6)-.06*Math.hypot(i-e,f-r);l&&o>4.16&&c>s+1e-6&&(s=c,n=[i,f])}a(e,r);for(const i of t)i.l>7&&a(i.x+i.dx*i.l/2+i.dz*4.6,i.z+i.dz*i.l/2-i.dx*4.6);return n}function p0({ring:t,H:e,U:r,V:n,shell:s,roof:a,quad:i,budget:f}){const l=t.length,o=2*l;if(l>36||o>f)return null;const c=h0(t);if(!c)return null;const{inner:u,edges:h}=c,p=a.clone().multiplyScalar(.52),m=s.clone().multiplyScalar(1.09),x=([M,S])=>{const C=M-t[0][0],z=S-t[0][1];return[M,e+jo,S,(C*r+z*n)/4,(-C*n+z*r)/4,-1]},d=([M,S],C)=>[M,e+C,S];for(let M=0,S=l-1;M<l;S=M++)i(x(t[S]),x(t[M]),x(u[M]),x(u[S]),m),i(d(u[M],0),d(u[S],0),d(u[S],jo),d(u[M],jo),p);const g={rise:jo,quads:o};if(e<24||f-o<Ks)return g;const b=d0(h);if(!b)return g;const v=(M,S,C,z=!1)=>[b[0]+M*r-S*n,e+C,b[1]+M*n+S*r,M/3,S/3,z?-1:0],y=(M,S,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([z,j])=>v(z*(2.45+S),j*(1.65+S),M,C)),w=y(.035,0),A=y(1.93,0),k=y(2.12,.09);i(...y(.035,.29),p);for(let M=0,S=3;M<4;S=M++)i(w[S],w[M],A[M],A[S],s),i(A[S],A[M],k[M],k[S],p);i(...y(2.12,.09,!0),m);for(const M of[-1.68,1.68])i(v(-1.5,M,.93),v(-.1,M,.93),v(-.1,M,1.52),v(-1.5,M,1.52),p);return g.quads+=Ks,g}const qi=new Set(["trunk","primary","secondary","tertiary"]),m0=new Set(["minor","residential","unclassified","service"]),g0=new Set(["minor","residential","unclassified"]),x0=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),v0=new Set(["school","university","college","kindergarten","civic","government","public"]),b0=new Set(["school","kindergarten","hospital","civic"]),y0=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,sa=t=>Array.isArray(t)&&Number.isFinite(t[0])&&Number.isFinite(t[1]),vn=t=>!!t&&t!=="no"&&t!=="0",ia=t=>vn(t.bridge)||vn(t.tunnel)||t.brunnel==="bridge"||t.brunnel==="tunnel"||t.location==="underground"||t.layer!=null&&Number(t.layer)!==0;function w0(t){const e=qi.has(t.roadClass)&&t.roadClass!=="trunk"||t.roadClass==="trunk"&&!vn(t.motorroad);return(e||m0.has(t.roadClass))&&!vn(t.ramp)&&!vn(t.motorroad)&&!ia(t)&&!/^grade[2-5]$/.test(t.tracktype)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40&&(t.surface==="asphalt"||e&&t.width>=6&&(!t.surface||t.surface==="paved"))}function $s(t){return!t?.roadClass||vn(t.ramp)||vn(t.motorroad)||ia(t)||!(Number.isFinite(t.width)&&t.width>=5.5&&t.width<=40)||!qi.has(t.roadClass)&&!g0.has(t.roadClass)?!1:Ja(t).centerline}function M0(t){return x0.has(t?.roadClass)&&!vn(t.ramp)&&!vn(t.motorroad)&&!ia(t)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40}function S0(t,e){const r=t?.points;if(![1,2,3].includes(t?.kind)||ia(t)||!Array.isArray(r)||r.length<2||r.length>48||!r.every(sa))return;const n=r.map(e),[s,a]=n[0],[i,f]=n.at(-1),l=Math.hypot(i-s,f-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(i-s)/l,c=(f-a)/l;let u=0;for(const[h,p]of n){const m=(h-s)*o+(p-a)*c;if(m<u-.06||Math.abs((h-s)*c-(p-a)*o)>.62)return;u=m}return{x:s,z:a,dx:o,dz:c,length:l,kind:t.kind,half:t.kind===3?2.5:1.7}}function Oa(t,e,r=w0){const n=[];for(const s of t.roads){if(!s||!r(s)||!Array.isArray(s.points)||s.points.length<2)continue;if(n.length+s.points.length>6144)return[];if(!s.points.every(sa))continue;const a=s.points.map(e),i=s.width/2,f=Ui(a,i+.45),l=[];let o=0;for(let c=1;c<a.length;c++){const[u,h]=a[c-1],[p,m]=a[c],x=Math.hypot(p-u,m-h);if(!Number.isFinite(x)||x<.01)continue;const d=(p-u)/x,g=(m-h)/x,b={x:u,z:h,dx:d,dz:g,len:x,start:o,r:i,line:s,edges:l,p:f[c-1],q:f[c]};l.push(b),n.push(b),o+=x}}return n}function k0(t,e){const r=[];for(const n of e){const s=n.dz*t.dx-n.dx*t.dz;if(Math.abs(s)<.86)continue;const a=t.x-n.x,i=t.z-n.z,f=(i*t.dx-a*t.dz)/s;if(f<-.001||f>n.len+.001)continue;const l=(i*n.dx-a*n.dz)/s,o=l*Math.abs(s),c=(t.length-l)*Math.abs(s);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(r.some(x=>x.e.line===n.line&&Math.abs(x.at-u)<.01))continue;if(r.length>=4)return[];const h=n.r-.42,p=-Math.min(h,(s>0?o:c)-.12),m=Math.min(h,(s>0?c:o)-.12);m-p<2||r.push({e:n,at:u,s:l,lo:p,hi:m,skew:(n.dx*t.dx+n.dz*t.dz)/s})}return r.sort((n,s)=>n.s-s.s),r.some((n,s)=>s&&n.s-r[s-1].s<n.e.r+r[s-1].e.r-.1)?[]:r}function Qi(t,{e,at:r,lo:n,hi:s,skew:a},i,f,l){const o=Math.min(t.half,e.r*.88),c=t.kind===1?[[-o,-o+.14],[o-.14,o]]:t.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=t.kind===1?1:Math.max(3,Math.round((s-n)/.92)),h=(s-n)/u,p=t.kind===1?0:.245*h,m=[];let x=1/0,d=-1/0;for(let g=0;g<u;g++){const b=n+g*h+p,v=n+(g+1)*h-p,y=r+(b+v)*a*.5,w=t.kind===1?(v-b)*a*.5:0;for(const[A,k]of c){const M=y+A,S=y+k,C=M-Math.abs(w),z=S+Math.abs(w);if(x=Math.min(x,C),d=Math.max(d,z),C<0||z>e.edges.at(-1).start+e.edges.at(-1).len)return;for(const j of e.edges){if(j.start>=z)break;if(j.start+j.len<=C)continue;if(j.dx*e.dx+j.dz*e.dz<.955||m.length>=l)return;const L=(F,H)=>{const T=Math.min(1,Math.max(0,(F-j.start)/j.len)),E=(j.p?.[0]??j.dz)*(1-T)+(j.q?.[0]??j.dz)*T,K=(j.p?.[1]??-j.dx)*(1-T)+(j.q?.[1]??-j.dx)*T;return[j.x+j.dx*j.len*T+H*E,.132,j.z+j.dz*j.len*T+H*K]},D=[L(M+w,v),L(M-w,b),L(S-w,b),L(S+w,v)];if(![0,2].some(F=>D.every(H=>H[F]>(F===0?i:f)/2+.35)||D.every(H=>H[F]<-(F===0?i:f)/2-.35)))return;m.push(D)}}}return m.length?{pieces:m,start:x,end:d}:null}function Ca(t,e,r){const n=Math.max(0,Math.min(t.len,(e-t.x)*t.dx+(r-t.z)*t.dz));return(t.x+t.dx*n-e)**2+(t.z+t.dz*n-r)**2}function Js(t,e){if(!Array.isArray(t)||t.length<3||!t.every(sa))return null;let r=0,n=0;for(const s of t){const[a,i]=e(s);r+=a,n+=i}return[r/t.length,n/t.length]}function A0(t,e,r,n,s,a,i,f,l){const o=Oa(t,e,$s);if(!o.length||i.length>=f)return;const c=Oa(t,e,M0),u=new Map;for(const b of o)u.has(b.line)||u.set(b.line,{line:b.line,edges:b.edges,total:b.edges.at(-1).start+b.edges.at(-1).len});const h=[...u.values()];function p(b,v,y){if(i.length>=f||v<2.4||v>b.total-2.4)return!1;const w=s.get(b.line)||[];if(w.some(([V,q])=>v>V-y&&v<q+y))return!1;const A=b.edges.find(V=>v>=V.start&&v<=V.start+V.len);if(!A||A.r<2.75)return!1;const k=v-A.start,M=A.x+A.dx*k,S=A.z+A.dz*k;if(l.some(V=>{const q=Math.hypot(V[0]-M,V[1]-S),it=V.length>=4?Math.abs(V[2]*A.dx+V[3]*A.dz)>.7:!0;return q<(it?10.5:4.8)}))return!1;const C=-A.dz,z=A.dx,j=A.r+1.2,L=M-C*j,D=S-z*j,F=M+C*j,H=S+z*j;if(ta([L,D],[F,H],r/2+.45,n/2+.45))return!1;for(const V of c){if(V.line===b.line)continue;const q=(V.r+1.05)**2;if(Ca(V,M,S)<q||Ca(V,M-C*(A.r*.7),S-z*(A.r*.7))<q||Ca(V,M+C*(A.r*.7),S+z*(A.r*.7))<q)return!1}const T={x:L,z:D,dx:C,dz:z,length:j*2,kind:2,half:1.65},E=A.r-.42;if(E*2<2)return!1;const K={e:A,at:v,s:j,lo:-E,hi:E,skew:0},_=Qi(T,K,r,n,f-i.length);return!_||w.some(([V,q])=>V<_.end+.1&&q>_.start-.1)?!1:(w.push([_.start-.1,_.end+.1]),s.set(b.line,w),l.push([M,S,A.dx,A.dz]),a&&wi(a,T,K),i.push(..._.pieces),!0)}function m(b,v,y){let w=1/0,A=0;for(const k of b.edges){const M=Math.max(0,Math.min(k.len,(v-k.x)*k.dx+(y-k.z)*k.dz)),S=(k.x+k.dx*M-v)**2+(k.z+k.dz*M-y)**2;S<w&&(w=S,A=k.start+M)}return{dist:Math.sqrt(w),station:A}}const x=[];for(const b of[...t.buildings||[],...t.extra||[]]){if(!v0.has(b?.building))continue;const v=Js(b.points,e);v&&x.push(v)}for(const b of t.places||[])sa(b?.point)&&(b.category?b0.has(b.category):y0.test(String(b.name||"").trim()))&&x.push(e(b.point));x.sort((b,v)=>b[0]*b[0]+b[1]*b[1]-v[0]*v[0]-v[1]*v[1]);for(const[b,v]of x){if(i.length>=f)break;let y=null,w=null;for(const A of h){const k=m(A,b,v);k.dist<=48&&(!w||k.dist<w.dist)&&(y=A,w=k)}if(y){for(const A of[0,-5.5,5.5,-11,11])if(p(y,w.station+A,26))break}}const d=[];for(const b of h)for(const v of b.edges)for(const y of c){if(y.line===b.line||!$s(y.line))continue;const w=v.dx*y.dz-v.dz*y.dx,A=Math.abs(w);if(A<.34)continue;const k=y.x-v.x,M=y.z-v.z,S=(k*y.dz-M*y.dx)/w,C=(k*v.dz-M*v.dx)/w;if(S<-y.r*.85||S>v.len+y.r*.85||C<-v.r*.85||C>y.len+v.r*.85)continue;const z=v.start+Math.max(0,Math.min(v.len,S)),j=v.x+v.dx*Math.max(0,Math.min(v.len,S)),L=v.z+v.dz*Math.max(0,Math.min(v.len,S));if(d.some(_=>_.chain===b&&Math.abs(_.at-z)<22))continue;const D=Math.abs(v.dx*y.dx+v.dz*y.dz),F=(y.r+v.r*D)/A+3.4,H=y.start+C,T=y.edges.at(-1).start+y.edges.at(-1).len-H,E=H>v.r+8&&T>v.r+8&&y.edges.every(_=>_.start+_.len<=H-v.r-8||_.start>=H+v.r+8||y.dx*_.dx+y.dz*_.dz>.995),K=v.r>=4.25&&y.r>=3.75&&z>F+8&&b.total-z>F+8&&E;d.push({chain:b,at:z,ix:j,iz:L,setback:F,fourWay:K,d2:j*j+L*L})}d.sort((b,v)=>b.d2-v.d2);for(const b of d){if(i.length>=f)break;const v=[b.at-b.setback,b.at+b.setback].map(w=>{const A=b.chain.edges.find(S=>w>=S.start&&w<=S.start+S.len),k=A?A.x+A.dx*(w-A.start):b.ix,M=A?A.z+A.dz*(w-A.start):b.iz;return{st:w,d2:k*k+M*M}}).sort((w,A)=>w.d2-A.d2);let y=0;for(const{st:w}of v)if(p(b.chain,w,24)&&(y++,!b.fourWay||y>=2))break}const g=[];for(const b of t.buildings||[]){if(!b||b.industrial)continue;const v=Js(b.points,e);v&&h.some(y=>m(y,v[0],v[1]).dist<=45)&&g.push(v)}if(g.length>=5){const b=new Uint8Array(g.length),v=[];for(let y=0;y<g.length;y++){if(b[y])continue;const w=[g[y]];b[y]=1;for(let A=y+1;A<g.length;A++)!b[A]&&Math.hypot(g[A][0]-g[y][0],g[A][1]-g[y][1])<=38&&(b[A]=1,w.push(g[A]));if(w.length>=5){const A=w.reduce((M,S)=>M+S[0],0)/w.length,k=w.reduce((M,S)=>M+S[1],0)/w.length;v.push([A,k])}}v.sort((y,w)=>y[0]*y[0]+y[1]*y[1]-w[0]*w[0]-w[1]*w[1]);for(const[y,w]of v){if(i.length>=f)break;let A=null,k=null;for(const M of h){const S=m(M,y,w);S.dist<=45&&(!k||S.dist<k.dist)&&(A=M,k=S)}if(A){for(const M of[0,-6,6,-12,12])if(p(A,k.station+M,38))break}}}}function C0(t,e,r,n,s=new Map,a){if(!t?.roads?.length)return[];const i=globalThis.window?.__neoMemTier?176:416,f=[],l=new Map,o=[];if(Array.isArray(t.crossings)&&t.crossings.length){const c=Oa(t,e);if(c.length){let u=18e4;const h=new Map;for(const m of t.crossings){const x=S0(m,e);if(!x)continue;const d=x.x+x.dx*x.length,g=x.z+x.dz*x.length;if(ta([x.x,x.z],[d,g],r/2+.35,n/2+.35))continue;const b=[x.x.toFixed(3)+","+x.z.toFixed(3),d.toFixed(3)+","+g.toFixed(3)].sort().join("/");(h.get(b)?.kind??0)>=x.kind||(x.distance=Math.hypot(x.x+d,x.z+g)/2,h.set(b,x))}const p=[...h.values()].sort((m,x)=>m.distance-x.distance||x.kind-m.kind);for(const m of p.slice(0,192)){if((u-=c.length)<0||f.length>=i)break;for(const x of k0(m,c)){const d=x.e.line,g=l.get(d)||[];if((u-=x.e.edges.length*(m.kind===1?2:Math.ceil(x.e.r*2.3)*(m.kind===3?2:1)))<0)break;const b=Qi(m,x,r,n,i-f.length);if(!b||g.some(([y,w])=>y<b.end+.1&&w>b.start-.1))continue;g.push([b.start-.1,b.end+.1]),l.set(d,g);const v=x.at-x.e.start;o.push([x.e.x+x.e.dx*v,x.e.z+x.e.dz*v,x.e.dx,x.e.dz]),a&&wi(a,m,x),f.push(...b.pieces)}}}}A0(t,e,r,n,l,a,f,i,o);for(const[c,u]of l)s.set(c,[...s.get(c)||[],...u].sort((h,p)=>h[0]-p[0]));return f}const z0=new te(5398890),L0=new te(12502728),za=new te(3752776),Uo=.12,Wn=.24,Fo=.31;function P0(t,e,r,n,s,a=z0){const i=[];for(const[h,p]of t){const m=i.at(-1);if(!m){i.push({x:h,z:p,along:0});continue}const x=h-m.x,d=p-m.z,g=Math.hypot(x,d);g<.01||(m.n=[d/g,-x/g],i.push({x:h,z:p,along:m.along+g}))}if(i.length<2)return;const f=i.at(-1).along,l=Math.min(1.5,f/3),o=[],c=[],u=e+.45;for(let h=0;h<i.length;h++){const p=i[h],m=i[h-1]?.n||p.n,x=p.n||m,d=m[0]*x[0]+m[1]*x[1];p.nx=d<-.5?x[0]:(m[0]+x[0])/(1+d),p.nz=d<-.5?x[1]:(m[1]+x[1])/(1+d),o.push([p.x-p.nx*e,p.z-p.nz*e]),c.push([p.x+p.nx*e,p.z+p.nz*e])}s.push({pts:o.concat(c.reverse()),H:Wn});for(let h=1;h<i.length;h++){const p=i[h-1],m=i[h],x=m.along-p.along,d=(b,v,y,w=0,A=0)=>{const k=(b-p.along)/x,M=Math.max(0,Math.min(1,b/l,(f-b)/l));return[p.x+(m.x-p.x)*k+v*(p.nx+(m.nx-p.nx)*k),y===0?0:Uo+(y-Uo)*M,p.z+(m.z-p.z)*k+v*(p.nz+(m.nz-p.nz)*k),v,b,w,A]},g=b=>n(d(b,-u,Uo),d(b,u,Uo),d(b,u,0),d(b,-u,0),za);h===1&&g(0),h===i.length-1&&g(f);for(const[b,v,y]of ji(r,p.along,x)){let w=p.along+b*x;const A=p.along+v*x;for(const k of[l,f-l,A])if(!(k<=w||k>A)){n(d(w,e,Wn,e,y),d(w,-e,Wn,e,y),d(k,-e,Wn,e,y),d(k,e,Wn,e,y),a);for(const M of[-1,1]){const S=(C,z,j,L,D)=>n(d(w,C*M,z),d(k,C*M,z),d(k,j*M,L),d(w,j*M,L),D);S(e,Wn,e+.12,Fo,za),S(e+.12,Fo,u,Fo,L0),S(u,Fo,u,0,za)}w=k}}}}const j0=`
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
`;function U0(){const t=new Rn({side:yn}),e={value:0},r={value:0};return t.customProgramCacheKey=()=>"site-street-edge-9",t.userData.weather=n=>{e.value=+(n==="rain"),r.value=+(n==="snow")},t.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:e,edgeSnow:r}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+j0)},t}function ti(t,e,r){if(!t.length)return null;const n=[],s=[];let a=0,i=0;function f(h,p,m){for(const x of[h,p,m])n.push(x[0],x[1],x[2]),s.push(x[3],x[4],x[5],x[6])}function l(h,p,m,x){f(h,p,m),f(m,x,h)}const o=e([0,0]);for(const{a:h,b:p,width:m,kind:x,height:d,agri:g,stone:b,residential:v,dropA:y,dropB:w,side:A,normalA:k,normalB:M,bands:S,backLimit:C}of t){let ct=function(et,yt,Z,gt,tt,_t){const Mt=Tt=>[[-Z,gt],[-Z,tt],[Z,tt],[Z,gt]].map(([Qt,Zt])=>{const jt=nt(Tt,Qt,Zt);return jt[6]=_t,jt}),Ft=Mt(et),Dt=Mt(yt);for(let Tt=0;Tt<4;Tt++){const Qt=(Tt+1)%4;l(Ft[Tt],Ft[Qt],Dt[Qt],Dt[Tt])}l(...Ft),l(...Dt.reverse())},xt=function(et){K?K!==2&&l(...et):(l(et[0],et[1],et[3],et[6]),f(et[1],et[2],et[3]),l(et[3],et[4],et[5],et[6]))};const[z,j]=e(h),[L,D]=e(p),F=Math.hypot(L-z,D-j),H=(L-z)/F,T=(D-j)/F,E=m*.5,K=x==="retaining"&&b?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[x],_=K===2?g?-(d??1.5):d??1.31:E,V=et=>{if(!et)return[-T,H];const yt=e(et);return[yt[0]-o[0],yt[1]-o[1]]},q=V(k),it=V(M),nt=(et,yt,Z)=>{const gt=et/F,tt=q[0]*(1-gt)+it[0]*gt,_t=q[1]*(1-gt)+it[1]*gt;return[z+H*et+tt*yt,Z,j+T*et+_t*yt,et,K?Z:yt*A,_,K]};if(K?i+=F:a+=F,x==="guardrail"){const et=Math.max(1,Math.ceil(F/5));for(let yt=0;yt<et;yt++)ct(F*yt/et,F*(yt+1)/et,.065,.45,.77,7);for(let yt=.2;yt<F;yt+=2.5)ct(Math.max(0,yt-.065),Math.min(F,yt+.065),.055,-.35,.83,7);continue}if(x==="retaining"){const et=d??2,yt=r?Math.min(1.65,Math.max(1.05,et*.45)):et,Z=r?-1.25:-.45,gt=Math.max(1,Math.ceil(F/4));for(let tt=0;tt<gt;tt++){const _t=F*tt/gt,Mt=F*(tt+1)/gt;if(b){ct(_t,Mt,.24,Z,yt,10);continue}ct(_t,Mt,.15,Z,yt,8),ct(_t,Mt,.175,yt,yt+.08,9)}continue}if(x==="block"){const et=d??1.18;if(ct(0,F,.105,0,et,4),ct(0,F,.125,et,et+.06,6),et>=1.3&&F>=2.4){const yt=Math.max(1,Math.round(F/3.2));for(let Z=0;Z<=yt;Z++){const gt=.18+(F-.36)*Z/yt;ct(gt-.16,gt+.16,.16,0,et+.12,5),ct(gt-.19,gt+.19,.19,et+.12,et+.18,6)}}continue}if(v){const et=x==="hedge",yt=d!=null?d-.085:et?1.1:x==="wall"?1.44:1.03;if(ct(0,F,et?.23:.135,0,yt,4),ct(0,F,et?.27:.175,yt,yt+.085,6),d==null&&F>=.5){const Z=Math.max(1,Math.round((F-.5)/4.2));for(let gt=0;gt<=Z;gt++){const tt=.25+(F-.5)*gt/Z;if(gt&&F<1.05)break;ct(tt-.206,tt+.206,.206,0,yt+.24,5),ct(tt-.245,tt+.245,.245,yt+.24,yt+.34,6)}}if(!et)continue}const vt=S?.length?Hl(S,F):null,bt=et=>{const yt=x==="hedge",Z=x==="fence",gt=Math.min(1,y?et:1,w?F-et:1);if(!K){const Dt=vt?.depth(et)??0,Tt=C??E,Qt=Math.min(gt,1-Dt),Zt=.126+.144*Qt,jt=[nt(et,(-E-.15)*A,.06),nt(et,(-E-.15)*A,Zt-.022),nt(et,(-E-.127)*A,Zt),nt(et,(-E-.025)*A,Zt),nt(et,-E*A,.126+.124*Qt),nt(et,Tt*A,.126+.124*gt),nt(et,Tt*A,.06)];if(Dt)for(const Wt of jt)Wt[6]=-Dt;return jt}const tt=yt?(v?1.49:.94)+.055*Math.sin((z+j+et)*1.7):d??1.31,_t=yt?(v?.22:E)*(.81+.07*Math.sin(z+3*et+j)):E;if(Z)return[nt(et,0,0),nt(et,0,tt)];const Mt=v?1.185:0,Ft=v?.2:E;return[nt(et,-Ft,Mt),nt(et,-_t,tt),nt(et,_t,tt),nt(et,Ft,Mt)]},ft=[0];if(x==="hedge")for(let et=1.6;et<F-.25;et+=1.6)ft.push(et);if(!K){const et=Math.min(1,F/2);y&&ft.push(et),w&&F-et>ft.at(-1)&&ft.push(F-et)}if(vt){ft.push(...vt.rows),ft.sort((et,yt)=>et-yt);for(let et=ft.length-1;et>0;et--)ft[et]-ft[et-1]<.001&&ft.splice(et,1)}ft.push(F);let Lt=bt(0);k||xt(Lt);for(const et of ft.slice(1)){const yt=bt(et);for(let Z=1;Z<yt.length;Z++)l(Lt[Z-1],Lt[Z],yt[Z],yt[Z-1]);Lt=yt}M||xt(Lt)}const c=new _e;c.setAttribute("position",new ue(n,3)),c.setAttribute("edge",new ue(s,4)),r?$o(c,r):c.computeVertexNormals();const u=new Be(c,U0());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:i}),u.receiveShadow=!0,u}function F0(t,e,r,n,s,a){const i=t.flat(),f=new Map,l=u=>[...i[u],0];function o(u,h){const p=Math.min(u,h)*i.length+Math.max(u,h);if(f.has(p))return f.get(p);const m=i[u].map((g,b)=>(g+i[h][b])/2);let x=1/0;for(const g of t)x=Math.min(x,Pa(g,m,!0).min);const d=[...m,Math.sqrt(x)];return f.set(p,d),d}function c(u,h,p){for(const[m,x,d]of[u,h,p])n.push(m,r,x),s.push(.105,.109,.102),a.push(d)}for(const[u,h,p]of e){if(i.length>192){c([...i[u],.4],[...i[p],.4],[...i[h],.4]);continue}const m=o(u,p),x=o(p,h),d=o(h,u);c(l(u),m,d),c(m,l(p),x),c(d,x,l(h)),c(m,x,d)}}function I0(t,e){t.geometry.setAttribute("bankDistance",new ue(e,1)),t.material.onBeforeCompile=r=>{r.vertexShader=`attribute float bankDistance; varying vec3 creek;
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
roughnessFactor=mix(.56,.96,bank);`)}}const Sn=.06,ei={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},R0={beach:Sn+.001,estate:Sn-.02,field:Sn-.002,grass:Sn,park:Sn+.002,wood:Sn+.004,water:Sn+.006};function Jo([t,e],r){let n=!1;for(let s=0,a=r.length-1;s<r.length;a=s++){const[i,f]=r[a],[l,o]=r[s];f>e!=o>e&&t<i+(l-i)*(e-f)/(o-f)&&(n=!n)}return n}function Qn([t,e],r,n,s=!0){for(let a=s?0:1,i=s?r.length-1:0;a<r.length;i=a++){const[f,l]=r[i],o=r[a][0]-f,c=r[a][1]-l,u=Math.max(0,Math.min(1,((t-f)*o+(e-l)*c)/(o*o+c*c||1)));if((t-f-o*u)**2+(e-l-c*u)**2<n*n)return!0}return!1}function Io(t,{points:e,holes:r},n){return Qn(t,e,n)||Jo(t,e)&&!r?.some(s=>s?.length>=3&&Jo(t,s)&&!Qn(t,s,n))}function Ro(t,e,r,n,s,a){if(!r.length)return;const i=new _e;i.setAttribute("position",new ue(r,3)),i.setAttribute("color",new ue(n,3)),i.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:s,side:yn}),l=new Be(i,f);l.name=e,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,t.add(l)}function B0(t){const e=t.filter(s=>s.kind==="park"&&s.points?.length);if(e.length<2||e.length>32)return e;const r=e.map(s=>en(s,a=>a,2048)?.rings).filter(Boolean);if(r.length<2||r.flat(2).length>4096)return e;const n=s=>Math.round(s*1e6)/1e6;try{return go.union(...r.map(s=>s.map(a=>a.map(([i,f])=>[n(i),n(f)])))).map(([s,...a])=>({kind:"park",points:s,holes:a}))}catch{return e}}function Zi([t]){const e=t.map(n=>n[0]),r=t.map(n=>n[1]);return[Math.min(...e),Math.min(...r),Math.max(...e),Math.max(...r)]}function D0(t,e){const[r,n,s,a]=Zi(t.rings),i=e.filter(({box:[f,l,o,c]})=>f<s&&l<a&&o>r&&c>n);if(!i.length)return[t];try{return go.difference(t.rings,...i.map(f=>f.rings)).map(([f,...l])=>en({points:f,holes:l},o=>o,8192)).filter(Boolean)}catch{return[t]}}function E0(t,e,r,n){const{rings:s}=t;if(!Xn(s[0],r,n,s.slice(1)))return[t];if(e!=="ocean"&&e!=="beach"&&e!=="park"&&e!=="field"&&e!=="wood"&&e!=="estate")return[];const a=r/2+.4,i=n/2+.4;try{return go.difference(s,[[[-a,-i],[a,-i],[a,i],[-a,i]]]).map(([l,...o])=>en({points:l,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const An=t=>{const e=Math.sin(t*23.121)*43151.341;return e-Math.floor(e)};function*_0(t,e,r=!1){const n=t.points.map(c=>c[0]),s=t.points.map(c=>c[1]),a=r&&t.kind==="wood"?6.5:9,i=a*.22,f=Math.max(...n),l=Math.max(...s),o=[];for(let c=Math.floor(Math.min(...n)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...s)/a)*a;u<=l;u+=a){const h=Math.round(c*487+u),p=[c+An(h)*2*i-i,u+An(h+1)*2*i-i];t.kind==="park"||t.kind==="wood"||t.kind==="estate"?o.push({seed:h,p,d:(p[0]-e[0])**2+(p[1]-e[1])**2}):yield{seed:h,p}}if(t.kind==="wood")yield*o.sort((c,u)=>An(c.seed+31)-An(u.seed+31));else if(t.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+An(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function N0({data:t,edges:e=[],bearing:r=0,offset:n=[0,0],w:s,d:a,shore:i,level:f,continuous:l=!1}){const o=new Kn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(t.forestLots||[]).filter(Z=>Z?.points?.length);if(!t?.land?.length&&!t?.estates?.length&&!c.length)return o;const u=Z=>bn(Z,r,n),h=[],p=[],m=[],x=[],d=[],g=[],b=[],v=[],y=[],w=[],A=[],k=[],M=[],S=[],C=r*Math.PI/180,z=Math.cos(C),j=Math.sin(C),L=[],D=(t.full?.land||t.land||[]).filter(Z=>Z.kind==="water"&&Z.points?.length),F=B0(t.land||[]).sort((Z,gt)=>Jt(Z,n,!0)-Jt(gt,n,!0)),H=(t.estates||[]).filter(Z=>Z.points.length<=512).sort((Z,gt)=>Jt(Z,n,!0)-Jt(gt,n,!0)).slice(0,20).map(Z=>({...Z,kind:"estate"})),T=(t.land||[]).filter(Z=>Z.kind==="field"&&Z.points?.length).map(Z=>en(Z,u,2048)).filter(Boolean).map(({rings:Z})=>({rings:Z,box:Zi(Z)}));for(const Z of[...F,...(t.land||[]).filter(gt=>gt.kind!=="park"),...H]){if(i&&Z.kind==="beach"||!Object.hasOwn(ei,Z.kind)||!Z.points?.length)continue;const gt=en(Z,u,2048);if(!gt)continue;const tt=Z.kind==="water"&&Z.ocean===!0;let _t=E0(gt,tt?"ocean":Z.kind,s,a);if(tt&&b.push(Z),l&&Z.kind==="wood"&&t.coverGrid?.some(Qt=>Z.points.every(([Zt,jt])=>Zt>=Qt.west-.01&&Zt<=Qt.east+.01&&jt>=Qt.south-.01&&jt<=Qt.north+.01))){_t.length&&L.push(Z);continue}if(Z.kind==="wood"&&T.length&&(_t=_t.flatMap(Qt=>D0(Qt,T))),!_t.length)continue;const Mt=Z.kind==="water",Ft=new te(Z.jimok==="답"?9672540:Z.jimok==="과"?9279574:ei[Z.kind]),Dt=R0[Z.kind]+(Z.kind==="field"&&Z.jimok?.003:0),Tt=Z.kind==="field"?Z.rowNormal??di(Z.points):null;for(const{rings:Qt,faces:Zt}of _t){if(Mt&&Z.channel){F0(Qt,Zt,Dt,k,M,S);continue}const jt=Qt.flat();for(const[Wt,Kt,Nt]of Zt)for(const Y of[Wt,Nt,Kt]){const[ht,Ct]=jt[Y];if(tt){d.push(ht,Dt,Ct),g.push(n[0]-z*ht-j*Ct,n[1]+j*ht-z*Ct);continue}if(Z.kind==="beach"){m.push(ht,Dt,Ct),x.push(Ft.r,Ft.g,Ft.b);continue}if(!Mt){const ut=n[0]-z*ht-j*Ct,at=n[1]+j*ht-z*Ct;p.push(ut,at,Z.kind==="estate"?-1:Tt?Z.jimok==="답"?3:Z.jimok==="과"?4:2:Z.kind==="wood"?1:0),h.push(Tt?ut*Tt[0]+at*Tt[1]:0)}(Mt?w:v).push(ht,Dt,Ct),(Mt?A:y).push(Ft.r,Ft.g,Ft.b)}}(Z.kind==="wood"||Z.kind==="park"||Z.kind==="estate")&&L.push(Z)}for(const Z of c)L.push(Z);const E=()=>{Ro(o,"지도 녹지",v,y,.96);const Z=o.getObjectByName("지도 녹지");return Z&&Z.geometry.setAttribute("cover",new ue(p,3)),Z&&Z.geometry.setAttribute("rowPhase",new ue(h,1)),Ni(o,Z)};if(Ro(o,"지도 수면",w,A,.34),Ro(o,"지도 수로",k,M,.56),k.length&&I0(o.children.at(-1),S),m.length){Ro(o,"지도 해변",m,x,1);const Z=o.children.at(-1).material;Z.onBeforeCompile=gt=>{gt.vertexShader=`varying vec2 sandPoint;
`+gt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),gt.fragmentShader=`varying vec2 sandPoint;
`+gt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(d.length){const Z=new _e;Z.setAttribute("position",new ue(d,3)),Z.setAttribute("uv",new ue(g,2));const gt=new Be(Z,_r(o,b,i));gt.name="지도 바다 · 해안선",gt.userData.siteBackdrop=gt.userData.__noGtao=!0,o.add(gt)}if(!L.length)return E(),o;const K=new Set,_=Na(),V=Na(),q=t.full||t,it=e.map(Z=>({points:[Z.a,Z.b],radius:Z.width/2})),nt=(t.buildings||[]).filter(Z=>Z.residential&&Z.sign&&Z.height>=18),ct=[...q.buildings||[],...t.extra||[]],vt=(q.land||[]).filter(Z=>Z.points?.length),bt=[...new Set([...vt,...t.land||[]])].filter(Z=>Z.kind==="field"&&Z.points?.length);let ft=0;const Lt=!!(l||c.length),xt=Lt?220:96;let et=L.filter(Z=>Z.kind==="wood").length;for(const Z of L){const gt=Z.kind==="estate",tt=Z.kind==="park",_t=tt?48:gt?96:xt;let Mt=_t;if(Z.kind==="wood"&&(Mt=K.size+Math.ceil((_t-K.size)/Math.max(1,et)),et--),!(K.size>=Mt))for(const{p:Ft,seed:Dt}of _0(Z,n,Lt)){if(K.size>=Mt)break;const Tt=tt?1.68+An(Dt+2)*1.2:gt?1.72+An(Dt+2)*1.28:1.8+An(Dt+2)*1.55;if(gt){if(ft>=48)break;if(!nt.some(jt=>{const Wt=Jt(jt,Ft,!0);return Wt>16&&Wt<361})||vt.some(jt=>Io(Ft,jt,Tt)))continue}if(K.has(Dt)||!Jo(Ft,Z.points)||Qn(Ft,Z.points,Tt)||Z.holes?.some(jt=>Jo(Ft,jt)||Qn(Ft,jt,Tt))||bt.some(jt=>Io(Ft,jt,Tt))||D.some(jt=>Io(Ft,jt,Tt))||ct.some(jt=>Io(Ft,jt,Tt))||it.some(jt=>Qn(Ft,jt.points,jt.radius+(gt?Tt:.4),!1))||q.roads?.some(jt=>Qn(Ft,jt.points,Tt+(jt.width||5)/2+.5,!1)))continue;const[Qt,Zt]=u(Ft);if(!(Math.abs(Qt)<s/2+Tt+1&&Math.abs(Zt)<a/2+Tt+1)){if(K.add(Dt),gt){ft++;const[jt,Wt]=Ft,Kt=(Nt,Y)=>{const ht=jt+Y*Tt*Math.cos(Nt),Ct=Wt+Y*Tt*Math.sin(Nt),[ut,at]=u([ht,Ct]);v.push(ut,Sn-.008,at),y.push(.14,.21,.075),p.push(ht,Ct,-2-Y),h.push(0)};for(let Nt=0;Nt<10;Nt++)Kt(0,0),Kt((Nt+1)*Math.PI/5,1),Kt(Nt*Math.PI/5,1)}Mc(tt||l&&!gt?_:V,Qt,Zt,Tt,Dt,r*Math.PI/180,Z.kind==="wood",f?.(Qt,Zt)??0)}}}const yt=E();return Va(o,"공원 조경 · 위치 추정",_,yt),Va(o,"수림 표현 · 위치 추정",V,yt),o}const V0=.076;function H0(t){let e=0,r=1,n=0;for(let s=0,a=t.length-1;s<t.length;a=s++){const i=t[s][0]-t[a][0],f=t[s][1]-t[a][1],l=Math.hypot(i,f);if(l>e){e=l;const o=i<0||i===0&&f<0?-1:1;r=i*o/l,n=f*o/l}}return[r,n]}function qa(t){let e=1/0,r=1/0,n=-1/0,s=-1/0;for(const[a,i]of t)e=Math.min(e,a),n=Math.max(n,a),r=Math.min(r,i),s=Math.max(s,i);return[e,r,n,s]}function T0(t,e,r,n,s){const{rings:a}=t,[i,f,l,o]=qa(a[0]),c=[];if(e>0&&r>0&&Xn(a[0],e,r,a.slice(1))){const u=e/2+.4,h=r/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=i||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);for(const u of s)u.r<=i||u.l>=l||u.t<=f||u.b>=o||c.push(u.rings);if(!c.length)return[t];try{return go.difference(a,...c).map(([h,...p])=>en({points:h,holes:p},m=>m,2048)).filter(Boolean)}catch{return[t]}}const W0=`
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
`;function G0(){const t={value:0},e={value:0},r={value:0},n=new ea({color:4671820,roughness:.95,side:yn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=s=>{t.value=+!!s?.night,e.value=+(s?.weather==="rain"),r.value=+(s?.weather==="snow")},n.onBeforeCompile=s=>{Object.assign(s.uniforms,{siteNight:t,siteWet:e,siteSnow:r}),s.vertexShader=`attribute vec4 parking;
varying vec3 sitePos;
varying vec4 vParking;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;
vParking=parking;`),s.fragmentShader=`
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
    `+s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 groundUV=sitePos.xz;
      float pores=hashSite(floor(groundUV*29.));
      float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
      ${W0}
    `)},n}function O0({data:t,project:e,w:r=0,d:n=0,level:s}){if(!t)return null;const a=(Array.isArray(t.parking)?t.parking:[]).filter(g=>Array.isArray(g?.points)&&g.points.length>=3);if(!a.length)return null;const i=[...t.buildings||[],...t.extra||[]],f=[];for(const g of i){if(!g?.points?.length||g.size)continue;const b=en(g,e,512);if(!b)continue;const[v,y,w,A]=qa(b.rings[0]);f.push({rings:b.rings,l:v-.2,b:y-.2,r:w+.2,t:A+.2})}const l=[],o=[],c=[];let u=0,h=0;const p=new Set;for(const g of a.slice(0,64)){const b=en(g,e,2048);if(!b)continue;const v=b.rings[0],y=Math.abs(We(v))/2;if(y<28)continue;const[w,A,k,M]=qa(v),S=[Math.round((w+k)*2),Math.round((A+M)*2),Math.round(y/4)].join(":");if(p.has(S))continue;p.add(S);let[C,z]=H0(v),j=-z,L=C,D=1/0,F=-1/0,H=1/0,T=-1/0;for(const[ft,Lt]of v){const xt=ft*C+Lt*z,et=ft*j+Lt*L;D=Math.min(D,xt),F=Math.max(F,xt),H=Math.min(H,et),T=Math.max(T,et)}if(T-H>F-D){[C,z,j,L]=[j,L,-C,-z],D=1/0,F=-1/0,H=1/0,T=-1/0;for(const[ft,Lt]of v){const xt=ft*C+Lt*z,et=ft*j+Lt*L;D=Math.min(D,xt),F=Math.max(F,xt),H=Math.min(H,et),T=Math.max(T,et)}}const E=F-D,K=T-H,_=(D+F)*.5,V=(H+T)*.5,q=Math.max(0,E*.5-1.05),it=Math.max(0,K*.5-1.05),nt=K>=13.5&&E>=5.5?2:K>=6.2&&E>=5?1:0,ct=nt===2?it:nt===1?-it:0,bt=T0(b,r,n,f,c).filter(ft=>Math.abs(We(ft.rings[0]))/2>=18);if(bt.length){c.push({rings:b.rings,l:w,b:A,r:k,t:M}),u++;for(const ft of bt)h+=Math.abs(We(ft.rings[0]))/2;for(const ft of bt){const Lt=ft.rings.flat();for(const[xt,et,yt]of ft.faces)for(const Z of[xt,yt,et]){const[gt,tt]=Lt[Z],_t=gt*C+tt*z-_,Mt=gt*j+tt*L-V;l.push(gt,V0,tt),o.push(_t,Mt,q,ct)}}}}if(!l.length)return null;const m=new _e;m.setAttribute("position",new ue(l,3)),m.setAttribute("parking",new ue(o,4)),s?$o(m,s):m.computeVertexNormals();const x=G0(),d=new Be(m,x);return d.name="지도 주차장",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),d.receiveShadow=!0,d}function q0({data:t,bearing:e=180,offset:r=[0,0],w:n,d:s,terrain:a,connected:i=!1,wake:f}){const l=Sf({terrain:a,data:t,bearing:e,offset:r,w:n,d:s,connected:i}),o=new Kn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,s/2),o.scale.x=-1;const c=e*Math.PI/180,u=Math.cos(c),h=Math.sin(c),p=O=>bn(O,e,r),m=nf(),x=[],d=f0(f);let g=!1,b=!1;const v=[];function y(){if(d.show(g),b)for(const O of v)O.visible=!1}const w=l?.connected?Nr(t,a):null,{visual:A,junctions:k}=_a(t),M=new Map,S=C0(A,p,n,s,k,M),C=[],z=Pi(A,p,n,s,r,M,a,C),j=N0({data:A,edges:z,bearing:e,offset:r,w:n,d:s,shore:w,level:l,continuous:!!l?.connected});if(o.add(j),l)for(const O of j.children)(O.name==="지도 녹지"||O.name==="지도 해변"||O.name==="지도 수로")&&$o(O.geometry,l);const L=O0({data:A,project:p,w:n,d:s,level:l});L&&o.add(L);const D=new Map,F=[],H=new Map;function T(O){return D.has(O)||D.set(O,{pos:[],rgb:[],attr:[]}),D.get(O)}function E(O,st,pt,R,U){for(const J of[st,pt,R])O.pos.push(J[0],J[1],J[2]),O.attr.push(J[3]||0,J[4]||0,J[5]||0,J[6]||0);for(let J=0;J<3;J++)O.rgb.push(U.r,U.g,U.b)}function K(O,st,pt,R,U,J){E(O,st,pt,R,J),E(O,R,U,st,J)}let _=u0,V=0,q=0,it=0,nt=0,ct=0;const vt=t.extra?[...t.buildings,...t.extra]:t.buildings,bt=Ou(vt,O=>{const st=en(O,p);if(!st)return!1;const{rings:pt}=st;return!Xn(pt[0],n,s,pt.slice(1))||!O.size&&rs(pt,n,s)}),ft=oa(t),Lt=(t.land||[]).filter(O=>O.kind==="field"&&O.points?.length&&["전","답","과"].includes(O.jimok)),xt=Fr(vt,t.shops),et=$u(vt,Lt,t.industrialZones,xt),yt=t0(t.roads||[],p),Z=[],gt=l?.connected?t.distantBuildings:null;let tt=0;function _t(O,st){for(let pt=0;pt<O.length+(st?.length||0);pt++){const R=pt>=O.length,U=R?st[pt-O.length]:O[pt];if(!R&&bt.has(U))continue;const J=en(U,p);if(!J)continue;const{rings:$,faces:lt}=J;if(Xn($[0],n,s,$.slice(1))){if(U.roofEvidence)continue;if(R||U.size||!rs($,n,s)){!R&&!U.size&&it++;continue}}const rt=$[0].reduce(([$t,ne],[re,fe])=>[$t+re,ne+fe],[0,0]),kt=xt.get(U),wt=kt?.length&&!U.residential&&!U.industrial,Pt=U.estimated&&!U.explicitHeight&&!U.registryHeight&&U.floors&&U.height===U.floors*3,zt=!U.building&&U.landmark?.category==="school"&&!U.residential&&U.industrial!==!0&&(!U.useGroup||["school","unknown"].includes(U.useGroup)),It=U.building==="house"?2.8:U.building==="greenhouse"?3.1:U.building==="barn"?3.8:U.building==="religious"?4.2:zt||U.building==="school"?3.6:wt||U.building==="retail"?3.5:3;let mt=U.industrial&&U.floors===1&&U.estimated&&!U.registryHeight&&!U.explicitHeight?Math.max(6,U.height):Pt?It*U.floors:Math.min(R?650:400,Math.max(2,Number(U.height)||7));const At=T(U.roofEvidence?"aerial-halls":R?"skyline":Math.round(Math.atan2(rt[0],rt[1])*12/Math.PI));let Xt=l?l(rt[0]/$[0].length,rt[1]/$[0].length):0;const Yt=$[0],ce=Yt.reduce(($t,ne,re)=>{const fe=Yt[(re+1)%Yt.length];return Math.max($t,Math.hypot(ne[0]-fe[0],ne[1]-fe[1]))},0),ee=Math.abs(We($[0]))/2,oe=!!(t?.industrialZones?.length&&U.points?.length&&t.industrialZones.some($t=>Jt($t,U.points[0],!0)===0)),P=!R&&l?.connected&&_u(U,ee,ce,oe||ft==="industrial",wt);P&&(mt=P);const B={mesh:{visible:!0},start:At.pos.length/3,rings:$,H:mt+Xt,base:Xt};(At.parts??=[]).push(B),!R&&!U.roofEvidence&&H.set(U,B);const{kind:Q,seed:I,pitch:N,levels:W,ux:G,uy:ot,shell:dt,roof:St,accent:Ut,design:Vt,hall:qt}=Jc(U.points,mt,U);B.use=wt?Gt.shop:ql(U,mt,{kind:Q,levels:W,hall:qt,district:ft,area:ee,span:ce,inIndustrialZone:oe,crops:R?null:Lt}),zt&&(B.use===Gt.factory||B.use===Gt.warehouse)&&(B.use=Gt.school);const Et=B.use===Gt.barn&&et.has(U);Et&&(B.use=Gt.greenhouse);const Rt=!!Vt||!!U.levels||!!U.sign&&U.residential===!0&&mt>=18,ae=B.use===Gt.house&&Ol(U);B.brickHouse=ae;const{shell:me,roof:ye}=Kc(B.use,I,dt,St,Rt,ae);if(B.use===Gt.other&&U.official&&U.useGroup==="office"&&!Rt&&(B.wallPaint=12),l?.connected&&!R&&!U.size&&!U.roofEvidence&&(B.use===Gt.factory||B.use===Gt.warehouse||zt&&B.use===Gt.school)){!zt&&(oe||ft==="industrial")&&(mt=Vu(U,mt,ee));const $t=U.estimated&&!U.explicitHeight&&!U.registryHeight&&(U.floors===1||U.floors===2)&&mt>=4&&!U.holes?.length;Xt=Nu(l,$,Xt,mt,$t),B.hallPlinth=!0,B.base=Xt,B.H=Xt+mt}const ke=R?null:Ju($[0],yt);kt&&ke&&!U.industrial&&!U.residential&&Z.push({...ke,project:p,base:Xt,height:mt-.23,levels:W,shops:kt,owner:B});const de=new te(me),Bt=new te(ye),ie=de.clone().multiplyScalar(.68),he=$.flat(),ze=Q===4||B.use===Gt.factory||B.use===Gt.warehouse||B.use===Gt.barn,xe=-G*u+ot*h,ve=-G*h-ot*u,we=$t=>{const[ne,re]=he[$t],fe=ne-he[0][0],Re=re-he[0][1];return[ne,mt,re,(fe*xe+Re*ve)/(ze?.72:3.6),(-fe*ve+Re*xe)/5,ze?-2:-1,I]},Ge=U.estimated!==!1,Ie=[Gt.house,Gt.factory,Gt.warehouse,Gt.religious,Gt.greenhouse,Gt.barn].includes(B.use),nn=U.roofFallback===!0,Oe=!!(U.registryHeight||U.explicitHeight);let ge=(Et||U.roof!=="flat"||nn)&&(Et||U.industrial||U.building||nn&&Ie||l?.connected&&(qt>0||Ie))&&!R&&!U.size&&Ge&&$.length===1&&(W<=2||B.use===Gt.religious&&W<=3)&&Oi(he,B.use,mt,Et);if(ge&&Oe&&(Et||B.use===Gt.greenhouse)&&(ge=null),ge&&Oe){const $t=Math.min(ge.rise,Math.max(0,mt-2));$t<.15?ge=null:(ge={...ge,rise:$t},mt-=$t)}const fn=!!(ge&&Oe),zn=ge&&B.use===Gt.greenhouse&&W===1&&(Et||!U.roof);if(zn){if(l){const ne=(re,fe)=>-l(re,fe);ne.connected=l.connected;for(let re=0;re<he.length;re++)Xt=Math.max(Xt,-Ko(ne,...he.at(re-1),...he[re]));B.base=Xt,B.H=Xt+mt}const $t=[0,1,2,3].map(ne=>we((ne+ge.i)%4));Ku($t,ge.rise,(...ne)=>K(At,...ne,Bt),ne=>{B.H+=ge.rise,fn&&(B.H=Xt+mt+ge.rise),B.roof={block:U,end:At.pos.length/3,original:Bt};for(const re of ne)E(At,...re.map(fe=>fe.slice(0,3)),de)})}else if(ge){const[$t,ne,re,fe]=[0,1,2,3].map(Ae=>we((Ae+ge.i)%4)),Re=(Ae,wn)=>Ae.map((_n,qe)=>qe===1?mt+ge.rise:(_n+wn[qe])/2),Le=Re($t,ne),Pe=Re(re,fe);K(At,$t,Le,Pe,fe,Bt),K(At,Le,ne,re,Pe,Bt),B.H+=ge.rise,fn&&(B.H=Xt+mt+ge.rise),B.roof={block:U,end:At.pos.length/3,original:Bt};const se=Ae=>Ae.slice(0,3);E(At,se($t),se(ne),se(Le),de),E(At,se(re),se(fe),se(Pe),de)}else{!R&&!U.size&&!U.roofEvidence&&(B.use===Gt.factory||B.use===Gt.warehouse)&&l?.limitRoof?.($,Xt+mt);for(const[$t,ne,re]of lt)E(At,we($t),we(re),we(ne),Bt);!R&&!U.size&&(B.roof={block:U,end:At.pos.length/3,original:Bt})}const Ln=!R&&U.residential&&mt>=18&&$.length===1&&_>0&&p0({ring:$[0],H:mt,U:xe,V:ve,shell:de,roof:Bt,quad:(...$t)=>K(At,...$t),budget:_});if(Ln&&(_-=Ln.quads),!R)for(const $t of $)x.push({pts:$t,H:mt,owner:B});const ra=!R&&U.sign?Dc($[0],xe,ve):null;for(const $t of $)for(let ne=0,re=$t.length-1;ne<$t.length;re=ne++){const[fe,Re]=$t[re],[Le,Pe]=[$t[ne][0]-fe,$t[ne][1]-Re],se=Math.hypot(Le,Pe);if(se<1e-6)continue;const Ae=$t===$[0]&&ne===ke?.i,wn=B.use===Gt.factory||B.use===Gt.warehouse||B.use===Gt.barn,_n=yt.length||!qt?Ae:$t===$[0]&&Le*xe+Pe*ve<-.8*qt,qe=(U.industrial===!0||["factory","warehouse","barn"].includes(U.building)||(oe||ft==="industrial")&&!U.residential&&se>=9)&&!U.holes?.length,un=(mt-.23)/Math.max(1,W),Qe=wn&&_n&&!R&&se>=6&&mt>=3&&(W===1&&qt>0||qe&&W<=2&&un>=2.7),on=wn?4.6:B.use===Gt.greenhouse?3.2:B.use===Gt.shop?3.3:B.use===Gt.religious?3.8:3.55,Pn=R?Math.max(1,Math.round(se/N)):Qe?Math.max(se>=6?3:1,2*Math.floor(se/on/2)+1):B.use===Gt.house?Ae?Math.min(4,Math.max(1,Math.round(se/4.2))):Math.max(1,Math.min(2,Math.floor(se/6.5))):Math.max(1,Math.round(se/(Ae?on:on*1.4))),jn=Qe?6+Math.min(.86,4.2/un):Q+.1+.8*((I+(ne+1)*.61803398875)%1),Un=(De,Ze,Nn)=>[fe+De*Le,Ze,Re+De*Pe,De*Pn-(Qe||Ae&&B.use===Gt.shop?Math.floor(Pn/2):0),Ze*W/(R?mt:mt-.23),Nn,I],hn=(De,Ze,Nn,Jn)=>K(At,Un(0,De,Jn),Un(1,De,Jn),Un(1,Ze,Jn),Un(0,Ze,Jn),Nn);if(!R&&(U.levels||U.sign&&mt>=18)&&$t===$[0]){const De=new te(Ut??7049602),Ze=new te(10197902),Nn=Yo(se);if(Nn<16&&(!U.housingFloors||Math.abs(Le*xe+Pe*ve)<se*.4)){if(hn(0,3,Ze,0),hn(3,mt-.23,de,0),ra?.has(ne)){const Ue=o.children.length;d.add(o,B,U.sign,fe,Re,Le,Pe,mt,Vt),o.children.length>Ue&&v.push(o.children[Ue])}const an=(Ue,Ye)=>[fe+Ue*Le-Pe*.04/se,Ye,Re+Ue*Pe+Le*.04/se],je=Vt?.stripe??.24,Xe=mt*(Vt?.rise??1)-.23,dn=(Ue,Ye,to,sn,Vn)=>K(At,an(Ue,to),an(Ye,to),an(Ye,sn),an(Ue,sn),Vn);dn(.025,je,3,Xe,De),Vt&&(dn(je+.01,je+.027,3,mt-.23,ie),dn(.86,.98,3,Math.min(.39*mt,15),De),.13*mt>3&&dn(je+.027,.86,3,Math.min(.13*mt,5.5),Ze))}else if(Nn<6)hn(0,mt-.23,de,se>=2.1?jn:0);else{const an=Math.max(1,Math.round((se+1e-9)/12)),je=(Xe,dn,Ue,Ye)=>[fe+Xe*Le-Ue*Pe/se,dn,Re+Xe*Pe+Ue*Le/se,Xe*an*3,dn*W/(mt-.23),Ye,I];for(let Xe=0;Xe<an;Xe++){const dn=Xe/an,Ue=(Xe+1/3)/an,Ye=(Xe+1)/an,to=(sn,Vn,es,ns,Xi,xo)=>K(At,je(sn,es,Vn,xo),je(ns,es,Vn,xo),je(ns,mt-.23,Vn,xo),je(sn,mt-.23,Vn,xo),Xi);to(dn,0,0,Ue,De,jn),to(Ue,.57,0,Ye,de,jn);for(const sn of[Ue,Ye])K(At,je(sn,0,0,0),je(sn,0,.57,0),je(sn,mt-.23,.57,0),je(sn,mt-.23,0,0),ie);K(At,je(Ue,mt-.23,0,0),je(Ye,mt-.23,0,0),je(Ye,mt-.23,.57,0),je(Ue,mt-.23,.57,0),Bt)}}}else{const De=U.residential&&mt>=18&&Yo(se)<=16&&Math.abs(Le*xe+Pe*ve)<.2*se,Ze=!R&&!De&&se>2&&mt>=2.6&&mt<3.5&&B.use!==Gt.other&&(!qt||B.use===Gt.house||B.use===Gt.shop||B.use===Gt.greenhouse||B.use===Gt.barn);Ze&&(B.low??=[]).push(At.pos.length/3),(Ae||Qe)&&(B.front??=[]).push(At.pos.length/3),hn(0,R?mt:mt-.23,de,!De&&se>2&&(mt>=3.5||(qt>0||Ze)&&!R)?jn:0)}R||(Ln?hn(mt-.23,mt+Ln.rise,de,0):hn(mt-.23,mt,ie,0))}if(l){for(let $t=B.start*3+1;$t<At.pos.length;$t+=3)At.pos[$t]+=Xt;for(const $t of $)for(let ne=0;ne<$t.length;ne++){const[re,fe]=$t.at(ne-1),[Re,Le]=$t[ne],Pe=Math.ceil(Math.hypot(Re-re,Le-fe)/(R?16:6));let se=re,Ae=fe;for(let wn=1;wn<=Pe;wn++){const _n=wn/Pe,qe=re+(Re-re)*_n,un=fe+(Le-fe)*_n,Qe=Ko(l,se,Ae,qe,un)-.2;if(Qe<Xt-.2){const on=zn||B.hallPlinth?Math.max(Qe,Xt-.32):Qe;if(K(At,[se,on,Ae],[qe,on,un],[qe,Xt,un],[se,Xt,Ae],ie),on>Qe){const Pn=(jn,Un,hn)=>[jn,Un,hn,Math.hypot(jn-re,hn-fe),on-Un,0,-1];K(At,Pn(se,Qe,Ae),Pn(qe,Qe,un),Pn(qe,on,un),Pn(se,on,Ae),ie)}}se=qe,Ae=un}}}B.end=At.pos.length/3,!U.roofEvidence&&(R?tt++:U.size?q++:V++)}}_t(vt,gt);const Mt=T("roads");for(const O of t.roads){const st=Vo(O);let pt;for(const R of O.points){const U=p(R);if(pt&&ta(pt,U,n/2+st,s/2+st)){O.bridge===!0?ct++:nt++;break}pt=U}}const Ft=[];for(const O of A.roads){const{paving:st,curb:pt,margin:R}=m.startRoad(O,Mt.pos.length/3),U=O.points.map(p),J=Vo(O);if(O.bridge===!0){P0(U,J,k.get(O),(...rt)=>K(Mt,...rt),x,st);continue}const $=Ui(U,J+R);let lt=0;for(let rt=1;rt<U.length;rt++){const[kt,wt]=U[rt-1],[Pt,zt]=U[rt],It=Pt-kt,Ot=zt-wt,mt=Math.hypot(It,Ot);if(mt<.01)continue;const At=(Yt,ce,ee,oe=0,P=0)=>{const B=$[rt-1],Q=$[rt],I=Ot/mt,N=-It/mt;return[kt+It*Yt+ce*((B?.[0]??I)*(1-Yt)+(Q?.[0]??I)*Yt),ee,wt+Ot*Yt+ce*((B?.[1]??N)*(1-Yt)+(Q?.[1]??N)*Yt),ce,lt+mt*Yt,oe,P]},Xt=O.roadClass==="path"?.106:.12;for(const[Yt,ce,ee]of[[J+R,.087,pt],[J,Xt,st]]){const oe=Yt===J?J:0;for(const[P,B,Q]of oe?ji(k.get(O),lt,mt):[[0,1,0]]){if(Q&&oe&&mt*(B-P)>=9&&O.width>=4.5&&O.width<=8&&!O.lanes){const I=O.points[rt-1],N=O.points[rt],W=G=>[I[0]+G*(N[0]-I[0]),I[1]+G*(N[1]-I[1])];Ft.push({first:Mt.pos.length/3,line:O,a:W(P),b:W(B)})}K(Mt,At(P,Yt,ce,oe,Q),At(P,-Yt,ce,oe,Q),At(B,-Yt,ce,oe,Q),At(B,Yt,ce,oe,Q),ee)}for(const P of rt===1?[0,1]:[1]){if($[rt-1+P])continue;const B=Q=>[kt+It*P+Yt*Math.cos(Q*Math.PI/6),ce-.009,wt+Ot*P+Yt*Math.sin(Q*Math.PI/6)];for(let Q=0;Q<12;Q++)E(Mt,At(P,0,ce-.009),B(Q),B(Q+1),ee)}}lt+=mt}}for(const{line:O,tris:st}of pc(A.roads,p)){const{paving:pt}=m.startRoad({...O,lanes:1,width:3},Mt.pos.length/3);for(const[R,U,J]of st)E(Mt,R,U,J,pt)}if(S.length){m.startRoad({surface:"asphalt"},Mt.pos.length/3);const O=new te(15329503);for(const[st,pt,R,U]of S)K(Mt,st,pt,R,U,O)}function Dt(){for(const[O,st]of D){if(!st.pos.length)continue;const pt=new _e;if(pt.setAttribute("position",new ue(st.pos,3)),pt.setAttribute("color",new ue(st.rgb,3)),pt.computeVertexNormals(),pt.setAttribute("street",new ue(st.attr,4)),O!=="roads"){const U=new Uint8Array(st.pos.length/3);for(const J of st.parts){const $=J.brickHouse?80:0;U.fill((J.wallPaint??J.use)+$,J.start,J.end);for(const lt of J.low||[])U.fill(J.use+20+$,lt,lt+6);for(const lt of J.front||[])U.fill(U[lt]+40,lt,lt+6)}pt.setAttribute("facadeUse",new ii(U,1))}O==="roads"&&(m.bindRoads(pt),l&&$o(pt,l));const R=new Be(pt,O==="roads"?m.road:m.wall);R.userData.siteBackdrop=!0,R.userData.__noGtao=!0,R.receiveShadow=!0,o.add(R),st.mesh=R,O==="skyline"&&(R.name="원경 건물"),O!=="roads"&&F.push({mesh:R,parts:st.parts,far:O==="skyline",outside:!1})}D.clear()}Dt();const Tt=F.length,Qt=x.length,Zt=ti(z,p,l);Zt&&o.add(Zt);const jt=ti(C,p,l);jt&&(jt.visible=!1,jt.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(jt));const Wt=[[0,0],[-n/2,-s/2],[n/2,-s/2],[-n/2,s/2],[n/2,s/2]],Kt=Je-Math.max(Math.abs(r[0]),Math.abs(r[1]));let Nt,Y,ht;function Ct(O){if(ht===O)return;ht=O;const st=Bu(O,r),pt=Mt.mesh?.geometry.attributes.roadInfo;let R=!1,U=0;if(pt)for(const J of Ft){const $=st&&Du(st,J.line,J.a,J.b);if($&&U++,!!$!=!!J.active){J.active=!!$,R=!0;for(let lt=J.first;lt<J.first+6;lt++)pt.setXYZ(lt,pt.getX(lt),$?2:0,$?1:0)}}R&&(pt.needsUpdate=!0),Y&&(Y.removeFromParent(),Y.geometry.dispose(),Y.material.dispose(),Y=null),st&&(Y=Ru(Eu(st,t,p,n,s),l)),Y&&o.add(Y),o.userData.aerialPaint=U,o.userData.aerialCars=Y?.userData.count||0}const ut=Di(x,j.userData.treeShadows,l);if(ut&&l){const O=ut.mesh.geometry;ut.mesh.geometry=ts(O,l,!0),O.dispose()}ut&&o.add(ut.mesh);const at=l0(o,Z);return{group:o,shore:w,count:V,distantCount:tt,illustrated:q,omitted:it,cutRoads:nt,cutBridges:ct,walls:x,level:l,setAerial(O,st,pt){const R=F.splice(Tt);for(const{mesh:J}of R)J.removeFromParent(),J.geometry.dispose();if(x.length=Qt,O&&ft==="industrial"&&st?.near){const J=Gu(st.near,t,r);J.length&&(_t(J,null),Dt())}o.userData.inferredHalls=F[Tt]?.parts.length||0,(R.length||o.userData.inferredHalls)&&(Nt=null,ut?.refresh());const U=O&&st?.near?Array.isArray(pt)?pt:Ya(st.near,t.roads,r):[0,0];Yu(F,O?st:null,U),Ct(O?st?.near:null),m.setAerial(O),b=O===!0,y()},baseAt:(O,st,pt)=>H.get(O)?.base??l?.(st,pt)??0,displayed:O=>!!H.get(O)?.mesh?.visible,lighting(O){j.userData.applyWater?.(O),j.userData.applySeason?.(O),L?.material.userData.apply?.(O),Zt?.material.userData.weather(O.weather),jt?.material.userData.weather(O.weather),m.apply(O),g=O.night;const st=O.sun;ut?.paint(O.weather,O.night,st?.dir?{dir:[-st.dir[0],st.dir[1],st.dir[2]]}:st,O.season)},update(O,st=!1){jt&&(jt.visible=st);const pt=n/2-O.position.x,R=O.position.z-s/2,U=O.position.y;if(!Nt||Nt.x!==pt||Nt.z!==R||Nt.h!==U||Nt.walking!==st){Nt={x:pt,h:U,z:R,walking:st};let J=!1;for(const $ of F)if($.far){const lt=Math.max(Math.hypot(pt,R),Math.hypot(n,s)/2)>=Kt;(lt||$.outside)&&Xs($,Wt,pt,U,R,st),$.outside=lt}else Xs($,Wt,pt,U,R,st)&&(J=!0);J&&(at.sync?.(),ut?.refresh())}y()},dispose(){o.removeFromParent(),ut?.dispose(),j.removeFromParent();for(const O of j.children)O.geometry.dispose(),O.material.dispose();at();for(const O of o.children)O.geometry.dispose();Y?.material.dispose(),ht=null,L?.material.dispose(),Zt?.material.dispose(),jt?.material.dispose(),d.dispose(),m.dispose(),w?.dispose()}}}function Q0(t,e){if(!t?.sun||!e?.sun)return!1;const r=t.sun,n=e.sun;if(r.alt!==n.alt||r.az!==n.az||!r.dir||!n.dir||r.dir.length!==n.dir.length||r.dir.some((a,i)=>a!==n.dir[i]))return!1;const s=Object.keys(t);return s.length===Object.keys(e).length&&s.every(a=>a==="sun"||Object.hasOwn(e,a)&&Object.is(t[a],e[a]))}function sh(t,e,r,n){const{scene:s,camera:a,w:i,d:f}=t;let l,o,c,u,h,p;const m=s.children.find(L=>L.userData.reviewGround),x=m?.geometry?.type==="PlaneGeometry"&&m.rotation.x===-Math.PI/2&&m.material?.isMeshBasicMaterial&&m.geometry.parameters.width>=960&&m.geometry.parameters.height>=960,d=s.children.filter(L=>L.userData.yardStripe),g=new Set,b={value:null},v=[-.55,.64,.53],y=x?du(t,m,n):null;let w=null,A=null;function k(){if(!(!o?.group.visible||!p))return m?.geometry?.orbitSurface?.(i/2-a.position.x,a.position.z-f/2)}function M(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function S(){if(M(),!!c){y?.pause(),e.walkSurface=null,e.siteSolids=null,p?.(),p=null,h?.apply(null),l?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const L of g)L.visible=!0;g.clear()}}function C(){if(c){if(o){o.group.visible=!0;for(const D of d)D.visible&&(g.add(D),D.visible=!1);o.update(a,!!(e.fp?.on||e.fp?.trans)),o.lighting(c);const L=new Map;for(const{pts:D,owner:F}of o.walls||[])L.has(F)||L.set(F,[]),L.get(F).push(D.map(([H,T])=>[i/2-H,f/2+T]));e.siteSolids=[...L.values()]}if(u&&(u.visible=!0),l.apply({...c,mapped:!!o}),b.value=c.sun?.dir||v,o?.level&&!p&&(p=Af(s,o.level,{...c,w:i,d:f,groundSun:b,grain:l.grain,shore:o.shore})),p){const L=o.level,D=Math.min(220,Math.min(m.geometry.parameters?.width??960,m.geometry.parameters?.height??960)/2-1);e.walkSurface={cx:i/2,cz:f/2,radius:D,height(F,H){const T=i/2-F,E=H-f/2,K=D/Math.max(D,Math.hypot(T,E));return L(T*K,E*K)}}}h.apply(c),p?y?.show(c,o,L=>{const D={...c,sun:L};e.siteSun=L?.alt>0?L:null,r(e.siteSun?"현장":"기본"),o.lighting(D),l.relight(),b.value=L?.dir||v}):(y?.dispose(),y?.showVector(c,o)),n()}}function z(L,D=!1){if(D&&Q0(c,L)||!L&&!c)return;if(S(),(!L?.data||c?.data!==L.data||c?.terrain!==L.terrain||c?.bearing!==L.bearing||c?.offset!==L.offset)&&(o?.dispose(),o=null),(!u||!L||c?.terrain!==L.terrain||c?.offset!==L.offset||c?.bearing!==L.bearing||c?.data!==L.data||c?.season!==L.season||c?.weather!==L.weather||c?.night!==L.night)&&(u?.dispose(),u=null),c=e.siteContext=L,!c){y?.dispose(),r("기본");return}try{l??=Su(t),h??=gr(t),L.data&&!o&&(o=q0({...L,w:i,d:f,connected:x,wake:n}),s.add(o.group)),L.terrain&&!u&&(u=Vr({...L,w:i,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&s.add(u)),e.siteSun=L.sun?.alt>0?L.sun:null,r(e.siteSun?"현장":"기본"),C()}catch(H){throw S(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=e.siteContext=null,r("기본"),H}}function j(){S(),y?.dispose(),u?.dispose(),u=null,l?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,l=null,c=null}return e.siteContext&&z(e.siteContext),{beforeFrame(L){return A=L,n(),()=>{A===L&&(A=null)}},apply:z,suspend:S,resume:C,dispose:j,active:()=>!!c,clearOrbit(){const L=k();L&&Number.isFinite(L.minimum)&&(a.position.y=Math.max(a.position.y,L.minimum))},finishBuildingTap(){e.tx=null,e.on=!1},onBuilding:(L,D)=>!!o?.group.visible&&ol(t,e,L,D,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const L=A;if(L&&(A=null,L(),!c))return!1;if(o&&!e.fp?.on&&!e.fp?.trans&&a.position.y>40){const D=w&&a.near===w.near?w.base:a.near,F=a.position.y-(k()?.ground??0),H=Math.max(D,Math.min(12,F/32));H!==a.near&&(a.near=H,a.updateProjectionMatrix(),w={base:D,near:H})}else M();return o?.update(a,!!(e.fp?.on||e.fp?.trans)),o&&Wr(t.renderer.domElement,a,c.bearing),nl(t,c,o,e.fp?.on||e.fp?.trans),!!l.update()||!!L}}}const Bo=(t,e,r)=>Math.max(e,Math.min(r,t));function Z0({data:t,bearing:e=180,offset:r=[0,0]},n,s,a){const i=k=>bn(k,e,r),f=[];for(const k of t.extra?[...t.buildings,...t.extra]:t.buildings){const M=xr(k,i);if(!M||Xn(M[0],n,s,M.slice(1)))continue;const S=Math.sqrt(Jt(k,r,!0)),C=Bo(k.height||5,2,400);let z=0,j=0;for(const L of M[0])z+=L[0],j+=L[1];f.push({distance:S,height:C,angle:Math.atan2(z,j)})}f.sort((k,M)=>k.distance-M.distance);const l=t.roads.map(k=>Math.sqrt(Jt(k,r,!1))).sort((k,M)=>k-M),o=Math.max(n,s),c=f.slice(0,4),u=Math.max(0,...c.map(k=>k.height)),h=c[0]?.distance||0,p=l.length?Math.min(l[0]+9,c.length?2*h+35:1/0):0,m=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(p,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let x=Math.PI-.58,d=-1/0;for(let k=0;k<12;k++){const M=Math.PI-.58+k*Math.PI/6;let S=0;for(const C of c){const z=Math.cos(M-C.angle);S+=(z>.65?-3:-z)/(1+C.distance/50)}S>d&&(d=S,x=M)}const g=na({data:t,bearing:e,offset:r},n,s).filter(k=>k.kind!=="road"&&k.distance<100),b=g.filter((k,M)=>g.findIndex(S=>S.name===k.name)===M).slice(0,3);let v=m;if(b.length){let k=0,M=0;for(const S of b){const C=S.height>20?1.85:1;k+=C*S.x/S.distance,M+=C*S.z/S.distance,v=Math.max(v,Math.min(105,S.distance+12+S.height*.25))}Math.hypot(k,M)>.45&&(x=Math.atan2(-k,-M))}const y=b.length&&t.extra?.length?1.06:Bo(.84+u*.002,.84,1.04),w=a>=1.8,A=Math.max(v*2/Bo(a,.42,1.22),Math.hypot(n,s)*(w?1.85:1.55)/Bo(a,.42,1));return{rx:y,ry:x,span:A,vx9:w?-.15:0,vy9:w?.087:0}}function ih(t,e,r,n,s){if(!t?.data)return!1;const{rx:a,ry:i,span:f,vx9:l,vy9:o}=Z0(t,e,r,n.aspect),c={rx:a,ry:-i,zoom:.88,dk9:1,vx9:l,vy9:o};if(!s(c))return!1;const h=2*(Math.hypot(n.position.x-e/2,n.position.z-r/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return s({...c,dk9:Math.max(1.5,f/h)})}export{ah as Controls,ih as moveOverview,sh as siteView};
