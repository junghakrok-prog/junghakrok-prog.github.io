const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-aDyFWSVg.js","./vendor-three-Bqw9Q3Fk.js"])))=>i.map(i=>d[i]);
import{d as Wt,bT as Rn,j as Q,cD as za,cG as $r,e as Jr,r as ti,_ as ei}from"./index-Cjsf85EN.js";import{bM as ni,bN as vo,bO as oi,bP as la,bQ as ai,bR as si,bS as or,bT as ar,bU as os,bV as ri,bW as ii,bX as li,bY as ci,bZ as fi,b_ as sr,b$ as as,c0 as ui,c1 as ss,c2 as hi,c3 as di,c4 as pi,c5 as mi,c6 as gi,c7 as Za,c8 as te,c9 as Pa,ca as $e,cb as bn,cc as _o,cd as xi,ce as rs,cf as Xn,cg as ta,ch as is,ci as vi,cj as bi}from"./usePreviewWarm-BHwJQ00W.js";import{V as Ae,D as Dn,k as rr,l as yi,L as Je,w as Vo,ar as An,al as wi,I as ja,y as En,B as Ee,F as he,ay as In,x as yn,M as Ie,f as ee,az as ir,m as uo,t as qa,r as Kn,s as ea,J as Yn,aw as lr,aA as cr,X as Ua,ao as Gn,ap as Xa,R as ho,aB as fr,ah as $n,b as cn,O as Mi,o as Si,aC as ca,aD as fa,aE as ki,W as ur,aF as Li,S as po,a9 as hr,n as mo,aG as Ai,aH as ls,C as Ci,aI as zi,T as Pi,a5 as dr,aJ as ji,a2 as Ui,aK as Fi}from"./vendor-three-Bqw9Q3Fk.js";import{n as na,f as Ri,s as eo,l as cs,a as pr,t as We,b as rn,c as mr,i as go,d as Ii}from"./siteSources-retry-CkrZZVKl.js";import{l as ua,a as Bi,b as Di,s as tn,h as gr,c as Ei,d as Hi,e as xr,f as Ni,g as _i,m as Vi,t as Ti}from"./siteEnvironment-retry-DPqkho4C.js";import{b as fs}from"./siteLocator-retry-BBKaFB4e.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-2IJyHGvG.js";function Wi(t,e,l){const n=t*Math.PI/180,r=Math.sin(n),a=Math.cos(n);return Math.atan2(-r*e-a*l,a*e-r*l)*180/Math.PI}const To=new WeakMap;function vr(t,e){t.style.setProperty("--north",e+"deg")}function Gi(t,e){const l=To.get(t)||{};return l.node=e,To.set(t,l),l.angle!=null&&vr(e,l.angle),()=>{l.node===e&&(l.node=null)}}function Oi(t,e,l){if(!t||!Number.isFinite(l))return;e.updateMatrixWorld();const n=e.matrixWorld.elements,r=Math.round(Wi(l,n[0],n[2])*10)/10;let a=To.get(t);a||To.set(t,a={}),r!==a.angle&&(a.angle=r,a.node&&vr(a.node,r))}const qn=new WeakMap,De=new Ae,Qi=135;function Zi(t,e=!1,l=!1){return l?1.04:!Number.isFinite(t)||t<=0?1:e?t<=35?1:Math.max(.82,Math.round((1-(t-35)*.18/100)*1e3)/1e3):t<=90?1:Math.max(.78,Math.round((1-(t-90)*.22/470)*1e3)/1e3)}function qi(t,e,l=!1){return l?8:t>0&&e>0?Math.max(12,Math.min(20,Math.round(Math.sqrt(t*e)/46))):16}function Xi(t){const e=qn.get(t);e&&(e.signature="",e.nodeSizes.clear())}function us(t){const e=qn.get(t);e?.expanded&&(e.expanded=null,e.signature="",e.nodeSizes.clear())}function Ki(t,e,l={}){const n={host:e,expanded:null,onExpand:l.onExpand||null,nodeSizes:new Map,visibleRects:[],blockedCache:null,blockedAt:0};qn.set(t,n);let r=null;const a=u=>{n.expanded!==u&&(n.expanded=u,n.signature="",n.nodeSizes.clear(),n.onExpand?.(u))},s=(u,h)=>{for(let m=n.visibleRects.length-1;m>=0;m--){const g=n.visibleRects[m];if(g.kind!=="road"&&u>=g.left-6&&u<=g.right+6&&h>=g.top-6&&h<=g.bottom+6)return g.name}return null},f=u=>{!u.isPrimary||u.button!==0||(r={id:u.pointerId,x:u.clientX,y:u.clientY,t:u.timeStamp})},i=u=>{r&&(r.id!==u.pointerId||Math.hypot(u.clientX-r.x,u.clientY-r.y)>6)&&(r=null)},o=u=>{const h=r;if(r=null,!h||h.id!==u.pointerId||u.timeStamp-h.t>500||n.host?.hidden)return;const m=s(u.clientX,u.clientY);m?(a(n.expanded===m?null:m),u.stopImmediatePropagation?.(),u.stopPropagation?.()):n.expanded&&a(null)},c=()=>{r=null};return typeof t?.addEventListener=="function"&&(t.addEventListener("pointerdown",f,{capture:!0,passive:!0}),t.addEventListener("pointermove",i,{capture:!0,passive:!0}),t.addEventListener("pointerup",o,{capture:!0}),t.addEventListener("pointercancel",c,{capture:!0,passive:!0})),()=>{typeof t?.removeEventListener=="function"&&(t.removeEventListener("pointerdown",f,!0),t.removeEventListener("pointermove",i,!0),t.removeEventListener("pointerup",o,!0),t.removeEventListener("pointercancel",c,!0)),qn.get(t)===n&&qn.delete(t)}}function hs(t,e,l,n,r=16){const a=new Set,s=[];for(const f of t){const{name:i,half:o}=f;let{x:c,y:u}=f;const h=f.boxH??30,m=f.gapY??(f.boxH!=null?Math.max(22,h+4):34),g=i.replace(/\s+/gu,"").toLowerCase();if(!a.has(g)){if(f.expanded){if(c<-24||c>e+24||u<4||u>l+24)continue;const x=Math.min(o+6,e/2),d=Math.max(e-o-6,e/2),p=Math.min(Math.max(28,h+2),l-6);c=Math.max(x,Math.min(d,c)),u=Math.max(p,Math.min(l-6,u))}else if(c<o+5||c>e-o-5||u<Math.max(28,h+2)||u>l-6||n.some(([x,d,p,v])=>c+o>x&&c-o<p&&u>d&&u-h<v))continue;if(!s.some(x=>Math.abs(c-x.x)<o+x.half+6&&Math.abs(u-x.y)<Math.max(m,x.gapY??34))&&(s.push(c===f.x&&u===f.y?f:{...f,x:c,y:u}),a.add(g),s.length>=r))break}}return s}function Yi([t,e,l],[n,r,a],s){const f=n-t,i=a-l;if(r<.75*Math.hypot(f,i))return!0;for(const{pts:o,H:c,owner:u}of s){const h=u?.H??c;if(h<=Math.min(e,r)||!u?.mesh?.visible)continue;let[m,g]=o.at(-1);for(const[x,d]of o){const p=x-m,v=d-g,b=f*v-i*p;if(Math.abs(b)>1e-8){const y=((m-t)*v-(g-l)*p)/b;if(y>0&&y<1&&e+y*(r-e)<h){const w=((m-t)*i-(g-l)*f)/b;if(w>=0&&w<=1)return!0}}m=x,g=d}}return!1}function $i(t,e,l){const[n,r,a,s]=l?[e.top-t.top,t.right-e.right,e.bottom-t.top,t.right-e.left]:[e.left-t.left,e.top-t.top,e.right-t.left,e.bottom-t.top];return[n-4,r-4,a+4,s+4]}function Ji(t,e,l){let n=!1;for(let r=0,a=t.length-1;r<t.length;a=r++){const[s,f]=t[r],[i,o]=t[a];f>l!=o>l&&e<(i-s)*(l-f)/(o-f)+s&&(n=!n)}return n}const ds=new WeakMap;function tl(t){let e=ds.get(t);if(!e){e=[1/0,1/0,-1/0,-1/0];for(const[l,n]of t.pts)e[0]=Math.min(e[0],l),e[1]=Math.min(e[1],n),e[2]=Math.max(e[2],l),e[3]=Math.max(e[3],n);ds.set(t,e)}return e}function el([t,e,l],[n,r,a],s,f=2.5){const i=n-t,o=a-l,c=Math.hypot(i,o);if(c<4)return!1;const u=Math.min(t,n),h=Math.max(t,n),m=Math.min(l,a),g=Math.max(l,a);for(const x of s||[]){const{pts:d,H:p,owner:v}=x,[b,y,w,k]=tl(x);if(w<u||b>h||k<m||y>g)continue;const M=v?.H??p;if(M<=Math.min(e,r)||v?.mesh?.visible===!1||Ji(d,t,l))continue;let[S,L]=d.at(-1);for(const[A,C]of d){const U=A-S,z=C-L,F=i*z-o*U;if(Math.abs(F)>1e-8){const j=((S-t)*z-(L-l)*U)/F;if(j*c>f&&j<.98&&e+j*(r-e)<M){const H=((S-t)*o-(L-l)*i)/F;if(H>=0&&H<=1)return!0}}S=A,L=C}}return!1}function nl([t,e,l],[n,r,a],s,f,i){let o=.01,c=.99;const u=[[t,n,0,s],[e,r,0,f],[l,a,0,i]];for(const[h,m,g,x]of u){const d=m-h;if(Math.abs(d)<1e-8){if(h<=g||h>=x)return!1;continue}let p=(g-h)/d,v=(x-h)/d;if(p>v&&([p,v]=[v,p]),o=Math.max(o,p),c=Math.min(c,v),o>=c)return!1}return!0}function ol(t,e,l,n,r,a,s){let f=1/0,i=1/0,o=-1/0,c=-1/0,u=0;for(const y of[0,e])for(const w of[0,n])for(const k of[0,l]){if(De.set(y,w,k).project(t),De.z<-1||De.z>1)continue;u++;const M=(De.x+1)*r/2,S=(1-De.y)*a/2;f=Math.min(f,M),o=Math.max(o,M),i=Math.min(i,S),c=Math.max(c,S)}De.set(e/2,Math.min(2,n*.5),l/2).project(t);const h=(De.x+1)*r/2,m=(1-De.y)*a/2;if(u<4||!Number.isFinite(f))return[h-24/s,m-22/s,h+24/s,m+20/s];const g=r*.46,x=a*.44,d=Math.min(g,Math.max(44/s,o-f+14/s)),p=Math.min(x,Math.max(40/s,c-i+12/s)),v=(f+o)/2,b=(i+c)/2;return[v-d/2,b-p/2,v+d/2,b+p/2]}function al({renderer:t,camera:e,w:l,d:n,h:r,scene:a},s,f,i){const o=t.domElement,c=qn.get(o);if(!c)return;const{host:u}=c,h=!!i;if(!f?.group.visible){u.hidden=!0,c.visibleRects=[];return}u.hidden=!1,e.updateMatrixWorld();const m=e.matrixWorld.elements.join(",")+"|"+e.projectionMatrix.elements.join(",")+"|"+(h?1:0)+"|"+(c.expanded||"");if(c.signature===m&&c.layout===f&&c.width===o.width&&c.height===o.height)return;c.layout!==f&&(c.places=na(s,l,n),c.nodeSizes.clear());const g=c.width!==o.width||c.height!==o.height;c.walking!==h&&(c.walking=h,u.setAttribute?.("data-walking",String(h)),c.nodeSizes.clear(),c.blockedCache=null),g&&(c.nodeSizes.clear(),c.blockedCache=null),Object.assign(c,{layout:f,signature:m,width:o.width,height:o.height});const x=u.clientWidth,d=u.clientHeight;if(!(x>0&&d>0))return;const p=u.getBoundingClientRect(),v=!!globalThis.__rot90,b=p[v?"height":"width"]/x||1,y=[...u.children],w=new Map;for(const _ of y){const N=_.dataset?.place;N&&w.set(N,_)}const k=[],M=a?.userData?.__neoBounds?.topH||r||5;h||k.push(ol(e,l,n,M,x,d,b));const S=u.parentElement?.querySelector?.(".ns-stamp");S&&S.offsetWidth>0&&k.push([S.offsetLeft-6,S.offsetTop-5,S.offsetLeft+S.offsetWidth+6,d]),k.push([0,0,x,Math.min(d*.12,46/b)],[0,d-42/b,x,d]);const L=typeof performance<"u"?performance.now():0;if(!c.blockedCache||L-c.blockedAt>220){const _=[],Z=(u.closest?.(".quote-shell")||u.parentElement?.parentElement)?.querySelectorAll?.("[data-ov9],.neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand,.fp-hud,.neo-palette,.neo-float-palette,.draft-float,.quote-progress")||[],st=(p.width||x)*.85,tt=(p.height||d)*.85,ft=new Set,vt=wt=>{if(!wt||ft.has(wt)||wt===u||wt===o||wt===S||wt.contains?.(u)||wt.contains?.(o))return;ft.add(wt);const ht=wt.getBoundingClientRect?.();ht&&ht.width>0&&ht.height>0&&(ht.width<st||ht.height<tt)&&_.push($i(p,ht,v))};for(const wt of Z)vt(wt);for(const wt of[o?.parentElement,o?.parentElement?.parentElement])for(const ht of wt?.children||[]){const Pt=ht.getBoundingClientRect?.();Pt&&Pt.width>0&&Pt.height>0&&Pt.width<(p.width||x)*.55&&Pt.height<(p.height||d)*.35&&vt(ht)}c.blockedCache=_,c.blockedAt=L}const A=[...k.map(_=>_.map(N=>N*b)),...c.blockedCache],C=[l/2-e.position.x,e.position.y,e.position.z-n/2],U=[e.position.x,e.position.y,e.position.z],z=c.expanded?[...c.places.filter(_=>_.name===c.expanded),...c.places.filter(_=>_.name!==c.expanded)]:c.places,F=[],j=[];for(const _ of z){const N=h&&_.kind==="road",Z=f.baseAt?.(_.block,_.x,_.z)??0;if(!h&&_.kind==="road"&&Yi([_.x,Z+1,_.z],C,f.walls)||_.block&&!f.displayed(_.block))continue;const st=w.get(_.name);if(!st)continue;let tt=c.nodeSizes.get(st);tt||(tt={w:st.offsetWidth||64,h:st.offsetHeight||26},c.nodeSizes.set(st,tt));const ft=c.expanded===_.name,vt=N?[.06]:h?[Math.min(Math.max(_.height*.45,3.8),8.5),Math.max(3.6,_.height+1)]:_.height>14?[_.height+1.2,_.height*.55,_.height*.25]:[_.height>0?_.height+(_.kind==="park"?4:1.2):_.kind==="park"?4:_.kind==="road"?1:3.5];for(const[wt,ht]of N?_.walkPoints:[[_.x,_.z],..._.near?[_.near]:[]]){if(N){const nt=Math.hypot(wt-C[0],ht-C[2]);if(nt<3||nt>28)continue}const Pt=l/2-wt,bt=n/2+ht;for(const nt of vt){const Mt=nt+(N?f.baseAt?.(null,wt,ht)??0:Z),G=Math.hypot(Pt-e.position.x,Mt-e.position.y,bt-e.position.z);if(h&&G>Qi||(h||e.position.y<M+6)&&nl(U,[Pt,Mt,bt],l,M,n)||(De.set(Pt,Mt,bt).project(e),De.z>1||De.z<-1))continue;const xt=(1+De.x)*x/2,et=(1-De.y)*d/2;if(!ft&&(xt<0||xt>x||et<0||et>d)||el([wt,Mt,ht],C,f.walls,N?0:h?2.5:15))continue;const Ft=_.kind==="road"?1:Zi(G,h,ft),At=tt.w*b*Ft/2,It=tt.h*b*Ft,Bt={..._,node:st,x:xt*b,y:et*b,half:At,boxH:It,scaleFactor:Ft,camDist:G,expanded:ft};N?(Bt.y+=It/2,Bt.score=Math.abs(xt/x-.5)+Math.abs(et/d-.68)+Math.abs(G-9)*.015,j.push(Bt)):F.push(Bt)}}}const H=qi(x*b,d*b,h),V=hs(F,x*b,d*b,A,H);if(j.length&&V.length<H){j.sort((N,Z)=>N.score-Z.score);const _=A.concat(V.map(N=>[N.x-N.half-6,N.y-N.boxH-6,N.x+N.half+6,N.y+6]));V.push(...hs(j,x*b,d*b,_,1))}const E=new Map;for(const _ of V)E.set(_.node,_);const X=[];for(const _ of y){const N=E.get(_);if(!N){_.style.visibility="hidden";continue}_.style.visibility="visible";const Z=Math.round(N.x/b*2)/2,st=Math.round(N.y/b*2)/2,tt=N.scaleFactor??1;_.style.transform=tt===1?`translate(${Z}px,${st}px) translate(-50%, -100%)`:`translate(${Z}px,${st}px) translate(-50%, -100%) scale(${tt})`;const ft=N.expanded||N.camDist<=140?1:Math.max(.86,Math.round((1-(N.camDist-140)*.14/450)*100)/100);if(_.style.opacity=ft===1?"":String(ft),!v&&Number.isFinite(p.left)&&Number.isFinite(p.top))X.push({name:N.name,kind:N.kind,left:p.left+N.x-N.half,right:p.left+N.x+N.half,top:p.top+N.y-N.boxH,bottom:p.top+N.y});else if(v&&typeof _.getBoundingClientRect=="function"){const vt=_.getBoundingClientRect();X.push({name:N.name,kind:N.kind,left:vt.left,right:vt.right,top:vt.top,bottom:vt.bottom})}}c.visibleRects=X}function sl({camera:t,renderer:e,w:l,d:n,h:r,scene:a,canApproach:s},f,i,o,c){if(f.fp?.on||f.fp?.trans||f.pending||f.pendingArm||f.dir==="dragOpen"||f.dir==="pinch"||f.dir==="armedPlace"||f.dir==="scroll"||f.dir==="tapOnly")return!1;const{left:u,top:h,width:m,height:g}=e.domElement.getBoundingClientRect();if(!(m>0&&g>0))return!1;const x=a.userData.__neoBounds?.topH||r||4,d=new Ae;let p=1/0,v=-1/0,b=1/0,y=-1/0;for(const M of[0,l])for(const S of[0,x])for(const L of[0,n]){if(d.set(M,S,L).project(t),!(d.z>=-1&&d.z<=1))return!1;const A=u+m*(1+(c?d.y:d.x))/2,C=h+g*(1+(c?d.x:-d.y))/2;p=Math.min(p,A),v=Math.max(v,A),b=Math.min(b,C),y=Math.max(y,C)}if(v-p>m*.46||y-b>g*.46)return!1;const w=(i-(p+v)/2)/Math.max(22,(v-p)*.55),k=(o-(b+y)/2)/Math.max(22,(y-b)*.55);return w*w+k*k<=1&&s?.(i,o)!==!1}function rl(t,e,l){let n;const r=()=>{n=null};function a(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const c=e();!c||o.target!==c.element||!c.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:c,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function f(o){s(o);const c=n;if(r(),!c||!o.isPrimary||o.button!==0||o.timeStamp-c.time>420)return;const u=e();u===c.ctrl&&o.target===u.element&&u.site.onBuilding(o.clientX,o.clientY)&&l(u)&&u.site.finishBuildingTap()}const i={pointerdown:a,pointermove:s,pointerup:f,pointercancel:r,wheel:r,blur:o=>{o.target===t&&r()},resize:r};for(const[o,c]of Object.entries(i))t.addEventListener(o,c,{capture:!0,passive:!0});return()=>{r();for(const[o,c]of Object.entries(i))t.removeEventListener(o,c,!0)}}const il={spring:"04",summer:"07",autumn:"10",winter:"01"},ll=t=>["winter","spring","summer","autumn","winter"][Math.floor(t/3)];function Vn(t,e=Date.now()){const l=new Date(e+324e5).toISOString(),{pin:n,season:r,day:a,bearing:s,forecast:f}=t,i=r==="now"?l.slice(0,10):l.slice(0,5)+il[r]+"-15",o=a==="now"?l.slice(11,16):a,c=h=>ni({...n,date:i,time:h,bearing:s});let u=c(o>"17:00"?"17:00":o);return u&&u.alt<=0&&o<"17:00"&&(u=c("17:00")),u&&u.alt<=0&&(u=c("16:00")),(!u||u.alt<=0)&&(u=null),{...t,sun:u,night:!1,season:r==="now"?ll(+i.slice(5,7)):r,weather:f?.weather||t.weather}}function cl(t,e,l,n=globalThis){let r=!1,a,s,f;const i=()=>{r||(r=!0,a?.(),s!==void 0&&n.clearTimeout(s),e=l=a=s=f=null)},o=c=>{if(r)return;const u=l;i(),u(c)};return t.then(c=>{if(r)return;const u=e();if(!c.detail||!u?.beforeFrame||n.document?.hidden)return o(c);f=c,c.detail.then(h=>{r||o({...f,...h,detail:null})}),a=u.beforeFrame(()=>o(f)),s=n.setTimeout(()=>o(f),100)}),i}const fl={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ul(t,e,l,n,r){const a=t[e-1],s=t[e];let f=a[0]+l*(s[0]-a[0]),i=a[1]+l*(s[1]-a[1]),o=0;for(let c=r>0?e:e-1;c>=0&&c<t.length&&o<n;c+=r){const[u,h]=t[c],m=Math.hypot(u-f,h-i);if(!m)continue;const g=Math.min(n-o,m);f+=(u-f)*g/m,i+=(h-i)*g/m,o+=g}return{x:f,y:i,length:o}}function hl({road:t,index:e,along:l,len:n},r){if(typeof r?.elevation!="function"||t.bridge)return;const a=g=>ul(t.points,e,l/n,50,g),s=a(-1),f=a(1),i=s.length+f.length,o=f.x-s.x,c=f.y-s.y;if(i+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,c)<.9*i)return;const u=r.elevation(f.x,f.y)-r.elevation(s.x,s.y);if(!Number.isFinite(u)||Math.abs(u)+1e-9<Math.max(3,i*.035))return;const h=Math.atan2(o*Math.sign(u),c*Math.sign(u))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(h)+8)%8]+"쪽 오르막 추정"}function dl(t,e,l){const n=Ri(t,e);if(!n)return"";const r=n.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",fl[r.surface],r.lanes&&r.lanes+"차로",a,hl(n,l)].filter(Boolean).join(" · ")}const pl={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Wo={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},_e=[0,0];function Go(t,e){return Q.jsxs(Q.Fragment,{children:[t&&Q.jsxs("span",{children:[Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),e&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",Q.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ml({shown:t,children:e,overlap:l,canvas:n}){const[r,a]=Wt.useState(!1);Wt.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=Wt.useRef(null);Rn.useLayoutEffect(()=>{const o=s.current.closest(".ns-stamp"),c=o.parentElement,h=(c.closest(".quote-shell")||c.parentElement).querySelector(".neo-scene-dock");if(!h)return;const m=()=>{const x=c.getBoundingClientRect(),d=h.getBoundingClientRect().top;if(!x.height)return;const p=(x.bottom-d+8)*c.offsetHeight/x.height;o.style.setProperty("--credit-bottom",Math.max(8,p)+"px")},g=new ResizeObserver(m);return g.observe(c),g.observe(h),m(),()=>g.disconnect()},[n]),Wt.useEffect(()=>{const o=s.current;let c;const u=()=>{clearTimeout(c),o.open&&(c=setTimeout(()=>{o.open=!1},6e3))};return o.addEventListener("toggle",u),()=>{clearTimeout(c),o.removeEventListener("toggle",u)}},[]),Wt.useEffect(()=>{function o(c){const u=s.current;if(u?.open){if(c.type==="keydown"){if(c.key!=="Escape")return;c.stopPropagation(),u.querySelector("summary").focus()}else if(u.contains(c.target))return;u.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const f=!!(t.data?.source?.includes("OpenMapTiles")||t.terrain?.coast?.length),i=l?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return Q.jsx("div",{className:"ns-origin",children:Q.jsxs("details",{ref:s,className:l?"ns-attention":void 0,children:[Q.jsx("summary",{"aria-label":i,title:i,children:"ⓘ"}),Q.jsxs("div",{className:"ns-sources",children:[(r||t.data?.viaWorld||t.data?.parcels)&&Q.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),Q.jsxs("span",{children:[t.data?.terrainOnly?"주변 건물·도로 미확인":t.data?t.data.missing?"일부 누락":t.data.truncated?"일부 표시":"현장 예상도":t.emptyMap?"지도 자료 없음 · 날씨만":t.regional?"지역 날씨만 · 주변 예시":t.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",t.detail?"불러오는 중":t.forecast?t.forecast.time.slice(11)+" · "+Wo[t.forecast.weather]:Wo[t.weather]+" 예시"]}),e,Q.jsx("strong",{children:"자료 출처"}),Q.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(t.data?.official&&!t.data?.viaWorld||t.officialAddress)&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",t.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),t.data&&(t.data.extra||t.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(t.data.extra?.length||t.data.buildings.some(o=>o.levels||o.registryHeight))&&Q.jsxs(Q.Fragment,{children:[" · ",Q.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(t.data?.places?.some(o=>o.housing)||t.data?.buildings.some(o=>o.housingFloors))&&Q.jsxs("span",{children:[Q.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",Q.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",Q.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!t.data?.roads?.length&&Q.jsxs("span",{children:[Q.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",Q.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!t.data.crossings?.length&&Q.jsxs(Q.Fragment,{children:[" · ",Q.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),t.regional&&Q.jsx(sr,{}),t.osm&&!f&&Q.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Go(f,t.forecast),t.terrain?.partial&&Q.jsx("span",{children:"지형 일부 누락"}),t.terrain&&Q.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[t.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function gl({canvas:t,action:e,onPress:l}){const n=Wt.useRef(null),[r,a]=Wt.useState(null);return Rn.useLayoutEffect(()=>{const s=t.closest(".quote-shell")||t.parentElement.parentElement,f=()=>a(s.querySelector(".ns-dial-slot"));f();const i=new MutationObserver(f);return i.observe(s,{subtree:!0,childList:!0}),()=>i.disconnect()},[t]),Rn.useLayoutEffect(()=>r?Gi(t,n.current):void 0,[t,r]),r&&za.createPortal(Q.jsx("button",{type:"button",className:"ns-compass","aria-label":e,title:e,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:l,children:Q.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,f)=>Q.jsx("b",{style:{"--turn":f*90+"deg"},children:Q.jsx("i",{children:s})},s)),Q.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[Q.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),Q.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function xl({category:t}){switch(t){case"station":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("rect",{x:"3.5",y:"2.5",width:"9",height:"9",rx:"2"}),Q.jsx("path",{d:"M3.5 7.5h9M6 9.5h.01M10 9.5h.01M5.5 11.5l-2 2.5M10.5 11.5l2 2.5"})]});case"civic":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2 6.2 8 2.5l6 3.7M3.5 6.5v6M8 6.5v6M12.5 6.5v6M2 13h12"})});case"school":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M1.8 6.5 8 3.2l6.2 3.3L8 9.8ZM4.5 8.2v3.4c0 1 1.6 1.8 3.5 1.8s3.5-.8 3.5-1.8V8.2M13.5 6.8v3.8"})});case"hospital":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("rect",{x:"2.5",y:"2.5",width:"11",height:"11",rx:"2.2"}),Q.jsx("path",{d:"M8 5v6M5 8h6"})]});case"mart":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M3.5 5.5h9l-.8 7.5H4.3ZM6 5.5V4.2a2 2 0 0 1 4 0v1.3"})});case"home":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2.5 13.5v-8h4.8v8M8.7 13.5v-10h4.8v10M4.5 8h.8M4.5 10.5h.8M10.7 6.2h.8M10.7 8.8h.8"})});case"factory":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2 13.5V6.2l3.8 2.3V6.2l3.8 2.3V3.8H14v9.7Z"})});case"park":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 2.4 3.8 8.6h2.6l-1.8 2.8h6.8l-1.8-2.8h2.6ZM8 11.4v2.6"})});case"bank":return Q.jsxs("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:[Q.jsx("circle",{cx:"8",cy:"8",r:"5.5"}),Q.jsx("path",{d:"M5.4 6.2 6.8 10.2 8 7.2l1.2 3 1.4-4M4.8 8.2h6.4"})]});case"fuel":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M3.2 13.5v-10h5.8v10M3.2 7.4H9M9 6l2.2 1.8v3.4a1.1 1.1 0 0 0 2.2 0V6.6L11.4 4.6"})});case"religion":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 1.8v3.4M6.4 3.4h3.2M3.5 13.5V8.2L8 5.2l4.5 3v5.3Z"})});case"kindergarten":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M8 13.5V7.8M8 9.6c-2.8 0-4.4-2-4.4-4.2 2.4 0 4.4 1.7 4.4 4.2ZM8 10.4c2.8 0 4.4-2 4.4-4.2-2.4 0-4.4 1.7-4.4 4.2Z"})});case"convenience":return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("path",{d:"M2.8 6.2h10.4v7.3H2.8ZM2 6.2l1.3-3h9.4l1.3 3M5.6 9.8h4.8"})});default:return Q.jsx("svg",{className:"ns-place-ico",viewBox:"0 0 16 16","aria-hidden":"true",children:Q.jsx("circle",{cx:"8",cy:"8",r:"3.5"})})}}function vl({canvas:t,state:e,dimensions:l,onWake:n}){const r=Wt.useRef(null),[a,s]=Wt.useState(null),f=a?.data===e?.data?a?.name:null,i=Wt.useRef(e?.data),o=Wt.useRef(n);Rn.useLayoutEffect(()=>{i.current=e?.data,o.current=n}),Rn.useLayoutEffect(()=>Ki(t,r.current,{onExpand:h=>s(h?{data:i.current,name:h}:null)}),[t]),Jr(!!f,()=>{us(t),s(null)},{esc:!0}),Rn.useLayoutEffect(()=>{f||us(t),Xi(t),o.current?.()},[t,f,e,l]);const c=Wt.useMemo(()=>na(e,...l),[e,l]),u=Wt.useMemo(()=>c.filter((h,m)=>c.findIndex(g=>g.name===h.name)===m),[c]);return Q.jsx("div",{className:"ns-places",ref:r,children:u.map(h=>{const m=h.kind==="road",g=!m&&f===h.name;return Q.jsx("span",{"data-place":h.name,"data-kind":h.kind,"data-cat":h.category,"data-expanded":g?"true":void 0,children:m?h.name:Q.jsxs(Q.Fragment,{children:[Q.jsx(xl,{category:h.category}),Q.jsx("em",{className:"ns-place-name",children:g?h.name:h.shortName||h.name}),g?Q.jsxs("small",{children:[h.categoryLabel,h.range?" · "+h.range:""]}):!h.truncated&&h.range?Q.jsx("small",{children:h.range}):null]})},h.name)})})}function bl({data:t,offset:e,setOffset:l,bearing:n,dimensions:r,addressPin:a}){const[s,f]=r,i=Wt.useMemo(()=>or(t,n,e,s,f),[t,n,e,s,f]),o=Wt.useMemo(()=>ar(t,a,e),[t,a,e]),c=mi(t),u=t.roads.filter(v=>v.bridge),[h,m]=Wt.useState(null),g=gi(t,n,e,s,f),x=v=>v.map(([b,y])=>b+","+-y).join(" "),d=Wt.useRef(null),p=v=>{const b=new DOMPoint(v.clientX,v.clientY).matrixTransform(d.current.getScreenCTM().inverse()),y=[Math.round(b.x),-Math.round(b.y)];if(Za(t,y))return m(t);m(null),l(y)};return Q.jsxs(Q.Fragment,{children:[Q.jsxs("div",{className:"ns-plan",children:[Q.jsxs("svg",{ref:d,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:p,children:[t.gaps?.map(({west:v,east:b,north:y,south:w},k)=>Q.jsx("rect",{x:v,y:-y,width:b-v,height:y-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+k)),t.land?.map((v,b)=>Q.jsx("path",{d:[v.points,...v.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:v.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),t.roads.map((v,b)=>!v.bridge&&Q.jsx("polyline",{points:x(v.points),strokeWidth:v.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),u.length>0&&Q.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[u.map((v,b)=>Q.jsx("polyline",{points:x(v.points),strokeWidth:v.width+1.8,stroke:fs.edge},"edge"+b)),u.map((v,b)=>Q.jsx("polyline",{"data-bridge":"",points:x(v.points),strokeWidth:v.width,stroke:fs.deck},"deck"+b))]}),t.buildings.map((v,b)=>Q.jsx("path",{d:[v.points,...v.holes||[]].map(y=>"M"+x(y)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),Q.jsxs("g",{transform:"translate("+e[0]+" "+-e[1]+") rotate("+n+")",children:[Q.jsx("rect",{x:-s/2,y:-f/2,width:s,height:f,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),Q.jsx("path",{d:"M0 "+(-f/2-8)+"l5 7h-10Z",fill:"#b45309"}),Q.jsx("circle",{r:"2",fill:"white"})]}),Q.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[Q.jsx("text",{x:"110",y:"-69",children:"↑ N"}),Q.jsx("text",{x:"-120",y:"70",children:"50 m"}),Q.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),Q.jsx("div",{className:"ns-credit",children:Go(!0,!1)})]}),(i.building||i.road||i.bridge)&&Q.jsxs("div",{className:"ns-notice",role:"status",children:[i.road?"도로와 겹칠 수 있습니다. ":"",i.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",i.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":i.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!i.building&&!i.road&&!i.bridge&&t.buildings.length>0&&Q.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),Q.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),c&&Q.jsxs("small",{className:"ns-coverage",role:"status",children:[h===t?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",g?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",c]}),u.length>0&&Q.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),Q.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),Q.jsxs("div",{className:"nr-row",children:[Q.jsxs("small",{children:["동 ",e[0],"m · 북 ",e[1],"m"]}),Q.jsx("button",{type:"button",onClick:()=>{m(null),l(_e)},children:"중심 복원"})]})]})}function f1({onSiteRegion:t,commit:e,beginScene:l,records:n,setRecords:r,api:a,active:s,hidden:f,close:i,clearRef:o,onLight:c,photoMode:u}){const[h,m]=Wt.useState(""),[g,x]=Wt.useState([]),[d,p]=Wt.useState(vo),v=!!d.city&&!h.trim(),b=g.length>0&&!g[0].regional&&(g[0].verifyOnMap||g[0].lot),y=Wt.useRef(null);Wt.useEffect(()=>()=>y.current?.abort(),[s,n]);const[w,k]=Wt.useState(null),[M,S]=Wt.useState(null),[L,A]=Wt.useState(_e),[C,U]=Wt.useState(null),z=Wt.useMemo(()=>oi(M,L),[M,L]),[F,j]=Wt.useState("now"),[H,V]=Wt.useState("now"),[E,X]=Wt.useState("clear"),[_,N]=Wt.useState(null),[Z,st]=Wt.useState(!0),tt=Wt.useMemo(()=>eo(z,L,_),[z,L,_]),ft=tt??_??180,vt=Wt.useMemo(()=>dl(z,L,w),[z,L,w]),[wt,ht]=Wt.useState(null),[Pt,bt]=Wt.useState(""),[nt,Mt]=Wt.useState(""),[G,xt]=Wt.useState(null),[et,Ft]=Wt.useState(null),[At,It]=Wt.useState(null),Bt=Wt.useRef(null),Gt=Wt.useRef(null),Ot=Wt.useRef(null),[Qt,Rt]=Wt.useState(!1);Rn.useImperativeHandle(e,()=>gt);function Xt(P,B=et){const W=P.read();P.overview(B)&&(Ot.current||(Ot.current=W),Rt(!0))}function Jt(P){return!Ot.current||!P?.move(Ot.current)?!1:(Ot.current=null,Rt(!1),!0)}Wt.useEffect(()=>{if(!(!Qt||f||u||!et?.data))return rl(window,()=>a.current?.review,Jt)},[a,Qt,f,u,et?.data]);const Nt=()=>a.current?.review,q=la.address||!!n,pt=()=>{y.current?.abort(),Bt.current?.abort(),Bt.current=null,Mt("")};function Ct(){Jt(Nt()),pt(),Ft(null),It(null),Nt()?.site.apply(null)}Wt.useEffect(()=>{if(!et?.data)return;const P=a.current?.review?.element;if(!P)return;const B=()=>{const W=a.current?.review;W?.element===P&&It(W.site.summary())};return P.addEventListener("neo-site-layout",B),B(),()=>P.removeEventListener("neo-site-layout",B)},[a,et?.data]),Wt.useEffect(()=>{o.current=Ct}),Wt.useEffect(()=>{u&&Jt(a.current?.review)},[a,u]),Wt.useEffect(()=>()=>{o.current=null,Bt.current?.abort()},[o]);function dt(P){it(),m(P),y.current=ui(P,d,n,B=>{!B[0].exact&&(!B[0].regional||B[0].lot)&&x(B)})}function it(){Ct(),N(null),U(null),x([]),S(null),k(null),A(_e),ht(null),bt("")}function T(P){it(),U(P),d.province||m(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6))}async function lt(P,B){pt();const W=new AbortController;Bt.current=W,Mt(P),bt("");try{const ot=await B(W.signal);W.signal.aborted||ot()}catch(ot){W.signal.aborted||bt(ot instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ot.message||"지금은 불러올 수 없습니다.")}finally{Bt.current===W&&pt()}}async function gt(P,B,W,ot,rt,D){l?.();const O={...P,bearing:eo(P.data)??180,season:"now",day:"now",offset:_e,weather:"clear"},J=await ai(Nt,rt,yt=>yt.site.apply(Vn(O)));if(rt.aborted||!J)return;const{pin:$,regional:at}=O;(O.data?.extra?.length||O.data?.places?.length&&na(O,...J.dimensions).some(yt=>yt.kind!=="road"&&yt.distance<100))&&Xt(J,O),D&&t?.(D),p(W),N(null),A(_e),m(W.province?ot:B||$.latitude.toFixed(6)+", "+$.longitude.toFixed(6)),U({...$,addressPin:O.addressPin,regional:at,osm:O.osm,officialAddress:O.officialAddress}),st(!at),S(O.data),k(O.terrain),ht(O.forecast),Ft(O),It(J.site.summary()),c(J.light()),bt(at?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":O.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":O.data?!O.detail&&!O.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function I(){if(it(),p(vo),m(""),!navigator.geolocation)return bt("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");lt("위치 확인 중",async()=>{const P=await new Promise((ot,rt)=>navigator.geolocation.getCurrentPosition(ot,()=>rt(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),B=ss(P.coords.latitude+", "+P.coords.longitude);if(!B)throw new Error("국내 위치만 지원합니다.");const W=hi(B,P.coords.accuracy);return()=>{W.exact?(U(W),m(B.latitude+", "+B.longitude)):x([W]),bt(W.label+" · 지도에서 위치를 확인해 주세요.")}})}function R(P){const B=P||h;Gt.current?.querySelector('input[type="search"]')?.blur();const W=!d.province&&ss(B,{allowCenter:!1});if(W)return T(W);it(),lt("주소 찾는 중",async ot=>{const rt=await di(B,ot,n,d),[D]=rt;if(rt.length===1&&!D.confirmPlace&&!D.regional&&!D.missingRoads?.length&&(D.source!=="Esri_KR"||D.singleBuilding)){const O=await ua(D,ot,F==="now"&&H==="now"&&E==="clear",!0,!0);return()=>{U(D),S(O.data),st(!0),k(O.terrain),ht(O.forecast),St({...O,offset:_e,bearing:eo(O.data)??180,season:F,day:H,weather:E})}}return()=>{x(rt),rt.length?rt[0].warning&&!(rt[0].lot&&rt[0].verifyOnMap)?bt(rt[0].warning):rt[0].regional&&!v&&bt("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):bt("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Y(P){xt(null),lt("현장 이동 중",async B=>{const W=await ua(P,B,F==="now"&&H==="now"&&E==="clear",!0,!0);return()=>{U(P),st(!0),A(_e),S(W.data),k(W.terrain),ht(W.forecast),p(vo),x([]),m(P.label||P.latitude.toFixed(6)+", "+P.longitude.toFixed(6)),St({...W,offset:_e,bearing:_??eo(W.data)??180,season:F,day:H,weather:E})}})}function K(){lt("주변 지도 읽는 중",async P=>{const[B,W]=await Promise.allSettled([Bi(C,P),Di(C,{signal:P})]);if(B.status==="rejected")throw B.reason;const ot=B.value,rt=[];return pi(ot)?(W.status==="rejected"&&rt.push("먼 지형은 불러오지 못했습니다."),()=>{S(ot),k(W.value||null),st(!0),A(_e),L!==_e&&ht(null),bt(rt.join(" "))}):()=>bt(ot.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ct=C&&si(C,L);function ut(){Ct(),ht(null),lt("예보 확인 중",async P=>{const B=await cs(ct,{signal:P,accepted:!0});return()=>{ht(B),V("now"),j("now")}})}Wt.useEffect(()=>{s||pt()},[s]);function Lt(){if(!C&&(h.trim()||d.province||g.length)){if(!g.length)return R();const B=Gt.current?.querySelector(".ns-options");B?.scrollIntoView({block:"nearest"}),B?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!M&&!wt&&!et)return lt("선택한 현장 불러오는 중",async B=>{const W=await ua(C,B,C.regional||F==="now"&&H==="now"&&E==="clear",!1,!0);return()=>{S(W.data),st(!C.regional),k(W.terrain),ht(W.forecast),St({...W,osm:W.osm||C.osm,offset:_e,bearing:eo(W.data,_e,_)??_??180,season:F,day:H,weather:E})}});if(wt&&wt.expiresAt<=Date.now())return ht(null),bt("예보가 만료되었습니다. 다시 조회해 주세요.");const P={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:as(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:ct||{latitude:36.8,longitude:127},bearing:ft,season:F,day:H,weather:E,data:Z?z:null,terrain:Z?w:null,offset:L,forecast:wt};et?.detail&&P.data&&et.data===P.data&&et.offset===P.offset&&et.pin?.latitude===P.pin.latitude&&et.pin?.longitude===P.pin.longitude&&et.forecast===P.forecast&&et.terrain===P.terrain&&et.season===P.season&&et.day===P.day&&et.weather===P.weather&&(P.detail=et.detail),St(P)}function St(P){const B=Nt();if(!B)return bt("3D 화면을 준비 중입니다.");try{const W=Vn(P);B.site.apply(W),P.data&&(!et?.data||Qt&&(P.data!==et.data||P.offset!==et.offset||P.bearing!==et.bearing))&&Xt(B,P),P.data||Jt(B),Ft(P),It(B.site.summary()),c(B.light()),P.detail&&Bt.current&&(Bt.current=null,Mt("")),i()}catch{Ct(),bt("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Wt.useEffect(()=>{if(!et?.detail||s)return;let P=!1;const B=cl(et.detail,()=>a.current?.review?.site,({forecast:W,terrain:ot,data:rt=et.data,detail:D=null})=>{if(P||!a.current?.review)return;const O={...et,detail:D,forecast:W,terrain:ot,data:rt};try{a.current.review.site.apply(Vn(O),!0),rt!==et.data&&(S(rt),It(a.current.review.site.summary())),ht(W),k(ot),Ft(O),D||bt(W?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const J={...et,detail:D};a.current.review.site.apply(Vn(J)),Ft(J),bt(D?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{P=!0,B()}},[a,et,s]),Wt.useEffect(()=>{if(!et)return;const P=new AbortController;let B=!1;async function W(){if(!(document.hidden||B||P.signal.aborted)){B=!0;try{let rt=et;if(et.forecast)try{const D=await cs(et.pin,{signal:P.signal,accepted:!0});if(P.signal.aborted)return;(D.time!==et.forecast.time||D.expiresAt!==et.forecast.expiresAt)&&(rt={...et,forecast:D},Ft(rt),ht(O=>O===et.forecast?D:O))}catch{if(P.signal.aborted)return;if(ht(null),et.data){const D={...et,forecast:null};a.current?.review?.site.apply(Vn(D)),Ft(D),bt("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Jt(a.current?.review),Ft(null),a.current?.review?.site.apply(null),bt("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(rt.day==="now"||rt!==et)&&a.current?.review?.site.apply(Vn(rt),!0)}catch{Jt(a.current?.review),Ft(null),bt("현장을 다시 적용해 주세요.")}finally{B=!1}}}const ot=setInterval(W,6e4);return document.addEventListener("visibilitychange",W),()=>{clearInterval(ot),P.abort(),document.removeEventListener("visibilitychange",W)}},[a,et]);const zt=(P,B,W,ot)=>Q.jsx("div",{className:"ns-choices",role:"group","aria-label":P,children:Object.entries(B).map(([rt,D])=>Q.jsx("button",{type:"button","aria-pressed":String(W)===rt,onClick:()=>ot(rt),children:D},rt))}),[jt,Dt]=Nt()?.dimensions||[],_t=Wt.useMemo(()=>et?.data?.full&&jt&&Dt?or(et.data,et.bearing,et.offset,jt,Dt):null,[et,jt,Dt]),mt=At?.cutRoads||_t?.road,kt=At?.omitted||_t?.building,qt=At?.cutBridges||_t?.bridge,Kt=qt?mt?"도로·교량":"교량":"도로",fe=Wt.useMemo(()=>ar(et?.data,et?.addressPin,et?.offset),[et]),re=Nt()?.bounds(),se=!!(et&&C&&!u&&!et.regional&&!f&&!nt);return Wt.useEffect(()=>(os(se?()=>xt([{...et.pin,label:"현재 현장",addressPin:et.addressPin,osm:et.osm,officialAddress:et.officialAddress}]):null),()=>os(null)),[se,et]),Q.jsxs(Q.Fragment,{children:[G&&et&&!f&&Q.jsx(ri,{api:a,bearing:et.bearing,points:G,initialIndex:0,onPick:Y,onClose:()=>xt(null)}),et?.data?.places?.length>0&&!u&&re&&Nt().element.parentElement&&za.createPortal(Q.jsx(vl,{canvas:Nt().element,state:et,dimensions:Nt().dimensions,onWake:()=>Nt()?.site?.wake?.()}),Nt().element.parentElement),et&&!f&&re&&Nt().element.parentElement&&za.createPortal(Q.jsxs("div",{className:"ns-stamp","data-bearing":et.bearing,"data-buildings":et.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,re.width-24)+"px"},children:[et.data&&!u&&Q.jsx(gl,{canvas:Nt().element,action:Qt?"내 건물 확대":"주변 조감도",onPress:()=>Qt?Jt(Nt()):Xt(Nt())}),Q.jsxs(ml,{canvas:Nt().element,shown:et,overlap:!!(mt||qt||kt),children:[et.data?.missing||et.data?.truncated||!et.data&&et.emptyMap?Q.jsx("span",{className:"ns-risk",children:et.emptyMap?"지도 자료 없음":et.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,mt||qt||kt?Q.jsx("span",{className:"ns-risk",children:mt||qt?Kt+" 겹침 가능 · "+(kt?"건물 겹침 가능":qt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):fe?Q.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),Nt().element.parentElement),s&&Q.jsxs("div",{className:"ns-editor",ref:Gt,children:[Q.jsxs("div",{className:"nr-row",children:[Q.jsx("b",{children:"현장 위치"}),et?.data&&!u&&Q.jsx("button",{type:"button",onClick:()=>{Qt?Jt(Nt()):Xt(Nt()),i()},children:Qt?"내 건물 확대":"주변 조감도"}),Q.jsx("button",{type:"button",onClick:I,children:"내 위치"})]}),Q.jsx(ii,{region:d,onChange:P=>{it(),p(P),m("")}}),Q.jsxs("div",{className:"ns-search",children:[Q.jsx("input",{type:"search","aria-label":"현장 상세주소",value:h,maxLength:4096,autoComplete:"off",placeholder:li(d),onKeyDown:P=>{P.key==="Enter"&&!P.nativeEvent.isComposing&&(h.trim()||v)&&!nt&&(P.preventDefault(),R())},onChange:P=>dt(P.target.value)}),Q.jsx($r,{label:"주소",disabled:!!nt,onText:P=>dt(ci(P))},JSON.stringify([d.province,d.city,d.town,nt,h])),!b&&Q.jsx("button",{type:"button",disabled:!h.trim()&&!v||!!nt,onClick:()=>R(),children:v?"지도":q?"검색":"위치 설정"})]}),g.length>0&&Q.jsx(fi,{api:a,bearing:_,openMap:v&&g[0]?.regional,points:g,onPick:T,onDirect:Y,editor:!0,onAlternate:P=>{const B=d.town&&(!/[읍면]$/.test(d.town)||d.village)?P.number:P.address;m(B),R(B)}}),(d.province||g[0]?.regional||C?.regional)&&Q.jsx(sr,{}),g[0]?.source==="OpenStreetMap"&&Go(!0,!1),Q.jsxs("details",{children:[Q.jsx("summary",{children:"주소로 위치 찾기"}),Q.jsx("small",{children:la.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),Q.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),Q.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),Q.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:P=>{const B=P.target.files[0];B&&(it(),r(null),lt("주소록 확인 중",async()=>{if(B.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const W=JSON.parse(await B.text());if(!Array.isArray(W)||!W.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(W),bt("주소록 "+W.length+"건을 열었습니다.")}}))}})]}),C&&Q.jsxs(Q.Fragment,{children:[Q.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),Q.jsxs("div",{className:"nr-grid two",children:[!C.regional&&Q.jsx("button",{type:"button",disabled:!!nt,onClick:K,children:"주변 지도 보기"}),la.weather&&Q.jsx("button",{type:"button",disabled:!!nt,onClick:ut,children:"현재 예보 조회"})]})]}),nt&&Q.jsx("div",{role:"status",children:nt}),Pt&&Q.jsx("div",{role:"status",className:"ns-notice",children:Pt}),M&&Q.jsxs(Q.Fragment,{children:[jt&&Dt?Q.jsx(bl,{addressPin:as(C),data:z,offset:L,setOffset:P=>{pt(),ht(null),A(P)},bearing:ft,dimensions:[jt,Dt]}):Q.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&Q.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",Q.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),Q.jsxs("label",{children:[Q.jsx("input",{type:"checkbox",checked:Z,onChange:P=>st(P.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),Q.jsxs("b",{children:["건물 정면",tt!=null&&" · 도로 평행 "+Math.round(ft*10)%3600/10+"°"]}),Q.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[tt!=null&&Q.jsx("button",{type:"button","aria-pressed":_==null,onClick:()=>N(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((P,B)=>Q.jsx("button",{type:"button","aria-pressed":(tt==null?ft:_)===B*90,onClick:()=>N(B*90),children:P},P))]}),vt&&Q.jsx("small",{className:"ns-street",children:vt}),M&&tt==null&&Q.jsxs("label",{children:["도로 방향 미확인 · ",ft,"° ",Q.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ft,onChange:P=>N(+P.target.value)})]}),Q.jsx("b",{children:"계절과 시간"}),zt("계절",{now:"현재",...pl},F,P=>{j(P),ht(null)}),zt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},H,V),Q.jsx("b",{children:"날씨"}),zt("날씨",Wo,wt?"":E,P=>{X(P),ht(null)}),wt&&Q.jsxs("div",{className:"ns-forecast",children:[Q.jsxs("b",{children:[Wo[wt.weather]," · ",wt.temperature," °C · 풍속 ",wt.wind," m/s"]}),Q.jsxs("small",{children:[wt.time.replace("T"," ")," 한국 시각부터 ",wt.periodHours,"시간 예보 · 강수량 ",wt.precipitation,"mm"]}),Go(!1,!0)]}),Q.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Z&&M?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),At&&et?.data===z&&Z&&et.bearing===ft&&et.offset===L&&Q.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",At.buildings,"개",At.illustrated?" · 대장 면적 기반 배치 추정 "+At.illustrated+"개":""," · 겹친 윤곽 ",At.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",At.cutRoads,"곳",At.cutBridges?" · 교량 "+At.cutBridges+"곳":""]}),Q.jsxs("div",{className:"ns-actions",children:[Q.jsx("button",{type:"button",onClick:()=>{it(),p(vo),r(null),m(""),V("now"),j("now"),X("clear"),c(Nt()?.light()),i()},children:"기본 복원"}),Q.jsx("button",{type:"button",disabled:!!nt,onClick:Lt,children:"3D에 적용"})]})]})]})}function yl(t,[e,l]=[0,0]){const n=[];for(const r of t||[]){if(!r||r.residential||r.size||r.industrial!==!0||!Array.isArray(r.points)||r.points.length<3)continue;let a=1/0,s=-1/0,f=1/0,i=-1/0;for(const c of r.points){if(!Number.isFinite(c?.[0])||!Number.isFinite(c?.[1])){a=NaN;break}a=Math.min(a,c[0]),s=Math.max(s,c[0]),f=Math.min(f,c[1]),i=Math.max(i,c[1])}if(!(s-a>=6&&i-f>=6&&s-a<=250&&i-f<=250))continue;const o=Math.hypot(Math.max(a-e,e-s,0),Math.max(f-l,l-i,0));o<130&&n.push({dist:o,box:[(a+s)/2,(f+i)/2,(s-a)/2,(i-f)/2]})}return n.sort((r,a)=>r.dist-a.dist).slice(0,8).map(r=>r.box)}const wl=.2126,Ml=.7152,Sl=.0722,ps=Array.from({length:12},(t,e)=>{const l=e*Math.PI/6;return[Math.cos(l),Math.sin(l)]}),bo=Array.from({length:18},(t,e)=>{const l=e*Math.PI/18;return[Math.cos(l),Math.sin(l)]}),ms=Array.from({length:9},(t,e)=>{const l=e*Math.PI/9;return[Math.cos(l),Math.sin(l)]});function Ve(t){return t<0?0:t>1?1:t}function ke(t,e,l){return t<e?e:t>l?l:t}function be(t,e,l){return t+(e-t)*l}function On(t,e,l){const n=Ve((l-t)/(e-t));return n*n*(3-2*n)}function gs(t,e,l){return wl*t+Ml*e+Sl*l}function kl(t,e,l){let n=1e4;for(let r=0;r<8;r++){const a=t?.[r];if(!a||!(a[2]>0)||!(a[3]>0))continue;const s=Math.abs(e-a[0])-a[2],f=Math.abs(l-a[1])-a[3];n=Math.min(n,Math.hypot(Math.max(s,0),Math.max(f,0))+Math.min(Math.max(s,f),0))}return n}function Ll(t,e,l,n,r){const a=Math.max(r,0),s=a*a;let f=1e4;for(let i=0;i<8;i++){const o=e?.[i];if(!o)continue;const c=o[2]*o[2]+o[3]*o[3];if(!(c>=.01))continue;const u=l-o[0],h=n-o[1],m=Ve((u*o[2]+h*o[3])/c),g=u-o[2]*m,x=h-o[3]*m;f=Math.min(f,g*g+x*x)}return Math.max(1-On(900,1600,s),1-On(100,256,f))}function Al(t,e=[],l=[]){if(!t||!e?.length)return null;let n=1/0,r=-1/0,a=1/0,s=-1/0;for(let f=0;f<8;f++){const i=e[f];!i||!(i[2]>0)||!(i[3]>0)||(n=Math.min(n,i[0]-i[2]-48),r=Math.max(r,i[0]+i[2]+48),a=Math.min(a,i[1]-i[3]-48),s=Math.max(s,i[1]+i[3]+48))}for(let f=0;f<8;f++){const i=l?.[f];if(!i||!(i[2]*i[2]+i[3]*i[3]>=.01))continue;const o=Math.min(i[0],i[0]+i[2]),c=Math.max(i[0],i[0]+i[2]),u=Math.min(i[1],i[1]+i[3]),h=Math.max(i[1],i[1]+i[3]);n=Math.min(n,o-24),r=Math.max(r,c+24),a=Math.min(a,u-24),s=Math.max(s,h+24)}return n=Math.max(n,t.west),r=Math.min(r,t.east),a=Math.max(a,t.south),s=Math.min(s,t.north),r-n>=4&&s-a>=4?{west:n,east:r,south:a,north:s}:null}function Do(t,e,l,n){let r=1/0,a=0;for(let s=0;s<ms.length;s++){const[f,i]=ms[s];let o=1/0,c=-1/0,u=1/0,h=-1/0;for(let p=0;p<t.length;p++){const v=t[p],b=v%e,y=(v-b)/e,w=(b+.5)*l,k=(y+.5)*n,M=w*f+k*i,S=-w*i+k*f;M<o&&(o=M),M>c&&(c=M),S<u&&(u=S),S>h&&(h=S)}const m=c-o+l*.85,g=h-u+n*.85,x=Math.min(m,g),d=Math.max(m,g);x<r&&(r=x),d>a&&(a=d)}return{minW:r,maxL:a}}function Cl(t,e,l,n,r){const a=e*l,s=new Uint8Array(t),f=new Uint8Array(a),i=new Int32Array(a);let o=0,c=0;const u=g=>{!s[g]&&!f[g]&&(f[g]=1,i[c++]=g)};for(let g=0;g<e;g++)u(g),u((l-1)*e+g);for(let g=0;g<l;g++)u(g*e),u(g*e+e-1);for(;o<c;){const g=i[o++],x=g%e,d=(g-x)/e;x>0&&u(g-1),x+1<e&&u(g+1),d>0&&u(g-e),d+1<l&&u(g+e)}const h=n*r,m=[];for(let g=0;g<a;g++){if(s[g]||f[g])continue;const x=[];for(o=0,c=0,f[g]=1,i[c++]=g;o<c;){const d=i[o++],p=d%e,v=(d-p)/e;x.push(d),p>0&&!s[d-1]&&!f[d-1]&&(f[d-1]=1,i[c++]=d-1),p+1<e&&!s[d+1]&&!f[d+1]&&(f[d+1]=1,i[c++]=d+1),v>0&&!s[d-e]&&!f[d-e]&&(f[d-e]=1,i[c++]=d-e),v+1<l&&!s[d+e]&&!f[d+e]&&(f[d+e]=1,i[c++]=d+e)}if(x.length*h<=8.5){const{minW:d}=Do(x,e,n,r);if(d<=1.85)for(let p=0;p<x.length;p++)s[x[p]]=1,m.push(x[p])}}return m}function yo(t,e,l,n,r,a){n.fill(0);const s=e*l;for(let f=0;f<s;f++){if(!t[f]||n[f])continue;let i=0,o=0;const c=[];for(n[f]=1,r[o++]=f;i<o;){const u=r[i++],h=u%e,m=(u-h)/e;c.push(u);for(let g=-1;g<=1;g++){const x=m+g;if(!(x<0||x>=l))for(let d=-1;d<=1;d++){if(!d&&!g)continue;const p=h+d;if(p<0||p>=e)continue;const v=x*e+p;t[v]&&!n[v]&&(n[v]=1,r[o++]=v)}}}a(c)}}function wo(t,e,l,n=1){let r=new Float32Array(t),a=new Float32Array(e*l);for(let s=0;s<n;s++){for(let f=0;f<l;f++){const i=f*e;for(let o=0;o<e;o++){const c=o>0?o-1:0,u=o+1<e?o+1:e-1;a[i+o]=.25*r[i+c]+.5*r[i+o]+.25*r[i+u]}}for(let f=0;f<l;f++){const i=(f>0?f-1:0)*e,o=f*e,c=(f+1<l?f+1:l-1)*e;for(let u=0;u<e;u++)r[o+u]=.25*a[i+u]+.5*a[o+u]+.25*a[c+u]}}return r}function xs({bounds:t,hallBoxes:e=[],yardEdges:l=[],roadCast:n=[0,0],cellM:r=.5,sampleSrgb:a}={}){if(!t||typeof a!="function"||!e?.length)return null;const{west:s,east:f,south:i,north:o}=t,c=f-s,u=o-i;if(!(c>=4&&u>=4))return null;const h=Math.max(.48,Math.min(.85,Math.max(r||.5,Math.max(c,u)/512))),m=Math.max(8,Math.round(c/h)),g=Math.max(8,Math.round(u/h)),x=c/m,d=u/g,p=m*2,v=g*2,b=x*.5,y=d*.5,w=n?.[0]||0,k=w-(n?.[1]||0),M=new Float32Array(p*v),S=new Float32Array(p*v),L=new Float32Array(p*v),A=new Float32Array(p*v);for(let P=0;P<v;P++){const B=o-(P+.5)*y,W=P*p;for(let ot=0;ot<p;ot++){const rt=s+(ot+.5)*b,D=a(rt,B),O=Ve(D[0]),J=Ve(D[1]-w),$=Ve(D[2]-k),at=W+ot;S[at]=O,L[at]=J,A[at]=$,M[at]=gs(O,J,$)}}const C=m*g,U=new Float32Array(C),z=new Float32Array(C),F=new Float32Array(C),j=new Float32Array(C),H=new Float32Array(C),V=new Float32Array(C),E=new Float32Array(C),X=new Float32Array(C);for(let P=0;P<g;P++){const B=o-(P+.5)*d,W=P*2*p,ot=W+p;for(let rt=0;rt<m;rt++){const D=s+(rt+.5)*x,O=rt*2,J=W+O,$=J+1,at=ot+O,yt=at+1,Ut=.25*(S[J]+S[$]+S[at]+S[yt]),Ht=.25*(L[J]+L[$]+L[at]+L[yt]),Et=.25*(A[J]+A[$]+A[at]+A[yt]),Tt=M[J],Yt=M[$],ae=M[at],ge=M[yt];let ye=Tt,pe=-1;for(const we of[Yt,ae,ge])we>=ye?(pe=ye,ye=we):we>pe&&(pe=we);const Vt=P*m+rt;U[Vt]=Ut,z[Vt]=Ht,F[Vt]=Et,j[Vt]=.25*(Tt+Yt+ae+ge),H[Vt]=.5*(ye+pe);const ce=Math.max(Ut,Ht,Et),de=Math.min(Ut,Ht,Et),Me=On(.035,.095,(Ht-Math.max(Ut,Et))/Math.max(.08,Ht));V[Vt]=(1-On(.1,.22,ce-de))*(1-Me);const ve=kl(e,D,B);E[Vt]=ve,X[Vt]=Ll(e,l,D,B,ve)}}const _=(m>>1)+2,N=(g>>1)+2,Z=new Float32Array(_*N),st=new Float32Array(_*N),tt=new Float32Array(_*N),ft=new Float32Array(_*N),vt=new Float32Array(36),wt=new Int32Array(36);for(let P=0;P<N;P++){const B=ke(P*2,0,g-1);for(let W=0;W<_;W++){const ot=ke(W*2,0,m-1),rt=B*m+ot,D=P*_+W,O=E[rt];let J=0;for(const $ of[3.5,7.5,11.5])for(let at=0;at<12;at++){const yt=Math.round(ot+ps[at][0]*$/x),Ut=Math.round(B-ps[at][1]*$/d);if(yt<0||yt>=m||Ut<0||Ut>=g)continue;const Ht=Ut*m+yt,Et=E[Ht];if(!(Et>1.8||Et>O+1))continue;let Tt=J++;const Yt=j[Ht];for(;Tt>0&&vt[Tt-1]>Yt;)vt[Tt]=vt[Tt-1],wt[Tt]=wt[Tt-1],Tt--;vt[Tt]=Yt,wt[Tt]=Ht}if(J>=3){ft[D]=vt[Math.min(J-1,Math.floor(J*.72))];const $=Math.max(1,Math.ceil(J*.45));let at=0,yt=0,Ut=0,Ht=0;for(let Et=0;Et<$;Et++){const Tt=wt[Et],Yt=.05+On(.05,.14,vt[Et]);at+=U[Tt]*Yt,yt+=z[Tt]*Yt,Ut+=F[Tt]*Yt,Ht+=Yt}Z[D]=at/Ht,st[D]=yt/Ht,tt[D]=Ut/Ht}else Z[D]=U[rt],st[D]=z[rt],tt[D]=F[rt],ft[D]=j[rt]}}let ht=new Float32Array(C),Pt=new Float32Array(C),bt=new Float32Array(C);const nt=new Float32Array(C),Mt=new Float32Array(C);for(let P=0;P<g;P++){const B=P*.5,W=Math.floor(B),ot=B-W,rt=Math.min(N-1,W+1);for(let D=0;D<m;D++){const O=D*.5,J=Math.floor(O),$=O-J,at=Math.min(_-1,J+1),yt=W*_+J,Ut=W*_+at,Ht=rt*_+J,Et=rt*_+at,Tt=P*m+D;ht[Tt]=be(be(Z[yt],Z[Ut],$),be(Z[Ht],Z[Et],$),ot),Pt[Tt]=be(be(st[yt],st[Ut],$),be(st[Ht],st[Et],$),ot),bt[Tt]=be(be(tt[yt],tt[Ut],$),be(tt[Ht],tt[Et],$),ot),Mt[Tt]=be(be(ft[yt],ft[Ut],$),be(ft[Ht],ft[Et],$),ot)}}ht=wo(ht,m,g,1),Pt=wo(Pt,m,g,1),bt=wo(bt,m,g,1);for(let P=0;P<C;P++)nt[P]=gs(ht[P],Pt[P],bt[P]);const G=(P,B,W)=>{const ot=(B-s)/b-.5,rt=(o-W)/y-.5,D=Math.floor(ot),O=Math.floor(rt),J=ot-D,$=rt-O,at=ke(D,0,p-1),yt=ke(D+1,0,p-1),Ut=ke(O,0,v-1),Ht=ke(O+1,0,v-1),Et=Ut*p,Tt=Ht*p;return be(be(P[Et+at],P[Et+yt],J),be(P[Tt+at],P[Tt+yt],J),$)},xt=new Uint8Array(C),et=[[-1,-.5,0,.5,1],[-2,-1.5,-1,-.5,0],[0,.5,1,1.5,2]],Ft=[.88,1,1.14],At=[-.5,-.25,0,.25,.5],It=41,Bt=.22,Gt=20,Ot=new Float32Array(It),Qt=new Float32Array(It),Rt=new Float32Array(It),Xt=(P,B)=>{const W=B/Bt+Gt,ot=ke(Math.floor(W),0,It-2),rt=Ve(W-ot);return P[ot]+(P[ot+1]-P[ot])*rt};for(let P=0;P<g;P++){const B=o-(P+.5)*d;for(let W=0;W<m;W++){const ot=P*m+W;if(X[ot]<=.005||V[ot]<=.22||H[ot]<.42)continue;let rt=j[ot];for(let J=-2;J<=2;J++){const $=P+J;if(!($<0||$>=g))for(let at=-2;at<=2;at++){const yt=W+at;yt>=0&&yt<m&&j[$*m+yt]<rt&&(rt=j[$*m+yt])}}if(H[ot]-rt<.024)continue;const D=s+(W+.5)*x;let O=!1;for(let J=0;J<bo.length&&!O;J++){const[$,at]=bo[J],yt=-at,Ut=$;for(let Ht=0;Ht<et.length&&!O;Ht++){const Et=et[Ht];for(let Tt=0;Tt<It;Tt++){const Yt=(Tt-Gt)*Bt,ae=D+$*Yt,ge=B+at*Yt,ye=G(M,ae+yt*Et[0],ge+Ut*Et[0]),pe=G(M,ae+yt*Et[1],ge+Ut*Et[1]),Vt=G(M,ae+yt*Et[2],ge+Ut*Et[2]),ce=G(M,ae+yt*Et[3],ge+Ut*Et[3]),de=G(M,ae+yt*Et[4],ge+Ut*Et[4]);Ot[Tt]=.2*(ye+pe+Vt+ce+de),Qt[Tt]=.5*(ye+pe),Rt[Tt]=.5*(ce+de)}for(let Tt=0;Tt<Ft.length&&!O;Tt++){const Yt=Ft[Tt],ae=.5*Yt;for(let ge=0;ge<At.length&&!O;ge++){const ye=At[ge]*Yt;for(const pe of[0,-1,1,-2,2]){const Vt=ye+pe*Yt,ce=Xt(Ot,Vt-Yt),de=Xt(Ot,Vt),Me=Xt(Ot,Vt+Yt);if(Math.min(ce,de,Me)<.43||Math.max(ce,de,Me)-Math.min(ce,de,Me)>.21)continue;const ve=Xt(Ot,Vt-3*ae),we=Xt(Ot,Vt-ae),Ce=Xt(Ot,Vt+ae),Ge=Xt(Ot,Vt+3*ae);if(ce-ve<.012||ce-we<.012||de-we<.012||de-Ce<.012||Me-Ce<.012||Me-Ge<.012)continue;const He=Xt(Qt,Vt-Yt),en=Xt(Qt,Vt),nn=Xt(Qt,Vt+Yt),xe=Xt(Qt,Vt-ae),fn=Xt(Qt,Vt+ae);if(Math.min(He-xe,en-xe,en-fn,nn-fn)<.008)continue;const Cn=Xt(Rt,Vt-Yt),zn=Xt(Rt,Vt),ia=Xt(Rt,Vt+Yt),$t=Xt(Rt,Vt-ae),ne=Xt(Rt,Vt+ae);if(Math.min(Cn-$t,zn-$t,zn-ne,ia-ne)>=.008){O=!0;break}}}}}}O&&(xt[ot]=1)}}const Jt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(xt[P*m+B])for(let W=-3;W<=3;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let rt=-3;rt<=3;rt++)rt*rt+W*W<=10&&B+rt>=0&&B+rt<m&&(Jt[ot*m+B+rt]=1)}const Nt=new Uint8Array(C),q=new Uint8Array(C);for(let P=0;P<C;P++){if(Jt[P]||X[P]<=.005||E[P]<.32||V[P]<=.34)continue;const B=H[P],W=B-nt[P];B>=.48&&W>=.085&&(Nt[P]=1,B>=.57&&W>=.155&&(q[P]=1))}const pt=new Uint8Array(C),Ct=new Int32Array(C),dt=new Uint8Array(C),it=x*d;yo(Nt,m,g,pt,Ct,P=>{if(!P.some(ot=>q[ot]))return;const{minW:B}=Do(P,m,x,d),W=P.length*it;if(B>6.4||W>115&&B>4.8)for(let ot=0;ot<P.length;ot++){const rt=P[ot],D=H[rt]-Mt[rt];D>=.13&&(dt[rt]=D>=.18?2:1)}else for(let ot=0;ot<P.length;ot++)dt[P[ot]]=2});const T=new Uint8Array(C);yo(dt,m,g,pt,Ct,P=>{if(P.some(B=>dt[B]===2))for(let B=0;B<P.length;B++)T[P[B]]=1});const lt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(T[P*m+B])for(let W=-1;W<=1;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let rt=-1;rt<=1;rt++){const D=B+rt;if(D<0||D>=m)continue;const O=ot*m+D;!Jt[O]&&X[O]>.005&&V[O]>.28&&(lt[O]=1)}}const gt=new Uint8Array(p*v);for(let P=0;P<g;P++){const B=P*2*p,W=B+p;for(let ot=0;ot<m;ot++){const rt=P*m+ot;if(!lt[rt])continue;const D=Math.max(.41,nt[rt]+.065),O=ot*2;M[B+O]>=D&&(gt[B+O]=1),M[B+O+1]>=D&&(gt[B+O+1]=1),M[W+O]>=D&&(gt[W+O]=1),M[W+O+1]>=D&&(gt[W+O+1]=1)}}const I=Cl(gt,p,v,b,y),R=new Uint8Array(T),Y=new Float32Array(M);for(let P=0;P<I.length;P++){const B=I[P],W=B%p,ot=(B-W)/p,rt=W>>1,D=ot>>1,O=D*m+rt;R[O]=1;let J=.75;for(let $=-2;$<=2;$++){const at=ke(D+$,0,g-1);for(let yt=-2;yt<=2;yt++){const Ut=ke(rt+yt,0,m-1);J=Math.max(J,H[at*m+Ut])}}for(let $=-1;$<=1;$++){const at=ke(ot+$,0,v-1);for(let yt=-1;yt<=1;yt++){const Ut=ke(W+yt,0,p-1),Ht=at*p+Ut;Y[Ht]<J&&(Y[Ht]=J)}}}const K=new Uint8Array(C);for(let P=0;P<g;P++){const B=o-(P+.5)*d;for(let W=0;W<m;W++){const ot=P*m+W;if(!R[ot])continue;const rt=s+(W+.5)*x,D=nt[ot];let O=!1;for(let J=0;J<bo.length&&!O;J++){const[$,at]=bo[J],yt=-at,Ut=$;let Ht=0,Et=G(Y,rt,B);for(const Vt of[-.32,-.16,.16,.32]){const ce=G(Y,rt+$*Vt,B+at*Vt);ce>Et&&(Et=ce,Ht=Vt)}const Tt=rt+$*Ht,Yt=B+at*Ht,ae=Math.min(G(Y,Tt-$*.48,Yt-at*.48),G(Y,Tt-$*.76,Yt-at*.76)),ge=Math.min(G(Y,Tt+$*.48,Yt+at*.48),G(Y,Tt+$*.76,Yt+at*.76)),ye=Math.max(.042,(Et-D)*.58);if(Math.min(Et-ae,Et-ge)<ye)continue;let pe=0;for(const Vt of[1,-1])for(let ce=1;ce<=7;ce++){const de=Vt*ce*.45,Me=Tt+yt*de,ve=Yt+Ut*de;let we=0,Ce=G(Y,Me,ve);for(const fn of[-.15,.15]){const Cn=G(Y,Me+$*fn,ve+at*fn);Cn>Ce&&(Ce=Cn,we=fn)}if(Math.abs(Ce-Et)>.18)break;const Ge=Me+$*we,He=ve+at*we,en=Math.min(G(Y,Ge-$*.48,He-at*.48),G(Y,Ge-$*.76,He-at*.76)),nn=Math.min(G(Y,Ge+$*.48,He+at*.48),G(Y,Ge+$*.76,He+at*.76)),xe=Math.max(.038,(Ce-D)*.54);if(Math.min(Ce-en,Ce-nn)<xe)break;pe++}pe*.45>=2.5&&(O=!0)}O&&(K[ot]=1)}}const ct=new Uint8Array(C);for(let P=0;P<C;P++)R[P]&&!K[P]&&!Jt[P]&&(ct[P]=1);const ut=new Uint8Array(C);for(let P=0;P+1<g;P++){const B=P*m,W=B+m;for(let ot=0;ot+1<m;ot++)ct[B+ot]&&ct[B+ot+1]&&ct[W+ot]&&ct[W+ot+1]&&(ut[B+ot]=ut[B+ot+1]=ut[W+ot]=ut[W+ot+1]=1)}const Lt=new Uint8Array(ct);for(let P=0;P<g;P++)for(let B=0;B<m;B++){const W=P*m+B;if(!Lt[W]||ut[W])continue;let ot=0;for(let rt=-1;rt<=1;rt++){const D=P+rt;if(!(D<0||D>=g))for(let O=-1;O<=1;O++)(O||rt)&&B+O>=0&&B+O<m&&ct[D*m+B+O]&&ot++}ot<=1&&(Lt[W]=0)}const St=new Uint8Array(C);yo(Lt,m,g,pt,Ct,P=>{if(!P.some(rt=>ut[rt])||P.length*it<.65)return;const{minW:W,maxL:ot}=Do(P,m,x,d);if(!(W<.75&&ot>2.4)&&!(W>6.4))for(let rt=0;rt<P.length;rt++)St[P[rt]]=1});const zt=new Uint8Array(C),jt=new Uint8Array(C);for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(St[P*m+B])for(let W=-2;W<=2;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let rt=-2;rt<=2;rt++){const D=B+rt;D<0||D>=m||(Math.hypot(rt*x,W*d)<=1.05&&(zt[ot*m+D]=1),Math.abs(rt)<=1&&Math.abs(W)<=1&&(jt[ot*m+D]=1))}}const Dt=new Uint8Array(C),_t=new Uint8Array(St),mt=new Uint8Array(C);for(let P=0;P<C;P++)K[P]&&(jt[P]?Jt[P]||(_t[P]=1):zt[P]||(mt[P]=1));yo(K,m,g,pt,Ct,P=>{if(!P.some(W=>jt[W])){for(let W=0;W<P.length;W++)Dt[P[W]]=1;return}const B=[];for(let W=0;W<P.length;W++)mt[P[W]]&&B.push(P[W]);if(B.length>=3){const{maxL:W}=Do(B,m,x,d);if(W>=2.35){for(let ot=0;ot<P.length;ot++)jt[P[ot]]||(Dt[P[ot]]=1);return}}for(let W=0;W<P.length;W++)Jt[P[W]]||(_t[P[W]]=1)});const kt=new Uint8Array(C),qt=Math.min(.82,Math.max(.62,Math.hypot(x,d)*.98)),Kt=Math.max(1,Math.ceil(qt/x)),fe=Math.max(1,Math.ceil(qt/d));for(let P=0;P<g;P++)for(let B=0;B<m;B++)if(_t[P*m+B])for(let W=-fe;W<=fe;W++){const ot=P+W;if(!(ot<0||ot>=g))for(let rt=-Kt;rt<=Kt;rt++){if(Math.hypot(rt*x,W*d)>qt)continue;const D=B+rt;if(D<0||D>=m)continue;const O=ot*m+D;!Jt[O]&&!Dt[O]&&(kt[O]=1)}}let re=new Float32Array(C);for(let P=0;P<C;P++)kt[P]&&(re[P]=1);for(let P=0;P<4;P++){re=wo(re,m,g,1);for(let B=0;B<C;B++)kt[B]?re[B]=1:(Jt[B]||Dt[B])&&(re[B]=0)}const se=new Uint8Array(C*4);for(let P=0;P<C;P++){const B=P*4,W=On(0,.92,re[P])*X[P];se[B]=Math.round(Ve(ht[P])*255),se[B+1]=Math.round(Ve(Pt[P])*255),se[B+2]=Math.round(Ve(bt[P])*255),se[B+3]=Math.round(Ve(W)*255)}return{width:m,height:g,bounds:{west:s,east:f,south:i,north:o},dxM:x,dyM:d,data:se}}function zl(t,e,l,n){const{width:r,height:a,data:s}=t,f=(l-e.west)/(e.east-e.west),i=(e.north-n)/(e.north-e.south),o=Ve(f)*r-.5,c=Ve(i)*a-.5,u=Math.floor(o),h=Math.floor(c),m=o-u,g=c-h,x=ke(u,0,r-1),d=ke(u+1,0,r-1),p=ke(h,0,a-1),v=ke(h+1,0,a-1),b=(p*r+x)*4,y=(p*r+d)*4,w=(v*r+x)*4,k=(v*r+d)*4;return[0,1,2].map(M=>be(be(s[b+M],s[y+M],m),be(s[w+M],s[k+M],m),g)/255)}function Pl(t,{hallBoxes:e=[],yardEdges:l=[],roadCast:n=[0,0]}={}){const r=t?.texture?.image;if(!r?.width||!r?.height||!e?.length)return null;const a=Al(t,e,l);if(!a)return null;let s=null;if(r.data?.length>=r.width*r.height*4)s=xs({bounds:a,hallBoxes:e,yardEdges:l,roadCast:n,sampleSrgb:(h,m)=>zl(r,t,h,m)});else if(typeof document<"u"){const h=a.east-a.west,m=a.north-a.south,g=Math.max(.48,Math.min(.85,Math.max(.5,Math.max(h,m)/512))),x=Math.max(8,Math.round(h/g)),d=Math.max(8,Math.round(m/g)),p=x*2,v=d*2,b=document.createElement("canvas");try{b.width=p,b.height=v;const y=b.getContext("2d",{willReadFrequently:!0});if(!y)return null;const w=t.east-t.west,k=t.north-t.south,M=(a.west-t.west)/w*r.width,S=(t.north-a.north)/k*r.height,L=h/w*r.width,A=m/k*r.height;y.drawImage(r,M,S,L,A,0,0,p,v);const C=y.getImageData(0,0,p,v).data,U=h/p,z=m/v;s=xs({bounds:a,hallBoxes:e,yardEdges:l,roadCast:n,cellM:g,sampleSrgb:(F,j)=>{const H=(F-a.west)/U-.5,V=(a.north-j)/z-.5,E=Math.floor(H),X=Math.floor(V),_=H-E,N=V-X,Z=ke(E,0,p-1),st=ke(E+1,0,p-1),tt=ke(X,0,v-1),ft=ke(X+1,0,v-1),vt=(tt*p+Z)*4,wt=(tt*p+st)*4,ht=(ft*p+Z)*4,Pt=(ft*p+st)*4;return[0,1,2].map(bt=>be(be(C[vt+bt],C[wt+bt],_),be(C[ht+bt],C[Pt+bt],_),N)/255)}})}catch{return null}finally{b.width=b.height=0}}if(!s)return null;const f=new Dn(s.data,s.width,s.height,rr,yi);f.minFilter=Je,f.magFilter=Je,f.wrapS=Vo,f.wrapT=Vo,f.generateMipmaps=!1,f.flipY=!1,f.needsUpdate=!0;const{west:i,north:o,east:c,south:u}=s.bounds;return{texture:f,blobMap:s,boundsVector:new An(i,o,1/(c-i),1/(u-o)),dispose(){f.dispose()}}}const jl=`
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
`;function Ul(t,e,l){if(t?.length!==25600*4||!Array.isArray(e))return[0,0];const n=new Map;for(const f of e)if(!(!f?.points||!(f.width>=4)||f.bridge||f.tunnel||["path","footway","track","cycleway"].includes(f.roadClass)||f.surface&&!["paved","concrete","asphalt"].includes(f.surface)))for(let i=1;i<f.points.length;i++){const[o,c]=f.points[i-1],u=f.points[i][0]-o,h=f.points[i][1]-c,m=Math.min(240,Math.ceil(Math.hypot(u,h)/3));for(let g=0;g<m;g++){const x=(g+.5)/m,d=Math.floor(o+u*x-l[0]+80),p=Math.floor(l[1]-c-h*x+80);if(d<0||d>=160||p<0||p>=160)continue;const v=4*(160*p+d),b=t[v],y=t[v+1],w=t[v+2];t[v+3]!==255||y<55||y>175||Math.max(b,y,w)-Math.min(b,y,w)>36||n.set(v,[y-b,y-w])}}const r=[...n.values()];if(r.length<16)return[0,0];const[a,s]=[0,1].map(f=>r.map(i=>i[f]).sort((i,o)=>i-o)[Math.floor(r.length/2)]);return a<7||s<2||s>15||r.filter(([f,i])=>Math.abs(f-a)<=7&&Math.abs(i-s)<=5).length<r.length*.6?[0,0]:[a/255,s/255]}function Ka(t,e,l){if(typeof document>"u"||!t?.texture?.image||!e?.length)return[0,0];const n=document.createElement("canvas");try{n.width=n.height=160;const r=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:i}=t;return r.drawImage(t.texture.image,a-l[0]+80,l[1]-s+80,f-a,s-i),Ul(r.getImageData(0,0,160,160).data,e,l)}catch{return[0,0]}finally{n.width=n.height=0}}function Fl(t,e){const l=[];for(const r of t||[]){const{a,b:s}=r||{};if(r?.kind!=="fence"||!a||!s||![a[0],a[1],s[0],s[1]].every(Number.isFinite))continue;const f=s[0]-a[0],i=s[1]-a[1];Math.hypot(f,i)<2||l.push([a[0],a[1],f,i])}const n=([r,a,s,f])=>Math.hypot(r+s/2-e[0],a+f/2-e[1]);return l.sort((r,a)=>n(r)-n(a)).slice(0,8)}function Rl(t,e,l,n,r){if(!(n>0))return[];const a=t.filter(g=>g.jimok==="과"&&g.points?.length>=3).map(g=>({a:g,d:te(g,e,!0)})).filter(g=>g.d<l*l).sort((g,x)=>g.d-x.d),s=[];let f=3200;for(const{a:g}of a){const[x,d]=pr(g.points),p=Math.hypot(x,d),v=x/p,b=d/p,y=([j,H])=>j*v+H*b,w=([j,H])=>H*v-j*b,k=j=>{const H=g.points.map(j),V=Math.min(...H),E=Math.max(...H);return[(V+E)/2,(E-V)/2]},[M,S]=k(y),[L,A]=k(w),C=Math.max(1.3-S,y(e)-M-l),U=Math.min(S-1.3,y(e)-M+l),z=Math.max(1.3-A,w(e)-L-l),F=Math.min(A-1.3,w(e)-L+l);for(let j=Math.ceil(C/5);j<=U/5&&f>0;j++)for(let H=Math.ceil(z/4);H<=F/4&&f>0;H++,f--){const V=[v*(M+j*5)-b*(L+H*4),b*(M+j*5)+v*(L+H*4)],E=Math.hypot(V[0]-e[0],V[1]-e[1]);if(E>l)continue;const X=Pa(g.points,V,!0);!X.inside||X.min<1.69||g.holes?.some(_=>{const N=Pa(_,V,!0);return N.inside||N.min<1.69})||s.push({p:V,d:E,plot:g,column:j})}if(!f)break}const i=s.sort((g,x)=>g.d-x.d);if(i.length<=n)return i.map(g=>g.p);const o=[];let c=0;for(;c<i.length&&o.length<Math.floor(n/3)&&c<n*5;){const{p:g}=i[c++];(!r||r(g))&&o.push(g)}if(i.splice(0,c),!i.length)return o;const u=Math.ceil(i.length/(n-o.length)),h=new Map;for(const{plot:g,column:x,p:d}of i){h.has(g)||h.set(g,new Map);const p=h.get(g);p.has(x)||p.set(x,[]),p.get(x).push(d)}const m=[];for(const g of h.values()){const x=Array.from(g.values()).flat(),d=Math.ceil(x.length/4);for(let p=0;p<d;p++){const v=p%u;m.push({rank:v+(p+.5)/d,points:x.slice(4*p,4*p+4)})}}return o.concat(m.sort((g,x)=>g.rank-x.rank).flatMap(g=>g.points)).slice(0,n*5)}const br=14,ln=34,Oo=135,Qn=1.24,yr=t=>t/2+(t<=6?2.1:4.6);function Qo(t,e,l,n,r=8){if(!t||t.sign!==e.sign||Math.abs(e.station-t.station-ln)>.01||Math.cos(e.angle-t.angle)<.94)return;for(let s=2;s<=ln-2;s++){const f=s/ln,i=l(t.en.map((o,c)=>o+(e.en[c]-o)*f),1.14);if(!i||t.top+(e.top-t.top)*f-2.48*f*(1-f)-i.y<5)return}if(n===null)return!0;const a=new Ae(0,1,0);for(let s=0;s<t.studs.length;s++){const f=t.studs[s],i=e.studs[s];let o=new Ae(f[0],t.top,f[2]);for(let c=1;c<=r;c++){const u=c/r,h=new Ae(f[0]+(i[0]-f[0])*u,t.top+(e.top-t.top)*u-2.48*u*(1-u),f[2]+(i[2]-f[2])*u),m=h.clone().sub(o),g=m.length(),x=new wi().setFromUnitVectors(a,m.normalize()),d=h.clone().lerp(o,.5);n.push([d.x,d.y,d.z,.032,g,.032,0,2698545,!1,x]),o=h}}return!0}const no=(t,e)=>t[0]-e[0]||t[1]-e[1],pn=t=>t[0]+","+t[1],Il=(t,e,l)=>{const n=e[0]-t[0],r=e[1]-t[1],a=l[0]-e[0],s=l[1]-e[1];return n*a+r*s>0&&Math.abs(n*s-r*a)<1e-7},Bl=Math.tan(Math.PI/8);function Fa(t,e,l){const n=e[0]-t[0],r=e[1]-t[1],a=l[0]-e[0],s=l[1]-e[1],f=n*a+r*s;return f>0&&Math.abs(n*s-r*a)<=f*Bl}const Dl=(t,e)=>t.width===e.width&&t.roadClass===e.roadClass&&t.layer===e.layer&&t.level===e.level&&(!t.name||!e.name||t.name===e.name)&&["bridge","tunnel","ramp","motorroad"].every(l=>!!t[l]==!!e[l]);function Ra(t){return wr(t)}const El=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Hl(t,e){return!El.has(t.roadClass)||!(t.width>=3&&t.width<=40)||t.tunnel||t.ramp||t.motorroad||t.oneway||t.paintFlow==="one-way"||t.sidewalk==="left"||t.sidewalk==="right"||t.sidewalkLeft!==t.sidewalkRight||t.walkWidthLeft!==t.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(l=>t[l]===e[l])}function Nl(t){if(t.roads.length<2)return t;const e=new Map;if(wr(t.roads,e,t.full?.roads),!e.size)return t;function l(r){const a=new Set,s=[];for(const f of r){const i=e.get(f);i?a.has(i)||(a.add(i),s.push(i)):s.push(f)}return s}const n={...t,roads:l(t.roads)};return t.full?.roads&&(n.full={...t.full,roads:l(t.full.roads)}),n}function wr(t,e,l){const n=[],r=new Map;for(const i of t){if(!i?.points?.length||!i.points.every(u=>Number.isFinite(u?.[0])&&Number.isFinite(u[1])))continue;const o=[];for(const u of i.points){const h=o.at(-1);(!h||no(h,u))&&o.push(u)}if(o.length<2)continue;const c={...i,points:o,sourceRoad:i};n.push(c);for(const u of[0,o.length-1]){const h=pn(o[u]);r.has(h)||r.set(h,[]),r.get(h).push({row:c,i:u})}}for(const{points:i}of n)for(let o=1;o<i.length-1;o++)r.delete(pn(i[o]));if(l&&l.length>t.length){const i=new Set(t);for(const o of l)if(!i.has(o))for(const c of o.points)r.get(pn(c))?.some(u=>u.row.bridge)&&r.delete(pn(c))}const a=new Map;for(const i of r.values()){if(i.length!==2)continue;const[o,c]=i;if(o.row===c.row||!Dl(o.row,c.row)||e&&!Hl(o.row,c.row))continue;const u=({row:h,i:m})=>h.points[m?m-1:1];Fa(u(o),o.row.points[o.i],u(c))&&a.set(pn(o.row.points[o.i]),i)}const s=new Set,f=[];for(const i of n){if(s.has(i))continue;const o=a.has(pn(i.points[0]));if(o&&a.has(pn(i.points.at(-1)))||e&&!o&&!a.has(pn(i.points.at(-1))))continue;const c=[];let u=i,h=o;const m=[];for(;u&&!s.has(u);){s.add(u),c.push(u.sourceRoad);const x=h?u.points.slice().reverse():u.points;for(const p of x){const v=m.at(-1),b=m.at(-2);v&&!no(v,p)||(b&&Il(b,v,p)&&Math.hypot(p[0]-b[0],p[1]-b[1])<2e3&&m.pop(),m.push(p))}const d=a.get(pn(x.at(-1)))?.find(p=>p.row!==u);u=d?.row,h=!!d?.i}no(m[0],m.at(-1))>0&&m.reverse();const g={...i.sourceRoad,points:m};if(e){if(c.length>1)for(const x of c)e.set(x,g)}else f.push(g)}if(!e){for(const i of n)s.has(i)||f.push(i.sourceRoad);return f.sort((i,o)=>no(i.points[0],o.points[0])||no(i.points.at(-1),o.points.at(-1))||i.width-o.width)}}function _l(t){if(!t.some(r=>r[8]))return new ja;const e=new ja(1,1,1,4,1,4),l=e.attributes.position.clone(),n=e.attributes.normal.clone();for(let r=0;r<l.count;r++){const a=l.getX(r),s=l.getZ(r),f=Math.max(Math.abs(a),Math.abs(s));if(!f)continue;const i=Math.hypot(a,s);l.setX(r,f*a/i),l.setZ(r,f*s/i),n.getY(r)||n.setXYZ(r,a/i,0,s/i)}return e.morphAttributes.position=[l],e.morphAttributes.normal=[n],e}function Mr(t,e,{e:l,s:n}){const r=l.dx*e.dz-l.dz*e.dx,a=Math.min(e.half,l.r*.88)*Math.abs(r),s=t.get(l.line)||[];for(const f of[-1,1]){const i=n+f*l.r/r,o=Math.min(1.5,.38*l.r);i<-o||i>e.length+o||s.push({c:e,side:f,at:i,half:a})}s.length&&t.set(l.line,s)}function Vl(t,e,l,n){if(!e?.length)return[];const{a:r,b:a,normalA:s,normalB:f,side:i,width:o}=t,c=[(r[1]-a[1])/n,(a[0]-r[0])/n],u=(b,y=c)=>b.map((w,k)=>w-i*(o/2+.15)*y[k]),h=u(r,s),m=u(a,f),[g,x]=l(h),[d,p]=l(m),v=[];for(const b of e){if(b.side!==i)continue;const{c:y,at:w,half:k}=b,M=(d-g)*y.dz-(p-x)*y.dx;if(Math.abs(M)<.76*Math.hypot(d-g,p-x)||Math.abs(M)<.01)continue;const S=((y.x-g)*y.dz-(y.z-x)*y.dx)/M,L=(g-y.x+(d-g)*S)*y.dx+(x-y.z+(p-x)*S)*y.dz;if(Math.abs(L-w)>1.6)continue;const A=S*n,C=k*n/Math.abs(M);if(A+C+1.2<0||A-C-1.2>n)continue;const U=h.map((j,H)=>j+(m[H]-j)*S),z=(m[0]-h[0])/n,F=(m[1]-h[1])/n;v.push({lo:A-C,hi:A+C,point:U,tx:z,tz:F})}return v}function Tl(t,e,l){return t.roadClass!=="path"||t.width>3||t.tunnel||t.bridge?!1:l.some(({lo:n,hi:r,point:a,tx:s,tz:f})=>{if(e<=n-1.2||e>=r+1.2)return!1;const i=Math.hypot(s,f);for(let o=1;o<t.points.length;o++){const[c,u]=t.points[o-1],h=t.points[o][0]-c,m=t.points[o][1]-u,g=h*f-m*s;if(!g||Math.abs(g)<.5*i*Math.hypot(h,m))continue;const x=((a[0]-c)*f-(a[1]-u)*s)/g;if(Math.abs(x-Math.max(0,Math.min(1,x)))*Math.hypot(h,m)>1.5)continue;const d=((a[0]-c)*m-(a[1]-u)*h)/g;if(Math.abs(d)<=(r-n)/2)return!0}return!1})}function Wl(t,e){const l=[];for(const{lo:r,hi:a}of t)for(const s of[r-1.2,r,a,a+1.2])s>.001&&s<e-.001&&l.push(s);function n(r){let a=0;for(const{lo:s,hi:f}of t)a=Math.max(a,1-Math.max(s-r,r-f,0)/1.2);return a}return{rows:l,depth:n}}const Zt=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),Gl=new Set(["school","university","kindergarten","college"]),Ol=new Set(["civic","government","public","hospital","train_station"]),Ql=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Sr=new Set(["greenhouse","glasshouse"]),kr=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),Ya=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]);function Zl(t){return Ya.has(t?.building)||t?.useGroup==="house"}const Lr=new Set(["retail","supermarket","commercial","office","hotel"]),Zo=new Set(["factory","industrial","manufacture"]),Ia=new Set(["warehouse","hangar","shed"]);function Ar(t){if(!Array.isArray(t)||t.length<3)return{area:0,span:0};let e=0;for(let l=0,n=t.length-1;l<t.length;n=l++)e=Math.max(e,Math.hypot(t[l][0]-t[n][0],t[l][1]-t[n][1]));return{area:Math.abs(We(t))/2,span:e}}function oa(t){if(!t)return null;const e=t.extra?[...t.buildings||[],...t.extra]:t.buildings||[];if(!e.length)return null;const l=t.industrialZones||[];let n=0,r=0,a=0,s=0,f=0,i=t.shops?.length||0,o=0,c=0;for(const g of e){if(g?.size)continue;const x=g?.building,{area:d,span:p}=Ar(g?.points),v=Number(g?.height)||0,b=Number(g?.floors||g?.levels||g?.housingFloors)||0,y=l.length>0&&Array.isArray(g?.points)&&g.points.length>0&&l.some(w=>te(w,g.points[0],!0)===0);(v>=16||b>=5)&&o++,g?.industrial===!0||Zo.has(x)||Ia.has(x)||!g?.residential&&(y||!x&&b<=3&&(!v||v<=15)&&(p>=20&&d>=240||(b===1||!b&&v>0&&v<=9.5)&&p>=18&&d>=200))&&g?.industrial!==!1?(r++,a+=d,c+=d,(g?.industrial===!0||Zo.has(x))&&n++):Sr.has(x)||kr.has(x)?(s++,c+=d):Ya.has(x)||g?.residential&&b>0&&b<=3?(f++,c+=d):Lr.has(x)?(i++,c+=d):(g?.residential||x==="apartments")&&(c+=d)}const h=(t.land||[]).some(g=>g?.kind==="field"||g?.kind==="wood")||t.forestLots?.length>0;return l.length>0&&r>=1||(a>=4e3||n>=3)&&(r>=3&&(r>=(f+i)*.35||a>=c*.4)||r>=2&&i<=3&&o<=2)?"industrial":(s>=1||h||e.length>=2&&e.length<30&&f>=1)&&o<=2&&i<4?"rural":e.length>=3||i>0||o>0?"urban":null}function Cr(t,e,l){const n=t.points;if(!l?.length||!n||n.length<3||n.length>32||t.holes?.length||t.size||t.sign||t.useGroup&&t.useGroup!=="unknown"||t.building||t.residential||t.industrial!=null||t.floors!==1||!(e>=2&&e<=5))return null;const r=n.reduce(([s,f],[i,o])=>[s+i/n.length,f+o/n.length],[0,0]);if(!l.some(s=>te(s,r,!0)===0&&n.every(([f,i])=>te(s,[.8*f+.2*r[0],.8*i+.2*r[1]],!0)===0)))return null;if(n.length===4&&!t.roof&&!t.registryHeight&&!t.explicitHeight&&e<=4){const{span:s,area:f}=Ar(n),i=f/s;if(s>=22&&i>=4&&i<=10&&s>=3.5*i&&n.every(([o,c],u)=>{const[h,m]=n[(u+1)%4],[g,x]=n[(u+3)%4];return Math.abs((h-o)*(g-o)+(m-c)*(x-c))<.06*f}))return Zt.greenhouse}return Zt.barn}function ql(t,e,{kind:l,levels:n,hall:r,district:a,area:s=0,span:f=0,inIndustrialZone:i=!1,crops:o}={}){const c=Zt,u=t.building;if(t.housingFloors||t.levels||t.residential&&(t.official||t.sign))return c.apartment;if(Sr.has(u))return c.greenhouse;if(kr.has(u))return c.barn;if(Ql.has(u))return c.religious;if(Gl.has(u))return c.school;if(Ol.has(u))return c.civic;if(t.industrial===!0)return Ia.has(u)?c.warehouse:Zo.has(u)?c.factory:r>=32&&n===1?c.warehouse:c.factory;if(u==="apartments")return c.apartment;if(Ya.has(u))return c.house;if(u==="office"||u==="hotel")return n<=4?c.shop:c.other;if(Lr.has(u))return c.shop;if(u==="other"||["office","religion","auto","other"].includes(t.useGroup))return c.other;if(t.residential)return n>=5||e>=16?c.apartment:c.house;if(!i&&n===1){const h=Cr(t,e,o);if(h)return h}if(t.industrial!==!1){if(Ia.has(u))return c.warehouse;if(Zo.has(u))return c.factory;if(r>0&&n===1)return r>=32?c.warehouse:c.factory}return t.size?c.other:(i||a==="industrial")&&n<=4&&e<=18&&t.industrial!==!1?(f>=30||s>=420)&&n===1?c.warehouse:c.factory:a==="rural"?n===1&&f>=17&&s>=150&&t.industrial!==!1?c.warehouse:n<=2&&e<=9?c.house:n<=4?c.shop:c.other:a==="urban"?n<=8&&e<=30?c.shop:c.other:e>=6&&e<=20&&n>=2&&n<=5&&l!==5?c.shop:c.other}const zr=new Set(["primary","secondary","tertiary"]),Pr=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Xl=new Set(["asphalt","paved"]),Kl=new Set(["driveway","parking_aisle","alley"]),Yl=new Set(["retail","supermarket","commercial","office","hotel","apartments","civic","government","public","hospital","school","university"]),qo=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3),ro=t=>t!=null&&!["no","false","0"].includes(String(t));function $l(t){return t.frontage===!1?!1:(zr.has(t.roadClass)||t.roadClass==="minor"||t.roadClass==="service")&&!ro(t.bridge)&&!ro(t.tunnel)&&!t.tracktype&&!ro(t.ramp)&&!ro(t.motorroad)&&![t.subclass,t.highway].some(e=>e==="motorway"||e==="trunk"||e?.endsWith?.("_link"))&&(!t.surface||Pr.has(t.surface))&&Number.isFinite(t.width)&&t.width>=1.5&&t.width<=40}function Ba(t,e){const l=e>0?t.walkWidthLeft:t.walkWidthRight;return Number.isFinite(l)&&l>=.8&&l<=10?l:null}function ha(t,e){const l=e>0?t.sidewalkLeft:t.sidewalkRight;return l!=null?l==="yes":t.sidewalk==null?Ba(t,e)!=null?!0:t.sidewalkLeft==null&&t.sidewalkRight==null&&Ba(t,-e)==null?null:!1:["both","yes",e>0?"left":"right"].includes(t.sidewalk)}function Jl(t){const e=[],l=new Set;for(const n of t.slice(0,650)){if(!n||l.has(n))continue;l.add(n);const r=n.points;if(!Array.isArray(r)||r.length<3||r.length>128||!r.every(qo))continue;let a=0,s=0;for(const[o,c]of r)a+=o,s+=c;const f=Number(n.floors??n.levels??n.housingFloors)||0,i=Yl.has(n.building)||f>=3||Number(n.height)>=9;e.push([a/r.length,s/r.length,i])}return e}function tc(t){const e=[];if(!Array.isArray(t))return e;for(const l of t.slice(0,300))qo(l?.point)&&e.push(l.point);return e}function ec({a:t,dx:e,dy:l,length:n},r,a){let s=0,f=0;for(const[i,o,c]of r){const u=i-t[0],h=o-t[1],m=u*e+h*l;if(m>=-30&&m<=n+30&&Math.abs(e*h-l*u)<=60){if(++s>=3)return!0;c&&f++}}return!!(s>=2&&(f>=1||a.some(([i,o])=>{const c=i-t[0],u=o-t[1],h=c*e+u*l;return h>=-25&&h<=n+25&&Math.abs(e*u-l*c)<=48})))}function nc({line:t,a:e,dx:l,dy:n,length:r},a,s){if(t.roadClass!=="minor"||t.width<5.5||t.lanes===1||t.highway==="living_street"||t.subclass==="living_street"||Kl.has(t.service)||t.surface&&!Xl.has(t.surface)||a.length<6)return!1;let f=0,i=0,o=0;for(const[c,u,h]of a){const m=c-e[0],g=u-e[1],x=m*l+g*n,d=Math.abs(l*g-n*m);x>=-25&&x<=r+25&&d<=55&&(f++,h&&o++,x>=-18&&x<=r+18&&d<=36&&i++)}return!!(a.length>=10&&f>=6&&i>=3||f>=4&&i>=2&&(o>=2||s.some(([c,u])=>{const h=c-e[0],m=u-e[1],g=h*l+m*n;return g>=-25&&g<=r+25&&Math.abs(l*m-n*h)<=45})))}function oc(t,e){const{line:l,a:n,dx:r,dy:a,length:s}=t;let f=0,i;for(const o of e){if(o.line===l||!(o.oneway||t.oneway)||Math.abs(o.dx*r+o.dy*a)<.94)continue;const c=o.a[0]-n[0],u=o.a[1]-n[1],h=c*r+u*a,m=h+o.length*(o.dx*r+o.dy*a),g=Math.max(0,Math.min(h,m)),x=Math.min(s,Math.max(h,m));if(x<=g)continue;const d=x-g<Math.min(4,.6*s,.6*o.length);if(d&&(t.explicit||o.explicit||!t.oneway||!o.oneway))continue;const p=((g+x)*.5-h)/(m-h),v=r*u-a*c+p*o.length*(r*o.dy-a*o.dx),b=(l.width+o.line.width)*.5;if(Math.abs(v)<b*.55||Math.abs(v)>b+10)continue;const y=v>0?1:2;if(d){const w=i;if(i={q:o,side:y,span:x-g},!w||w.side!==y||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*a)<1-1e-8||w.span+x-g<s-1e-8)continue}f|=y}return f}function ac(t,e,l){if(!t||t.index+1!==e.index)return;const n=t.dx*e.dx+t.dy*e.dy;if(n<-1e-9)return;const r=(t.dx*e.dy-t.dy*e.dx)/(1+n),a=l*r;(n<.5?(Math.abs(l)+e.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(t.length,e.length)||(t.edge.normalB=e.edge.normalA=[-(t.dy+e.dy)/(1+n),(t.dx+e.dx)/(1+n)],t.edge.b=e.edge.a=[e.edge.a[0]+e.dx*a,e.edge.a[1]+e.dy*a])}function sc(t){if(!Array.isArray(t?.roads))return[];const e=[...Array.isArray(t.full?.buildings)?t.full.buildings:Array.isArray(t.buildings)?t.buildings:[],...Array.isArray(t.extra)?t.extra:[]],l=Jl(e),n=tc(t.shops),r=oa(t)==="urban",a=[],s=[];let f=2048;const i=[],o=[];for(const u of t.roads.slice(0,650)){if(!u||!$l(u)||!Array.isArray(u.points))continue;const h=ha(u,1),m=ha(u,-1),g=h!==null||m!==null;(h||m?i:o).push({line:u,explicit:g})}for(const{line:u,explicit:h}of i.concat(o).slice(0,130)){const m=ro(u.oneway)||u.paintFlow==="one-way";for(let g=1;g<u.points.length&&f>0&&a.length<768;g++,f--){const x=u.points[g-1],d=u.points[g];if(!qo(x)||!qo(d))continue;const p=d[0]-x[0],v=d[1]-x[1],b=Math.hypot(p,v);b>=.05&&a.push({line:u,explicit:h,oneway:m,index:g,a:x,b:d,dx:p/b,dy:v/b,length:b})}}a.sort((u,h)=>Number(h.explicit)-Number(u.explicit));const c=new Map;for(const u of a){const{line:h,a:m,b:g,dx:x,dy:d,explicit:p}=u,v=h.lanes>=4&&h.width>=10&&(Pr.has(h.surface)||!h.surface&&r),b=zr.has(h.roadClass)&&h.width>=5&&(v||r&&ec(u,l,n)),y=r&&nc(u,l,n);if(!p&&!b&&!y)continue;const w=oc(u,a),k=h.width>=10||h.lanes>=4?2.4:!p&&h.roadClass==="minor"&&h.width<8?1.6:2;for(const M of[1,-1]){if(w&(M>0?1:2)||ha(h,M)===!1)continue;const S=Ba(h,M)??k,L=M*(h.width*.5+S*.5+.15),A=([z,F])=>[z-d*L,F+x*L],C={a:A(m),b:A(g),width:S,owner:h,side:M},U=c.get(M);if(U?.line===h&&ac(U,{...u,edge:C},L),c.set(M,{...u,edge:C}),s.push(C),s.length===384)return s}}return s}const vs=t=>Number.isFinite(t)&&Math.abs(t)<=$e+.01,rc=t=>Array.isArray(t)&&t.length===2&&vs(t[0])&&vs(t[1]),$a=(t,e)=>Array.isArray(t)&&t.length>=e&&t.length<=256&&t.every(rc),da=t=>$a(t,3)&&Math.abs(We(t))>2,pa=(t,e)=>Array.isArray(t)?t.slice(0,e):[],Xo=(t,e)=>Math.hypot(t[0]-e[0],t[1]-e[1]),Da=(t,e,l)=>[t[0]+(e[0]-t[0])*l,t[1]+(e[1]-t[1])*l];function ic({latitude:t,longitude:e}={}){const l=[[0,-$e],[0,$e],[1,-$e],[1,$e]];if(Number.isFinite(t)&&Number.isFinite(e)){const n=t*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(n)/r,s=(e+180)*r/360,f=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;l.push([0,(Math.round(s)-s)*a],[1,(f-Math.round(f))*a])}return(n,r)=>l.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(r[a]-s)<.05)}function Eo(t,e,l,n){const r=Xo(e,l);if(r<2)return!1;const a=(l[0]-e[0])/r,s=(l[1]-e[1])/r,f=u=>(u[0]-e[0])*a+(u[1]-e[1])*s,i=u=>(u[0]-e[0])*s-(u[1]-e[1])*a,o=f(t.a),c=f(t.b);return Math.min(o,c)>=-1.5&&Math.max(o,c)<=r+1.5&&Math.abs(o-c)>=.96*Xo(t.a,t.b)&&Math.max(Math.abs(i(t.a)),Math.abs(i(t.b)))<=n}function lc(t,e,l,n){const r=t.full?.roads||t.roads;if(!Array.isArray(r)||r.length>650||t.missing||t.gaps?.length)return;let a=4e5;for(const s of e){if(!["wall","fence"].includes(s.kind))continue;const f=Da(s.a,s.b,.5);for(const i of l){const o=i.points;if(a-=o.length,a<0)return;if(i.holes?.length||!o.some((h,m)=>{const g=o[(m+1)%o.length];return!n(h,g)&&Eo(s,h,g,8)}))continue;const c=te(i,f,!0);if(c<.25||c>64)continue;r.every(h=>!$a(h?.points,2)||(a-=h.points.length,a<0)?!1:te(h,f,!1)>(Math.sqrt(c)+(h.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function cc(t){const e=[],l=ic(t?.origin||{}),n=new Set;let r=1600;function a(o,c,u,h=!1,m,g=!1,x=!1){const d=Xo(o,c);if(d<.5||d>r||e.length>=160||l(o,c))return;const p=[o,c].map(v=>v.map(b=>Math.round(b*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),r-=d,e.push({a:o.slice(),b:c.slice(),kind:u,...["wall","fence","block","retaining"].includes(u)&&Number.isFinite(m)&&m>=.4&&m<=6?{height:m}:{},...u==="fence"&&g?{agri:!0}:{},...u==="retaining"&&x?{stone:!0}:{},...h?{residential:!0}:{}}))}t:for(const o of pa(t?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(o?.kind)||!$a(o.points,2)))for(let c=1;c<o.points.length;c++){if(o.inferred){const u=o.points[c-1],h=o.points[c];if(l(u,h)||e.some(m=>Eo(m,u,h,1.6)||Eo({a:u,b:h},m.a,m.b,1.6)))continue}if(a(o.points[c-1],o.points[c],o.kind,!1,o.height,o.agri,o.stone),e.length>=160||r<.5)break t}if(!t?.estates?.length&&!e.length)return e;const s=pa(t.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!da(o.points))return!1;const c=o.housingFloors??o.levels;return c!=null&&(!Number.isInteger(c)||c<6||c>200)?!1:(c>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(We(o.points))>=240});if(!s.length)return e;if(!t.estates?.length)return lc(t,e,s,l),e;const f=e.filter(o=>["wall","fence"].includes(o.kind));let i=5e5;for(const o of pa(t.estates,20)){if(!da(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:c,holes:u=[]}=o;if(!Array.isArray(u)||u.length>16||!u.every(da))continue;const h=u.reduce((g,x)=>g+x.length,c.length),m=g=>(i-=h,i>=0&&te(o,g,!0)===0);if(!s.some(g=>g.points.every(m))){if(i<0)break;continue}for(let g=0;g<c.length;g++){const x=c[g],d=c[(g+1)%c.length],p=Xo(x,d);if(l(x,d))continue;for(const S of f)!S.residential&&Eo(S,x,d,1.5)&&(S.residential=!0);if(p<6||e.length>=160||r<.5)continue;const v=(d[0]-x[0])/p,b=(d[1]-x[1])/p,y=S=>(S[0]-x[0])*v+(S[1]-x[1])*b,w=S=>Math.abs((S[0]-x[0])*b-(S[1]-x[1])*v)<1.5;if(e.some(S=>w(S.a)&&w(S.b)&&Math.min(y(S.a),y(S.b))<p&&Math.max(y(S.a),y(S.b))>0))continue;const k=Math.ceil(p/32),M=Math.min(3,p*.2)/p;for(let S=0;S<k&&(a(Da(x,d,S/k+M),Da(x,d,(S+1)/k-M),"hedge",!0),!(e.length>=160||r<.5));S++);}}return e}const fc=new Set(["primary","secondary","tertiary","trunk","minor","service"]),bs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway","track"]),ys=t=>Array.isArray(t)&&t.length===2&&t.every(e=>Number.isFinite(e)&&Math.abs(e)<2e3);function uc(t,e,l,n,r,a){const s=a*a;for(const f of t){const i=f.b[0]-f.a[0],o=f.b[1]-f.a[1],c=Math.hypot(i,o);if(c<.4||Math.abs((i*n+o*r)/c)<.85)continue;const u=Math.max(0,Math.min(1,((e-f.a[0])*i+(l-f.a[1])*o)/(c*c))),h=f.a[0]+i*u-e,m=f.a[1]+o*u-l;if(h*h+m*m<=s)return!0}return!1}function hc(t,e,l,n,r){for(const a of t){if(a.owner!==e||a.side!==l)continue;const s=a.b[0]-a.a[0],f=a.b[1]-a.a[1],i=s*s+f*f;if(i<.01)continue;const o=((n-a.a[0])*s+(r-a.a[1])*f)/i;if(o>=-.05&&o<=1.05)return a.width||2}return 0}function dc(t,e,l=[],n=[]){const r=e?.elevation;if(typeof r!="function"||!Array.isArray(t?.roads))return[];const a=[];let s=1400;for(const f of t.roads.slice(0,160)){if(a.length>=96||s<4)break;if(!f||f.bridge||f.tunnel||!fc.has(f.roadClass)||bs.has(f.highway)||bs.has(f.subclass))continue;const i=Number(f.width);if(!Number.isFinite(i)||i<3.5||i>40||!Array.isArray(f.points)||f.points.length<2)continue;const o=i*.5;for(let c=1;c<f.points.length&&a.length<96&&s>=4;c++){const u=f.points[c-1],h=f.points[c];if(!ys(u)||!ys(h))continue;const m=h[0]-u[0],g=h[1]-u[1],x=Math.hypot(m,g);if(x<3.5)continue;const d=m/x,p=g/x,v=Math.max(1,Math.ceil(x/6));for(const b of[1,-1]){const y=-p*b,w=d*b,k=[];for(let M=0;M<v;M++){const S=M/v,L=(M+1)/v,A=(S+L)*.5,C=u[0]+m*A,U=u[1]+g*A;if(Math.max(Math.abs(C),Math.abs(U))>$e-4)continue;const z=hc(l,f,b,C,U),F=r(C+y*o,U+w*o),j=r(C+y*(o+z+4.5),U+w*(o+z+4.5)),H=r(C+y*(o+z+9),U+w*(o+z+9));if(![F,j,H].every(Number.isFinite))continue;const V=H-F,E=j-F;let X=null,_=0,N=0;if(V>=2&&E>=.65?(X="retaining",_=o+(z>0?z+.42:.52),N=Math.min(4.2,Math.max(2,Math.round(V*10)/10))):V<=-2&&E<=-.65&&z===0&&(X="guardrail",_=o+.36,N=.83),!X)continue;const Z=C+y*_,st=U+w*_;if(uc(n,Z,st,d,p,2.4))continue;const tt=k[k.length-1];tt&&tt.kind===X&&Math.abs(tt.offsetDist-_)<.35&&Math.abs(tt.t1-S)<1e-6?(tt.t1=L,tt.height=Math.max(tt.height,N)):k.push({t0:S,t1:L,kind:X,offsetDist:_,height:N})}for(const M of k){if(a.length>=96||s<4)break;const S=(M.t1-M.t0)*x;if(S<4)continue;const L=Math.min(S,s),A=M.t0+L/x,C=[u[0]+m*M.t0+y*M.offsetDist,u[1]+g*M.t0+w*M.offsetDist],U=[u[0]+m*A+y*M.offsetDist,u[1]+g*A+w*M.offsetDist];s-=L,a.push({a:C,b:U,kind:M.kind,width:M.kind==="guardrail"?.16:.3,height:M.height,owner:f})}}}}return a}function jr(t,e,l,n,r=[0,0],a,s=null,f=null){const i=sc(t),o=cc(t),c=[],u=s?dc(t,s,i,o):[];if(!i.length&&!o.length&&!u.length&&!(f&&t.walkFronts?.length))return c;const h=(L,A)=>L&&L[0]*L[0]+L[1]*L[1]>4/3?Math.hypot(...L)*(A/2+.15):0,m=i.reduce((L,A)=>Math.max(L,A.width*.5+.75,h(A.normalA,A.width),h(A.normalB,A.width)),2),g=new Map,x=L=>Math.floor(L/14),d=t.full||t;let p=42e3,v=12e5;function b(L,A,C=!1,U=!1,z=!1,F=!1){const j=L.points;if(!j?.length)return;let H=1/0,V=1/0,E=-1/0,X=-1/0;for(const[Z,st]of j)H=Math.min(H,Z),E=Math.max(E,Z),V=Math.min(V,st),X=Math.max(X,st);const _=A+m,N={row:L,r:A,closed:C,gate:U,building:z,road:F,cost:j.length+(L.holes||[]).reduce((Z,st)=>Z+st.length,0)};for(let Z=x(H-_);Z<=x(E+_);Z++)for(let st=x(V-_);st<=x(X+_);st++){if(--p<0)return;const tt=Z*100+st;g.has(tt)||g.set(tt,[]),g.get(tt).push(N)}}for(const L of d.roads||[])L.bridge||b(L,Math.min(20,L.width/2||2.5)+.33,!1,!1,!1,!0);for(const L of d.buildings||[])b(L,.32,!0,!1,!0);for(const L of t.extra||[])b(L,.32,!0,!1,!0);for(const L of d.land||[])["water","beach"].includes(L.kind)&&b(L,.3,!0);for(const L of t.gates||[])b({points:[L]},2.5,!1,!0);const y=new Set;for(const L of t.roads||[])!L.bridge&&te(L,r,!1)<(L.width/2)**2&&y.add(L);const w=(L,A,C,U,z,F=!1,j="walk",H=A)=>{const[V,E]=e(L);if(Math.max(Math.abs(L[0]),Math.abs(L[1]))+A>$e||Za(t,L)||!y.has(C)&&Math.abs(V)<l/2+A+1&&Math.abs(E)<n/2+A+1)return!1;const X=j==="guardrail"||j==="retaining";for(const{row:_,r:N,closed:Z,gate:st,building:tt,road:ft,cost:vt}of g.get(x(L[0])*100+x(L[1]))||[]){if(_===C||st&&j==="walk"||F&&tt)continue;if((v-=vt)<0)return!1;const wt=st?(_.points[0][0]-L[0])**2+(_.points[0][1]-L[1])**2:te(_,L,Z),ht=X&&ft?Math.max(.5,N-.33+H+.08):N+A;if(wt<ht*ht&&!(z.length&&Tl(_,U,z)))return!1}return!0},k=(L,A,C,U,z,F,j,H)=>{if(w(L,A,F,j,H))return C;if(!w(L,A,F,j,H,!0))return 0;const V=L[0]-U*(C*.5+.15),E=L[1]-z*(C*.5+.15),X=(g.get(x(L[0])*100+x(L[1]))||[]).filter(N=>N.building);for(const N of X)if((v-=N.cost)<0||te(N.row,[V,E],!0)<.22*.22)return 0;const _=[C,1.5,1.15,.85].filter((N,Z,st)=>N<=C&&(Z===0||st[Z-1]-N>.05));t:for(const N of _){const Z=(N+.15)*.5,st=V+U*Z,tt=E+z*Z;for(const ft of X){if((v-=ft.cost)<0)return 0;if(te(ft.row,[st,tt],!0)<(Z+.12)**2)continue t}return N}return 0};let M=9e3;function S(L){const{a:A,b:C,owner:U,kind:z="walk",residential:F,side:j,normalA:H,normalB:V}=L,E=L.width??(z==="hedge"?.76:F?.5:.24),X=C[0]-A[0],_=C[1]-A[1],N=Math.hypot(X,_);if(!(N>.05))return;const Z=Math.ceil(N/1.25),st=xt=>[A[0]+X*xt/Z,A[1]+_*xt/Z],tt=z==="walk"?-_/N*(j||1):0,ft=z==="walk"?X/N*(j||1):0,vt=z==="walk"&&U?Vl(L,a?.get(U),e,N):[],wt=Math.hypot(E/2,N/(2*Z)),ht=h(H,E),Pt=h(V,E),bt=ht&&!w(A,ht,U,0,vt,!1,z,E/2),nt=Pt&&!w(C,Pt,U,N,vt,!1,z,E/2);let Mt=-1,G=E;for(let xt=0;xt<=Z;xt++){if(--M<0||v<0||p<0||c.length>=420)return;const Ft=xt<Z&&!(xt===0&&bt)&&!(xt===Z-1&&nt)?z==="walk"?k(st(xt+.5),wt,E,tt,ft,U,(xt+.5)*N/Z,vt):w(st(xt+.5),wt,U,(xt+.5)*N/Z,vt,!1,z,E/2)?E:0:0;if(Ft>0)Mt<0?(Mt=xt,G=Ft):Ft<G&&(G=Ft);else if(Mt>=0){if((xt-Mt)*N/Z>=Math.min(N,z==="retaining"?4.8:z==="guardrail"?3.2:z==="walk"?1.6:.8)){const At={a:st(Mt),b:st(xt),kind:z,width:E,...L.height!=null?{height:L.height}:{},...L.agri?{agri:!0}:{},...L.stone?{stone:!0}:{},residential:F,side:j,dropA:Mt>0,dropB:xt<Z,...z==="walk"&&G<E-1e-6?{backLimit:G-E*.5}:{},normalA:Mt===0?H:null,normalB:xt===Z?V:null},It=Mt*N/Z;if(vt.length&&(At.bands=vt.filter(Bt=>Bt.hi+1.2>It&&Bt.lo-1.2<xt*N/Z).map(Bt=>({lo:Bt.lo-It,hi:Bt.hi-It}))),z==="walk"&&(At.normalA||At.normalB)){const Bt=Rt=>Rt?(X*Rt[0]+_*Rt[1])/N:0,Gt=j*(Bt(At.normalB)-Bt(At.normalA)),Ot=(xt-Mt)*N/Z,Qt=At.backLimit??E/2;Ot+Math.min((-E/2-.15)*Gt,Qt*Gt)>.001?c.push(At):Gt<0&&At.dropA!==At.dropB&&!At.bands?.length&&(At.backLimit=Math.min(Qt,(Ot-.02)/-Gt),c.push(At))}else c.push(At)}Mt=-1,G=E}}}for(const L of i)S(L);for(const{a:L,b:A,width:C}of c)b({points:[L,A]},C/2);for(const L of o)S(L);for(const L of u)S(L);if(f&&t.walkFronts?.length){const L=c.length;for(const A of c)A.kind!=="walk"&&b({points:[A.a,A.b]},A.width/2+.25);for(const A of t.walkFronts)S(A);for(const A of c.splice(L))Math.hypot(A.a[0]-A.b[0],A.a[1]-A.b[1])>=2&&f.push(A)}return c}const ma=t=>Number.isInteger(t?.lanes)&&t.lanes>=2?2.4:2.75;function ws(t,e){const l=[],n=new Map;for(const a of t){const s=a.width/2;if(!(s>=1.25))continue;let f=0;for(let i=1;i<a.points.length;i++){const[o,c]=a.points[i-1],[u,h]=a.points[i],m=Math.hypot(u-o,h-c);m<.01||(l.push({line:a,x:o,z:c,u,v:h,start:f,length:m,r:s,dx:(u-o)/m,dz:(h-c)/m,left:Math.min(o,u)-s,right:Math.max(o,u)+s,low:Math.min(c,h)-s,high:Math.max(c,h)+s}),f+=m)}}function r(a,s,f,i,o){const c=a.r>=ma(a.line);if(!c&&!(e&&a.r>=1.5))return;const u=a.start+Math.max(0,Math.min(s,a.length)),h=(f.r+a.r*o+.55)/i,m=Math.min(18,h);let g=u-m,x=u+m;if(e&&a.r>=1.5){const p=e.get(a.line)||[];p.push([g,x]),e.set(a.line,p)}if(!c)return;const d=n.get(a.line)||[];if(h>18){let p=Math.max(-s,-h),v=Math.min(a.length-s,h);const b=a.dx*f.dx+a.dz*f.dz;if(Math.abs(b)>1e-8){const y=(a.x+s*a.dx-f.x)*f.dx+(a.z+s*a.dz-f.z)*f.dz,w=a.r*i+.55,k=(-w-y)/b,M=(f.length+w-y)/b,S=(-.55-y)*b,L=(f.length+.55-y)*b,A=(f.r+.55)*i;p=Math.max(p,Math.min(k,M),Math.min(S,L)-A),v=Math.min(v,Math.max(k,M),Math.max(S,L)+A)}v>p&&(g=Math.min(g,a.start+s+p),x=Math.max(x,a.start+s+v))}d.push([g,x]),n.set(a.line,d)}l.sort((a,s)=>a.left-s.left);for(let a=0;a<l.length;a++){const s=l[a];for(let f=a+1;f<l.length&&l[f].left<=s.right;f++){const i=l[f];if(s.line===i.line||s.high<i.low||s.low>i.high||s.r<ma(s.line)&&i.r<ma(i.line)&&!e||s.line.bridge===!0!=(i.line.bridge===!0))continue;const o=s.dx*i.dz-s.dz*i.dx,c=Math.abs(o);if(c<.14)continue;const u=i.x-s.x,h=i.z-s.z,m=(u*i.dz-h*i.dx)/o,g=(u*s.dz-h*s.dx)/o,x=i.r+(s.line.roadClass&&i.line.roadClass?1.2:0),d=s.r+(s.line.roadClass&&i.line.roadClass?1.2:0);if(m<-x||m>s.length+x||g<-d||g>i.length+d)continue;const p=Math.abs(s.dx*i.dx+s.dz*i.dz);r(s,m,i,c,p),r(i,g,s,c,p)}}for(const a of n.values())a.sort((s,f)=>s[0]-f[0]);return n}const Ea=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),pc=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function mc(t,e){if(!Array.isArray(t)||t.length<2)return t;const l=[];for(const a of t){const s=(a?.width||0)/2;if(!(!a||a.bridge===!0||Ea.has(a.roadClass)||!(s>=1.25)||!Array.isArray(a.points)||a.points.length<2))for(let f=1;f<a.points.length;f++){const[i,o]=a.points[f-1],[c,u]=a.points[f],h=Math.hypot(c-i,u-o);h<.05||l.push({line:a,x:i,y:o,dx:(c-i)/h,dy:(u-o)/h,len:h,r:s})}}if(!l.length)return t;let n=!1;const r=t.map(a=>{const s=a?.points,f=(a?.width||0)/2;if(!a?.roadClass||a.bridge===!0||Ea.has(a.roadClass)||!(f>=1.25)||!Array.isArray(s)||s.length<2)return a;let i=null;for(const c of[0,s.length-1]){const u=s[c],h=s[c===0?1:c-1],m=u[0]-h[0],g=u[1]-h[1],x=Math.hypot(m,g);if(x<.05)continue;const d=m/x,p=g/x;let v=!1,b=null,y=1/0;for(const w of l){if(w.line===a)continue;const k=Math.max(0,Math.min(w.len,(u[0]-w.x)*w.dx+(u[1]-w.y)*w.dy)),M=w.x+w.dx*k,S=w.y+w.dy*k,L=Math.hypot(M-u[0],S-u[1]);if(L<=.05){v=!0;break}if(L>w.r+1.8)continue;const A=d*w.dy-p*w.dx;if(Math.abs(A)<.24)continue;const U=w.x-u[0],z=w.y-u[1],F=(U*w.dy-z*w.dx)/A,j=(U*p-z*d)/A,H=w.r+Math.max(2.4,f*.8);if(F<=0||F>H||j<-.8||j>w.len+.8)continue;const V=Math.max(0,Math.min(w.len,j)),E=F+Math.abs(j-V);E<y&&(y=E,b=[w.x+w.dx*V,w.y+w.dy*V])}!v&&b&&(i??=s.map(w=>[w[0],w[1]]),i[c]=b)}if(!i)return a;n=!0;const o={...a,points:i};return e?.set(a,o),o});return n?r:t}function gc(t,e){if(!Array.isArray(t)||t.length<2)return[];const l=[];for(const f of t){const i=(f?.width||0)/2;if(!f?.roadClass||f.bridge===!0||Ea.has(f.roadClass)||pc.has(f.surface)||/^grade[2-5]$/.test(f.tracktype)||!(i>=1.5)||!Array.isArray(f.points)||f.points.length<2)continue;const o=f.points.map(e);for(let c=1;c<o.length;c++){const[u,h]=o[c-1],[m,g]=o[c],x=Math.hypot(m-u,g-h);x>=1.2&&l.push({line:f,x:u,z:h,u:m,v:g,len:x,r:i,dx:(m-u)/x,dz:(g-h)/x})}}if(l.length<2)return[];const n=new Map,r=72;let a=null;for(let f=0;f<l.length;f++){const i=l[f];for(let o=f+1;o<l.length;o++){const c=l[o];if(i.line===c.line)continue;const u=i.dx*c.dz-i.dz*c.dx;if(Math.abs(u)<.32)continue;const m=c.x-i.x,g=c.z-i.z,x=(m*c.dz-g*c.dx)/u,d=(m*i.dz-g*i.dx)/u;if(x<-c.r*.6||x>i.len+c.r*.6||d<-i.r*.6||d>c.len+i.r*.6)continue;const p=i.x+i.dx*Math.max(0,Math.min(i.len,x)),v=i.z+i.dz*Math.max(0,Math.min(i.len,x)),b=p*p+v*v;if(a&&b>a.distance)continue;const y=Math.round(p*2)+":"+Math.round(v*2);let w=n.get(y);const k=[];if(x>1.4&&k.push({line:i.line,dx:-i.dx,dz:-i.dz,r:i.r,avail:x}),i.len-x>1.4&&k.push({line:i.line,dx:i.dx,dz:i.dz,r:i.r,avail:i.len-x}),d>1.4&&k.push({line:c.line,dx:-c.dx,dz:-c.dz,r:c.r,avail:d}),c.len-d>1.4&&k.push({line:c.line,dx:c.dx,dz:c.dz,r:c.r,avail:c.len-d}),!(k.length<2)){for(const M of k)M.ang=Math.atan2(M.dz,M.dx);k.sort((M,S)=>M.ang-S.ang);for(let M=0;M<k.length;M++){const S=k[M],L=k[(M+1)%k.length];if(S.line===L.line)continue;let A=L.ang-S.ang;if(A<=0&&(A+=Math.PI*2),A<.48||A>2.62)continue;const C=Math.round(S.ang*20)+":"+Math.round(L.ang*20);if(w?.corners.has(C))continue;const U=Math.sin(A),z=Math.cos(A),F=(L.r+S.r*z)/U,j=(S.r+L.r*z)/U,H=Math.min(4.6,Math.max(1.8,Math.min(S.r,L.r)*.9)),V=H/Math.tan(A/2);if(F+V>S.avail+1.2||j+V>L.avail+1.2)continue;if(!w&&(w={centre:y,distance:b,corners:new Map},n.set(y,w),n.size>r&&(n.delete(a.centre),a=null),n.size===r))for(const et of n.values())(!a||et.distance>a.distance)&&(a=et);const E=[-S.dz,S.dx],X=p+S.dx*F+E[0]*S.r,_=v+S.dz*F+E[1]*S.r,N=X+S.dx*V,Z=_+S.dz*V,st=X+L.dx*V,tt=_+L.dz*V,ft=N+E[0]*H,vt=Z+E[1]*H,wt=Math.atan2(Z-vt,N-ft);let ht=Math.atan2(tt-vt,st-ft)-wt;for(;ht>Math.PI;)ht-=Math.PI*2;for(;ht<-Math.PI;)ht+=Math.PI*2;const Pt=4,bt=[];for(let et=0;et<=Pt;et++){const Ft=wt+ht*et/Pt;bt.push([ft+Math.cos(Ft)*H,vt+Math.sin(Ft)*H])}const nt=X+(p-X)*.12,Mt=_+(v-_)*.12,G=S.r<=L.r?S.line:L.line,xt=[];for(let et=0;et<Pt;et++)xt.push([[nt,.1192,Mt],[bt[et][0],.1192,bt[et][1]],[bt[et+1][0],.1192,bt[et+1][1]]]);w.corners.set(C,{line:G,tris:xt})}}}}const s=[];for(const f of[...n.values()].sort((i,o)=>i.distance-o.distance))if(s.length+f.corners.size<=r&&s.push(...f.corners.values()),s.length===r)break;return s}function Ur(t,e,l){if(!t)return[[0,1,1]];const n=[];let r=0;for(const[a,s]of t){if(a>=e+l)break;const f=Math.max(0,(a-e)/l),i=Math.min(1,(s-e)/l);i<=r||(f>r&&n.push([r,f,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=i:n.push([Math.max(r,f),i,0]),r=i)}return r<1&&n.push([r,1,1]),n}function Fr(t,e){const l=[];for(let n=1;n<t.length-1;n++){const[r,a]=t[n],s=t[n-1],f=t[n+1],i=r-s[0],o=a-s[1],c=f[0]-r,u=f[1]-a,h=Math.hypot(i,o),m=Math.hypot(c,u);if(Math.min(h,m)<.01)continue;const g=1+(i*c+o*u)/(h*m);g<.5||e*Math.abs(i*u-o*c)/(h*m*g)>.45*Math.min(h,m)||(l[n]=[(o/h+u/m)/g,-(i/h+c/m)/g])}return l}const xc=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Rr(t,e,l){const n=t.points;if(t.bridge||!xc.has(t.roadClass)||n.length<3||l.left<4)return t;const r=t.width,a=r/2;if(!(r>=3&&r<=40))return t;const s=[n[0]];let f=0;for(let i=1;i<n.length-1;i++){const o=n[i],[c,u]=o,h=c-n[i-1][0],m=u-n[i-1][1],g=n[i+1][0]-c,x=n[i+1][1]-u,d=Math.hypot(h,m),p=Math.hypot(g,x);f+=d;const v=Math.atan2(h*x-m*g,h*g+m*x),b=Math.abs(v);if(b<.045||b>1.96||Math.min(d,p)<.85){s.push(o);continue}const y=Math.tan(b/2),w=Math.min(Math.max(13,r*3.1),.43*Math.min(d,p)/y,Math.min(3.4,r*.29)/(1-Math.cos(b/2))),k=w*y,M=Math.max(3,Math.ceil(b/.063));if(w<a+3.2||M>l.left||e?.some(([z,F])=>z<f+k&&F>f-k)){s.push(o);continue}const S=h/d,L=m/d,A=Math.sign(v),C=c-S*k,U=u-L*k;s.push([C,U]);for(let z=1;z<M;z++){const F=b*z/M,j=w*Math.sin(F),H=A*w*(1-Math.cos(F));s.push([C+S*j-L*H,U+L*j+S*H])}s.push([c+k*g/p,u+k*x/p]),l.left-=M}return s.push(n.at(-1)),s.length===n.length?t:{...t,points:s}}function Ha(t){const e=Nl(t),l=new Map,n=mc(e.roads,l),r=n===e.roads?e:{...e,roads:n},a=new Map,s=ws(r.roads,a),f={left:640},i=r.roads.map((c,u)=>{const h=Rr(c,a.get(c),f);return h!==c&&l.set(e.roads[u],h),h});if(!l.size)return{visual:e,junctions:s};const o={...e,roads:i};return e.full&&(o.full={...e.full,roads:e.full.roads.map(c=>l.get(c)||c)}),{visual:o,junctions:ws(i)}}const kn=1024,Ne=kn/2;let vc,bc;function Ms(t=!1){const e=new Uint8Array(kn*kn*4);let l=3417;const n=()=>(l=l*16807%2147483647)/2147483647;for(let r=0;r<4;r++){let f=function(c,u,h,m,g,x){const d=Math.cos(g),p=Math.sin(g),v=Math.ceil(Math.abs(d*h)+Math.abs(p*m)),b=Math.ceil(Math.abs(p*h)+Math.abs(d*m)),y=1/(h*h),w=1/(m*m);for(let k=Math.max(4,Math.floor(u)-b);k<=Math.min(Ne-5,u+b);k++){const M=k-u;for(let S=Math.max(4,Math.floor(c)-v);S<=Math.min(Ne-5,c+v);S++){const L=S-c,A=d*L+p*M,C=d*M-p*L;if(A*A*y+C*C*w>1||t&&x&&!a&&Math.abs(C)>m*(1-A*A*y))continue;const U=(s+k*kn+S)*4;x&&k>(a?54:88)?(e[U]=Math.min(225,t?x*(C>0?1.18:.71):Math.max(e[U],x*(C>0?1.04:.84))),e[U+2]=255):x||(e[U+1]=255),e[U+3]=255}}},i=function(c,u,h,m,g,x){const d=Math.cos(h)*m,p=Math.sin(h)*m;if(f(c+d*.5,u+p*.5,m*.56,g,h,0),c+=d,u+=p,x>0){const v=(n()-.5)*.52+(Math.PI/2-h)*.28;for(let b=-1;b<=1;b++){const y=h+v+b*(.48+n()*.6),w=b===0?.75+n()*.12:.55+n()*.24;i(c-b*b*d*.19,u-b*b*p*.19,y,m*w,g*.7,x-1)}}if(x<=2){const v=76+n()*66+.035*u;for(let b=0;b<(x?9:19);b++){const y=n()*6.283,w=Math.sqrt(n())*(x?16:27),k=3.2+n()*4.8;f(c+Math.cos(y)*w,u+Math.sin(y)*w,k,k*(.34+.28*n()),y+n()*.8,v*(.58+n()*.58))}}},o=function(c,u,h,m,g,x){const d=Math.cos(h)*m,p=Math.sin(h)*m;f(c+d*.5,u+p*.5,m*.55,g,h,0);const v=c+d,b=u+p;if(x>0){const y=x>=3?3:2;for(let w=0;w<y;w++){const k=(w+.35)/y,M=c+d*k,S=u+p*k;for(const L of[-1,1]){const A=h+L*(.72+.28*n())+(n()-.5)*.18;o(M,S,A,m*(.54-.12*k)*(1+.18*n()),g*.66,x-1)}}o(v,b,h+(n()-.5)*.16,m*(.64+.1*n()),g*.72,x-1)}if(x<=2){const y=68+n()*58+.032*b,w=x?14:26;for(let k=0;k<w;k++){const M=h+(n()-.5)*2.35,S=Math.sqrt(n())*(x?14:23),L=5.5+n()*6.5;f(v+Math.cos(M)*S,b+Math.sin(M)*S,L,L*(.14+.09*n()),M,y*(.54+n()*.54))}}};const a=r>=2,s=Ne*((r&1)+(r>>1)*kn);if(t){let c=function(h,m,g,x,d){const p=Math.cos(g)*x,v=Math.sin(g)*x;if(f(h+p*.5,m+v*.5,x*.53,.9+d*1.1,g,0),d)for(let b=-1;b<=1;b++){const y=b===0?1:.54+.36*n(),w=b*(.48+.74*n())+.32*(n()-.5)+.22*(1.57-g);c(h+p*y,m+v*y,g+w,x*(b===0?.78:.63+.15*n()),d-1)}else{const b=85+n()*100,y=a?28:11;for(let w=0;w<y;w++){const k=w/y,M=g+(w%2?1:-1)*((a?.88-.55*k:.45)+.86*n()),S=a?9+14*n():10+11*n(),L=h+p*k+Math.cos(M)*S*.84,A=m+v*k+Math.sin(M)*S*.84;f(L,A,S,S*(a?.095:.38+.19*n()),M,b*(.65+.58*n()))}}};const u=a?r===2?.16:-.12:0;c(256,5,Math.PI*.5+u,125,4);for(const h of[-1,1])c(256,80,1.57+h*.85+u,108*(1+h*u),3)}else if(a){o(256,10,1.57+(n()-.5)*.08,132,6.5,4);for(const c of[-1,1])o(256,52,1.57+c*(.78+.22*n()),92+n()*16,4.2,3)}else{i(256,6,1.57+(n()-.5)*.2,115,6,5);for(const c of[-1,1])i(256,56,1.57+c*(.64+.34*n()),85+n()*15,4,4)}if(!t){const c=new Float32Array(Ne*Ne);for(const u of[51,22,9,4]){const h=Math.ceil(Ne/u)+1,m=Float32Array.from({length:h*h},()=>n()-.5),g=u>30?90:u>15?74:54;for(let x=0;x<Ne;x++){const d=x/u,p=d%1;for(let v=0;v<Ne;v++){const b=v/u,y=b%1,w=Math.floor(b)+Math.floor(d)*h;c[x*Ne+v]+=g*((1-p)*((1-y)*m[w]+y*m[w+1])+p*((1-y)*m[w+h]+y*m[w+h+1]))}}}for(let u=0;u<Ne;u++)for(let h=0;h<Ne;h++){const m=(s+u*kn+h)*4;if(!e[m+2])continue;const g=c[u*Ne+h];e[m]=Math.max(14,Math.min(225,e[m]*.66+g*1.75)),g<-51&&(e[m+2]=0)}}}return e}function Ir(t=!1){const e=t?bc??=Ms(!0):vc??=Ms(),l=new Dn(e,kn,kn);return l.generateMipmaps=!0,l.minFilter=En,l.magFilter=Je,l.needsUpdate=!0,l}const yc=new ee(7231815),wc=new ee(7886916),Mc=[4877107,5798203,4152878,5337399].map(t=>new ee(t)),Sc=[3694395,4549955,3167542].map(t=>new ee(t)),ga=2*Math.PI,Na=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function kc(t,e,l,n,r,a,s,f=0,i=null){const{pos:o,rgb:c,norm:u,uv:h,index:m}=t;let g=1021+((r+187009)%174659+174659)%174659;const x=()=>(g=g*16807%2147483647)/2147483647;x(),x(),x();const d=i===!0||x()<(s?.46:.24)&&i!==!1,p=d?Sc:Mc,v=p[Math.floor(x()*p.length)],b=d?wc:yc,y=n*(d?3.35+.75*x():2.78+.82*x()),w=a+ga*x();t.shadows.push({x:e,z:l,r:n,h:y,evergreen:d});function k(A,C,U,z,F,j,H,V,E,X,_){return o.push(e+A,f+C,l+U),u.push(z,F,j),c.push(H.r*V,H.g*V,H.b*V),h.push(E,X,_),o.length/3-1}function M(A){m.push(A,A+1,A+2,A+2,A+3,A)}const S=o.length/3,L=d?y*.82:y*.68;for(let A=0;A<6;A++){const C=w+A*ga/6,U=Math.cos(C),z=Math.sin(C);k(.072*n*U,0,.072*n*z,U,0,z,b,.52,A,0,-1),k((d?.018:.022)*n*U,L,(d?.018:.022)*n*z,U,0,z,b,.82,A,L,-1);const F=S+A*2,j=S+(A+1)%6*2;m.push(F,F+1,j,F+1,j+1,j)}for(let A=0;A<10;A++){const C=w+2.39996*A,U=Math.cos(C),z=Math.sin(C),F=A/9,j=d?y*(.18+.54*F):y*(.245+.21*F),H=d?.76*(1-.74*F)+.05:.72*(1-F)+.13*x(),V=n*Math.sqrt(Math.max(.04,1-H*H))*(d?.62*(1-.42*F):.92),E=d?Math.min(y*1.02,j+y*(.28-.08*F)+.06*y*(x()-.5)):y*(.7+.31*F+.19*(x()-.5)),X=n*H;if(A<5){const Z=o.length/3;for(let st=0;st<3;st++){const tt=C+ga*st/3,ft=Math.cos(tt),vt=Math.sin(tt);k(n*.042*ft,j,n*.042*vt,ft,0,vt,b,.66,st,j,-1)}k(U*X*.72,j+(E-j)*.72,z*X*.72,U,0,z,b,.72,1,E,-1),m.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const _=(d?2:0)+Math.floor(x()*2),N=(s?.78:.86)*(.72+.28*x());M(o.length/3);for(const[Z,st]of[[-1,0],[1,0],[1,1],[-1,1]]){const tt=d&&st>0?.52:1,ft=U*X*st-z*V*Z*tt,vt=z*X*st+U*V*Z*tt,wt=(_%2+.5+.496*Z)*.5,ht=(Math.floor(_/2)+.004+.992*st)*.5,Pt=Math.min(.92,N*(.34+.48*st+.12*F));k(ft,j+(E-j)*st,vt,U*.82-z*Z,-.12+.78*st,z*.82+U*Z,v,Pt,wt,ht,d?1:0)}}}const xa=new Map;function Lc(t,e){let l=xa.get(e);l||(l={texture:Ir(e),users:0},xa.set(e,l)),l.users++;function n(){t.removeEventListener("dispose",n),--l.users===0&&(xa.delete(e),l.texture.dispose())}return t.addEventListener("dispose",n),l.texture}function _a(t,e,l,n,r=null){if(!l.pos.length)return;const a=new Ee;for(const[o,c]of Object.entries({position:l.pos,normal:l.norm,color:l.rgb,spray:l.uv}))a.setAttribute(o,new he(c,3));a.setIndex(l.index);const s=new In({side:yn,vertexColors:!0}),f=Lc(s,!!r);s.customProgramCacheKey=()=>"map-tree-sprays-v5-"+r,s.onBeforeCompile=o=>{o.uniforms.seasonTint={value:n},o.uniforms.sprays={value:f},o.uniforms.leafSeason=t.userData.leafSeason,o.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),r&&(o.vertexShader=`attribute float treePhase; varying float variety; varying vec3 limbLocal;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          float phase=treePhase;
          limbLocal=position;
          limbLocal.xz+=.11*vec2(cos(phase),sin(phase));
          float profile=step(0.,sin(phase));
          variety=profile;
          float h=clamp(position.y/${r==="pine"?"3.08":"2.68"},0.,1.);
          float reach=length(position.xz);
          float turn=.22*sin(h*5.+phase);
          mat2 twist=mat2(cos(turn),sin(turn),-sin(turn),cos(turn));
          float width=${r==="pine"?"mix(.96, .72+.21*(1.-h),profile)":"mix(1.,.48+.36*h,profile)"};
          transformed.xz=twist*position.xz*width*(.95+.05*sin(phase+h*9.));
          float curve=${r==="pine"?"mix(-.17+.13*sin(phase+h*10.),-.045,profile)":"mix(-.31,.26,profile)"};
          transformed.y=clamp(position.y+smoothstep(.0,.2,h)*(1.-smoothstep(.78,1.,h))*reach*(curve+.14*sin(phase+position.x*5.+position.z*3.)),0.,${r==="pine"?"3.08":"2.68"});
        #endif
      `)),o.fragmentShader=`
      ${r?"varying float variety; varying vec3 limbLocal;":"const float variety=0.;"}
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at,-1.15).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        ${r?`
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
      #endif`)};const i=new Ie(a,s);i.name=e,i.receiveShadow=!0,i.userData.siteBackdrop=i.userData.__noGtao=!0,(t.userData.treeShadows??=[]).push(...l.shadows),t.add(i)}function Ac(t,e=!1){const l=Na();let n=t?20117:8581;const r=()=>(n=n*16807%2147483647)/2147483647,a=new ee(t?7362117:6773584),s=(t?[4613698,3496259,5403713]:[6456120,4613171,7574599]).map(d=>new ee(d)),f=Math.PI*2,i=t?3.08:2.68;function o([d,p,v],b,y,w,k,M,S,L,A){const C=1/Math.max(1,Math.hypot(d,v));return l.pos.push(d*C,Math.min(i,p),v*C),l.norm.push(b,y,w),l.rgb.push(k.r*M,k.g*M,k.b*M),l.uv.push(S,L,A),l.pos.length/3-1}function c([d,p,v],b,y,w){return[d+Math.cos(b)*y,p+w,v+Math.sin(b)*y]}function u(d,p,v,b,y=4){const w=Math.atan2(p[2]-d[2],p[0]-d[0]),k=Math.atan2(Math.hypot(p[2]-d[2],p[0]-d[0]),p[1]-d[1]),M=l.pos.length/3;for(let S=0;S<y;S++){const L=f*S/y,A=Math.cos(L),C=Math.sin(L),U=A*Math.cos(k)*Math.cos(w)-C*Math.sin(w),z=A*Math.cos(k)*Math.sin(w)+C*Math.cos(w),F=-A*Math.sin(k);for(const V of[d,p]){const E=V===d?v:b;o([V[0]+E*U,V[1]+E*F,V[2]+E*z],U,F,z,a,.68+V[1]*.12,S,V[1],-1)}const j=M+2*S,H=M+2*((S+1)%y);l.index.push(j,j+1,H,j+1,H+1,H)}}function h(d,p,v,b,y){const w=(t?2:0)+(r()<.5?0:1),k=s[Math.floor(r()*3)],M=i-d[1],S=c(d,p,v,Math.min(b,M*(.72+.27*r()))),L=(r()-.5)*Math.min(y*.48,Math.max(0,i-S[1])),A=l.pos.length/3;for(const[C,U]of[[-1,0],[1,0],[1,1],[-1,1]]){const z=c(U?S:d,p+Math.PI/2,y*C,L*C),F=Math.cos(p)-Math.sin(p)*C*.74,j=Math.sin(p)+Math.cos(p)*C*.74,H=(.57+.69*z[1]/i)*(.67+.52*U);o(z,F,.23+.73*U,j,k,H,(w%2+.5+.494*C)*.5,(Math.floor(w/2)+.006+.988*U)*.5,t?1:0)}l.index.push(A,A+1,A+2,A,A+2,A+3)}const m=d=>[.038*Math.sin(d*6),d*i,.047*Math.sin(d*4)],g=t?e?18:29:e?12:16;let x=m(0);for(let d=0;d<g;d++){const p=d/(g-1),v=t?.22+.67*p:.235+.37*p,b=m(v),y=d*2.39996+.45*r(),w=U=>.065*Math.pow(1-U,.84)+.005;if(d===0){const U=m(.046),z=m(.12);u(x,U,.119,.078,9),u(U,z,.078,w(.12),9),u(z,b,w(.12),w(v),9)}else u(x,b,w(x[1]/i),w(v),5);x=b;const k=t?.13+.68*(1-p):.76*(1-.68*p)+.1*r(),M=t?.04+.15*r():.34+.27*r()-.17*p,S=c(b,y,.49*k,M*.37),L=c(S,y+.6*(r()-.5),.4*k,M*.63),A=(t?.021:.037)*(1-.56*p);if(!e&&d<6){const U=c(b,y+.15*Math.sin(d*3.7),k*.23,M*.31);u(b,U,A*1.14,A*.84),u(U,S,A*.84,A*.68)}else u(b,S,A,A*.68);u(S,L,A*.72,A*.28,3);const C=e||t?2:3;for(let U=0;U<C;U++){const z=y+(U%2?-1:1)*(.52+.6*r())*(U===2?.1:1),F=U===C-1?L:S,j=c(F,z,k*(t?.06:U===2?.14:.33),M*(U===2?.15:.55));u(F,j,A*.42,.004,3);const H=.19+.24*r();if(t){const V=r(),E=.1+.21*V+.19*p;h(j,z,H*(1.12-.27*p),E,(.35-.15*p)*(.82+.32*V)),e||h(j,z+(U?-1:1)*(1.06+.4*V),H*.67,.39-.16*V+.08*p,.15+.1*V)}else h(j,z,H,.43+.32*r(),.38),h(j,z+1.2,H*.52,.57,.31)}}for(let d=0;d<5;d++)h(x,d*f/5,.18,i-x[1],t?.15:.32);return l}const Cc={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},zc=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([t,e])=>e.map(l=>[l,t]))),Pc=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),jc=new Set(["motorway","trunk","primary","secondary","tertiary"]),Uc=new Set(["driveway","parking_aisle","alley"]);function Ja(t={}){const e=t.roadClass,l=e==="track",n=Pc.has(e),r=l&&!t.surface&&/^grade[2-5]$/.test(t.tracktype),[a,s]=Cc[zc.get(t.surface)||(r?"loose":"plain")],f=a>=3||/^grade[2-5]$/.test(t.tracktype),i=Number.isInteger(t.lanes)&&t.lanes>0&&t.lanes<=12?t.lanes:0,o=jc.has(e),c=t.oneway===!1,u=t.oneway===!0||!c&&(t.paintFlow==="one-way"||e==="motorway"||t.ramp===!0),h=Number(t.width)||0,m=e==="living_street"||t.highway==="living_street"||t.subclass==="living_street"||Uc.has(t.service),g=a===1&&!(i>=2||(o||t.estimated===!1)&&h>=5.5)||a===2&&i<2,x=!!t.tracktype&&!o&&i<2,d=e==="service"&&i<2;let p=0;!f&&!n&&!l&&!m&&!g&&!x&&!d&&i!==1&&(i>=2?p=!o&&!u&&h>0&&h<4.5?0:i:(t.lanes==null||t.lanes===0)&&(h>=5.5||o&&!(h>0&&h<4.8))&&(t.estimated===!1?p=u?Math.min(8,Math.max(2,Math.round(h/3.5))):h<12.5?2:Math.min(12,Math.max(4,Math.round(h/3.5/2)*2)):p=2));const v=p?u?2:1:0;return{surface:a,base:s,natural:f,track:l,walk:n,lanes:p,flow:v,centerline:p>=2&&v===1,edgeLine:p>=2&&(h>=5||o)}}function Fc(t){const{surface:e,base:l,natural:n,track:r,walk:a,lanes:s,flow:f}=Ja(t),i=new ee(l);e===0&&!t.surface&&(r||a)&&i.setHex(r?9012346:9737101);const o=n||a||r?.12:.45,c=o<.45?i.clone().multiplyScalar(.69):new ee(8948104);return{paving:i,curb:c,margin:o,info:[e,s,f,a?2:r?1:0]}}function Rc(){const t=[];return{startRoad(e,l){const n=Fc(e);return t.push({first:l,info:n.info}),n},bindRoads(e){const l=e.attributes.position.count,n=new Uint8Array(l*4);for(let r=0;r<t.length;r++){const{first:a,info:s}=t[r],f=t[r+1]?.first??l;for(let i=a;i<f;i++)n.set(s,i*4)}e.setAttribute("roadInfo",new ir(n,4)),t.length=0}}}const Ic=`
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
`,Bc=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Dc=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ec(t){if(typeof t!="string"||t.length>100)return;const e=t.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(e))return;const l=Bc.filter(o=>o[1].test(e));if(l.length!==1)return;const[n,,r,a,s,f,i]=l[0];return{id:n,shell:r,accent:a,roof:s,stripe:f,signHeight:i,rise:1,...Dc.get(e)}}function Ko(t){return Math.abs(t-6)<1e-9?6:Math.abs(t-16)<1e-9?16:t}function Hc(t,e,l){const n=new Map;for(let r=0,a=t.length-1;r<t.length;a=r++){const[s,f]=t[a],i=t[r][0]-s,o=t[r][1]-f,c=Math.hypot(i,o),u=Ko(c);if(u<6||u>=16||Math.abs(i*e+o*l)>=c*.4)continue;const h=Math.sign(i*l-o*e),m=h*((s+i*.5)*e+(f+o*.5)*l)+c*.35;(!n.has(h)||n.get(h).score<m)&&n.set(h,{score:m,i:r})}return new Set([...n.values()].map(r=>r.i))}const Br="vec3(1.064,0.993,0.921)",Nc=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],_c=[8424592,9606806,7572872,8750981,9605258],Te=t=>t-Math.floor(t),Ss=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],ks=[10066585,11579308,6776937,8882311,7829625],Vc=[7631989,6579558,8947847,7895417],Tc=[9656905,8281418,10252884],Wc=[14275267,13353131,13816524],Gc=[4936024,8277308,4152954,7107191],Oc=[12696496,11183257,7764865,9335139,11906721],Qc=[7830913,8685704,7173241],Zc=[13813942,13221545,10841435],qc=[6187891,7886410],Xc=[9195843,8214346,12170151],Kc=[4935767,7030846],Yc=[13025975,11647681,10331821],$c=[6055276,4287317,8014911];function Jc(t,e,l,n,r=!1,a=!1){if(r)return{shell:l,roof:n};const s=i=>i[Math.min(i.length-1,Math.floor(Te(e*17.31)*i.length))],f=i=>i[Math.min(i.length-1,Math.floor(Te(e*11.73)*i.length))];if(t===Zt.factory||t===Zt.warehouse){const i=t===Zt.warehouse?Math.floor(Te(e*13.7)*4):Math.floor(Te(e*17.31)*ks.length);return{shell:ks[i],roof:f(Vc)}}if(t===Zt.house){const i=a&&Te(e*3.7)<.52;return{shell:s(i?Tc:Wc),roof:f(Gc)}}return t===Zt.shop?{shell:s(Oc),roof:f(Qc)}:t===Zt.school?{shell:s(Zc),roof:f(qc)}:t===Zt.religious?{shell:s(Xc),roof:f(Kc)}:t===Zt.greenhouse?{shell:13293272,roof:12372686}:t===Zt.barn?{shell:s(Yc),roof:f($c)}:t===Zt.civic?{shell:s([12894391,11843772,12365730]),roof:f([7239808,8159877])}:{shell:l,roof:n}}const Va=1e-9,Dr=t=>t>=17-Va;function tf(t,e,l,n,r,a){if(l<3||e?.industrial===!1||l>=10&&!e?.industrial||!Dr(n)||e?.residential||e?.levels||e?.housingFloors||e?.sign||e?.size||e?.holes?.length||e?.floors&&e.floors!==1)return 0;let s=1/0,f=-1/0,i=1/0,o=-1/0;for(const[h,m]of t){const g=h*r+m*a,x=m*r-h*a;s=Math.min(s,g),f=Math.max(f,g),i=Math.min(i,x),o=Math.max(o,x)}const c=f-s,u=o-i;return u>=8-Va&&n>=c*.85-Va&&Math.abs(We(t))>=1.8*c*u?n:0}function ef(t,e,l){let n=1/0,r=1/0,a=0,s=1,f=0;for(let d=0,p=t.length-1;d<t.length;p=d++){const[v,b]=t[d],y=v-t[p][0],w=b-t[p][1];n=Math.min(n,v),r=Math.min(r,b);const k=Math.hypot(y,w);if(!k||k<a)continue;const M=y<0||y===0&&w<0?-1:1,S=y*M/k,L=w*M/k;(k>a||S>s||S===s&&L>f)&&(a=k,s=S||0,f=L||0)}const i=Te(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+e*1.7)*4573.49),o=Te(i*23.37),c=tf(t,l,e,a,s,f),u=l?.residential?5:c?4:l?.floors?1:e<10&&Dr(a)?4:e>24?o<.52?3:o<.84?5:2:e>11?o<.36?1:o<.74?2:5:o<.72?1:2,h=Math.floor(Te(i*13.51)*5),m=u===4||l?.industrial===!0?[6585223,9017241,8161685][h%3]:_c[Math.floor(Te(i*9.81)*5)],g=[3.15,2.65,2.25,3.7,3.55][u-1]*(.9+.28*Te(i*41)),x=l?.levels||l?.floors||l?.housingFloors||Math.min(100,Math.max(1,Math.round(e/[3.35,3.6,3.95,6.5,3.1][u-1])));if(l?.sign&&l.residential&&e>=18){let d=0;for(const w of l.sign)d=Math.imul(d,31)+w.charCodeAt(0)>>>0;const p=Ec(l.sign);if(p)return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,ux:s,uy:f,design:p,shell:p.shell,accent:p.accent,roof:p.roof};const[v,b,y]=Ss[d%Ss.length];return{kind:u,seed:Te(d*.61803398875),pitch:3.8,levels:x,roof:y,shell:v,accent:b,ux:s,uy:f}}return l?.levels?{kind:u,seed:i,pitch:3.8,levels:x,roof:8557194,shell:14473937,ux:s,uy:f}:{kind:u,seed:i,pitch:g,levels:x,roof:m,shell:Nc[u-1][h],ux:s,uy:f,hall:c}}const nf=`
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
`,of=`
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
`;function af(){const t={value:0},e={value:0},l={value:0},n={value:0},r=f=>{const i=new ea({vertexColors:!0,side:yn,roughness:f?.98:.8});return i.customProgramCacheKey=()=>f?"site-road-finish-v5":"site-facade-v7",i.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:t,siteWet:e,siteSnow:l});const c=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(f?Ic:nf)+`
        // [2026-12-21 주변환경 1차] A1-① 주변 벽·지붕·도로 diffuse 만. 손님 건물은 이 재질을 쓰지 않는다.
        diffuseColor.rgb*=${Br};
        `),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(f?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),f?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${of}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},i},a=r(!0),s=r(!1);return{road:a,wall:s,...Rc(),setAerial(f){n.value=+(f===!0)},apply(f){t.value=+!!f.night,e.value=+(f.weather==="rain"),l.value=+(f.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function sf(t,e,l,n,r,a){if(!t||!(a>0)||!n&&!r)return 1;const s=t(e,l),f=a*.66;if(!Number.isFinite(s))return 1;let i=0,o=f;for(const c of[.5,1,1.5,2.25]){const u=t(e+n*f*c,l+r*f*c);if(!Number.isFinite(u))return 1;const h=f*(1-c)-(u-s);if(h<=0)return i+(c-i)*o/(o-h);i=c,o=h}return i}function Er(t,e=[],l){if(!globalThis.document)return null;const n=globalThis.window?.__neoMemTier?512:1024,r=320,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d");if(!s)return null;const f=new uo(a),i=new qa({map:f,transparent:!0,depthWrite:!1,color:924456}),o=new Ie(new Kn(r,r),i);o.position.y=.145,o.rotation.x=-Math.PI/2,o.renderOrder=4,o.userData.siteBackdrop=!0,o.userData.__noGtao=!0;let c="",u;function h(m,g,x,d){u=[m,g,x,d];const[p,v,b]=x?.dir||[.42,.76,-.35],y=-p/Math.max(v,.26),w=-b/Math.max(v,.26),k=[y.toFixed(2),w.toFixed(2),g,m,d].join("/");if(k!==c){c=k,s.setTransform(1,0,0,1,0,0),s.clearRect(0,0,n,n),s.setTransform(n/r,0,0,n/r,n/2,n/2),s.fillStyle="white",s.globalAlpha=g?.06:m==="clear"?.35:.14,s.beginPath();for(const{pts:M,H:S,owner:L}of t){if(L?.mesh?.visible===!1)continue;const A=y*S,C=w*S;for(let U=0,z=M.length-1;U<M.length;z=U++){const[F,j]=M[z],[H,V]=M[U];(H-F)*C-(V-j)*A<=0||(s.moveTo(F,j),s.lineTo(H,V),s.lineTo(H+A,V+C),s.lineTo(F+A,j+C),s.closePath())}}s.fill(),s.strokeStyle="white";for(const{x:M,z:S,r:L,h:A,evergreen:C,phase:U=0}of e){if(Math.abs(M)>r/2+30||Math.abs(S)>r/2+30)continue;const z=A*sf(l,M,S,y,w,A),F=y*z*.66,j=w*z*.66;s.fillStyle="white";for(const[E,X]of[[.6,.075],[.38,.13],[.21,.26]])s.globalAlpha=X,s.beginPath(),s.arc(M,S,E*L,0,Math.PI*2),s.fill();const H=g?.025:m==="clear"?.14:.063,V=C?1:d==="winter"?.06:d==="spring"?.78:1;if(s.ellipse){s.globalAlpha=H*1.6,s.lineWidth=Math.max(.17,L*.12),s.beginPath(),s.moveTo(M,S),s.lineTo(M+F,S+j),s.stroke(),s.lineWidth=.13,s.globalAlpha=H;for(let E=0;E<18;E++){const X=E*2.39996+M*.81+S*.57,_=E/18,N=C?.26+.7*_:.43+.51*_,Z=L*(Math.sin(U)>0?.78:1)*(C?.94-.68*_:.82-.4*_)*(.86+.14*Math.sin(E*17+M)),st=M+N*y*z+Z*Math.cos(X),tt=S+N*w*z+Z*Math.sin(X);if(s.globalAlpha=H*.68,s.beginPath(),s.moveTo(M+N*y*z*.68,S+N*w*z*.68),s.lineTo(st,tt),s.stroke(),V>.1){s.globalAlpha=H*V;const ft=L*(.28+.1*Math.sin(X));s.beginPath(),s.ellipse(st,tt,ft,.64*ft,X,0,Math.PI*2),s.fill()}}}s.globalAlpha=H*V;for(let E=0;E<5;E++){const X=E*2.4+M,_=E?.39*L:0;s.beginPath(),s.arc(M+F*(.64+.17*E)+_*Math.cos(X),S+j*(.64+.17*E)+_*Math.sin(X),L*(E?.47:.62)*(C?1.2-.15*E:1),0,Math.PI*2),s.fill()}}s.lineJoin="round",s.strokeStyle="white";for(const{pts:M,owner:S}of t)if(S?.mesh?.visible!==!1){s.beginPath();for(const[L,A]of M)s.lineTo(L,A);s.closePath();for(const[L,A]of[[6,.065],[3,.105],[1,.22]])s.lineWidth=L,s.globalAlpha=A,s.stroke()}f.needsUpdate=!0}}return{mesh:o,paint:h,refresh(){u&&(c="",h(...u))},dispose(){o.geometry.dispose(),i.dispose(),f.dispose()}}}function rf({grid:t,step:e,extent:l,span:n,data:r,offset:a,bearing:s,w:f,d:i,protectedAt:o}){if(!r?.buildings?.length||oa(r)!=="industrial")return;const c=s*Math.PI/180,u=Math.cos(c),h=Math.sin(c),m=new Map,g=new Map;function x(p){if(!p.points?.length)return!0;if(g.has(p))return g.get(p);let v=!1;const b=p.points.map(y=>bn(y,s,a));for(let y=1;y<b.length;y++){const[w,k]=b[y-1],[M,S]=b[y],L=Math.hypot(w-M,k-S),A=Math.ceil(L/e);let C;for(let U=0;U<=A&&L>0;U++){const z=(w+(M-w)*U/A)/e+l,F=(k+(S-k)*U/A)/e+l,j=Math.floor(z),H=Math.floor(F),V=z-j,E=F-H,X=j*n+H;if(j<0||H<0||j>=n-1||H>=n-1)continue;const _=(1-Math.max(V,E))*t[X]+Math.min(V,E)*t[X+n+1]+(V>E?(V-E)*t[X+n]:(E-V)*t[X+1]);C!=null&&Math.abs(_-C)>.22*L/A&&(v=!0),C=_}}return g.set(p,!v),!v}for(const p of[...r.buildings,...r.extra||[]]){if(!p.official||p.size||p.holes?.length||p.residential||p.floors!==1||p.industrial===!1||p.landmark||p.sign||p.roofEvidence||!p.points?.length||p.building&&!["factory","warehouse","industrial","hangar"].includes(p.building)||!p.building&&p.useGroup&&p.useGroup!=="unknown"||Math.abs(We(p.points))<8e3)continue;const v=p.points.map(j=>bn(j,s,a)),b={points:v},y=v.map(j=>j[0]),w=v.map(j=>j[1]),k=[],M=[],S=l-2,L=Math.max(-S,Math.floor(Math.min(...y)/e)-6),A=Math.min(S,Math.ceil(Math.max(...y)/e)+6),C=Math.max(-S,Math.floor(Math.min(...w)/e)-6),U=Math.min(S,Math.ceil(Math.max(...w)/e)+6);for(let j=L;j<=A;j++)for(let H=C;H<=U;H++){const V=j*e,E=H*e,X=Math.sqrt(te(b,[V,E],!0));if(X>=e*6)continue;const _=(j+l)*n+H+l;X||M.push(t[_]),k.push({k:_,x:V,z:E,gap:X})}if(M.length<5||(M.sort((j,H)=>j-H),M.at(-1)-M[0]<Math.max(10,p.height||0)))continue;const z=M.length>=40&&M.at(-1)-M[0]>20,F=M[Math.floor(M.length/2)];for(const{k:j,x:H,z:V,gap:E}of k){if(Math.max(Math.abs(H)-f/2,Math.abs(V)-i/2)<=e||o(H,V))continue;const X=[a[0]-H*u-V*h,a[1]+H*h-V*u];if(r.roads?.some(st=>(!z||st.bridge||st.tunnel||st.width>10||x(st))&&st.points?.length&&te(st,X,!1)<(Math.SQRT2*e+_o(st))**2)||!z&&E>=e*4)continue;const _=Math.max(0,(E/e-1.45)/(z?6-1.45:2.55)),N=1-_*_*(3-2*_);if(N<1e-6)continue;const Z=m.get(j)||{sum:0,weight:0,blend:0};z&&(Z.severe=!0),Z.sum+=F*N,Z.weight+=N,Z.blend=Math.max(Z.blend,N),m.set(j,Z)}}if(!m.size)return;const d=t.slice();for(const[p,v]of m)d[p]+=Math.min(v.severe?18:1.5,(v.sum/v.weight-t[p])*v.blend);for(let p=0;p<50;p++){let v=!1;for(const b of m.keys())for(const y of[b-1,b+1,b-n,b+n]){const w=Math.max(m.get(b).severe?e/3:e/4,Math.abs(t[b]-t[y])),k=d[b]-d[y];if(Math.abs(k)<=w+.001)continue;const M=Math.sign(k)*(Math.abs(k)-w);(d[b]-t[b])*M<=0||(d[b]-=Math.sign(M)*Math.min(Math.abs(M),Math.abs(d[b]-t[b])),v=!0)}if(!v){t.set(d);return}}}function lf({offset:t,light:e,locate:l,palette:n,interior:r}){const a=e?16:10,s=Math.floor(540/a),f=new Map,i=new Map,o=new Map,c=[],u=[],h=[];function m(w,k){const M=w*512+k;if(!f.has(M)){const S=t[0]+a*w,L=t[1]+a*k,A=Math.hypot(w,k)*a>=110&&Math.hypot(w,k)*a<=540?l([S,L],a*.72):null;f.set(M,A)}return f.get(M)}const g=[],x=new Set;function d(w,k){const M=w*512+k;if(i.has(M))return i.get(M);const[S,L,A]=m(w,k),C=c.length/3,U=Math.sin(w*31.377+k*97.17)*12133,z=U-Math.floor(U);c.push(S,L+8+2*z,A),g.push(L);const F=new ee(n[Math.floor(z*n.length)]).multiplyScalar(.72+.35*z);return u.push(F.r,F.g,F.b),i.set(M,C),C}function p(w,k){const M=Math.min(w,k)*65536+Math.max(w,k);o.delete(M)||o.set(M,[w,k])}for(let w=-s;w<s;w++)for(let k=-s;k<s;k++){if(!m(w,k)||!m(w+1,k)||!m(w+1,k+1)||!m(w,k+1)||!m(w+.5,k+.5))continue;const M=d(w,k),S=d(w,k+1),L=d(w+1,k+1),A=d(w+1,k);x.add(w*512+k),h.push(M,S,L,M,L,A),p(M,S),p(S,L),p(L,A),p(A,M)}if(!h.length)return null;const v=h.length/6,b=new Set;for(const[w,k]of o.values())b.add(w),b.add(k);for(const w of b){const k=c[w*3+1]-g[w];c[w*3+1]=g[w]+1.3+(k-8)*1.35}if(r)for(const w of x)[1,-1,512,-512,511,-511,513,-513].every(k=>x.has(w+k))&&r.add(w);for(const[w,k]of o.values()){const M=c.length/3;for(const S of[w,k])c.push(c[3*S],g[S]-1,c[3*S+2]),u.push(...u.slice(3*S,3*S+3).map(L=>L*.32));h.push(k,w,M,k,M,M+1)}const y=new Ee;return y.setAttribute("position",new he(c,3)),y.setAttribute("color",new he(u,3)),y.setIndex(h),y.computeVertexNormals(),y.userData.cells=v,y}function cf([t,e],l,n,r){const a=n?16:10;return r.has(Math.floor((t-l[0])/a)*512+Math.floor((e-l[1])/a))}function ff(t){const e=Math.sqrt(t),l=new Map;function n(a){const s=Math.floor(a[0]/e)*65536+Math.floor(a[1]/e),f=l.get(s);f?f.push(a):l.set(s,[a])}function r([a,s],f){const i=Math.floor(a/e),o=Math.floor(s/e);for(let c=i-1;c<=i+1;c++)for(let u=o-1;u<=o+1;u++){const h=l.get(c*65536+u);if(h){for(const m of h)if((a-m[0])**2+(s-m[1])**2<f)return!0}}return!1}return{add:n,crowded:r}}const Bn=480,Ls=32;function Hr(t,e){const l=[0];for(let n=e;n<t&&n<=Bn;n+=e)l.push(n);for(let n=Bn+Ls;n<t&&n<=2080;n+=Ls)l.push(n);return l.push(t),[...l.slice(1).reverse().map(n=>-n),...l]}function As(t,e,l,n){if(!t?.length)return null;const r=Hr(2112,n),a=r.length,s=new Uint8Array(a*a),f=i=>{let o=0,c=a-1;for(;c-o>1;){const u=o+c>>1;r[u]<=i?o=u:c=u}return o};for(const i of t){const o=Array.from({length:a},()=>[]);for(const c of[i.points,...i.holes||[]]){if(!c?.length)continue;let[u,h]=bn(c.at(-1),l,e);for(const m of c){const[g,x]=bn(m,l,e),d=Math.min(h,x),p=Math.max(h,x),v=b=>h===x?u:u+(g-u)*(b-h)/(x-h);for(let b=f(d),y=f(p);b<=y;b++){const w=r[b];d<=w&&w<p&&o[b].push(v(w));const k=h===x?u:v(Math.max(d,w)),M=h===x?g:v(Math.min(p,r[b+1]));if(Math.max(k,M)<r[0]||Math.min(k,M)>r.at(-1)||d>r.at(-1)||p<r[0])continue;const S=f(Math.min(k,M)),L=f(Math.max(k,M))+1;for(let A=S;A<=L;A++)s[b*a+A]=s[(b+1)*a+A]=1}u=g,h=x}}o.forEach((c,u)=>{c.sort((h,m)=>h-m);for(let h=1;h<c.length;h+=2){const m=f(c[h-1]),g=f(c[h]);for(let x=m;x<=g;x++)r[x]>=c[h-1]&&r[x]<=c[h]&&(s[u*a+x]=1)}})}return(i,o)=>!!s[f(o)*a+f(i)]}function uf(t){if(!t?.texture?.image||typeof document>"u")return null;const e=document.createElement("canvas"),l=256;try{e.width=e.height=l;const n=e.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,l,l);const r=n.getImageData(0,0,l,l).data;return(a,s,f=!1)=>{const i=Math.floor((a-t.west)*l/(t.east-t.west)),o=Math.floor((t.north-s)*l/(t.north-t.south));if(i<0||i>=l||o<0||o>=l)return null;const c=4*(i+o*l),u=r[c],h=r[c+1],m=r[c+2];return r[c+3]<=200?null:h>32&&h<154&&h>u*1.01&&h>m*1.15&&h-m>11?!0:f&&h>20&&h<106&&u<118&&h>=u*.87&&h>m*1.04&&h-m>4}}catch{return null}finally{e.width=e.height=0}}function oo(t,e){const l=new Map,n=f=>Math.floor(f/48);function r(f,i=0,o=!1){if(!f.points?.length)return;let c=1/0,u=1/0,h=-1/0,m=-1/0;for(const[d,p]of f.points)c=Math.min(c,d),h=Math.max(h,d),u=Math.min(u,p),m=Math.max(m,p);const g=i+13,x={item:f,radius:i,road:o};for(let d=n(Math.max(c-g,t[0]-e));d<=n(Math.min(h+g,t[0]+e));d++)for(let p=n(Math.max(u-g,t[1]-e));p<=n(Math.min(m+g,t[1]+e));p++){const v=d*1e4+p;l.has(v)||l.set(v,[]),l.get(v).push(x)}}return{add:r,blocked:(f,i)=>l.get(n(f[0])*1e4+n(f[1]))?.some(({item:o,radius:c,road:u})=>te(o,f,!u)<(c+i+.65)**2),contains:f=>l.get(n(f[0])*1e4+n(f[1]))?.some(({item:i})=>te(i,f,!0)===0)}}function Ho(t,e=lr,l=!1){const n=new In({color:t,side:e});return n.onBeforeCompile=r=>{r.fragmentShader=r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=${l?"crownWeight*smoothstep(10.,38.,metres)":"(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)"}
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},n.customProgramCacheKey=()=>"horizon-vegetation-1",n}function hf(t,e){const l=Ho(16777215,lr,!0),n=l.onBeforeCompile,r=Ir();return l.userData.crownLayer=!0,e&&(l.defines={...l.defines,WINTER_STAND:1}),l.addEventListener("dispose",()=>r.dispose()),l.customProgramCacheKey=()=>(t?"horizon-ridge-v4":"horizon-crowns-v5")+(e?"-winter":""),l.onBeforeCompile=a=>{n(a),a.uniforms.crowns={value:r},a.uniforms.canopyRange={value:t||3200},t&&(a.fragmentShader=a.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),a.fragmentShader=`uniform float canopyRange;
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
        reflectedLight.directDiffuse*=.80;`)},l}function df({data:t,nearPoles:e=[],terrain:l,level:n,bearing:r=180,offset:a=[0,0],w:s=0,d:f=0,atlas:i,renderer:o,season:c,weather:u}={}){const h=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!t||h>=2||o?.capabilities?.maxTextureSize<1024)return null;const m=h>0||o?.capabilities?.maxTextureSize<2048,g=t.full||t,x=[...g.roads||t.roads||[],...t.distantRoads||[]],d=(t.forestLots||[]).filter(q=>q?.points?.length),p=[...new Set([...g.land||[],...t.land||[]])],v=[...p.filter(q=>q.kind==="wood"&&q.points?.length),...d],b=[...g.buildings||t.buildings||[],...t.extra||[],...t.distantBuildings||[]],y=!!(n?.connected&&typeof l?.elevation=="function"),w=y&&b.length>0||d.length>0,{add:k,blocked:M}=oo(a,y?1800:601),S=oo(a,y?1800:601);for(const q of p)q.kind==="field"&&S.add(q,2);const L=(q,pt)=>mr(t.coverGrid,q,pt)||S.blocked(q,pt);for(const q of b)k(q);for(const q of[...p,...t.distantBeach||[],...l?.coast||[]])(!q.kind||q.kind==="water"||q.kind==="beach"||q.ocean)&&k(q,3);for(const q of x)k(q,(q.width||5)/2,!0);const A=q=>bn(q,r,a),C=([q,pt])=>Math.hypot(q-a[0],pt-a[1]),U=(q,pt,Ct=600,dt=140+pt)=>{if(C(q)<dt||C(q)>Ct-pt||Za(t,q)||M(q,pt))return;const[it,T]=A(q);if(Math.abs(it)<s/2+pt+15&&Math.abs(T)<f/2+pt+15)return;const lt=n?.(it,T)??0;if(Number.isFinite(lt))return[it,lt,T]},z=new Yn,F=[],j=[],H=[],V=[],E=[];z.name="원경 · 수목과 전주 위치 추정",z.position.set(s/2,0,f/2),z.scale.x=-1,z.userData.siteBackdrop=!0;let X=419;const _=()=>(X=X*16807%2147483647)/2147483647,N=uf(i?.far),Z=c==="winter"?[6840916,5726544,6249549]:c==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],st=c==="winter"?[4345394,5265724,3884589,5529152]:[3826754,4550988,3365435,4880208],tt=[],ft=([q,pt])=>{const Ct=Math.sin(q*2.41+pt*5.83)*10427.47,dt=Ct-Math.floor(Ct),it=dt<.46+.21*Math.cos(q/28)+.19*Math.sin(pt/35);tt.push(Math.abs(Math.floor(Ct))%2,Number(it),dt);const T=it?st:Z;return{isConifer:it,color:new ee(T[Math.floor(_()*T.length)]).multiplyScalar(.82+_()*.2)}},vt=m?w?880:245:w?3e3:680,wt=oo(a,y?1800:601),ht=oo(a,y?1800:601);for(const q of v){wt.add(q);for(const pt of q.holes||[])ht.add({points:pt})}for(const q of p)q.kind==="grass"&&ht.add(q);const Pt=(q,pt)=>{if(!n)return 0;const[Ct,dt]=A([q,pt]),it=n(Ct+12,dt),T=n(Ct-12,dt),lt=n(Ct,dt+12),gt=n(Ct,dt-12);return[it,T,lt,gt].every(Number.isFinite)?Math.hypot(it-T,lt-gt)/24:0},bt=(q,pt)=>{if(!n)return 0;const[Ct,dt]=A([q,pt]),it=n(Ct,dt);return Number.isFinite(it)?it:0},nt=(q,pt,Ct=!1)=>{const dt=[q,pt];if(wt.contains(dt))return!0;if(ht.contains(dt))return!1;if(rn(t.coverGrid,q,pt)>.5)return!0;if(rn(t.coverGrid,q,pt,"grass")>.5)return!1;const it=!Ct&&Pt(q,pt)>=.12;return N?.(q,pt,it)??(w&&it&&bt(q,pt)>12&&rn(t.coverGrid,q,pt,"field")<.3)},Mt={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},G=new Set;if(y&&(v.length||t.coverGrid?.length||N)){const q=lf({offset:a,light:m,interior:G,palette:[...st,...Z],locate(pt,Ct){const[dt,it]=pt;if(!(!wt.contains(pt)&&(ht.contains(pt)||rn(t.coverGrid,dt,it,"grass")>.5||!(rn(t.coverGrid,dt,it)>.55||N?.(dt,it,!0)&&Pt(dt,it)>.15)))&&!(L(pt,Ct)||ht.blocked(pt,Ct)))return U(pt,Ct,600,100)}});if(q){const pt=Ho(16777215,yn);pt.vertexColors=!0;const Ct=pt.onBeforeCompile;pt.customProgramCacheKey=()=>"forest-mass-2",pt.onBeforeCompile=dt=>{Ct(dt),dt.uniforms.forestRange={value:Mt[u]??Mt.clear},dt.vertexShader=`varying vec3 forestPosition;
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
          diffuseColor.rgb*=.67+.21*broad+.17*leaf;`)},Rt(new Ie(q,pt),"산림 수관")}}const xt=w?24:9,et=ff(xt);function Ft(q,pt=600,Ct=!1){if(E.length>=vt||!Ct&&G.size&&cf(q,a,m,G))return;const dt=pt>600&&C(q)>480,it=Ct?1.38+.55*_():(dt?2.75:2.15)+_()*(dt?2.45:2.1),T=U(q,it,pt);if(!T||L(q,it*1.06)||et.crowded(q,pt>600?xt:9))return;E.push(q),et.add(q);const{isConifer:lt,color:gt}=ft(q),[I,R,Y]=T,K=it*(lt?2.8+_()*1.35:2.3+_()*1.35),ct=_()*Math.PI*2;F.push([I,R+K*.5,Y,it*(lt?1.82:2.12),K,1,ct,gt]),pt<=600&&j.push([I,R+K*.17-.3,Y,.2,K*.35+.6,.2,ct,4932411])}if(y&&(N||t.coverGrid?.length||v.length)){const q=m?84:160,pt=Math.floor(vt*.8),Ct=[];for(let dt=0;dt<q;dt++){const it=dt*(m?31:61)%q*2*Math.PI/q,T=Math.cos(it),lt=Math.sin(it);let gt=-1/0,I;const R=[];for(let Y=180;Y<1740;Y+=m?60:32){const K=[a[0]+Y*T,a[1]+Y*lt];if(!nt(...K)||L(K,6))continue;const ct=U(K,6,1800);if(!ct)continue;const ut=(ct[1]+10)/Y;ut>gt&&(gt=ut,I=K),w&&Y<1580&&ct[1]>8&&R.length<11&&Pt(...K)>=.105&&R.push(K)}I&&Ct.push({i:dt,c:T,s:lt,centre:I,bands:R.filter(Y=>Y!==I)})}for(let dt=0;dt<=11&&E.length<pt;dt++)for(const{i:it,c:T,s:lt,centre:gt,bands:I}of Ct){if(E.length>=pt)break;if(dt>I.length)continue;const R=dt===0?gt:I[(it+dt-1)%I.length],Y=R===gt?m?3:6:m?1:2;for(let K=0;K<Y&&E.length<pt;K++){const ct=(K-(Y-1)/2)*6.9+2*Math.sin(K*5+it),ut=_()*12-6;let Lt=[R[0]-lt*ct+T*ut,R[1]+T*ct+lt*ut];if(!nt(...Lt)||L(Lt,6))continue;let St=U(Lt,6,1800);if(!St)continue;if(dt>0&&wt.contains(Lt)){const qt=((it+K+dt)%2?1:-1)*(9+ut*.48),Kt=[Lt[0]+T*qt,Lt[1]+lt*qt],fe=wt.contains(Kt)&&!L(Kt,6)&&U(Kt,6,1800);fe&&Math.abs(fe[1]-St[1])<7&&(Lt=Kt,St=fe)}const{isConifer:zt,color:jt}=ft(Lt),[Dt,_t,mt]=St,kt=11.5+_()*10;F.push([Dt,_t+kt*.45,mt,(zt?7.8:9.4)+_()*2.8,kt,1,0,jt]),E.push(Lt),et.add(Lt)}}}const At=E.length,It={left:640},Bt=Ra(x).map(q=>Rr(q,null,It));if(v.length||t.coverGrid?.length||N){const q=Math.min(vt,E.length+(m?32:96)),pt=(it,T)=>nt(it,T,!0),Ct=[];for(const it of Bt){if(it.bridge||it.tunnel||it.ramp||it.motorroad||!(it.width>=2&&it.width<=14)||!["minor","service","tertiary","secondary","residential"].includes(it.roadClass))continue;let T=6;for(let lt=1;lt<it.points.length;lt++){const[gt,I]=it.points[lt-1],R=it.points[lt][0]-gt,Y=it.points[lt][1]-I,K=Math.hypot(R,Y);if(K>0&&K<2e3){for(;T<K;T+=11)for(const ct of[-1,1]){const ut=ct*(it.width/2+5.7),Lt=[gt+(T*R-ut*Y)/K,I+(T*Y+ut*R)/K],St=C(Lt);St>142&&St<480&&Ct.push({p:Lt,dist:St,ux:R/K,uy:Y/K})}T-=K}}}let dt=0;for(const{p:it,ux:T,uy:lt}of Ct.sort((gt,I)=>gt.dist-I.dist)){if(E.length>=q||++dt>1200)break;const[gt,I]=it;pt(gt,I)&&pt(gt-2*T,I-2*lt)&&pt(gt+2*T,I+2*lt)&&Ft(it,600,!0)}}const Gt=w?3800:2300;if(N||v.length||t.coverGrid?.length)for(let q=0;q<Gt&&E.length<vt;q++){const pt=q*2.39996323,Ct=145+450*_(),dt=a[0]+Ct*Math.cos(pt),it=a[1]+Ct*Math.sin(pt);if(!nt(dt,it))continue;const T=4+Math.floor((w?10:9)*_());for(let lt=0;lt<T;lt++){const gt=dt+_()*34-17,I=it+_()*24-12;nt(gt,I)&&Ft([gt,I])}}if(w)for(let q=0;q<5400&&E.length<vt;q++){const pt=(q+317)*2.39996323,Ct=220+1360*Math.sqrt(_()),dt=a[0]+Ct*Math.cos(pt),it=a[1]+Ct*Math.sin(pt);if(Pt(dt,it)<.1||bt(dt,it)<=8||!nt(dt,it))continue;const T=2+Math.floor(4*_());for(let lt=0;lt<T&&E.length<vt;lt++){const gt=dt+_()*36-18,I=it+_()*36-18;Pt(gt,I)>=.095&&nt(gt,I)&&Ft([gt,I],1650)}}const Ot=oo(a,601);E.forEach((q,pt)=>{C(q)<=606&&Ot.add({points:[q,q]},F[pt][3]/2,!0)});const Qt=(q,pt)=>{if(Ot.blocked(q,pt))return;const Ct=U(q,pt,600,0);return Ct&&{y:Ct[1]}};for(const q of Bt){if(V.length>=(m?28:70))break;const pt=q.width||5;if(q.bridge||q.tunnel||q.ramp||q.motorroad||["motorway","trunk","path","footway","steps","cycleway","pedestrian"].includes(q.roadClass)||pt<2||pt>17||!q.points?.length)continue;let Ct=br,dt=0,it;for(let T=1;T<q.points.length;T++){const[lt,gt]=q.points[T-1],I=q.points[T][0]-lt,R=q.points[T][1]-gt,Y=Math.hypot(I,R);if(Y>0&&Y<3e3){for(;Ct<Y&&!(V.length>=(m?28:70));Ct+=ln,dt+=ln){const K=yr(pt),ct=[lt+(Ct*I-K*R)/Y,gt+(Ct*R+K*I)/Y];if(C(ct)+Qn<=Oo){const kt=e.find(Kt=>Kt.sign===1&&Kt.width===pt&&Kt.roadClass===q.roadClass&&Math.hypot(Kt.en[0]-ct[0],Kt.en[1]-ct[1])<.01);if(!kt){it=null;continue}const qt={...kt,station:dt,near:!0};it&&!it.near&&Qo(it,qt,Qt,j,4),it=qt;continue}const ut=U(ct,Qn,600,0);if(!ut||V.some(kt=>Math.hypot(kt[0]-ct[0],kt[1]-ct[1])<28))continue;V.push(ct);const[Lt,St,zt]=ut,jt=10.9+.9*Math.sin(ct[0]+ct[1]),Dt=Math.PI/2-Math.atan2(R,I)-r*Math.PI/180;H.push([Lt,St+jt*.5-.35,zt,.34,jt+.7,.34,Dt,7960171]),j.push([Lt,St+jt-.6,zt,2.3,.22,.22,Dt,5262920]);const _t=[-.91,-.49,.49,.91].map(kt=>[Lt+Math.cos(Dt)*kt,St+jt-.37,zt-Math.sin(Dt)*kt,.13,.24,.13,0,7831413]);j.push(..._t);const mt={station:dt,angle:Dt,sign:1,en:ct,top:St+jt-.25,studs:_t};Qo(it,mt,Qt,j,4),it=mt}Ct-=Y}}}function Rt(q,pt){q.name=pt,q.userData.siteBackdrop=q.userData.__noGtao=!0;const Ct=q.material.userData.crownLayer?F.reduce((dt,it)=>Math.max(dt,it[1]),-1/0)+190:56;q.onBeforeRender=(dt,it,T)=>{q.geometry.setDrawRange(0,T.matrixWorld.elements[13]>=Ct?0:1/0)},z.add(q)}function Xt(q,pt,Ct,dt=Ho(16777215)){const it=new Gn(pt,dt,q.length),T=new Xa,lt=new ee;q.forEach(([gt,I,R,Y,K,ct,ut,Lt],St)=>{T.position.set(gt,I,R),T.scale.set(Y,K,ct),q[St][9]?T.quaternion.copy(q[St][9]):T.rotation.set(0,ut,0),T.updateMatrix(),it.setMatrixAt(St,T.matrix),it.setColorAt(St,lt.set(Lt))}),Rt(it,Ct)}if(F.length){const q=new Kn;q.setAttribute("stand",new cr(new Float32Array(tt),3)),Xt(F,q,"원경 수관",hf(y?Mt[u]??Mt.clear:0,c==="winter"))}H.length&&Xt(H,new Ua(.5,.5,1,16),"원경 전주 몸통"),j.length&&Xt(j,new ja,"원경 줄기와 전주");const Jt=new Set([...t.buildings||[],...t.extra||[],...n?.connected?t.distantBuildings||[]:[]]),Nt=[];for(const q of b){if(Nt.length>(m?3500:9600))break;if(Jt.has(q)||!(q.height>0&&q.height<=650)||!q.points?.length||q.points.some(T=>C(T)<140||C(T)>600))continue;const pt=tn(q,A,96);if(!pt)continue;const Ct=pt.rings.flat(),dt=Ct.map(([T,lt])=>n?.(T,lt)??0),it=dt.reduce((T,lt)=>T+lt,0)/dt.length+Number(q.height);if(!(!Number.isFinite(it)||Math.max(...dt)>=it)){for(const T of pt.faces)for(const lt of T)Nt.push(Ct[lt][0],it,Ct[lt][1]);for(const T of pt.rings)for(let lt=0;lt<T.length;lt++){const[gt,I]=T[lt],[R,Y]=T.at(lt-1),K=Math.min(n?.(gt,I)??0,n?.(R,Y)??0)-.5;Nt.push(gt,K,I,gt,it,I,R,it,Y,gt,K,I,R,it,Y,R,K,Y)}Jt.add(q)}}if(Nt.length){const q=new Ee;q.setAttribute("position",new he(Nt,3)),q.computeVertexNormals(),Rt(new Ie(q,Ho(10328718,yn)),"원경 미표시 건물")}return z.children.length?(z.userData.detailCounts={trees:E.length,poles:V.length,ridgeTrees:At},{group:z,dispose(){z.removeFromParent();for(const q of z.children)q.dispose?.(),q.geometry.dispose(),q.material.dispose();z.clear()}}):null}function pf(t,e,l,n,r){const a=new Map,s=new Map,f=new Map,i=r?1:-1;for(let u=0;u<e.length/3;u++){const h=i*e[3*u],m=-e[3*u+1],g=e[3*u+2];for(const x of t)g>x.h&&x.contains(h,m)&&a.set(u,Math.min(a.get(u)??1/0,x.h))}if(!a.size)return n;const o=[],c=(u,h,m)=>{if(e[3*u+2]===m)return u;if(e[3*h+2]===m)return h;u>h&&([u,h]=[h,u]);const g=u===h?s:f,x=u+","+h;if(g.has(x))return g.get(x);const d=u===h?0:(m-e[3*u+2])/(e[3*h+2]-e[3*u+2]),p=(b,y,w)=>b[y*u+w]*(1-d)+b[y*h+w]*d,v=e.length/3;return e.push(p(e,3,0),p(e,3,1),m),l.push(p(l,2,0),p(l,2,1)),g.set(x,v),v};for(let u=0;u<n.length;u+=3){const h=n[u],m=n[u+1],g=n[u+2];if(!a.has(h)&&!a.has(m)&&!a.has(g)){o.push(h,m,g);continue}const x=Math.min(a.get(h)??1/0,a.get(m)??1/0,a.get(g)??1/0),d=[h,m,g],p=[],v=[];for(let b=0;b<3;b++){const y=d[b],w=d[(b+1)%3],k=e[3*y+2]-x,M=e[3*w+2]-x;if(k<=0&&p.push(y),k>=0&&v.push(c(y,y,x)),k*M<0){const S=c(y,w,x);p.push(S),v.push(S)}}for(const b of[p,v])for(let y=2;y<b.length;y++)o.push(b[0],b[y-1],b[y])}return o}function mf(t,e,l,n){let r=1/0,a=-1/0,s=1/0,f=-1/0;for(const[c,u]of e[0])r=Math.min(r,c),a=Math.max(a,c),s=Math.min(s,u),f=Math.max(f,u);if(Math.max(-r,a,-s,f)>=Bn-n)return;const i={points:e[0],holes:e.slice(1)},o=(c,u)=>c>=r&&c<=a&&u>=s&&u<=f&&te(i,[c,u],!0)===0;for(let c=Math.ceil(r/n)*n;c<=a;c+=n)for(let u=Math.ceil(s/n)*n;u<=f;u+=n)if(t(c,u)>l-.1&&o(c,u)){(t.caps??=[]).push({h:l-.1,contains:o});return}}const Ke=256;let Cs;function gf(){const t=new Uint8Array(Ke*Ke*4);let e=2917;const l=()=>(e=e*16807%2147483647)/2147483647;for(let n=0;n<t.length;n+=4)t[n]=48+l()*19,t[n+1]=l()*255,t[n+2]=90+l()*90,t[n+3]=255;for(let n=0;n<540;n++){const r=l()*Ke,a=l()*Ke,s=4+l()*9,f=115+l()*112,i=40+155*l();for(let o=Math.floor(a-s);o<=a+s;o++)for(let c=Math.floor(r-s);c<=r+s;c++){const u=(c-r)/s,h=(o-a)/s,m=u*u+h*h;if(m>.9+l()*.19)continue;const g=4*((o+Ke)%Ke*Ke+(c+Ke)%Ke),x=f*(.54+.38*Math.sqrt(Math.max(0,1-m))-.24*u+.18*h)*(.82+l()*.25);t[g]=Math.min(255,x),t[g+2]=i}}return t}function Nr(){Cs??=gf();const t=new Dn(Cs,Ke,Ke);return t.wrapS=t.wrapT=ho,t.generateMipmaps=!0,t.minFilter=En,t.magFilter=Je,t.needsUpdate=!0,t}const zs={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function _r(t,e){const l=new Ae(1,1,1);if(t.userData.leafSeason={value:1},t.userData.applySeason=({season:a,weather:s})=>{t.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,l.fromArray(zs[a]||zs.summer),s==="snow"?l.lerp(new Ae(1.16,1.18,1.22),.42):s==="rain"&&l.multiplyScalar(.83)},!e)return l;const n=Nr(),r=e.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:l},a.vertexShader=`attribute float rowPhase; attribute vec3 cover; varying vec3 enKind; varying float cropPhase;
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
        diffuseColor.rgb*=tint*grain;`)},l}const Vr=1520,Ye=1024,ao=Ye/Vr,va=new WeakMap;function xf(t){const e=new Uint8Array(Ye*Ye);let l=18e5;for(const{points:n,width:r}of t){const a=Math.min(18,Math.max(.65,r*ao*.5));for(let s=1;s<n.length;s++){let[f,i]=n[s-1],[o,c]=n[s];const u=Math.abs(o-f)<Math.abs(c-i);u&&([f,i]=[i,f],[o,c]=[c,o]),f>o&&([f,i,o,c]=[o,c,f,i]);const h=(o-f)*ao,m=(c-i)*ao;if(!(h>0))continue;const g=h*h+m*m;f=f*ao+(Ye-1)/2,i=i*ao+(Ye-1)/2;const x=Math.max(0,Math.ceil(f-a-1)),d=Math.min(Ye-1,f+h+a+1);for(let p=x;p<=d;p++){const v=i+m*Math.min(1,Math.max(0,(p-f)/h)),b=(a+1)*1.415,y=Math.max(0,Math.ceil(v-b)),w=Math.min(Ye-1,v+b);for(let k=y;k<=w;k++){if(--l<0)return null;const M=Math.max(0,Math.min(1,((p-f)*h+(k-i)*m)/g)),S=Math.sqrt((p-f-h*M)**2+(k-i-m*M)**2),L=u?p*Ye+k:k*Ye+p;e[L]=Math.max(e[L],Math.min(255,Math.round(255*(a+.5-S))))}}}}return e}function vf(t){if(!t?.length)return null;va.has(t)||va.set(t,xf(t));const e=va.get(t);if(!e)return null;const l=new Dn(e,Ye,Ye,fr);return l.generateMipmaps=!0,l.minFilter=En,l.magFilter=Je,l.needsUpdate=!0,l}function bf(t,{data:e,bearing:l=180,offset:n=[0,0]}){const r=t.attributes.position,a=new Uint8Array(r.count*3),s=l*Math.PI/180,f=Math.cos(s),i=Math.sin(s),o=e?.coverGrid;if(o)for(let c=0;c<r.count;c++){const u=r.getX(c),h=r.getY(c),m=n[0]+u*f+h*i,g=n[1]-u*i+h*f;a[3*c]=Math.round(rn(o,m,g)*255),a[3*c+1]=Math.round(rn(o,m,g,"field")*255),a[3*c+2]=Math.round(rn(o,m,g,"grass")*255)}t.setAttribute("siteCover",new $n(a,3,!0))}function yf(t){const e=t.attributes.position,l=new Uint8Array(e.count).fill(255),n=t.siteGridCount??e.count;let r=1;for(;r<n&&e.getX(r)===e.getX(0);)r++;if(r>2&&n%r===0){const a=n/r;for(let s=0;s<n;s++){const f=Math.floor(s/r),i=s%r,o=e.getZ(s),c=e.getX(s),u=e.getY(s);let h=0;for(let m=-1;m<=1;m+=2){let g=0,x=0;for(let d=0;d<3;d++){const v=m*(d===0?1:d===1?3:8),b=s+v*r,y=s+v;f+v>=0&&f+v<a&&(g=Math.max(g,(e.getZ(b)-o)/Math.abs(e.getX(b)-c))),i+v>=0&&i+v<r&&(x=Math.max(x,(e.getZ(y)-o)/Math.abs(e.getY(y)-u)))}h+=Math.min(1,g)+Math.min(1,x)}l[s]=Math.round(255*(1-.23*h))}}t.setAttribute("siteSky",new $n(l,1,!0))}const Ps={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},js={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},wf=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Mf=`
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
    float street=texture2D(siteRoad,en/${Vr}.+.5).r;
    float tail=smoothstep(${$e-12}.,${$e}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ei}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    mappedSand=sand;
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Hi).toFixed(3)};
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
`;function Sf(t,{w:e,d:l,grain:n,data:r,geometry:a,shore:s,weather:f="clear",season:i="summer",night:o,sun:c,groundSun:u,bearing:h=180,offset:m=[0,0]}){const g=t.material,x=g.clone();yf(a);const d=vf(r?.distantRoads),p=Nr(),v=h*Math.PI/180,b=new Float32Array([Math.cos(v),Math.sin(v),...m]),y=L=>{const A=new ee(L);return f==="snow"&&A.lerp(new ee(14937070),.81),f==="rain"&&A.multiplyScalar(.62),o&&A.multiply(new ee(3687519)),{value:A}},[w,k,M,S]=(Ps[i]||Ps.summer).map(y);return x.customProgramCacheKey=()=>g.customProgramCacheKey()+"|site-plane-1",x.onBeforeCompile=function(L,A){g.onBeforeCompile.call(this,L,A),Object.assign(L.uniforms,{siteRoad:{value:d},sitePaving:y(7567226),siteShore:{value:s||null},siteSand:y(14929832),siteGrid:{value:b},siteFoliage:{value:p},siteNoise:{value:n},sitePad:{value:new cn(e/2,l/2)},siteSunDir:u||{value:new Ae(...c?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:k,siteGrass:M,siteSoil:S,siteHaze:{value:new ee(gr(f,o))},siteContrast:{value:o?.12:f==="clear"?1:.38},siteVisibility:{value:js[f]??js.clear}}),L.vertexShader=wf+L.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),L.fragmentShader=Mf+L.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},t.material=x,()=>{t.material===x&&(g.map=x.map,t.material=g),d?.dispose(),p.dispose(),x.dispose()}}function kf(t,e,l){const n=t.indexOf(0),r=e.indexOf(0),a=e.length;let s,f;const i={minimum:-1/0,ground:0};return(o,c)=>{if(o===s&&c===f||(s=o,f=c,i.minimum=-1/0,i.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(c)))return i;const u=o<0?-1:1,h=c<0?-1:1;let m=n-(o<0?1:0),g=r-(c<0?1:0),x=0;function d(p,v){i.minimum=Math.max(i.minimum,(v-.2)/p+1.7),p===1&&(i.ground=v)}for(;m>=0&&m+1<t.length&&g>=0&&g+1<a;){const p=o===0?1/0:t[o>0?m+1:m]/o,v=c===0?1/0:e[c>0?g+1:g]/c,b=Math.min(p,v,1),y=t[m+1]-t[m],w=e[g+1]-e[g],k=m*a+g,M=l.getZ(k),S=l.getZ(k+a+1),L=o/y-c/w;if(L!==0){const z=(t[m]/y-e[g]/w)/L;z>x&&z<b&&d(z,M+(S-M)*(o*z-t[m])/y)}const A=(o*b-t[m])/y,C=(c*b-e[g])/w,U=l.getZ(k+(A>C?a:1));if(d(b,M*(1-Math.max(A,C))+U*Math.abs(A-C)+S*Math.min(A,C)),b===1)break;p<=v&&(m+=u),v<=p&&(g+=h),x=b}return i}}const me=16,so=t=>t<=0?0:t>=1?1:t*t*(3-2*t);function Lf({terrain:t,bearing:e=180,offset:l=[0,0],w:n,d:r,data:a,connected:s=!1}){if(typeof t?.elevation!="function")return null;const f=t.elevation(...l);if(!Number.isFinite(f))return null;const i=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&!w.channel&&w.points?.length>2).map(w=>{let k=1/0,M=1/0,S=-1/0,L=-1/0;for(const[A,C]of w.points)k=Math.min(k,A),S=Math.max(S,A),L=Math.max(L,C),M=Math.min(M,C);return{a:w,l:k-44,b:M-44,r:S+44,t:L+44}}),o=e*Math.PI/180,c=Math.cos(o),u=Math.sin(o),h=s?Bn/me:16,m=2*h+1,g=new Float32Array(m*m),x=s?As(t.coast,l,e,me):null,d=s&&t.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,p=As(d,l,e,me);let v=0;function b(w,k){const M=Math.hypot(w,k);if(M>=2064||x?.(w,k))return 0;const S=l[0]-w*c-k*u,L=l[1]+w*u-k*c,A=Math.max(Math.abs(w)-n/2,Math.abs(k)-r/2);let C=so((A-me)/32);if(s&&(C*=so((2064-M)/220)),p?.(w,k)&&(C*=.12),s||(C*=so((243-M)/55)*so((224-Math.max(Math.abs(S),Math.abs(L)))/45)),!C)return 0;for(const{a:H,l:V,b:E,r:X,t:_}of i){if(S<V||S>X||L<E||L>_)continue;const N=Math.sqrt(te(H,[S,L],!0));if(C=Math.min(C,so((N-23)/21)),C===0)break}if(!C)return 0;const U=M>2e3?2e3/M:1,z=l[0]+(S-l[0])*U,F=l[1]+(L-l[1])*U,j=t.edgeWeight?.(z,F)??1;return j?((t.surfaceElevation??t.elevation)(z,F)-f)*j*C:0}for(let w=-h;w<=h;w++)for(let k=-h;k<=h;k++){const M=b(w*me,k*me);if(!Number.isFinite(M))return null;g[(w+h)*m+k+h]=M,v=Math.max(v,Math.abs(M))}if(s&&v>=6&&rf({grid:g,step:me,extent:h,span:m,data:a,offset:l,bearing:e,w:n,d:r,protectedAt:(w,k)=>{if(x?.(w,k)||p?.(w,k))return!0;const M=[l[0]-w*c-k*u,l[1]+w*u-k*c];return i.some(({a:S})=>te(S,M,!0)<44**2)||a.land?.some(S=>["field","wood","beach","water"].includes(S.kind)&&S.points?.length&&te(S,M,!0)===0)}}),!s&&v<.25)return null;function y(w,k){if(s&&Math.max(Math.abs(w),Math.abs(k))>=Bn){const F=b(w,k);return Number.isFinite(F)?F:0}const M=w/me+h,S=k/me+h,L=Math.floor(M),A=Math.floor(S);if(L<0||L>=m-1||A<0||A>=m-1)return 0;const C=M-L,U=S-A,z=L*m+A;return(1-Math.max(C,U))*g[z]+Math.min(C,U)*g[z+m+1]+(C>U?(C-U)*g[z+m]:(U-C)*g[z+1])}return s&&(y.connected=!0,y.limitRoof=(w,k)=>mf(y,w,k,me)),y}function Yo(t,e,l,n,r){let a=Math.min(t(e,l),t(n,r));t.connected&&Math.max(Math.abs(e),Math.abs(l),Math.abs(n),Math.abs(r))>=Bn&&(a=Math.min(a,t((e+n)/2,(l+r)/2)));for(let s=0;s<3;s++){const f=s===0?e:s===1?l:e-l,i=s===0?n:s===1?r:n-r,o=Math.max(f,i);for(let c=(Math.floor(Math.min(f,i)/me)+1)*me;c<o;c+=me){const u=(c-f)/(i-f);a=Math.min(a,t(e+(n-e)*u,l+(r-l)*u))}}return a}function $o(t,e){if(!e)return;const l=Object.entries(t.attributes).filter(([i])=>i!=="normal"),n=l.map(()=>[]),r=t.attributes.position,a=i=>l.flatMap(([,o])=>Array.from(o.array.subarray(i*o.itemSize,(i+1)*o.itemSize))),s=i=>{let o=0;for(let c=0;c<l.length;c++){const u=l[c][1].itemSize;for(let h=0;h<u;h++,o++)n[c].push(o===1?i[o]+e(i[0],i[2]):i[o])}};function f(i,o){if(o===3){for(let v=2;v<i.length;v++)s(i[0]),s(i[v-1]),s(i[v]);return}const c=v=>o===0?v[0]:o===1?v[2]:v[0]-v[2];let u=1/0,h=-1/0;for(const v of i)u=Math.min(u,c(v)),h=Math.max(h,c(v));const m=Math.round((u+h)/(2*me))*me;if(m<=u+1e-5||m>=h-1e-5)return f(i,o+1);const g=[],x=[];let d=i.at(-1),p=c(d)-m;for(const v of i){const b=c(v)-m;if(p*b<0){const y=p/(p-b),w=d.map((k,M)=>k+(v[M]-k)*y);g.push(w),x.push(w)}b<=0&&g.push(v),b>=0&&x.push(v),d=v,p=b}g.length>=3&&f(g,o),x.length>=3&&f(x,o)}for(let i=0;i<r.count;i+=3)f([a(i),a(i+1),a(i+2)],0);l.forEach(([i,o],c)=>t.setAttribute(i,new $n(new o.array.constructor(n[c]),o.itemSize,o.normalized))),t.deleteAttribute("normal"),t.computeVertexNormals()}function Af(t){const e=t.attributes.position.array,l=t.index.array,n=new Float32Array(e.length);for(let a=0;a<l.length;a+=3){const s=3*l[a],f=3*l[a+1],i=3*l[a+2],o=e[i]-e[f],c=e[i+1]-e[f+1],u=e[i+2]-e[f+2],h=e[s]-e[f],m=e[s+1]-e[f+1],g=e[s+2]-e[f+2],x=c*g-u*m,d=u*h-o*g,p=o*m-c*h;for(let v=a;v<a+3;v++){const b=3*l[v];n[b]+=x,n[b+1]+=d,n[b+2]+=p}}for(let a=0;a<n.length;a+=3){const s=n[a],f=n[a+1],i=n[a+2],o=1/(Math.sqrt(s*s+f*f+i*i)||1);n[a]=s*o,n[a+1]=f*o,n[a+2]=i*o}const r=new $n(n,3);r.needsUpdate=!0,t.setAttribute("normal",r)}function ts(t,e,l=!1,n=!1){const{width:r,height:a}=t.parameters,s=e.connected?Bn/me:16,f=b=>{if(e.connected)return Hr(n?Math.max(b/2,2112):b/2,me);const y=[-b/2];for(let w=-s;w<=s;w++)Math.abs(w*me)<b/2&&y.push(w*me);return y.push(b/2),y},i=f(r),o=f(a),c=[],u=[],h=[],m=o.length;function g(b,y){const w=l?b:-b,k=-y,M=c.length/3;return c.push(w,k,e(b,y)),u.push(w/r+.5,k/a+.5),M}for(const b of i)for(const y of o)g(b,y);function x(b,y,w){l?h.push(b,w,y):h.push(b,y,w)}for(let b=0;b<i.length-1;b++)for(let y=0;y<m-1;y++){const w=b*m+y,k=w+m,M=w+m+1,S=w+1,L=i[b],A=o[y],C=i[b+1],U=o[y+1];if(C-L===me&&U-A===me||Math.max(Math.abs(L),Math.abs(A),Math.abs(C),Math.abs(U))>s*me){x(w,k,M),x(w,M,S);continue}const z=me*(Math.floor(L/me)-Math.floor(A/me));if(L-U>=z||C-A<=z){x(w,k,M),x(w,M,S);continue}const F=[[w,L,A],[k,C,A],[M,C,U],[S,L,U]],j=[],H=[];for(let V=0;V<4;V++){const[E,X,_]=F[V],[,N,Z]=F[(V+1)%4],st=X-_-z,tt=N-Z-z;if(st>=0&&j.push(E),st<=0&&H.push(E),st*tt<0){const ft=g(X+(N-X)*st/(st-tt),_+(Z-_)*st/(st-tt));j.push(ft),H.push(ft)}}for(const V of[j,H])for(let E=2;E<V.length;E++)x(V[0],V[E-1],V[E])}const d=new Ee,p=c.length/3,v=e.caps?pf(e.caps,c,u,h,l):h;return v!==h&&(d.siteGridCount=p),d.setAttribute("position",new he(c,3)),d.setAttribute("uv",new he(u,2)),d.setIndex(v),Af(d),d.parameters={...t.parameters},n&&!l&&(d.orbitSurface=kf(i,o,d.attributes.position)),d}function Cf(t,e,l){if(!e)return;const n=new Map;function r(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const f=s.geometry,i=ts(f,e,!1,!!s.userData.reviewGround);let o;e.connected&&s.userData.reviewGround&&l?.grain&&s.material?.isMeshBasicMaterial&&(bf(i,l),o=Sf(s,{...l,geometry:i})),n.set(s,{original:f,placed:i,reset:o}),s.geometry=i}const a=s=>r(s.child);return t.traverse(r),t.addEventListener("childadded",a),()=>{t.removeEventListener("childadded",a);for(const[s,{original:f,placed:i,reset:o}]of n)o?.(),s.geometry===i&&(s.geometry=f),i.dispose();n.clear()}}function Us(t){if(!t?.texture?.image||typeof document>"u")return null;const e=256,l=document.createElement("canvas");try{l.width=l.height=e;const n=l.getContext("2d",{willReadFrequently:!0});n.drawImage(t.texture.image,0,0,e,e);const r=n.getImageData(0,0,e,e).data;return(a,s,f=!1)=>{const i=Math.floor(e*(a-t.west)/(t.east-t.west)),o=Math.floor(e*(t.north-s)/(t.north-t.south));if(!(i>=0&&o>=0&&i<e&&o<e))return null;const c=4*(i+o*e),u=r[c],h=r[c+1],m=r[c+2];return r[c+3]<=200?!1:h>32&&h<152&&h>u*1.03&&h>m*1.16&&h-m>12?!0:f&&h>20&&h<105&&u<118&&h>=u*.88&&h>m*1.05&&h-m>4}}catch{return null}finally{l.width=l.height=0}}const io=t=>t?.points?.length&&t.points.every(e=>e?.length===2&&e.every(Number.isFinite)),ba=(t,e,l)=>[...new Set([...t||[],...e||[],...l||[]])].filter(io),Mn=Oo;function zf({data:t,terrain:e,level:l,bearing:n=180,offset:r=[0,0],w:a,d:s,atlas:f,renderer:i,season:o,layout:c,sun:u,weather:h,night:m}={}){if(!t||!(a>0&&s>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const g=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,x=ti(g),d=i?.capabilities?.maxTextureSize??4096;if(x<2||d<1024)return null;const p=x===2||d<2048,v=p?6:12,b=p?28:64,y=I=>bn(I,n,r),w=l||c?.level||(()=>0),k=t.full||t,M=(t.roads||[]).filter(io),{visual:S}=Ha({...t,roads:M,full:t.full&&{...k,roads:k.roads||M}}),L=jr(S,y,a,s,r),A=ba(k.buildings,t.buildings,t.extra),C=ba(k.land,t.land,t.distantBeach),U=(t.forestLots||[]).filter(io),z=[...C.filter(I=>I.kind==="wood"),...U],F=C.filter(I=>I.kind==="field"),j=(I,R)=>{if(!l&&!c?.level)return 0;const Y=w(I+4,R),K=w(I-4,R),ct=w(I,R+4),ut=w(I,R-4);return[Y,K,ct,ut].every(Number.isFinite)?Math.hypot(Y-K,ct-ut)/8:0};let H=U.length>0;if(!H&&(l||c?.level))for(let I=0;I<16;I++){const R=I*Math.PI/8;if(j(85*Math.cos(R),85*Math.sin(R))>=.14){H=!0;break}}const V=p?H?108:38:H||z.length?320:180,E=[],X=[],_=[],N=[],Z=[];function st(I,R=0,Y=!0,K=!1){let ct=1/0,ut=-1/0,Lt=1/0,St=-1/0;for(const[Dt,_t]of I.points)ct=Math.min(ct,Dt),ut=Math.max(ut,Dt),Lt=Math.min(Lt,_t),St=Math.max(St,_t);const[zt,jt]=r;zt<ct-Mn-R||zt>ut+Mn+R||jt<Lt-Mn-R||jt>St+Mn+R||E.push({row:I,l:ct-R,r:ut+R,b:Lt-R,t:St+R,pad:R,closed:Y,fence:K})}for(const I of[...A,...(t.distantBuildings||[]).filter(io)])st(I,.45);for(const I of[...C,...(e?.coast||[]).filter(io)])(!I.kind||I.ocean||["water","beach"].includes(I.kind))&&st(I,1);for(const I of ba(k.roads,S.roads,t.distantRoads))st(I,(I.width||5)/2+.45,!1);for(const I of L)st({points:[I.a,I.b]},I.width/2+.22,!1,I.kind==="fence");for(const I of t.gates||[])st({points:[I]},2.5,!1);for(const I of t.gaps||[])st({points:[[I.west,I.north],[I.east,I.north],[I.east,I.south],[I.west,I.south]]});c?.group?.traverse?.(I=>{for(const R of I.userData.treeShadows||[])X.push(R)});function tt(I,R,Y=!1,K=!1,ct=null){const[ut,Lt]=I,[St,zt]=y(I);if(Math.hypot(St,zt)+R>Mn||Math.max(Math.abs(ut),Math.abs(Lt))+R>$e||Math.abs(St)<a/2+15+R&&Math.abs(zt)<s/2+15+R)return;for(const kt of E){if(ut+R<kt.l||ut-R>kt.r||Lt+R<kt.b||Lt-R>kt.t||Y&&kt.fence)continue;if((kt.row.points.length===1?(ut-kt.row.points[0][0])**2+(Lt-kt.row.points[0][1])**2:te(kt.row,I,kt.closed))<=(kt.pad+R)**2)return}const jt=K?.61:1;if(X.some(kt=>kt!==ct&&(kt.x-St)**2+(kt.z-zt)**2<((kt.r+R)*jt+(K?0:.28))**2))return;const Dt=w(St,zt);if(!Number.isFinite(Dt))return;const _t=K?1.35:.65,mt=K?.35:.1;for(const[kt,qt]of[[R,0],[0,R],[-R,0],[0,-R]]){const Kt=w(St+kt,zt+qt);if(!Number.isFinite(Kt)||Math.abs(Kt-Dt)>R*_t+mt)return}return{x:St,y:Dt,z:zt,r:R,phase:ut*2.137+Lt*4.711}}let ft=0;const vt=L.filter(I=>I.kind==="fence").sort((I,R)=>{const Y=((I.a[0]+I.b[0])*.5-r[0])**2+((I.a[1]+I.b[1])*.5-r[1])**2,K=((R.a[0]+R.b[0])*.5-r[0])**2+((R.a[1]+R.b[1])*.5-r[1])**2;return Y-K}),wt=p?2.4:2;for(const I of vt){if(ft>=b)break;const[R,Y]=I.a,K=I.b[0]-R,ct=I.b[1]-Y,ut=Math.hypot(K,ct),Lt=Math.max(1,Math.ceil(ut/wt)),St=I.height??1.4,zt=I.agri?.075:.095,jt=I.agri?4020292:5988711,Dt=I.agri?6060131:9212568;for(let _t=0;_t<=Lt&&ft<b;_t++){const mt=tt([R+K*_t/Lt,Y+ct*_t/Lt],.12,!0);if(!mt)continue;const{x:kt,y:qt,z:Kt}=mt;X.push(mt),ft++,N.push([kt,qt+St*.5-.11,Kt,zt,St+.22,zt,0,jt],[kt,qt+St+.02,Kt,zt*1.34,.06,zt*1.34,0,Dt])}}const ht=(I,R)=>I[0]-R[0]||I[1]-R[1],Pt=Ra(M);let bt=Pt;Pt.length===M.length?S.roads!==M&&(bt=Ra(S.roads)):Pt.some(I=>I.points.length>2)&&(bt=Ha({roads:Pt}).visual.roads);const nt=[],Mt=[];for(const I of bt){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!["minor","service","tertiary","secondary"].includes(I.roadClass)||!(I.width>=2&&I.width<=14)||_.length>=v)continue;let R=br,Y=0,K;const ct=I.points.reduce((ut,Lt,St,zt)=>St?ut+Math.hypot(Lt[0]-zt[St-1][0],Lt[1]-zt[St-1][1]):0,0);for(let ut=1;ut<I.points.length&&_.length<v;ut++){const[Lt,St]=I.points[ut-1],zt=I.points[ut][0]-Lt,jt=I.points[ut][1]-St,Dt=Math.hypot(zt,jt);if(Dt>0&&Dt<2e3){for(;R<Dt&&_.length<v;R+=ln){if(Y+R<4||ct-Y-R<4||R<4&&ut>1&&!Fa(I.points[ut-2],I.points[ut-1],I.points[ut])||Dt-R<4&&ut+1<I.points.length&&!Fa(I.points[ut-1],I.points[ut],I.points[ut+1]))continue;const _t=Y+R,mt=-Math.atan2(jt,zt)-n*Math.PI/180+Math.PI/2,kt=re=>[Lt+(R*zt-re*jt)/Dt,St+(R*jt+re*zt)/Dt],qt=yr(I.width),Kt=kt(qt);if(Math.hypot(Kt[0]-r[0],Kt[1]-r[1])+Qn>Mn)continue;const fe=K?.sign===-1&&Math.abs(_t-K.station-ln)<.01;for(let re=fe?-1:0;re<=1;re++){const se=re===0?1:-1,P=se===1?Kt:kt(-qt),B=tt(P,Qn);if(!B||_.some(J=>Math.hypot(J.x-B.x,J.z-B.z)<23))continue;const{x:W,y:ot,z:rt}=B,D=8.65+.36*Math.sin(W+rt);if(re<0&&!Qo(K,{sign:se,station:_t,angle:mt,en:P,top:ot+D-.13},(J,$)=>tt(J,$,!1,!1,K.pos),null))continue;_.push(B),N.push([W,ot+D/2-.3,rt,.21,D+.6,.21,0,10328462,!0],[W,ot+D-.43,rt,2.15,.13,.13,mt,7169886]);for(const J of[-.91,-.49,.49,.91])N.push([W+Math.cos(mt)*J,ot+D-.25,rt-Math.sin(mt)*J,.11,.24,.11,0,7831413]);const O={pos:B,en:P,sign:se,angle:mt,width:I.width,roadClass:I.roadClass,station:_t,top:ot+D-.13,studs:N.slice(-4)};if(Qo(K,O,(J,$)=>tt(J,$,!1,!1,K.pos),N)&&nt.push({points:[K.en,P],bottom:Math.min(K.top,O.top)-.62}),K=O,Mt.push(O),se===1&&Math.hypot(W,rt)>Oo-ln-Qn)for(const J of[-ln,ln]){if(O.station+J<0||O.station+J>ct)continue;const $=[P[0]+J*zt/Dt,P[1]+J*jt/Dt],[at,yt]=y($);if(Math.hypot(at,yt)+Qn<=Oo)continue;const Ut=w(at,yt);Number.isFinite(Ut)&&nt.push({points:[P,$],bottom:Math.min(O.top,Ut+9.75)-.62})}X.push(B);break}}Y+=Dt,R-=Dt}}}const G=Us(f?.near),xt=Us(f?.far),et=(I,R,Y=!1)=>G?.(I,R,Y)??xt?.(I,R,Y),Ft=(I,R)=>I.some(Y=>te(Y,R,!0)===0),At=C.filter(I=>I.kind==="grass").concat(z.flatMap(I=>(I.holes||[]).map(R=>({points:R}))));let It=13791;const Bt=()=>(It=It*16807%2147483647)/2147483647;function Gt(I,R,Y=!1,K=!1){if(!K&&(mr(t.coverGrid,I,R)||F.some(ut=>te(ut,I,!0)<=R*R)))return;const ct=tt(I,R,!1,Y);if(ct){for(const ut of nt)if(te(ut,I,!1)<(R+1.1)**2&&(ct.cap=Math.min(ct.cap??1/0,ut.bottom-ct.y-1.85),ct.cap<2))return;return ct}}function Ot(I,R=!1){X.push(I);const{x:Y,y:K,z:ct,r:ut}=I,Lt=R?.58+ut*(.64+.46*Bt()):.48+ut*(.55+.5*Bt()),St=R?ut*(.76+.22*Bt()):ut*(.72+.28*Bt());Z.push([Y,K-.15,ct,ut,Lt,St,Bt()*6.283,new ee(.72+.24*Bt(),.75+.22*Bt(),.7+.22*Bt()),R?1:0,null,I.cap,I.phase])}const Qt=oa(t),Rt=Qt!=="rural"||!!G,Xt=[],Jt=[[2,0],[-2,0],[0,2],[0,-2]];for(const I of Rt?bt:[]){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!(I.width>=2&&I.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(I.roadClass))continue;const R=[];let Y=6;for(let K=1;K<I.points.length;K++){const[ct,ut]=I.points[K-1],Lt=I.points[K][0]-ct,St=I.points[K][1]-ut,zt=Math.hypot(Lt,St);if(zt>0&&zt<2e3){for(;Y<zt;Y+=11){const jt=Y;for(const Dt of[-1,1]){const _t=Dt*(I.width/2+3.1),mt=[ct+(jt*Lt-_t*St)/zt,ut+(jt*St+_t*Lt)/zt],kt=Math.hypot(mt[0]-r[0],mt[1]-r[1]);kt<Mn&&R.push({p:mt,dist:kt,tangent:[Lt/zt,St/zt]})}}Y-=zt}}R.sort((K,ct)=>K.dist-ct.dist||ht(K.p,ct.p)),R.forEach((K,ct)=>Xt.push({...K,rank:ct}))}for(const{p:I,tangent:R}of Xt.sort((Y,K)=>Y.rank-K.rank||Y.dist-K.dist||ht(Y.p,K.p))){if(Z.length>=(p?16:32))break;let Y=I;if(Qt!=="industrial"&&G&&G(...I)!==null){let ut=-1;for(const Lt of[0,-2,2,-4,4]){const St=[I[0]+Lt*R[0],I[1]+Lt*R[1]];if(!G(...St)||Ft(F,St))continue;let zt=0,jt=0;for(const[_t,mt]of Jt)G(St[0]+_t,St[1]+mt)&&zt++,G(St[0]+_t*2.6,St[1]+mt*2.6)&&jt++;if(zt<3||jt===4||Qt==="rural"&&jt>=3||[-5,-3,3,5].every(_t=>G(St[0]+_t*R[0],St[1]+_t*R[1])))continue;const Dt=zt-jt*.45-Math.abs(Lt)*.09;Dt>ut&&(Y=St,ut=Dt)}if(ut<0)continue}else if(Qt==="rural")continue;if(Ft(F,Y))continue;const K=1.32+Bt()*1.15;if(Qt==="industrial"&&!(et(...Y)&&Jt.filter(([ut,Lt])=>et(Y[0]+ut,Y[1]+Lt)).length>=3))continue;const ct=Gt(Y,K);!ct||Z.some(([ut,,Lt])=>Math.hypot(ct.x-ut,ct.z-Lt)<8)||Ot(ct,!1)}const Nt=Z.length;let q=0;const pt=Math.min(V-Z.length,p?24:84);for(const I of Rl(F,r,Mn,pt,R=>Gt(R,1.18,!1,!0))){const R=Gt(I,1.18,!1,!0);if(R&&(R.cap=Math.min(R.cap??1/0,3.1+.42*Math.sin(R.phase)),Ot(R),++q>=pt))break}const Ct=p?H?920:380:H||z.length?2600:1100;if(G||xt||z.length||t.coverGrid?.length||H)for(let I=0;I<Ct&&Z.length<V;I++){const R=I*2.399963,Y=16+116*Math.sqrt(Bt()),K=r[0]+Y*Math.cos(R),ct=r[1]+Y*Math.sin(R),ut=[K,ct],[Lt,St]=y(ut),zt=j(Lt,St)>=.15,jt=Ft(z,ut);if(!jt&&Ft(At,ut))continue;const Dt=jt||rn(t.coverGrid,K,ct)>=.52;if(!Dt&&rn(t.coverGrid,K,ct,"grass")>.5)continue;if(!Dt){if(zt&&!G&&!xt){if(A.some(mt=>te(mt,ut,!0)<225))continue}else if(!et(K,ct,zt)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([mt,kt])=>et(K+mt,ct+kt,zt)).length<(zt?2:3))continue}const _t=Gt(ut,1.25+(Dt?2.85:2.35)*Bt(),Dt||zt);_t&&Ot(_t,Bt()<(zt||Ft(U,ut)?.54:.44))}if(!Z.length&&!N.length)return null;const dt=new Yn,it=new Xa,T=new ee;dt.name="근경 식생·도로변 시설",dt.userData.siteBackdrop=!0,dt.userData.counts={trees:Z.length,roadside:Nt,poles:_.length,posts:ft},q&&(dt.userData.counts.orchardTrees=q),dt.position.set(a/2,0,s/2),dt.scale.x=-1;function lt(I,R,Y,K){const ct=new Gn(R,Y,K.length);ct.name=I,ct.receiveShadow=!0,ct.userData.siteBackdrop=ct.userData.__noGtao=!0,K.forEach(([ut,Lt,St,zt,jt,Dt,_t,mt],kt)=>{it.position.set(ut,Lt,St),it.scale.set(zt,jt,Dt),K[kt][9]?it.quaternion.copy(K[kt][9]):it.rotation.set(0,_t,0),it.updateMatrix(),ct.setMatrixAt(kt,it.matrix),ct.setColorAt(kt,T.set(mt))}),R.morphAttributes.position&&(K.forEach((ut,Lt)=>ct.setMorphAt(Lt,{morphTargetInfluences:[ut[8]?1:0]})),ct.morphTexture.needsUpdate=!0),dt.add(ct)}N.length&&lt("도로변 전주·울타리 기둥",_l(N),new In,N);let gt;if(Z.length){const I=_r(dt,null);dt.userData.applySeason({season:o});const R=[],Y=[Z.filter(K=>!K[8]),Z.filter(K=>K[8]===1)];for(let K=0;K<2&&K<Z.length;K++){const ct=Y[K];if(!ct.length)continue;const ut=K===1,Lt=Ac(ut,p);let St=0;for(let jt=1;jt<Lt.pos.length;jt+=3)St=Math.max(St,Lt.pos[jt]);for(const jt of ct)jt[10]&&(jt[4]=Math.min(jt[4],jt[10]/St)),R.push({x:jt[0],z:jt[2],r:jt[3],h:St*jt[4],evergreen:ut,phase:jt[11]});_a(dt,"근경 수목",Lt,I,ut?"pine":"broad");const zt=dt.children.at(-1);dt.remove(zt),zt.geometry.setAttribute("treePhase",new cr(Float32Array.from(ct,jt=>jt[11]),1)),lt(zt.name,zt.geometry,zt.material,ct)}if(delete dt.userData.treeShadows,i?.domElement&&(gt=Er([],R,w)),gt){if(l||c?.level){const K=gt.mesh.geometry;gt.mesh.geometry=ts(K,w,!0),K.dispose()}gt.mesh.name="근경 수목 그림자",gt.paint(h,m,u?.dir?{dir:[-u.dir[0],u.dir[1],u.dir[2]]}:u,o),dt.add(gt.mesh)}}return{group:dt,poleEnds:Mt,dispose(){dt.removeFromParent(),gt&&(dt.remove(gt.mesh),gt.dispose(),gt=null);for(const I of dt.children)I.dispose(),I.geometry.dispose(),I.material.dispose();dt.clear()}}}const Ta=["asphalt","concrete","soil","gravel","grass","paddy","furrow"],lo=512,ya=`
in vec2 position;
out vec2 vUv;
void main() {
  vUv = position * 0.5 + 0.5;
  gl_Position = vec4(position, 0.0, 1.0);
}`,Pf=`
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
}`,jf=`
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
}`,Uf=`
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
}`;function Fs(t,e){const l=new ur(t,e,{count:2,depthBuffer:!1,stencilBuffer:!1});for(const n of l.textures)n.minFilter=Je,n.magFilter=Je,n.wrapS=Vo,n.wrapT=Vo,n.generateMipmaps=!1;return l}function Ff(t,e,l=[0,0]){const n=e?.image;if(!t?.render||!n?.width||!n?.height)return null;const r=Math.max(64,Math.min(1024,n.width>=512?n.width>>1:n.width)),a=Math.max(64,Math.min(1024,n.height>=512?n.height>>1:n.height)),s=Fs(r,a),f=Fs(r,a),i=new Ee;i.setAttribute("position",new he([-1,-1,0,3,-1,0,-1,3,0],3));const o=new Mi(-1,1,1,-1,0,1),c=new Si,u=new Ie(i,null);u.frustumCulled=!1,c.add(u);const h=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:Pf,uniforms:{nearMap:{value:e},texel:{value:new cn(1/n.width,1/n.height)},castNeutral:{value:new cn(l[0]||0,l[1]||0)}},depthTest:!1,depthWrite:!1}),m=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:jf,uniforms:{featA:{value:f.textures[0]},featB:{value:f.textures[1]},stepUv:{value:new cn(1/r,1/a)}},depthTest:!1,depthWrite:!1}),g=new ca({glslVersion:fa,vertexShader:ya,fragmentShader:Uf,uniforms:{srcA:{value:s.textures[0]},srcB:{value:s.textures[1]},axisStep:{value:new cn(1/r,0)}},depthTest:!1,depthWrite:!1}),x=t.getRenderTarget(),d=t.autoClear;try{t.autoClear=!1,u.material=h,t.setRenderTarget(f),t.render(c,o),u.material=m,t.setRenderTarget(s),t.render(c,o),u.material=g,t.setRenderTarget(f),t.render(c,o),g.uniforms.srcA.value=f.textures[0],g.uniforms.srcB.value=f.textures[1],g.uniforms.axisStep.value.set(0,1/a),t.setRenderTarget(s),t.render(c,o)}catch{return s.dispose(),null}finally{t.setRenderTarget(x),t.autoClear=d,f.dispose(),h.dispose(),m.dispose(),g.dispose(),i.dispose()}return{weightA:s.textures[0],weightB:s.textures[1],width:r,height:a,bytes:r*a*4*2,dispose(){s.dispose()}}}const Rf=`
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
};`;async function If(t,e,l){if(typeof Worker>"u"||typeof Blob>"u"||typeof URL?.createObjectURL!="function")return null;const n=URL.createObjectURL(new Blob([Rf],{type:"text/javascript"})),r=new Worker(n);return new Promise((a,s)=>{const f=()=>{l?.removeEventListener("abort",i),r.terminate(),URL.revokeObjectURL(n)},i=()=>{f(),s(new DOMException("Aborted","AbortError"))};if(l?.aborted){i();return}l?.addEventListener("abort",i,{once:!0}),r.onmessage=o=>{f(),a(o.data?.ok?new Uint8Array(o.data.buffer):null)},r.onerror=()=>{f(),a(null)},r.postMessage({urls:t,size:e})})}async function Bf(t,e,l){const n=e*e*4,r=new Uint8Array(n*t.length),a=document.createElement("canvas");a.width=a.height=e;try{const s=a.getContext("2d",{willReadFrequently:!0});for(let f=0;f<t.length;f++){const i=await fetch(t[f],{mode:"same-origin",credentials:"omit",signal:l});if(!i.ok)throw new Error("material");const o=await createImageBitmap(await i.blob(),{colorSpaceConversion:"none"});try{if(l.aborted||o.width!==e||o.height!==e)throw new Error("material size");s.drawImage(o,0,0),r.set(s.getImageData(0,0,e,e).data,f*n)}finally{o.close()}}return r}finally{a.width=a.height=0}}async function Df(t,e){const n=globalThis.location?.href??"http://127.0.0.1/",r=Ta.map(f=>new URL(`./ground-pbr/512/${f}.jpg`,n).href),a=await If(r,lo,t)??await Bf(r,lo,t),s=new ki(a,lo,lo,Ta.length);return s.wrapS=s.wrapT=ho,s.generateMipmaps=!0,s.minFilter=En,s.magFilter=Je,s.anisotropy=e,s.needsUpdate=!0,s}function Ef(t,e,l,n,r=[0,0]){const a=t.domElement;let s,f=!1,i=e;const o={scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanReady:{value:0},scanWeightsReady:{value:0},scanLight:{value:new Ae(...n.dir).normalize()}};let c=!1,u=!1,h=null,m=Array.isArray(r)?r:[0,0];function g(b){u||(i=b,!(f||!b?.near?.texture)&&(h?.dispose(),h=Ff(t,b.near.texture,m),o.scanWeightA.value=h?.weightA??null,o.scanWeightB.value=h?.weightB??null,o.scanWeightsReady.value=h?1:0))}g(e);async function x(){const b=s=new AbortController,{signal:y}=b,w=setTimeout(()=>b.abort(),14e3);try{const k=t.capabilities.getMaxAnisotropy?.()||1,M=await Df(y,k);if(u||y.aborted)throw M.dispose(),new Error("aborted");o.scanDetail.value=M,o.scanReady.value=1,a.dataset.groundDetail=`${lo}x${Ta.length}`,l()}catch{!u&&!f&&s===b&&(a.dataset.groundDetail="fallback")}finally{clearTimeout(w)}}function d(){s?.abort(),s=null,o.scanReady.value=o.scanWeightsReady.value=0,o.scanDetail.value?.dispose(),o.scanDetail.value=null,h?.dispose(),h=null,o.scanWeightA.value=o.scanWeightB.value=null,c&&delete a.dataset.groundDetail,c=!1}function p(){f=!0,d()}function v(){if(!(!f||u)){f=!1;try{g(i)}catch{h=null}l()}}return a.addEventListener?.("webglcontextlost",p),a.addEventListener?.("webglcontextrestored",v),{uniforms:o,setCast(b){m=Array.isArray(b)?b:[0,0]},updateAtlas(b){g(b)},consider(b){c||u||f||Math.abs(b.position.y)>260&&b.matrixWorld.elements[9]>.7||(c=!0,a.dataset.groundDetail="loading",x())},dispose(){u=!0,a.removeEventListener?.("webglcontextlost",p),a.removeEventListener?.("webglcontextrestored",v),i=null,d()}}}const Rs=`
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
`;async function Hf(t){const e="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:l},n]=await Promise.all([ei(()=>import("./HDRLoader-aDyFWSVg.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(e,{signal:t,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||t.aborted)return null;const r=await n.arrayBuffer();if(t.aborted||r.byteLength!==1435119)return null;const{data:a,width:s,height:f,type:i}=new l().parse(r);if(s!==1024||f!==512||a.length!==4*s*f)return null;const o=new Dn(a,s,f,rr,i);return o.colorSpace=Li,o.wrapS=ho,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=En,o.magFilter=Je,o.needsUpdate=!0,new po({side:hr,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new ee},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Is(t,e){return!!t&&!!e&&(!e.day||e.day==="now")&&!e.night&&(e.weather??"clear")==="clear"&&Number.isFinite(t.alt)&&t.alt>0&&t.alt<90&&t.dir?.length===3&&[t.dir[0],t.dir[1],t.dir[2]].every(Number.isFinite)&&t.dir[1]>0&&Math.hypot(t.dir[0],t.dir[2])>0}function Nf({skyScene:t,renderer:e,wake:l}){const n=t?.children.find(p=>p.isMesh&&p.geometry?.type==="SphereGeometry"),r=e?.domElement;let a=0,s=null,f=null,i=null,o=null,c,u=!1;function h(){a++,s&&n.material===f&&(n.material=s),s=null}function m(){r?.dataset?.aerial!=="active"&&h()}r?.addEventListener?.("neo-aerial",m);function g(){if(!i){const p=o=new AbortController;c=setTimeout(()=>p.abort(),12e3),i=Hf(p.signal).then(v=>v&&(u||p.signal.aborted)?(v.uniforms.skyHDR.value.dispose(),v.dispose(),null):f=v).catch(()=>null).finally(()=>clearTimeout(c))}return i}async function x(p,v=p){const b=s?.uniforms??n?.material?.uniforms,y=b?.night?.value||(b?.cover?.value??0)>.5;if(u||y||!n||r?.dataset?.aerial!=="active"||!Is(p,v))return h(),!1;const w=++a,k=n.material,M=f||await g();if(!M||u||w!==a||r.dataset.aerial!=="active"||n.material!==k||!Is(p,v))return!1;k!==M&&(s=k);const S=M.uniforms;return S.horizon.value.copy(s.uniforms?.horizon?.value??new ee(12374749)),S.yaw.value=609.5/1024-Math.atan2(p.dir[2],p.dir[0])/(2*Math.PI),S.targetAlt.value=p.alt*Math.PI/180,n.material=M,l?.(),!0}function d(){u||(u=!0,h(),r?.removeEventListener?.("neo-aerial",m),clearTimeout(c),o?.abort(),f?.uniforms.skyHDR.value.dispose(),f?.dispose(),f=i=o=null)}return{show:x,pause:h,dispose:d}}const Bs=[60,80],No=`smoothstep(${Bs[0]}.,${Bs[1]}.,length(blendView))`,wa=new WeakMap;function Tr(t){return wa.has(t)||wa.set(t,{value:0}),wa.get(t)}function Ds(t,e=0){Tr(t).value=Number.isFinite(e)&&e>=40&&e<=70?e:0}function _f(t,e,l,n,r){const a=new Map;function s(i){const o=e?.__neoTexCache?.near,c=i?.material;if(!o||c?.map!==o||!c.isMeshBasicMaterial||!c.transparent||!i.userData.siteBackdrop||a.has(i))return;const u=c.clone(),h=i.geometry.parameters,m=i.position,g=({position:x})=>new Ae((x.x-m.x)/h.width,(x.z-m.z)/h.height,Math.max(x.y,2)/h.width);u.color.setHex(n?11780828:l==="rain"?7702166:l==="cloudy"?14936303:16777215),u.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-yard-v2-"+Number(n),u.onBeforeCompile=function(x,d){c.onBeforeCompile.call(this,x,d),x.uniforms.yardAerialRadius=Tr(t),x.vertexShader=`varying vec3 blendView;
`+x.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(x.uniforms.yardKey={value:g(r[0])},x.uniforms.yardFill={value:g(r[1])},x.uniforms.yardRatio={value:new cn(1,h.height/h.width)}),x.fragmentShader=x.fragmentShader.replace("#include <common>",`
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
      `)},i.material=u,a.set(i,()=>{i.material===u&&(i.material=c),u.dispose()})}for(const i of t.children)s(i);const f=i=>s(i.child);return t.addEventListener("childadded",f),()=>{t.removeEventListener("childadded",f);for(const i of a.values())i();a.clear()}}const Wa=Math.PI/180,Vf=2*Math.PI*6378137,Tf=Math.atan(Math.sinh(Math.PI))/Wa,Wf=19,Gf=(t,e)=>(t%e+e)%e,xn=t=>({mode:"base",reason:t,near:[],far:[],tiles:[]});function Of(t,e){const l=2**e;return{n:l,step:t.metres/l,x:t.x*l,y:t.y*l}}function Qf(t,e,l){const{c:n,s:r}=t;return[-e*n+l*r,-e*r-l*n]}function Wr(t,e){return!!t&&!!e&&t.z===e.z&&t.x===e.x&&t.y===e.y}function Zf(t,e){return Wr(t,e)?[0,0,1]:!e||e.z!==t.z-1||e.x!==Math.floor(t.x/2)||e.y!==Math.floor(t.y/2)?null:[t.x%2/2,t.y%2/2,.5]}function Gr(t,e,[l,n,r]){return{...t,source:{z:e.z,x:e.x,y:e.y},uv:[[l,n],[l+r,n],[l+r,n+r],[l,n+r]]}}function Es(t,e,l,n,r){const{x:a,y:s,n:f,step:i}=Of(t,e),o=n/i,c=Math.floor(a-o),u=Math.ceil(a+o),h=Math.max(0,Math.floor(s-o)),m=Math.min(f,Math.ceil(s+o)),g=u-c,x=m-h;if(g<1||x<1||g>f||g*x>r)return null;const d=(b,y)=>Qf(t,(b-a)*i,(s-y)*i),p=[];for(let b=h;b<m;b++)for(let y=c;y<u;y++){const w={z:e,x:Gf(y,f),y:b},k=[d(y,b),d(y+1,b),d(y+1,b+1),d(y,b+1)];p.push(Gr({tile:w,col:y-c,row:b-h,inner:l,outer:n,corners:k},w,[0,0,1]))}const v={z:e,columns:g,rows:x,metresPerTile:i,west:(c-a)*i,north:(s-h)*i,corners:[d(c,h),d(u,h),d(u,m),d(c,m)]};return{cells:p,bounds:v}}function qf(t={}){const{origin:e,offset:l=[0,0],bearing:n=180,nearRadius:r=170,farRadius:a=920,farZoom:s=16,maxTiles:f=74}=t||{},{longitude:i,latitude:o}=e||{};if(!Array.isArray(l)||l.length!==2||![i,o,n,r,a,...l].every(Number.isFinite)||Math.abs(i)>180||Math.abs(o)>Tf||!(r>0&&a>r)||![16,17].includes(s)||!Number.isSafeInteger(f)||f<0)return xn("invalid");const c=o*Wa,u=n%360*Wa,h=Vf*Math.cos(c),m={metres:h,c:Math.cos(u),s:Math.sin(u),x:(i+180)/360+l[0]/h,y:(1-Math.asinh(Math.tan(c))/Math.PI)/2-l[1]/h};if(Math.abs(l[0])>h/2||a>=h/2||m.y-a/h<0||m.y+a/h>1)return xn("extent");const g=Es(m,Wf,0,r,f);if(!g)return xn("budget");const x=g.cells;for(let d=s;d>=16;d--){const p=Es(m,d,r,a,f-x.length);if(!p)continue;const v=p.cells;return{mode:"aerial",reason:null,frame:m,nearRadius:r,farRadius:a,farZoom:d,near:x,far:v,nearGrid:g.bounds,farGrid:p.bounds,tiles:[...x,...v].map(b=>b.tile)}}return xn("budget")}function Xf(t,e){if(t?.mode!=="aerial")return xn(t?.reason||"invalid");const l=e?.tiles;if(!Array.isArray(l)||l.length!==t.tiles.length)return xn("incomplete");const n=[...t.near,...t.far],r=[];for(let a=0;a<n.length;a++){const s=n[a],f=l[a];if(!f||typeof f!="object"||"bitmap"in f&&!f.bitmap)return xn("missing");if(!Wr(s.tile,f.tile))return xn("mismatch");const i=Zf(s.tile,f.source);if(!i)return xn("mismatch");r.push(Gr(s,f.source,i))}return{...t,near:r.slice(0,t.near.length),far:r.slice(t.near.length)}}function Kf(t){if(!Number.isInteger(t)||t<0||!Number.isSafeInteger(2**t))throw new RangeError("Invalid zoom");return 2**t}function Yf({z:t,x:e,y:l}){const n=Kf(t);if(![e,l].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:t,x:e,y:l}}const mn=({z:t,x:e,y:l})=>[t,l,e].join("/"),Mo=({z:t,x:e,y:l})=>({z:t-1,x:Math.floor(e/2),y:Math.floor(l/2)});function aa(t){try{t?.close()}catch{return!1}}async function $f(t,e,l,n){const r=await e(t,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await r.blob();if(n.aborted||!(s?.size>=1024))return null;const f=await l(s,{signal:n});return!f||!Number.isInteger(f.width)||f.width<2||f.height!==f.width||f.width%2!==0?(aa(f),null):f}function Jf(t,e,l){return new Promise(n=>{const r=new AbortController;let a=!1;function s(o){if(a){aa(o);return}a=!0,clearTimeout(i),l.delete(f),n(o)}function f(){s(null),r.abort()}const i=setTimeout(f,e.timeoutMs);l.add(f),$f(t,e.fetchImpl,e.decode,r.signal).then(s,()=>s(null))})}function t0(t,e,l){l.users++;const n=t.z!==e.z,r=l.image.width/(n?2:1),a=l.image.height/(n?2:1);let s=!1;return{tile:t,source:e,sw:r,sh:a,sx:n?t.x%2*r:0,sy:n?t.y%2*a:0,get bitmap(){return s?null:l.image},release(){s||(s=!0,--l.users===0&&(aa(l.image),l.image=null))}}}function e0({urlFor:t,fetchImpl:e,decode:l=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a=new Set;let s=0;function f(){for(;s<r&&a.size;){const u=a.values().next().value;a.delete(u),u()}}function i(u,h){return new Promise((m,g)=>{function x(){a.delete(d),m(null)}function d(){h.delete(x),s++,u().then(m,g).finally(()=>{s--,f()})}a.add(d),h.add(x),f()})}async function o(u,{signal:h,requireComplete:m=!1,request:g=e}={}){const x={fetchImpl:g,decode:l,timeoutMs:n},d=Array.from(u,Yf),p=new Set;let v=!1;const b=new Map,y=new Map,w=()=>{for(const A of p)A();p.clear()};function k(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(A,C){if(!t||!g||h?.aborted)return null;let U;try{U=t({...A,path:mn(A)})}catch{return null}if(!U)return null;for(let z=0;z<C&&!v&&!h?.aborted;z++){const F=await Jf(U,x,p);if(F)return{image:F,users:0}}return null}async function S(A){const C=Mo(A),U=mn(C);return b.has(U)||b.set(U,i(()=>M(C,1),p).then(z=>(y.set(U,z),z))),b.get(U)}async function L(A,C,U=!1){const z=[];for(const H of A){const V=mn(H);y.has(V)||(y.set(V,null),z.push(H))}let F=0;async function j(){for(;F<z.length&&!v&&!h?.aborted;){const H=z[F++],V=await i(()=>M(H,C),p);y.set(mn(H),V),U&&!V&&!v&&!h?.aborted&&(!H.z||!await S(H))&&(v=!0,w())}}await Promise.all(Array.from({length:Math.min(r,z.length)},j)),k()}k(),h?.addEventListener("abort",w,{once:!0});try{const A=new Set(d.map(mn)),C=m&&!d.some(F=>F.z>0&&A.has(mn(Mo(F))));if(await L(d,3,C),v)return{tiles:d.map(()=>null),release(){}};const U=d.filter(F=>F.z>0&&!y.get(mn(F)));U.length&&await L(U.map(Mo),1),k();const z=d.map(F=>{const j=y.get(mn(F))||!F.z?F:Mo(F),H=y.get(mn(j));return H?t0(F,j,H):null});return{tiles:z,release(){for(const F of z)F?.release()}}}finally{h?.removeEventListener("abort",w);for(const A of y.values())A&&!A.users&&aa(A.image);y.clear()}}async function c(u,h){return(await o([u],h)).tiles[0]}return{loadTile:c,loadTiles:o}}function n0(t=()=>Date.now()){let e=0,l=0;function n(){return t()<e}async function r(a,s){if(n()||s?.aborted)return null;const f=new AbortController,i=()=>f.abort();s?.addEventListener("abort",i,{once:!0});function o(m=0){f.signal.aborted||(n()||(l=Math.min(4,l+1)),e=Math.max(e,t()+Math.max(m,15e3*2**(l-1))),i())}let c=0,u=setTimeout(()=>o(),4e3);async function h(m,g){let x;try{x=await globalThis.fetch(m,g)}catch(d){throw!g.signal.aborted&&++c>=4&&o(),d}if(!f.signal.aborted&&!g.signal.aborted){if(x.ok&&/^image\//i.test(x.headers.get("Content-Type")||""))clearTimeout(u),u=setTimeout(()=>o(),4e3),c=0,n()||(l=0);else if(x.status===429||x.status>=500){const d=x.headers.get("Retry-After"),p=d&&/^\d+$/.test(d)?Number(d)*1e3:Date.parse(d)-t();(x.status===429||p>0||++c>=3)&&o(Number.isFinite(p)?p:0)}}return x}try{return await a(f.signal,h)}catch(m){if(!s?.aborted&&f.signal.aborted)return null;throw m}finally{clearTimeout(u),s?.removeEventListener("abort",i)}}return{run:r,blocked:n,remaining:()=>Math.max(0,e-t())}}const Or=n0(),o0=Or.remaining,a0=e0({urlFor:({path:t})=>xi({path:t}),fetchImpl:(...t)=>globalThis.fetch(...t)}),Tn=256;function So(t){if(t?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function s0(t){const e=[];function l(){t?.removeEventListener("abort",l);for(const n of e.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:e,dispose:l}}function r0(t,e,l,n=.35){const r=new Uint8ClampedArray(t),a=e*4,s=1+4*n;for(let f=1;f<l-1;f++)for(let i=1;i<e-1;i++){const o=f*a+i*4;for(let c=0;c<3;c++){const u=o+c;t[u]=s*r[u]-n*(r[u-4]+r[u+4]+r[u-a]+r[u+a])}}return t}function Hs(t,e,l,n,[r,a],s,f=!1){const i=document.createElement("canvas");i.width=t.columns*Tn,i.height=t.rows*Tn;try{const o=i.getContext("2d");if(!o)throw new Error("No aerial canvas");for(let m=0;m<e.length;m++){const{col:g,row:x}=e[m],{bitmap:d,sx:p,sy:v,sw:b,sh:y}=l[n+m];o.drawImage(d,p,v,b,y,g*Tn,x*Tn,Tn,Tn)}if(f){const m=o.getImageData(0,0,i.width,i.height);r0(m.data,i.width,i.height),o.putImageData(m,0,0)}if(o.isContextLost?.())throw new Error("Aerial canvas lost");const c=new uo(i);s.push(c),c.colorSpace=mo,c.flipY=!1;const u=t.west+r,h=t.north+a;return{texture:c,west:u,north:h,east:u+t.columns*t.metresPerTile,south:h-t.rows*t.metresPerTile}}catch(o){throw i.width=i.height=0,o}}async function i0({pin:t,offset:e=[0,0],bearing:l=180,signal:n}={}){if(So(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=qf({origin:t,offset:e,bearing:l,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...e],{textures:s,dispose:f}=s0(n);let i,o=!1;try{if(i=await Or.run((m,g)=>a0.loadTiles(r.tiles,{signal:m,request:g,requireComplete:!0}),n),!i)return null;So(n);const c=Xf(r,i);if(c.mode!=="aerial")return null;const u=Hs(c.nearGrid,c.near,i.tiles,0,a,s,!0),h=Hs(c.farGrid,c.far,i.tiles,c.near.length,a,s);return So(n),n?.addEventListener("abort",f,{once:!0}),o=!0,{complete:!0,near:u,far:h,dispose:f}}catch(c){if(So(n),c?.name==="AbortError")throw c;return null}finally{i?.release(),o||f()}}const Ns=3;function l0({radius:t=50,w:e,d:l,offset:n=[0,0],bearing:r=180}){if(![t,e,l,r,...n].every(Number.isFinite)||n.length!==2||e<=0||l<=0||t<40||t>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:t,inner:t-Ns,outer:t+Ns,x:e/2,z:l/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function c0(t,e){if(t?.complete!==!0)throw Error("incomplete atlas");const l=!!(t.near||t.far),n=l?t.near:t,r=l?t.far:t;for(const a of[n,r]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(e.east-r.west,r.east-e.east,e.north-r.south,r.north-e.north)<e.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function f0(t,{near:e,far:l}){const n=r=>new An(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new cn(t.x,t.z)},blendGrid:{value:new An(t.c,t.s,t.east,t.north)},blendNearBounds:{value:n(e)},blendFarBounds:{value:n(l)},blendRange:{value:new cn(t.inner,t.outer)},blendNear:{value:e.texture},blendFar:{value:l.texture}}}function ko(t,e,l){const n=t.indexOf(e);if(n<0||t.indexOf(e,n+1)>=0)throw Error("unsupported shader");return t.replace(e,e+`
`+l)}function u0(t,e,l){const n=t.clone(),r=e==="ground"&&!!l.hallBoxes,a=!!l.scanReady&&["road","parking","ground","cover"].includes(e);return n.userData={...t.userData},n.customProgramCacheKey=()=>t.customProgramCacheKey()+"|grid-blend-v18:"+e+a+r,n.onBeforeCompile=function(s,f){if(t.onBeforeCompile.call(this,s,f),(e==="cover"||e==="parking")&&!s.fragmentShader.includes("주변환경 1차")&&s.fragmentShader.includes("#include <color_fragment>")&&(s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
// [2026-12-21 주변환경 1차] A1-①
diffuseColor.rgb*=${Br};`)),r&&Object.assign(s.uniforms,{yardBlobMap:{value:null},yardBlobBounds:{value:new An(0,0,0,0)},yardBlobReady:{value:0}}),Object.assign(s.uniforms,l),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+ko(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),e==="road"||e==="parking"){s.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${a?Rs:""}
   `+ko(s.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${No};
    float fade=min(siteFar,eyeFar);
    ${a?`
    if(scanReady>.5 && eyeFar<1. && ${e==="parking"?"true":"(halfWidth>0. && surface==0. && flags.w==0.)"}){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=applyRoadGrain(enBlend,gl_FragColor.rgb);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(e==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+ko(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${No});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Rs:""}
   ${r?jl:`uniform vec2 roadCast;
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
     ${r?`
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
      float amount=nearWeight*closeMix*strength*scanWeightsReady${r?"*(1.-blobWeight)":""};
      // 답의 청회색 수면은 건조한 고랑과 녹색 보정을 억제한다. 물을 새로 만들지 않는다.
      ${e==="cover"&&s.fragmentShader.includes("varying float cropPhase;")?`
      if(enKind.z>2.5&&enKind.z<3.5){
        float flood=smoothstep(.035,.115,photoSrgb.b-photoSrgb.r)
          *(1.-smoothstep(.04,.12,abs(photoSrgb.g-photoSrgb.b)))*smoothstep(.17,.36,y);
        grain=mix(grain,1.,flood*.88);
        amount*=1.-flood;
      }`:""}
      gl_FragColor.rgb+=amount*(y*tint-photoSrgb);
      ${r?"grain=mix(grain,1.,.72*paintLift);":""}
      gl_FragColor.rgb=applyLuminanceGrain(gl_FragColor.rgb,mix(1.,grain,nearWeight));
     }`:""}
    }
  `)},n}function h0({ground:t,group:e,options:l,atlas:n,detail:r,verify:a}){const s=l0(l);if(!t?.isMesh||!e?.isGroup||!t.userData.reviewGround)throw Error("no existing surface");const f=c0(n,s),i=r?.uniforms?{scanDetail:{value:null},scanWeightA:{value:null},scanWeightB:{value:null},scanWeightsReady:{value:0},scanLight:{value:new Ae(.49,.72,.49)}}:null,o={...f0(s,f),...i,...r?.uniforms},c=[],u=Array.isArray(l.roadCast)?l.roadCast:Ka(f.near,l.yardRoads,l.offset||[0,0]);o.roadCast={value:new cn(u[0]||0,u[1]||0)};let h=null;if(l.yards?.length){const p=l.yards.map(y=>new An(...y));for(;p.length<8;)p.push(p[0]);o.hallBoxes={value:p};const v=Fl(l.yardEdges,l.offset||[0,0]),b=v.map(y=>new An(...y));for(;b.length<8;)b.push(new An(1e4,1e4,0,0));o.yardEdges={value:b},h=Pl(f.near,{hallBoxes:l.yards.slice(0,8),yardEdges:v,roadCast:u}),o.yardBlobMap={value:h?.texture??null},o.yardBlobBounds={value:h?.boundsVector??new An(0,0,0,0)},o.yardBlobReady={value:h?1:0}}const m=t.onBeforeRender;let g=!1;function x(){if(!g){g=!0,h?.dispose(),h=null,t.onBeforeRender=m;for(const{mesh:p,material:v,mat:b}of c)p.material===b&&(p===t&&(v.map=b.map),p.material=v),b.dispose()}}function d(p,v){const{material:b}=p;if(Array.isArray(b)||p.isInstancedMesh)throw Error("unsupported surface");const y=u0(b,v,o);c.push({mesh:p,material:b,mat:y})}try{d(t,"ground"),e.traverse(p=>{if(!p.isMesh)return;const v=p.geometry.attributes;if(v.roadInfo)d(p,"road");else if(v.parking)d(p,"parking");else{if(v.edge)return;v.cover?d(p,"cover"):p.name==="지도 해변"?d(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&d(p,"shadow")}});for(const p of c)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(t.onBeforeRender=function(p,v,b,...y){m?.call(this,p,v,b,...y),r.consider(b)}),{restore:x}}catch(p){throw x(),p}}let _s="";function d0(t,e,l,n){return[n&&t?.getShaderInfoLog?.(n),l&&t?.getShaderInfoLog?.(l),e&&t?.getProgramInfoLog?.(e)].map(a=>(a||"").trim()).filter(Boolean).join(`
`)||"셰이더 컴파일 실패(오류 글 없음)"}function p0(t,e,l){const n=t.getContext();if(n.isContextLost())return!1;for(let c=0;;c++){const u=n.getError();if(u===n.NO_ERROR)break;if(c>=4||u!==n.INVALID_ENUM&&u!==n.INVALID_VALUE&&u!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new ur(2,2),a=t.getRenderTarget(),s=t.debug,f=s.onShaderError,i=s.checkShaderErrors;let o=!0;try{return s.onShaderError=(c,u,h,m)=>{o=!1,_s=d0(c,u,h,m)},s.checkShaderErrors=!0,t.setRenderTarget(r),t.render(e,l),o||console.warn("[주변환경] 항공사진 셰이더 컴파일 실패 — 벡터 지도로 대신함:",_s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{t.setRenderTarget(a),s.checkShaderErrors=i,s.onShaderError=f,r.dispose()}}function Lo(t=180){const n=Math.PI/180,r=(135-t)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*n),-Math.cos(r)*a]}}function m0(t){return(t.buildings||[]).filter(l=>Number(l.height)>=40).length>=3||!t.buildings?.length?40:50}const Ao=new WeakMap;function g0(t,e,l){let n=Ao.get(t);if(n?.key!==e){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),f=i0({...l,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:e,controller:a,pending:f},Ao.set(t,n)}const r=n.owner={};return{key:e,pending:n.pending,release(){n.owner!==r||Ao.get(t)!==n||(Ao.delete(t),n.controller.abort())}}}function x0({scene:t,skyScene:e,camera:l,renderer:n,w:r,d:a},s,f){const i=n.domElement;let o,c,u,h,m,g=0,x,d;function p(A){!i?.dataset||i.dataset.aerial===A||(i.dataset.aerial=A,i.dispatchEvent(new Event("neo-aerial")))}function v(){m?.dispose(),m=null,o?.release(),o=null}let b;function y(A,C,U,z,F){try{A.nature=zf({...C,w:r,d:a,level:U.level,atlas:F,renderer:n,sun:z,layout:U}),A.nature&&t.add(A.nature.group)}catch{A.nature?.dispose(),A.nature=null}try{const j=df({...C,nearPoles:A.nature?.poleEnds,w:r,d:a,level:U.level,atlas:F,renderer:n,sun:z});j&&(j.group.name="site-horizon-belt",t.add(j.group),A.horizon=j)}catch{A.horizon=null}}function w(){b?.nature?.dispose(),b?.horizon?.dispose(),b=null}function k(A,C){w(),!(!A?.data||!C||A.regional||c)&&(b={},y(b,A,C,A.sun))}function M(){clearTimeout(x),w(),++g,Ds(t),c&&(c.nature?.dispose(),c.horizon?.dispose(),c.layer.restore(),c.layout.setAerial(!1),c=null),p("off")}function S(){M(),h?.dispose(),h=null,u=null,m?.dispose(),m=null;const A=o;o=null,A&&queueMicrotask(A.release)}function L(A,C,U,z=!1){u!==A&&w();const{pin:F,offset:j=[0,0],bearing:H=180,data:V}=A;if(!C||!V||!F||A.regional||!rs(globalThis.location)){S(),k(A,C);return}const E=[F.latitude,F.longitude,...j].join("/");d!==E&&(d=null);function X(){clearTimeout(x);const N=o0(),Z=g;!N||N>3e5||d===E||(x=setTimeout(()=>{g!==Z||u!==A||globalThis.document?.hidden||(d=E,L(A,C,U,!0))},Math.max(3e4,N+500)))}if(!z&&u===A){k(A,C),p("fallback"),X();return}u=null;const _=++g;E!==o?.key&&(v(),o=g0(i,E,{pin:F,offset:j,bearing:H})),p("loading"),o.pending.then(N=>{if(_===g){try{if(!N||!rs(globalThis.location)){u=A,v(),b||k(A,C),p("fallback"),X(),f();return}const Z=n.capabilities.getMaxAnisotropy?.()||1;for(const vt of[N.near?.texture,N.far?.texture])vt&&vt.anisotropy!==Z&&(vt.anisotropy=Z,vt.needsUpdate=!0);const st={w:r,d:a,bearing:H,offset:j,radius:m0(V),yardEdges:V.walkFronts,yardRoads:V.roads,yards:yl(V.buildings,j)};st.roadCast=Ka(N.near,V.roads,j);const tt=!A.day||A.day==="now"?Lo(H):A.sun;m?(m.setCast?.(st.roadCast),m.updateAtlas?.(N)):m=Ef(n,N,f,tt?.dir?tt:Lo(H),st.roadCast),tt?.dir&&m.uniforms.scanLight.value.set(...tt.dir).normalize();const ft=h0({ground:s,group:C.group,options:st,atlas:N,detail:m,verify:()=>p0(n,t,l)});w(),c={layer:ft,layout:C},y(c,A,C,tt,N),C.setAerial(!0,N,st.roadCast),Ds(t,st.radius),(!A.day||A.day==="now")&&U(Lo(H)),p("active"),h??=Nf({skyScene:e,renderer:n,wake:f}),h.show(Lo(H),A).catch(()=>h?.pause())}catch{const Z=!!c;S(),u=A,Z&&U(A.sun),k(A,C),p("fallback")}f()}})}return{pause:M,show:L,showVector:k,dispose:S}}const co={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Vs={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function v0(t,e){const l=new AbortController,{signal:n}=l,r={url:t,texture:null,dispose(){l.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(t,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const f=await createImageBitmap(s,0,512,2048,512,e?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){f.close();return}const i=new Pi(f);i.flipY=!1,i.colorSpace=mo,i.wrapS=ho,i.needsUpdate=!0,r.texture=i}).catch(()=>{}),r}const Ma={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function b0(t){return()=>(t=t*16807%2147483647)/2147483647}function y0(t){const e=Uint8Array.from({length:16384},()=>t()*256),l=new Dn(e,128,128,fr);return l.wrapS=l.wrapT=ho,l.generateMipmaps=!0,l.magFilter=Je,l.minFilter=En,l.needsUpdate=!0,l}const Qr=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function w0({profile:t,weather:e,night:l,season:n,mapped:r,grain:a,haze:s,horizon:f,lightDir:i,join:o}){return new po({side:hr,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:f},night:{value:l},cover:{value:t.clouds},lightDir:{value:i},sky:{value:l?new ee(529970):new ee(n.sky).lerp(s.value,t.clouds*.83)},autumn:{value:n===co.autumn},photoWeight:{value:r||e==="fog"?0:e==="rain"||e==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Qr}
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
      }`})}function M0(t,e,l,n){const r=t.material,a=t.material=r.clone();return a.blending=Ci,a.blendSrcAlpha=zi,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,f){r.onBeforeCompile.call(this,s,f),s.uniforms.siteJoin=e,s.uniforms.siteGrain=l,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,t.material=r,a.dispose()}}function S0({w:t,d:e,h:l,size:n,weather:r,night:a,grain:s,haze:f,time:i}){const o=new Ie(new Kn(n*14,n*14),new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:f,time:i,height:{value:l},size:{value:n},halfSize:{value:new cn(t/2,e/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Qr}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(t/2,.039,e/2),o}function k0({size:t,w:e,d:l,h:n,weather:r,random:a,time:s,renderer:f,night:i}){const o=r==="snow",c=o?1:2,u=(f?.domElement?.width<850?1900:3900)*(o?1:2),h=new Float32Array(u*c*3);for(let d=0;d<u;d++){const p=d*c*3;h[p]=a()-.5,h[p+1]=a(),h[p+2]=a()-.5,o||h.copyWithin(p+3,p,p+3)}const m=new Ee;m.setAttribute("position",new $n(h,3));const g=new po({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:i},size:{value:t},room:{value:new Ae(e/2+.35,n+.45,l/2+.35)},ratio:{value:f?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),x=o?new ji(m,g):new Ui(m,g);return x.name=o?"site-snow":"site-rain",x.position.set(e/2,0,l/2),x.renderOrder=6,x.frustumCulled=!1,x}function L0(t){const e=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(t(),.83)*45,a=t()*2*Math.PI,s=Math.round(48+r*Math.cos(a)),f=Math.round(48+r*Math.sin(a)),i=72+t()*127+f*.51;for(let o=-2;o<=2;o++)for(let c=-2;c<=2;c++)o*o+c*c>2||e.set([i,i,i,255],((f+o)*96+s+c)*4)}const l=new Dn(e,96,96);return l.generateMipmaps=!0,l.magFilter=Je,l.minFilter=En,l.needsUpdate=!0,l}function A0({group:t,w:e,d:l,size:n,season:r,random:a,weather:s},f,i){const o=dr.clamp(n*.5,10,19)+6.5,c=r===co.winter;for(const u of[-1,0,1]){const h=new Yn;h.name="site-trees",h.position.set(e/2+u*(e/2+o),0,u?l/2:l+o),h.rotation.y=u*Math.PI/2,t.add(h),f.push({line:h,side:u});const m=(u?l:e)+o*1.4,g=Math.min(18,Math.max(3,Math.floor(m/5.8))),x=new Gn(new Ua(.64,1,1,6),new In({color:6508610}),g*9),d=new Gn(new Ua(1,1,.085,16),new In({color:s==="snow"?14213869:6577746}),g),p=new Gn(new Kn,new In({map:i,alphaTest:.43,side:yn}),g*99),v=new Gn(new Kn(5,5),new po({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),g);v.renderOrder=2,h.add(x,d,p,v);const b=new Xa,y=new Ae(0,1,0),w=new ee,k=(M,S,L,A)=>{const C=L.clone().sub(S);b.position.lerpVectors(S,L,.5),b.scale.set(A,C.length(),A),b.quaternion.setFromUnitVectors(y,C.normalize()),b.updateMatrix(),x.setMatrixAt(M,b.matrix)};for(let M=0;M<g;M++){const S=m*((M+.38+a()*.24)/g-.5),L=a()*3.1,A=3.9+a()*2.7,C=new Ae(S,0,L),U=r.leaves[(M+u+1)%r.leaves.length];b.position.set(S,.043,L),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),d.setMatrixAt(M,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),v.setMatrixAt(M,b.matrix),k(9*M,C,new Ae(S,A*.93,L),A*.018);for(let z=0;z<9;z++){const F=z*2.4+S,j=.45+z*.062,H=A*(c?(1-j)*.29:(1-j)*.41),V=new Ae(S+H*Math.cos(F),A*j,L+H*Math.sin(F));z<8&&k(9*M+z+1,new Ae(S,A*(j-.21),L),V,A*.006);for(let E=0;E<11;E++){b.position.copy(V),b.position.x+=(a()-.5)*1.5,b.position.z+=(a()-.5)*1.5,b.position.y+=a()*.55,b.rotation.set((a()-.5)*2,E*1.76,a()-.5);const X=A*(.19+a()*.13)*(c?1.3-j*.84:1);b.scale.set(X,X*(c?.75:1),1),b.updateMatrix();const _=M*99+z*11+E;p.setMatrixAt(_,b.matrix),w.setHex(U).multiplyScalar(.69+a()*.46+j*.31),s==="snow"&&w.lerp(new ee(15134450),E%3===0?.47:.12),p.setColorAt(_,w)}}}}}function C0({scene:t,skyScene:e,camera:l,renderer:n,w:r,d:a,h:s,sun:f,sunRoof:i}){const o=t.userData.__neoBounds?.topH||s||4,c=Math.max(r,a,o,8),u=e?.children.find(M=>M.isMesh&&M.geometry.type==="SphereGeometry"),h=t.children.find(M=>M.userData.reviewGround),m=h?.material,g=t.children.find(M=>M.material?.isShadowMaterial)?.material,x={value:0};let d=null,p=0,v=null;function b(){v?.dispose(),v=null}function y(){if(!d)return;const{group:M,sky:S,original:L,lights:A,grain:C,foliage:U}=d;t.remove(M),t.fog=L.fog,L.resetPaving?.(),u&&(u.material=L.sky),m&&m.color.copy(L.ground),g&&(g.opacity=L.shadow),n&&(n.toneMappingExposure=L.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:z,color:F,intensity:j}of A)z.color.copy(F),z.intensity=j;M.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.material?.dispose(),z.geometry?.dispose()}),S?.dispose(),C.value.dispose(),U?.dispose(),d=null}function w(M){if(!d)return!1;const{animated:S,original:L,sky:A,sides:C}=d,U=v?.texture,z=U&&A&&!A.uniforms.strip.value;if(A&&(A.uniforms.photo.value=U||L.sky.map,A.uniforms.withPhoto.value=!!L.sky.map,A.uniforms.strip.value=!!U),l){const F=l.position,j=F.x-r/2,H=F.z-a/2,V=Math.hypot(j,F.y-o*.4,H);if(L.resetPaving&&!d.mapped&&(d.join.value=Math.min(.087,Math.abs(F.y)/(c*5.75))),n&&d.darkMap){const E=dr.smoothstep(V/c,3,13);n.toneMappingExposure=L.exposure*(.235+.067*E)}t.fog.near=Math.max(c*.06,V-c*.89),t.fog.far=t.fog.near+d.range*Math.max(c,d.minSpan);for(const{line:E,side:X}of C)E.visible=F.y>o+9||(X?X*j:H)<Math.hypot(j,H)*.25}if(S){const F=performance.now();x.value+=Math.max(0,Math.min(.25,Number.isFinite(M)?M:(F-p)/1e3)),p=F}return S||!!z}function k(M){if(y(),!M){v&&queueMicrotask(()=>{d||b()});return}const{weather:S="clear",night:L=!1,mapped:A=!1}=M,C=Object.hasOwn(Ma,S)?Ma[S]:Ma.clear,U=Object.hasOwn(co,M.season)?co[M.season]:co.summer,z=b0(32873),F=(S==="rain"||S==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,j={sky:u?.material,fog:t.fog,ground:m?.color.clone(),shadow:g?.opacity,exposure:n?.toneMappingExposure},H=[f,i].filter(Boolean).map(bt=>({light:bt,color:bt.color.clone(),intensity:bt.intensity})),V=f?f.position.clone().sub(f.target.position).normalize():new Ae(.5,.8,-.3).normalize(),E=new Yn,X=[];E.name="site-atmosphere";const _={value:y0(z)},N={value:new ee(gr(S,L))},Z=N.value.clone();if(!A&&S!=="fog"){const bt=L?S==="snow"?6385798:2635592:S==="rain"?5002847:S==="snow"?14017002:9145999;Z.lerp(new ee(bt),.89)}const st={value:0};!A&&S!=="fog"&&u&&m?.isMeshBasicMaterial&&l&&(j.resetPaving=M0(h,st,_,S==="snow"));const tt={size:c,w:r,d:a,h:o,season:U,profile:C,weather:S,night:L,mapped:A,group:E,renderer:n,random:z,time:x,grain:_,haze:N,horizon:Z,lightDir:V,join:st},ft=u?w0(tt):null,vt=ft&&!L&&!A&&S!=="fog"&&S!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Vs,M.season)?Vs[M.season]:null;(v?.url||null)!==vt&&(b(),vt&&(v=v0(vt,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const wt=A||vt?null:L0(z),ht=M.data?.distantBuildings?.length?S==="clear"?91:104:42;d={original:j,group:E,sky:ft,mapped:A,darkMap:L&&A,grain:_,foliage:wt,lights:H,sides:X,join:st,range:C.range,animated:F,minSpan:S==="fog"?10:A?ht:17},u&&(u.material=ft),t.fog=new Ai(Z,0,c*C.range),n&&(n.toneMappingExposure=j.exposure*(L?.205:S==="rain"?.73:1)),d.relight=()=>{f&&V.copy(f.position).sub(f.target.position).normalize();for(const{light:bt}of H)bt.intensity*=L?.52:C.sunlight,bt.color.lerp(new ee(L?9418736:U.sun),L?1:.55)},d.relight(),m&&h.material.color.multiply(new ee(L?11780828:S==="rain"?7702166:S==="cloudy"?14936303:16777215)),g&&(g.opacity*=L?.44:C.sunlight),wt&&A0(tt,X,wt);const Pt=[];if(L){const bt=Math.max(9,Math.min(35,c*.86)),nt=new ls(16766639,bt*bt*3.42,bt*3.6,2);nt.position.set(r*.72,o*1.45,-bt);const Mt=new ls(9812976,bt*bt*1.9,bt*3.6,2);Mt.position.set(-bt*1.1,o*1.55,a*.91),A&&(nt.position.set(r*.76+bt*.25,o*1.6,-bt*.8),Mt.position.set(-bt*.76,o*1.68,a+bt*.63),nt.intensity*=1.58,Mt.intensity*=2.12),Pt.push(nt,Mt),E.add(nt,Mt)}A&&(j.resetPaving=_f(t,n,S,L,Pt)),(S==="rain"||S==="snow")&&E.add(S0(tt)),(S==="rain"||S==="snow")&&E.add(k0(tt)),E.traverse(bt=>{bt.userData.siteBackdrop=!0,bt.userData.__noGtao=!0}),t.add(E),p=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:k,update:w,relight:()=>d?.relight(),get grain(){return d?.grain.value},dispose(){y(),b()}}}const Ts={sorentoMQ4:[5,"fork"],sportageNQ5:[5,"swept"],santafeMX5:[4,"blade"],grandeurGN7:[10,"fork"],avanteCN7:[5,"blade"],carnivalKA4:[6,"swept"],rayTAM:[4,"fork"],morningJA:[8,"blade"],soulSK3:[5,"fan"],stariaUS4:[6,"fan"],porter2:[6,"steel"],porter2Box:[6,"steel"]};function z0(t,e){const[l,n]=Ts[e]||Ts.sorentoMQ4,r=Math.PI*2,a="#14171d",s="#2c313c",f="#7a8090",i="#eef0f4",o=(d,...p)=>(p.forEach((v,b)=>d.addColorStop(b/(p.length-1),v)),d);function c(d,p,v=0,b=0){t.beginPath(),t.arc(v,b,d,0,r),t.fillStyle=p,t.fill()}function u(d,p,v=1){t.beginPath(),t.arc(0,0,d,0,r),t.strokeStyle=p,t.lineWidth=v,t.stroke()}function h(d,p){t.save();for(let v=0;v<d;v++)p(),t.rotate(r/d);t.restore()}function m(d,p){const v=new Path2D(d);t.fillStyle=p,t.fill(v)}t.save(),t.translate(80,80),c(80,o(t.createRadialGradient(0,0,54,0,0,80),a,s,a,s,a,"black")),u(61,a,1.5),u(72,"rgba(255,255,255,.055)",1.2),h(68,()=>{t.fillStyle="rgba(0,0,0,.35)",t.fillRect(-1,-79,2,4)});const g=o(t.createLinearGradient(-47,-32,41,38),f,i,"#9aa0ab",s,"#c3c8d2",i,f);c(56,g),c(53,a),u(51,f),c(42,o(t.createLinearGradient(-29,-26,27,29),a,f,s,a,f));for(let d=29;d<42;d+=3)u(d,"rgba(0,0,0,.27)");if(c(23,a),m("M-36 -18 Q-46 0 -36 18 L-28 14 L-26 -12 Z",s),n==="steel")c(48,g),u(36,f,3),h(6,()=>{c(7,i,0,-35),c(7,a,0,-36)}),c(27,s),c(24,g);else{const d={fork:["M-6 -8 L-6 -27 L-13 -53 L-5 -53 L0 -30 L5 -53 L13 -53 L6 -27 L6 -8Z","M-5 -10 L-4 -29 L-12 -52 L-8 -52 L1 -26 L1 -10Z M2 -25 L7 -52 L11 -52 Z"],swept:["M-8 -9 L-5 -39 L-15 -50 L4 -54 L9 -36 L2 -10Z","M-6 -12 L-3 -39 L-12 -50 L0 -52 L3 -40 L-1 -10Z"],blade:["M-7 -8 L-12 -50 L9 -53 L6 -12Z","M-5 -11 L-10 -49 L7 -52 L3 -36 L0 -12Z"],fan:["M-9 -10 L-17 -48 L4 -53 L14 -49 L5 -36 L4 -10Z","M-7 -12 L-14 -47 L-4 -51 L0 -30 L9 -48 L12 -47 L2 -25 L1 -12Z"]}[n];h(l,()=>{m(d[0],a),m(d[1],o(t.createLinearGradient(-8,-51,8,-10),i,f,"#c3c8d2",i,f))})}const x=n==="steel"?6:e==="rayTAM"||e==="morningJA"?4:5;c(15,a),u(14,f),h(x,()=>{c(2.3,"black",0,-10),c(1.7,g,0,-10)}),c(7,g),c(5,s),c(55,o(t.createLinearGradient(0,-53,0,53),"rgba(255,255,255,.14)","transparent","rgba(0,0,0,.27)","transparent")),t.restore()}function P0(t,e,l){const n=e==="porter2"||e==="porter2Box",r=n||e==="stariaUS4"||e==="rayTAM",a=e==="grandeurGN7"||e==="avanteCN7",s="#14171d",f="#1c2028",i="#2c313c",o="#4a5162",c="#7a8090",u=(d,p,...v)=>{const b=t.createLinearGradient(0,d,0,d+p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b};function h(d,p,v,b=1){const y=new Path2D(d);p&&(t.fillStyle=p,t.fill(y)),v&&(t.lineWidth=b,t.strokeStyle=v,t.stroke(y))}function m(d,p,v,b,y){t.fillStyle=y,t.fillRect(d,p,v,b)}function g(d,p,v){t.save(),t.translate(d,p),t.scale(v,v),m(-13,21,3,19,o),m(10,21,3,19,o),h("M-28 23 Q-26 0 -21 0 Q0 -5 21 0 Q26 0 28 23 Q27 29 21 29 H-21 Q-27 29 -28 23",u(-3,31,o,i,f,s),s),h("M-57 106 L-49 53 Q-46 34 -27 34 H27 Q46 34 49 53 L57 106Z",u(33,60,o,i,s),s),h("M-35 37 Q-26 46 -29 97 H29 Q26 46 35 37",f,s),t.restore()}if(t.save(),t.beginPath(),t.rect(0,0,400,160),t.clip(),m(0,0,400,160,u(0,160,s,i,f,s)),e!=="porter2Box"||l){t.save(),t.translate(200,r?28:40);const d=n?.81:e==="stariaUS4"?.52:a?.71:.65;t.scale(d,r?1:.78),h("M-163 74 L-138 7 Q-136 -4 0 -4 Q136 -4 138 7 L163 74Z",u(0,78,i,o,c,i),s,6),t.restore()}for(const d of[1,-1])t.save(),d<0&&(t.translate(400,0),t.scale(-1,1)),h("M3 105 L14 22 L55 40 L67 88Z",u(25,81,i,c,o),f,6),h("M62 92 L51 37 L75 44 L84 82Z",o,i,5),h("M0 0 H32 L9 135 H0Z",s),t.restore();if(!n)for(const d of[135,200,265])g(d,72,.6);const x=n?104:a?83:94;for(const d of[200-x,200+x])g(d,r?43:37,r?.87:1.06);if(l){g(200,83,.84),h("M0 114 Q200 101 400 114 V160 H0Z",u(108,39,i,s)),m(0,0,400,160,"rgba(20,23,29,.45)");for(let d=24;d<141;d+=11)h("M8 "+d+" q192 8 384 0",null,"rgba(154,160,171,.32)",.75);m(149,a?118:6,102,7,s),m(155,a?119:7,90,5,"#d64541"),a||h("M171 148 L277 134 M218 139 L350 129",null,s,5)}else{t.save(),t.translate(200+x,r?111:101),h("M-36 0 A36 28 0 1 1 36 0 A36 28 0 1 1 -36 0",null,s,7),h("M-35 -5 Q0 -1 35 -5 L12 5 L7 20 H-7 L-12 5Z",s),t.restore(),h("M0 99 Q145 114 241 101 Q297 78 341 101 L400 99 V160 H0Z",u(95,52,o,i,f,s),f,2),m(190,0,20,23,s),h("M168 20 Q200 16 232 20 L227 32 H173Z",s,i),m(0,0,400,160,u(0,162,"rgba(20,23,29,.72)","rgba(26,31,46,.20)","rgba(20,23,29,.32)"));for(const d of[15,191])t.save(),t.translate(d,0),h("M20 156 L122 141 M59 146 L176 139",null,s,5),h("M61 144 L176 137",null,o,1),t.restore()}if(h("M0 0 H400 V160 H0Z",null,s,10),l&&(e==="stariaUS4"||e==="soulSK3"))for(const d of[0,1]){if(t.save(),d&&(t.translate(400,0),t.scale(-1,1)),m(0,0,31,160,s),e==="stariaUS4")for(let p=46;p<160;p+=10)m(8,p,17,7,"#d64541"),m(12,p+1,9,3,"#ef6b67");else h("M9 4L12 116Q14 144 75 159",null,"#d64541",11);t.restore()}t.restore()}function j0(t,e,l){t.save(),t.beginPath(),t.rect(0,0,1e3,400),t.clip(),t.lineJoin="round";const n=(d,p,...v)=>{const b=t.createLinearGradient(0,d,0,p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b},r="#14171d",a="#ffffff",s="#4a5162",f=n(20,181,"#7b8290","#1a1f2e","#14171d","#4a5162","#14171d"),i=n(305,390,"#2c313c","#c3c8d2","#7a8090","#2c313c"),o=(d,p,v,b,y)=>{t.fillStyle=y,t.fillRect(d,p,v,b)};function c(d,p,v=0){const b=new Path2D(d);return v?(t.lineWidth=v,t.strokeStyle=p,t.stroke(b)):(t.fillStyle=p,t.fill(b)),b}function u(d){t.save(),d(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function h(d){o(360,d-6,280,65,r),o(368,d,264,53,n(d,d+53,"#c3c8d2","#e4e6ea","#c3c8d2")),o(368,d,10,53,"#4a5162")}function m(d,p,v,b){for(let y=0;y<b;y++)o(d,p+y*16,v,4,"#2c313c")}function g(d,p,v){for(let b=0;b<3;b++){const y=p+b*(v+5);o(d,y,v+11,v,r),o(d+3,y+2,v+5,v-4,n(y,y+v,"#2c313c","#c3c8d2","#4a5162","#14171d")),o(d+7,y+v*.4,v-3,v*.25,a)}}function x(d,p){t.save(),t.clip(c(d,r));for(let v=0;v<6;v++){const b=29+v*29;for(let y=80+v%2*p/2;y<940;y+=p){const w=y+p*.5;c("M"+y+" "+b+"l7 9h"+(p-17)+"l7 -9",s,4),o(w-6,b+8,12,2,"#8f96a3")}}t.restore(),c(d,"#1a1f2e",6)}if(o(0,0,1e3,400,n(0,400,"#ffffff24","#ffffff00","#202c3a19","#ffffff12","#00000055")),o(0,361,1e3,39,r),e==="santafeMX5")c("M0 17H1000L923 143H77Z",f),o(196,27,608,103,r),m(199,34,602,6),o(213,70,574,17,"#9aa0ab"),o(213,73,574,8,a),o(464,51,72,55,r),o(115,205,770,62,r),o(206,316,588,73,r),m(215,323,570,4),u(()=>{o(87,30,170,97,f);for(const d of[94,218])o(d,35,32,86,"#c3c8d2"),o(d+4,38,24,80,a);o(119,68,107,21,a),o(78,202,92,159,r),o(83,211,4,144,s),o(170,265,61,94,l),o(0,344,76,18,r),o(0,366,206,17,i)}),h(247);else if(e==="sportageNQ5"){c("M0 4L190 40L500 58L810 40L1000 4L945 204L888 204L832 159L605 165L550 155H450L395 165L168 159L112 204H55Z",r);for(let d=160;d<846;d+=30)o(d,65,20,89,f),o(d,68,4,80,"#7b8290"),o(d,101,24,7,r);c("M0 331H104L164 223H246V266H754V223H836L896 331H1000V400H0Z",r),m(248,282,504,5),u(()=>{c("M15 20L201 59L148 73L125 188H65L55 83Z",f),g(81,76,29),c("M193 61L23 23L63 84L71 189",a,12),c("M105 341L167 231L238 233V345Z",s),c("M128 332L176 252H213V332Z",r),o(164,306,39,13,a),o(0,355,240,19,"#2c313c")}),h(181)}else e==="carnivalKA4"?(x("M159 29H841V115Q841 163 777 166H639L606 151H394L361 166H223Q159 163 159 115Z",52),c("M0 340Q97 260 198 254H802Q903 260 1000 340V400H0Z",r),o(0,353,1e3,31,i),m(161,268,678,5),u(()=>{c("M0 10L186 27L148 56V171L72 185L60 75Z",f),c("M5 16L270 33L86 39L78 172",a,10),g(95,54,31),c("M32 345L137 295L143 346Z",l),o(168,301,72,20,s),o(174,305,60,9,a)}),h(189)):(x("M123 33H877L824 149Q815 165 788 165H629L597 151H403L371 165H212Q185 165 176 149Z",37),c("M0 345H148L171 249Q176 232 212 232H788Q824 232 829 249L852 345H1000V400H0Z",r),m(189,245,622,7),u(()=>{c("M0 9L287 29L126 51L119 170L57 190L38 67Z",f),g(66,58,30),c("M277 35L19 20L50 59L57 180",a,11),c("M38 241L78 258L96 351H37Z",r),c("M50 260L57 338",s,5)}),c("M155 341H252L280 362H720L748 341H845V384H155Z",i),h(230));t.restore()}function U0(t,e,l){const n=t;n.save(),n.lineJoin="round";function r(g,x,...d){const p=n.createLinearGradient(0,g,0,g+x);return d.forEach((v,b)=>p.addColorStop(b/(d.length-1),v)),p}function a(g,x,d,p=2){const v=new Path2D(g);x&&(n.fillStyle=x,n.fill(v)),d&&(n.strokeStyle=d,n.lineWidth=p,n.stroke(v))}function s(g,x,d,p,v){n.fillStyle=v,n.fillRect(g,x,d,p)}function f(g){n.save(),g(),n.translate(1e3,0),n.scale(-1,1),g(),n.restore()}const i="#14171d",o="#c3c8d2",c="#f6f5f2",u=(g,x)=>r(g,x,"#7a8090",c,"#9aa0ab","#2c313c","#e4e6ea");function h(g){n.save(),n.translate(500,g),n.scale(.83,.83),a("M-49 0C-49 -28 49 -28 49 0C49 28 -49 28 -49 0Z",u(-22,44),"#4a5162",3),a("M-42 0C-42 -23 42 -23 42 0C42 23 -42 23 -42 0Z","#2c313c"),a("M-30 14L-12 -15L-4 -15L-9 -6Q2 0 18 -14L27 -14L11 14L2 15L7 4Q-5 -2 -23 14Z",u(-15,30)),n.restore()}function m(g,x,d){s(491-x/2,g-8,x+18,d+16,i),s(500-x/2,g,x,d,r(g,d,"#c3c8d2","#eef0f4","#c3c8d2")),s(500-x/2,g,11,d,"#4a5162")}if(s(0,0,1e3,400,r(0,400,"#29334633","#ffffff30","#8998a117","#ffffff28","#0c101744")),e==="stariaUS4"){a("M15 5Q500 30 985 5L976 22Q500 50 24 22Z",i),a("M23 9Q500 34 977 9L970 17Q500 44 30 17Z",c),h(65),a("M46 121Q51 95 98 96Q500 88 902 96Q949 95 954 121Q970 210 954 301Q950 338 906 340Q500 355 94 340Q50 338 46 301Q30 210 46 121Z",r(95,250,"#2c313c","#14171d","#14171d"),i,6),n.beginPath();for(let g=0;g<7;g++)for(let x=0;x<17-g%2;x++){const d=197+36*x+18*(g%2),p=110+21*g;n.moveTo(d,p),n.lineTo(d+29,p+7),n.lineTo(d+22,p+14),n.lineTo(d+4,p+6),n.closePath()}n.fillStyle=r(110,140,"#7a8090","#2c313c","#1c2028"),n.fill(),f(()=>{a("M67 127Q71 109 94 109H163Q179 109 179 126V307Q179 323 163 323H99Q66 323 64 289Z",r(110,213,"#4a5162","#14171d","#1c2028"),"#14171d",5);for(let g=0;g<2;g++)for(let x=0;x<3;x++){const d=78+g*45,p=122+x*40;s(d,p,40,36,i),s(d+5,p+3,30,27,u(p,33)),s(d+10,p+8,20,15,"#2c313c")}s(77,253,88,6,"#4a5162"),s(82,269,76,23,"#14171d")}),a("M40 400L65 375Q79 363 120 364Q500 379 880 364Q921 363 935 375L960 400Z",i),a("M88 370Q500 387 912 370L940 388Q500 405 60 388Z",u(370,29)),m(247,258,61)}else{a("M0 35Q500 56 1000 35",null,"#3c465269",4),a("M170 112Q500 130 830 112L806 159Q500 167 194 159Z",r(110,50,"#2c394750","#fff0")),a("M170 111Q500 129 830 111",null,"#4a5162",4),a("M186 242Q500 253 814 242",null,"#1a1f2e",8),a("M0 225L188 238M812 238L1000 225",null,"#4a5162",4),a("M0 236Q500 264 1000 236V400H0Z",l),s(0,253,1e3,147,r(253,147,"#ffffff44","#56637a12","#20263260")),a("M63 272L180 280Q212 281 235 317H765Q788 281 820 280L937 272Q954 278 943 333Q934 362 855 364L790 367L760 381Q500 394 240 381L210 367L145 364Q66 362 57 333Q46 278 63 272Z",i);for(let g=330;g<380;g+=14)s(224,g,552,4,"#4a5162");f(()=>{a("M40 226Q25 137 56 65Q65 50 92 55Q166 65 183 111Q202 155 197 233Z",u(55,178),"#2c313c",6),a("M56 105Q61 48 98 65Q152 74 171 111Z",r(65,46,c,o,c),i,3),a("M56 122L176 127L185 169L51 164Z",r(123,43,"#2c313c","#c3c8d2","#f6f5f2","#4a5162")),a("M52 174L186 179L187 222L52 217Z",u(174,50),"#4a5162");for(let g=0;g<8;g++)s(59+g*16,181,4,32,"#ffffff83");s(57,180,29,31,"#f59a48"),a("M75 289L166 295Q195 298 202 347L98 340Q74 339 75 289Z",u(291,55),"#4a5162",4);for(let g=90;g<180;g+=20)s(g,303,6,27,"#fff9")}),h(163),m(268,290,58)}n.restore()}function F0(t,e,l){const n="#14171d",r="#4a5162",a="#eef0f4";t.save(),t.lineJoin="round";function s(d,p,...v){const b=t.createLinearGradient(0,d,0,d+p);return v.forEach((y,w)=>b.addColorStop(w/(v.length-1),y)),b}const f=(d,p)=>s(d,p,"#8f96a3","#2c313c","#14171d","#4a5162","#1c2028"),i=(d,p)=>s(d,p,"#7a8090","#f6f5f2","#7b8290","#2c313c","#c3c8d2");function o(d,p,v,b=3){const y=new Path2D(d);return p&&(t.fillStyle=p,t.fill(y)),v&&(t.strokeStyle=v,t.lineWidth=b,t.stroke(y)),y}const c=(d,p,v)=>o(d,null,p,v);function u(d,p,v,b,y){t.fillStyle=y,t.fillRect(d,p,v,b)}function h(d){d(),t.save(),t.translate(1e3,0),t.scale(-1,1),d(),t.restore()}function m(d,p=280){const v=p*.207;u(495-p/2,d-5,p+10,v+11,n),u(500-p/2,d,p,v,s(d,v,"#c3c8d2","#f6f5f2","#c3c8d2")),u(501-p/2,d+1,p*.043,v-2,"#4a5162")}function g(d,p,v,b,y){t.save(),t.clip(o(d,n,r,4)),t.beginPath();for(let w=0;p<v;p+=b*.55,w++)for(let k=w%2?b*.5:0;k<1e3;k+=b)t.moveTo(k-b*.43,p),t.lineTo(k,p+b*.35),t.lineTo(k+b*.43,p),t.lineTo(k,p+b*.15),t.closePath();t.fillStyle=y,t.fill(),t.restore()}function x(d,p,v){for(t.save(),t.clip(o(d,n,r,5));p<v;p+=22)u(0,p,1e3,8,s(p,8,"#4a5162","#14171d"));t.restore()}if(u(0,0,1e3,400,s(0,400,"#ffffff22","#2331461a","#ffffff1f","#11172244")),e==="rayTAM"){o("M85 42 H915 L932 151 Q926 190 824 199 Q500 211 176 199 Q74 190 68 151 Z",n),o("M158 50 H362 L382 59 H618 L638 50 H842 L840 141 Q835 178 803 180 H647 L628 169 H372 L353 180 H197 Q165 178 160 141 Z",l);for(let d=76;d<164;d+=19)u(184,d,632,4,"#35435822"),u(184,d+4,632,2,"#ffffff60");h(()=>{o("M41 11 L163 33 L190 55 L158 81 L160 145 L182 188 L60 165 Q40 157 41 141 Z",f(12,168),n,6),c("M46 23 L166 47 L144 66 L148 151 L59 134",a,8);for(let d=0;d<3;d++)u(60+d*29,62+d*4,22,47,i(61,56));u(66,115,70,10,"#7b8290")}),x("M93 400 V352 Q93 297 150 297 H850 Q907 297 907 352 V400 Z",310,398),h(()=>u(110,318,35,82,f(319,80))),u(165,374,670,26,i(374,26)),m(249,323)}else e==="morningJA"?(o("M38 21 L238 56 H762 L962 21 L881 97 L757 103 H243 L119 97 Z",f(28,80)),c("M244 65 H342 L359 72 H641 L658 65 H756",i(60,15),8),x("M133 351 V267 L231 183 Q244 167 295 167 H705 Q756 167 769 183 L867 267 V351 L799 366 H201 Z",179,362),o("M160 246 L201 208 H799 L840 246 L794 276 H206 Z",f(206,72)),h(()=>{o("M39 15 L243 57 L240 95 H164 L130 149 L55 170 L39 151 Z",n),c("M225 61 L56 26 V152 L92 144",a,9);for(let d=0;d<3;d++)u(74,47+32*d,45,27,i(47+32*d,27)),u(82,54+32*d,22,10,a);o("M18 205 L50 239 L52 332 L140 345 L168 364 L26 344 Z",n),o("M136 269 L191 283 V351 H136 Z",f(271,80),r),c("M165 288 V339",i(290,49),10)}),m(220,317)):e==="soulSK3"?(c("M155 50 H845",r,8),g("M111 330 L219 204 H781 L889 330 L820 379 H180 Z",198,382,35,"#4a5162"),c("M210 382 H790","#b45309",8),h(()=>{o("M20 9 Q66 23 280 36 L368 51 L241 74 L100 69 Q34 67 20 9 Z",f(13,62),n),c("M41 28 Q142 45 273 46 L333 52",a,8);for(let d=0;d<5;d++)u(72+26*d,47,15,13,i(45,15));o("M48 139 Q49 115 87 115 H274 L253 150 H207 L130 244 H47 Z",n),o("M56 128 H166 L139 208 H57 Z",f(130,79)),u(65,139,75,16,i(137,22)),u(68,191,52,10,"#9aa0ab"),o("M285 115 H488 V151 H270 Z",n)}),m(225)):e==="avanteCN7"?(c("M25 0 Q94 52 206 62 Q500 74 794 62 Q906 52 975 0","#1a1f2e",7),g("M94 128 Q500 174 906 128 L812 253 Q500 271 188 253 Z",132,270,68,"#2c313c"),x("M123 303 L203 277 H797 L877 303 L776 359 H224 Z",284,357),h(()=>{o("M8 33 L196 107 L500 119 V156 L188 153 L109 182 L22 117 Z",f(45,124)),c("M16 52 L174 114 L500 122",a,9),c("M36 89 L158 134",i(85,50),10),o("M4 149 L183 264 L72 231 L14 204 Z",n),o("M39 222 L130 259 L65 321 Z",r),c("M82 340 L140 298 L246 350","#18263770",8)}),m(207)):e==="grandeurGN7"&&(c("M5 17 Q500 44 995 17",n,24),c("M8 22 Q500 49 992 22",a,10),g("M44 93 Q42 77 79 78 Q500 126 921 78 Q958 77 956 93 V231 Q956 271 921 271 Q500 292 79 271 Q44 271 44 231 Z",72,285,44,"#7a8090"),g("M35 282 Q500 317 965 282 L996 337 L895 348 L828 377 H172 L105 348 L4 337 Z",280,375,44,"#7a8090"),h(()=>{o("M47 110 Q49 89 79 89 L177 100 Q203 104 203 132 V234 Q203 265 180 267 L85 260 Q47 259 47 225 Z",f(90,170),i(90,170),6);for(let d=0;d<2;d++)u(67,113+d*46,112,36,i(113+d*46,36)),u(75,118+d*46,95,18,a)}),m(212));t.restore()}const fo={sorentoMQ4:[.62,.034,.146,.598,.774,.545,.085,.15,.593,.745,.688,.604,.254,.455],sportageNQ5:[.61,.047,.198,.576,.765,.506,.081,.205,.568,.735,.681,.602,.254,.432],santafeMX5:[.66,.018,.064,.633,.765,.576,.038,.075,.618,.744,.64,.607,.218,.466],carnivalKA4:[.62,.027,.097,.607,.815,.505,.038,.104,.598,.79,.621,.57,.275,.49],grandeurGN7:[.57,.12,.35,.56,.773,.473,.194,.344,.546,.74,.68,.64,.298,.457],avanteCN7:[.59,.102,.39,.562,.785,.439,.197,.354,.557,.755,.707,.643,.304,.466],rayTAM:[.6,.022,.083,.687,.877,.505,.05,.088,.675,.843,.574,.548,.234,.48],morningJA:[.62,.05,.183,.597,.823,.515,.094,.195,.586,.795,.67,.607,.237,.458],soulSK3:[.625,.028,.098,.601,.791,.524,.058,.12,.59,.769,.674,.616,.22,.451],stariaUS4:[.497,.006,.042,.568,.872,.475,.051,.079,.558,.847,.569,.559,.312,.537],porter2:[.62,.618,.652,.87,.975,.559,.647,.664,.855,.946,.66,.611,0,.705]};fo.porter2Box=fo.porter2;function R0(t){return fo[t]}function I0(){const t=new Map,e=4,l=512;function n(a,s){const f=a+":"+s;return t.has(f)||t.set(f,{id:a,paint:s,n:t.size}),t.get(f).n}function r(a){const s=l*Math.min(e,t.size),f=340*Math.ceil(t.size/e);for(let h=0;h<a.length;h+=2)a[h]/=s,a[h+1]=1-a[h+1]/f;if(typeof document>"u"||typeof Path2D>"u")return null;const i=document.createElement("canvas"),o=t.size<=2?1.5:1;i.width=s*o,i.height=f*o;const c=i.getContext("2d");if(!c?.fillRect)return null;c.scale(o,o),c.fillStyle="#fff",c.fillRect(0,0,s,f);for(const{id:h,paint:m,n:g}of t.values()){const x="#"+m.toString(16).padStart(6,"0"),d=(p,v,b,y,w,k,M)=>{c.save(),c.translate(g%e*l+p,Math.floor(g/e)*340+v),c.scale(b/w,y/k),c.beginPath(),c.rect(0,0,w,k),c.clip(),c.fillStyle=x,c.fillRect(0,0,w,k),M(c,h,x),c.restore()};d(6,4,312,110,1e3,400,/porter|staria/.test(h)?U0:/sorento|sportage|santafe|carnival/.test(h)?j0:F0),d(6,120,500,126,1e3,400,B0),h.startsWith("porter")||d(326,4,180,110,1e3,400,D0);for(const p of[!1,!0])d(p?214:6,252,200,84,400,160,()=>P0(c,h,p));d(422,252,84,84,160,160,z0)}const u=new uo(i);return u.colorSpace=mo,u.anisotropy=2,u}return{slot:n,texture:r}}function B0(t,e,l){const[,,,,,,n,r,a,s,f,i,o,c]=fo[e].map((F,j)=>j===10||j===11?400*(1-F):1e3*F),u=e.startsWith("porter"),h=/grandeur|avante/.test(e),m=/santafe|ray|staria|porter/.test(e),g="#14171d",x="#c3c8d2",d=/staria|carnival/.test(e),p=(F,j,H,V=2)=>{const E=new Path2D(F);return j&&(t.fillStyle=j,t.fill(E)),H&&(t.strokeStyle=H,t.lineWidth=V,t.stroke(E)),E};function v(F,j,...H){const V=t.createLinearGradient(0,F,0,j);return H.forEach((E,X)=>V.addColorStop(X/(H.length-1),E)),V}const b=e==="stariaUS4",y=e==="carnivalKA4",w=e==="rayTAM",k=v(310,348,"#4a5162","#eef0f4","#7a8090","#2c313c");t.lineJoin="round",t.fillStyle=v(i-22,365,"#fff0","#fff3","#0001","#0000","#1a1f2e19","#0002","#fff2","#0004"),t.fillRect(0,i-22,1e3,400-i);const M=u?624:12;p("M"+M+" "+(f+17)+" Q454 "+(i+8)+" 982 "+(i+12)+" L789 "+(i+19)+"Z","#fff6"),p("M"+M+" "+(f+18)+" Q500 "+(i+18)+" 952 "+(i+12),null,"#0002",2),u||(p("M206 305 Q500 299 815 272 L751 313 L266 324Z",v(270,325,"#0000","#0001","#fff3")),p("M17 323L312 321 Q549 322 931 308 L980 365H0Z",b||h||w?"#0001":g),p("M258 325 Q490 324 757 312 L727 322 L278 334Z",k),p("M288 341L727 332",null,"#0006",4)),e==="avanteCN7"&&p("M195 135L500 307L811 163L445 258Z","#24354626"),e==="sportageNQ5"&&p("M150 291L610 287L816 227L668 297Z","#0002");const S=h?24:m?22:25,L=h?"M"+n+" "+f+" Q"+(r-35)+" 34 "+(r+28)+" 28":"M"+n+" "+f+" L"+r+" "+(S+9)+" Q"+(r+4)+" "+S+" "+(r+21)+" "+S,A=e==="stariaUS4"?"M62 172 Q51 168 55 135 L71 55 Q74 38 98 38 L504 38 C610 36 690 93 822 149 Q850 167 822 176 L62 172Z":L+" Q"+(r+a)/2+" "+(h?5:S-6)+" "+(a-17)+" "+(S+4)+" Q"+a+" "+(S+6)+" "+(a+18)+" "+(S+16)+" L"+s+" "+i+" Q"+c+" "+(i+5)+" "+n+" "+f+"Z",C=p(A,v(22,i,"#14171d","#2c313c","#4a5162","#2c313c","#14171d"),h||d?x:g,5);t.save(),t.clip(C);const U=u?[747]:d?[164,369,c+72]:[o+46,c+65];for(const F of U){const j=b?72:u?56:h?48:58;t.save(),t.translate(F,j),p("M-33 150L-26 49Q-25 35 -11 35H18Q39 35 46 66L78 139Z","#14171d80"),p("M-15 37L-17 9Q-17 1 -8 1H13Q22 2 23 10L25 28Q24 34 18 34Z","#14171d88"),p("M-14 5Q0 -1 16 4L22 23",null,"#fff1",3),t.restore()}p("M"+(s-54)+" "+(i-1)+" l-22 -31 m-4 11l23 -20",null,"#14171d90",6),p("M0 27Q422 -4 861 11L819 84Q547 68 247 106L0 98Z","#ffffff10"),p("M0 80L245 25H378L70 121H0Z","#ffffff09"),p("M0 20L911 15L750 24H112Z","#fff2");for(const F of[c,o]){if(!F)continue;const j=b?5:F===o?d?16:10:11,H=b?0:F===c?-12:h?38:e==="carnivalKA4"?20:-18;p("M"+(F-j)+" 200 l"+H+" -195 h"+j*2+" l"+-H+" 195Z",F===o&&e==="carnivalKA4"?x:g)}t.restore(),e==="grandeurGN7"&&p("M196 123L280 44L264 126Z",g,x,4),e==="avanteCN7"&&p("M192 118L342 38L262 123Z",g,"#4a5162",3),(e==="sorentoMQ4"||e==="sportageNQ5")&&p("M"+n+" "+f+"l24 -26 1 23L"+s+" "+i,null,x,4),e==="carnivalKA4"&&p("M38 149L99 28L299 32L264 143L214 102L257 128L266 42L107 37Z",x),e==="carnivalKA4"&&p("M30 "+(f+29)+"L"+(c-49)+" "+(i+28),null,g,4),b&&(p("M69 28L493 26 Q613 21 798 130 Q622 34 492 36L69 35Z","#0003"),p("M72 177Q633 183 823 179L745 187L600 185Z","#fff6"),p("M54 195H306Q335 196 362 204L84 205Z","#0002"),p("M45 174L805 179",null,g,4),p("M45 194H419L463 188H498",null,"#0004",4),p("M0 26 L26 24 L22 231 H0Z",g),p("M0 100L14 97 L12 213H0Z","#d64541"),p("M316 55L316 156H459V55Z",null,"#fff2",3)),w&&p("M49 111L85 149L218 168L299 167L160 192L72 181Z","#0002"),e==="soulSK3"&&p("M0 21L180 39L128 60L18 58Z",g),e==="morningJA"&&p("M211 293L487 283L732 209L543 286Z","#fff4"),u&&(p("M612 27L641 66L639 178L614 198Z","#0004"),p("M924 168h44v8h-44Z","#e67e22"),p("M644 211Q766 236 943 214L906 241L705 258Z","#0001"),p("M641 318H739L725 343H629Z",g));const z=u?[n-5,s]:[o||225,c,s];for(const F of z){const j=u?F:b?F===s?744:F===o?313:F:F===s?F-33:F===c?F:F+67,H=b?174:f+(i-f)*(F-n)/(s-n),V="M"+F+" "+H+" Q"+(F-3)+" 232 "+j+" 317";if(t.save(),t.translate(2,0),p(V,null,"#fff4",2),t.restore(),p(V,null,"#14171d99",2),F===s)continue;const E=d&&F===o?c-56:F+14;t.save(),t.translate(E,b?203:y?i+21:H+20),t.lineCap="round",u?(p("M4 0V25",null,g,11),p("M6 1V20",null,"#7a8090",3)):(p("M-4 2Q2 -12 20 -9Q36 -9 40 2Q35 12 17 12Q1 12 -4 2",v(-10,12,"#0001","#0006","#0002","#fff6")),p("M1 2H34",null,"#14171d99",8),p("M0 0H34",null,h||d?x:l,6),p("M2 -2H31",null,"#fffb",2),p("M27 -2V3",null,"#0006",2)),t.restore()}if(!u){if(e==="santafeMX5"||e==="sportageNQ5"||e==="sorentoMQ4")for(const F of e==="sportageNQ5"?[219,807]:[220,810])p("M"+(F-100)+" 337 l15 -81 38 -46 97 0 40 46 12 81",null,g,18);w||e==="soulSK3"||e==="morningJA"?(p("M0 114Q63 134 52 175L0 222Z","#d64541"),p("M0 149L49 157L39 169L0 166Z",x)):b||p("M0 "+f+"l"+(h?92:52)+" -3 -17 14 -35 7H0Z","#d64541"),e==="stariaUS4"&&p("M885 194L996 204L998 216L911 209Z","#4a5162"),p("M1000 "+(400-fo[e][5]*400)+"l-71 -9 18 15 53 7Z","#7a8090")}}function D0(t,e){const l="#14171d",n="#d64541",r="#ef6b67",a=(h,m,g,x,d)=>{t.fillStyle=d,t.fillRect(h,m,g,x)},s=/grandeur|avante|sportage|carnival|morning|santafe/.test(e),f=e==="santafeMX5",i=f?212:e==="grandeurGN7"?23:42;if(e==="stariaUS4"){a(0,0,1e3,19,l);for(const h of[0,930]){a(h,0,70,187,l);for(let m=4;m<182;m+=16)a(h+7,m,55,10,n);a(h+7,96,55,37,"#c3c8d2")}a(327,27,346,84,"#2c313c"),a(359,36,282,61,"#eef0f4"),a(0,293,1e3,7,"#0003"),a(0,365,1e3,35,l);return}const o=/sorento|ray|soul|staria/.test(e),c=t.createLinearGradient(0,0,0,400);if(c.addColorStop(0,"#0003"),c.addColorStop(.2,"#fff1"),c.addColorStop(.69,"#0002"),c.addColorStop(.75,"#fff2"),c.addColorStop(1,"#0005"),a(0,0,1e3,400,c),a(0,340,1e3,58,l),a(123,355,754,16,"#7a8090"),s){const h=e==="grandeurGN7"?12:26;a(0,i,1e3,h,l),a(15,i+3,970,h*.45,n)}e==="rayTAM"&&a(0,24,1e3,29,l),e==="soulSK3"&&a(0,0,1e3,53,l);for(const h of[0,1]){if(t.save(),h&&(t.translate(1e3,0),t.scale(-1,1)),e==="grandeurGN7")a(0,326,156,12,n);else if(e==="sportageNQ5"||e==="avanteCN7"){const m=new Path2D("M0 12L262 44L155 89L28 141Z");t.fillStyle=l,t.fill(m),t.fillStyle=n,t.fill(new Path2D("M0 19L260 48L70 59L20 109Z"))}else e==="soulSK3"?(t.fillStyle=l,t.fill(new Path2D("M0 0L80 0L236 63L500 78V105L169 89L0 27Z")),t.strokeStyle=n,t.lineWidth=17,t.stroke(new Path2D("M10 4Q60 61 186 75"))):o?(a(12,0,87,207,l),a(24,5,24,183,n),a(31,8,7,170,r),e==="sorentoMQ4"&&a(63,10,20,162,n),a(23,148,66,10,"#e4e6ea")):(a(0,i,190,57,l),a(12,i+9,165,29,n),a(18,i+11,153,6,r),f&&(a(26,i+3,16,45,r),a(136,i+3,16,45,r)),/carnival|morning/.test(e)&&a(20,i,18,106,n));a(42,310,96,14,n),a(123,96,3,188,"#24263190"),t.restore()}a(448,96,104,9,"#7b8290");const u=f||e==="carnivalKA4"||e==="rayTAM"?119:e==="grandeurGN7"?245:169;a(341,u-9,318,78,"#12182180"),a(367,u,266,57,"#eef0f4")}const Ga=[["sorentoMQ4","suv",108830,4815,1900,1695,2815,377,930,[.041,.121,.601,.755,1010,126,48,.441,.253]],["sportageNQ5","suv",82945,4685,1865,1660,2755,363,905,[.066,.166,.582,.749,1020,149,75,.429,.244]],["santafeMX5","suv",57889,4830,1900,1720,2815,382,910,[.021,.056,.615,.757,1015,98,32,.454,.222]],["grandeurGN7","sedan",71775,5035,1880,1460,2895,352,950,[.126,.339,.554,.752,955,164,91,.464,.268]],["avanteCN7","sedan",79335,4710,1825,1420,2720,321,910,[.144,.356,.553,.775,938,167,100,.456,0]],["carnivalKA4","mpv",78218,5155,1995,1775,3090,373,935,[.025,.082,.635,.795,1030,105,46,.487,.276]],["rayTAM","hatch",48654,3595,1595,1700,2520,291,675,[.024,.061,.648,.837,931,75,43,.473,.225]],["morningJA","hatch",15500,3595,1595,1485,2400,285,695,[.048,.143,.575,.789,912,137,70,.456,0]],["soulSK3","hatch",4200,4195,1800,1600,2600,327,865,[.032,.083,.584,.762,1006,120,47,.443,.248]],["stariaUS4","van",1,5255,1995,1990,3275,352,945,[.017,.057,.69,.924,871,124,87,.514,.295]],["porter2","truck",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]],["porter2Box","box",1,5155,1740,1970,2640,330,1180,[.611,.629,.865,.979,1120,75,53,.705,0]]].map(([t,e,l,n,r,a,s,f,i,o])=>({id:t,kind:e,weight:l,dimensions:[n,r,a,f].map(c=>c/1e3),wheelbase:s/1e3,over:i/1e3,roof:o})),E0=Ga.slice(0,9);function H0({model:t,length:e,width:l},n,r){const a=Ga.find(i=>i.id===t);if(a)return a;if(n>=22216&&!(e<4.4||l<1.55))return Ga[n<25909?10:n<26528?9:11];const s=E0.filter(i=>{const o=i.dimensions[0];return e<3.8&&l<1.9?o<4.2:!(e<4.4&&o>5||e>4.7&&o<4.3)});let f=r*s.reduce((i,o)=>i+o.weight,0);for(const i of s)if((f-=i.weight)<0)return i;return s[0]}function Sa(t){return t=Math.imul(t^t>>>16,2146121005),t=Math.imul(t^t>>>15,2221713035),((t^t>>>16)>>>0)/4294967296}function N0(t){const{x:e,z:l,roof:n}=t,r=t.seed??Math.imul(Math.round(e*2),73856093)^Math.imul(Math.round(l*2),19349663),a=H0(t,Sa(r)*26677,Sa(r^233980));let s=15330022;if(n){const[f,,i]=n,o=Math.max(...n),c=Math.min(...n);o-c<36?s=c>165?c>205?16053488:14869732:o<65?2238255:o>148?11843770:7502208:s=f>i?10366518:2641527}return{...a,paint:s,variant:Sa(r^35420)>.5}}function _0(t,e){if(!t.length)return null;const l=I0(),n=[],r=[],a=[],s=[],f=[],i=[],o=new Map,c=1514272,u=4738645,h=11647685,m=10554649;for(const p of t.slice(0,24)){let At=function([D,O,J],$,at=0,yt=0,Ut=0){n.push(yt,Ut),s.push(at),o.has($)||o.set($,new ee($));const Ht=o.get($);return a.push(Ht.r,Ht.g,Ht.b),r.push(v+y*D-w*J,et+O+G*D+xt*J,b+w*D+y*J),r.length/3-1},It=function(D,O,J,$,at){const yt=At(D,at);At(O,at),At(J,at),At($,at),f.push(yt,yt+1,yt+2,yt,yt+2,yt+3)},Bt=function(D,O,J,$,at){return[[O,D,-$+at],[O+at,D,-$],[J-at,D,-$],[J,D,-$+at],[J,D,$-at],[J-at,D,$],[O+at,D,$],[O,D,$-at]]},zt=function(D,O,J=C){St.push([D,O,J])},re=function(D,O,J){return Kt.map($=>{const at=D>=Nt&&D<=q,yt=at?(D-Nt)/(q-Nt):(Jt-D)/(Jt-Xt),Ut=at?.092*(1-$*$)*Math.sin(Math.PI*yt):0,Ht=D===I?(1-I)*U*.79*(1-$**4):0,Et=[it(D)+Ht+Ut+ut(D,O,$),O+fe($),qt(D,O)*$];return J===R?At(Et,Y,2,Ot+(at?100:308)+(at?-$:$)*100,Qt+252+yt*84):At(Et,C,1)})},P=function(D,O,J,$,at,yt){It([D,O,J-at],[D,O+$,J-at],[D,O+$,J+at],[D,O,J+at],yt)},B=function(D,O,J,$,at,yt){It([O,$,D],[J,$,D],[J,at,D],[O,at,D],yt)},W=function(D,O,J,$,at,yt){for(const Ut of[-1,1])B(Ut*at,D,O,J,$,yt);for(const Ut of[D,O])P(Ut,J,0,$-J,at,yt);It([D,$,-at],[O,$,-at],[O,$,at],[D,$,at],yt)};const{x:v,z:b,c:y,s:w,mapped:k}=p,{id:M,wheelbase:S,over:L,kind:A,paint:C,dimensions:[U,z,F,j],variant:H}=N0(p),V=F,E=A==="truck"||A==="box",X=A==="van",_=A==="sedan",N=U/2,Z=z/2,st=S/2,tt=Z-.095,ft=N-L,vt=ft-S,wt=(D,O)=>e?.(v+y*D-w*O,b+w*D+y*O)??0,ht=wt(ft,tt),Pt=wt(ft,-tt),bt=wt(vt,tt),nt=wt(vt,-tt),Mt=(ht+Pt+bt+nt)/4,G=(ht+Pt-bt-nt)/(4*st),xt=(ht+bt-Pt-nt)/(4*tt);if(Math.abs(ht+nt-Pt-bt)>.08||Math.abs(wt(ft-st,0)-Mt)>.055||!Number.isFinite(Mt+G+xt)||Math.hypot(G,xt)>.14)continue;const et=Mt-G*(ft-st)+(k?.076:0);i.push({id:M,kind:A,paint:C,x:v,z:b,c:y,s:w,base:et});const Ft=i.length<=8,Gt=l.slot(M,C),Ot=Gt%4*512+6,Qt=Math.floor(Gt/4)*340,[Rt,Xt,Jt,Nt,q,pt,,,,,Ct,dt]=R0(M),it=D=>U*D-N,T=it(Xt),lt=V*dt,gt=E?Xt:0,I=1-(X?.073:E?.024:_?.061:.049),R=H?2570055:2306112,Y=16777215,K=new ee(C).multiplyScalar(.48).getHex(),ct=M==="santafeMX5"||M==="rayTAM"?.038:X?.107:_?.122:.084,ut=(D,O,J)=>{const $=Math.max(0,1-(D-gt)*U/(X?.86:.56)),at=Math.abs(J);return E?0:$*$*((X?.159:ct*.86)*at**5+(X?.066:.042)*at*at+.078*Math.max(0,.46-O)**2)},Lt=V-(_?.056:.043),St=[];E||(zt(0,V*(Rt-.034)),Ft&&zt(Xt*.54,V*(Rt-.006))),zt(Xt,V*Rt);const jt=(D,O,J,$)=>D+(O-D)*J+$*Math.sin(J*Math.PI);for(const D of Ft?[.25,.55,.84,1]:[.47,1])zt(Xt+(Jt-Xt)*D,jt(V*Rt,Lt-.043,D,_?.052:.032),E?C:R);for(const D of Ft?[.12,.32,.52,.71,.87,1]:[.44,1])zt(Jt+(Nt-Jt)*D,Lt-.043+.045*Math.sin(Math.PI*D));const Dt=V*(X?.625:E?.595:_?.625:.605);for(const D of Ft?[.14,.42,.72,1]:[.42,1])zt(Nt+(q-Nt)*D,jt(Lt-.043,Dt,D,X?.132:_?.062:.038),R);for(const D of Ft?[.28,.75,1]:[1])zt(q+(I-q)*D,jt(Dt,V*pt,D,_?.021:.012));const _t=E?.26:_?.155:X?.207:.194,mt=(D,O,J=!1)=>{for(let $=1;$<D.length;$++){const at=J?O:D,yt=J?D:O;f.push(at[$-1],yt[$-1],yt[$],at[$-1],yt[$],at[$])}},kt=Ft?[0,.09,.18,.34,.48,.59,.68,.82,.935,1]:[0,.18,.48,.68,.86,1],qt=(D,O)=>{const J=V*(Ct+(dt-Ct)*D),$=_?.201:E?.085:X?.179:M==="santafeMX5"?.112:.157,at=Math.max(0,(O-J)/(V-J)),yt=Math.max(0,(J-O)/(J-_t)),Ut=$*(.32*at+.68*at**2)+.038*yt**3+.018*Math.exp(-(((yt-.48)/.22)**2)),Ht=(X?.029:.023)*Math.pow(Math.abs(2*D-1),2);return Z-Ut-Ht-ct*Math.max(0,1-(D-gt)*U/.47)**2};for(const D of[-1,1]){let O;for(const[J,$]of St){const at=kt.map(yt=>{const Ut=_t+($-_t)*yt;return At([it(J)+ut(J,Ut,1),Ut,D*qt(J,Ut)],Y,1,Ot+J*500,Qt+120+126*(1-Ut/V))});O&&mt(O,at,D<0),O=at}}const Kt=Ft?[-1,-.945,-.848,-.69,-.39,0,.39,.69,.848,.945,1]:[-1,-.85,-.54,0,.54,.85,1],fe=D=>.044*(1-.38*D*D-.62*D**6);let se;for(let D=1;D<St.length;D++){const[O,J,$]=St[D];(!se||St[D-1][2]!==$)&&(se=re(St[D-1][0],St[D-1][1],$));const at=re(O,J,$);mt(se,at,!0),se=at}for(const D of[!0,!1]){const[O,J]=D?St.at(-1):St[0];let $;for(const at of kt){const yt=_t+(J-_t)*at,Ut=Kt.map(Ht=>{const Et=D?(1-O)*U*(1-Ht**4)*(at===1?.79:at===0?.64:.92+.08*Math.sin(at*Math.PI)):ut(O,yt,Ht)+(E?0:.05*(1-Ht*Ht)*Math.sin(Math.PI*2*at)**2);return At([it(O)+Et,yt+fe(Ht)*at,qt(O,yt)*Ht],!D&&E?C:Y,1,!D&&E?0:Ot+(D?156*(1+Ht):320+90*(1+Ht)),D?Qt+4+110*(1-at):E?0:Qt+4+110*(1-at))});$&&mt($,Ut,!D),$=Ut}}if(E){if(W(-N+.05,T,.26,.48,Z-.12,c),W(-N+.23,T-.19,.44,.81,Z-.26,u),A==="box")W(-N,T-.025,.78,2.38,Z-.01,C);else{W(-N,T-.025,.78,.895,Z-.01,C);for(const D of[-1,1])B(D*(Z-.01),-N,T-.025,.89,1.13,C);P(-N,.88,0,.25,Z-.01,C)}if(A==="box"){let D;for(const[O,J,$]of[[T,2.34,.745],[T+.34,2.31,.725],[T+.71,2.17,.688],[T+1.01,1.94,.648]]){const at=[[-$,1.912],[-$,J-.04],[-$+.08,J],[0,J+.024],[$-.08,J],[$,J-.04],[$,1.912]].map(([yt,Ut])=>At([O,Ut,yt],C,1));D&&mt(D,at,!0),D=at}for(const O of[-1,1]){const J=O*Z;for(const $ of[.78,2.34])B(J,-N,T-.025,$,$+.04,h);for(const $ of[-N,-N+.74,T-.89,T-.08])B(J,$,$+.042,.78,2.38,u);for(const $ of[.93,1.54,2.17])B(J+O*.005,-N+.7,-N+.82,$,$+.066,h);B(J,T-.98,T-.94,1.02,1.64,u)}for(const O of[-Z+.07,0,Z-.07])P(-N-.006,.79,O,1.58,.022,u)}else for(const D of[-1,1]){for(const O of[.815,1.035])B(Z*D,-N,T-.02,O,O+.025,K);for(const O of[-N+.04,-N+1.35,T-.12])B(Z*D,O,O+.05,.81,1.12,h)}if(A==="truck"){const D=T-.025;W(-N+.018,D,.889,.905,Z-.027,u);for(const O of[-1,1]){const J=O*(Z-.041);It([-N,.9,J],[D,.9,J],[D,1.13,J],[-N,1.13,J],K),It([-N,1.13,J],[D,1.13,J],[D,1.13,J+O*.033],[-N,1.13,J+O*.033],C),B(J,-N+.12,D-.12,.62,.705,h)}P(-N+.025,.9,0,.23,Z-.04,C)}}if(A==="truck"){const D=O=>{const J=(O-V*Rt)/(Lt-.043-V*Rt);return T+(it(Jt)-T)*J-.044};It([D(1.31),1.31,-.61],[D(1.31),1.31,.61],[D(1.787),1.787,.61],[D(1.787),1.787,-.61],R);for(let O=-1;O<=1;O++)P(D(1.31)-.008,1.32,O*.28,.46,.018,C);for(let O=-2;O<=2;O++)P(-N-.008,.812,O*.347,.29,.017,h)}It([-N+.12,_t,-Z+.09],[N-.13,_t,-Z+.09],[N-.13,_t,Z-.09],[-N+.12,_t,Z-.09],c);for(const D of[-1,1]){const O=D*(qt(q,Dt)-.12);if(It([it(q)+.016,Dt+.023,O],[it(q)-.012,Dt+.047,O],[it(q)-.026,Dt+.063,0],[it(q)+.006,Dt+.051,0],c),A==="suv"||A==="mpv"){const J=D*(Z-.238),$=at=>[it(Jt+(Nt-Jt)*at),Lt-.002+.046*Math.sin(Math.PI*at),J];for(const at of[0,.25,.5,.75]){const yt=$(at),Ut=$(at+.25);It(yt,Ut,[Ut[0],Ut[1]-.04,J],[yt[0],yt[1]-.04,J],u),It(yt,Ut,[Ut[0],Ut[1],J-D*.034],[yt[0],yt[1],J-D*.034],h)}}}E&&P(-N-.009,.36,0,.108,.213,14212058);for(const D of[-1,1]){E&&(P(-N-.012,.36,D*(Z-.31),.125,.161,m),P(-N-.017,.378,D*(Z-.27),.085,.047,h),P(-N-.017,.373,D*(Z-.19),.102,.031,16095816));const O=it(q)-(E?.14:X?.56:.24),J=lt+.04,$=(Et,Tt,Yt)=>[O+Et,J+Tt,D*(Z+Yt)];It($(-.05,0,-.1),$(.05,0,-.1),$(.04,.08,.098),$(-.04,.08,.098),c);const at=[[-.035,0],[.122,.006],[.155,.071],[.128,.122],[.003,.134],[-.035,.095]],yt=(Et,Tt)=>at.map(([Yt,ae])=>At($(Et,ae*(E?1.7:1),Yt),Tt)),Ut=yt(-.041,c),Ht=yt(.039,E||X?c:C);mt([...Ut,Ut[0]],[...Ht,Ht[0]]);for(const[Et,Tt]of[[Ut,u],[Ht,E||X?c:C]]){const Yt=At($(Et===Ut?-.042:.081,E?.11:.07,.06),Tt);for(let ae=0;ae<6;ae++)f.push(Et[ae],Et[(ae+1)%6],Yt)}for(const Et of[vt,ft]){const Tt=E&&Et===vt?.257:j,Yt=Ft?20:12,ae=(Vt,ce,de,Me,ve=Yt)=>Array.from({length:ve},(we,Ce)=>{const Ge=Ce*Math.PI*2/Yt,He=Math.cos(Ge),en=Math.sin(Ge),nn=[Et+He*Vt*Tt,Tt+en*Vt*Tt,D*(Z+ce-.016)];return Me?At(nn,Y,Me,Ot+458+He*de*40,Qt+294-en*de*40):At(nn,c)});let ge=ae(1,-.202,0,0);const ye=(Vt,ce,de,Me)=>{const ve=ae(Vt,ce,de,Me);mt(ge.concat(ge[0]),ve.concat(ve[0]),D<0),ge=ve};ye(1,.002,0,0),ge=ae(1,.002,1,3),Ft&&ye(.9,.023,.9,3),ye(.69,.022,.69,3),Ft&&ye(.55,.008,.55,3);const pe=At([Et,Tt,D*(Z+.01)],Y,3,Ot+458,Qt+294);for(let Vt=0;Vt<Yt;Vt++)f.push(pe,ge[Vt],ge[(Vt+1)%Yt]);if(!E||Et===ft){const Vt=ae(1.105,.004,0,0,Yt/2+1),ce=ae(1,.003,0,0,Yt/2+1);mt(Vt,ce,D<0)}}}const ot=Bt(.012,-N+.154,N-.175,Z-.048,.31),rt=At([0,.012,0],1053205);for(let D=0;D<8;D++)f.push(rt,At(ot[D],3356476),At(ot[(D+1)%8],3356476))}if(!r.length)return null;const g=new Ee;g.setAttribute("position",new he(r,3)),g.setAttribute("color",new he(a,3)),g.setAttribute("carFinish",new he(s,1));const x=l.texture(n);g.setAttribute("uv",new he(n,2)),g.setIndex(f),g.computeVertexNormals();const d=new Ie(g,new ea({map:x,vertexColors:!0,roughness:.39,side:yn}));return x&&d.material.addEventListener("dispose",()=>x.dispose()),d.material.onBeforeCompile=p=>{p.vertexShader=`attribute float carFinish; varying float vCarFinish;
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
      #include <opaque_fragment>`)},d.name="항공 주차 차량 추정",d.userData.siteBackdrop=!0,d.receiveShadow=!0,d.userData.count=i.length,d.userData.vehicles=i,d}const Se=384;function V0(t,[e,l]){if(!t?.texture?.image||typeof document>"u")return null;const n=document.createElement("canvas"),{west:r,east:a,south:s,north:f}=t;try{n.width=n.height=Se;const i=n.getContext("2d",{willReadFrequently:!0});return i.drawImage(t.texture.image,192+2*(r-e),192+2*(l-f),2*(a-r),2*(f-s)),{rgba:i.getImageData(0,0,Se,Se).data,e,n:l,at(c,u){const h=Math.floor(192+2*(c-e)),m=Math.floor(192+2*(l-u));return h>=0&&m>=0&&h<Se&&m<Se?4*(m*Se+h):-1}}}catch{return null}finally{n.width=n.height=0}}function T0(t,e,[l,n],[r,a]){if(!t||e.width<4.5||e.width>8||e.lanes||e.oneway||e.paintFlow==="one-way"||e.bridge||e.tunnel||e.ramp||!["minor","residential","unclassified","tertiary"].includes(e.roadClass)||e.service||e.tracktype||e.surface&&!["asphalt","concrete","paved"].includes(e.surface)||Ja(e).lanes||e.highway==="living_street"||e.subclass==="living_street")return!1;const s=Math.hypot(r-l,a-n);if(s<9||s>120)return!1;const f=(r-l)/s,i=(a-n)/s,o=t.rgba,c=u=>u<0||o[u+3]<250?-999:Math.min(o[u],o[u+1])-o[u+2];for(const u of[0,.5,-.5]){let h=0;for(let m=0;m<12;m++){const g=s*(m+.5)/12,x=l+g*f-u*i,d=n+g*i+u*f,p=t.at(x,d),v=t.at(x-i,d+f),b=t.at(x+i,d-f),y=c(v),w=c(b);if(p<0||Math.abs(y)>=24||Math.abs(w)>=24)continue;const k=o[p+1]-Math.max(o[v+1],o[b+1]);if(c(p)<80&&k<30)continue;const M=o[p]-o[p+1];M>=0&&M<62&&c(p)>2*M&&c(p)>Math.max(18,Math.max(y,w)+14)&&o[p]>100&&h++}if(h>=9)return!0}return!1}function W0(t,e,l,n,r){if(!t)return[];const a=e.parking||[],s=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(d=>["water","field","wood","park","grass","beach"].includes(d.kind)),...e.forestLots||[]],f=e.full?.roads||e.roads,{rgba:i,e:o,n:c}=t,u=[],h=new Uint8Array(Se*Se);for(let d=0;d<h.length;d++){const p=d*4,v=i[p],b=i[p+1],y=i[p+2];if(i[p+3]!==255)continue;const w=Math.max(v,b,y),k=Math.min(v,b,y);k>165&&w-k<36?h[d]=1:w<65&&w-k<25?h[d]=2:k>=120&&w<178&&w-k<23?h[d]=3:y>90&&y-v>35&&y-b>16?h[d]=4:v>110&&v-b>47&&v-y>36&&(h[d]=5)}const m=new Int32Array(h.length);for(let d=0;d<h.length&&u.length<96;d++){if(!h[d])continue;const p=h[d];h[d]=0,m[0]=d;let v=1;for(let tt=0;tt<v;tt++){const ft=m[tt];for(let vt=0;vt<4;vt++){const wt=ft+(vt===0?1:vt===1?-1:vt===2?Se:-Se);h[wt]===p&&Math.abs(wt%Se-ft%Se)<=1&&(m[v++]=wt,h[wt]=0)}}if(v<15||v>45)continue;let b=0,y=0;for(let tt=0;tt<v;tt++)b+=m[tt]%Se,y+=Math.floor(m[tt]/Se);if(b/=v,y/=v,!m.subarray(0,v).includes(Math.round(y)*Se+Math.round(b)))continue;let w=0,k=0,M=0;for(let tt=0;tt<v;tt++){const ft=m[tt]%Se-b,vt=y-Math.floor(m[tt]/Se);w+=ft*ft,k+=vt*vt,M+=ft*vt}const S=Math.atan2(2*M,w-k)/2,L=Math.cos(S),A=Math.sin(S);let C=0,U=0;for(let tt=0;tt<v;tt++){const ft=m[tt]%Se-b,vt=y-Math.floor(m[tt]/Se);C=Math.max(C,Math.abs(L*ft+A*vt)),U=Math.max(U,Math.abs(L*vt-A*ft))}if(C+=.5,U+=.5,C<2.8||C>5.2||U<1.2||U>2.35||C<1.7*U||v<.58*4*C*U)continue;const z=o+(b+.5-192)/2,F=c-(y+.5-192)/2,j=[z,F],H=Math.hypot(z-o,F-c);if(H>88)continue;const V=a.some(tt=>te(tt,j,!0)===0&&[[-2,-1],[-2,1],[2,-1],[2,1]].every(([ft,vt])=>te(tt,[z+ft*L-vt*A,F+ft*A+vt*L],!0)===0));if(!V){if(a.some(ft=>te(ft,j,!0)<9)||v<.66*4*C*U)continue;let tt=0;for(const ft of[-3,3])for(const vt of[-.8,0,.8]){const wt=t.at(z+ft*L-vt*A,F+ft*A+vt*L),ht=Math.max(i[wt],i[wt+1],i[wt+2]),Pt=Math.min(i[wt],i[wt+1],i[wt+2]);wt>=0&&i[wt+3]===255&&Pt>42&&ht<162&&ht-Pt<30&&tt++}if(tt<4)continue}const E=tt=>Array.from(m.subarray(0,v),ft=>i[4*ft+tt]).sort((ft,vt)=>ft-vt)[v>>1],X=[E(0),E(1),E(2)];if(p!==1){let tt=0;for(const ft of[-1,1])for(const vt of[-1,0,1]){const wt=ft*(U*.5+.55),ht=t.at(z+vt*L-wt*A,F+vt*A+wt*L);if(ht<0||i[ht+3]!==255)continue;const Pt=X[1]-i[ht+1];(p===2?Pt<-34:p===3?Pt>32:Math.max(...X.map((bt,nt)=>Math.abs(bt-i[ht+nt])))>44)&&tt++}if(tt<5)continue}const[_,N]=l(j),[Z,st]=l([z+L,F+A]);Math.abs(_)<n/2+3&&Math.abs(N)<r/2+3||s.some(tt=>tt.points?.length&&te(tt,j,!0)<6.25)||f.some(tt=>te(tt,j,!1)<((tt.width||5)/2+2.5)**2)||u.push({x:_,z:N,c:Z-_,s:st-N,dist:H,mapped:V,roof:X,length:C,width:U,seed:Math.imul(Math.round(z*2),73856093)^Math.imul(Math.round(F*2),19349663)})}const g=[],x=new Set;for(const d of u){let p,v;for(const b of u){if(d.mapped!==b.mapped)continue;const y=b.x-d.x,w=b.z-d.z,k=Math.abs(w*d.c-y*d.s);k<2.1||k>3.8||Math.abs(y*d.c+w*d.s)>1.1||Math.abs(d.c*b.s-d.s*b.c)>.22||(w*d.c-y*d.s<0?p=b:v=b)}(d.mapped&&(p||v)||p&&v)&&(x.add(d),p&&x.add(p),v&&x.add(v))}for(const d of[...x].sort((p,v)=>p.dist-v.dist))if(g.some(p=>Math.abs((p.x-d.x)*d.c+(p.z-d.z)*d.s)<4.7&&Math.abs((p.z-d.z)*d.c-(p.x-d.x)*d.s)<2.1)||g.push(d),g.length===24)break;return g}function G0(t,e,l,n,r){return!n||r||!t.official||t.industrial===!1||t.building||t.holes?.length||t.landmark||t.sign||t.size||t.residential||t.levels||t.housingFloors||t.roofEvidence||t.registryHeight||t.explicitHeight||t.estimated!==!0||t.floors!==1||t.height!==3||t.useGroup&&t.useGroup!=="unknown"||e<240||l<17||e/l<6?0:xr(e,l>=30||e>=420?"warehouse":"factory")}function O0(t,e,l,n,r){const a=(o,c)=>-t(o,c);a.connected=!0;let s=-1/0,f=1/0;for(const o of e)for(let c=0;c<o.length;c++){const u=o.at(c-1),h=o[c];s=Math.max(s,-Yo(a,...u,...h)),r&&(f=Math.min(f,Yo(t,...u,...h)))}const i=r?Math.min(l,Math.max(f+.32,s-n+Math.min(2.4,n*.35))):l;return Math.max(i,s-n+.23)}function Q0(t,e,l){return!t.estimated||t.registryHeight||t.explicitHeight||t.size||t.roofEvidence||t.levels||t.housingFloors||t.residential||t.holes?.length||t.landmark||t.sign||t.industrial===!1||t.building||t.useGroup&&t.useGroup!=="unknown"?e:!t.official&&!t.floors&&l>=4e3&&e===8?xr(l,"warehouse"):t.official?t.floors===2&&e===6&&l>=420?7.5:t.floors!==1||e!==3?e:l<100?4:l<400?5.5:7:e}const le=200;function Z0(t){if(t.length<180||t.length>2800||t.some(d=>d%le===0||d%le===le-1||d<le||d>=le*(le-1)))return null;let e;for(let d=0;d<90;d+=2){const p=d*Math.PI/180,v=Math.cos(p),b=Math.sin(p);let y=1/0,w=-1/0,k=1/0,M=-1/0;for(const C of t){const U=C%le+.5,z=Math.floor(C/le)+.5,F=U*v+z*b,j=z*v-U*b;y=Math.min(y,F),w=Math.max(w,F),k=Math.min(k,j),M=Math.max(M,j)}const S=w-y+1,L=M-k+1,A=S*L;(!e||A<e.area)&&(e={c:v,s:b,w:S,d:L,area:A,u:(y+w)/2,v:(k+M)/2})}if(t.length<e.area*.7||Math.min(e.w,e.d)<9||Math.max(e.w,e.d)>75)return null;const{w:l,d:n,c:r,s:a,u:s,v:f}=e,i=new Uint16Array(Math.ceil(l)),o=new Uint16Array(Math.ceil(n));for(const d of t){const p=d%le+.5,v=Math.floor(d/le)+.5;i[Math.floor(p*r+v*a-s+l/2)]++,o[Math.floor(v*r-p*a-f+n/2)]++}function c(d,p){let v=0,b=d.length;for(;v<b&&d[v]<p*.55;)v++;for(;b>v&&d[b-1]<p*.55;)b--;return[v,b]}const[u,h]=c(i,n),[m,g]=c(o,l);if(h-u<9||g-m<9||(h-u)*(g-m)<170)return null;let x=0;e.u+=(u+h-l)/2,e.v+=(m+g-n)/2,e.w=h-u,e.d=g-m;for(const d of t){const p=d%le+.5,v=Math.floor(d/le)+.5;Math.abs(p*r+v*a-e.u)<=e.w/2&&Math.abs(v*r-p*a-e.v)<=e.d/2&&x++}return x<.89*e.w*e.d||x<.9*t.length?null:e}function q0(t,e=[0,0]){if(t?.length!==4*le*le)return[];const l=new Uint8Array(le*le),n=[];for(let r=0;r<l.length;r++){const a=r*4,s=t[a],f=t[a+1],i=t[a+2];t[a+3]===255&&s>=122&&f>=135&&i>=135&&f>=s-8&&i>=f-12&&i-s<65&&(l[r]=1)}for(let r=0;r<l.length;r++){let g=function(y,w){const[k,M]=m(y,w);if(k<0||M<0||k>=le||M>=le)return NaN;const S=(Math.floor(M)*le+Math.floor(k))*4;return t[S+3]===255?(t[S]+t[S+1]+t[S+2])/3:NaN};if(!l[r])continue;l[r]=0;const a=[r];for(let y=0;y<a.length;y++){const w=a[y];for(const k of[w-le,w+le,w-1,w+1])!l[k]||Math.abs(w%le-k%le)>1||(l[k]=0,a.push(k))}const s=Z0(a);if(!s)continue;const{c:f,s:i,w:o,d:c,u,v:h}=s,m=(y,w)=>[(u+y)*f-(h+w)*i,(u+y)*i+(h+w)*f];let x=0,d=0;for(const y of[-1,1])for(const w of[!0,!1]){let k=0,M=0;for(let S=-5;S<=5;S++){const L=U=>w?g(y*(o/2+U),c*S/13):g(o*S/13,y*(c/2+U)),A=L(-2),C=L(2);A-C>30&&k++,C<90&&A-C>55&&M++}k>=8&&x++,M>=7&&d++}if(x<3||!d)continue;const p=(y,w)=>{const[k,M]=m(y,w);return[e[0]+k-le/2,e[1]+le/2-M]},v=(o-1)/2,b=(c-1)/2;n.push({area:a.length,points:[p(-v,-b),p(v,-b),p(v,b),p(-v,b)],c:f,s:i,l:v,h:b,centre:p(0,0)})}return n}function X0(t,e,l){const n=[],r=[...e.full?.buildings||e.buildings,...e.extra||[],...(e.land||[]).filter(a=>["water","wood","field","park"].includes(a.kind)),...e.parking||[],...e.forestLots||[]];for(const{area:a,points:s,c:f,s:i,l:o,h:c,centre:[u,h]}of t){if(Math.hypot(u-l[0],h-l[1])>85||4*o*c<180||!e.buildings.some(d=>d.industrial===!0&&d.points?.length&&te(d,[u,h],!0)<6400))continue;const m=([d,p])=>[(d-u)*f-(p-h)*i,(d-u)*i+(p-h)*f];if(r.some(d=>d.points?.length&&Xn(d.points.map(m),o*2,c*2))||(e.full?.roads||e.roads).some(d=>{const p=_o(d)+.5;return d.points.some((v,b)=>b&&ta(m(d.points[b-1]),m(v),o+p,c+p))}))continue;const g=Ni(s,[],a);if(g<=3)continue;const x={points:s,building:"factory",industrial:!0,estimated:!0,roofEvidence:!0,height:g,floors:1};if(n.push(x),r.push(x),n.length===3)break}return n}function K0(t,e,l){if(!t?.texture?.image||typeof document>"u"||!e.buildings.some(r=>r.industrial===!0))return[];const n=document.createElement("canvas");try{n.width=n.height=le;const r=n.getContext("2d",{willReadFrequently:!0}),{west:a,north:s,east:f,south:i}=t;r.drawImage(t.texture.image,a-l[0]+le/2,l[1]-s+le/2,f-a,s-i);const o=q0(r.getImageData(0,0,le,le).data,l);return X0(o,e,l)}catch{return[]}finally{n.width=n.height=0}}function Ws(t){const e=t.points.map(n=>n[0]),l=t.points.map(n=>n[1]);return{block:t,x0:Math.min(...e),x1:Math.max(...e),y0:Math.min(...l),y1:Math.max(...l),area:Math.abs(We(t.points))/2}}function Y0(t,e){const l=t.filter(r=>r.publicData&&r.useGroup==="factory"&&r.explicitHeight&&r.height>0&&r.floors>0&&!r.holes?.length&&r.points?.length>=3).map(Ws),n=new Set;if(!l.length)return n;for(const r of t){if(!r.publicData||r.useGroup!=="unknown"||!r.estimated||r.explicitHeight||r.registryHeight||r.landmark||r.sign||r.holes?.length||!r.points||r.points.length<3||r.height!==3*r.floors)continue;const a=Ws(r);if(!(a.area>0))continue;let s=null;for(const f of l){if(r.floors!==f.block.floors||r.height>=f.block.height||a.x1<=f.x0||f.x1<=a.x0||a.y1<=f.y0||f.y1<=a.y0)continue;const i=Math.min(a.area,f.area),o=Math.max(a.area,f.area);if(!(i<.65*o))try{const u=go.intersection([r.points],[f.block.points]).reduce((h,[m,...g])=>h+Math.abs(We(m))/2-g.reduce((x,d)=>x+Math.abs(We(d))/2,0),0);if(u<.85*a.area||u<.65*f.area)continue;if(s){s=null;break}s=f.block}catch{s=null;break}}s&&e(s)&&n.add(r)}return n}function Zr(t,e,l,n=!1){if(t.length!==4||![3,4,5,9,10,11].includes(e))return null;const r=(u,h)=>Math.hypot(u[0]-h[0],u[1]-h[1]),a=t.map((u,h)=>r(u,t[(h+1)%4]));if(Math.min(...a)<3)return null;const s=n&&e===10,f=s?Math.sin(Math.PI/18):.08;for(let u=0;u<4;u++){if(s&&a[u]>1.25*a[(u+2)%4])return null;const[h,m]=t[u],g=t[(u+1)%4],x=t[(u+3)%4];if(Math.abs((g[0]-h)*(x[0]-h)+(g[1]-m)*(x[1]-m))>f*a[u]*a[(u+3)%4])return null}const i=a[0]<a[1]?0:1,o=e===3?1.65:e===9?2.5:e===10?1.35:e===11?2.25:2.8,c=e===3?.21:e===9?.24:e===10?.15:e===11?.14:.075;return{i,rise:Math.min(o,l*(e>=9?.3:.28),a[i]*c)}}function Co(t,e,l){let n=!1;for(let r=0,a=t.length-1;r<t.length;a=r++){const[s,f]=t[r],[i,o]=t[a];f>l!=o>l&&e<(i-s)*(l-f)/(o-f)+s&&(n=!n)}return n}function $0(t,e,l,n){const r=(n?.[0]||0)*255,a=(n?.[1]||0)*255;return[t,Math.max(0,Math.min(255,e-r)),Math.max(0,Math.min(255,l-(r-a)))]}function ka(t){if(!t.length)return 0;const e=t.slice().sort((n,r)=>n-r),l=e.length>>1;return e.length%2?e[l]:(e[l-1]+e[l])/2}function Gs(t){if(t.length<5)return t;const e=t.map(r=>r.l).sort((r,a)=>r-a),l=e[Math.floor(e.length*.2)],n=t.filter(r=>r.l>=l);return n.length>=5?n:t}function Os(t){return new ee().setRGB(ka(t.map(e=>e.r))/255,ka(t.map(e=>e.g))/255,ka(t.map(e=>e.b))/255,"srgb")}function J0(t,e,l,n,r){if(!Co(t,l,n)||e.some(a=>Co(a,l,n)))return 0;if(!(r>0))return 2;for(const[a,s]of[[r,0],[-r,0],[0,r],[0,-r]])if(!Co(t,l+a,n+s)||e.some(f=>Co(f,l+a,n+s)))return 1;return 2}function tu({points:t,holes:e=[]},l,n=[0,0]){let r=1/0,a=-1/0,s=1/0,f=-1/0;for(const[S,L]of t)r=Math.min(r,S),a=Math.max(a,S),s=Math.min(s,L),f=Math.max(f,L);const i=Math.min(Math.max(a-r,0),Math.max(f-s,0)),o=Math.min(1.2,Math.max(.35,i*.12)),c=[],u=[],h=[];let m=0,g=0,x=0,d=0,p=0,v=0,b=0,y=0,w;for(let S=1;S<8;S++)for(let L=1;L<8;L++){const A=r+(a-r)*S/8,C=s+(f-s)*L/8,U=J0(t,e,A,C,o);if(!U)continue;m++;const z=S>=3&&S<=5&&L>=3&&L<=5;z&&g++;const F=l(A,C);if(!F)continue;const[j,H,V]=$0(F[0],F[1],F[2],n),E={r:j,g:H,b:V,l:.2126*j+.7152*H+.0722*V};if(H>j*1.2&&H>V*1.2){z&&x++,d++,p+=j,v+=H,b+=V,y+=j*j+H*H+V*V,h.push(E),ArrayBuffer.isView(F)&&(w??=new Map,w.has(F.buffer)||w.set(F.buffer,new Set),w.get(F.buffer).add(F.byteOffset));continue}(U===2?c:u).push(E)}if(d>=16&&d>=.82*m&&g>=4&&x>=.75*g&&(!w||[...w.values()].some(S=>S.size>=12))){const S=p/d,L=v/d,A=b/d;if(y/d-S*S-L*L-A*A<=432)return Os(Gs(h))}const k=c.length>=5?c:c.concat(u),M=Gs(k);return M.length<5?null:Os(M)}function Qs(t){if(!t)return null;try{return eu(t)}catch{return null}}function eu({texture:t,west:e,east:l,north:n,south:r}){const a=document.createElement("canvas");a.width=a.height=512;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(t.image,0,0,512,512);const f=s.getImageData(0,0,512,512).data;return a.width=a.height=0,(i,o)=>{const c=Math.floor((i-e)*512/(l-e)),u=Math.floor((n-o)*512/(n-r)),h=(c+u*512)*4;return c>=0&&c<512&&u>=0&&u<512&&f[h+3]===255?f.subarray(h,h+3):null}}function nu(t,e,l=[0,0]){let n;if(e){const r=Qs(e.near),a=Qs(e.far);(r||a)&&(n=(s,f)=>r?.(s,f)??a?.(s,f))}for(const r of t){if(r.far)continue;const a=r.mesh.geometry.attributes.color;for(const s of r.parts){if(!s.roof)continue;const{block:f,end:i,original:o}=s.roof,c=n&&tu(f,n,l),u=c?o.clone().lerp(c,.87):o;for(let h=s.start;h<i;h++)a.setXYZ(h,u.r,u.g,u.b)}a.needsUpdate=!0}}function ou([t,e,l,n],r,a,s){const f=(g,x)=>Math.hypot(x[0]-g[0],x[2]-g[2]),i=(f(t,e)+f(n,l))/2,o=Math.min(8,Math.max(1,Math.round(i/7))),c=Math.max(1,Math.round((f(t,n)+f(e,l))/3)),u=8,h=(g,x,d,p,v)=>[g[0]+d*(x[0]-g[0]),g[1]+p,g[2]+d*(x[2]-g[2]),v,d*o,-3,g[6]],m=[];for(let g=0;g<o;g++){const x=(g+.5)/o,d=h(t,e,x,0,0),p=h(n,l,x,0,c);let v,b;for(let y=0;y<=u;y++){const w=(g+y/u)/o,k=r*(1-(2*y/u-1)**2),M=h(t,e,w,k,0),S=h(n,l,w,k,c);y&&(a(v,M,S,b),m.push([v,d,M],[b,S,p])),v=M,b=S}}s(m)}function au(t,e,l,n){const r=[],a=new Set;if(!e?.length)return a;for(const s of t){const f=s.points;if(!s.roofFallback||s.roof!=="flat"||!s.estimated||s.useGroup!=="unknown"||s.registryHeight||s.explicitHeight||s.height>4||f?.length!==4||n?.has(s))continue;const i=Zr(f,Zt.greenhouse,s.height,!0);if(!i)continue;const[o,c]=f[i.i],[u,h]=f[(i.i+1)%4],[m,g]=f[(i.i+3)%4],[x,d]=f[(i.i+2)%4],p=(Math.hypot(u-o,h-c)+Math.hypot(x-m,d-g))/2,v=(m-o+x-u)/2,b=(g-c+d-h)/2,y=Math.hypot(v,b);if(p<4||p>10||y<16||y<2.8*p||l?.some(M=>f.some(S=>te(M,S,!0)===0))||Cr(s,s.height,e)!==Zt.barn)continue;const[w,k]=f.reduce(([M,S],[L,A])=>[M+L/4,S+A/4],[0,0]);r.push({block:s,cx:w,cy:k,w:p,l:y,dx:v/y,dy:b/y})}for(const s of r){let f,i;for(const o of r){if(o===s||Math.abs(s.dx*o.dy-s.dy*o.dx)>.09||Math.abs(o.w-s.w)>.2*s.w||Math.abs(o.l-s.l)>.15*s.l)continue;const c=o.cx-s.cx,u=o.cy-s.cy,h=c*s.dy-u*s.dx,m=Math.abs(h)-(o.w+s.w)/2;m<-.1||m>4||Math.abs(c*s.dx+u*s.dy)>.15*s.l||(h<0?f=o:i=o)}if(f&&i)for(const o of[f,s,i])a.add(o.block)}return a}function su(t,e){let l=1/0,n;for(let r=0;r<t.length;r++){const a=t.at(r-1),s=t[r],f=s[0]-a[0],i=s[1]-a[1],o=Math.hypot(f,i);if(o<3)continue;const c=-i/o,u=f/o,h=(a[0]+s[0])/2,m=(a[1]+s[1])/2,g=x=>{x<l&&(l=x,n={a,b:s,i:r,x:h,z:m,nx:c,nz:u,width:o})};g(200-Math.min(o,100));for(const[x,d,p,v,b]of e){if(Math.abs(h-x)>80+Math.abs(p)||Math.abs(m-d)>80+Math.abs(v))continue;const y=Math.min(1,Math.max(0,((h-x)*p+(m-d)*v)*b)),w=x+y*p-h,k=d+y*v-m,M=Math.hypot(w,k),S=(c*w+u*k)/M;M<70&&S>.45&&g(M+14*(1-S)-Math.min(20,o)*.28)}}return n}function ru(t,e){const l=[];for(const n of t){if(n.tunnel||n.bridge||n.roadClass==="path")continue;const r=n.points.map(e);for(let a=1;a<r.length;a++){const[s,f]=r[a-1],i=r[a][0]-s,o=r[a][1]-f,c=i*i+o*o;if(c>.01&&l.push([s,f,i,o,1/c]),l.length>=1200)return l}}return l}const Fe=[255,255,255],zo=[32,34,39],Zs=[102,46,145],iu=[155,203,58],Fn=[11,66,130],gn=[255,194,23],lu=[0,109,86],La=[203,39,47],cu=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Fe,Zs,1.05,[[0,.16,Zs],[.84,.16,iu]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Fe,1.02,[[0,.1,Fn],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Fe,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,lu],[.67,.26,La]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,zo,gn,1,[[.89,.11,gn]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,gn,Fn,1.08,[[0,.15,Fn],[.85,.15,Fn]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,La,Fe,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,gn,Fe,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Fn,Fe,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,zo,gn,1,[[.86,.14,gn]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Fe,1,[[.88,.12,La]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,zo,gn,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,zo,Fe,1.08,[[.93,.07,gn]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Fe,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Fe,1.12,[[0,.12,gn]],"left"],["bank",/^신한은행/,[18,75,173],Fe,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Fe,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Fe,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Fe,Fn,1,[[0,.085,Fn]],"center"]],qs=t=>"rgb("+t.join(",")+")";function fu(t,e){for(const[l,n,r,a,s,f,i]of cu){if(e!==l&&!(e==="store"&&l==="convenience"))continue;const o=n.exec(t);if(!o)continue;const c=t.slice(o[0].length).trim();if(!(c&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(c)))return{title:o[0],branch:c,board:r,letter:a,height:s,stripes:f,layout:i}}}function uu(t,e,l,n){const{title:r,branch:a,board:s,letter:f,stripes:i,layout:o}=e,c=(x,d,p,v,b)=>{t.fillStyle=qs(x),t.fillRect(d,p,v,b)};c(s,0,0,l,n);for(const[x,d,p]of i)c(p,0,n*x,l,n*d);const u=o==="left",h=o==="plate",m=a?.54:h?.79:.84,g=u?l*.08:a?l*.36:l*.5;h&&c(Fe,.08*l,0,.84*l,n),t.textAlign=u?"left":"center",t.font="bold "+.68*n+"px sans-serif",t.fillStyle=qs(f),t.fillText(r,g,n*.51,l*m),a&&(t.font="bold "+.34*n+"px sans-serif",t.textAlign="right",t.fillText(a,l*.89,n*.54,l*.245))}function Xs(t){return/pharmacy|약국/.test(t)?"#3a1716":/bank|은행/.test(t)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(t)?"#173326":/convenience|supermarket|편의점|마트/.test(t)?"#4a5162":/cafe|restaurant|카페|음식/.test(t)?"#3a2614":"#1c2028"}function hu({a:t,b:e,nx:l,nz:n,height:r,levels:a,base:s=0,owner:f,shops:i,project:o},c){const u=Math.hypot(e[0]-t[0],e[1]-t[1]),h=r/a;if(!Number.isInteger(a)||a<1||!Number.isFinite(h)||h<1.8||!(u>=1))return;const m=new Map;for(const g of i){const{name:x,kind:d,floor:p=1}=g;if(!Number.isInteger(p)||p<1||p>a||typeof x!="string"||!x.trim())continue;m.has(p)||m.set(p,new Map);let v=1/0;if(o&&g.point?.every(Number.isFinite)){const[b,y]=o(g.point);v=(b-t[0])*n-(y-t[1])*l}m.get(p).set(x,{name:x,kind:d,along:v})}for(const[g,x]of m){const d=g>1,p=.86*u/x.size;let v=0;const b=[...x.values()];o&&b.sort((y,w)=>y.along-w.along||y.name.localeCompare(w.name,"ko"));for(const{name:y,kind:w}of b){const k=d?null:fu(y,w),M=d?Math.min(.95,.32*h):Math.max(.8,Math.min(1.2,k?.height??.28*h)),S=s+(d?(g-.46)*h:Math.min(h-.19-M/2,.81*h)),L=.07+.86*(v+++.5)/x.size;c.push({profile:k,owner:f,name:y,kind:w,glass:d,nx:l,nz:n,y:S,h:M,w:p*.96,x:t[0]+(e[0]-t[0])*L+l*.065,z:t[1]+(e[1]-t[1])*L+n*.065})}}}function du(t,{profile:e,name:l,kind:n,glass:r,w:a,h:s},f,i,o,c){if(t.save(),t.translate(f,i),t.scale(o/a,c/s),e){uu(t,e,a,s),t.restore();return}const u=!r&&/pharmacy|약국/.test(n)&&a>2*s?s:0;r||(t.fillStyle=Xs(n),t.fillRect(0,0,a,s),t.fillStyle="#ffffff25",t.fillRect(0,0,a,.06*s),u&&(t.fillStyle="#f6f5f2",t.fillRect(0,0,u,s),t.font="bold "+.75*s+"px sans-serif",t.fillStyle=Xs(n),t.fillText("약",u/2,s/2)));const h=(a-u)*.89,m=(a+u)/2;t.font="bold "+.68*s+"px sans-serif",t.fillStyle="#ffffff",r&&(t.lineWidth=s*.075,t.strokeStyle="#14171d",t.lineJoin="round",t.strokeText(l,m,s/2,h)),t.fillText(l,m,s/2,h),t.restore()}const Po=()=>{};function pu(t,e){if(!globalThis.document||!e?.length)return Po;const l=[];for(const b of e)b.shops?.length&&hu(b,l);if(!l.length)return Po;const n=document.createElement("canvas"),r=Math.ceil(Math.sqrt(l.length/6)),a=Math.ceil(l.length/r),s=Math.min(768,Math.floor(2048/r)),f=Math.min(128,Math.floor(2048/a));if(f<10)return Po;n.width=r*s,n.height=a*f;const i=n.getContext("2d");if(!i)return Po;i.textAlign="center",i.textBaseline="middle";const o=[],c=[],u=[];l.forEach((b,y)=>{const{x:w,y:k,z:M,nx:S,nz:L,w:A,h:C}=b,U=y%r*s+3,z=Math.floor(y/r)*f+3;du(i,b,U,z,s-6,f-6);for(const[j,H]of[[0,0],[1,0],[1,1],[0,1]]){const V=(j-.5)*A;o.push(w+L*V,k+(H-.5)*C,M-S*V),c.push((U+(t.scale.x<0?1-j:j)*(s-6))/n.width,1-(z+(1-H)*(f-6))/n.height)}const F=y*4;u.push(F,F+1,F+2,F,F+2,F+3)});const h=new Ee;h.setAttribute("position",new he(o,3)),h.setAttribute("uv",new he(c,2)),h.setIndex(u);const m=new uo(n);m.colorSpace=mo,m.anisotropy=4;const g=new qa({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),x=new Ie(h,g);x.name="지도 상호 · 간판과 유리 글자",x.userData.siteBackdrop=x.userData.__noGtao=!0,t.add(x);let d=!1;function p(){if(d)return;let b=0;const y=h.index;for(let w=0;w<l.length;w++)l[w].owner?.mesh?.visible!==!1&&(y.array.set(u.slice(w*6,w*6+6),b),b+=6);y.needsUpdate=!0,h.setDrawRange(0,b),x.visible=b>0}p();function v(){d||(d=!0,t.remove(x),h.dispose(),g.dispose(),m.dispose())}return v.sync=p,v}function mu(t,e,l,n,r,a,s){const f=r-l,i=s-n;let[o,c]=t.at(-1);for(const[u,h]of t){const m=u-o,g=h-c,x=f*g-i*m;if(Math.abs(x)>1e-8){const d=((o-l)*g-(c-n)*m)/x;if(d>0&&d<1&&1.2+d*(a-1.2)<e+.25){const p=((o-l)*i-(c-n)*f)/x;if(p>=0&&p<=1)return!0}}o=u,c=h}return!1}function Ks({mesh:t,parts:e},l,n,r,a,s){let f=!1,i=0;for(const h of e){const m=s||!l.some(([g,x])=>h.rings.some(d=>mu(d,h.H,g,x,n,r,a)));m&&i++,h.mesh.visible!==m&&(h.mesh.visible=m,f=!0)}if(!f)return!1;if(t.visible=i>0,!i)return!0;const o=t.geometry;if(i===e.length&&!o.index)return!0;if(!o.index){const h=o.attributes.position.count,m=h<65535?new Uint16Array(h):new Uint32Array(h);o.setIndex(new $n(m,1).setUsage(Fi))}const c=o.index;let u=0;for(const h of e)if(h.mesh.visible)for(let m=h.start;m<h.end;m++)c.array[u++]=m;return c.needsUpdate=!0,o.setDrawRange(0,u),!0}const Ys=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function gu(t){const e=new Map,l=[];function n(r,a,s){const f=r,i=a==="ipark2021";if(e.has(f))return e.get(f);const o=document.createElement("canvas"),c=a==="raemian2021"?384:128;o.width=i?c:512,o.height=i?512:c;const u=o.getContext("2d");if(!u)return;u.translate(o.width/2,o.height/2),i&&u.rotate(Math.PI/2),u.textAlign="center",u.textBaseline="middle",u.fillStyle="#25313a",u.font="bold 91px sans-serif";const h=Math.min(91,91*484/Math.max(1,u.measureText(r).width));u.font="bold "+h+"px sans-serif",u.fillText(r,0,0);const m=new uo(o);m.colorSpace=mo,m.anisotropy=4;const g=new qa({map:m,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(e.set(f,g),Ys.has(a)&&globalThis.Image){const x=new Image;x.onload=()=>{if(!e.has(f))return;const d=a==="ipark2021"?500/x.naturalWidth:1.14,p=x.naturalWidth*d,v=x.naturalHeight*d;if(u.clearRect(-256,-c/2,512,c),u.drawImage(x,-p/2,-v/2,p,v),i){const b=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";g.customProgramCacheKey=()=>b,g.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},g.needsUpdate=!0}g.userData.mark=a,m.needsUpdate=!0,t?.()},x.src=Ys.get(a),g.addEventListener("dispose",()=>{x.onload=null})}return g}return{add(r,a,s,f,i,o,c,u,h){if(!globalThis.document||!s)return;const m=Math.hypot(o,c);if(Ko(m)<6)return;const g=h?.mark,x=n(s,g,h?.inverse);if(!x)return;const d=g==="ipark2021"?4:g==="raemian2021"?.75:.25,p=.5+(h?.stripe??.24)*.5,v=u*(h?.signHeight??.78),b=Math.min(m*(2-2*p-.09),d===4?2.3:g?7.6:9.6,(u-v-.55)*2/d);if(b<=0)return;const y=new Ie(new Kn(b,b*d),x);y.name="단지 외벽 · "+s,y.userData.siteBackdrop=y.userData.__noGtao=!0,y.position.set(f+o*p-c*.07/m,v+(a.base||0),i+c*p+o*.07/m),y.rotation.y=-Math.atan2(c,o),y.scale.x=-1,l.push({owner:a,mesh:y}),r.add(y)},show(r){for(const{mesh:a,owner:s}of l)a.visible=s.mesh.visible;for(const a of e.values())a.opacity=r?.48:.95},dispose(){for(const r of e.values())r.map.dispose(),r.dispose();e.clear()}}}const xu=900,jo=.72,$s=12;function vu(t){const e=t.length,l=t.map(([f,i],o)=>{const[c,u]=t[(o+1)%e],h=Math.hypot(c-f,u-i);return{x:f,z:i,l:h,dx:(c-f)/h,dz:(u-i)/h}});let n=1/0,r=1;const a=[];for(let f=0;f<e;f++){const i=l.at(f-1),o=l[f],c=1+i.dx*o.dx+i.dz*o.dz;if(c<.22)return null;const u=(i.dz+o.dz)/c,h=-(i.dx+o.dx)/c;r=Math.max(r,Math.hypot(u,h)),a.push([u,h]);for(const m of l){if(m===i||m===o)continue;const g=o.x-m.x,x=o.z-m.z,d=Math.max(0,Math.min(m.l,g*m.dx+x*m.dz));n=Math.min(n,Math.hypot(g-d*m.dx,x-d*m.dz))}}const s=Math.min(.26,.41*n/r);return s>=.075?{edges:l,inner:a.map(([f,i],o)=>[l[o].x+s*f,l[o].z+s*i])}:null}function bu(t){const e=t.reduce((s,f)=>s+f.x,0)/t.length,l=t.reduce((s,f)=>s+f.z,0)/t.length;let n=null,r=-1/0;function a(s,f){let i=!1,o=1/0;for(const u of t){const h=s-u.x,m=f-u.z,g=Math.max(0,Math.min(u.l,h*u.dx+m*u.dz));o=Math.min(o,Math.hypot(h-g*u.dx,m-g*u.dz)),u.z>f!=u.z+u.dz*u.l>f&&h<m*u.dx/u.dz&&(i=!i)}const c=Math.min(o,6)-.06*Math.hypot(s-e,f-l);i&&o>4.16&&c>r+1e-6&&(r=c,n=[s,f])}a(e,l);for(const s of t)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function yu({ring:t,H:e,U:l,V:n,shell:r,roof:a,quad:s,budget:f}){const i=t.length,o=2*i;if(i>36||o>f)return null;const c=vu(t);if(!c)return null;const{inner:u,edges:h}=c,m=a.clone().multiplyScalar(.52),g=r.clone().multiplyScalar(1.09),x=([S,L])=>{const A=S-t[0][0],C=L-t[0][1];return[S,e+jo,L,(A*l+C*n)/4,(-A*n+C*l)/4,-1]},d=([S,L],A)=>[S,e+A,L];for(let S=0,L=i-1;S<i;L=S++)s(x(t[L]),x(t[S]),x(u[S]),x(u[L]),g),s(d(u[S],0),d(u[L],0),d(u[L],jo),d(u[S],jo),m);const p={rise:jo,quads:o};if(e<24||f-o<$s)return p;const v=bu(h);if(!v)return p;const b=(S,L,A,C=!1)=>[v[0]+S*l-L*n,e+A,v[1]+S*n+L*l,S/3,L/3,C?-1:0],y=(S,L,A=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,U])=>b(C*(2.45+L),U*(1.65+L),S,A)),w=y(.035,0),k=y(1.93,0),M=y(2.12,.09);s(...y(.035,.29),m);for(let S=0,L=3;S<4;L=S++)s(w[L],w[S],k[S],k[L],r),s(k[L],k[S],M[S],M[L],m);s(...y(2.12,.09,!0),g);for(const S of[-1.68,1.68])s(b(-1.5,S,.93),b(-.1,S,.93),b(-.1,S,1.52),b(-1.5,S,1.52),m);return p.quads+=$s,p}const qr=new Set(["trunk","primary","secondary","tertiary"]),wu=new Set(["minor","residential","unclassified","service"]),Mu=new Set(["minor","residential","unclassified"]),Su=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),ku=new Set(["school","university","college","kindergarten","civic","government","public"]),Lu=new Set(["school","kindergarten","hospital","civic"]),Au=/(?:학교|유치원|어린이집|면사무소|읍사무소|행정복지센터|주민센터|군청|시청|마을회관|경로당|보건소|보건지소|보건진료소)$/u,sa=t=>Array.isArray(t)&&Number.isFinite(t[0])&&Number.isFinite(t[1]),vn=t=>!!t&&t!=="no"&&t!=="0",ra=t=>vn(t.bridge)||vn(t.tunnel)||t.brunnel==="bridge"||t.brunnel==="tunnel"||t.location==="underground"||t.layer!=null&&Number(t.layer)!==0;function Cu(t){const e=qr.has(t.roadClass)&&t.roadClass!=="trunk"||t.roadClass==="trunk"&&!vn(t.motorroad);return(e||wu.has(t.roadClass))&&!vn(t.ramp)&&!vn(t.motorroad)&&!ra(t)&&!/^grade[2-5]$/.test(t.tracktype)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40&&(t.surface==="asphalt"||e&&t.width>=6&&(!t.surface||t.surface==="paved"))}function Js(t){return!t?.roadClass||vn(t.ramp)||vn(t.motorroad)||ra(t)||!(Number.isFinite(t.width)&&t.width>=5.5&&t.width<=40)||!qr.has(t.roadClass)&&!Mu.has(t.roadClass)?!1:Ja(t).centerline}function zu(t){return Su.has(t?.roadClass)&&!vn(t.ramp)&&!vn(t.motorroad)&&!ra(t)&&Number.isFinite(t.width)&&t.width>=3&&t.width<=40}function Pu(t,e){const l=t?.points;if(![1,2,3].includes(t?.kind)||ra(t)||!Array.isArray(l)||l.length<2||l.length>48||!l.every(sa))return;const n=l.map(e),[r,a]=n[0],[s,f]=n.at(-1),i=Math.hypot(s-r,f-a);if(!Number.isFinite(i)||i<2||i>74)return;const o=(s-r)/i,c=(f-a)/i;let u=0;for(const[h,m]of n){const g=(h-r)*o+(m-a)*c;if(g<u-.06||Math.abs((h-r)*c-(m-a)*o)>.62)return;u=g}return{x:r,z:a,dx:o,dz:c,length:i,kind:t.kind,half:t.kind===3?2.5:1.7}}function Oa(t,e,l=Cu){const n=[];for(const r of t.roads){if(!r||!l(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(n.length+r.points.length>6144)return[];if(!r.points.every(sa))continue;const a=r.points.map(e),s=r.width/2,f=Fr(a,s+.45),i=[];let o=0;for(let c=1;c<a.length;c++){const[u,h]=a[c-1],[m,g]=a[c],x=Math.hypot(m-u,g-h);if(!Number.isFinite(x)||x<.01)continue;const d=(m-u)/x,p=(g-h)/x,v={x:u,z:h,dx:d,dz:p,len:x,start:o,r:s,line:r,edges:i,p:f[c-1],q:f[c]};i.push(v),n.push(v),o+=x}}return n}function ju(t,e){const l=[];for(const n of e){const r=n.dz*t.dx-n.dx*t.dz;if(Math.abs(r)<.86)continue;const a=t.x-n.x,s=t.z-n.z,f=(s*t.dx-a*t.dz)/r;if(f<-.001||f>n.len+.001)continue;const i=(s*n.dx-a*n.dz)/r,o=i*Math.abs(r),c=(t.length-i)*Math.abs(r);if(Math.min(o,c)<n.r*.48)continue;const u=n.start+Math.max(0,Math.min(f,n.len));if(l.some(x=>x.e.line===n.line&&Math.abs(x.at-u)<.01))continue;if(l.length>=4)return[];const h=n.r-.42,m=-Math.min(h,(r>0?o:c)-.12),g=Math.min(h,(r>0?c:o)-.12);g-m<2||l.push({e:n,at:u,s:i,lo:m,hi:g,skew:(n.dx*t.dx+n.dz*t.dz)/r})}return l.sort((n,r)=>n.s-r.s),l.some((n,r)=>r&&n.s-l[r-1].s<n.e.r+l[r-1].e.r-.1)?[]:l}function Xr(t,{e,at:l,lo:n,hi:r,skew:a},s,f,i){const o=Math.min(t.half,e.r*.88),c=t.kind===1?[[-o,-o+.14],[o-.14,o]]:t.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],u=t.kind===1?1:Math.max(3,Math.round((r-n)/.92)),h=(r-n)/u,m=t.kind===1?0:.245*h,g=[];let x=1/0,d=-1/0;for(let p=0;p<u;p++){const v=n+p*h+m,b=n+(p+1)*h-m,y=l+(v+b)*a*.5,w=t.kind===1?(b-v)*a*.5:0;for(const[k,M]of c){const S=y+k,L=y+M,A=S-Math.abs(w),C=L+Math.abs(w);if(x=Math.min(x,A),d=Math.max(d,C),A<0||C>e.edges.at(-1).start+e.edges.at(-1).len)return;for(const U of e.edges){if(U.start>=C)break;if(U.start+U.len<=A)continue;if(U.dx*e.dx+U.dz*e.dz<.955||g.length>=i)return;const z=(j,H)=>{const V=Math.min(1,Math.max(0,(j-U.start)/U.len)),E=(U.p?.[0]??U.dz)*(1-V)+(U.q?.[0]??U.dz)*V,X=(U.p?.[1]??-U.dx)*(1-V)+(U.q?.[1]??-U.dx)*V;return[U.x+U.dx*U.len*V+H*E,.132,U.z+U.dz*U.len*V+H*X]},F=[z(S+w,b),z(S-w,v),z(L-w,v),z(L+w,b)];if(![0,2].some(j=>F.every(H=>H[j]>(j===0?s:f)/2+.35)||F.every(H=>H[j]<-(j===0?s:f)/2-.35)))return;g.push(F)}}}return g.length?{pieces:g,start:x,end:d}:null}function Aa(t,e,l){const n=Math.max(0,Math.min(t.len,(e-t.x)*t.dx+(l-t.z)*t.dz));return(t.x+t.dx*n-e)**2+(t.z+t.dz*n-l)**2}function tr(t,e){if(!Array.isArray(t)||t.length<3||!t.every(sa))return null;let l=0,n=0;for(const r of t){const[a,s]=e(r);l+=a,n+=s}return[l/t.length,n/t.length]}function Uu(t,e,l,n,r,a,s,f,i){const o=Oa(t,e,Js);if(!o.length||s.length>=f)return;const c=Oa(t,e,zu),u=new Map;for(const v of o)u.has(v.line)||u.set(v.line,{line:v.line,edges:v.edges,total:v.edges.at(-1).start+v.edges.at(-1).len});const h=[...u.values()];function m(v,b,y){if(s.length>=f||b<2.4||b>v.total-2.4)return!1;const w=r.get(v.line)||[];if(w.some(([N,Z])=>b>N-y&&b<Z+y))return!1;const k=v.edges.find(N=>b>=N.start&&b<=N.start+N.len);if(!k||k.r<2.75)return!1;const M=b-k.start,S=k.x+k.dx*M,L=k.z+k.dz*M;if(i.some(N=>{const Z=Math.hypot(N[0]-S,N[1]-L),st=N.length>=4?Math.abs(N[2]*k.dx+N[3]*k.dz)>.7:!0;return Z<(st?10.5:4.8)}))return!1;const A=-k.dz,C=k.dx,U=k.r+1.2,z=S-A*U,F=L-C*U,j=S+A*U,H=L+C*U;if(ta([z,F],[j,H],l/2+.45,n/2+.45))return!1;for(const N of c){if(N.line===v.line)continue;const Z=(N.r+1.05)**2;if(Aa(N,S,L)<Z||Aa(N,S-A*(k.r*.7),L-C*(k.r*.7))<Z||Aa(N,S+A*(k.r*.7),L+C*(k.r*.7))<Z)return!1}const V={x:z,z:F,dx:A,dz:C,length:U*2,kind:2,half:1.65},E=k.r-.42;if(E*2<2)return!1;const X={e:k,at:b,s:U,lo:-E,hi:E,skew:0},_=Xr(V,X,l,n,f-s.length);return!_||w.some(([N,Z])=>N<_.end+.1&&Z>_.start-.1)?!1:(w.push([_.start-.1,_.end+.1]),r.set(v.line,w),i.push([S,L,k.dx,k.dz]),a&&Mr(a,V,X),s.push(..._.pieces),!0)}function g(v,b,y){let w=1/0,k=0;for(const M of v.edges){const S=Math.max(0,Math.min(M.len,(b-M.x)*M.dx+(y-M.z)*M.dz)),L=(M.x+M.dx*S-b)**2+(M.z+M.dz*S-y)**2;L<w&&(w=L,k=M.start+S)}return{dist:Math.sqrt(w),station:k}}const x=[];for(const v of[...t.buildings||[],...t.extra||[]]){if(!ku.has(v?.building))continue;const b=tr(v.points,e);b&&x.push(b)}for(const v of t.places||[])sa(v?.point)&&(v.category?Lu.has(v.category):Au.test(String(v.name||"").trim()))&&x.push(e(v.point));x.sort((v,b)=>v[0]*v[0]+v[1]*v[1]-b[0]*b[0]-b[1]*b[1]);for(const[v,b]of x){if(s.length>=f)break;let y=null,w=null;for(const k of h){const M=g(k,v,b);M.dist<=48&&(!w||M.dist<w.dist)&&(y=k,w=M)}if(y){for(const k of[0,-5.5,5.5,-11,11])if(m(y,w.station+k,26))break}}const d=[];for(const v of h)for(const b of v.edges)for(const y of c){if(y.line===v.line||!Js(y.line))continue;const w=b.dx*y.dz-b.dz*y.dx,k=Math.abs(w);if(k<.34)continue;const M=y.x-b.x,S=y.z-b.z,L=(M*y.dz-S*y.dx)/w,A=(M*b.dz-S*b.dx)/w;if(L<-y.r*.85||L>b.len+y.r*.85||A<-b.r*.85||A>y.len+b.r*.85)continue;const C=b.start+Math.max(0,Math.min(b.len,L)),U=b.x+b.dx*Math.max(0,Math.min(b.len,L)),z=b.z+b.dz*Math.max(0,Math.min(b.len,L));if(d.some(_=>_.chain===v&&Math.abs(_.at-C)<22))continue;const F=Math.abs(b.dx*y.dx+b.dz*y.dz),j=(y.r+b.r*F)/k+3.4,H=y.start+A,V=y.edges.at(-1).start+y.edges.at(-1).len-H,E=H>b.r+8&&V>b.r+8&&y.edges.every(_=>_.start+_.len<=H-b.r-8||_.start>=H+b.r+8||y.dx*_.dx+y.dz*_.dz>.995),X=b.r>=4.25&&y.r>=3.75&&C>j+8&&v.total-C>j+8&&E;d.push({chain:v,at:C,ix:U,iz:z,setback:j,fourWay:X,d2:U*U+z*z})}d.sort((v,b)=>v.d2-b.d2);for(const v of d){if(s.length>=f)break;const b=[v.at-v.setback,v.at+v.setback].map(w=>{const k=v.chain.edges.find(L=>w>=L.start&&w<=L.start+L.len),M=k?k.x+k.dx*(w-k.start):v.ix,S=k?k.z+k.dz*(w-k.start):v.iz;return{st:w,d2:M*M+S*S}}).sort((w,k)=>w.d2-k.d2);let y=0;for(const{st:w}of b)if(m(v.chain,w,24)&&(y++,!v.fourWay||y>=2))break}const p=[];for(const v of t.buildings||[]){if(!v||v.industrial)continue;const b=tr(v.points,e);b&&h.some(y=>g(y,b[0],b[1]).dist<=45)&&p.push(b)}if(p.length>=5){const v=new Uint8Array(p.length),b=[];for(let y=0;y<p.length;y++){if(v[y])continue;const w=[p[y]];v[y]=1;for(let k=y+1;k<p.length;k++)!v[k]&&Math.hypot(p[k][0]-p[y][0],p[k][1]-p[y][1])<=38&&(v[k]=1,w.push(p[k]));if(w.length>=5){const k=w.reduce((S,L)=>S+L[0],0)/w.length,M=w.reduce((S,L)=>S+L[1],0)/w.length;b.push([k,M])}}b.sort((y,w)=>y[0]*y[0]+y[1]*y[1]-w[0]*w[0]-w[1]*w[1]);for(const[y,w]of b){if(s.length>=f)break;let k=null,M=null;for(const S of h){const L=g(S,y,w);L.dist<=45&&(!M||L.dist<M.dist)&&(k=S,M=L)}if(k){for(const S of[0,-6,6,-12,12])if(m(k,M.station+S,38))break}}}}function Fu(t,e,l,n,r=new Map,a){if(!t?.roads?.length)return[];const s=globalThis.window?.__neoMemTier?176:416,f=[],i=new Map,o=[];if(Array.isArray(t.crossings)&&t.crossings.length){const c=Oa(t,e);if(c.length){let u=18e4;const h=new Map;for(const g of t.crossings){const x=Pu(g,e);if(!x)continue;const d=x.x+x.dx*x.length,p=x.z+x.dz*x.length;if(ta([x.x,x.z],[d,p],l/2+.35,n/2+.35))continue;const v=[x.x.toFixed(3)+","+x.z.toFixed(3),d.toFixed(3)+","+p.toFixed(3)].sort().join("/");(h.get(v)?.kind??0)>=x.kind||(x.distance=Math.hypot(x.x+d,x.z+p)/2,h.set(v,x))}const m=[...h.values()].sort((g,x)=>g.distance-x.distance||x.kind-g.kind);for(const g of m.slice(0,192)){if((u-=c.length)<0||f.length>=s)break;for(const x of ju(g,c)){const d=x.e.line,p=i.get(d)||[];if((u-=x.e.edges.length*(g.kind===1?2:Math.ceil(x.e.r*2.3)*(g.kind===3?2:1)))<0)break;const v=Xr(g,x,l,n,s-f.length);if(!v||p.some(([y,w])=>y<v.end+.1&&w>v.start-.1))continue;p.push([v.start-.1,v.end+.1]),i.set(d,p);const b=x.at-x.e.start;o.push([x.e.x+x.e.dx*b,x.e.z+x.e.dz*b,x.e.dx,x.e.dz]),a&&Mr(a,g,x),f.push(...v.pieces)}}}}Uu(t,e,l,n,i,a,f,s,o);for(const[c,u]of i)r.set(c,[...r.get(c)||[],...u].sort((h,m)=>h[0]-m[0]));return f}const Ru=new ee(5398890),Iu=new ee(12502728),Ca=new ee(3752776),Uo=.12,Wn=.24,Fo=.31;function Bu(t,e,l,n,r,a=Ru){const s=[];for(const[h,m]of t){const g=s.at(-1);if(!g){s.push({x:h,z:m,along:0});continue}const x=h-g.x,d=m-g.z,p=Math.hypot(x,d);p<.01||(g.n=[d/p,-x/p],s.push({x:h,z:m,along:g.along+p}))}if(s.length<2)return;const f=s.at(-1).along,i=Math.min(1.5,f/3),o=[],c=[],u=e+.45;for(let h=0;h<s.length;h++){const m=s[h],g=s[h-1]?.n||m.n,x=m.n||g,d=g[0]*x[0]+g[1]*x[1];m.nx=d<-.5?x[0]:(g[0]+x[0])/(1+d),m.nz=d<-.5?x[1]:(g[1]+x[1])/(1+d),o.push([m.x-m.nx*e,m.z-m.nz*e]),c.push([m.x+m.nx*e,m.z+m.nz*e])}r.push({pts:o.concat(c.reverse()),H:Wn});for(let h=1;h<s.length;h++){const m=s[h-1],g=s[h],x=g.along-m.along,d=(v,b,y,w=0,k=0)=>{const M=(v-m.along)/x,S=Math.max(0,Math.min(1,v/i,(f-v)/i));return[m.x+(g.x-m.x)*M+b*(m.nx+(g.nx-m.nx)*M),y===0?0:Uo+(y-Uo)*S,m.z+(g.z-m.z)*M+b*(m.nz+(g.nz-m.nz)*M),b,v,w,k]},p=v=>n(d(v,-u,Uo),d(v,u,Uo),d(v,u,0),d(v,-u,0),Ca);h===1&&p(0),h===s.length-1&&p(f);for(const[v,b,y]of Ur(l,m.along,x)){let w=m.along+v*x;const k=m.along+b*x;for(const M of[i,f-i,k])if(!(M<=w||M>k)){n(d(w,e,Wn,e,y),d(w,-e,Wn,e,y),d(M,-e,Wn,e,y),d(M,e,Wn,e,y),a);for(const S of[-1,1]){const L=(A,C,U,z,F)=>n(d(w,A*S,C),d(M,A*S,C),d(M,U*S,z),d(w,U*S,z),F);L(e,Wn,e+.12,Fo,Ca),L(e+.12,Fo,u,Fo,Iu),L(u,Fo,u,0,Ca)}w=M}}}}const Du=`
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
`;function Eu(){const t=new In({side:yn}),e={value:0},l={value:0};return t.customProgramCacheKey=()=>"site-street-edge-9",t.userData.weather=n=>{e.value=+(n==="rain"),l.value=+(n==="snow")},t.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:e,edgeSnow:l}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Du)},t}function er(t,e,l){if(!t.length)return null;const n=[],r=[];let a=0,s=0;function f(h,m,g){for(const x of[h,m,g])n.push(x[0],x[1],x[2]),r.push(x[3],x[4],x[5],x[6])}function i(h,m,g,x){f(h,m,g),f(g,x,h)}const o=e([0,0]);for(const{a:h,b:m,width:g,kind:x,height:d,agri:p,stone:v,residential:b,dropA:y,dropB:w,side:k,normalA:M,normalB:S,bands:L,backLimit:A}of t){let ft=function(nt,Mt,G,xt,et,Ft){const At=Gt=>[[-G,xt],[-G,et],[G,et],[G,xt]].map(([Ot,Qt])=>{const Rt=tt(Gt,Ot,Qt);return Rt[6]=Ft,Rt}),It=At(nt),Bt=At(Mt);for(let Gt=0;Gt<4;Gt++){const Ot=(Gt+1)%4;i(It[Gt],It[Ot],Bt[Ot],Bt[Gt])}i(...It),i(...Bt.reverse())},bt=function(nt){X?X!==2&&i(...nt):(i(nt[0],nt[1],nt[3],nt[6]),f(nt[1],nt[2],nt[3]),i(nt[3],nt[4],nt[5],nt[6]))};const[C,U]=e(h),[z,F]=e(m),j=Math.hypot(z-C,F-U),H=(z-C)/j,V=(F-U)/j,E=g*.5,X=x==="retaining"&&v?10:{walk:0,wall:1,fence:2,hedge:3,block:4,retaining:8,guardrail:7}[x],_=X===2?p?-(d??1.5):d??1.31:E,N=nt=>{if(!nt)return[-V,H];const Mt=e(nt);return[Mt[0]-o[0],Mt[1]-o[1]]},Z=N(M),st=N(S),tt=(nt,Mt,G)=>{const xt=nt/j,et=Z[0]*(1-xt)+st[0]*xt,Ft=Z[1]*(1-xt)+st[1]*xt;return[C+H*nt+et*Mt,G,U+V*nt+Ft*Mt,nt,X?G:Mt*k,_,X]};if(X?s+=j:a+=j,x==="guardrail"){const nt=Math.max(1,Math.ceil(j/5));for(let Mt=0;Mt<nt;Mt++)ft(j*Mt/nt,j*(Mt+1)/nt,.065,.45,.77,7);for(let Mt=.2;Mt<j;Mt+=2.5)ft(Math.max(0,Mt-.065),Math.min(j,Mt+.065),.055,-.35,.83,7);continue}if(x==="retaining"){const nt=d??2,Mt=l?Math.min(1.65,Math.max(1.05,nt*.45)):nt,G=l?-1.25:-.45,xt=Math.max(1,Math.ceil(j/4));for(let et=0;et<xt;et++){const Ft=j*et/xt,At=j*(et+1)/xt;if(v){ft(Ft,At,.24,G,Mt,10);continue}ft(Ft,At,.15,G,Mt,8),ft(Ft,At,.175,Mt,Mt+.08,9)}continue}if(x==="block"){const nt=d??1.18;if(ft(0,j,.105,0,nt,4),ft(0,j,.125,nt,nt+.06,6),nt>=1.3&&j>=2.4){const Mt=Math.max(1,Math.round(j/3.2));for(let G=0;G<=Mt;G++){const xt=.18+(j-.36)*G/Mt;ft(xt-.16,xt+.16,.16,0,nt+.12,5),ft(xt-.19,xt+.19,.19,nt+.12,nt+.18,6)}}continue}if(b){const nt=x==="hedge",Mt=d!=null?d-.085:nt?1.1:x==="wall"?1.44:1.03;if(ft(0,j,nt?.23:.135,0,Mt,4),ft(0,j,nt?.27:.175,Mt,Mt+.085,6),d==null&&j>=.5){const G=Math.max(1,Math.round((j-.5)/4.2));for(let xt=0;xt<=G;xt++){const et=.25+(j-.5)*xt/G;if(xt&&j<1.05)break;ft(et-.206,et+.206,.206,0,Mt+.24,5),ft(et-.245,et+.245,.245,Mt+.24,Mt+.34,6)}}if(!nt)continue}const vt=L?.length?Wl(L,j):null,wt=nt=>{const Mt=x==="hedge",G=x==="fence",xt=Math.min(1,y?nt:1,w?j-nt:1);if(!X){const Bt=vt?.depth(nt)??0,Gt=A??E,Ot=Math.min(xt,1-Bt),Qt=.126+.144*Ot,Rt=[tt(nt,(-E-.15)*k,.06),tt(nt,(-E-.15)*k,Qt-.022),tt(nt,(-E-.127)*k,Qt),tt(nt,(-E-.025)*k,Qt),tt(nt,-E*k,.126+.124*Ot),tt(nt,Gt*k,.126+.124*xt),tt(nt,Gt*k,.06)];if(Bt)for(const Xt of Rt)Xt[6]=-Bt;return Rt}const et=Mt?(b?1.49:.94)+.055*Math.sin((C+U+nt)*1.7):d??1.31,Ft=Mt?(b?.22:E)*(.81+.07*Math.sin(C+3*nt+U)):E;if(G)return[tt(nt,0,0),tt(nt,0,et)];const At=b?1.185:0,It=b?.2:E;return[tt(nt,-It,At),tt(nt,-Ft,et),tt(nt,Ft,et),tt(nt,It,At)]},ht=[0];if(x==="hedge")for(let nt=1.6;nt<j-.25;nt+=1.6)ht.push(nt);if(!X){const nt=Math.min(1,j/2);y&&ht.push(nt),w&&j-nt>ht.at(-1)&&ht.push(j-nt)}if(vt){ht.push(...vt.rows),ht.sort((nt,Mt)=>nt-Mt);for(let nt=ht.length-1;nt>0;nt--)ht[nt]-ht[nt-1]<.001&&ht.splice(nt,1)}ht.push(j);let Pt=wt(0);M||bt(Pt);for(const nt of ht.slice(1)){const Mt=wt(nt);for(let G=1;G<Mt.length;G++)i(Pt[G-1],Pt[G],Mt[G],Mt[G-1]);Pt=Mt}S||bt(Pt)}const c=new Ee;c.setAttribute("position",new he(n,3)),c.setAttribute("edge",new he(r,4)),l?$o(c,l):c.computeVertexNormals();const u=new Ie(c,Eu());return u.name="지도 보도와 단지 경계",Object.assign(u.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),u.receiveShadow=!0,u}function Hu(t,e,l,n,r,a){const s=t.flat(),f=new Map,i=u=>[...s[u],0];function o(u,h){const m=Math.min(u,h)*s.length+Math.max(u,h);if(f.has(m))return f.get(m);const g=s[u].map((p,v)=>(p+s[h][v])/2);let x=1/0;for(const p of t)x=Math.min(x,Pa(p,g,!0).min);const d=[...g,Math.sqrt(x)];return f.set(m,d),d}function c(u,h,m){for(const[g,x,d]of[u,h,m])n.push(g,l,x),r.push(.105,.109,.102),a.push(d)}for(const[u,h,m]of e){if(s.length>192){c([...s[u],.4],[...s[m],.4],[...s[h],.4]);continue}const g=o(u,m),x=o(m,h),d=o(h,u);c(i(u),g,d),c(g,i(m),x),c(d,x,i(h)),c(g,x,d)}}function Nu(t,e){t.geometry.setAttribute("bankDistance",new he(e,1)),t.material.onBeforeCompile=l=>{l.vertexShader=`attribute float bankDistance; varying vec3 creek;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
creek=vec3(position.xz,bankDistance);`),l.fragmentShader=`varying vec3 creek;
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
      `+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
roughnessFactor=mix(.56,.96,bank);`)}}const Sn=.06,nr={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},_u={beach:Sn+.001,estate:Sn-.02,field:Sn-.002,grass:Sn,park:Sn+.002,wood:Sn+.004,water:Sn+.006};function Jo([t,e],l){let n=!1;for(let r=0,a=l.length-1;r<l.length;a=r++){const[s,f]=l[a],[i,o]=l[r];f>e!=o>e&&t<s+(i-s)*(e-f)/(o-f)&&(n=!n)}return n}function Zn([t,e],l,n,r=!0){for(let a=r?0:1,s=r?l.length-1:0;a<l.length;s=a++){const[f,i]=l[s],o=l[a][0]-f,c=l[a][1]-i,u=Math.max(0,Math.min(1,((t-f)*o+(e-i)*c)/(o*o+c*c||1)));if((t-f-o*u)**2+(e-i-c*u)**2<n*n)return!0}return!1}function Ro(t,{points:e,holes:l},n){return Zn(t,e,n)||Jo(t,e)&&!l?.some(r=>r?.length>=3&&Jo(t,r)&&!Zn(t,r,n))}function Io(t,e,l,n,r,a){if(!l.length)return;const s=new Ee;s.setAttribute("position",new he(l,3)),s.setAttribute("color",new he(n,3)),s.computeVertexNormals();const f=new ea({vertexColors:!0,roughness:r,side:yn}),i=new Ie(s,f);i.name=e,i.userData.siteBackdrop=i.userData.__noGtao=!0,i.receiveShadow=!0,t.add(i)}function Vu(t){const e=t.filter(r=>r.kind==="park"&&r.points?.length);if(e.length<2||e.length>32)return e;const l=e.map(r=>tn(r,a=>a,2048)?.rings).filter(Boolean);if(l.length<2||l.flat(2).length>4096)return e;const n=r=>Math.round(r*1e6)/1e6;try{return go.union(...l.map(r=>r.map(a=>a.map(([s,f])=>[n(s),n(f)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return e}}function Kr([t]){const e=t.map(n=>n[0]),l=t.map(n=>n[1]);return[Math.min(...e),Math.min(...l),Math.max(...e),Math.max(...l)]}function Tu(t,e){const[l,n,r,a]=Kr(t.rings),s=e.filter(({box:[f,i,o,c]})=>f<r&&i<a&&o>l&&c>n);if(!s.length)return[t];try{return go.difference(t.rings,...s.map(f=>f.rings)).map(([f,...i])=>tn({points:f,holes:i},o=>o,8192)).filter(Boolean)}catch{return[t]}}function Wu(t,e,l,n){const{rings:r}=t;if(!Xn(r[0],l,n,r.slice(1)))return[t];if(e!=="ocean"&&e!=="beach"&&e!=="park"&&e!=="field"&&e!=="wood"&&e!=="estate")return[];const a=l/2+.4,s=n/2+.4;try{return go.difference(r,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([i,...o])=>tn({points:i,holes:o},c=>c,2048)).filter(Boolean)}catch{return[]}}const Ln=t=>{const e=Math.sin(t*23.121)*43151.341;return e-Math.floor(e)};function*Gu(t,e,l=!1){const n=t.points.map(c=>c[0]),r=t.points.map(c=>c[1]),a=l&&t.kind==="wood"?6.5:9,s=a*.22,f=Math.max(...n),i=Math.max(...r),o=[];for(let c=Math.floor(Math.min(...n)/a)*a;c<=f;c+=a)for(let u=Math.floor(Math.min(...r)/a)*a;u<=i;u+=a){const h=Math.round(c*487+u),m=[c+Ln(h)*2*s-s,u+Ln(h+1)*2*s-s];t.kind==="park"||t.kind==="wood"||t.kind==="estate"?o.push({seed:h,p:m,d:(m[0]-e[0])**2+(m[1]-e[1])**2}):yield{seed:h,p:m}}if(t.kind==="wood")yield*o.sort((c,u)=>Ln(c.seed+31)-Ln(u.seed+31));else if(t.kind==="estate"){for(const c of o)c.rank=Math.sqrt(c.d)+Ln(c.seed+15)*83;yield*o.sort((c,u)=>c.rank-u.rank)}else yield*o.sort((c,u)=>c.d-u.d)}function Ou({data:t,edges:e=[],bearing:l=0,offset:n=[0,0],w:r,d:a,shore:s,level:f,continuous:i=!1}){const o=new Yn;o.name="현장 수면·녹지",o.userData.siteBackdrop=!0;const c=(t.forestLots||[]).filter(G=>G?.points?.length);if(!t?.land?.length&&!t?.estates?.length&&!c.length)return o;const u=G=>bn(G,l,n),h=[],m=[],g=[],x=[],d=[],p=[],v=[],b=[],y=[],w=[],k=[],M=[],S=[],L=[],A=l*Math.PI/180,C=Math.cos(A),U=Math.sin(A),z=[],F=(t.full?.land||t.land||[]).filter(G=>G.kind==="water"&&G.points?.length),j=Vu(t.land||[]).sort((G,xt)=>te(G,n,!0)-te(xt,n,!0)),H=(t.estates||[]).filter(G=>G.points.length<=512).sort((G,xt)=>te(G,n,!0)-te(xt,n,!0)).slice(0,20).map(G=>({...G,kind:"estate"})),V=(t.land||[]).filter(G=>G.kind==="field"&&G.points?.length).map(G=>tn(G,u,2048)).filter(Boolean).map(({rings:G})=>({rings:G,box:Kr(G)}));for(const G of[...j,...(t.land||[]).filter(xt=>xt.kind!=="park"),...H]){if(s&&G.kind==="beach"||!Object.hasOwn(nr,G.kind)||!G.points?.length)continue;const xt=tn(G,u,2048);if(!xt)continue;const et=G.kind==="water"&&G.ocean===!0;let Ft=Wu(xt,et?"ocean":G.kind,r,a);if(et&&v.push(G),i&&G.kind==="wood"&&t.coverGrid?.some(Ot=>G.points.every(([Qt,Rt])=>Qt>=Ot.west-.01&&Qt<=Ot.east+.01&&Rt>=Ot.south-.01&&Rt<=Ot.north+.01))){Ft.length&&z.push(G);continue}if(G.kind==="wood"&&V.length&&(Ft=Ft.flatMap(Ot=>Tu(Ot,V))),!Ft.length)continue;const At=G.kind==="water",It=new ee(G.jimok==="답"?9672540:G.jimok==="과"?9279574:nr[G.kind]),Bt=_u[G.kind]+(G.kind==="field"&&G.jimok?.003:0),Gt=G.kind==="field"?G.rowNormal??pr(G.points):null;for(const{rings:Ot,faces:Qt}of Ft){if(At&&G.channel){Hu(Ot,Qt,Bt,M,S,L);continue}const Rt=Ot.flat();for(const[Xt,Jt,Nt]of Qt)for(const q of[Xt,Nt,Jt]){const[pt,Ct]=Rt[q];if(et){d.push(pt,Bt,Ct),p.push(n[0]-C*pt-U*Ct,n[1]+U*pt-C*Ct);continue}if(G.kind==="beach"){g.push(pt,Bt,Ct),x.push(It.r,It.g,It.b);continue}if(!At){const dt=n[0]-C*pt-U*Ct,it=n[1]+U*pt-C*Ct;m.push(dt,it,G.kind==="estate"?-1:Gt?G.jimok==="답"?3:G.jimok==="과"?4:2:G.kind==="wood"?1:0),h.push(Gt?dt*Gt[0]+it*Gt[1]:0)}(At?w:b).push(pt,Bt,Ct),(At?k:y).push(It.r,It.g,It.b)}}(G.kind==="wood"||G.kind==="park"||G.kind==="estate")&&z.push(G)}for(const G of c)z.push(G);const E=()=>{Io(o,"지도 녹지",b,y,.96);const G=o.getObjectByName("지도 녹지");return G&&G.geometry.setAttribute("cover",new he(m,3)),G&&G.geometry.setAttribute("rowPhase",new he(h,1)),_r(o,G)};if(Io(o,"지도 수면",w,k,.34),Io(o,"지도 수로",M,S,.56),M.length&&Nu(o.children.at(-1),L),g.length){Io(o,"지도 해변",g,x,1);const G=o.children.at(-1).material;G.onBeforeCompile=xt=>{xt.vertexShader=`varying vec2 sandPoint;
`+xt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),xt.fragmentShader=`varying vec2 sandPoint;
`+xt.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(d.length){const G=new Ee;G.setAttribute("position",new he(d,3)),G.setAttribute("uv",new he(p,2));const xt=new Ie(G,_i(o,v,s));xt.name="지도 바다 · 해안선",xt.userData.siteBackdrop=xt.userData.__noGtao=!0,o.add(xt)}if(!z.length)return E(),o;const X=new Set,_=Na(),N=Na(),Z=t.full||t,st=e.map(G=>({points:[G.a,G.b],radius:G.width/2})),tt=(t.buildings||[]).filter(G=>G.residential&&G.sign&&G.height>=18),ft=[...Z.buildings||[],...t.extra||[]],vt=(Z.land||[]).filter(G=>G.points?.length),wt=[...new Set([...vt,...t.land||[]])].filter(G=>G.kind==="field"&&G.points?.length);let ht=0;const Pt=!!(i||c.length),bt=Pt?220:96;let nt=z.filter(G=>G.kind==="wood").length;for(const G of z){const xt=G.kind==="estate",et=G.kind==="park",Ft=et?48:xt?96:bt;let At=Ft;if(G.kind==="wood"&&(At=X.size+Math.ceil((Ft-X.size)/Math.max(1,nt)),nt--),!(X.size>=At))for(const{p:It,seed:Bt}of Gu(G,n,Pt)){if(X.size>=At)break;const Gt=et?1.68+Ln(Bt+2)*1.2:xt?1.72+Ln(Bt+2)*1.28:1.8+Ln(Bt+2)*1.55;if(xt){if(ht>=48)break;if(!tt.some(Rt=>{const Xt=te(Rt,It,!0);return Xt>16&&Xt<361})||vt.some(Rt=>Ro(It,Rt,Gt)))continue}if(X.has(Bt)||!Jo(It,G.points)||Zn(It,G.points,Gt)||G.holes?.some(Rt=>Jo(It,Rt)||Zn(It,Rt,Gt))||wt.some(Rt=>Ro(It,Rt,Gt))||F.some(Rt=>Ro(It,Rt,Gt))||ft.some(Rt=>Ro(It,Rt,Gt))||st.some(Rt=>Zn(It,Rt.points,Rt.radius+(xt?Gt:.4),!1))||Z.roads?.some(Rt=>Zn(It,Rt.points,Gt+(Rt.width||5)/2+.5,!1)))continue;const[Ot,Qt]=u(It);if(!(Math.abs(Ot)<r/2+Gt+1&&Math.abs(Qt)<a/2+Gt+1)){if(X.add(Bt),xt){ht++;const[Rt,Xt]=It,Jt=(Nt,q)=>{const pt=Rt+q*Gt*Math.cos(Nt),Ct=Xt+q*Gt*Math.sin(Nt),[dt,it]=u([pt,Ct]);b.push(dt,Sn-.008,it),y.push(.14,.21,.075),m.push(pt,Ct,-2-q),h.push(0)};for(let Nt=0;Nt<10;Nt++)Jt(0,0),Jt((Nt+1)*Math.PI/5,1),Jt(Nt*Math.PI/5,1)}kc(et||i&&!xt?_:N,Ot,Qt,Gt,Bt,l*Math.PI/180,G.kind==="wood",f?.(Ot,Qt)??0)}}}const Mt=E();return _a(o,"공원 조경 · 위치 추정",_,Mt),_a(o,"수림 표현 · 위치 추정",N,Mt),o}const Qu=.076;function Zu(t){let e=0,l=1,n=0;for(let r=0,a=t.length-1;r<t.length;a=r++){const s=t[r][0]-t[a][0],f=t[r][1]-t[a][1],i=Math.hypot(s,f);if(i>e){e=i;const o=s<0||s===0&&f<0?-1:1;l=s*o/i,n=f*o/i}}return[l,n]}function Qa(t){let e=1/0,l=1/0,n=-1/0,r=-1/0;for(const[a,s]of t)e=Math.min(e,a),n=Math.max(n,a),l=Math.min(l,s),r=Math.max(r,s);return[e,l,n,r]}function qu(t,e,l,n,r){const{rings:a}=t,[s,f,i,o]=Qa(a[0]),c=[];if(e>0&&l>0&&Xn(a[0],e,l,a.slice(1))){const u=e/2+.4,h=l/2+.4;c.push([[[-u,-h],[u,-h],[u,h],[-u,h]]])}for(const u of n)u.r<=s||u.l>=i||u.t<=f||u.b>=o||c.push(u.rings);for(const u of r)u.r<=s||u.l>=i||u.t<=f||u.b>=o||c.push(u.rings);if(!c.length)return[t];try{return go.difference(a,...c).map(([h,...m])=>tn({points:h,holes:m},g=>g,2048)).filter(Boolean)}catch{return[t]}}const Xu=`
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
`;function Ku(){const t={value:0},e={value:0},l={value:0},n=new ea({color:4671820,roughness:.95,side:yn});return n.customProgramCacheKey=()=>"site-parking-v1",n.userData.apply=r=>{t.value=+!!r?.night,e.value=+(r?.weather==="rain"),l.value=+(r?.weather==="snow")},n.onBeforeCompile=r=>{Object.assign(r.uniforms,{siteNight:t,siteWet:e,siteSnow:l}),r.vertexShader=`attribute vec4 parking;
varying vec3 sitePos;
varying vec4 vParking;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sitePos=position;
vParking=parking;`),r.fragmentShader=`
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
    `+r.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 groundUV=sitePos.xz;
      float pores=hashSite(floor(groundUV*29.));
      float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
      ${Xu}
    `)},n}function Yu({data:t,project:e,w:l=0,d:n=0,level:r}){if(!t)return null;const a=(Array.isArray(t.parking)?t.parking:[]).filter(p=>Array.isArray(p?.points)&&p.points.length>=3);if(!a.length)return null;const s=[...t.buildings||[],...t.extra||[]],f=[];for(const p of s){if(!p?.points?.length||p.size)continue;const v=tn(p,e,512);if(!v)continue;const[b,y,w,k]=Qa(v.rings[0]);f.push({rings:v.rings,l:b-.2,b:y-.2,r:w+.2,t:k+.2})}const i=[],o=[],c=[];let u=0,h=0;const m=new Set;for(const p of a.slice(0,64)){const v=tn(p,e,2048);if(!v)continue;const b=v.rings[0],y=Math.abs(We(b))/2;if(y<28)continue;const[w,k,M,S]=Qa(b),L=[Math.round((w+M)*2),Math.round((k+S)*2),Math.round(y/4)].join(":");if(m.has(L))continue;m.add(L);let[A,C]=Zu(b),U=-C,z=A,F=1/0,j=-1/0,H=1/0,V=-1/0;for(const[ht,Pt]of b){const bt=ht*A+Pt*C,nt=ht*U+Pt*z;F=Math.min(F,bt),j=Math.max(j,bt),H=Math.min(H,nt),V=Math.max(V,nt)}if(V-H>j-F){[A,C,U,z]=[U,z,-A,-C],F=1/0,j=-1/0,H=1/0,V=-1/0;for(const[ht,Pt]of b){const bt=ht*A+Pt*C,nt=ht*U+Pt*z;F=Math.min(F,bt),j=Math.max(j,bt),H=Math.min(H,nt),V=Math.max(V,nt)}}const E=j-F,X=V-H,_=(F+j)*.5,N=(H+V)*.5,Z=Math.max(0,E*.5-1.05),st=Math.max(0,X*.5-1.05),tt=X>=13.5&&E>=5.5?2:X>=6.2&&E>=5?1:0,ft=tt===2?st:tt===1?-st:0,wt=qu(v,l,n,f,c).filter(ht=>Math.abs(We(ht.rings[0]))/2>=18);if(wt.length){c.push({rings:v.rings,l:w,b:k,r:M,t:S}),u++;for(const ht of wt)h+=Math.abs(We(ht.rings[0]))/2;for(const ht of wt){const Pt=ht.rings.flat();for(const[bt,nt,Mt]of ht.faces)for(const G of[bt,Mt,nt]){const[xt,et]=Pt[G],Ft=xt*A+et*C-_,At=xt*U+et*z-N;i.push(xt,Qu,et),o.push(Ft,At,Z,ft)}}}}if(!i.length)return null;const g=new Ee;g.setAttribute("position",new he(i,3)),g.setAttribute("parking",new he(o,4)),r?$o(g,r):g.computeVertexNormals();const x=Ku(),d=new Ie(g,x);return d.name="지도 주차장",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,lotCount:u,areaM2:Math.round(h)}),d.receiveShadow=!0,d}function $u({data:t,bearing:e=180,offset:l=[0,0],w:n,d:r,terrain:a,connected:s=!1,wake:f}){const i=Lf({terrain:a,data:t,bearing:e,offset:l,w:n,d:r,connected:s}),o=new Yn;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const c=e*Math.PI/180,u=Math.cos(c),h=Math.sin(c),m=T=>bn(T,e,l),g=af(),x=[],d=gu(f);let p=!1,v=!1;const b=[];function y(){if(d.show(p),v)for(const T of b)T.visible=!1}const w=i?.connected?Vi(t,a):null,{visual:k,junctions:M}=Ha(t),S=new Map,L=Fu(k,m,n,r,M,S),A=[],C=jr(k,m,n,r,l,S,a,A),U=Ou({data:k,edges:C,bearing:e,offset:l,w:n,d:r,shore:w,level:i,continuous:!!i?.connected});if(o.add(U),i)for(const T of U.children)(T.name==="지도 녹지"||T.name==="지도 해변"||T.name==="지도 수로")&&$o(T.geometry,i);const z=Yu({data:k,project:m,w:n,d:r,level:i});z&&o.add(z);const F=new Map,j=[],H=new Map;function V(T){return F.has(T)||F.set(T,{pos:[],rgb:[],attr:[]}),F.get(T)}function E(T,lt,gt,I,R){for(const Y of[lt,gt,I])T.pos.push(Y[0],Y[1],Y[2]),T.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)T.rgb.push(R.r,R.g,R.b)}function X(T,lt,gt,I,R,Y){E(T,lt,gt,I,Y),E(T,I,R,lt,Y)}let _=xu,N=0,Z=0,st=0,tt=0,ft=0;const vt=t.extra?[...t.buildings,...t.extra]:t.buildings,wt=Y0(vt,T=>{const lt=tn(T,m);if(!lt)return!1;const{rings:gt}=lt;return!Xn(gt[0],n,r,gt.slice(1))||!T.size&&is(gt,n,r)}),ht=oa(t),Pt=(t.land||[]).filter(T=>T.kind==="field"&&T.points?.length&&["전","답","과"].includes(T.jimok)),bt=Ii(vt,t.shops),nt=au(vt,Pt,t.industrialZones,bt),Mt=ru(t.roads||[],m),G=[],xt=i?.connected?t.distantBuildings:null;let et=0;function Ft(T,lt){for(let gt=0;gt<T.length+(lt?.length||0);gt++){const I=gt>=T.length,R=I?lt[gt-T.length]:T[gt];if(!I&&wt.has(R))continue;const Y=tn(R,m);if(!Y)continue;const{rings:K,faces:ct}=Y;if(Xn(K[0],n,r,K.slice(1))){if(R.roofEvidence)continue;if(I||R.size||!is(K,n,r)){!I&&!R.size&&st++;continue}}const ut=K[0].reduce(([$t,ne],[ie,ue])=>[$t+ie,ne+ue],[0,0]),Lt=bt.get(R),St=Lt?.length&&!R.residential&&!R.industrial,zt=R.estimated&&!R.explicitHeight&&!R.registryHeight&&R.floors&&R.height===R.floors*3,jt=!R.building&&R.landmark?.category==="school"&&!R.residential&&R.industrial!==!0&&(!R.useGroup||["school","unknown"].includes(R.useGroup)),Dt=R.building==="house"?2.8:R.building==="greenhouse"?3.1:R.building==="barn"?3.8:R.building==="religious"?4.2:jt||R.building==="school"?3.6:St||R.building==="retail"?3.5:3;let mt=R.industrial&&R.floors===1&&R.estimated&&!R.registryHeight&&!R.explicitHeight?Math.max(6,R.height):zt?Dt*R.floors:Math.min(I?650:400,Math.max(2,Number(R.height)||7));const kt=V(R.roofEvidence?"aerial-halls":I?"skyline":Math.round(Math.atan2(ut[0],ut[1])*12/Math.PI));let qt=i?i(ut[0]/K[0].length,ut[1]/K[0].length):0;const Kt=K[0],fe=Kt.reduce(($t,ne,ie)=>{const ue=Kt[(ie+1)%Kt.length];return Math.max($t,Math.hypot(ne[0]-ue[0],ne[1]-ue[1]))},0),re=Math.abs(We(K[0]))/2,se=!!(t?.industrialZones?.length&&R.points?.length&&t.industrialZones.some($t=>te($t,R.points[0],!0)===0)),P=!I&&i?.connected&&G0(R,re,fe,se||ht==="industrial",St);P&&(mt=P);const B={mesh:{visible:!0},start:kt.pos.length/3,rings:K,H:mt+qt,base:qt};(kt.parts??=[]).push(B),!I&&!R.roofEvidence&&H.set(R,B);const{kind:W,seed:ot,pitch:rt,levels:D,ux:O,uy:J,shell:$,roof:at,accent:yt,design:Ut,hall:Ht}=ef(R.points,mt,R);B.use=St?Zt.shop:ql(R,mt,{kind:W,levels:D,hall:Ht,district:ht,area:re,span:fe,inIndustrialZone:se,crops:I?null:Pt}),jt&&(B.use===Zt.factory||B.use===Zt.warehouse)&&(B.use=Zt.school);const Et=B.use===Zt.barn&&nt.has(R);Et&&(B.use=Zt.greenhouse);const Tt=!!Ut||!!R.levels||!!R.sign&&R.residential===!0&&mt>=18,Yt=B.use===Zt.house&&Zl(R);B.brickHouse=Yt;const{shell:ae,roof:ge}=Jc(B.use,ot,$,at,Tt,Yt);if(B.use===Zt.other&&R.official&&R.useGroup==="office"&&!Tt&&(B.wallPaint=12),i?.connected&&!I&&!R.size&&!R.roofEvidence&&(B.use===Zt.factory||B.use===Zt.warehouse||jt&&B.use===Zt.school)){!jt&&(se||ht==="industrial")&&(mt=Q0(R,mt,re));const $t=R.estimated&&!R.explicitHeight&&!R.registryHeight&&(R.floors===1||R.floors===2)&&mt>=4&&!R.holes?.length;qt=O0(i,K,qt,mt,$t),B.hallPlinth=!0,B.base=qt,B.H=qt+mt}const ye=I?null:su(K[0],Mt);Lt&&ye&&!R.industrial&&!R.residential&&G.push({...ye,project:m,base:qt,height:mt-.23,levels:D,shops:Lt,owner:B});const pe=new ee(ae),Vt=new ee(ge),ce=pe.clone().multiplyScalar(.68),de=K.flat(),Me=W===4||B.use===Zt.factory||B.use===Zt.warehouse||B.use===Zt.barn,ve=-O*u+J*h,we=-O*h-J*u,Ce=$t=>{const[ne,ie]=de[$t],ue=ne-de[0][0],Re=ie-de[0][1];return[ne,mt,ie,(ue*ve+Re*we)/(Me?.72:3.6),(-ue*we+Re*ve)/5,Me?-2:-1,ot]},Ge=R.estimated!==!1,He=[Zt.house,Zt.factory,Zt.warehouse,Zt.religious,Zt.greenhouse,Zt.barn].includes(B.use),en=R.roofFallback===!0,nn=!!(R.registryHeight||R.explicitHeight);let xe=(Et||R.roof!=="flat"||en)&&(Et||R.industrial||R.building||en&&He||i?.connected&&(Ht>0||He))&&!I&&!R.size&&Ge&&K.length===1&&(D<=2||B.use===Zt.religious&&D<=3)&&Zr(de,B.use,mt,Et);if(xe&&nn&&(Et||B.use===Zt.greenhouse)&&(xe=null),xe&&nn){const $t=Math.min(xe.rise,Math.max(0,mt-2));$t<.15?xe=null:(xe={...xe,rise:$t},mt-=$t)}const fn=!!(xe&&nn),Cn=xe&&B.use===Zt.greenhouse&&D===1&&(Et||!R.roof);if(Cn){if(i){const ne=(ie,ue)=>-i(ie,ue);ne.connected=i.connected;for(let ie=0;ie<de.length;ie++)qt=Math.max(qt,-Yo(ne,...de.at(ie-1),...de[ie]));B.base=qt,B.H=qt+mt}const $t=[0,1,2,3].map(ne=>Ce((ne+xe.i)%4));ou($t,xe.rise,(...ne)=>X(kt,...ne,Vt),ne=>{B.H+=xe.rise,fn&&(B.H=qt+mt+xe.rise),B.roof={block:R,end:kt.pos.length/3,original:Vt};for(const ie of ne)E(kt,...ie.map(ue=>ue.slice(0,3)),pe)})}else if(xe){const[$t,ne,ie,ue]=[0,1,2,3].map(Le=>Ce((Le+xe.i)%4)),Re=(Le,wn)=>Le.map((Hn,Oe)=>Oe===1?mt+xe.rise:(Hn+wn[Oe])/2),ze=Re($t,ne),Pe=Re(ie,ue);X(kt,$t,ze,Pe,ue,Vt),X(kt,ze,ne,ie,Pe,Vt),B.H+=xe.rise,fn&&(B.H=qt+mt+xe.rise),B.roof={block:R,end:kt.pos.length/3,original:Vt};const oe=Le=>Le.slice(0,3);E(kt,oe($t),oe(ne),oe(ze),pe),E(kt,oe(ie),oe(ue),oe(Pe),pe)}else{!I&&!R.size&&!R.roofEvidence&&(B.use===Zt.factory||B.use===Zt.warehouse)&&i?.limitRoof?.(K,qt+mt);for(const[$t,ne,ie]of ct)E(kt,Ce($t),Ce(ie),Ce(ne),Vt);!I&&!R.size&&(B.roof={block:R,end:kt.pos.length/3,original:Vt})}const zn=!I&&R.residential&&mt>=18&&K.length===1&&_>0&&yu({ring:K[0],H:mt,U:ve,V:we,shell:pe,roof:Vt,quad:(...$t)=>X(kt,...$t),budget:_});if(zn&&(_-=zn.quads),!I)for(const $t of K)x.push({pts:$t,H:mt,owner:B});const ia=!I&&R.sign?Hc(K[0],ve,we):null;for(const $t of K)for(let ne=0,ie=$t.length-1;ne<$t.length;ie=ne++){const[ue,Re]=$t[ie],[ze,Pe]=[$t[ne][0]-ue,$t[ne][1]-Re],oe=Math.hypot(ze,Pe);if(oe<1e-6)continue;const Le=$t===K[0]&&ne===ye?.i,wn=B.use===Zt.factory||B.use===Zt.warehouse||B.use===Zt.barn,Hn=Mt.length||!Ht?Le:$t===K[0]&&ze*ve+Pe*we<-.8*Ht,Oe=(R.industrial===!0||["factory","warehouse","barn"].includes(R.building)||(se||ht==="industrial")&&!R.residential&&oe>=9)&&!R.holes?.length,un=(mt-.23)/Math.max(1,D),Qe=wn&&Hn&&!I&&oe>=6&&mt>=3&&(D===1&&Ht>0||Oe&&D<=2&&un>=2.7),on=wn?4.6:B.use===Zt.greenhouse?3.2:B.use===Zt.shop?3.3:B.use===Zt.religious?3.8:3.55,Pn=I?Math.max(1,Math.round(oe/rt)):Qe?Math.max(oe>=6?3:1,2*Math.floor(oe/on/2)+1):B.use===Zt.house?Le?Math.min(4,Math.max(1,Math.round(oe/4.2))):Math.max(1,Math.min(2,Math.floor(oe/6.5))):Math.max(1,Math.round(oe/(Le?on:on*1.4))),jn=Qe?6+Math.min(.86,4.2/un):W+.1+.8*((ot+(ne+1)*.61803398875)%1),Un=(Be,Ze,Nn)=>[ue+Be*ze,Ze,Re+Be*Pe,Be*Pn-(Qe||Le&&B.use===Zt.shop?Math.floor(Pn/2):0),Ze*D/(I?mt:mt-.23),Nn,ot],hn=(Be,Ze,Nn,Jn)=>X(kt,Un(0,Be,Jn),Un(1,Be,Jn),Un(1,Ze,Jn),Un(0,Ze,Jn),Nn);if(!I&&(R.levels||R.sign&&mt>=18)&&$t===K[0]){const Be=new ee(yt??7049602),Ze=new ee(10197902),Nn=Ko(oe);if(Nn<16&&(!R.housingFloors||Math.abs(ze*ve+Pe*we)<oe*.4)){if(hn(0,3,Ze,0),hn(3,mt-.23,pe,0),ia?.has(ne)){const Ue=o.children.length;d.add(o,B,R.sign,ue,Re,ze,Pe,mt,Ut),o.children.length>Ue&&b.push(o.children[Ue])}const an=(Ue,Xe)=>[ue+Ue*ze-Pe*.04/oe,Xe,Re+Ue*Pe+ze*.04/oe],je=Ut?.stripe??.24,qe=mt*(Ut?.rise??1)-.23,dn=(Ue,Xe,to,sn,_n)=>X(kt,an(Ue,to),an(Xe,to),an(Xe,sn),an(Ue,sn),_n);dn(.025,je,3,qe,Be),Ut&&(dn(je+.01,je+.027,3,mt-.23,ce),dn(.86,.98,3,Math.min(.39*mt,15),Be),.13*mt>3&&dn(je+.027,.86,3,Math.min(.13*mt,5.5),Ze))}else if(Nn<6)hn(0,mt-.23,pe,oe>=2.1?jn:0);else{const an=Math.max(1,Math.round((oe+1e-9)/12)),je=(qe,dn,Ue,Xe)=>[ue+qe*ze-Ue*Pe/oe,dn,Re+qe*Pe+Ue*ze/oe,qe*an*3,dn*D/(mt-.23),Xe,ot];for(let qe=0;qe<an;qe++){const dn=qe/an,Ue=(qe+1/3)/an,Xe=(qe+1)/an,to=(sn,_n,es,ns,Yr,xo)=>X(kt,je(sn,es,_n,xo),je(ns,es,_n,xo),je(ns,mt-.23,_n,xo),je(sn,mt-.23,_n,xo),Yr);to(dn,0,0,Ue,Be,jn),to(Ue,.57,0,Xe,pe,jn);for(const sn of[Ue,Xe])X(kt,je(sn,0,0,0),je(sn,0,.57,0),je(sn,mt-.23,.57,0),je(sn,mt-.23,0,0),ce);X(kt,je(Ue,mt-.23,0,0),je(Xe,mt-.23,0,0),je(Xe,mt-.23,.57,0),je(Ue,mt-.23,.57,0),Vt)}}}else{const Be=R.residential&&mt>=18&&Ko(oe)<=16&&Math.abs(ze*ve+Pe*we)<.2*oe,Ze=!I&&!Be&&oe>2&&mt>=2.6&&mt<3.5&&B.use!==Zt.other&&(!Ht||B.use===Zt.house||B.use===Zt.shop||B.use===Zt.greenhouse||B.use===Zt.barn);Ze&&(B.low??=[]).push(kt.pos.length/3),(Le||Qe)&&(B.front??=[]).push(kt.pos.length/3),hn(0,I?mt:mt-.23,pe,!Be&&oe>2&&(mt>=3.5||(Ht>0||Ze)&&!I)?jn:0)}I||(zn?hn(mt-.23,mt+zn.rise,pe,0):hn(mt-.23,mt,ce,0))}if(i){for(let $t=B.start*3+1;$t<kt.pos.length;$t+=3)kt.pos[$t]+=qt;for(const $t of K)for(let ne=0;ne<$t.length;ne++){const[ie,ue]=$t.at(ne-1),[Re,ze]=$t[ne],Pe=Math.ceil(Math.hypot(Re-ie,ze-ue)/(I?16:6));let oe=ie,Le=ue;for(let wn=1;wn<=Pe;wn++){const Hn=wn/Pe,Oe=ie+(Re-ie)*Hn,un=ue+(ze-ue)*Hn,Qe=Yo(i,oe,Le,Oe,un)-.2;if(Qe<qt-.2){const on=Cn||B.hallPlinth?Math.max(Qe,qt-.32):Qe;if(X(kt,[oe,on,Le],[Oe,on,un],[Oe,qt,un],[oe,qt,Le],ce),on>Qe){const Pn=(jn,Un,hn)=>[jn,Un,hn,Math.hypot(jn-ie,hn-ue),on-Un,0,-1];X(kt,Pn(oe,Qe,Le),Pn(Oe,Qe,un),Pn(Oe,on,un),Pn(oe,on,Le),ce)}}oe=Oe,Le=un}}}B.end=kt.pos.length/3,!R.roofEvidence&&(I?et++:R.size?Z++:N++)}}Ft(vt,xt);const At=V("roads");for(const T of t.roads){const lt=_o(T);let gt;for(const I of T.points){const R=m(I);if(gt&&ta(gt,R,n/2+lt,r/2+lt)){T.bridge===!0?ft++:tt++;break}gt=R}}const It=[];for(const T of k.roads){const{paving:lt,curb:gt,margin:I}=g.startRoad(T,At.pos.length/3),R=T.points.map(m),Y=_o(T);if(T.bridge===!0){Bu(R,Y,M.get(T),(...ut)=>X(At,...ut),x,lt);continue}const K=Fr(R,Y+I);let ct=0;for(let ut=1;ut<R.length;ut++){const[Lt,St]=R[ut-1],[zt,jt]=R[ut],Dt=zt-Lt,_t=jt-St,mt=Math.hypot(Dt,_t);if(mt<.01)continue;const kt=(Kt,fe,re,se=0,P=0)=>{const B=K[ut-1],W=K[ut],ot=_t/mt,rt=-Dt/mt;return[Lt+Dt*Kt+fe*((B?.[0]??ot)*(1-Kt)+(W?.[0]??ot)*Kt),re,St+_t*Kt+fe*((B?.[1]??rt)*(1-Kt)+(W?.[1]??rt)*Kt),fe,ct+mt*Kt,se,P]},qt=T.roadClass==="path"?.106:.12;for(const[Kt,fe,re]of[[Y+I,.087,gt],[Y,qt,lt]]){const se=Kt===Y?Y:0;for(const[P,B,W]of se?Ur(M.get(T),ct,mt):[[0,1,0]]){if(W&&se&&mt*(B-P)>=9&&T.width>=4.5&&T.width<=8&&!T.lanes){const ot=T.points[ut-1],rt=T.points[ut],D=O=>[ot[0]+O*(rt[0]-ot[0]),ot[1]+O*(rt[1]-ot[1])];It.push({first:At.pos.length/3,line:T,a:D(P),b:D(B)})}X(At,kt(P,Kt,fe,se,W),kt(P,-Kt,fe,se,W),kt(B,-Kt,fe,se,W),kt(B,Kt,fe,se,W),re)}for(const P of ut===1?[0,1]:[1]){if(K[ut-1+P])continue;const B=W=>[Lt+Dt*P+Kt*Math.cos(W*Math.PI/6),fe-.009,St+_t*P+Kt*Math.sin(W*Math.PI/6)];for(let W=0;W<12;W++)E(At,kt(P,0,fe-.009),B(W),B(W+1),re)}}ct+=mt}}for(const{line:T,tris:lt}of gc(k.roads,m)){const{paving:gt}=g.startRoad({...T,lanes:1,width:3},At.pos.length/3);for(const[I,R,Y]of lt)E(At,I,R,Y,gt)}if(L.length){g.startRoad({surface:"asphalt"},At.pos.length/3);const T=new ee(15329503);for(const[lt,gt,I,R]of L)X(At,lt,gt,I,R,T)}function Bt(){for(const[T,lt]of F){if(!lt.pos.length)continue;const gt=new Ee;if(gt.setAttribute("position",new he(lt.pos,3)),gt.setAttribute("color",new he(lt.rgb,3)),gt.computeVertexNormals(),gt.setAttribute("street",new he(lt.attr,4)),T!=="roads"){const R=new Uint8Array(lt.pos.length/3);for(const Y of lt.parts){const K=Y.brickHouse?80:0;R.fill((Y.wallPaint??Y.use)+K,Y.start,Y.end);for(const ct of Y.low||[])R.fill(Y.use+20+K,ct,ct+6);for(const ct of Y.front||[])R.fill(R[ct]+40,ct,ct+6)}gt.setAttribute("facadeUse",new ir(R,1))}T==="roads"&&(g.bindRoads(gt),i&&$o(gt,i));const I=new Ie(gt,T==="roads"?g.road:g.wall);I.userData.siteBackdrop=!0,I.userData.__noGtao=!0,I.receiveShadow=!0,o.add(I),lt.mesh=I,T==="skyline"&&(I.name="원경 건물"),T!=="roads"&&j.push({mesh:I,parts:lt.parts,far:T==="skyline",outside:!1})}F.clear()}Bt();const Gt=j.length,Ot=x.length,Qt=er(C,m,i);Qt&&o.add(Qt);const Rt=er(A,m,i);Rt&&(Rt.visible=!1,Rt.name="걸어보기 · 공장 진입로 양옆 추정 철망",o.add(Rt));const Xt=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],Jt=$e-Math.max(Math.abs(l[0]),Math.abs(l[1]));let Nt,q,pt;function Ct(T){if(pt===T)return;pt=T;const lt=V0(T,l),gt=At.mesh?.geometry.attributes.roadInfo;let I=!1,R=0;if(gt)for(const Y of It){const K=lt&&T0(lt,Y.line,Y.a,Y.b);if(K&&R++,!!K!=!!Y.active){Y.active=!!K,I=!0;for(let ct=Y.first;ct<Y.first+6;ct++)gt.setXYZ(ct,gt.getX(ct),K?2:0,K?1:0)}}I&&(gt.needsUpdate=!0),q&&(q.removeFromParent(),q.geometry.dispose(),q.material.dispose(),q=null),lt&&(q=_0(W0(lt,t,m,n,r),i)),q&&o.add(q),o.userData.aerialPaint=R,o.userData.aerialCars=q?.userData.count||0}const dt=Er(x,U.userData.treeShadows,i);if(dt&&i){const T=dt.mesh.geometry;dt.mesh.geometry=ts(T,i,!0),T.dispose()}dt&&o.add(dt.mesh);const it=pu(o,G);return{group:o,shore:w,count:N,distantCount:et,illustrated:Z,omitted:st,cutRoads:tt,cutBridges:ft,walls:x,level:i,setAerial(T,lt,gt){const I=j.splice(Gt);for(const{mesh:Y}of I)Y.removeFromParent(),Y.geometry.dispose();if(x.length=Ot,T&&ht==="industrial"&&lt?.near){const Y=K0(lt.near,t,l);Y.length&&(Ft(Y,null),Bt())}o.userData.inferredHalls=j[Gt]?.parts.length||0,(I.length||o.userData.inferredHalls)&&(Nt=null,dt?.refresh());const R=T&&lt?.near?Array.isArray(gt)?gt:Ka(lt.near,t.roads,l):[0,0];nu(j,T?lt:null,R),Ct(T?lt?.near:null),g.setAerial(T),v=T===!0,y()},baseAt:(T,lt,gt)=>H.get(T)?.base??i?.(lt,gt)??0,displayed:T=>!!H.get(T)?.mesh?.visible,lighting(T){U.userData.applyWater?.(T),U.userData.applySeason?.(T),z?.material.userData.apply?.(T),Qt?.material.userData.weather(T.weather),Rt?.material.userData.weather(T.weather),g.apply(T),p=T.night;const lt=T.sun;dt?.paint(T.weather,T.night,lt?.dir?{dir:[-lt.dir[0],lt.dir[1],lt.dir[2]]}:lt,T.season)},update(T,lt=!1){Rt&&(Rt.visible=lt);const gt=n/2-T.position.x,I=T.position.z-r/2,R=T.position.y;if(!Nt||Nt.x!==gt||Nt.z!==I||Nt.h!==R||Nt.walking!==lt){Nt={x:gt,h:R,z:I,walking:lt};let Y=!1;for(const K of j)if(K.far){const ct=Math.max(Math.hypot(gt,I),Math.hypot(n,r)/2)>=Jt;(ct||K.outside)&&Ks(K,Xt,gt,R,I,lt),K.outside=ct}else Ks(K,Xt,gt,R,I,lt)&&(Y=!0);Y&&(it.sync?.(),dt?.refresh())}y()},dispose(){o.removeFromParent(),dt?.dispose(),U.removeFromParent();for(const T of U.children)T.geometry.dispose(),T.material.dispose();it();for(const T of o.children)T.geometry.dispose();q?.material.dispose(),pt=null,z?.material.dispose(),Qt?.material.dispose(),Rt?.material.dispose(),d.dispose(),g.dispose(),w?.dispose()}}}function Ju(t,e){if(!t?.sun||!e?.sun)return!1;const l=t.sun,n=e.sun;if(l.alt!==n.alt||l.az!==n.az||!l.dir||!n.dir||l.dir.length!==n.dir.length||l.dir.some((a,s)=>a!==n.dir[s]))return!1;const r=Object.keys(t);return r.length===Object.keys(e).length&&r.every(a=>a==="sun"||Object.hasOwn(e,a)&&Object.is(t[a],e[a]))}function u1(t,e,l,n){const{scene:r,camera:a,w:s,d:f}=t;let i,o,c,u,h,m;const g=r.children.find(z=>z.userData.reviewGround),x=g?.geometry?.type==="PlaneGeometry"&&g.rotation.x===-Math.PI/2&&g.material?.isMeshBasicMaterial&&g.geometry.parameters.width>=960&&g.geometry.parameters.height>=960,d=r.children.filter(z=>z.userData.yardStripe),p=new Set,v={value:null},b=[-.55,.64,.53],y=x?x0(t,g,n):null;let w=null,k=null;function M(){if(!(!o?.group.visible||!m))return g?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-f/2)}function S(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function L(){if(S(),!!c){y?.pause(),e.walkSurface=null,e.siteSolids=null,m?.(),m=null,h?.apply(null),i?.apply(null),u&&(u.visible=!1),o&&(o.group.visible=!1);for(const z of p)z.visible=!0;p.clear()}}function A(){if(c){if(o){o.group.visible=!0;for(const F of d)F.visible&&(p.add(F),F.visible=!1);o.update(a,!!(e.fp?.on||e.fp?.trans)),o.lighting(c);const z=new Map;for(const{pts:F,owner:j}of o.walls||[])z.has(j)||z.set(j,[]),z.get(j).push(F.map(([H,V])=>[s/2-H,f/2+V]));e.siteSolids=[...z.values()]}if(u&&(u.visible=!0),i.apply({...c,mapped:!!o}),v.value=c.sun?.dir||b,o?.level&&!m&&(m=Cf(r,o.level,{...c,w:s,d:f,groundSun:v,grain:i.grain,shore:o.shore})),m){const z=o.level,F=Math.min(220,Math.min(g.geometry.parameters?.width??960,g.geometry.parameters?.height??960)/2-1);e.walkSurface={cx:s/2,cz:f/2,radius:F,height(j,H){const V=s/2-j,E=H-f/2,X=F/Math.max(F,Math.hypot(V,E));return z(V*X,E*X)}}}h.apply(c),m?y?.show(c,o,z=>{const F={...c,sun:z};e.siteSun=z?.alt>0?z:null,l(e.siteSun?"현장":"기본"),o.lighting(F),i.relight(),v.value=z?.dir||b}):(y?.dispose(),y?.showVector(c,o)),n()}}function C(z,F=!1){if(F&&Ju(c,z)||!z&&!c)return;if(L(),(!z?.data||c?.data!==z.data||c?.terrain!==z.terrain||c?.bearing!==z.bearing||c?.offset!==z.offset)&&(o?.dispose(),o=null),(!u||!z||c?.terrain!==z.terrain||c?.offset!==z.offset||c?.bearing!==z.bearing||c?.data!==z.data||c?.season!==z.season||c?.weather!==z.weather||c?.night!==z.night)&&(u?.dispose(),u=null),c=e.siteContext=z,!c){y?.dispose(),l("기본");return}try{i??=C0(t),h??=vi(t),z.data&&!o&&(o=$u({...z,w:s,d:f,connected:x,wake:n}),r.add(o.group)),z.terrain&&!u&&(u=Ti({...z,w:s,d:f,waterOnly:!!o?.level?.connected,shore:o?.shore}),u&&r.add(u)),e.siteSun=z.sun?.alt>0?z.sun:null,l(e.siteSun?"현장":"기본"),A()}catch(H){throw L(),y?.dispose(),u?.dispose(),u=null,o?.dispose(),o=null,c=e.siteContext=null,l("기본"),H}}function U(){L(),y?.dispose(),u?.dispose(),u=null,i?.dispose(),o?.dispose(),h?.dispose(),h=null,o=null,i=null,c=null}return e.siteContext&&C(e.siteContext),{beforeFrame(z){return k=z,n(),()=>{k===z&&(k=null)}},apply:C,suspend:L,resume:A,dispose:U,active:()=>!!c,clearOrbit(){const z=M();z&&Number.isFinite(z.minimum)&&(a.position.y=Math.max(a.position.y,z.minimum))},finishBuildingTap(){e.tx=null,e.on=!1},onBuilding:(z,F)=>!!o?.group.visible&&sl(t,e,z,F,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!c||document.hidden)return!1;const z=k;if(z&&(k=null,z(),!c))return!1;if(o&&!e.fp?.on&&!e.fp?.trans&&a.position.y>40){const F=w&&a.near===w.near?w.base:a.near,j=a.position.y-(M()?.ground??0),H=Math.max(F,Math.min(12,j/32));H!==a.near&&(a.near=H,a.updateProjectionMatrix(),w={base:F,near:H})}else S();return o?.update(a,!!(e.fp?.on||e.fp?.trans)),o&&Oi(t.renderer.domElement,a,c.bearing),al(t,c,o,e.fp?.on||e.fp?.trans),!!i.update()||!!z}}}const Bo=(t,e,l)=>Math.max(e,Math.min(l,t));function t1({data:t,bearing:e=180,offset:l=[0,0]},n,r,a){const s=M=>bn(M,e,l),f=[];for(const M of t.extra?[...t.buildings,...t.extra]:t.buildings){const S=bi(M,s);if(!S||Xn(S[0],n,r,S.slice(1)))continue;const L=Math.sqrt(te(M,l,!0)),A=Bo(M.height||5,2,400);let C=0,U=0;for(const z of S[0])C+=z[0],U+=z[1];f.push({distance:L,height:A,angle:Math.atan2(C,U)})}f.sort((M,S)=>M.distance-S.distance);const i=t.roads.map(M=>Math.sqrt(te(M,l,!1))).sort((M,S)=>M-S),o=Math.max(n,r),c=f.slice(0,4),u=Math.max(0,...c.map(M=>M.height)),h=c[0]?.distance||0,m=i.length?Math.min(i[0]+9,c.length?2*h+35:1/0):0,g=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(m,h+Math.min(35,14+u*.35),Math.min(1.8*h+20,(c.at(-1)?.distance||0)+12))));let x=Math.PI-.58,d=-1/0;for(let M=0;M<12;M++){const S=Math.PI-.58+M*Math.PI/6;let L=0;for(const A of c){const C=Math.cos(S-A.angle);L+=(C>.65?-3:-C)/(1+A.distance/50)}L>d&&(d=L,x=S)}const p=na({data:t,bearing:e,offset:l},n,r).filter(M=>M.kind!=="road"&&M.distance<100),v=p.filter((M,S)=>p.findIndex(L=>L.name===M.name)===S).slice(0,3);let b=g;if(v.length){let M=0,S=0;for(const L of v){const A=L.height>20?1.85:1;M+=A*L.x/L.distance,S+=A*L.z/L.distance,b=Math.max(b,Math.min(105,L.distance+12+L.height*.25))}Math.hypot(M,S)>.45&&(x=Math.atan2(-M,-S))}const y=v.length&&t.extra?.length?1.06:Bo(.84+u*.002,.84,1.04),w=a>=1.8,k=Math.max(b*2/Bo(a,.42,1.22),Math.hypot(n,r)*(w?1.85:1.55)/Bo(a,.42,1));return{rx:y,ry:x,span:k,vx9:w?-.15:0,vy9:w?.087:0}}function h1(t,e,l,n,r){if(!t?.data)return!1;const{rx:a,ry:s,span:f,vx9:i,vy9:o}=t1(t,e,l,n.aspect),c={rx:a,ry:-s,zoom:.88,dk9:1,vx9:i,vy9:o};if(!r(c))return!1;const h=2*(Math.hypot(n.position.x-e/2,n.position.z-l/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return r({...c,dk9:Math.max(1.5,f/h)})}export{f1 as Controls,h1 as moveOverview,u1 as siteView};
