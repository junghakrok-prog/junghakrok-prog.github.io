const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-Du-jk9AO.js","./vendor-three-j6OCN3uw.js"])))=>i.map(i=>d[i]);
import{d as Q,bP as An,j as F,cz as In,_ as qo}from"./index-9hl96x9h.js";import{V as Ce,ay as Xo,R as Dt,y as ct,L as ft,n as Qt,f as pe,D as yt,k as Ho,az as $o,S as _t,a9 as mo,b as Ct,m as Cn,W as Ko,ar as Nn,J as en,aA as Yo,aB as Rn,aC as go,C as Zo,aD as Jo,T as Qo,a5 as xo,ao as Nt,X as Bn,aE as jt,r as Pt,x as Et,ap as ea,M as it,B as ut,ah as wt,aF as ta,a2 as na,F as Oe,aG as oa,t as vo,aH as aa,s as bo}from"./vendor-three-j6OCN3uw.js";import{n as tn,f as ia,s as Rt,l as Tn,a as an,t as Pn,i as yo}from"./siteSources-retry-BXksGIqW.js";import{bC as sa,bD as sn,bE as ra,bF as rn,bG as la,bH as ca,bI as wo,bJ as Mo,bK as fa,bL as ua,bM as da,bN as ko,bO as Un,bP as Ln,bQ as ha,bR as pa,bS as ma,bT as ga,bU as So,bV as tt,bW as Ft,bX as Te,bY as bn,bZ as Fn,b_ as xa,b$ as va}from"./usePreviewWarm-Clhf15zz.js";import{l as Vn,a as ba,b as ya,h as zo,s as wa,c as Ma,d as nn,e as ka,m as Sa,t as za}from"./siteEnvironment-retry-BaR60lXw.js";import{b as On}from"./siteLocator-retry-CDGXpRBl.js";import{suggestAddress as ja,lookupCommittedAddress as Aa}from"./siteLookup-retry-CdHRybA1.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-DbtuScf2.js";import"./siteLots-retry-DvYcf9R0.js";function Ca(e,t,i){const o=e*Math.PI/180,c=Math.sin(o),a=Math.cos(o);return Math.atan2(-c*t-a*i,a*t-c*i)*180/Math.PI}const Xt=new WeakMap;function jo(e,t){e.style.setProperty("--north",t+"deg")}function Pa(e,t){const i=Xt.get(e)||{};return i.node=t,Xt.set(e,i),i.angle!=null&&jo(t,i.angle),()=>{i.node===t&&(i.node=null)}}function Fa(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,c=Math.round(Ca(i,o[0],o[2])*10)/10;let a=Xt.get(e);a||Xt.set(e,a={}),c!==a.angle&&(a.angle=c,a.node&&jo(a.node,c))}const qt=new WeakMap;function Da(e,t){const i={host:t};return qt.set(e,i),()=>{qt.get(e)===i&&qt.delete(e)}}function _a(e,t,i,o){const c=new Set,a=[];for(const r of e){const{x:l,y:s,name:n,half:f}=r,d=n.replace(/\s+/gu,"").toLowerCase();if(!(c.has(d)||l<f+5||l>t-f-5||s<32||s>i-6)&&!o.some(([u,h,p,m])=>l+f>u&&l-f<p&&s>h&&s-30<m)&&!a.some(u=>Math.abs(l-u.x)<f+u.half+6&&Math.abs(s-u.y)<34)&&(a.push(r),c.add(d),a.length===5))break}return a}function Ea([e,t,i],[o,c,a],r){const l=o-e,s=a-i;if(c<.75*Math.hypot(l,s))return!0;for(const{pts:n,H:f,owner:d}of r){const u=d?.H??f;if(u<=Math.min(t,c)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,g]of n){const b=m-h,y=g-p,w=l*y-s*b;if(Math.abs(w)>1e-8){const S=((h-e)*y-(p-i)*b)/w;if(S>0&&S<1&&t+S*(c-t)<u){const M=((h-e)*s-(p-i)*l)/w;if(M>=0&&M<=1)return!0}}h=m,p=g}}return!1}function Ia(e,t,i){const[o,c,a,r]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,c-4,a+4,r+4]}function Na({renderer:e,camera:t,w:i,d:o},c,a,r){const l=e.domElement,s=qt.get(l);if(!s)return;const{host:n}=s;if(!a?.group.visible||r){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(s.signature===f&&s.layout===a&&s.width===l.width&&s.height===l.height)return;s.layout!==a&&(s.places=tn(c,i,o)),Object.assign(s,{layout:a,signature:f,width:l.width,height:l.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],b=[...n.children],y=new Ce(i/2,2,o/2).project(t),w=(y.x+1)*d/2,S=(1-y.y)*u/2,M=[[w-22/m,S-20/m,w+22/m,S+18/m]],z=n.parentElement.querySelector(".ns-stamp");z&&M.push([z.offsetLeft-6,z.offsetTop-5,d,u]),M.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const v=M.map(j=>j.map(D=>D*m)),x=n.parentElement.parentElement;for(const j of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=j.getBoundingClientRect();D.width&&D.height&&v.push(Ia(h,D,p))}const k=[i/2-t.position.x,t.position.y,t.position.z-o/2];for(const j of s.places){const D=a.baseAt?.(j.block,j.x,j.z)??0;if(j.kind==="road"&&Ea([j.x,D+1,j.z],k,a.walls)||j.block&&!a.displayed(j.block))continue;const A=b.find(E=>E.dataset.place===j.name);if(A)for(const[E,T]of[[j.x,j.z],...j.near?[j.near]:[]])for(const U of j.height>12?[j.height+1,j.height*.53,j.height*.23]:[j.height+(j.kind==="park"?4:1)]){const W=new Ce(i/2-E,U+D,o/2+T).project(t);if(W.z>1||W.z<-1)continue;const q=(1+W.x)*d/2,J=(1-W.y)*u/2;g.push({...j,node:A,x:q*m,y:J*m,half:A.offsetWidth*m/2})}}const C=_a(g,d*m,u*m,v);for(const j of b){const D=C.find(A=>A.node===j);j.style.visibility=D?"visible":"hidden",D&&(j.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function Ra({camera:e,renderer:t,w:i,d:o,h:c,scene:a,canApproach:r},l,s,n,f){if(l.fp?.on||l.fp?.trans||l.pending||l.pendingArm||l.dir==="dragOpen"||l.dir==="pinch"||l.dir==="armedPlace"||l.dir==="scroll"||l.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||c||4,g=new Ce;let b=1/0,y=-1/0,w=1/0,S=-1/0;for(const v of[0,i])for(const x of[0,m])for(const k of[0,o]){if(g.set(v,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const C=d+h*(1+(f?g.y:g.x))/2,j=u+p*(1+(f?g.x:-g.y))/2;b=Math.min(b,C),y=Math.max(y,C),w=Math.min(w,j),S=Math.max(S,j)}if(y-b>h*.46||S-w>p*.46)return!1;const M=(s-(b+y)/2)/Math.max(22,(y-b)*.55),z=(n-(w+S)/2)/Math.max(22,(S-w)*.55);return M*M+z*z<=1&&r?.(s,n)!==!1}function Ba(e,t,i){let o;const c=()=>{o=null};function a(n){if(c(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&c()}function l(n){r(n);const f=o;if(c(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&i(d)&&d.site.finishBuildingTap()}const s={pointerdown:a,pointermove:r,pointerup:l,pointercancel:c,wheel:c,blur:n=>{n.target===e&&c()},resize:c};for(const[n,f]of Object.entries(s))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{c();for(const[n,f]of Object.entries(s))e.removeEventListener(n,f,!0)}}const Ta={spring:"04",summer:"07",autumn:"10",winter:"01"},Ua=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function pt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:o,season:c,day:a,bearing:r,forecast:l}=e,s=c==="now"?i.slice(0,10):i.slice(0,5)+Ta[c]+"-15",n=a==="now"?i.slice(11,16):a,f=u=>sa({...o,date:s,time:u,bearing:r});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:c==="now"?Ua(+s.slice(5,7)):c,weather:l?.weather||e.weather}}function La(e,t,i,o=globalThis){let c=!1,a,r,l;const s=()=>{c||(c=!0,a?.(),r!==void 0&&o.clearTimeout(r),t=i=a=r=l=null)},n=f=>{if(c)return;const d=i;s(),d(f)};return e.then(f=>{if(c)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);l=f,f.detail.then(u=>{c||n({...l,...u,detail:null})}),a=d.beforeFrame(()=>n(l)),r=o.setTimeout(()=>n(l),100)}),s}const Va={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Oa(e,t,i,o,c){const a=e[t-1],r=e[t];let l=a[0]+i*(r[0]-a[0]),s=a[1]+i*(r[1]-a[1]),n=0;for(let f=c>0?t:t-1;f>=0&&f<e.length&&n<o;f+=c){const[d,u]=e[f],h=Math.hypot(d-l,u-s);if(!h)continue;const p=Math.min(o-n,h);l+=(d-l)*p/h,s+=(u-s)*p/h,n+=p}return{x:l,y:s,length:n}}function Ga({road:e,index:t,along:i,len:o},c){if(typeof c?.elevation!="function"||e.bridge)return;const a=p=>Oa(e.points,t,i/o,50,p),r=a(-1),l=a(1),s=r.length+l.length,n=l.x-r.x,f=l.y-r.y;if(s+1e-9<Math.max(50,(c.resolution||30)*1.6)||Math.hypot(n,f)<.9*s)return;const d=c.elevation(l.x,l.y)-c.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,s*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function Wa(e,t,i){const o=ia(e,t);if(!o)return"";const c=o.road,a=c.width>0?"폭 "+(c.estimated?"약 ":"")+Math.round(c.width*10)/10+"m":"";return["인접 도로",Va[c.surface],c.lanes&&c.lanes+"차로",a,Ga(o,i)].filter(Boolean).join(" · ")}const qa={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Ht={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ye=[0,0];function $t(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Xa({tiles:e,canvas:t}){const[i,o]=Q.useState(!1);return Q.useEffect(()=>{if(i)return;let c;const a=t.parentElement;function r(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function l(){clearTimeout(c),document.hidden||(c=setTimeout(()=>o(!0),5200))}l(),document.addEventListener("visibilitychange",l);const s=["pointerdown","wheel","click"];for(const n of s)a?.addEventListener(n,r,{capture:!0,passive:!0});return()=>{clearTimeout(c),document.removeEventListener("visibilitychange",l);for(const n of s)a?.removeEventListener(n,r,!0)}},[t,i]),F.jsxs("div",{className:"ns-attribution",children:[e&&F.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),F.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function Ha({shown:e,children:t,overlap:i,canvas:o}){const[c,a]=Q.useState(!1);Q.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=Q.useRef(null);Q.useEffect(()=>{function n(f){const d=r.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const l=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),s=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsxs("div",{className:"ns-origin",children:[c&&F.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(l||e.osm)&&F.jsx(Xa,{canvas:o,tiles:l},e.pin?.latitude+","+e.pin?.longitude),F.jsxs("details",{ref:r,className:i?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":s,title:s,children:"©"}),F.jsxs("div",{className:"ns-sources",children:[F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Ht[e.forecast.weather]:Ht[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(ko,{}),e.osm&&!l&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),$t(l,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function $a({canvas:e,action:t,onPress:i}){const o=Q.useRef(null);return An.useLayoutEffect(()=>Pa(e,o.current),[e]),F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:c=>c.stopPropagation(),onClick:i,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((c,a)=>F.jsx("b",{style:{"--turn":a*90+"deg"},children:F.jsx("i",{children:c})},c)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})})}function Ka({canvas:e,state:t,dimensions:i}){const o=Q.useRef(null);An.useLayoutEffect(()=>Da(e,o.current),[e,t,i]);const c=tn(t,...i);return F.jsx("div",{className:"ns-places",ref:o,children:c.filter((a,r)=>c.findIndex(l=>l.name===a.name)===r).map(a=>F.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&F.jsx("small",{children:a.range})]},a.name))})}function Ya({data:e,offset:t,setOffset:i,bearing:o,dimensions:c,addressPin:a}){const[r,l]=c,s=Q.useMemo(()=>wo(e,o,t,r,l),[e,o,t,r,l]),n=Q.useMemo(()=>Mo(e,a,t),[e,a,t]),f=ma(e),d=e.roads.filter(y=>y.bridge),[u,h]=Q.useState(null),p=ga(e,o,t,r,l),m=y=>y.map(([w,S])=>w+","+-S).join(" "),g=Q.useRef(null),b=y=>{const w=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(w.x),-Math.round(w.y)];if(So(e,S))return h(e);h(null),i(S)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:y,east:w,north:S,south:M},z)=>F.jsx("rect",{x:y,y:-S,width:w-y,height:S-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((y,w)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+w)),e.roads.map((y,w)=>!y.bridge&&F.jsx("polyline",{points:m(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},w)),d.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((y,w)=>F.jsx("polyline",{points:m(y.points),strokeWidth:y.width+1.8,stroke:On.edge},"edge"+w)),d.map((y,w)=>F.jsx("polyline",{"data-bridge":"",points:m(y.points),strokeWidth:y.width,stroke:On.deck},"deck"+w))]}),e.buildings.map((y,w)=>F.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},w)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[F.jsx("rect",{x:-r/2,y:-l/2,width:r,height:l,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-l/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:$t(!0,!1)})]}),(s.building||s.road||s.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[s.road?"도로와 겹칠 수 있습니다. ":"",s.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",s.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!s.building&&!s.road&&!s.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{h(null),i(Ye)},children:"중심 복원"})]})]})}function Ir({onSiteRegion:e,commit:t,beginScene:i,records:o,setRecords:c,api:a,active:r,hidden:l,close:s,clearRef:n,onLight:f,photoMode:d}){const[u,h]=Q.useState(""),[p,m]=Q.useState([]),[g,b]=Q.useState(sn),y=!!g.city&&!u.trim(),w=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=Q.useRef(null);Q.useEffect(()=>()=>S.current?.abort(),[r,o]);const[M,z]=Q.useState(null),[v,x]=Q.useState(null),[k,C]=Q.useState(Ye),[j,D]=Q.useState(null),A=Q.useMemo(()=>ra(v,k),[v,k]),[E,T]=Q.useState("now"),[U,W]=Q.useState("now"),[q,J]=Q.useState("clear"),[$,ne]=Q.useState(null),[fe,de]=Q.useState(!0),R=Q.useMemo(()=>Rt(A,k,$),[A,k,$]),Z=R??$??180,le=Q.useMemo(()=>Wa(A,k,M),[A,k,M]),[I,L]=Q.useState(null),[K,P]=Q.useState(""),[N,O]=Q.useState(""),[_,V]=Q.useState(null),[Y,ee]=Q.useState(null),G=Q.useRef(null),oe=Q.useRef(null),re=Q.useRef(null),[se,ke]=Q.useState(!1);An.useImperativeHandle(t,()=>ze);function Pe(B,X=_){const H=B.read();B.overview(X)&&(re.current||(re.current=H),ke(!0))}function Ue(B){return!re.current||!B?.move(re.current)?!1:(re.current=null,ke(!1),!0)}Q.useEffect(()=>{if(!(!se||l||d||!_?.data))return Ba(window,()=>a.current?.review,Ue)},[a,se,l,d,_?.data]);const me=()=>a.current?.review,Ze=rn.address||!!o,Le=()=>{S.current?.abort(),G.current?.abort(),G.current=null,O("")};function Ve(){Ue(me()),Le(),V(null),ee(null),me()?.site.apply(null)}Q.useEffect(()=>{if(!_?.data)return;const B=a.current?.review?.element;if(!B)return;const X=()=>{const H=a.current?.review;H?.element===B&&ee(H.site.summary())};return B.addEventListener("neo-site-layout",X),X(),()=>B.removeEventListener("neo-site-layout",X)},[a,_?.data]),Q.useEffect(()=>{n.current=Ve}),Q.useEffect(()=>{d&&Ue(a.current?.review)},[a,d]),Q.useEffect(()=>()=>{n.current=null,G.current?.abort()},[n]);function Fe(){Ve(),ne(null),D(null),m([]),x(null),z(null),C(Ye),L(null),P("")}function dt(B){Fe(),D(B),g.province||h(B.label||B.latitude.toFixed(6)+", "+B.longitude.toFixed(6))}async function he(B,X){Le();const H=new AbortController;G.current=H,O(B),P("");try{const ce=await X(H.signal);H.signal.aborted||ce()}catch(ce){H.signal.aborted||P(ce instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ce.message||"지금은 불러올 수 없습니다.")}finally{G.current===H&&Le()}}async function ze(B,X,H,ce,te,ie){i?.();const ae={...B,bearing:Rt(B.data)??180,season:"now",day:"now",offset:Ye,weather:"clear"},Ie=await la(me,te,ye=>ye.site.apply(pt(ae)));if(te.aborted||!Ie)return;const{pin:Je,regional:Re}=ae;(ae.data?.extra?.length||ae.data?.places?.length&&tn(ae,...Ie.dimensions).some(ye=>ye.kind!=="road"&&ye.distance<100))&&Pe(Ie,ae),ie&&e?.(ie),b(H),ne(null),C(Ye),h(H.province?ce:X||Je.latitude.toFixed(6)+", "+Je.longitude.toFixed(6)),D({...Je,addressPin:ae.addressPin,regional:Re,osm:ae.osm,officialAddress:ae.officialAddress}),de(!Re),x(ae.data),z(ae.terrain),L(ae.forecast),V(ae),ee(Ie.site.summary()),f(Ie.light()),P(Re?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ae.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ae.data?!ae.detail&&!ae.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ne(){if(Fe(),b(sn),h(""),!navigator.geolocation)return P("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");he("위치 확인 중",async()=>{const B=await new Promise((ce,te)=>navigator.geolocation.getCurrentPosition(ce,()=>te(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),X=Ln(B.coords.latitude+", "+B.coords.longitude);if(!X)throw new Error("국내 위치만 지원합니다.");const H=ha(X,B.coords.accuracy);return()=>{H.exact?(D(H),h(X.latitude+", "+X.longitude)):m([H]),P(H.label+" · 지도에서 위치를 확인해 주세요.")}})}function je(B){const X=B||u;oe.current?.querySelector('input[type="search"]')?.blur();const H=!g.province&&Ln(X,{allowCenter:!1});if(H)return dt(H);Fe(),he("주소 찾는 중",async ce=>{const te=await Aa(X,ce,o,g);if(te.length===1&&te[0].singleBuilding){const ie=te[0],ae=await Vn(ie,ce,E==="now"&&U==="now"&&q==="clear",!0,!0);return()=>{D(ie),x(ae.data),de(!0),z(ae.terrain),L(ae.forecast),$e({...ae,offset:Ye,bearing:Rt(ae.data)??180,season:E,day:U,weather:q})}}return()=>{m(te),te.length?te[0].warning&&!(te[0].lot&&te[0].verifyOnMap)?P(te[0].warning):te[0].regional&&!y&&P("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):P("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Ae(){he("주변 지도 읽는 중",async B=>{const[X,H]=await Promise.allSettled([ba(j,B),ya(j,{signal:B})]);if(X.status==="rejected")throw X.reason;const ce=X.value,te=[];return pa(ce)?(H.status==="rejected"&&te.push("먼 지형은 불러오지 못했습니다."),()=>{x(ce),z(H.value||null),de(!0),C(Ye),k!==Ye&&L(null),P(te.join(" "))}):()=>P(ce.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const De=j&&ca(j,k);function ge(){Ve(),L(null),he("예보 확인 중",async B=>{const X=await Tn(De,{signal:B,accepted:!0});return()=>{L(X),W("now"),T("now")}})}Q.useEffect(()=>{r||Le()},[r]);function Ge(){if(!j&&(u.trim()||g.province||p.length)){if(!p.length)return je();const X=oe.current?.querySelector(".ns-options");X?.scrollIntoView({block:"nearest"}),X?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!v&&!I&&!_)return he("선택한 현장 불러오는 중",async X=>{const H=await Vn(j,X,j.regional||E==="now"&&U==="now"&&q==="clear",!1,!0);return()=>{x(H.data),de(!j.regional),z(H.terrain),L(H.forecast),$e({...H,osm:H.osm||j.osm,offset:Ye,bearing:Rt(H.data,Ye,$)??$??180,season:E,day:U,weather:q})}});if(I&&I.expiresAt<=Date.now())return L(null),P("예보가 만료되었습니다. 다시 조회해 주세요.");const B={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:Un(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:De||{latitude:36.8,longitude:127},bearing:Z,season:E,day:U,weather:q,data:fe?A:null,terrain:fe?M:null,offset:k,forecast:I};_?.detail&&B.data&&_.data===B.data&&_.offset===B.offset&&_.pin?.latitude===B.pin.latitude&&_.pin?.longitude===B.pin.longitude&&_.forecast===B.forecast&&_.terrain===B.terrain&&_.season===B.season&&_.day===B.day&&_.weather===B.weather&&(B.detail=_.detail),$e(B)}function $e(B){const X=me();if(!X)return P("3D 화면을 준비 중입니다.");try{const H=pt(B);X.site.apply(H),B.data&&(!_?.data||se&&(B.data!==_.data||B.offset!==_.offset||B.bearing!==_.bearing))&&Pe(X,B),B.data||Ue(X),V(B),ee(X.site.summary()),f(X.light()),B.detail&&G.current&&(G.current=null,O("")),s()}catch{Ve(),P("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Q.useEffect(()=>{if(!_?.detail||r)return;let B=!1;const X=La(_.detail,()=>a.current?.review?.site,({forecast:H,terrain:ce,data:te=_.data,detail:ie=null})=>{if(B||!a.current?.review)return;const ae={..._,detail:ie,forecast:H,terrain:ce,data:te};try{a.current.review.site.apply(pt(ae),!0),te!==_.data&&(x(te),ee(a.current.review.site.summary())),L(H),z(ce),V(ae),ie||P(H?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Ie={..._,detail:ie};a.current.review.site.apply(pt(Ie)),V(Ie),P(ie?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{B=!0,X()}},[a,_,r]),Q.useEffect(()=>{if(!_)return;const B=new AbortController;let X=!1;async function H(){if(!(document.hidden||X||B.signal.aborted)){X=!0;try{let te=_;if(_.forecast)try{const ie=await Tn(_.pin,{signal:B.signal,accepted:!0});if(B.signal.aborted)return;(ie.time!==_.forecast.time||ie.expiresAt!==_.forecast.expiresAt)&&(te={..._,forecast:ie},V(te),L(ae=>ae===_.forecast?ie:ae))}catch{if(B.signal.aborted)return;if(L(null),_.data){const ie={..._,forecast:null};a.current?.review?.site.apply(pt(ie)),V(ie),P("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ue(a.current?.review),V(null),a.current?.review?.site.apply(null),P("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(te.day==="now"||te!==_)&&a.current?.review?.site.apply(pt(te),!0)}catch{Ue(a.current?.review),V(null),P("현장을 다시 적용해 주세요.")}finally{X=!1}}}const ce=setInterval(H,6e4);return document.addEventListener("visibilitychange",H),()=>{clearInterval(ce),B.abort(),document.removeEventListener("visibilitychange",H)}},[a,_]);const nt=(B,X,H,ce)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":B,children:Object.entries(X).map(([te,ie])=>F.jsx("button",{type:"button","aria-pressed":String(H)===te,onClick:()=>ce(te),children:ie},te))}),[st,ue]=me()?.dimensions||[],be=Q.useMemo(()=>_?.data?.full&&st&&ue?wo(_.data,_.bearing,_.offset,st,ue):null,[_,st,ue]),we=Y?.cutRoads||be?.road,Me=Y?.omitted||be?.building,Se=Y?.cutBridges||be?.bridge,_e=Se?we?"도로·교량":"교량":"도로",Ee=Q.useMemo(()=>Mo(_?.data,_?.addressPin,_?.offset),[_]),xe=me()?.bounds();return F.jsxs(F.Fragment,{children:[_?.data?.places?.length>0&&se&&!d&&!l&&xe&&me().element.parentElement&&In.createPortal(F.jsx(Ka,{canvas:me().element,state:_,dimensions:me().dimensions}),me().element.parentElement),_&&!l&&xe&&me().element.parentElement&&In.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":_.bearing,"data-buildings":_.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,xe.width-24)+"px"},children:[_.data&&!d&&F.jsx($a,{canvas:me().element,action:se?"내 건물 확대":"주변 조감도",onPress:()=>se?Ue(me()):Pe(me())}),F.jsxs(Ha,{canvas:me().element,shown:_,overlap:!!(we||Se||Me),children:[_.data?.missing||_.data?.truncated||!_.data&&_.emptyMap?F.jsx("span",{className:"ns-risk",children:_.emptyMap?"지도 자료 없음":_.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,we||Se||Me?F.jsx("span",{className:"ns-risk",children:we||Se?_e+" 겹침 가능 · "+(Me?"건물 겹침 가능":Se?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ee?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),me().element.parentElement),r&&F.jsxs("div",{className:"ns-editor",ref:oe,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),_?.data&&!d&&F.jsx("button",{type:"button",onClick:()=>{se?Ue(me()):Pe(me()),s()},children:se?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:Ne,children:"내 위치"})]}),F.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),F.jsx(fa,{region:g,onChange:B=>{Fe(),b(B),h("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:ua(g),onKeyDown:B=>{B.key==="Enter"&&!B.nativeEvent.isComposing&&(u.trim()||y)&&!N&&(B.preventDefault(),je())},onChange:B=>{Fe();const X=B.target.value;h(X),S.current=ja(X,g,o,H=>{!H[0].exact&&(!H[0].regional||H[0].lot)&&m(H)})}}),!w&&F.jsx("button",{type:"button",disabled:!u.trim()&&!y||!!N,onClick:()=>je(),children:y?"지도":Ze?"검색":"위치 설정"})]}),p.length>0&&F.jsx(da,{api:a,bearing:$,openMap:y&&p[0]?.regional,points:p,onPick:dt,editor:!0,onAlternate:B=>{const X=g.town&&(!/[읍면]$/.test(g.town)||g.village)?B.number:B.address;h(X),je(X)}}),(g.province||p[0]?.regional||j?.regional)&&F.jsx(ko,{}),p[0]?.source==="OpenStreetMap"&&$t(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:rn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:B=>{const X=B.target.files[0];X&&(Fe(),c(null),he("주소록 확인 중",async()=>{if(X.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const H=JSON.parse(await X.text());if(!Array.isArray(H)||!H.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{c(H),P("주소록 "+H.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!N,onClick:Ae,children:"주변 지도 보기"}),rn.weather&&F.jsx("button",{type:"button",disabled:!!N,onClick:ge,children:"현재 예보 조회"})]})]}),N&&F.jsx("div",{role:"status",children:N}),K&&F.jsx("div",{role:"status",className:"ns-notice",children:K}),v&&F.jsxs(F.Fragment,{children:[st&&ue?F.jsx(Ya,{addressPin:Un(j),data:A,offset:k,setOffset:B=>{Le(),L(null),C(B)},bearing:Z,dimensions:[st,ue]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:fe,onChange:B=>de(B.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",R!=null&&" · 도로 평행 "+Math.round(Z*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[R!=null&&F.jsx("button",{type:"button","aria-pressed":$==null,onClick:()=>ne(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((B,X)=>F.jsx("button",{type:"button","aria-pressed":(R==null?Z:$)===X*90,onClick:()=>ne(X*90),children:B},B))]}),le&&F.jsx("small",{className:"ns-street",children:le}),v&&R==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",Z,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:Z,onChange:B=>ne(+B.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),nt("계절",{now:"현재",...qa},E,B=>{T(B),L(null)}),nt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},U,W),F.jsx("b",{children:"날씨"}),nt("날씨",Ht,I?"":q,B=>{J(B),L(null)}),I&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[Ht[I.weather]," · ",I.temperature," °C · 풍속 ",I.wind," m/s"]}),F.jsxs("small",{children:[I.time.replace("T"," ")," 한국 시각부터 ",I.periodHours,"시간 예보 · 강수량 ",I.precipitation,"mm"]}),$t(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",fe&&v?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Y&&_?.data===A&&fe&&_.bearing===Z&&_.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Y.buildings,"개",Y.illustrated?" · 대장 면적 기반 배치 추정 "+Y.illustrated+"개":""," · 겹친 윤곽 ",Y.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Y.cutRoads,"곳",Y.cutBridges?" · 교량 "+Y.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{Fe(),b(sn),c(null),h(""),W("now"),T("now"),J("clear"),f(me()?.light()),s()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!N,onClick:Ge,children:"3D에 적용"})]})]})]})}const Za=["asphalt","concrete","soil","gravel","grass"];function Ja(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function Qa(e,t,i,o){return o<2048||i&&Math.min(e,t)<640?1024:2048}function ei(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const o=i.getImageData(0,0,32,32).data,c=[0,0,0,0,0];for(let a=0;a<o.length;a+=4)c[Ja(...o.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,r)=>c[r]-c[a]).slice(0,2)]}async function ti(e,t,i,o){const c="./ground-pbr/"+e+"/"+Za[t]+"-"+i+".webp",a=await fetch(c,{mode:"same-origin",credentials:"omit",signal:o});if(!a.ok)throw Error("material");const r=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||r.width!==e||r.height!==e)throw Error("material size");const l=document.createElement("canvas");l.width=l.height=e;try{const s=l.getContext("2d",{willReadFrequently:!0});return s.drawImage(r,0,0),s.getImageData(0,0,e,e).data}finally{l.width=l.height=0}}finally{r.close()}}async function ni(e,t,i,o,c){const a=e*e*4,r=new Uint8Array(a*t.length);for(const[s,n]of t.entries())r.set(await ti(e,n,i,o),s*a);const l=new Xo(r,e,e,t.length);return l.wrapS=l.wrapT=Dt,l.generateMipmaps=!0,l.minFilter=ct,l.magFilter=ft,l.anisotropy=c,i==="color"&&(l.colorSpace=Qt),l.needsUpdate=!0,l}function oi(e,t,i,o){const c=e.domElement,a=new AbortController,{signal:r}=a,l={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ce},scanReady:{value:0},scanLight:{value:new Ce(...o.dir).normalize()}};let s=!1,n=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=ei(t),h=e.capabilities.getMaxAnisotropy(),p=Qa(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);l.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>ni(p,u,g,r,h)));if(n||r.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}l.scanColor.value=m[0].value,l.scanNormal.value=m[1].value,l.scanReady.value=1,c.dataset.groundDetail=String(p),i()}catch{n||(c.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:l,consider(d){s||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(s=!0,c.dataset.groundDetail="loading",f())},dispose(){n=!0,a.abort(),l.scanReady.value=0,l.scanColor.value?.dispose(),l.scanNormal.value?.dispose(),s&&delete c.dataset.groundDetail}}}const ai=`
 uniform highp sampler2DArray scanColor,scanNormal;
 uniform vec3 scanTypes,scanLight;
 uniform float scanReady;
 float scanLayer(float id){
  if(id==scanTypes.y)return 1.;
  if(id==scanTypes.z)return 2.;
  if(id==0.)return 0.;
  float alt=id==4.?2.:id==2.?4.:id==1.?3.:1.;
  if(alt==scanTypes.y)return 1.;
  return alt==scanTypes.z?2.:0.;
 }
 vec3 scanFinish(vec2 en,vec3 tint,vec3 base,float kind,float road){
  float layer=scanLayer(kind);
  float id=layer==0.?0.:layer==1.?scanTypes.y:scanTypes.z;
  float scale=id==0.?2.3:id==3.?3.:2.;
  vec2 p=en/scale;
  float angle=6.283185*fract(sin(dot(blendGrid.zw+blendCentre+blendGrid.xy,vec2(23.41,9.13)))*1291.);
  mat2 a=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
  mat2 b=a*mat2(.6,.8,-.8,.6);
  vec2 u=a*p,v=b*p*.617+vec2(.32,.61);
  float amount=.43+.32*sin(dot(p,vec2(.735,.83))+sin(p.x*1.43))*cos(p.y*.93);
  vec2 dx=dFdx(p),dy=dFdy(p);
  vec3 c=mix(textureGrad(scanColor,vec3(u,layer),a*dx,a*dy).rgb,
   textureGrad(scanColor,vec3(v,layer),b*dx*.617,b*dy*.617).rgb,amount);
  vec3 m=textureGrad(scanNormal,vec3(u,layer),a*dx,a*dy).rgb;
  vec3 t=textureGrad(scanNormal,vec3(v,layer),b*dx*.617,b*dy*.617).rgb;
  vec2 slope=mix((m.xy*2.-1.)*a,(t.xy*2.-1.)*b,amount)*.88;
  float rough=clamp(mix(m.z,t.z,amount),.47,1.);
  vec2 horizontal=mat2(blendGrid.x,blendGrid.y,blendGrid.y,-blendGrid.x)*slope;
  vec3 n=normalize(vec3(horizontal.x,sqrt(max(.07,1.-dot(slope,slope))),horizontal.y));
  vec3 eye=normalize(cameraPosition-vec3(blendXY.x+blendCentre.x,0.,blendCentre.y-blendXY.y));
  vec3 h=normalize(eye+scanLight);
  float ndl=max(0.,dot(n,scanLight)),nh=max(0.,dot(n,h)),nv=max(.01,dot(n,eye));
  float a2=pow(rough,4.),k=pow(rough+1.,2.)*.125;
  float distribution=a2/(3.141593*pow(nh*nh*(a2-1.)+1.,2.));
  float spec=.038*distribution*ndl/(4.*mix(nv,1.,k)*mix(ndl,1.,k));
  vec3 avg=id==0.?vec3(.299,.225,.169):id==1.?vec3(.197,.161,.110):
   id==2.?vec3(.126,.086,.049):id==3.?vec3(.302,.241,.155):vec3(.324,.239,.109);
  vec3 detail=clamp(c/avg,.09,3.5);
  vec3 medium=kind==4.?vec3(.125,.19,.065):kind==2.?vec3(.22,.145,.075):
   kind==3.?vec3(.26,.25,.21):kind==1.?vec3(.32,.31,.29):vec3(.10,.105,.11);
  vec3 albedo=mix(medium,clamp(tint,.025,.63),.56);
  float light=.44+.73*ndl;
  vec3 result=linearToOutputTexel(vec4(albedo*detail*light+spec,1.)).rgb;
  if(road>.5){
   float keepPaint=smoothstep(.51,.77,max(base.g,base.r));
   return mix(base*clamp(sqrt(detail)*(.42+.58*light),.51,1.55),base,keepPaint);
  }
  return result;
 }
`;async function ii(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},o]=await Promise.all([qo(()=>import("./HDRLoader-Du-jk9AO.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const c=await o.arrayBuffer();if(e.aborted||c.byteLength!==1435119)return null;const{data:a,width:r,height:l,type:s}=new i().parse(c);if(r!==1024||l!==512||a.length!==4*r*l)return null;const n=new yt(a,r,l,Ho,s);return n.colorSpace=$o,n.wrapS=Dt,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=ct,n.magFilter=ft,n.needsUpdate=!0,new _t({side:mo,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new pe},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Gn(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function si({skyScene:e,renderer:t,wake:i}){const o=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),c=t?.domElement;let a=0,r=null,l=null,s=null,n=null,f,d=!1;function u(){a++,r&&o.material===l&&(o.material=r),r=null}function h(){c?.dataset?.aerial!=="active"&&u()}c?.addEventListener?.("neo-aerial",h);function p(){if(!s){const b=n=new AbortController;f=setTimeout(()=>b.abort(),12e3),s=ii(b.signal).then(y=>y&&(d||b.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):l=y).catch(()=>null).finally(()=>clearTimeout(f))}return s}async function m(b,y=b){const w=r?.uniforms??o?.material?.uniforms,S=w?.night?.value||(w?.cover?.value??0)>.5;if(d||S||!o||c?.dataset?.aerial!=="active"||!Gn(b,y))return u(),!1;const M=++a,z=o.material,v=l||await p();if(!v||d||M!==a||c.dataset.aerial!=="active"||o.material!==z||!Gn(b,y))return!1;z!==v&&(r=z);const x=v.uniforms;return x.horizon.value.copy(r.uniforms?.horizon?.value??new pe(12374749)),x.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),x.targetAlt.value=b.alt*Math.PI/180,o.material=v,i?.(),!0}function g(){d||(d=!0,u(),c?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),l?.uniforms.skyHDR.value.dispose(),l?.dispose(),l=s=n=null)}return{show:m,pause:u,dispose:g}}const Wn=[60,80],yn=`smoothstep(${Wn[0]}.,${Wn[1]}.,length(blendView))`,ln=new WeakMap;function Ao(e){return ln.has(e)||ln.set(e,{value:0}),ln.get(e)}function qn(e,t=0){Ao(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ri(e,t,i,o,c){const a=new Map;function r(s){const n=t?.__neoTexCache?.near,f=s?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!s.userData.siteBackdrop||a.has(s))return;const d=f.clone(),u=s.geometry.parameters,h=s.position,p=({position:m})=>new Ce((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=Ao(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:p(c[0])},m.uniforms.yardFill={value:p(c[1])},m.uniforms.yardRatio={value:new Ct(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${yn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},s.material=d,a.set(s,()=>{s.material===d&&(s.material=f),d.dispose()})}for(const s of e.children)r(s);const l=s=>r(s.child);return e.addEventListener("childadded",l),()=>{e.removeEventListener("childadded",l);for(const s of a.values())s();a.clear()}}const wn=Math.PI/180,li=2*Math.PI*6378137,ci=Math.atan(Math.sinh(Math.PI))/wn,fi=19,ui=(e,t)=>(e%t+t)%t,et=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function di(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function hi(e,t,i){const{c:o,s:c}=e;return[-t*o+i*c,-t*c-i*o]}function Co(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function pi(e,t){return Co(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Po(e,t,[i,o,c]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,o],[i+c,o],[i+c,o+c],[i,o+c]]}}function Xn(e,t,i,o,c){const{x:a,y:r,n:l,step:s}=di(e,t),n=o/s,f=Math.floor(a-n),d=Math.ceil(a+n),u=Math.max(0,Math.floor(r-n)),h=Math.min(l,Math.ceil(r+n)),p=d-f,m=h-u;if(p<1||m<1||p>l||p*m>c)return null;const g=(w,S)=>hi(e,(w-a)*s,(r-S)*s),b=[];for(let w=u;w<h;w++)for(let S=f;S<d;S++){const M={z:t,x:ui(S,l),y:w},z=[g(S,w),g(S+1,w),g(S+1,w+1),g(S,w+1)];b.push(Po({tile:M,col:S-f,row:w-u,inner:i,outer:o,corners:z},M,[0,0,1]))}const y={z:t,columns:p,rows:m,metresPerTile:s,west:(f-a)*s,north:(r-u)*s,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:b,bounds:y}}function mi(e={}){const{origin:t,offset:i=[0,0],bearing:o=180,nearRadius:c=170,farRadius:a=920,farZoom:r=16,maxTiles:l=74}=e||{},{longitude:s,latitude:n}=t||{};if(!Array.isArray(i)||i.length!==2||![s,n,o,c,a,...i].every(Number.isFinite)||Math.abs(s)>180||Math.abs(n)>ci||!(c>0&&a>c)||![16,17].includes(r)||!Number.isSafeInteger(l)||l<0)return et("invalid");const f=n*wn,d=o%360*wn,u=li*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(s+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return et("extent");const p=Xn(h,fi,0,c,l);if(!p)return et("budget");const m=p.cells;for(let g=r;g>=16;g--){const b=Xn(h,g,c,a,l-m.length);if(!b)continue;const y=b.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:c,farRadius:a,farZoom:g,near:m,far:y,nearGrid:p.bounds,farGrid:b.bounds,tiles:[...m,...y].map(w=>w.tile)}}return et("budget")}function gi(e,t){if(e?.mode!=="aerial")return et(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return et("incomplete");const o=[...e.near,...e.far],c=[];for(let a=0;a<o.length;a++){const r=o[a],l=i[a];if(!l||typeof l!="object"||"bitmap"in l&&!l.bitmap)return et("missing");if(!Co(r.tile,l.tile))return et("mismatch");const s=pi(r.tile,l.source);if(!s)return et("mismatch");c.push(Po(r,l.source,s))}return{...e,near:c.slice(0,e.near.length),far:c.slice(e.near.length)}}function xi(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function vi({z:e,x:t,y:i}){const o=xi(e);if(![t,i].every(c=>Number.isInteger(c)&&c>=0&&c<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const mt=({z:e,x:t,y:i})=>[e,i,t].join("/"),Hn=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function on(e){try{e?.close()}catch{return!1}}async function bi(e,t,i,o){const c=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=c?.headers?.get("Content-Type")||"";if(o.aborted||!c?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return c?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await c.blob();if(o.aborted||!(r?.size>=4096))return null;const l=await i(r,{signal:o});return!l||!Number.isInteger(l.width)||l.width<2||l.height!==l.width||l.width%2!==0?(on(l),null):l}function yi(e,t,i){return new Promise(o=>{const c=new AbortController;let a=!1;function r(n){if(a){on(n);return}a=!0,clearTimeout(s),i.delete(l),o(n)}function l(){r(null),c.abort()}const s=setTimeout(l,t.timeoutMs);i.add(l),bi(e,t.fetchImpl,t.decode,c.signal).then(r,()=>r(null))})}function wi(e,t,i){i.users++;const o=e.z!==t.z,c=i.image.width/(o?2:1),a=i.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:c,sh:a,sx:o?e.x%2*c:0,sy:o?e.y%2*a:0,get bitmap(){return r?null:i.image},release(){r||(r=!0,--i.users===0&&(on(i.image),i.image=null))}}}function Mi({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:c=4}={}){if(!Number.isInteger(c)||c<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:o},r=new Set;let l=0;function s(){for(;l<c&&r.size;){const u=r.values().next().value;r.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function g(){r.delete(b),p(null)}function b(){h.delete(g),l++,u().then(p,m).finally(()=>{l--,s()})}r.add(b),h.add(g),s()})}async function f(u,{signal:h}={}){const p=Array.from(u,vi),m=new Set,g=new Map,b=()=>{for(const M of m)M();m.clear()};function y(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function w(M,z){if(!e||!t||h?.aborted)return null;let v;try{v=e({...M,path:mt(M)})}catch{return null}if(!v)return null;for(let x=0;x<z&&!h?.aborted;x++){const k=await yi(v,a,m);if(k)return{image:k,users:0}}return null}async function S(M,z){const v=[];for(const C of M){const j=mt(C);g.has(j)||(g.set(j,null),v.push(C))}let x=0;async function k(){for(;x<v.length&&!h?.aborted;){const C=v[x++],j=await n(()=>w(C,z),m);g.set(mt(C),j)}}await Promise.all(Array.from({length:Math.min(c,v.length)},k)),y()}y(),h?.addEventListener("abort",b,{once:!0});try{await S(p,2);const M=p.filter(v=>v.z>0&&!g.get(mt(v)));M.length&&await S(M.map(Hn),1),y();const z=p.map(v=>{const x=g.get(mt(v))||!v.z?v:Hn(v),k=g.get(mt(x));return k?wi(v,x,k):null});return{tiles:z,release(){for(const v of z)v?.release()}}}finally{h?.removeEventListener("abort",b);for(const M of g.values())M&&!M.users&&on(M.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const Fo="05588178-69B6-40BA-A74C-BB01AF78E554",ki="https://junghakrok-prog.github.io";function Si(e){if(!/^1[5-9]\/\d{1,6}\/\d{1,6}$/.test(e))return null;const[t,i,o]=e.split("/").map(Number);return o>=2**t||i>=2**t?null:"https://api.vworld.kr/req/wmts/1.0.0/"+Fo+"/Satellite/"+e+".jpeg"}function Mn(e,t=Date.now()){return!e||!Fo||t>=Date.UTC(2026,11,18,9)&&t<Date.UTC(2026,11,18,21)?!1:e.origin===ki||!1}function zi({path:e}){return Mn(globalThis.location)?Si(e):null}const ji=Mi({urlFor:({path:e})=>zi({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),gt=256;function Bt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ai(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:i}}function $n(e,t,i,o,[c,a],r){const l=document.createElement("canvas");l.width=e.columns*gt,l.height=e.rows*gt;try{const s=l.getContext("2d");if(!s)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:b,sw:y,sh:w}=i[o+u];s.drawImage(m,g,b,y,w,h*gt,p*gt,gt,gt)}if(s.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Cn(l);r.push(n),n.colorSpace=Qt,n.flipY=!1;const f=e.west+c,d=e.north+a;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(s){throw l.width=l.height=0,s}}async function Ci({pin:e,offset:t=[0,0],bearing:i=180,signal:o}={}){if(Bt(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const c=mi({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(c.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:l}=Ai(o);let s,n=!1;try{s=await ji.loadTiles(c.tiles,{signal:o}),Bt(o);const f=gi(c,s);if(f.mode!=="aerial")return null;const d=$n(f.nearGrid,f.near,s.tiles,0,a,r),u=$n(f.farGrid,f.far,s.tiles,f.near.length,a,r);return Bt(o),o?.addEventListener("abort",l,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:l}}catch(f){if(Bt(o),f?.name==="AbortError")throw f;return null}finally{s?.release(),n||l()}}const Kn=3;function Pi({radius:e=50,w:t,d:i,offset:o=[0,0],bearing:c=180}){if(![e,t,i,c,...o].every(Number.isFinite)||o.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=c*Math.PI/180;return{radius:e,inner:e-Kn,outer:e+Kn,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Fi(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),o=i?e.near:e,c=i?e.far:e;for(const a of[o,c]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<c.west||o.east>c.east||o.north>c.north||o.south<c.south)throw Error("misaligned bounds");if(Math.min(t.east-c.west,c.east-t.east,t.north-c.south,c.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:c}}function Di(e,{near:t,far:i}){const o=c=>new Nn(c.west,c.north,1/(c.east-c.west),1/(c.south-c.north));return{blendCentre:{value:new Ct(e.x,e.z)},blendGrid:{value:new Nn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(i)},blendRange:{value:new Ct(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function cn(e,t,i){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function _i(e,t,i){const o=e.clone(),c=t==="road"||t==="walk",a=!!i.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,o.onBeforeCompile=function(r,l){if(e.onBeforeCompile.call(this,r,l),Object.assign(r.uniforms,i),r.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+cn(r.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){r.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+cn(r.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${yn});`);return}r.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?ai:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+cn(r.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${yn};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     ${c?"if(photoWeight>=1.)discard;":""}
     vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
     vec2 uvN=(enBlend-blendNearBounds.xy)*blendNearBounds.zw;
     vec2 uvF=(enBlend-blendFarBounds.xy)*blendFarBounds.zw;
     float fBlend=photoWeight*smoothstep(0.,5.,blendMargin(uvF,blendFarBounds));
     float detailBlend=smoothstep(0.,8.,blendMargin(uvN,blendNearBounds));
     vec4 sampleBlend=mix(texture2D(blendFar,uvF),texture2D(blendNear,uvN),detailBlend);
     // On a steep face the top-down image is too foreshortened at eye
     // level. Retain the terrain finish when viewing that slope edge-on.
     ${t==="ground"&&r.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      float steep=1.-smoothstep(.66,.94,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${a?`
     if(scanReady>.5 && eyeFar<1.){
      // 4-8 m low-pass colour, never a stretched photograph underfoot.
      vec3 tint=mix(textureLod(blendFar,uvF,1.6).rgb,textureLod(blendNear,uvN,4.6).rgb,detailBlend);
      vec3 srgb=linearToOutputTexel(vec4(tint,1.)).rgb*255.;
      float kind=srgb.g>srgb.r*.96&&srgb.g>srgb.b*1.095&&srgb.g>45.?4.:
        srgb.r>srgb.b*1.17&&srgb.r>srgb.g*1.025?2.:srgb.g<91.?0.:srgb.g>135.?1.:3.;
      ${t==="road"?"float tag=floor(surfaceInfo.x+.5);kind=tag==0.?0.:tag<3.?1.:tag==3.?3.:tag==5.?4.:2.;":""}
      vec3 finish=scanFinish(enBlend,tint,gl_FragColor.rgb,kind,${t==="road"?"1.":"0."});
      float padDistance=length(max(abs(blendXY)-blendCentre,vec2(0.)));
      float influence=${t==="ground"?"smoothstep(.25,1.4,padDistance)":"1."};
      gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,influence*(1.-smoothstep(60.,80.,length(blendView))*(1.-siteFar)));
     }`:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
    }
  `)},o}function Ei({ground:e,group:t,options:i,atlas:o,detail:c,verify:a}){const r=Pi(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const l=Fi(o,r),s={...Di(r,l),...c?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of n)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const b=_i(g,m,s);n.push({mesh:p,material:g,mat:b})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of n)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return c&&(e.onBeforeRender=function(p,m,g,...b){f?.call(this,p,m,g,...b),c.consider(g)}),{restore:u}}catch(p){throw u(),p}}function Ii(e,t,i){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const c=new Ko(2,2),a=e.getRenderTarget(),r=e.debug,l=r.onShaderError,s=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(c),e.render(t,i),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=s,r.onShaderError=l,c.dispose()}}function Tt(e=180){const o=Math.PI/180,c=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(c)*a,Math.sin(46.2*o),-Math.cos(c)*a]}}function Ni(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Ut=new WeakMap;function Ri(e,t,i){let o=Ut.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),l=Ci({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:a,pending:l},Ut.set(e,o)}const c=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==c||Ut.get(e)!==o||(Ut.delete(e),o.controller.abort())}}}function Bi({scene:e,skyScene:t,camera:i,renderer:o,w:c,d:a},r,l){const s=o.domElement;let n,f,d,u,h,p=0;function m(S){!s?.dataset||s.dataset.aerial===S||(s.dataset.aerial=S,s.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function b(){++p,qn(e),f&&(f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function y(){b(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=n;n=null,S&&queueMicrotask(S.release)}function w(S,M,z){const{pin:v,offset:x=[0,0],bearing:k=180,data:C}=S;if(!M||!C||!v||S.regional||!Mn(globalThis.location)){y();return}if(d===S){m("fallback");return}d=null;const j=[v.latitude,v.longitude,...x].join("/"),D=++p;j!==n?.key&&(g(),n=Ri(s,j,{pin:v,offset:x,bearing:k})),m("loading"),n.pending.then(A=>{if(D===p){try{if(!A||!Mn(globalThis.location)){d=S,g(),m("fallback");return}const E={w:c,d:a,bearing:k,offset:x,radius:Ni(C)},T=!S.day||S.day==="now"?Tt(k):S.sun;h??=oi(o,A,l,T?.dir?T:Tt(k)),T?.dir&&h.uniforms.scanLight.value.set(...T.dir).normalize(),f={layer:Ei({ground:r,group:M.group,options:E,atlas:A,detail:h,verify:()=>Ii(o,e,i)}),layout:M},M.setAerial(!0),qn(e,E.radius),(!S.day||S.day==="now")&&z(Tt(k)),m("active"),u??=si({skyScene:t,renderer:o,wake:l}),u.show(Tt(k),S).catch(()=>u?.pause())}catch{const E=!!f;y(),d=S,E&&z(S.sun),m("fallback")}l()}})}return{pause:b,show:w,dispose:y}}const At={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Yn={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Ti(e,t){const i=new AbortController,{signal:o}=i,c={url:e,texture:null,dispose(){i.abort(),c.texture?.dispose(),c.texture?.image.close(),c.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const r=await a.blob();if(o.aborted)return;const l=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){l.close();return}const s=new Qo(l);s.flipY=!1,s.colorSpace=Qt,s.wrapS=Dt,s.needsUpdate=!0,c.texture=s}).catch(()=>{}),c}const fn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Ui(e){return()=>(e=e*16807%2147483647)/2147483647}function Li(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new yt(t,128,128,go);return i.wrapS=i.wrapT=Dt,i.generateMipmaps=!0,i.magFilter=ft,i.minFilter=ct,i.needsUpdate=!0,i}const Do=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Vi({profile:e,weather:t,night:i,season:o,mapped:c,grain:a,haze:r,horizon:l,lightDir:s,join:n}){return new _t({side:mo,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:l},night:{value:i},cover:{value:e.clouds},lightDir:{value:s},sky:{value:i?new pe(529970):new pe(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===At.autumn},photoWeight:{value:c||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Do}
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
      }`})}function Oi(e,t,i,o){const c=e.material,a=e.material=c.clone();return a.blending=Zo,a.blendSrcAlpha=Jo,a.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,l){c.onBeforeCompile.call(this,r,l),r.uniforms.siteJoin=t,r.uniforms.siteGrain=i,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{c.map=a.map,e.material=c,a.dispose()}}function Gi({w:e,d:t,h:i,size:o,weather:c,night:a,grain:r,haze:l,time:s}){const n=new it(new Pt(o*14,o*14),new _t({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:l,time:s,height:{value:i},size:{value:o},halfSize:{value:new Ct(e/2,t/2)},snow:{value:c==="snow"},rain:{value:c==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Do}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Wi({size:e,w:t,d:i,h:o,weather:c,random:a,time:r,renderer:l,night:s}){const n=c==="snow",f=n?1:2,d=(l?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const b=g*f*3;u[b]=a()-.5,u[b+1]=a(),u[b+2]=a()-.5,n||u.copyWithin(b+3,b,b+3)}const h=new ut;h.setAttribute("position",new wt(u,3));const p=new _t({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:s},size:{value:e},room:{value:new Ce(t/2+.35,o+.45,i/2+.35)},ratio:{value:l?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new ta(h,p):new na(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function qi(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const c=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+c*Math.cos(a)),l=Math.round(48+c*Math.sin(a)),s=72+e()*127+l*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([s,s,s,255],((l+n)*96+r+f)*4)}const i=new yt(t,96,96);return i.generateMipmaps=!0,i.magFilter=ft,i.minFilter=ct,i.needsUpdate=!0,i}function Xi({group:e,w:t,d:i,size:o,season:c,random:a,weather:r},l,s){const n=xo.clamp(o*.5,10,19)+6.5,f=c===At.winter;for(const d of[-1,0,1]){const u=new en;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?i/2:i+n),u.rotation.y=d*Math.PI/2,e.add(u),l.push({line:u,side:d});const h=(d?i:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new Nt(new Bn(.64,1,1,6),new jt({color:6508610}),p*9),g=new Nt(new Bn(1,1,.085,16),new jt({color:r==="snow"?14213869:6577746}),p),b=new Nt(new Pt,new jt({map:s,alphaTest:.43,side:Et}),p*99),y=new Nt(new Pt(5,5),new _t({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);y.renderOrder=2,u.add(m,g,b,y);const w=new ea,S=new Ce(0,1,0),M=new pe,z=(v,x,k,C)=>{const j=k.clone().sub(x);w.position.lerpVectors(x,k,.5),w.scale.set(C,j.length(),C),w.quaternion.setFromUnitVectors(S,j.normalize()),w.updateMatrix(),m.setMatrixAt(v,w.matrix)};for(let v=0;v<p;v++){const x=h*((v+.38+a()*.24)/p-.5),k=a()*3.1,C=3.9+a()*2.7,j=new Ce(x,0,k),D=c.leaves[(v+d+1)%c.leaves.length];w.position.set(x,.043,k),w.rotation.set(0,0,0),w.scale.set(.76,1,.76),w.updateMatrix(),g.setMatrixAt(v,w.matrix),w.position.y=.055,w.rotation.x=-Math.PI/2,w.scale.set(1,1,1),w.updateMatrix(),y.setMatrixAt(v,w.matrix),z(9*v,j,new Ce(x,C*.93,k),C*.018);for(let A=0;A<9;A++){const E=A*2.4+x,T=.45+A*.062,U=C*(f?(1-T)*.29:(1-T)*.41),W=new Ce(x+U*Math.cos(E),C*T,k+U*Math.sin(E));A<8&&z(9*v+A+1,new Ce(x,C*(T-.21),k),W,C*.006);for(let q=0;q<11;q++){w.position.copy(W),w.position.x+=(a()-.5)*1.5,w.position.z+=(a()-.5)*1.5,w.position.y+=a()*.55,w.rotation.set((a()-.5)*2,q*1.76,a()-.5);const J=C*(.19+a()*.13)*(f?1.3-T*.84:1);w.scale.set(J,J*(f?.75:1),1),w.updateMatrix();const $=v*99+A*11+q;b.setMatrixAt($,w.matrix),M.setHex(D).multiplyScalar(.69+a()*.46+T*.31),r==="snow"&&M.lerp(new pe(15134450),q%3===0?.47:.12),b.setColorAt($,M)}}}}}function Hi({scene:e,skyScene:t,camera:i,renderer:o,w:c,d:a,h:r,sun:l,sunRoof:s}){const n=e.userData.__neoBounds?.topH||r||4,f=Math.max(c,a,n,8),d=t?.children.find(v=>v.isMesh&&v.geometry.type==="SphereGeometry"),u=e.children.find(v=>v.userData.reviewGround),h=u?.material,p=e.children.find(v=>v.material?.isShadowMaterial)?.material,m={value:0};let g=null,b=0,y=null;function w(){y?.dispose(),y=null}function S(){if(!g)return;const{group:v,sky:x,original:k,lights:C,grain:j,foliage:D}=g;e.remove(v),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:E,intensity:T}of C)A.color.copy(E),A.intensity=T;v.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),j.value.dispose(),D?.dispose(),g=null}function M(v){if(!g)return!1;const{animated:x,original:k,sky:C,sides:j}=g,D=y?.texture,A=D&&C&&!C.uniforms.strip.value;if(C&&(C.uniforms.photo.value=D||k.sky.map,C.uniforms.withPhoto.value=!!k.sky.map,C.uniforms.strip.value=!!D),i){const E=i.position,T=E.x-c/2,U=E.z-a/2,W=Math.hypot(T,E.y-n*.4,U);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(E.y)/(f*5.75))),o&&g.darkMap){const q=xo.smoothstep(W/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*q)}e.fog.near=Math.max(f*.06,W-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:q,side:J}of j)q.visible=E.y>n+9||(J?J*T:U)<Math.hypot(T,U)*.25}if(x){const E=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(v)?v:(E-b)/1e3)),b=E}return x||!!A}function z(v){if(S(),!v){y&&queueMicrotask(()=>{g||w()});return}const{weather:x="clear",night:k=!1,mapped:C=!1}=v,j=Object.hasOwn(fn,x)?fn[x]:fn.clear,D=Object.hasOwn(At,v.season)?At[v.season]:At.summer,A=Ui(32873),E=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,T={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:o?.toneMappingExposure},U=[l,s].filter(Boolean).map(P=>({light:P,color:P.color.clone(),intensity:P.intensity})),W=l?l.position.clone().sub(l.target.position).normalize():new Ce(.5,.8,-.3).normalize(),q=new en,J=[];q.name="site-atmosphere";const $={value:Li(A)},ne={value:new pe(zo(x,k))},fe=ne.value.clone();if(!C&&x!=="fog"){const P=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;fe.lerp(new pe(P),.89)}const de={value:0};!C&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&i&&(T.resetPaving=Oi(u,de,$,x==="snow"));const R={size:f,w:c,d:a,h:n,season:D,profile:j,weather:x,night:k,mapped:C,group:q,renderer:o,random:A,time:m,grain:$,haze:ne,horizon:fe,lightDir:W,join:de},Z=d?Vi(R):null,le=Z&&!k&&!C&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Yn,v.season)?Yn[v.season]:null;(y?.url||null)!==le&&(w(),le&&(y=Ti(le,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const I=C||le?null:qi(A),L=v.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:T,group:q,sky:Z,mapped:C,darkMap:k&&C,grain:$,foliage:I,lights:U,sides:J,join:de,range:j.range,animated:E,minSpan:x==="fog"?10:C?L:17},d&&(d.material=Z),e.fog=new Yo(fe,0,f*j.range),o&&(o.toneMappingExposure=T.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{l&&W.copy(l.position).sub(l.target.position).normalize();for(const{light:P}of U)P.intensity*=k?.52:j.sunlight,P.color.lerp(new pe(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new pe(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:j.sunlight),I&&Xi(R,J,I);const K=[];if(k){const P=Math.max(9,Math.min(35,f*.86)),N=new Rn(16766639,P*P*3.42,P*3.6,2);N.position.set(c*.72,n*1.45,-P);const O=new Rn(9812976,P*P*1.9,P*3.6,2);O.position.set(-P*1.1,n*1.55,a*.91),C&&(N.position.set(c*.76+P*.25,n*1.6,-P*.8),O.position.set(-P*.76,n*1.68,a+P*.63),N.intensity*=1.58,O.intensity*=2.12),K.push(N,O),q.add(N,O)}C&&(T.resetPaving=ri(e,o,x,k,K)),(x==="rain"||x==="snow")&&q.add(Gi(R)),(x==="rain"||x==="snow")&&q.add(Wi(R)),q.traverse(P=>{P.userData.siteBackdrop=!0,P.userData.__noGtao=!0}),e.add(q),b=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),w()}}}const Xe=256;let Zn;function $i(){const e=new Uint8Array(Xe*Xe*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+i()*19,e[o+1]=i()*255,e[o+2]=90+i()*90,e[o+3]=255;for(let o=0;o<540;o++){const c=i()*Xe,a=i()*Xe,r=4+i()*9,l=115+i()*112,s=40+155*i();for(let n=Math.floor(a-r);n<=a+r;n++)for(let f=Math.floor(c-r);f<=c+r;f++){const d=(f-c)/r,u=(n-a)/r,h=d*d+u*u;if(h>.9+i()*.19)continue;const p=4*((n+Xe)%Xe*Xe+(f+Xe)%Xe),m=l*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+i()*.25);e[p]=Math.min(255,m),e[p+2]=s}}return e}function _o(){Zn??=$i();const e=new yt(Zn,Xe,Xe);return e.wrapS=e.wrapT=Dt,e.generateMipmaps=!0,e.minFilter=ct,e.magFilter=ft,e.needsUpdate=!0,e}const Jn={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Ki(e,t){const i=new Ce(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(Jn[a]||Jn.summer),r==="snow"?i.lerp(new Ce(1.6,1.3,1.55),.64):r==="rain"&&i.multiplyScalar(.83)},!t)return i;const o=_o(),c=t.material;return c.addEventListener("dispose",()=>o.dispose()),c.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover;`),a.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind;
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
          float t=dot(en,vec2(.74,.31));
          grain*=.95+.12*sin(t*3.2)*(1.-smoothstep(.2,.9,fwidth(t)));
        }else if(enKind.z>.5){
          grain*=.34+.89*fine.r+.39*broad.r;
          tint*=vec3(.72+.72*fine.b,.85+.34*broad.b,.91);
        }
        diffuseColor.rgb*=tint*grain;`)},i}const Eo=1520,He=1024,kt=He/Eo,un=new WeakMap;function Yi(e){const t=new Uint8Array(He*He);let i=18e5;for(const{points:o,width:c}of e){const a=Math.min(18,Math.max(.65,c*kt*.5));for(let r=1;r<o.length;r++){let[l,s]=o[r-1],[n,f]=o[r];const d=Math.abs(n-l)<Math.abs(f-s);d&&([l,s]=[s,l],[n,f]=[f,n]),l>n&&([l,s,n,f]=[n,f,l,s]);const u=(n-l)*kt,h=(f-s)*kt;if(!(u>0))continue;const p=u*u+h*h;l=l*kt+(He-1)/2,s=s*kt+(He-1)/2;const m=Math.max(0,Math.ceil(l-a-1)),g=Math.min(He-1,l+u+a+1);for(let b=m;b<=g;b++){const y=s+h*Math.min(1,Math.max(0,(b-l)/u)),w=(a+1)*1.415,S=Math.max(0,Math.ceil(y-w)),M=Math.min(He-1,y+w);for(let z=S;z<=M;z++){if(--i<0)return null;const v=Math.max(0,Math.min(1,((b-l)*u+(z-s)*h)/p)),x=Math.sqrt((b-l-u*v)**2+(z-s-h*v)**2),k=d?b*He+z:z*He+b;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Zi(e){if(!e?.length)return null;un.has(e)||un.set(e,Yi(e));const t=un.get(e);if(!t)return null;const i=new yt(t,He,He,go);return i.generateMipmaps=!0,i.minFilter=ct,i.magFilter=ft,i.needsUpdate=!0,i}function Ji(e,{data:t,bearing:i=180,offset:o=[0,0]}){const c=e.attributes.position,a=new Uint8Array(c.count*3),r=i*Math.PI/180,l=Math.cos(r),s=Math.sin(r),n=t?.coverGrid;if(n)for(let f=0;f<c.count;f++){const d=c.getX(f),u=c.getY(f),h=o[0]+d*l+u*s,p=o[1]-d*s+u*l;a[3*f]=Math.round(an(n,h,p)*255),a[3*f+1]=Math.round(an(n,h,p,"field")*255),a[3*f+2]=Math.round(an(n,h,p,"grass")*255)}e.setAttribute("siteCover",new wt(a,3,!0))}function Qi(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const c=t.count/o;for(let a=0;a<t.count;a++){const r=Math.floor(a/o),l=a%o,s=t.getZ(a),n=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const b=u*(m===0?1:m===1?3:8),y=a+b*o,w=a+b;r+b>=0&&r+b<c&&(h=Math.max(h,(t.getZ(y)-s)/Math.abs(t.getX(y)-n))),l+b>=0&&l+b<o&&(p=Math.max(p,(t.getZ(w)-s)/Math.abs(t.getY(w)-f)))}d+=Math.min(1,h)+Math.min(1,p)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new wt(i,1,!0))}const Qn={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},eo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},es=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,ts=`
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
    float street=texture2D(siteRoad,en/${Eo}.+.5).r;
    float tail=smoothstep(${tt-12}.,${tt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${wa}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ma).toFixed(3)};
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
`;function ns(e,{w:t,d:i,grain:o,data:c,geometry:a,shore:r,weather:l="clear",season:s="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();Qi(a);const g=Zi(c?.distantRoads),b=_o(),y=u*Math.PI/180,w=new Float32Array([Math.cos(y),Math.sin(y),...h]),S=k=>{const C=new pe(k);return l==="snow"&&C.lerp(new pe(14937070),.81),l==="rain"&&C.multiplyScalar(.62),n&&C.multiply(new pe(3687519)),{value:C}},[M,z,v,x]=(Qn[s]||Qn.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,C){p.onBeforeCompile.call(this,k,C),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:r||null},siteSand:S(14929832),siteGrid:{value:w},siteFoliage:{value:b},siteNoise:{value:o},sitePad:{value:new Ct(t/2,i/2)},siteSunDir:d||{value:new Ce(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:v,siteSoil:x,siteHaze:{value:new pe(zo(l,n))},siteContrast:{value:n?.12:l==="clear"?1:.38},siteVisibility:{value:eo[l]??eo.clear}}),k.vertexShader=es+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=ts+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),b.dispose(),m.dispose()}}const bt=480,to=32;function Io(e,t){const i=[0];for(let o=t;o<e&&o<=bt;o+=t)i.push(o);for(let o=bt+to;o<e&&o<=2080;o+=to)i.push(o);return i.push(e),[...i.slice(1).reverse().map(o=>-o),...i]}function no(e,t,i,o){if(!e?.length)return null;const c=Io(2112,o),a=c.length,r=new Uint8Array(a*a),l=s=>{let n=0,f=a-1;for(;f-n>1;){const d=n+f>>1;c[d]<=s?n=d:f=d}return n};for(const s of e){const n=Array.from({length:a},()=>[]);for(const f of[s.points,...s.holes||[]]){if(!f?.length)continue;let[d,u]=Ft(f.at(-1),i,t);for(const h of f){const[p,m]=Ft(h,i,t),g=Math.min(u,m),b=Math.max(u,m),y=w=>u===m?d:d+(p-d)*(w-u)/(m-u);for(let w=l(g),S=l(b);w<=S;w++){const M=c[w];g<=M&&M<b&&n[w].push(y(M));const z=u===m?d:y(Math.max(g,M)),v=u===m?p:y(Math.min(b,c[w+1]));if(Math.max(z,v)<c[0]||Math.min(z,v)>c.at(-1)||g>c.at(-1)||b<c[0])continue;const x=l(Math.min(z,v)),k=l(Math.max(z,v))+1;for(let C=x;C<=k;C++)r[w*a+C]=r[(w+1)*a+C]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=l(f[u-1]),p=l(f[u]);for(let m=h;m<=p;m++)c[m]>=f[u-1]&&c[m]<=f[u]&&(r[d*a+m]=1)}})}return(s,n)=>!!r[l(n)*a+l(s)]}function os(e,t,i){const o=e.indexOf(0),c=t.indexOf(0),a=t.length;let r,l;const s={minimum:-1/0,ground:0};return(n,f)=>{if(n===r&&f===l||(r=n,l=f,s.minimum=-1/0,s.ground=0,o<0||c<0||!Number.isFinite(n)||!Number.isFinite(f)))return s;const d=n<0?-1:1,u=f<0?-1:1;let h=o-(n<0?1:0),p=c-(f<0?1:0),m=0;function g(b,y){s.minimum=Math.max(s.minimum,(y-.2)/b+1.7),b===1&&(s.ground=y)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const b=n===0?1/0:e[n>0?h+1:h]/n,y=f===0?1/0:t[f>0?p+1:p]/f,w=Math.min(b,y,1),S=e[h+1]-e[h],M=t[p+1]-t[p],z=h*a+p,v=i.getZ(z),x=i.getZ(z+a+1),k=n/S-f/M;if(k!==0){const A=(e[h]/S-t[p]/M)/k;A>m&&A<w&&g(A,v+(x-v)*(n*A-e[h])/S)}const C=(n*w-e[h])/S,j=(f*w-t[p])/M,D=i.getZ(z+(C>j?a:1));if(g(w,v*(1-Math.max(C,j))+D*Math.abs(C-j)+x*Math.min(C,j)),w===1)break;b<=y&&(h+=d),y<=b&&(p+=u),m=w}return s}}const ve=16,St=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function as({terrain:e,bearing:t=180,offset:i=[0,0],w:o,d:c,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const l=e.elevation(...i);if(!Number.isFinite(l))return null;const s=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&M.points?.length>2).map(M=>{let z=1/0,v=1/0,x=-1/0,k=-1/0;for(const[C,j]of M.points)z=Math.min(z,C),x=Math.max(x,C),k=Math.max(k,j),v=Math.min(v,j);return{a:M,l:z-44,b:v-44,r:x+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=r?bt/ve:16,h=2*u+1,p=new Float32Array(h*h),m=r?no(e.coast,i,t,ve):null,g=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,b=no(g,i,t,ve);let y=0;function w(M,z){const v=Math.hypot(M,z);if(v>=2064||m?.(M,z))return 0;const x=i[0]-M*f-z*d,k=i[1]+M*d-z*f,C=Math.max(Math.abs(M)-o/2,Math.abs(z)-c/2);let j=St((C-ve)/32);if(r&&(j*=St((2064-v)/220)),b?.(M,z)&&(j*=.12),r||(j*=St((243-v)/55)*St((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!j)return 0;for(const{a:U,l:W,b:q,r:J,t:$}of s){if(x<W||x>J||k<q||k>$)continue;const ne=Math.sqrt(Te(U,[x,k],!0));if(j=Math.min(j,St((ne-23)/21)),j===0)break}if(!j)return 0;const D=v>2e3?2e3/v:1,A=i[0]+(x-i[0])*D,E=i[1]+(k-i[1])*D,T=e.edgeWeight?.(A,E)??1;return T?((e.surfaceElevation??e.elevation)(A,E)-l)*T*j:0}for(let M=-u;M<=u;M++)for(let z=-u;z<=u;z++){const v=w(M*ve,z*ve);if(!Number.isFinite(v))return null;p[(M+u)*h+z+u]=v,y=Math.max(y,Math.abs(v))}if(!r&&y<.25)return null;function S(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=bt){const E=w(M,z);return Number.isFinite(E)?E:0}const v=M/ve+u,x=z/ve+u,k=Math.floor(v),C=Math.floor(x);if(k<0||k>=h-1||C<0||C>=h-1)return 0;const j=v-k,D=x-C,A=k*h+C;return(1-Math.max(j,D))*p[A]+Math.min(j,D)*p[A+h+1]+(j>D?(j-D)*p[A+h]:(D-j)*p[A+1])}return r&&(S.connected=!0),S}function is(e,t,i,o,c){let a=Math.min(e(t,i),e(o,c));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(o),Math.abs(c))>=bt&&(a=Math.min(a,e((t+o)/2,(i+c)/2)));for(let r=0;r<3;r++){const l=r===0?t:r===1?i:t-i,s=r===0?o:r===1?c:o-c,n=Math.max(l,s);for(let f=(Math.floor(Math.min(l,s)/ve)+1)*ve;f<n;f+=ve){const d=(f-l)/(s-l);a=Math.min(a,e(t+(o-t)*d,i+(c-i)*d))}}return a}function kn(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([s])=>s!=="normal"),o=i.map(()=>[]),c=e.attributes.position,a=s=>i.flatMap(([,n])=>Array.from(n.array.subarray(s*n.itemSize,(s+1)*n.itemSize))),r=s=>{let n=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?s[n]+t(s[0],s[2]):s[n])}};function l(s,n){if(n===3){for(let y=2;y<s.length;y++)r(s[0]),r(s[y-1]),r(s[y]);return}const f=y=>n===0?y[0]:n===1?y[2]:y[0]-y[2];let d=1/0,u=-1/0;for(const y of s)d=Math.min(d,f(y)),u=Math.max(u,f(y));const h=Math.round((d+u)/(2*ve))*ve;if(h<=d+1e-5||h>=u-1e-5)return l(s,n+1);const p=[],m=[];let g=s.at(-1),b=f(g)-h;for(const y of s){const w=f(y)-h;if(b*w<0){const S=b/(b-w),M=g.map((z,v)=>z+(y[v]-z)*S);p.push(M),m.push(M)}w<=0&&p.push(y),w>=0&&m.push(y),g=y,b=w}p.length>=3&&l(p,n),m.length>=3&&l(m,n)}for(let s=0;s<c.count;s+=3)l([a(s),a(s+1),a(s+2)],0);i.forEach(([s,n],f)=>e.setAttribute(s,new wt(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ss(e){const t=e.attributes.position.array,i=e.index.array,o=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const r=3*i[a],l=3*i[a+1],s=3*i[a+2],n=t[s]-t[l],f=t[s+1]-t[l+1],d=t[s+2]-t[l+2],u=t[r]-t[l],h=t[r+1]-t[l+1],p=t[r+2]-t[l+2],m=f*p-d*h,g=d*u-n*p,b=n*h-f*u;for(let y=a;y<a+3;y++){const w=3*i[y];o[w]+=m,o[w+1]+=g,o[w+2]+=b}}for(let a=0;a<o.length;a+=3){const r=o[a],l=o[a+1],s=o[a+2],n=1/(Math.sqrt(r*r+l*l+s*s)||1);o[a]=r*n,o[a+1]=l*n,o[a+2]=s*n}const c=new wt(o,3);c.needsUpdate=!0,e.setAttribute("normal",c)}function No(e,t,i=!1,o=!1){const{width:c,height:a}=e.parameters,r=t.connected?bt/ve:16,l=b=>{if(t.connected)return Io(o?Math.max(b/2,2112):b/2,ve);const y=[-b/2];for(let w=-r;w<=r;w++)Math.abs(w*ve)<b/2&&y.push(w*ve);return y.push(b/2),y},s=l(c),n=l(a),f=[],d=[],u=[],h=n.length;function p(b,y){const w=i?b:-b,S=-y,M=f.length/3;return f.push(w,S,t(b,y)),d.push(w/c+.5,S/a+.5),M}for(const b of s)for(const y of n)p(b,y);function m(b,y,w){i?u.push(b,w,y):u.push(b,y,w)}for(let b=0;b<s.length-1;b++)for(let y=0;y<h-1;y++){const w=b*h+y,S=w+h,M=w+h+1,z=w+1,v=s[b],x=n[y],k=s[b+1],C=n[y+1];if(k-v===ve&&C-x===ve||Math.max(Math.abs(v),Math.abs(x),Math.abs(k),Math.abs(C))>r*ve){m(w,S,M),m(w,M,z);continue}const j=ve*(Math.floor(v/ve)-Math.floor(x/ve));if(v-C>=j||k-x<=j){m(w,S,M),m(w,M,z);continue}const D=[[w,v,x],[S,k,x],[M,k,C],[z,v,C]],A=[],E=[];for(let T=0;T<4;T++){const[U,W,q]=D[T],[,J,$]=D[(T+1)%4],ne=W-q-j,fe=J-$-j;if(ne>=0&&A.push(U),ne<=0&&E.push(U),ne*fe<0){const de=p(W+(J-W)*ne/(ne-fe),q+($-q)*ne/(ne-fe));A.push(de),E.push(de)}}for(const T of[A,E])for(let U=2;U<T.length;U++)m(T[0],T[U-1],T[U])}const g=new ut;return g.setAttribute("position",new Oe(f,3)),g.setAttribute("uv",new Oe(d,2)),g.setIndex(u),ss(g),g.parameters={...e.parameters},o&&!i&&(g.orbitSurface=os(s,n,g.attributes.position)),g}function rs(e,t,i){if(!t)return;const o=new Map;function c(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const l=r.geometry,s=No(l,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&i?.grain&&r.material?.isMeshBasicMaterial&&(Ji(s,i),n=ns(r,{...i,geometry:s})),o.set(r,{original:l,placed:s,reset:n}),r.geometry=s}const a=r=>c(r.child);return e.traverse(c),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:l,placed:s,reset:n}]of o)n?.(),r.geometry===s&&(r.geometry=l),s.dispose();o.clear()}}function ls(e,t,i,o,c,a,r){const l=c-i,s=r-o;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=l*p-s*h;if(Math.abs(m)>1e-8){const g=((n-i)*p-(f-o)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const b=((n-i)*s-(f-o)*l)/m;if(b>=0&&b<=1)return!0}}n=d,f=u}return!1}function oo({mesh:e,parts:t},i,o,c,a,r){let l=!1,s=0;for(const u of t){const h=r||!i.some(([p,m])=>u.rings.some(g=>ls(g,u.H,p,m,o,c,a)));h&&s++,u.mesh.visible!==h&&(u.mesh.visible=h,l=!0)}if(!l)return!1;if(e.visible=s>0,!s)return!0;const n=e.geometry;if(s===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new wt(h,1).setUsage(oa))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const cs=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],fs=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function us(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=cs.filter(n=>n[1].test(t));if(i.length!==1)return;const[o,,c,a,r,l,s]=i[0];return{id:o,shell:c,accent:a,roof:r,stripe:l,signHeight:s,rise:1,...fs.get(t)}}function Kt(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ds(e,t,i){const o=new Map;for(let c=0,a=e.length-1;c<e.length;a=c++){const[r,l]=e[a],s=e[c][0]-r,n=e[c][1]-l,f=Math.hypot(s,n),d=Kt(f);if(d<6||d>=16||Math.abs(s*t+n*i)>=f*.4)continue;const u=Math.sign(s*i-n*t),h=u*((r+s*.5)*t+(l+n*.5)*i)+f*.35;(!o.has(u)||o.get(u).score<h)&&o.set(u,{score:h,i:c})}return new Set([...o.values()].map(c=>c.i))}const ao=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function hs(e){const t=new Map,i=[];function o(c,a,r){const l=c,s=a==="ipark2021";if(t.has(l))return t.get(l);const n=document.createElement("canvas"),f=a==="raemian2021"?384:128;n.width=s?f:512,n.height=s?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),s&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(c).width));d.font="bold "+u+"px sans-serif",d.fillText(c,0,0);const h=new Cn(n);h.colorSpace=Qt,h.anisotropy=4;const p=new vo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(l,p),ao.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(l))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,b=m.naturalWidth*g,y=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-b/2,-y/2,b,y),s){const w=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>w,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=ao.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(c,a,r,l,s,n,f,d,u){if(!globalThis.document||!r)return;const h=Math.hypot(n,f);if(Kt(h)<6)return;const p=u?.mark,m=o(r,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,b=.5+(u?.stripe??.24)*.5,y=d*(u?.signHeight??.78),w=Math.min(h*(2-2*b-.09),g===4?2.3:p?7.6:9.6,(d-y-.55)*2/g);if(w<=0)return;const S=new it(new Pt(w,w*g),m);S.name="단지 외벽 · "+r,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(l+n*b-f*.07/h,y+(a.base||0),s+f*b+n*.07/h),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,i.push({owner:a,mesh:S}),c.add(S)},show(c){for(const{mesh:a,owner:r}of i)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=c?.48:.95},dispose(){for(const c of t.values())c.map.dispose(),c.dispose();t.clear()}}}const ps=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],ms=[8424592,9606806,7572872,8750981,9605258],rt=e=>e-Math.floor(e),io=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Sn=1e-9,Ro=e=>e>=17-Sn;function gs(e,t,i,o,c,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!Ro(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,l=-1/0,s=1/0,n=-1/0;for(const[u,h]of e){const p=u*c+h*a,m=h*c-u*a;r=Math.min(r,p),l=Math.max(l,p),s=Math.min(s,m),n=Math.max(n,m)}const f=l-r,d=n-s;return d>=8-Sn&&o>=f*.85-Sn&&Math.abs(Pn(e))>=1.8*f*d?o:0}function xs(e,t,i){let o=1/0,c=1/0,a=0,r=1,l=0;for(let g=0,b=e.length-1;g<e.length;b=g++){const[y,w]=e[g],S=y-e[b][0],M=w-e[b][1];o=Math.min(o,y),c=Math.min(c,w);const z=Math.hypot(S,M);if(!z||z<a)continue;const v=S<0||S===0&&M<0?-1:1,x=S*v/z,k=M*v/z;(z>a||x>r||x===r&&k>l)&&(a=z,r=x||0,l=k||0)}const s=rt(Math.sin(Math.round(o*10)*.73+Math.round(c*10)*.31+t*1.7)*4573.49),n=rt(s*23.37),f=gs(e,i,t,a,r,l),d=i?.residential?5:f?4:i?.floors?1:t<10&&Ro(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(rt(s*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:ms[Math.floor(rt(s*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*rt(s*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const M of i.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const b=us(i.sign);if(b)return{kind:d,seed:rt(g*.61803398875),pitch:3.8,levels:m,ux:r,uy:l,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[y,w,S]=io[g%io.length];return{kind:d,seed:rt(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:y,accent:w,ux:r,uy:l}}return i?.levels?{kind:d,seed:s,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:l}:{kind:d,seed:s,pitch:p,levels:m,roof:h,shell:ps[d-1][u],ux:r,uy:l,hall:f}}const vs=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  if(siteUV.z>0.){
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
    float shop=(!factory&&!home&&siteUV.w>.35)?base:0.;
    // siteLayout groups Korean apartment fronts into one recessed core
    // and two projecting bays. Keep piers and sash divisions aligned up
    // the stack; only interior fittings and occupancy vary by floor.
    float stack=hashSite(vec2(cell.x+face,siteUV.w*73.+2.));
    float bay=mod(cell.x,3.);
    float style=fract(siteUV.w*6.17+.2);
    float balcony=home?step(.5,bay):0.;
    float living=home?step(1.5,bay):0.;
    float stairStack=(!home&&!factory)?step(.852,stack):0.;
    float pier=.10+siteUV.w*.075+step(.76,stack)*.13;
    vec2 lo=vec2(pier,.225+.11*style);
    vec2 hi=vec2(1.-pier,.805+.058*style);
    if(strip){
      float post=mix(.023,.116,step(.81,stack));
      lo=vec2(post,.18+.13*style);hi=vec2(1.-post,.885);
    }
    if(tower){
      float spine=mix(.014,.073,step(.85,stack));
      lo=vec2(spine,.09+.085*style);hi=vec2(1.-spine,.935);
    }
    if(home){
      float jamb=mix(.115,.038,living)+.032*style;
      lo=mix(vec2(.29+.045*style,.32),vec2(jamb,.18-.083*living),balcony);
      hi=mix(vec2(.71-.045*style,.795),vec2(1.-jamb,.868+.03*living),balcony);
    }
    // Stacked service windows give plain and ribbon elevations a vertical
    // break. No windows are introduced on unglazed end walls.
    if(!tower){
      lo=mix(lo,vec2(.325,.265),stairStack);
      hi=mix(hi,vec2(.675,.805),stairStack);
    }
    if(factory){lo=vec2(.09,.55);hi=vec2(.91,.79);}
    lo=mix(lo,vec2(.04,.045),shop);hi=mix(hi,vec2(.96,.83),shop);
    vec2 gap=min(uv-lo,hi-uv);
    vec2 mask=smoothstep(-aa,aa,gap);
    float opening=mask.x*mask.y;
    vec2 edge=min(uv,1.-uv);
    float rib=lineSite(fract(uv.x*8.)-.5,.042,clamp(aa.x*8.,.02,.4));
    float seam=max(lineSite(edge.x,.004,aa.x),lineSite(edge.y,.009,aa.y));
    float wear=noiseSite(vec2(siteUV.x*4.,siteUV.y*.56)+face);
    float band=1.-smoothstep(.02,.09,edge.y);
    float shade=(.89+.17*wear)*(1.-.075*band-.15*seam*detail);
    if(factory){
      shade*=(1.-.17*rib*detail)*(.75+.25*smoothstep(.065,.085,uv.y));
    }
    if(home){
      // Recess shadow at the slab soffit, reflected light on its upper lip.
      float soffit=smoothstep(.73,.976,uv.y)*(1.-smoothstep(.976,1.,uv.y));
      float slab=lineSite(uv.y-.058,.022,aa.y);
      shade*=mix(.85,.99,balcony)*(1.-.24*soffit+.115*slab*detail);
    }
    if(strip||tower)shade*=.79+.19*smoothstep(.02,.17,edge.y);
    shade*=1.-.24*stairStack*(1.-.34*shop);
    diffuseColor.rgb*=shade;
    if(kind==6.&&cell.x==0.&&base>.5){
      // The centre bay of the selected exterior wall is a closed metal
      // shutter. Disable window reflections and interior light here.
      float top=fract(siteUV.z);
      float edgeX=abs(uv.x-.5);
      float jamb=lineSite(edgeX-.443,.017,aa.x);
      float rail=lineSite(uv.y-top,.022,aa.y);
      float slat=lineSite(fract(uv.y*22./top)-.5,.065,clamp(aa.y*22./top,.01,.45));
      float fine=1.-smoothstep(.009,.04,pixel.y/top);
      float shutter=(1.-smoothstep(.443-aa.x,.443+aa.x,edgeX))*
        (1.-smoothstep(top-aa.y,top+aa.y,uv.y));
      float frame=max(jamb*(1.-smoothstep(top,top+.04,uv.y)),rail*(1.-smoothstep(.44,.49,edgeX)));
      vec3 metal=mix(vec3(.125,.16,.19),vec3(.36,.39,.4),style);
      metal*=(.67+.33*smoothstep(0.,.18,top-uv.y))*(1.-.38*slat*fine);
      diffuseColor.rgb=mix(diffuseColor.rgb,metal,shutter);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.042,.058,.074),frame*detail);
      diffuseColor.rgb*=.62+.38*smoothstep(0.,.35,uv.y);
      opening=0.;mask.x=0.;
    }
    // Soft reveal under the head and a sunlit sill just below the opening.
    float sill=lineSite(uv.y-lo.y+.026,.012,aa.y)*mask.x;
    float head=1.-smoothstep(0.,.125,hi.y-uv.y);
    diffuseColor.rgb*=1.+.22*sill*detail;
    float depth=min(gap.x,gap.y);
    float frame=1.-smoothstep(.006-min(aa.x,aa.y),.033+min(aa.x,aa.y),depth);
    // Work in the clear opening so narrow stairs have a central sash,
    // bedrooms slide in pairs and living rooms keep a large central pane.
    float spanX=hi.x-lo.x;
    float sashX=(uv.x-lo.x)/spanX;
    float cut=home?.5:mix(.34,.64,step(.5,stack));
    if(tower||factory||stairStack>.5)cut=.5;
    else if(strip)cut=mix(.5,.28,step(.55,stack));
    float sideLite=home?(.185+.045*style):.23;
    float pair=max(living,shop);
    if(!home&&!factory&&!tower)pair=max(pair,1.-step(.285,stack));
    float splitDist=mix(abs(sashX-cut),abs(abs(sashX-.5)-(.5-sideLite)),pair);
    float vertical=lineSite(splitDist*spanX,.009,aa.x);
    float transom=home?mix(.62,.335,balcony):mix(.68,.71,shop);
    float across=lineSite(uv.y-transom,.008,aa.y);
    if(factory)across=0.;
    if(tower||strip)across*=.62;
    float bars=max(frame,max(vertical,across))*detail;
    float blindTop=hi.y-(hi.y-lo.y)*(.14+.63*fract(room*3.93));
    float blind=step(.54,.67*suite+.33*room)*smoothstep(blindTop-aa.y,blindTop+aa.y,uv.y);
    float drape=abs(sashX-.5+.085*(suite-.5));
    float curtain=step(.53,room)*smoothstep(.21+.10*suite,.25+.10*suite,drape);
    float screen=max(blind,curtain*.83);
    float corners=smoothstep(.0,.085,depth);
    float reveal=(.59+.41*corners)*(1.-.47*head*detail);
    vec3 pane=mix(vec3(.027,.048,.062),vec3(.058,.106,.133),siteUV.w);
    pane*=.58+.33*suite+.25*room+.15*uv.y;
    // Recessed shades and curtains vary by room, not by viewing angle.
    vec3 linen=mix(vec3(.155,.17,.18),vec3(.34,.301,.25),suite);
    pane=mix(pane,linen,screen*(.47+.26*room));
    float blade=abs(fract(uv.y*32.+row)-.5)-.25;
    pane*=1.+.24*blade*blind*(1.-smoothstep(.006,.021,pixel.y));
    // Alternating glazing and folds behind the glass, filtered at distance.
    float pleat=abs(fract(sashX*13.+suite)-.5);
    pane*=1.+.23*curtain*(pleat-.25)*(1.-smoothstep(.008,.035,pixel.x/spanX));
    pane*=.88+.12*smoothstep(.0,.15,uv.x-lo.x);
    vec3 trim=mix(vec3(.044,.052,.058),vec3(.16,.19,.20),siteUV.w);
    if(!home&&!factory)trim*=1.25+.35*style;
    if(home)trim=mix(vec3(.12,.14,.15),vec3(.43,.45,.45),style);
    vec3 panel=mix(pane*reveal,trim*(.61+.52*uv.y),bars);
    float guard=0.;
    if(home&&balcony>.5){
      // Rail faces stand in front of glass, including at night. A glazed
      // parapet or fine pickets are chosen per building, never per room.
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
    diffuseColor.rgb=mix(diffuseColor.rgb,panel,opening);
    diffuseColor.rgb*=.55+.45*smoothstep(0.,4.5,sitePos.y);
    float glint=.78+.36*room+.08*step(cut,sashX)*detail;
    siteGlass=opening*min(1.,glint)*(1.-bars*.95)*(.84+.16*reveal)*(1.-.36*screen)*(1.-guard);
    // Light neighbouring rooms together. Avoid an all-white rectangular
    // patch by keeping the window frames, shades and ceiling gradient.
    float occupied=smoothstep(.55,.76,suite*.45+row*.23+room*.32+.13*shop);
    float light=(1.-guard)*occupied*siteNight*opening*(1.-bars*.99)*reveal;
    float ceiling=.48+.63*smoothstep(lo.y,hi.y,uv.y);
    float divider=.55+.45*smoothstep(.035,.12,abs(uv.x-.16-.55*room));
    vec3 lamp=mix(vec3(1.,.52,.245),vec3(.74,.86,1.),smoothstep(.3,.85,fract(row+suite*.45)));
    siteEmission=lamp*light*(.32+1.05*room)*ceiling*mix(1.,divider,detail)*(1.-.5*screen);
  }else{
    diffuseColor.rgb*=.78+.38*mottling;
    if(siteUV.z<-.9){
      vec2 aa=clamp(fwidth(siteUV.xy)*.55,.005,.42);
      vec2 edge=abs(fract(siteUV.xy+.5)-.5);
      float joint=lineSite(edge.x,.016,aa.x);
      float fade=1.-smoothstep(.12,.47,aa.x);
      diffuseColor.rgb*=1.-joint*fade*(siteUV.z<-1.5?.27:.14);
      diffuseColor.rgb*=1.-.08*lineSite(edge.y,.008,aa.y)*(1.-smoothstep(.1,.4,aa.y));
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.65,.71,.78),siteSnow*.77);
    }
  }
`,bs=`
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
`,ys=900,Lt=.72,so=12;function ws(e){const t=e.length,i=e.map(([l,s],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-l,d-s);return{x:l,z:s,l:u,dx:(f-l)/u,dz:(d-s)/u}});let o=1/0,c=1;const a=[];for(let l=0;l<t;l++){const s=i.at(l-1),n=i[l],f=1+s.dx*n.dx+s.dz*n.dz;if(f<.22)return null;const d=(s.dz+n.dz)/f,u=-(s.dx+n.dx)/f;c=Math.max(c,Math.hypot(d,u)),a.push([d,u]);for(const h of i){if(h===s||h===n)continue;const p=n.x-h.x,m=n.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));o=Math.min(o,Math.hypot(p-g*h.dx,m-g*h.dz))}}const r=Math.min(.26,.41*o/c);return r>=.075?{edges:i,inner:a.map(([l,s],n)=>[i[n].x+r*l,i[n].z+r*s])}:null}function Ms(e){const t=e.reduce((r,l)=>r+l.x,0)/e.length,i=e.reduce((r,l)=>r+l.z,0)/e.length;let o=null,c=-1/0;function a(r,l){let s=!1,n=1/0;for(const d of e){const u=r-d.x,h=l-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>l!=d.z+d.dz*d.l>l&&u<h*d.dx/d.dz&&(s=!s)}const f=Math.min(n,6)-.06*Math.hypot(r-t,l-i);s&&n>4.16&&f>c+1e-6&&(c=f,o=[r,l])}a(t,i);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function ks({ring:e,H:t,U:i,V:o,shell:c,roof:a,quad:r,budget:l}){const s=e.length,n=2*s;if(s>36||n>l)return null;const f=ws(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=c.clone().multiplyScalar(1.09),m=([x,k])=>{const C=x-e[0][0],j=k-e[0][1];return[x,t+Lt,k,(C*i+j*o)/4,(-C*o+j*i)/4,-1]},g=([x,k],C)=>[x,t+C,k];for(let x=0,k=s-1;x<s;k=x++)r(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),r(g(d[x],0),g(d[k],0),g(d[k],Lt),g(d[x],Lt),h);const b={rise:Lt,quads:n};if(t<24||l-n<so)return b;const y=Ms(u);if(!y)return b;const w=(x,k,C,j=!1)=>[y[0]+x*i-k*o,t+C,y[1]+x*o+k*i,x/3,k/3,j?-1:0],S=(x,k,C=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,D])=>w(j*(2.45+k),D*(1.65+k),x,C)),M=S(.035,0),z=S(1.93,0),v=S(2.12,.09);r(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)r(M[k],M[x],z[x],z[k],c),r(z[k],z[x],v[x],v[k],h);r(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])r(w(-1.5,x,.93),w(-.1,x,.93),w(-.1,x,1.52),w(-1.5,x,1.52),h);return b.quads+=so,b}const Ss={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},zs=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),js=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function As(e){const t=e.roadClass==="track",i=js.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[c,a]=Ss[zs.get(e.surface)||(o?"loose":"plain")],r=c>=3,l=e.lanes,s=!r&&!i&&!t&&Number.isInteger(l)&&l>0&&l<=12?l:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new pe(a);c===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=r||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new pe(8948104);return{paving:f,curb:u,margin:d,info:[c,s,n,i?2:t?1:0]}}function Cs(){const e=[];return{startRoad(t,i){const o=As(t);return e.push({first:i,info:o.info}),o},bindRoads(t){const i=t.attributes.position.count,o=new Uint8Array(i*4);for(let c=0;c<e.length;c++){const{first:a,info:r}=e[c],l=e[c+1]?.first??i;for(let s=a;s<l;s++)o.set(r,s*4)}t.setAttribute("roadInfo",new aa(o,4)),e.length=0}}}const Ps=`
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
      // Lane counts describe this carriageway only. A yellow centre
      // requires two opposing directions and an even division of lanes.
      float stride=2.*halfWidth/lanes;
      float across=siteUV.x+halfWidth;
      float id=floor(across/stride+.5);
      float lane=mod(across,stride)-stride*.5;
      polish=lineSite(abs(lane)-min(.76,stride*.26),.18,.24+edgeAA)*(.4+.6*patina);
      float shoulder=halfWidth>=3.?lineSite(halfWidth-dist-.24,.058,edgeAA):0.;
      if(id>0.&&id<lanes){
        bool divider=flags.z==1.&&id*2.==lanes;
        float dash=lineSite(mod(siteUV.y,8.)-4.,1.85,alongAA);
        float thickness=divider ? .095 : .076;
        float centreDist=abs(across-stride*id);
        // Pixel coverage instead of a hard threshold when orbiting out.
        float stripe=clamp((thickness+edgeAA-centreDist)/(2.*edgeAA),0.,min(1.,thickness/edgeAA));
        centre=divider?1.:0.;
        paint=stripe*(divider?1.:dash);
      }
      float wear=clamp(.89+.26*(aggregate-.5),.62,.98);
      paint=max(shoulder*.65*min(1.,.058/edgeAA),paint)*wear*(1.-smoothstep(.24,1.05,edgeAA));
    }
  }
  diffuseColor.rgb*=.98+.49*(aggregate-.5)+.18*(patina-.5)-.12*polish-.24*joints;
  vec3 marking=mix(vec3(.88,.87,.81),vec3(1.,.53,.013),centre);
  diffuseColor.rgb=mix(diffuseColor.rgb,marking,paint);
  float damp=siteWet*clamp(.78+.4*(patina-.5)+.1*polish,.55,1.);
  diffuseColor.rgb*=1.-damp*(loose ? .46 : .36);
  float dusting=siteSnow*smoothstep(.23,.78,aggregate+.21*(patina-.5)-.24*polish);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.61,.67,.73),dusting);
`;function Fs(){const e={value:0},t={value:0},i={value:0},o={value:0},c=l=>{const s=new bo({vertexColors:!0,side:Et,roughness:l?.98:.8});return s.customProgramCacheKey=()=>l?"site-road-finish-v4":"site-facade-v3",s.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(l?`varying vec4 surfaceInfo;
`:"");n.vertexShader=f+(l?`attribute vec4 roadInfo;
`:"")+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${l?"surfaceInfo=roadInfo;":""}`),n.fragmentShader=f+`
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
        `+(l?Ps:vs)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(l?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),l?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${bs}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.18);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.78);
          }
          #include <opaque_fragment>`))},s},a=c(!0),r=c(!1);return{road:a,wall:r,...Cs(),setAerial(l){o.value=+(l===!0)},apply(l){e.value=+!!l.night,t.value=+(l.weather==="rain"),i.value=+(l.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function Ds(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,o=320,c=document.createElement("canvas");c.width=c.height=i;const a=c.getContext("2d");if(!a)return null;const r=new Cn(c),l=new vo({map:r,transparent:!0,depthWrite:!1,color:924456}),s=new it(new Pt(o,o),l);s.position.y=.145,s.rotation.x=-Math.PI/2,s.renderOrder=4,s.userData.siteBackdrop=!0,s.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,b,y]=p?.dir||[.42,.76,-.35],w=-g/Math.max(b,.26),S=-y/Math.max(b,.26),M=[w.toFixed(2),S.toFixed(2),h,u,m].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/o,0,0,i/o,i/2,i/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:v,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=w*v,C=S*v;for(let j=0,D=z.length-1;j<z.length;D=j++){const[A,E]=z[D],[T,U]=z[j];(T-A)*C-(U-E)*k<=0||(a.moveTo(A,E),a.lineTo(T,U),a.lineTo(T+k,U+C),a.lineTo(A+k,E+C),a.closePath())}}a.fill();for(const{x:z,z:v,r:x,h:k,evergreen:C}of t){const j=w*k*.66,D=S*k*.66;if(!(Math.abs(z)>o/2+30||Math.abs(v)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,v,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!C?.3:1);for(let A=0;A<5;A++){const E=A*2.4+z,T=A?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+T*Math.cos(E),v+D*(.83+.09*A)+T*Math.sin(E),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:v}of e)if(v?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of z)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}r.needsUpdate=!0}}return{mesh:s,paint:d,refresh(){f&&(n="",d(...f))},dispose(){s.geometry.dispose(),l.dispose(),r.dispose()}}}function _s(e,t,{e:i,s:o}){const c=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(c),r=e.get(i.line)||[];for(const l of[-1,1]){const s=o+l*i.r/c,n=Math.min(1.5,.38*i.r);s<-n||s>t.length+n||r.push({c:t,side:l,at:s,half:a})}r.length&&e.set(i.line,r)}function Es(e,t,i,o){if(!t?.length)return[];const{a:c,b:a,normalA:r,normalB:l,side:s,width:n}=e,f=[(c[1]-a[1])/o,(a[0]-c[0])/o],d=(w,S=f)=>w.map((M,z)=>M-s*(n/2+.15)*S[z]),u=d(c,r),h=d(a,l),[p,m]=i(u),[g,b]=i(h),y=[];for(const w of t){if(w.side!==s)continue;const{c:S,at:M,half:z}=w,v=(g-p)*S.dz-(b-m)*S.dx;if(Math.abs(v)<.76*Math.hypot(g-p,b-m)||Math.abs(v)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/v,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(b-m)*x)*S.dz;if(Math.abs(k-M)>1.6)continue;const C=x*o,j=z*o/Math.abs(v);if(C+j+1.2<0||C-j-1.2>o)continue;const D=u.map((A,E)=>A+(h[E]-A)*x);y.push({lo:C-j,hi:C+j,point:D})}return y}function Is(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:o,hi:c,point:a})=>t>o-1.2&&t<c+1.2&&Te(e,a,!1)<2.25)}function Ns(e,t){const i=[];for(const{lo:c,hi:a}of e)for(const r of[c-1.2,c,a,a+1.2])r>.001&&r<t-.001&&i.push(r);function o(c){let a=0;for(const{lo:r,hi:l}of e)a=Math.max(a,1-Math.max(r-c,c-l,0)/1.2);return a}return{rows:i,depth:o}}function ro(e,t){const i=[],o=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.5))continue;let l=0;for(let s=1;s<a.points.length;s++){const[n,f]=a.points[s-1],[d,u]=a.points[s],h=Math.hypot(d-n,u-f);h<.01||(i.push({line:a,x:n,z:f,u:d,v:u,start:l,length:h,r,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-r,right:Math.max(n,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),l+=h)}}function c(a,r,l,s,n){if(a.r<3)return;const f=o.get(a.line)||[],d=a.start+Math.max(0,Math.min(r,a.length)),u=(l.r+a.r*n+.55)/s,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-r,-u),b=Math.min(a.length-r,u);const y=a.dx*l.dx+a.dz*l.dz;if(Math.abs(y)>1e-8){const w=(a.x+r*a.dx-l.x)*l.dx+(a.z+r*a.dz-l.z)*l.dz,S=a.r*s+.55,M=(-S-w)/y,z=(l.length+S-w)/y,v=(-.55-w)*y,x=(l.length+.55-w)*y,k=(l.r+.55)*s;g=Math.max(g,Math.min(M,z),Math.min(v,x)-k),b=Math.min(b,Math.max(M,z),Math.max(v,x)+k)}b>g&&(p=Math.min(p,a.start+r+g),m=Math.max(m,a.start+r+b))}f.push([p,m]),o.set(a.line,f)}i.sort((a,r)=>a.left-r.left);for(let a=0;a<i.length;a++){const r=i[a];for(let l=a+1;l<i.length&&i[l].left<=r.right;l++){const s=i[l];if(r.line===s.line||r.high<s.low||r.low>s.high||r.r<3&&s.r<3||r.line.bridge===!0!=(s.line.bridge===!0))continue;const n=r.dx*s.dz-r.dz*s.dx,f=Math.abs(n);if(f<.2)continue;const d=s.x-r.x,u=s.z-r.z,h=(d*s.dz-u*s.dx)/n,p=(d*r.dz-u*r.dx)/n;if(h<-s.r||h>r.length+s.r||p<-r.r||p>s.length+r.r)continue;const m=Math.abs(r.dx*s.dx+r.dz*s.dz);c(r,h,s,f,m),c(s,p,r,f,m)}}for(const a of o.values())a.sort((r,l)=>r[0]-l[0]);return o}function Bo(e,t,i){if(!e)return[[0,1,1]];const o=[];let c=0;for(const[a,r]of e){if(a>=t+i)break;const l=Math.max(0,(a-t)/i),s=Math.min(1,(r-t)/i);s<=c||(l>c&&o.push([c,l,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=s:o.push([Math.max(c,l),s,0]),c=s)}return c<1&&o.push([c,1,1]),o}function To(e,t){const i=[];for(let o=1;o<e.length-1;o++){const[c,a]=e[o],r=e[o-1],l=e[o+1],s=c-r[0],n=a-r[1],f=l[0]-c,d=l[1]-a,u=Math.hypot(s,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(s*f+n*d)/(u*h);p<.5||t*Math.abs(s*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(i[o]=[(n/u+d/h)/p,-(s/u+f/h)/p])}return i}const Rs=new Set(["primary","secondary","tertiary"]),Bs=new Set(["minor","residential","unclassified","service"]),Uo=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Yt=e=>!!e&&e!=="no"&&e!=="0",Lo=e=>Yt(e.bridge)||Yt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Ts(e){const t=Rs.has(e.roadClass);return(t||Bs.has(e.roadClass))&&!Yt(e.ramp)&&!Yt(e.motorroad)&&!Lo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Us(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||Lo(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(Uo))return;const o=i.map(t),[c,a]=o[0],[r,l]=o.at(-1),s=Math.hypot(r-c,l-a);if(!Number.isFinite(s)||s<2||s>74)return;const n=(r-c)/s,f=(l-a)/s;let d=0;for(const[u,h]of o){const p=(u-c)*n+(h-a)*f;if(p<d-.06||Math.abs((u-c)*f-(h-a)*n)>.62)return;d=p}return{x:c,z:a,dx:n,dz:f,length:s,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ls(e,t){const i=[];for(const o of e.roads){if(!o||!Ts(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(i.length+o.points.length>6144)return[];if(!o.points.every(Uo))continue;const c=o.points.map(t),a=o.width/2,r=To(c,a+.45),l=[];let s=0;for(let n=1;n<c.length;n++){const[f,d]=c[n-1],[u,h]=c[n],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,b={x:f,z:d,dx:m,dz:g,len:p,start:s,r:a,line:o,edges:l,p:r[n-1],q:r[n]};l.push(b),i.push(b),s+=p}}return i}function Vs(e,t){const i=[];for(const o of t){const c=o.dz*e.dx-o.dx*e.dz;if(Math.abs(c)<.86)continue;const a=e.x-o.x,r=e.z-o.z,l=(r*e.dx-a*e.dz)/c;if(l<-.001||l>o.len+.001)continue;const s=(r*o.dx-a*o.dz)/c,n=s*Math.abs(c),f=(e.length-s)*Math.abs(c);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(l,o.len));if(i.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=o.r-.42,h=-Math.min(u,(c>0?n:f)-.12),p=Math.min(u,(c>0?f:n)-.12);p-h<2||i.push({e:o,at:d,s,lo:h,hi:p,skew:(o.dx*e.dx+o.dz*e.dz)/c})}return i.sort((o,c)=>o.s-c.s),i.some((o,c)=>c&&o.s-i[c-1].s<o.e.r+i[c-1].e.r-.1)?[]:i}function Os(e,{e:t,at:i,lo:o,hi:c,skew:a},r,l,s){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((c-o)/.92)),u=(c-o)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let b=0;b<d;b++){const y=o+b*u+h,w=o+(b+1)*u-h,S=i+(y+w)*a*.5,M=e.kind===1?(w-y)*a*.5:0;for(const[z,v]of f){const x=S+z,k=S+v,C=x-Math.abs(M),j=k+Math.abs(M);if(m=Math.min(m,C),g=Math.max(g,j),C<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=j)break;if(D.start+D.len<=C)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=s)return;const A=(T,U)=>{const W=Math.min(1,Math.max(0,(T-D.start)/D.len)),q=(D.p?.[0]??D.dz)*(1-W)+(D.q?.[0]??D.dz)*W,J=(D.p?.[1]??-D.dx)*(1-W)+(D.q?.[1]??-D.dx)*W;return[D.x+D.dx*D.len*W+U*q,.132,D.z+D.dz*D.len*W+U*J]},E=[A(x+M,w),A(x-M,y),A(k-M,y),A(k+M,w)];if(![0,2].some(T=>E.every(U=>U[T]>(T===0?r:l)/2+.35)||E.every(U=>U[T]<-(T===0?r:l)/2-.35)))return;p.push(E)}}}return p.length?{pieces:p,start:m,end:g}:null}function Gs(e,t,i,o,c=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=Ls(e,t);if(!r.length)return[];const l=globalThis.window?.__neoMemTier?176:416,s=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Us(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=r.length)<0||s.length>=l)break;if(!bn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,o/2+.35))for(const h of Vs(u,r)){const p=h.e.line,m=n.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Os(u,h,i,o,l-s.length);!g||m.some(([b,y])=>b<g.end+.1&&y>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(p,m),a&&_s(a,u,h),s.push(...g.pieces))}}for(const[u,h]of n)c.set(u,[...c.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return s}const Ws=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function qs(e,t,i){const o=e.points;if(e.bridge||!Ws.has(e.roadClass)||o.length<3||i.left<4)return e;const c=e.width,a=c/2;if(!(c>=3&&c<=40))return e;const r=[o[0]];let l=0;for(let s=1;s<o.length-1;s++){const n=o[s],[f,d]=n,u=f-o[s-1][0],h=d-o[s-1][1],p=o[s+1][0]-f,m=o[s+1][1]-d,g=Math.hypot(u,h),b=Math.hypot(p,m);l+=g;const y=Math.atan2(u*m-h*p,u*p+h*m),w=Math.abs(y);if(w<.045||w>1.96||Math.min(g,b)<.85){r.push(n);continue}const S=Math.tan(w/2),M=Math.min(Math.max(13,c*3.1),.43*Math.min(g,b)/S,Math.min(3.4,c*.29)/(1-Math.cos(w/2))),z=M*S,v=Math.max(3,Math.ceil(w/.063));if(M<a+3.2||v>i.left||t?.some(([A,E])=>A<l+z&&E>l-z)){r.push(n);continue}const x=u/g,k=h/g,C=Math.sign(y),j=f-x*z,D=d-k*z;r.push([j,D]);for(let A=1;A<v;A++){const E=w*A/v,T=M*Math.sin(E),U=C*M*(1-Math.cos(E));r.push([j+x*T-k*U,D+k*T+x*U])}r.push([f+z*p/b,d+z*m/b]),i.left-=v}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function Xs(e){const t=new Map,i=ro(e.roads,t),o={left:640},c=new Map,a=e.roads.map(l=>{const s=qs(l,t.get(l),o);return s!==l&&c.set(l,s),s});if(!c.size)return{visual:e,junctions:i};const r={...e,roads:a};return e.full&&(r.full={...e.full,roads:e.full.roads.map(l=>c.get(l)||l)}),{visual:r,junctions:ro(a)}}const Hs=new pe(5398890),$s=new pe(12502728),dn=new pe(3752776),Vt=.12,xt=.24,Ot=.31;function Ks(e,t,i,o,c,a=Hs){const r=[];for(const[u,h]of e){const p=r.at(-1);if(!p){r.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,b=Math.hypot(m,g);b<.01||(p.n=[g/b,-m/b],r.push({x:u,z:h,along:p.along+b}))}if(r.length<2)return;const l=r.at(-1).along,s=Math.min(1.5,l/3),n=[],f=[],d=t+.45;for(let u=0;u<r.length;u++){const h=r[u],p=r[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}c.push({pts:n.concat(f.reverse()),H:xt});for(let u=1;u<r.length;u++){const h=r[u-1],p=r[u],m=p.along-h.along,g=(y,w,S,M=0,z=0)=>{const v=(y-h.along)/m,x=Math.max(0,Math.min(1,y/s,(l-y)/s));return[h.x+(p.x-h.x)*v+w*(h.nx+(p.nx-h.nx)*v),S===0?0:Vt+(S-Vt)*x,h.z+(p.z-h.z)*v+w*(h.nz+(p.nz-h.nz)*v),w,y,M,z]},b=y=>o(g(y,-d,Vt),g(y,d,Vt),g(y,d,0),g(y,-d,0),dn);u===1&&b(0),u===r.length-1&&b(l);for(const[y,w,S]of Bo(i,h.along,m)){let M=h.along+y*m;const z=h.along+w*m;for(const v of[s,l-s,z])if(!(v<=M||v>z)){o(g(M,t,xt,t,S),g(M,-t,xt,t,S),g(v,-t,xt,t,S),g(v,t,xt,t,S),a);for(const x of[-1,1]){const k=(C,j,D,A,E)=>o(g(M,C*x,j),g(v,C*x,j),g(v,D*x,A),g(M,D*x,A),E);k(t,xt,t+.12,Ot,dn),k(t+.12,Ot,d,Ot,$s),k(d,Ot,d,0,dn)}M=v}}}}const Vo=new Set(["primary","secondary","tertiary"]),Oo=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),zn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),zt=e=>e!=null&&!["no","false","0"].includes(String(e));function Ys(e){return e.frontage===!1?!1:(Vo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!zt(e.bridge)&&!zt(e.tunnel)&&!e.tracktype&&!zt(e.ramp)&&!zt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Oo.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Zs(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Js(e){const t=[];for(const i of e.slice(0,650)){const o=i?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(zn))continue;let c=0,a=0;for(const[r,l]of o)c+=r,a+=l;t.push([c/o.length,a/o.length])}return t}function Qs({a:e,dx:t,dy:i,length:o},c){let a=0;for(const[r,l]of c){const s=r-e[0],n=l-e[1],f=s*t+n*i;if(f>=-30&&f<=o+30&&Math.abs(t*n-i*s)<=60&&++a>=3)return!0}return!1}function er(e,t){const{line:i,a:o,dx:c,dy:a,length:r}=e;let l=0,s;for(const n of t){if(n.line===i||!(n.oneway||e.oneway)||Math.abs(n.dx*c+n.dy*a)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*c+d*a,h=u+n.length*(n.dx*c+n.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(r,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*r,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const b=((p+m)*.5-u)/(h-u),y=c*d-a*f+b*n.length*(c*n.dy-a*n.dx),w=(i.width+n.line.width)*.5;if(Math.abs(y)<w*.55||Math.abs(y)>w+10)continue;const S=y>0?1:2;if(g){const M=s;if(s={q:n,side:S,span:m-p},!M||M.side!==S||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*c+n.dy*a)<1-1e-8||M.span+m-p<r-1e-8)continue}l|=S}return l}function tr(e,t,i){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const c=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=i*c;(o<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(c):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function nr(e){if(!Array.isArray(e?.roads))return[];const t=Js(Array.isArray(e.buildings)?e.buildings:[]),i=[],o=[];let c=2048;for(const r of e.roads.slice(0,130)){if(!r||!Ys(r)||!Array.isArray(r.points))continue;const l=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,s=zt(r.oneway)||r.paintFlow==="one-way";for(let n=1;n<r.points.length&&c>0&&i.length<768;n++,c--){const f=r.points[n-1],d=r.points[n];if(!zn(f)||!zn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&i.push({line:r,explicit:l,oneway:s,index:n,a:f,b:d,dx:u/p,dy:h/p,length:p})}}i.sort((r,l)=>Number(l.explicit)-Number(r.explicit));const a=new Map;for(const r of i){const{line:l,a:s,b:n,dx:f,dy:d,explicit:u}=r,h=l.lanes>=4&&l.width>=10&&Oo.has(l.surface);if(!u&&(!Vo.has(l.roadClass)||l.width<5||!h&&!Qs(r,t)))continue;const p=er(r,i),m=l.width>=10||l.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||Zs(l,g)===!1)continue;const b=g>0?l.walkWidthLeft:l.walkWidthRight,y=Number.isFinite(b)&&b>=.8&&b<=10?b:m,w=g*(l.width*.5+y*.5+.15),S=([v,x])=>[v-d*w,x+f*w],M={a:S(s),b:S(n),width:y,owner:l,side:g},z=a.get(g);if(z?.line===l&&tr(z,{...r,edge:M},w),a.set(g,{...r,edge:M}),o.push(M),o.length===384)return o}}return o}const lo=e=>Number.isFinite(e)&&Math.abs(e)<=tt+.01,or=e=>Array.isArray(e)&&e.length===2&&lo(e[0])&&lo(e[1]),Dn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(or),hn=e=>Dn(e,3)&&Math.abs(Pn(e))>2,pn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],Zt=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),jn=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function ar({latitude:e,longitude:t}={}){const i=[[0,-tt],[0,tt],[1,-tt],[1,tt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,c=2**14,a=2*Math.PI*6378137*Math.cos(o)/c,r=(t+180)*c/360,l=(1-Math.asinh(Math.tan(o))/Math.PI)*c/2;i.push([0,(Math.round(r)-r)*a],[1,(l-Math.round(l))*a])}return(o,c)=>i.some(([a,r])=>Math.abs(o[a]-r)<.05&&Math.abs(c[a]-r)<.05)}function Go(e,t,i,o){const c=Zt(t,i);if(c<2)return!1;const a=(i[0]-t[0])/c,r=(i[1]-t[1])/c,l=d=>(d[0]-t[0])*a+(d[1]-t[1])*r,s=d=>(d[0]-t[0])*r-(d[1]-t[1])*a,n=l(e.a),f=l(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=c+1.5&&Math.abs(n-f)>=.96*Zt(e.a,e.b)&&Math.max(Math.abs(s(e.a)),Math.abs(s(e.b)))<=o}function ir(e,t,i,o){const c=e.full?.roads||e.roads;if(!Array.isArray(c)||c.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(r.kind==="hedge")continue;const l=jn(r.a,r.b,.5);for(const s of i){const n=s.points;if(a-=n.length,a<0)return;if(s.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!o(u,p)&&Go(r,u,p,8)}))continue;const f=Te(s,l,!0);if(f<.25||f>64)continue;c.every(u=>!Dn(u?.points,2)||(a-=u.points.length,a<0)?!1:Te(u,l,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function sr(e){const t=[],i=ar(e?.origin||{}),o=new Set;let c=1600;function a(n,f,d,u=!1){const h=Zt(n,f);if(h<.5||h>c||t.length>=160||i(n,f))return;const p=[n,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");o.has(p)||(o.add(p),c-=h,t.push({a:n.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const n of pn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(n?.kind)||!Dn(n.points,2))){for(let f=1;f<n.points.length;f++)if(a(n.points[f-1],n.points[f],n.kind),t.length>=160||c<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=pn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!hn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Pn(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return ir(e,t,r,i),t;const l=t.filter(n=>n.kind!=="hedge");let s=5e5;for(const n of pn(e.estates,20)){if(!hn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(hn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(s-=u,s>=0&&Te(n,p,!0)===0);if(!r.some(p=>p.points.every(h))){if(s<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],b=Zt(m,g);if(i(m,g))continue;for(const x of l)!x.residential&&Go(x,m,g,1.5)&&(x.residential=!0);if(b<6||t.length>=160||c<.5)continue;const y=(g[0]-m[0])/b,w=(g[1]-m[1])/b,S=x=>(x[0]-m[0])*y+(x[1]-m[1])*w,M=x=>Math.abs((x[0]-m[0])*w-(x[1]-m[1])*y)<1.5;if(t.some(x=>M(x.a)&&M(x.b)&&Math.min(S(x.a),S(x.b))<b&&Math.max(S(x.a),S(x.b))>0))continue;const z=Math.ceil(b/32),v=Math.min(3,b*.2)/b;for(let x=0;x<z&&(a(jn(m,g,x/z+v),jn(m,g,(x+1)/z-v),"hedge",!0),!(t.length>=160||c<.5));x++);}}return t}function rr(e,t,i,o,c=[0,0],a){const r=nr(e),l=sr(e),s=[];if(!r.length&&!l.length)return s;const n=(M,z)=>M&&M[0]*M[0]+M[1]*M[1]>4/3?Math.hypot(...M)*(z/2+.15):0,f=r.reduce((M,z)=>Math.max(M,z.width*.5+.75,n(z.normalA,z.width),n(z.normalB,z.width)),2),d=new Map,u=M=>Math.floor(M/14),h=e.full||e;let p=42e3,m=12e5;function g(M,z,v=!1,x=!1){const k=M.points;if(!k?.length)return;let C=1/0,j=1/0,D=-1/0,A=-1/0;for(const[U,W]of k)C=Math.min(C,U),D=Math.max(D,U),j=Math.min(j,W),A=Math.max(A,W);const E=z+f,T={row:M,r:z,closed:v,gate:x,cost:k.length+(M.holes||[]).reduce((U,W)=>U+W.length,0)};for(let U=u(C-E);U<=u(D+E);U++)for(let W=u(j-E);W<=u(A+E);W++){if(--p<0)return;const q=U*100+W;d.has(q)||d.set(q,[]),d.get(q).push(T)}}for(const M of h.roads||[])M.bridge||g(M,Math.min(20,M.width/2||2.5)+.33);for(const M of h.buildings||[])g(M,.32,!0);for(const M of e.extra||[])g(M,.32,!0);for(const M of h.land||[])["water","beach"].includes(M.kind)&&g(M,.3,!0);for(const M of e.gates||[])g({points:[M]},2.5,!1,!0);const b=new Set;for(const M of e.roads||[])!M.bridge&&Te(M,c,!1)<(M.width/2)**2&&b.add(M);const y=(M,z,v,x,k)=>{const[C,j]=t(M);if(Math.max(Math.abs(M[0]),Math.abs(M[1]))+z>tt||So(e,M)||!b.has(v)&&Math.abs(C)<i/2+z+1&&Math.abs(j)<o/2+z+1)return!1;for(const{row:D,r:A,closed:E,gate:T,cost:U}of d.get(u(M[0])*100+u(M[1]))||[]){if(D===v||T&&v)continue;if((m-=U)<0||(T?(D.points[0][0]-M[0])**2+(D.points[0][1]-M[1])**2:Te(D,M,E))<(A+z)**2&&!(k.length&&Is(D,x,k)))return!1}return!0};let w=9e3;function S(M){const{a:z,b:v,owner:x,kind:k="walk",residential:C,side:j,normalA:D,normalB:A}=M,E=M.width??(k==="hedge"?.76:C?.5:.24),T=v[0]-z[0],U=v[1]-z[1],W=Math.hypot(T,U);if(!(W>.05))return;const q=Math.ceil(W/1.25),J=I=>[z[0]+T*I/q,z[1]+U*I/q],$=x?Es(M,a?.get(x),t,W):[],ne=Math.hypot(E/2,W/(2*q)),fe=n(D,E),de=n(A,E),R=fe&&!y(z,fe,x,0,$),Z=de&&!y(v,de,x,W,$);let le=-1;for(let I=0;I<=q;I++){if(--w<0||m<0||p<0||s.length>=420)return;if(I<q&&!(I===0&&R)&&!(I===q-1&&Z)&&y(J(I+.5),ne,x,(I+.5)*W/q,$))le<0&&(le=I);else if(le>=0){if((I-le)*W/q>=Math.min(W,k==="walk"?1.6:.8)){const L={a:J(le),b:J(I),kind:k,width:E,residential:C,side:j,dropA:le>0,dropB:I<q,normalA:le===0?D:null,normalB:I===q?A:null},K=le*W/q;if($.length&&(L.bands=$.filter(P=>P.hi+1.2>K&&P.lo-1.2<I*W/q).map(P=>({lo:P.lo-K,hi:P.hi-K}))),k==="walk"&&(L.normalA||L.normalB)){const P=_=>_?(T*_[0]+U*_[1])/W:0,N=j*(P(L.normalB)-P(L.normalA)),O=(I-le)*W/q;O+Math.min((-E/2-.15)*N,E/2*N)>.001?s.push(L):N<0&&L.dropA!==L.dropB&&!L.bands?.length&&(L.backLimit=(O-.02)/-N,s.push(L))}else s.push(L)}le=-1}}}for(const M of r)S(M);for(const{a:M,b:z,width:v}of s)g({points:[M,z]},v/2);for(const M of l)S(M);return s}const lr=`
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
    vec2 p=vec2(uv.x/.40,v/.20);
    p.x+=.5*mod(floor(p.y),2.);
    vec2 joint=abs(fract(p+.5)-.5)*vec2(.4,.2);
    float seam=1.-smoothstep(.002,.01+pixel*.22,min(joint.x,joint.y));
    float variation=edgeHash(floor(p))-.5;
    vec3 paving=mix(vec3(.39,.35,.31),vec3(.32,.32,.31),.46+.42*variation);
    paving*=1.+(.18*variation-.24*seam)*closeUp;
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
    tone*=(1.+.22*speckle)*(1.-.28*(1.-smoothstep(-.18,-.03,offset)));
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
    float post=abs(fract(uv.x/2.+.5)-.5);
    float picket=abs(fract(uv.x/.13+.5)-.5);
    if(v>.24&&v<1.24&&post>.025&&abs(v-.38)>.026&&picket>.09&&pixel<.14)discard;
    tone=v<.24?vec3(.31,.31,.29):vec3(.065,.086,.089);
    if(v>.24)tone=mix(tone,vec3(.145,.17,.154),1.-closeUp);
  }else{
    float leaves=edgeHash(floor(foliageUV*8.))-.5;
    float clump=edgeHash(floor(foliageUV*1.63))-.5;
    float twig=edgeHash(floor(foliageUV*26.))-.5;
    vec3 shrub=mix(vec3(.054,.107,.043),vec3(.165,.236,.083),smoothstep(.12,1.,v));
    shrub*=1.+.27*clump+.65*leaves*closeUp+.65*twig*fine;
    tone=v<.21?vec3(.225,.211,.189):shrub;
  }
  diffuseColor.rgb*=tone*(1.-.24*edgeRain);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.63,.66,.71),edgeSnow*(kind<.5?.65:.12));
`;function cr(){const e=new jt({side:Et}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=o=>{t.value=+(o==="rain"),i.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:i}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+lr)},e}function fr(e,t,i){if(!e.length)return null;const o=[],c=[];let a=0,r=0;function l(u,h,p){for(const m of[u,h,p])o.push(m[0],m[1],m[2]),c.push(m[3],m[4],m[5],m[6])}function s(u,h,p,m){l(u,h,p),l(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:b,dropB:y,side:w,normalA:S,normalB:M,bands:z,backLimit:v}of e){let ne=function(I,L,K,P,N,O){const _=ee=>[[-K,P],[-K,N],[K,N],[K,P]].map(([G,oe])=>{const re=$(ee,G,oe);return re[6]=O,re}),V=_(I),Y=_(L);for(let ee=0;ee<4;ee++){const G=(ee+1)%4;s(V[ee],V[G],Y[G],Y[ee])}s(...V),s(...Y.reverse())},le=function(I){U?U!==2&&s(...I):(s(I[0],I[1],I[3],I[6]),l(I[1],I[2],I[3]),s(I[3],I[4],I[5],I[6]))};const[x,k]=t(u),[C,j]=t(h),D=Math.hypot(C-x,j-k),A=(C-x)/D,E=(j-k)/D,T=p*.5,U={walk:0,wall:1,fence:2,hedge:3}[m],W=I=>{if(!I)return[-E,A];const L=t(I);return[L[0]-n[0],L[1]-n[1]]},q=W(S),J=W(M),$=(I,L,K)=>{const P=I/D,N=q[0]*(1-P)+J[0]*P,O=q[1]*(1-P)+J[1]*P;return[x+A*I+N*L,K,k+E*I+O*L,I,U?K:L*w,T,U]};if(U?r+=D:a+=D,g){const I=m==="hedge",L=I?.41:m==="wall"?1.44:1.03;if(ne(0,D,I?.33:.135,0,L,4),ne(0,D,I?.37:.175,L,L+.085,6),!I){const K=Math.max(1,Math.round((D-.5)/4.2));for(let P=0;P<=K;P++){const N=.25+(D-.5)*P/K;if(P&&D<1.05)break;ne(N-.206,N+.206,.206,0,L+.24,5),ne(N-.245,N+.245,.245,L+.24,L+.34,6)}continue}}const fe=z?.length?Ns(z,D):null,de=I=>{const L=m==="hedge",K=m==="fence",P=Math.min(1,b?I:1,y?D-I:1);if(!U){const Y=fe?.depth(I)??0,ee=v??T,G=Math.min(P,1-Y),oe=.126+.144*G,re=[$(I,(-T-.15)*w,.06),$(I,(-T-.15)*w,oe-.022),$(I,(-T-.127)*w,oe),$(I,(-T-.025)*w,oe),$(I,-T*w,.126+.124*G),$(I,ee*w,.126+.124*P),$(I,ee*w,.06)];if(Y)for(const se of re)se[6]=-Y;return re}const N=L?.94+.055*Math.sin((x+k+I)*1.7):1.31,O=L?T*(.81+.07*Math.sin(x+3*I+k)):T;if(K)return[$(I,0,0),$(I,0,N)];const _=g?.495:0,V=g?.294:T;return[$(I,-V,_),$(I,-O,N),$(I,O,N),$(I,V,_)]},R=[0];if(m==="hedge")for(let I=1.6;I<D-.25;I+=1.6)R.push(I);if(!U){const I=Math.min(1,D/2);b&&R.push(I),y&&D-I>R.at(-1)&&R.push(D-I)}if(fe){R.push(...fe.rows),R.sort((I,L)=>I-L);for(let I=R.length-1;I>0;I--)R[I]-R[I-1]<.001&&R.splice(I,1)}R.push(D);let Z=de(0);S||le(Z);for(const I of R.slice(1)){const L=de(I);for(let K=1;K<L.length;K++)s(Z[K-1],Z[K],L[K],L[K-1]);Z=L}M||le(Z)}const f=new ut;f.setAttribute("position",new Oe(o,3)),f.setAttribute("edge",new Oe(c,4)),i?kn(f,i):f.computeVertexNormals();const d=new it(f,cr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),d.receiveShadow=!0,d}const lt=1024,mn=lt/2;let co;function ur(){const e=new Uint8Array(lt*lt*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let a=function(l,s,n,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),b=1/(n*n),y=1/(f*f);for(let w=Math.max(4,Math.floor(s)-g);w<=Math.min(mn-5,s+g);w++){const S=w-s;for(let M=Math.max(4,Math.floor(l)-m);M<=Math.min(mn-5,l+m);M++){const z=M-l,v=h*z+p*S,x=h*S-p*z;if(v*v*b+x*x*y>1)continue;const k=(c+w*lt+M)*4;u&&w>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},r=function(l,s,n,f,d,u){const h=Math.cos(n)*f,p=Math.sin(n)*f;if(a(l+h*.5,s+p*.5,f*.56,d,n,0),l+=h,s+=p,u>0){const m=(i()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const b=n+m+g*(.48+i()*.6),y=g===0?.75+i()*.12:.55+i()*.24;r(l-g*g*h*.19,s-g*g*p*.19,b,f*y,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*s;for(let g=0;g<(u?9:19);g++){const b=i()*6.283,y=Math.sqrt(i())*(u?16:27),w=3+i()*5;a(l+Math.cos(b)*y,s+Math.sin(b)*y,w,w*(.32+.29*i()),b+i()*.8,m*(.6+i()*.76))}}};const c=mn*((o&1)+(o>>1)*lt);r(256,6,1.57+(i()-.5)*.2,115,6,5);for(const l of[-1,1])r(256,56,1.57+l*(.64+.34*i()),85+i()*15,4,4)}return e}function dr(){co??=ur();const e=new yt(co,lt,lt);return e.generateMipmaps=!0,e.minFilter=ct,e.magFilter=ft,e.needsUpdate=!0,e}const Gt=new pe(6640192),fo=[6454582,8426309,5467701,6193214,3628611].map(e=>new pe(e)),gn=2*Math.PI,uo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function hr(e,t,i,o,c,a,r,l=0){const{pos:s,rgb:n,norm:f,uv:d,index:u}=e;let h=1021+((c+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*fo.length),g=fo[m],b=m===4&&p()>.32,y=o*(b?3.56:2.83+.85*p()),w=a+gn*p();e.shadows.push({x:t,z:i,r:o,h:y,evergreen:b});function S(v,x,k,C,j,D,A,E,T,U,W){return s.push(t+v,l+x,i+k),f.push(C,j,D),n.push(A.r*E,A.g*E,A.b*E),d.push(T,U,W),s.length/3-1}function M(v){u.push(v,v+1,v+2,v+2,v+3,v)}const z=s.length/3;for(let v=0;v<6;v++){const x=w+v*gn/6,k=Math.cos(x),C=Math.sin(x);S(.074*o*k,0,.074*o*C,k,0,C,Gt,.58,v,0,-1),S(.022*o*k,y*.69,.022*o*C,k,0,C,Gt,.93,v,y*.69,-1);const j=z+v*2,D=z+(v+1)%6*2;u.push(j,j+1,D,j+1,D+1,D)}for(let v=0;v<10;v++){const x=w+2.39996*v,k=Math.cos(x),C=Math.sin(x),j=v/9,D=y*(.245+.21*j),A=b?.72*(1-j)+.075:.72*(1-j)+.13*p(),E=o*Math.sqrt(1-A*A)*(b?.66:.92),T=y*(.7+.31*j+.19*(p()-.5)),U=o*A;if(v<5){const J=s.length/3;for(let $=0;$<3;$++){const ne=x+gn*$/3,fe=Math.cos(ne),de=Math.sin(ne);S(o*.044*fe,D,o*.044*de,fe,0,de,Gt,.74,$,D,-1)}S(k*U*.74,D+(T-D)*.74,C*U*.74,k,0,C,Gt,.78,1,T,-1),u.push(J,J+1,J+3,J+1,J+2,J+3,J+2,J,J+3)}const W=Math.floor(p()*4),q=(r?.79:1)*(.69+.41*p());M(s.length/3);for(const[J,$]of[[-1,0],[1,0],[1,1],[-1,1]]){const ne=k*U*$-C*E*J,fe=C*U*$+k*E*J,de=(W%2+.5+.496*J)*.5,R=(Math.floor(W/2)+.004+.992*$)*.5;S(ne,D+(T-D)*$,fe,k*.87-C*J,-.19+$,C*.87+k*J,g,q*(.27+.89*$+.19*j),de,R,b?1:0)}}}function ho(e,t,i,o){if(!i.pos.length)return;const c=new ut;for(const[s,n]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))c.setAttribute(s,new Oe(n,3));c.setIndex(i.index);const a=new jt({side:Et,vertexColors:!0}),r=dr();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=s=>{s.uniforms.seasonTint={value:o},s.uniforms.sprays={value:r},s.uniforms.leafSeason=e.userData.leafSeason,s.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),s.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec2 at=sprig.xy;
      vec3 coverage=texture2D(sprays,at).rgb;
      float pixel=length(fwidth(at))*1024.;
      if(sprig.z< -.5){
        float grain=sin(at.x*19.+sin(at.y*4.1))*sin(at.x*35.+at.y);
        diffuseColor.rgb*=1.+.24*grain*(1.-smoothstep(.025,.15,fwidth(at.x)));
      }else{
        float retain=sprig.z>.5?1.:leafSeason;
        float leaf=coverage.b*retain;
        float threshold=mix(.43,.12,smoothstep(2.,27.,pixel));
        if(max(leaf,coverage.g)<threshold)discard;
        vec3 hue=mix(seasonTint,vec3(.97,1.,1.),sprig.z*.72);
        vec3 foliage=diffuseColor.rgb*hue*(.28+1.39*coverage.r/max(.01,coverage.b));
        diffuseColor.rgb=mix(vec3(.085,.058,.038),foliage,smoothstep(.04,.34,leaf));
      }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      if(sprig.z>-.5)normal*=faceDirection;`)};const l=new it(c,a);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(l)}const ot=.06,po={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},pr={beach:ot+.001,estate:ot-.02,field:ot-.002,grass:ot,park:ot+.002,wood:ot+.004,water:ot+.006};function Jt([e,t],i){let o=!1;for(let c=0,a=i.length-1;c<i.length;a=c++){const[r,l]=i[a],[s,n]=i[c];l>t!=n>t&&e<r+(s-r)*(t-l)/(n-l)&&(o=!o)}return o}function vt([e,t],i,o,c=!0){for(let a=c?0:1,r=c?i.length-1:0;a<i.length;r=a++){const[l,s]=i[r],n=i[a][0]-l,f=i[a][1]-s,d=Math.max(0,Math.min(1,((e-l)*n+(t-s)*f)/(n*n+f*f||1)));if((e-l-n*d)**2+(t-s-f*d)**2<o*o)return!0}return!1}function xn(e,{points:t,holes:i},o){return vt(e,t,o)||Jt(e,t)&&!i?.some(c=>c?.length>=3&&Jt(e,c)&&!vt(e,c,o))}function vn(e,t,i,o,c,a){if(!i.length)return;const r=new ut;r.setAttribute("position",new Oe(i,3)),r.setAttribute("color",new Oe(o,3)),r.computeVertexNormals();const l=new bo({vertexColors:!0,roughness:c,side:Et}),s=new it(r,l);s.name=t,s.userData.siteBackdrop=s.userData.__noGtao=!0,s.receiveShadow=!0,e.add(s)}function mr(e){const t=e.filter(c=>c.kind==="park"&&c.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(c=>nn(c,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const o=c=>Math.round(c*1e6)/1e6;try{return yo.union(...i.map(c=>c.map(a=>a.map(([r,l])=>[o(r),o(l)])))).map(([c,...a])=>({kind:"park",points:c,holes:a}))}catch{return t}}function gr(e,t,i,o){const{rings:c}=e;if(!Fn(c[0],i,o,c.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,r=o/2+.4;try{return yo.difference(c,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([s,...n])=>nn({points:s,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const at=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*xr(e,t){const i=e.points.map(l=>l[0]),o=e.points.map(l=>l[1]),c=Math.max(...i),a=Math.max(...o),r=[];for(let l=Math.floor(Math.min(...i)/9)*9;l<=c;l+=9)for(let s=Math.floor(Math.min(...o)/9)*9;s<=a;s+=9){const n=l*487+s,f=[l+at(n)*4-2,s+at(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*r.sort((l,s)=>at(l.seed+31)-at(s.seed+31));else if(e.kind==="estate"){for(const l of r)l.rank=Math.sqrt(l.d)+at(l.seed+15)*83;yield*r.sort((l,s)=>l.rank-s.rank)}else yield*r.sort((l,s)=>l.d-s.d)}function vr({data:e,edges:t=[],bearing:i=0,offset:o=[0,0],w:c,d:a,shore:r,level:l,continuous:s=!1}){const n=new en;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=R=>Ft(R,i,o),d=[],u=[],h=[],p=[],m=[],g=[],b=[],y=[],w=[],S=[],M=i*Math.PI/180,z=Math.cos(M),v=Math.sin(M),x=[],k=(e.full?.land||e.land||[]).filter(R=>R.kind==="water"&&R.points?.length),C=mr(e.land||[]).sort((R,Z)=>Te(R,o,!0)-Te(Z,o,!0)),j=(e.estates||[]).filter(R=>R.points.length<=512).sort((R,Z)=>Te(R,o,!0)-Te(Z,o,!0)).slice(0,20).map(R=>({...R,kind:"estate"}));for(const R of[...C,...(e.land||[]).filter(Z=>Z.kind!=="park"),...j]){if(r&&R.kind==="beach"||!Object.hasOwn(po,R.kind)||!R.points?.length)continue;const Z=nn(R,f,2048);if(!Z)continue;const le=R.kind==="water"&&R.ocean===!0,I=gr(Z,le?"ocean":R.kind,c,a);if(le&&g.push(R),s&&R.kind==="wood"&&e.coverGrid?.some(N=>R.points.every(([O,_])=>O>=N.west-.01&&O<=N.east+.01&&_>=N.south-.01&&_<=N.north+.01))){I.length&&x.push(R);continue}if(!I.length)continue;const L=R.kind==="water",K=new pe(po[R.kind]),P=pr[R.kind];for(const{rings:N,faces:O}of I){const _=N.flat();for(const[V,Y,ee]of O)for(const G of[V,ee,Y]){const[oe,re]=_[G];if(le){p.push(oe,P,re),m.push(o[0]-z*oe-v*re,o[1]+v*oe-z*re);continue}if(R.kind==="beach"){u.push(oe,P,re),h.push(K.r,K.g,K.b);continue}L||d.push(o[0]-z*oe-v*re,o[1]+v*oe-z*re,R.kind==="estate"?-1:R.kind==="field"?2:R.kind==="wood"?1:0),(L?w:b).push(oe,P,re),(L?S:y).push(K.r,K.g,K.b)}}(R.kind==="wood"||R.kind==="park"||R.kind==="estate")&&x.push(R)}const D=()=>{vn(n,"지도 녹지",b,y,.96);const R=n.getObjectByName("지도 녹지");return R&&R.geometry.setAttribute("cover",new Oe(d,3)),Ki(n,R)};if(vn(n,"지도 수면",w,S,.34),u.length){vn(n,"지도 해변",u,h,1);const R=n.children.at(-1).material;R.onBeforeCompile=Z=>{Z.vertexShader=`varying vec2 sandPoint;
`+Z.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),Z.fragmentShader=`varying vec2 sandPoint;
`+Z.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const R=new ut;R.setAttribute("position",new Oe(p,3)),R.setAttribute("uv",new Oe(m,2));const Z=new it(R,ka(n,g,r));Z.name="지도 바다 · 해안선",Z.userData.siteBackdrop=Z.userData.__noGtao=!0,n.add(Z)}if(!x.length)return D(),n;const A=new Set,E=uo(),T=uo(),U=e.full||e,W=t.map(R=>({points:[R.a,R.b],radius:R.width/2})),q=(e.buildings||[]).filter(R=>R.residential&&R.sign&&R.height>=18),J=[...U.buildings||[],...e.extra||[]],$=(U.land||[]).filter(R=>R.points?.length);let ne=0,fe=x.filter(R=>R.kind==="wood").length;for(const R of x){const Z=R.kind==="estate",le=R.kind==="park",I=le?48:96;let L=I;if(R.kind==="wood"&&(L=A.size+Math.ceil((I-A.size)/fe),fe--),!(A.size>=L))for(const{p:K,seed:P}of xr(R,o)){if(A.size>=L)break;const N=le?1.68+at(P+2)*1.2:Z?1.72+at(P+2)*1.28:1.8+at(P+2)*1.55;if(Z){if(ne>=48)break;if(!q.some(V=>{const Y=Te(V,K,!0);return Y>16&&Y<361})||$.some(V=>xn(K,V,N)))continue}if(A.has(P)||!Jt(K,R.points)||vt(K,R.points,N)||R.holes?.some(V=>Jt(K,V)||vt(K,V,N))||k.some(V=>xn(K,V,N))||J.some(V=>xn(K,V,N))||W.some(V=>vt(K,V.points,V.radius+(Z?N:.4),!1))||U.roads?.some(V=>vt(K,V.points,N+(V.width||5)/2+.5,!1)))continue;const[O,_]=f(K);if(!(Math.abs(O)<c/2+N+1&&Math.abs(_)<a/2+N+1)){if(A.add(P),Z){ne++;const[V,Y]=K,ee=(G,oe)=>{const re=V+oe*N*Math.cos(G),se=Y+oe*N*Math.sin(G),[ke,Pe]=f([re,se]);b.push(ke,ot-.008,Pe),y.push(.14,.21,.075),d.push(re,se,-2-oe)};for(let G=0;G<10;G++)ee(0,0),ee((G+1)*Math.PI/5,1),ee(G*Math.PI/5,1)}hr(le||s&&!Z?E:T,O,_,N,P,i*Math.PI/180,R.kind==="wood",l?.(O,_)??0)}}}const de=D();return ho(n,"공원 조경 · 위치 추정",E,de),ho(n,"수림 표현 · 위치 추정",T,de),n}function br({data:e,bearing:t=180,offset:i=[0,0],w:o,d:c,terrain:a,connected:r=!1,wake:l}){const s=as({terrain:a,data:e,bearing:t,offset:i,w:o,d:c,connected:r}),n=new en;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,c/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=P=>Ft(P,t,i),p=Fs(),m=[],g=hs(l);let b=!1;const y=s?.connected?Sa(e,a):null,{visual:w,junctions:S}=Xs(e),M=new Map,z=Gs(w,h,o,c,S,M),v=rr(w,h,o,c,i,M),x=vr({data:w,edges:v,bearing:t,offset:i,w:o,d:c,shore:y,level:s,continuous:!!s?.connected});if(n.add(x),s)for(const P of x.children)(P.name==="지도 녹지"||P.name==="지도 해변")&&kn(P.geometry,s);const k=new Map,C=[],j=new Map;function D(P){return k.has(P)||k.set(P,{pos:[],rgb:[],attr:[]}),k.get(P)}function A(P,N,O,_,V){for(const Y of[N,O,_])P.pos.push(Y[0],Y[1],Y[2]),P.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)P.rgb.push(V.r,V.g,V.b)}function E(P,N,O,_,V,Y){A(P,N,O,_,Y),A(P,_,V,N,Y)}let T=ys,U=0,W=0,q=0,J=0,$=0;const ne=e.extra?[...e.buildings,...e.extra]:e.buildings,fe=s?.connected?e.distantBuildings:null;let de=0;for(let P=0;P<ne.length+(fe?.length||0);P++){const N=P>=ne.length,O=N?fe[P-ne.length]:ne[P],_=nn(O,h);if(!_)continue;const{rings:V,faces:Y}=_;if(Fn(V[0],o,c,V.slice(1))){!N&&!O.size&&q++;continue}const ee=V[0].reduce(([ue,be],[we,Me])=>[ue+we,be+Me],[0,0]),G=Math.min(N?650:400,Math.max(2,Number(O.height)||7)),oe=D(N?"skyline":Math.round(Math.atan2(ee[0],ee[1])*12/Math.PI)),re=s?s(ee[0]/V[0].length,ee[1]/V[0].length):0,se={mesh:{visible:!0},start:oe.pos.length/3,rings:V,H:G+re,base:re};(oe.parts??=[]).push(se),N||j.set(O,se);const{kind:ke,seed:Pe,pitch:Ue,levels:me,ux:Ze,uy:Le,shell:Ve,roof:Fe,accent:dt,design:he,hall:ze}=xs(O.points,G,O),Ne=new pe(Ve),je=new pe(Fe),Ae=Ne.clone().multiplyScalar(.68),De=V.flat(),ge=-Ze*d+Le*u,Ge=-Ze*u-Le*d,$e=ue=>{const[be,we]=De[ue],Me=be-De[0][0],Se=we-De[0][1];return[be,G,we,(Me*ge+Se*Ge)/(ke===4?.72:3.6),(-Me*Ge+Se*ge)/5,ke===4?-2:-1,Pe]};for(const[ue,be,we]of Y)A(oe,$e(ue),$e(we),$e(be),je);const nt=!N&&O.residential&&G>=18&&V.length===1&&T>0&&ks({ring:V[0],H:G,U:ge,V:Ge,shell:Ne,roof:je,quad:(...ue)=>E(oe,...ue),budget:T});if(nt&&(T-=nt.quads),!N)for(const ue of V)m.push({pts:ue,H:G,owner:se});const st=!N&&O.sign?ds(V[0],ge,Ge):null;for(const ue of V)for(let be=0,we=ue.length-1;be<ue.length;we=be++){const[Me,Se]=ue[we],[_e,Ee]=[ue[be][0]-Me,ue[be][1]-Se],xe=Math.hypot(_e,Ee);if(xe<1e-6)continue;const B=ze>0&&!N&&me===1&&ue===V[0]&&_e*ge+Ee*Ge<-.8*ze,X=B?2*Math.floor(xe/Ue/2)+1:Math.max(1,Math.round(xe/Ue)),H=B?6+Math.min(.86,4.2/(G-.23)):ke+.1+.8*((Pe+(be+1)*.61803398875)%1),ce=(ie,ae,Ie)=>[Me+ie*_e,ae,Se+ie*Ee,ie*X-(B?(X-1)/2:0),ae*me/(N?G:G-.23),Ie,Pe],te=(ie,ae,Ie,Je)=>E(oe,ce(0,ie,Je),ce(1,ie,Je),ce(1,ae,Je),ce(0,ae,Je),Ie);if(!N&&(O.levels||O.sign&&G>=18)&&ue===V[0]){const ie=new pe(dt??7049602),ae=new pe(10197902),Ie=Kt(xe);if(Ie<16&&(!O.housingFloors||Math.abs(_e*ge+Ee*Ge)<xe*.4)){te(0,3,ae,0),te(3,G-.23,Ne,0),st?.has(be)&&g.add(n,se,O.sign,Me,Se,_e,Ee,G,he);const Re=(Be,qe)=>[Me+Be*_e-Ee*.04/xe,qe,Se+Be*Ee+_e*.04/xe],ye=he?.stripe??.24,We=G*(he?.rise??1)-.23,Qe=(Be,qe,Mt,Ke,ht)=>E(oe,Re(Be,Mt),Re(qe,Mt),Re(qe,Ke),Re(Be,Ke),ht);Qe(.025,ye,3,We,ie),he&&(Qe(ye+.01,ye+.027,3,G-.23,Ae),Qe(.86,.98,3,Math.min(.39*G,15),ie),.13*G>3&&Qe(ye+.027,.86,3,Math.min(.13*G,5.5),ae))}else if(Ie<6)te(0,G-.23,Ne,xe>=2.1?H:0);else{const Re=Math.max(1,Math.round((xe+1e-9)/12)),ye=(We,Qe,Be,qe)=>[Me+We*_e-Be*Ee/xe,Qe,Se+We*Ee+Be*_e/xe,We*Re*3,Qe*me/(G-.23),qe,Pe];for(let We=0;We<Re;We++){const Qe=We/Re,Be=(We+1/3)/Re,qe=(We+1)/Re,Mt=(Ke,ht,_n,En,Wo,It)=>E(oe,ye(Ke,_n,ht,It),ye(En,_n,ht,It),ye(En,G-.23,ht,It),ye(Ke,G-.23,ht,It),Wo);Mt(Qe,0,0,Be,ie,H),Mt(Be,.57,0,qe,Ne,H);for(const Ke of[Be,qe])E(oe,ye(Ke,0,0,0),ye(Ke,0,.57,0),ye(Ke,G-.23,.57,0),ye(Ke,G-.23,0,0),Ae);E(oe,ye(Be,G-.23,0,0),ye(qe,G-.23,0,0),ye(qe,G-.23,.57,0),ye(Be,G-.23,.57,0),je)}}}else{const ie=O.residential&&G>=18&&Kt(xe)<=16&&Math.abs(_e*ge+Ee*Ge)<.2*xe;te(0,N?G:G-.23,Ne,!ie&&xe>2&&(G>=3.5||ze>0&&!N)?H:0)}N||(nt?te(G-.23,G+nt.rise,Ne,0):te(G-.23,G,Ae,0))}if(s){for(let ue=se.start*3+1;ue<oe.pos.length;ue+=3)oe.pos[ue]+=re;for(const ue of V)for(let be=0;be<ue.length;be++){const[we,Me]=ue.at(be-1),[Se,_e]=ue[be],Ee=Math.ceil(Math.hypot(Se-we,_e-Me)/(N?16:6));let xe=we,B=Me;for(let X=1;X<=Ee;X++){const H=X/Ee,ce=we+(Se-we)*H,te=Me+(_e-Me)*H,ie=is(s,xe,B,ce,te)-.2;ie<re-.2&&E(oe,[xe,ie,B],[ce,ie,te],[ce,re,te],[xe,re,B],Ae),xe=ce,B=te}}}se.end=oe.pos.length/3,N?de++:O.size?W++:U++}const R=D("roads");for(let P=0;P<e.roads.length;P++){const N=w.roads[P],{paving:O,curb:_,margin:V}=p.startRoad(N,R.pos.length/3),Y=N.points.map(h),ee=Math.max(.75,Math.min(20,N.width/2||2.5));if(N.bridge===!0){Y.some((se,ke)=>ke&&bn(Y[ke-1],se,o/2+ee,c/2+ee))&&$++,Ks(Y,ee,S.get(N),(...se)=>E(R,...se),m,O);continue}const G=To(Y,ee+V),oe=N===e.roads[P]?Y:e.roads[P].points.map(h);oe.some((se,ke)=>ke&&bn(oe[ke-1],se,o/2+ee,c/2+ee))&&J++;let re=0;for(let se=1;se<Y.length;se++){const[ke,Pe]=Y[se-1],[Ue,me]=Y[se],Ze=Ue-ke,Le=me-Pe,Ve=Math.hypot(Ze,Le);if(Ve<.01)continue;const Fe=(he,ze,Ne,je=0,Ae=0)=>{const De=G[se-1],ge=G[se],Ge=Le/Ve,$e=-Ze/Ve;return[ke+Ze*he+ze*((De?.[0]??Ge)*(1-he)+(ge?.[0]??Ge)*he),Ne,Pe+Le*he+ze*((De?.[1]??$e)*(1-he)+(ge?.[1]??$e)*he),ze,re+Ve*he,je,Ae]},dt=N.roadClass==="path"?.106:.12;for(const[he,ze,Ne]of[[ee+V,.087,_],[ee,dt,O]]){const je=he===ee?ee:0;for(const[Ae,De,ge]of je?Bo(S.get(N),re,Ve):[[0,1,0]])E(R,Fe(Ae,he,ze,je,ge),Fe(Ae,-he,ze,je,ge),Fe(De,-he,ze,je,ge),Fe(De,he,ze,je,ge),Ne);for(const Ae of se===1?[0,1]:[1]){if(G[se-1+Ae])continue;const De=ge=>[ke+Ze*Ae+he*Math.cos(ge*Math.PI/6),ze-.009,Pe+Le*Ae+he*Math.sin(ge*Math.PI/6)];for(let ge=0;ge<12;ge++)A(R,Fe(Ae,0,ze-.009),De(ge),De(ge+1),Ne)}}re+=Ve}}if(z.length){p.startRoad({surface:"asphalt"},R.pos.length/3);const P=new pe(15329503);for(const[N,O,_,V]of z)E(R,N,O,_,V,P)}for(const[P,N]of k){if(!N.pos.length)continue;const O=new ut;O.setAttribute("position",new Oe(N.pos,3)),O.setAttribute("color",new Oe(N.rgb,3)),O.computeVertexNormals(),O.setAttribute("street",new Oe(N.attr,4)),P==="roads"&&(p.bindRoads(O),s&&kn(O,s));const _=new it(O,P==="roads"?p.road:p.wall);_.userData.siteBackdrop=!0,_.userData.__noGtao=!0,_.receiveShadow=!0,n.add(_),N.mesh=_,P==="skyline"&&(_.name="원경 건물"),P!=="roads"&&C.push({mesh:_,parts:N.parts,far:P==="skyline",outside:!1})}const Z=fr(v,h,s);Z&&n.add(Z);const le=[[0,0],[-o/2,-c/2],[o/2,-c/2],[-o/2,c/2],[o/2,c/2]],I=tt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let L;const K=Ds(m,x.userData.treeShadows);if(K&&s){const P=K.mesh.geometry;K.mesh.geometry=No(P,s,!0),P.dispose()}return K&&n.add(K.mesh),{group:n,shore:y,count:U,distantCount:de,illustrated:W,omitted:q,cutRoads:J,cutBridges:$,walls:m,level:s,setAerial:p.setAerial,baseAt:(P,N,O)=>j.get(P)?.base??s?.(N,O)??0,displayed:P=>!!j.get(P)?.mesh?.visible,lighting(P){x.userData.applyWater?.(P),x.userData.applySeason?.(P),Z?.material.userData.weather(P.weather),p.apply(P),b=P.night;const N=P.sun;K?.paint(P.weather,P.night,N?.dir?{dir:[-N.dir[0],N.dir[1],N.dir[2]]}:N,P.season)},update(P,N=!1){const O=o/2-P.position.x,_=P.position.z-c/2,V=P.position.y;if(!L||L.x!==O||L.z!==_||L.h!==V||L.walking!==N){L={x:O,h:V,z:_,walking:N};let Y=!1;for(const ee of C)if(ee.far){const G=Math.max(Math.hypot(O,_),Math.hypot(o,c)/2)>=I;(G||ee.outside)&&oo(ee,le,O,V,_,N),ee.outside=G}else oo(ee,le,O,V,_,N)&&(Y=!0);Y&&K?.refresh()}g.show(b)},dispose(){n.removeFromParent(),K?.dispose(),x.removeFromParent();for(const P of x.children)P.geometry.dispose(),P.material.dispose();for(const P of n.children)P.geometry.dispose();Z?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function yr(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,o=t.sun;if(i.alt!==o.alt||i.az!==o.az||!i.dir||!o.dir||i.dir.length!==o.dir.length||i.dir.some((a,r)=>a!==o.dir[r]))return!1;const c=Object.keys(e);return c.length===Object.keys(t).length&&c.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Nr(e,t,i,o){const{scene:c,camera:a,w:r,d:l}=e;let s,n,f,d,u,h;const p=c.children.find(A=>A.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=c.children.filter(A=>A.userData.yardStripe),b=new Set,y={value:null},w=[-.55,.64,.53],S=m?Bi(e,p,o):null;let M=null,z=null;function v(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-l/2)}function x(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(x(),!!f){S?.pause(),h?.(),h=null,u?.apply(null),s?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const A of b)A.visible=!0;b.clear()}}function C(){if(f){if(n){n.group.visible=!0;for(const A of g)A.visible&&(b.add(A),A.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}d&&(d.visible=!0),s.apply({...f,mapped:!!n}),y.value=f.sun?.dir||w,n?.level&&!h&&(h=rs(c,n.level,{...f,w:r,d:l,groundSun:y,grain:s.grain,shore:n.shore})),u.apply(f),h?S?.show(f,n,A=>{const E={...f,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),n.lighting(E),s.relight(),y.value=A?.dir||w}):S?.dispose(),o()}}function j(A,E=!1){if(E&&yr(f,A)||!A&&!f)return;if(k(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(n?.dispose(),n=null),(!d||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(d?.dispose(),d=null),f=t.siteContext=A,!f){S?.dispose(),i("기본");return}try{s??=Hi(e),u??=xa(e),A.data&&!n&&(n=br({...A,w:r,d:l,connected:m,wake:o}),c.add(n.group)),A.terrain&&!d&&(d=za({...A,w:r,d:l,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&c.add(d)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),C()}catch(U){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,i("기본"),U}}function D(){k(),S?.dispose(),d?.dispose(),d=null,s?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,s=null,f=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:C,dispose:D,active:()=>!!f,clearOrbit(){const A=v();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,E)=>!!n?.group.visible&&Ra(e,t,A,E,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const E=M&&a.near===M.near?M.base:a.near,T=a.position.y-(v()?.ground??0),U=Math.max(E,Math.min(12,T/32));U!==a.near&&(a.near=U,a.updateProjectionMatrix(),M={base:E,near:U})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Fa(e.renderer.domElement,a,f.bearing),Na(e,f,n,t.fp?.on||t.fp?.trans),!!s.update()||!!A}}}const Wt=(e,t,i)=>Math.max(t,Math.min(i,e));function wr({data:e,bearing:t=180,offset:i=[0,0]},o,c,a){const r=v=>Ft(v,t,i),l=[];for(const v of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=va(v,r);if(!x||Fn(x[0],o,c,x.slice(1)))continue;const k=Math.sqrt(Te(v,i,!0)),C=Wt(v.height||5,2,400);let j=0,D=0;for(const A of x[0])j+=A[0],D+=A[1];l.push({distance:k,height:C,angle:Math.atan2(j,D)})}l.sort((v,x)=>v.distance-x.distance);const s=e.roads.map(v=>Math.sqrt(Te(v,i,!1))).sort((v,x)=>v-x),n=Math.max(o,c),f=l.slice(0,4),d=Math.max(0,...f.map(v=>v.height)),u=f[0]?.distance||0,h=s.length?Math.min(s[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let v=0;v<12;v++){const x=Math.PI-.58+v*Math.PI/6;let k=0;for(const C of f){const j=Math.cos(x-C.angle);k+=(j>.65?-3:-j)/(1+C.distance/50)}k>g&&(g=k,m=x)}const b=tn({data:e,bearing:t,offset:i},o,c).filter(v=>v.kind!=="road"&&v.distance<100),y=b.filter((v,x)=>b.findIndex(k=>k.name===v.name)===x).slice(0,3);let w=p;if(y.length){let v=0,x=0;for(const k of y){const C=k.height>20?1.85:1;v+=C*k.x/k.distance,x+=C*k.z/k.distance,w=Math.max(w,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(v,x)>.45&&(m=Math.atan2(-v,-x))}const S=y.length&&e.extra?.length?1.06:Wt(.84+d*.002,.84,1.04),M=a>=1.8,z=Math.max(w*2/Wt(a,.42,1.22),Math.hypot(o,c)*(M?1.85:1.55)/Wt(a,.42,1));return{rx:S,ry:m,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Rr(e,t,i,o,c){if(!e?.data)return!1;const{rx:a,ry:r,span:l,vx9:s,vy9:n}=wr(e,t,i,o.aspect),f={rx:a,ry:-r,zoom:.88,dk9:1,vx9:s,vy9:n};if(!c(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-i/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return c({...f,dk9:Math.max(1.5,l/u)})}export{Ir as Controls,Rr as moveOverview,Nr as siteView};
