const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-B5e3c5Vo.js","./vendor-three-CgSiWEgc.js"])))=>i.map(i=>d[i]);
import{d as se,bT as Un,j as I,cD as Xn,r as la,_ as ca}from"./index-DhPESbpO.js";import{V as Ee,D as jt,y as ht,L as pt,B as lt,F as Le,ay as ut,x as At,M as at,f as pe,R as Rt,J as Ct,ap as Tn,I as jo,ao as wt,r as St,aw as fa,az as ua,n as cn,k as da,aA as ha,S as Lt,a9 as Ao,b as Tt,m as Rn,W as pa,ar as Hn,aB as ma,aC as Kn,aD as Co,C as ga,aE as xa,T as va,a5 as Po,X as $n,ah as Pt,aF as ba,a2 as ya,aG as wa,t as Fo,aH as Do,s as _o}from"./vendor-three-CgSiWEgc.js";import{n as fn,f as Ma,s as Ot,l as Yn,t as Ln,a as kt,i as Io}from"./siteSources-retry-CW6BuCx4.js";import{bC as ka,bD as dn,bE as Sa,bF as hn,bG as za,bH as ja,bI as Eo,bJ as Bo,bK as Aa,bL as Ca,bM as Pa,bN as No,bO as Zn,bP as Jn,bQ as Fa,bR as Da,bS as _a,bT as Ia,bU as Vn,bV as ze,bW as et,bX as dt,bY as jn,bZ as Gn,b_ as Ea,b$ as Ba}from"./usePreviewWarm-ymJLJtVZ.js";import{l as Qn,a as Na,b as Ua,s as Vt,h as Uo,c as Ta,d as Ra,e as La,m as Va,t as Ga}from"./siteEnvironment-retry-DF927HUd.js";import{b as eo}from"./siteLocator-retry-D2rMEkyB.js";import{suggestAddress as Oa,lookupCommittedAddress as Wa}from"./siteLookup-retry-DH-FbsHO.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-Bj5ZXQkI.js";import"./siteLots-retry-B6GOKNEb.js";function qa(e,t,i){const n=e*Math.PI/180,r=Math.sin(n),a=Math.cos(n);return Math.atan2(-r*t-a*i,a*t-r*i)*180/Math.PI}const tn=new WeakMap;function To(e,t){e.style.setProperty("--north",t+"deg")}function Xa(e,t){const i=tn.get(e)||{};return i.node=t,tn.set(e,i),i.angle!=null&&To(t,i.angle),()=>{i.node===t&&(i.node=null)}}function Ha(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,r=Math.round(qa(i,n[0],n[2])*10)/10;let a=tn.get(e);a||tn.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&To(a.node,r))}const Jt=new WeakMap;function Ka(e,t){const i={host:t};return Jt.set(e,i),()=>{Jt.get(e)===i&&Jt.delete(e)}}function $a(e,t,i,n){const r=new Set,a=[];for(const s of e){const{x:c,y:l,name:o,half:f}=s,d=o.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||c<f+5||c>t-f-5||l<32||l>i-6)&&!n.some(([u,p,h,m])=>c+f>u&&c-f<h&&l>p&&l-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(l-u.y)<34)&&(a.push(s),r.add(d),a.length===5))break}return a}function Ya([e,t,i],[n,r,a],s){const c=n-e,l=a-i;if(r<.75*Math.hypot(c,l))return!0;for(const{pts:o,H:f,owner:d}of s){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[p,h]=o.at(-1);for(const[m,g]of o){const b=m-p,w=g-h,M=c*w-l*b;if(Math.abs(M)>1e-8){const S=((p-e)*w-(h-i)*b)/M;if(S>0&&S<1&&t+S*(r-t)<u){const y=((p-e)*l-(h-i)*c)/M;if(y>=0&&y<=1)return!0}}p=m,h=g}}return!1}function Za(e,t,i){const[n,r,a,s]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,r-4,a+4,s+4]}function Ja({renderer:e,camera:t,w:i,d:n},r,a,s){const c=e.domElement,l=Jt.get(c);if(!l)return;const{host:o}=l;if(!a?.group.visible||s){o.hidden=!0;return}o.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(l.signature===f&&l.layout===a&&l.width===c.width&&l.height===c.height)return;l.layout!==a&&(l.places=fn(r,i,n)),Object.assign(l,{layout:a,signature:f,width:c.width,height:c.height});const d=o.clientWidth,u=o.clientHeight;if(!(d>0&&u>0))return;const p=o.getBoundingClientRect(),h=globalThis.__rot90,m=p[h?"height":"width"]/d||1,g=[],b=[...o.children],w=new Ee(i/2,2,n/2).project(t),M=(w.x+1)*d/2,S=(1-w.y)*u/2,y=[[M-22/m,S-20/m,M+22/m,S+18/m]],z=o.parentElement.querySelector(".ns-stamp");z&&y.push([z.offsetLeft-6,z.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const v=y.map(A=>A.map(D=>D*m)),x=o.parentElement.parentElement;for(const A of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=A.getBoundingClientRect();D.width&&D.height&&v.push(Za(p,D,h))}const k=[i/2-t.position.x,t.position.y,t.position.z-n/2];for(const A of l.places){const D=a.baseAt?.(A.block,A.x,A.z)??0;if(A.kind==="road"&&Ya([A.x,D+1,A.z],k,a.walls)||A.block&&!a.displayed(A.block))continue;const C=b.find(U=>U.dataset.place===A.name);if(C)for(const[U,R]of[[A.x,A.z],...A.near?[A.near]:[]])for(const G of A.height>12?[A.height+1,A.height*.53,A.height*.23]:[A.height+(A.kind==="park"?4:1)]){const X=new Ee(i/2-U,G+D,n/2+R).project(t);if(X.z>1||X.z<-1)continue;const ee=(1+X.x)*d/2,ie=(1-X.y)*u/2;g.push({...A,node:C,x:ee*m,y:ie*m,half:C.offsetWidth*m/2})}}const F=$a(g,d*m,u*m,v);for(const A of b){const D=F.find(C=>C.node===A);A.style.visibility=D?"visible":"hidden",D&&(A.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function Qa({camera:e,renderer:t,w:i,d:n,h:r,scene:a,canApproach:s},c,l,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:p,height:h}=t.domElement.getBoundingClientRect();if(!(p>0&&h>0))return!1;const m=a.userData.__neoBounds?.topH||r||4,g=new Ee;let b=1/0,w=-1/0,M=1/0,S=-1/0;for(const v of[0,i])for(const x of[0,m])for(const k of[0,n]){if(g.set(v,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+p*(1+(f?g.y:g.x))/2,A=u+h*(1+(f?g.x:-g.y))/2;b=Math.min(b,F),w=Math.max(w,F),M=Math.min(M,A),S=Math.max(S,A)}if(w-b>p*.46||S-M>h*.46)return!1;const y=(l-(b+w)/2)/Math.max(22,(w-b)*.55),z=(o-(M+S)/2)/Math.max(22,(S-M)*.55);return y*y+z*z<=1&&s?.(l,o)!==!1}function ei(e,t,i){let n;const r=()=>{n=null};function a(o){if(r(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function s(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&r()}function c(o){s(o);const f=n;if(r(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&o.target===d.element&&d.site.onBuilding(o.clientX,o.clientY)&&i(d)&&d.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:c,pointercancel:r,wheel:r,blur:o=>{o.target===e&&r()},resize:r};for(const[o,f]of Object.entries(l))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{r();for(const[o,f]of Object.entries(l))e.removeEventListener(o,f,!0)}}const ti={spring:"04",summer:"07",autumn:"10",winter:"01"},ni=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function xt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:n,season:r,day:a,bearing:s,forecast:c}=e,l=r==="now"?i.slice(0,10):i.slice(0,5)+ti[r]+"-15",o=a==="now"?i.slice(11,16):a,f=u=>ka({...n,date:l,time:u,bearing:s});let d=f(o>"17:00"?"17:00":o);return d&&d.alt<=0&&o<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?ni(+l.slice(5,7)):r,weather:c?.weather||e.weather}}function oi(e,t,i,n=globalThis){let r=!1,a,s,c;const l=()=>{r||(r=!0,a?.(),s!==void 0&&n.clearTimeout(s),t=i=a=s=c=null)},o=f=>{if(r)return;const d=i;l(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(u=>{r||o({...c,...u,detail:null})}),a=d.beforeFrame(()=>o(c)),s=n.setTimeout(()=>o(c),100)}),l}const ai={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ii(e,t,i,n,r){const a=e[t-1],s=e[t];let c=a[0]+i*(s[0]-a[0]),l=a[1]+i*(s[1]-a[1]),o=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&o<n;f+=r){const[d,u]=e[f],p=Math.hypot(d-c,u-l);if(!p)continue;const h=Math.min(n-o,p);c+=(d-c)*h/p,l+=(u-l)*h/p,o+=h}return{x:c,y:l,length:o}}function si({road:e,index:t,along:i,len:n},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=h=>ii(e.points,t,i/n,50,h),s=a(-1),c=a(1),l=s.length+c.length,o=c.x-s.x,f=c.y-s.y;if(l+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(o,f)<.9*l)return;const d=r.elevation(c.x,c.y)-r.elevation(s.x,s.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,l*.035))return;const u=Math.atan2(o*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function ri(e,t,i){const n=Ma(e,t);if(!n)return"";const r=n.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",ai[r.surface],r.lanes&&r.lanes+"차로",a,si(n,i)].filter(Boolean).join(" · ")}const li={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},nn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Qe=[0,0];function on(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ci({tiles:e,canvas:t}){const[i,n]=se.useState(!1);return se.useEffect(()=>{if(i)return;let r;const a=t.parentElement;function s(o){(o.target===t||o.target.closest?.(".ns-compass"))&&n(!0)}function c(){clearTimeout(r),document.hidden||(r=setTimeout(()=>n(!0),5200))}c(),document.addEventListener("visibilitychange",c);const l=["pointerdown","wheel","click"];for(const o of l)a?.addEventListener(o,s,{capture:!0,passive:!0});return()=>{clearTimeout(r),document.removeEventListener("visibilitychange",c);for(const o of l)a?.removeEventListener(o,s,!0)}},[t,i]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function fi({shown:e,children:t,overlap:i,canvas:n}){const[r,a]=se.useState(!1);se.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const s=se.useRef(null);se.useEffect(()=>{function o(f){const d=s.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[r&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(ci,{canvas:n,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:s,className:i?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+nn[e.forecast.weather]:nn[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(No,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),on(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function ui({canvas:e,action:t,onPress:i}){const n=se.useRef(null);return Un.useLayoutEffect(()=>Xa(e,n.current),[e]),I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:r=>r.stopPropagation(),onClick:i,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,a)=>I.jsx("b",{style:{"--turn":a*90+"deg"},children:I.jsx("i",{children:r})},r)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})})}function di({canvas:e,state:t,dimensions:i}){const n=se.useRef(null);Un.useLayoutEffect(()=>Ka(e,n.current),[e,t,i]);const r=fn(t,...i);return I.jsx("div",{className:"ns-places",ref:n,children:r.filter((a,s)=>r.findIndex(c=>c.name===a.name)===s).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function hi({data:e,offset:t,setOffset:i,bearing:n,dimensions:r,addressPin:a}){const[s,c]=r,l=se.useMemo(()=>Eo(e,n,t,s,c),[e,n,t,s,c]),o=se.useMemo(()=>Bo(e,a,t),[e,a,t]),f=_a(e),d=e.roads.filter(w=>w.bridge),[u,p]=se.useState(null),h=Ia(e,n,t,s,c),m=w=>w.map(([M,S])=>M+","+-S).join(" "),g=se.useRef(null),b=w=>{const M=new DOMPoint(w.clientX,w.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(M.x),-Math.round(M.y)];if(Vn(e,S))return p(e);p(null),i(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:w,east:M,north:S,south:y},z)=>I.jsx("rect",{x:w,y:-S,width:M-w,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((w,M)=>I.jsx("path",{d:[w.points,...w.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:w.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+M)),e.roads.map((w,M)=>!w.bridge&&I.jsx("polyline",{points:m(w.points),strokeWidth:w.width,strokeLinecap:"round",fill:"none",stroke:"white"},M)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((w,M)=>I.jsx("polyline",{points:m(w.points),strokeWidth:w.width+1.8,stroke:eo.edge},"edge"+M)),d.map((w,M)=>I.jsx("polyline",{"data-bridge":"",points:m(w.points),strokeWidth:w.width,stroke:eo.deck},"deck"+M))]}),e.buildings.map((w,M)=>I.jsx("path",{d:[w.points,...w.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},M)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-s/2,y:-c/2,width:s,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:on(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",h?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{p(null),i(Qe)},children:"중심 복원"})]})]})}function Jr({onSiteRegion:e,commit:t,beginScene:i,records:n,setRecords:r,api:a,active:s,hidden:c,close:l,clearRef:o,onLight:f,photoMode:d}){const[u,p]=se.useState(""),[h,m]=se.useState([]),[g,b]=se.useState(dn),w=!!g.city&&!u.trim(),M=h.length>0&&!h[0].regional&&(h[0].verifyOnMap||h[0].lot),S=se.useRef(null);se.useEffect(()=>()=>S.current?.abort(),[s,n]);const[y,z]=se.useState(null),[v,x]=se.useState(null),[k,F]=se.useState(Qe),[A,D]=se.useState(null),C=se.useMemo(()=>Sa(v,k),[v,k]),[U,R]=se.useState("now"),[G,X]=se.useState("now"),[ee,ie]=se.useState("clear"),[oe,re]=se.useState(null),[T,ne]=se.useState(!0),N=se.useMemo(()=>Ot(C,k,oe),[C,k,oe]),K=N??oe??180,Y=se.useMemo(()=>ri(C,k,y),[C,k,y]),[_,O]=se.useState(null),[J,P]=se.useState(""),[B,Q]=se.useState(""),[j,E]=se.useState(null),[V,H]=se.useState(null),W=se.useRef(null),q=se.useRef(null),ae=se.useRef(null),[$,de]=se.useState(!1);Un.useImperativeHandle(t,()=>tt);function ye(L,te=j){const Z=L.read();L.overview(te)&&(ae.current||(ae.current=Z),de(!0))}function le(L){return!ae.current||!L?.move(ae.current)?!1:(ae.current=null,de(!1),!0)}se.useEffect(()=>{if(!(!$||c||d||!j?.data))return ei(window,()=>a.current?.review,le)},[a,$,c,d,j?.data]);const ce=()=>a.current?.review,Re=hn.address||!!n,Pe=()=>{S.current?.abort(),W.current?.abort(),W.current=null,Q("")};function We(){le(ce()),Pe(),E(null),H(null),ce()?.site.apply(null)}se.useEffect(()=>{if(!j?.data)return;const L=a.current?.review?.element;if(!L)return;const te=()=>{const Z=a.current?.review;Z?.element===L&&H(Z.site.summary())};return L.addEventListener("neo-site-layout",te),te(),()=>L.removeEventListener("neo-site-layout",te)},[a,j?.data]),se.useEffect(()=>{o.current=We}),se.useEffect(()=>{d&&le(a.current?.review)},[a,d]),se.useEffect(()=>()=>{o.current=null,W.current?.abort()},[o]);function Be(){We(),re(null),D(null),m([]),x(null),z(null),F(Qe),O(null),P("")}function Ye(L){Be(),D(L),g.province||p(L.label||L.latitude.toFixed(6)+", "+L.longitude.toFixed(6))}async function Ne(L,te){Pe();const Z=new AbortController;W.current=Z,Q(L),P("");try{const he=await te(Z.signal);Z.signal.aborted||he()}catch(he){Z.signal.aborted||P(he instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":he.message||"지금은 불러올 수 없습니다.")}finally{W.current===Z&&Pe()}}async function tt(L,te,Z,he,fe,ge){i?.();const ue={...L,bearing:Ot(L.data)??180,season:"now",day:"now",offset:Qe,weather:"clear"},ke=await za(ce,fe,qe=>qe.site.apply(xt(ue)));if(fe.aborted||!ke)return;const{pin:Me,regional:Oe}=ue;(ue.data?.extra?.length||ue.data?.places?.length&&fn(ue,...ke.dimensions).some(qe=>qe.kind!=="road"&&qe.distance<100))&&ye(ke,ue),ge&&e?.(ge),b(Z),re(null),F(Qe),p(Z.province?he:te||Me.latitude.toFixed(6)+", "+Me.longitude.toFixed(6)),D({...Me,addressPin:ue.addressPin,regional:Oe,osm:ue.osm,officialAddress:ue.officialAddress}),ne(!Oe),x(ue.data),z(ue.terrain),O(ue.forecast),E(ue),H(ke.site.summary()),f(ke.light()),P(Oe?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ue.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ue.data?!ue.detail&&!ue.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ft(){if(Be(),b(dn),p(""),!navigator.geolocation)return P("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");Ne("위치 확인 중",async()=>{const L=await new Promise((he,fe)=>navigator.geolocation.getCurrentPosition(he,()=>fe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),te=Jn(L.coords.latitude+", "+L.coords.longitude);if(!te)throw new Error("국내 위치만 지원합니다.");const Z=Fa(te,L.coords.accuracy);return()=>{Z.exact?(D(Z),p(te.latitude+", "+te.longitude)):m([Z]),P(Z.label+" · 지도에서 위치를 확인해 주세요.")}})}function ve(L){const te=L||u;q.current?.querySelector('input[type="search"]')?.blur();const Z=!g.province&&Jn(te,{allowCenter:!1});if(Z)return Ye(Z);Be(),Ne("주소 찾는 중",async he=>{const fe=await Wa(te,he,n,g);if(fe.length===1&&fe[0].singleBuilding){const ge=fe[0],ue=await Qn(ge,he,U==="now"&&G==="now"&&ee==="clear",!0,!0);return()=>{D(ge),x(ue.data),ne(!0),z(ue.terrain),O(ue.forecast),De({...ue,offset:Qe,bearing:Ot(ue.data)??180,season:U,day:G,weather:ee})}}return()=>{m(fe),fe.length?fe[0].warning&&!(fe[0].lot&&fe[0].verifyOnMap)?P(fe[0].warning):fe[0].regional&&!w&&P("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):P("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Se(){Ne("주변 지도 읽는 중",async L=>{const[te,Z]=await Promise.allSettled([Na(A,L),Ua(A,{signal:L})]);if(te.status==="rejected")throw te.reason;const he=te.value,fe=[];return Da(he)?(Z.status==="rejected"&&fe.push("먼 지형은 불러오지 못했습니다."),()=>{x(he),z(Z.value||null),ne(!0),F(Qe),k!==Qe&&O(null),P(fe.join(" "))}):()=>P(he.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Ue=A&&ja(A,k);function Ve(){We(),O(null),Ne("예보 확인 중",async L=>{const te=await Yn(Ue,{signal:L,accepted:!0});return()=>{O(te),X("now"),R("now")}})}se.useEffect(()=>{s||Pe()},[s]);function Fe(){if(!A&&(u.trim()||g.province||h.length)){if(!h.length)return ve();const te=q.current?.querySelector(".ns-options");te?.scrollIntoView({block:"nearest"}),te?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!v&&!_&&!j)return Ne("선택한 현장 불러오는 중",async te=>{const Z=await Qn(A,te,A.regional||U==="now"&&G==="now"&&ee==="clear",!1,!0);return()=>{x(Z.data),ne(!A.regional),z(Z.terrain),O(Z.forecast),De({...Z,osm:Z.osm||A.osm,offset:Qe,bearing:Ot(Z.data,Qe,oe)??oe??180,season:U,day:G,weather:ee})}});if(_&&_.expiresAt<=Date.now())return O(null),P("예보가 만료되었습니다. 다시 조회해 주세요.");const L={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:Zn(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:Ue||{latitude:36.8,longitude:127},bearing:K,season:U,day:G,weather:ee,data:T?C:null,terrain:T?y:null,offset:k,forecast:_};j?.detail&&L.data&&j.data===L.data&&j.offset===L.offset&&j.pin?.latitude===L.pin.latitude&&j.pin?.longitude===L.pin.longitude&&j.forecast===L.forecast&&j.terrain===L.terrain&&j.season===L.season&&j.day===L.day&&j.weather===L.weather&&(L.detail=j.detail),De(L)}function De(L){const te=ce();if(!te)return P("3D 화면을 준비 중입니다.");try{const Z=xt(L);te.site.apply(Z),L.data&&(!j?.data||$&&(L.data!==j.data||L.offset!==j.offset||L.bearing!==j.bearing))&&ye(te,L),L.data||le(te),E(L),H(te.site.summary()),f(te.light()),L.detail&&W.current&&(W.current=null,Q("")),l()}catch{We(),P("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}se.useEffect(()=>{if(!j?.detail||s)return;let L=!1;const te=oi(j.detail,()=>a.current?.review?.site,({forecast:Z,terrain:he,data:fe=j.data,detail:ge=null})=>{if(L||!a.current?.review)return;const ue={...j,detail:ge,forecast:Z,terrain:he,data:fe};try{a.current.review.site.apply(xt(ue),!0),fe!==j.data&&(x(fe),H(a.current.review.site.summary())),O(Z),z(he),E(ue),ge||P(Z?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const ke={...j,detail:ge};a.current.review.site.apply(xt(ke)),E(ke),P(ge?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{L=!0,te()}},[a,j,s]),se.useEffect(()=>{if(!j)return;const L=new AbortController;let te=!1;async function Z(){if(!(document.hidden||te||L.signal.aborted)){te=!0;try{let fe=j;if(j.forecast)try{const ge=await Yn(j.pin,{signal:L.signal,accepted:!0});if(L.signal.aborted)return;(ge.time!==j.forecast.time||ge.expiresAt!==j.forecast.expiresAt)&&(fe={...j,forecast:ge},E(fe),O(ue=>ue===j.forecast?ge:ue))}catch{if(L.signal.aborted)return;if(O(null),j.data){const ge={...j,forecast:null};a.current?.review?.site.apply(xt(ge)),E(ge),P("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else le(a.current?.review),E(null),a.current?.review?.site.apply(null),P("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(fe.day==="now"||fe!==j)&&a.current?.review?.site.apply(xt(fe),!0)}catch{le(a.current?.review),E(null),P("현장을 다시 적용해 주세요.")}finally{te=!1}}}const he=setInterval(Z,6e4);return document.addEventListener("visibilitychange",Z),()=>{clearInterval(he),L.abort(),document.removeEventListener("visibilitychange",Z)}},[a,j]);const xe=(L,te,Z,he)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":L,children:Object.entries(te).map(([fe,ge])=>I.jsx("button",{type:"button","aria-pressed":String(Z)===fe,onClick:()=>he(fe),children:ge},fe))}),[_e,Ge]=ce()?.dimensions||[],it=se.useMemo(()=>j?.data?.full&&_e&&Ge?Eo(j.data,j.bearing,j.offset,_e,Ge):null,[j,_e,Ge]),mt=V?.cutRoads||it?.road,me=V?.omitted||it?.building,be=V?.cutBridges||it?.bridge,Ie=be?mt?"도로·교량":"교량":"도로",je=se.useMemo(()=>Bo(j?.data,j?.addressPin,j?.offset),[j]),Te=ce()?.bounds();return I.jsxs(I.Fragment,{children:[j?.data?.places?.length>0&&$&&!d&&!c&&Te&&ce().element.parentElement&&Xn.createPortal(I.jsx(di,{canvas:ce().element,state:j,dimensions:ce().dimensions}),ce().element.parentElement),j&&!c&&Te&&ce().element.parentElement&&Xn.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":j.bearing,"data-buildings":j.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Te.width-24)+"px"},children:[j.data&&!d&&I.jsx(ui,{canvas:ce().element,action:$?"내 건물 확대":"주변 조감도",onPress:()=>$?le(ce()):ye(ce())}),I.jsxs(fi,{canvas:ce().element,shown:j,overlap:!!(mt||be||me),children:[j.data?.missing||j.data?.truncated||!j.data&&j.emptyMap?I.jsx("span",{className:"ns-risk",children:j.emptyMap?"지도 자료 없음":j.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,mt||be||me?I.jsx("span",{className:"ns-risk",children:mt||be?Ie+" 겹침 가능 · "+(me?"건물 겹침 가능":be?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):je?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ce().element.parentElement),s&&I.jsxs("div",{className:"ns-editor",ref:q,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),j?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{$?le(ce()):ye(ce()),l()},children:$?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Ft,children:"내 위치"})]}),I.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),I.jsx(Aa,{region:g,onChange:L=>{Be(),b(L),p("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Ca(g),onKeyDown:L=>{L.key==="Enter"&&!L.nativeEvent.isComposing&&(u.trim()||w)&&!B&&(L.preventDefault(),ve())},onChange:L=>{Be();const te=L.target.value;p(te),S.current=Oa(te,g,n,Z=>{!Z[0].exact&&(!Z[0].regional||Z[0].lot)&&m(Z)})}}),!M&&I.jsx("button",{type:"button",disabled:!u.trim()&&!w||!!B,onClick:()=>ve(),children:w?"지도":Re?"검색":"위치 설정"})]}),h.length>0&&I.jsx(Pa,{api:a,bearing:oe,openMap:w&&h[0]?.regional,points:h,onPick:Ye,editor:!0,onAlternate:L=>{const te=g.town&&(!/[읍면]$/.test(g.town)||g.village)?L.number:L.address;p(te),ve(te)}}),(g.province||h[0]?.regional||A?.regional)&&I.jsx(No,{}),h[0]?.source==="OpenStreetMap"&&on(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:hn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:L=>{const te=L.target.files[0];te&&(Be(),r(null),Ne("주소록 확인 중",async()=>{if(te.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const Z=JSON.parse(await te.text());if(!Array.isArray(Z)||!Z.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(Z),P("주소록 "+Z.length+"건을 열었습니다.")}}))}})]}),A&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!A.regional&&I.jsx("button",{type:"button",disabled:!!B,onClick:Se,children:"주변 지도 보기"}),hn.weather&&I.jsx("button",{type:"button",disabled:!!B,onClick:Ve,children:"현재 예보 조회"})]})]}),B&&I.jsx("div",{role:"status",children:B}),J&&I.jsx("div",{role:"status",className:"ns-notice",children:J}),v&&I.jsxs(I.Fragment,{children:[_e&&Ge?I.jsx(hi,{addressPin:Zn(A),data:C,offset:k,setOffset:L=>{Pe(),O(null),F(L)},bearing:K,dimensions:[_e,Ge]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&I.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:T,onChange:L=>ne(L.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",N!=null&&" · 도로 평행 "+Math.round(K*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[N!=null&&I.jsx("button",{type:"button","aria-pressed":oe==null,onClick:()=>re(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((L,te)=>I.jsx("button",{type:"button","aria-pressed":(N==null?K:oe)===te*90,onClick:()=>re(te*90),children:L},L))]}),Y&&I.jsx("small",{className:"ns-street",children:Y}),v&&N==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",K,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:K,onChange:L=>re(+L.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),xe("계절",{now:"현재",...li},U,L=>{R(L),O(null)}),xe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},G,X),I.jsx("b",{children:"날씨"}),xe("날씨",nn,_?"":ee,L=>{ie(L),O(null)}),_&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[nn[_.weather]," · ",_.temperature," °C · 풍속 ",_.wind," m/s"]}),I.jsxs("small",{children:[_.time.replace("T"," ")," 한국 시각부터 ",_.periodHours,"시간 예보 · 강수량 ",_.precipitation,"mm"]}),on(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",T&&v?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),V&&j?.data===C&&T&&j.bearing===K&&j.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",V.buildings,"개",V.illustrated?" · 대장 면적 기반 배치 추정 "+V.illustrated+"개":""," · 겹친 윤곽 ",V.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",V.cutRoads,"곳",V.cutBridges?" · 교량 "+V.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{Be(),b(dn),r(null),p(""),X("now"),R("now"),ie("clear"),f(ce()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!B,onClick:Fe,children:"3D에 적용"})]})]})]})}function pi(e,t,{e:i,s:n}){const r=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(r),s=e.get(i.line)||[];for(const c of[-1,1]){const l=n+c*i.r/r,o=Math.min(1.5,.38*i.r);l<-o||l>t.length+o||s.push({c:t,side:c,at:l,half:a})}s.length&&e.set(i.line,s)}function mi(e,t,i,n){if(!t?.length)return[];const{a:r,b:a,normalA:s,normalB:c,side:l,width:o}=e,f=[(r[1]-a[1])/n,(a[0]-r[0])/n],d=(M,S=f)=>M.map((y,z)=>y-l*(o/2+.15)*S[z]),u=d(r,s),p=d(a,c),[h,m]=i(u),[g,b]=i(p),w=[];for(const M of t){if(M.side!==l)continue;const{c:S,at:y,half:z}=M,v=(g-h)*S.dz-(b-m)*S.dx;if(Math.abs(v)<.76*Math.hypot(g-h,b-m)||Math.abs(v)<.01)continue;const x=((S.x-h)*S.dz-(S.z-m)*S.dx)/v,k=(h-S.x+(g-h)*x)*S.dx+(m-S.z+(b-m)*x)*S.dz;if(Math.abs(k-y)>1.6)continue;const F=x*n,A=z*n/Math.abs(v);if(F+A+1.2<0||F-A-1.2>n)continue;const D=u.map((C,U)=>C+(p[U]-C)*x);w.push({lo:F-A,hi:F+A,point:D})}return w}function gi(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:n,hi:r,point:a})=>t>n-1.2&&t<r+1.2&&ze(e,a,!1)<2.25)}function xi(e,t){const i=[];for(const{lo:r,hi:a}of e)for(const s of[r-1.2,r,a,a+1.2])s>.001&&s<t-.001&&i.push(s);function n(r){let a=0;for(const{lo:s,hi:c}of e)a=Math.max(a,1-Math.max(s-r,r-c,0)/1.2);return a}return{rows:i,depth:n}}const Ro=new Set(["primary","secondary","tertiary"]),Lo=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),An=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Nt=e=>e!=null&&!["no","false","0"].includes(String(e));function vi(e){return e.frontage===!1?!1:(Ro.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Nt(e.bridge)&&!Nt(e.tunnel)&&!e.tracktype&&!Nt(e.ramp)&&!Nt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Lo.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function bi(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function yi(e){const t=[];for(const i of e.slice(0,650)){const n=i?.points;if(!Array.isArray(n)||n.length<3||n.length>128||!n.every(An))continue;let r=0,a=0;for(const[s,c]of n)r+=s,a+=c;t.push([r/n.length,a/n.length])}return t}function wi({a:e,dx:t,dy:i,length:n},r){let a=0;for(const[s,c]of r){const l=s-e[0],o=c-e[1],f=l*t+o*i;if(f>=-30&&f<=n+30&&Math.abs(t*o-i*l)<=60&&++a>=3)return!0}return!1}function Mi(e,t){const{line:i,a:n,dx:r,dy:a,length:s}=e;let c=0,l;for(const o of t){if(o.line===i||!(o.oneway||e.oneway)||Math.abs(o.dx*r+o.dy*a)<.94)continue;const f=o.a[0]-n[0],d=o.a[1]-n[1],u=f*r+d*a,p=u+o.length*(o.dx*r+o.dy*a),h=Math.max(0,Math.min(u,p)),m=Math.min(s,Math.max(u,p));if(m<=h)continue;const g=m-h<Math.min(4,.6*s,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const b=((h+m)*.5-u)/(p-u),w=r*d-a*f+b*o.length*(r*o.dy-a*o.dx),M=(i.width+o.line.width)*.5;if(Math.abs(w)<M*.55||Math.abs(w)>M+10)continue;const S=w>0?1:2;if(g){const y=l;if(l={q:o,side:S,span:m-h},!y||y.side!==S||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*r+o.dy*a)<1-1e-8||y.span+m-h<s-1e-8)continue}c|=S}return c}function ki(e,t,i){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=i*r;(n<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Si(e){if(!Array.isArray(e?.roads))return[];const t=yi(Array.isArray(e.buildings)?e.buildings:[]),i=[],n=[];let r=2048;for(const s of e.roads.slice(0,130)){if(!s||!vi(s)||!Array.isArray(s.points))continue;const c=s.sidewalk!=null||s.sidewalkLeft!=null||s.sidewalkRight!=null,l=Nt(s.oneway)||s.paintFlow==="one-way";for(let o=1;o<s.points.length&&r>0&&i.length<768;o++,r--){const f=s.points[o-1],d=s.points[o];if(!An(f)||!An(d))continue;const u=d[0]-f[0],p=d[1]-f[1],h=Math.hypot(u,p);h>=.05&&i.push({line:s,explicit:c,oneway:l,index:o,a:f,b:d,dx:u/h,dy:p/h,length:h})}}i.sort((s,c)=>Number(c.explicit)-Number(s.explicit));const a=new Map;for(const s of i){const{line:c,a:l,b:o,dx:f,dy:d,explicit:u}=s,p=c.lanes>=4&&c.width>=10&&Lo.has(c.surface);if(!u&&(!Ro.has(c.roadClass)||c.width<5||!p&&!wi(s,t)))continue;const h=Mi(s,i),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(h&(g>0?1:2)||bi(c,g)===!1)continue;const b=g>0?c.walkWidthLeft:c.walkWidthRight,w=Number.isFinite(b)&&b>=.8&&b<=10?b:m,M=g*(c.width*.5+w*.5+.15),S=([v,x])=>[v-d*M,x+f*M],y={a:S(l),b:S(o),width:w,owner:c,side:g},z=a.get(g);if(z?.line===c&&ki(z,{...s,edge:y},M),a.set(g,{...s,edge:y}),n.push(y),n.length===384)return n}}return n}const to=e=>Number.isFinite(e)&&Math.abs(e)<=et+.01,zi=e=>Array.isArray(e)&&e.length===2&&to(e[0])&&to(e[1]),On=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(zi),pn=e=>On(e,3)&&Math.abs(Ln(e))>2,mn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],an=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Cn=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function ji({latitude:e,longitude:t}={}){const i=[[0,-et],[0,et],[1,-et],[1,et]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(n)/r,s=(t+180)*r/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*r/2;i.push([0,(Math.round(s)-s)*a],[1,(c-Math.round(c))*a])}return(n,r)=>i.some(([a,s])=>Math.abs(n[a]-s)<.05&&Math.abs(r[a]-s)<.05)}function Vo(e,t,i,n){const r=an(t,i);if(r<2)return!1;const a=(i[0]-t[0])/r,s=(i[1]-t[1])/r,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*s,l=d=>(d[0]-t[0])*s-(d[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=r+1.5&&Math.abs(o-f)>=.96*an(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function Ai(e,t,i,n){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(s.kind==="hedge")continue;const c=Cn(s.a,s.b,.5);for(const l of i){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((u,p)=>{const h=o[(p+1)%o.length];return!n(u,h)&&Vo(s,u,h,8)}))continue;const f=ze(l,c,!0);if(f<.25||f>64)continue;r.every(u=>!On(u?.points,2)||(a-=u.points.length,a<0)?!1:ze(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function Ci(e){const t=[],i=ji(e?.origin||{}),n=new Set;let r=1600;function a(o,f,d,u=!1){const p=an(o,f);if(p<.5||p>r||t.length>=160||i(o,f))return;const h=[o,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");n.has(h)||(n.add(h),r-=p,t.push({a:o.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const o of mn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(o?.kind)||!On(o.points,2))){for(let f=1;f<o.points.length;f++)if(a(o.points[f-1],o.points[f],o.kind),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=mn(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!pn(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Ln(o.points))>=240});if(!s.length)return t;if(!e.estates?.length)return Ai(e,t,s,i),t;const c=t.filter(o=>o.kind!=="hedge");let l=5e5;for(const o of mn(e.estates,20)){if(!pn(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:d=[]}=o;if(!Array.isArray(d)||d.length>16||!d.every(pn))continue;const u=d.reduce((h,m)=>h+m.length,f.length),p=h=>(l-=u,l>=0&&ze(o,h,!0)===0);if(!s.some(h=>h.points.every(p))){if(l<0)break;continue}for(let h=0;h<f.length;h++){const m=f[h],g=f[(h+1)%f.length],b=an(m,g);if(i(m,g))continue;for(const x of c)!x.residential&&Vo(x,m,g,1.5)&&(x.residential=!0);if(b<6||t.length>=160||r<.5)continue;const w=(g[0]-m[0])/b,M=(g[1]-m[1])/b,S=x=>(x[0]-m[0])*w+(x[1]-m[1])*M,y=x=>Math.abs((x[0]-m[0])*M-(x[1]-m[1])*w)<1.5;if(t.some(x=>y(x.a)&&y(x.b)&&Math.min(S(x.a),S(x.b))<b&&Math.max(S(x.a),S(x.b))>0))continue;const z=Math.ceil(b/32),v=Math.min(3,b*.2)/b;for(let x=0;x<z&&(a(Cn(m,g,x/z+v),Cn(m,g,(x+1)/z-v),"hedge",!0),!(t.length>=160||r<.5));x++);}}return t}function Go(e,t,i,n,r=[0,0],a){const s=Si(e),c=Ci(e),l=[];if(!s.length&&!c.length)return l;const o=(y,z)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(z/2+.15):0,f=s.reduce((y,z)=>Math.max(y,z.width*.5+.75,o(z.normalA,z.width),o(z.normalB,z.width)),2),d=new Map,u=y=>Math.floor(y/14),p=e.full||e;let h=42e3,m=12e5;function g(y,z,v=!1,x=!1){const k=y.points;if(!k?.length)return;let F=1/0,A=1/0,D=-1/0,C=-1/0;for(const[G,X]of k)F=Math.min(F,G),D=Math.max(D,G),A=Math.min(A,X),C=Math.max(C,X);const U=z+f,R={row:y,r:z,closed:v,gate:x,cost:k.length+(y.holes||[]).reduce((G,X)=>G+X.length,0)};for(let G=u(F-U);G<=u(D+U);G++)for(let X=u(A-U);X<=u(C+U);X++){if(--h<0)return;const ee=G*100+X;d.has(ee)||d.set(ee,[]),d.get(ee).push(R)}}for(const y of p.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of p.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of p.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const b=new Set;for(const y of e.roads||[])!y.bridge&&ze(y,r,!1)<(y.width/2)**2&&b.add(y);const w=(y,z,v,x,k)=>{const[F,A]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+z>et||Vn(e,y)||!b.has(v)&&Math.abs(F)<i/2+z+1&&Math.abs(A)<n/2+z+1)return!1;for(const{row:D,r:C,closed:U,gate:R,cost:G}of d.get(u(y[0])*100+u(y[1]))||[]){if(D===v||R&&v)continue;if((m-=G)<0||(R?(D.points[0][0]-y[0])**2+(D.points[0][1]-y[1])**2:ze(D,y,U))<(C+z)**2&&!(k.length&&gi(D,x,k)))return!1}return!0};let M=9e3;function S(y){const{a:z,b:v,owner:x,kind:k="walk",residential:F,side:A,normalA:D,normalB:C}=y,U=y.width??(k==="hedge"?.76:F?.5:.24),R=v[0]-z[0],G=v[1]-z[1],X=Math.hypot(R,G);if(!(X>.05))return;const ee=Math.ceil(X/1.25),ie=_=>[z[0]+R*_/ee,z[1]+G*_/ee],oe=x?mi(y,a?.get(x),t,X):[],re=Math.hypot(U/2,X/(2*ee)),T=o(D,U),ne=o(C,U),N=T&&!w(z,T,x,0,oe),K=ne&&!w(v,ne,x,X,oe);let Y=-1;for(let _=0;_<=ee;_++){if(--M<0||m<0||h<0||l.length>=420)return;if(_<ee&&!(_===0&&N)&&!(_===ee-1&&K)&&w(ie(_+.5),re,x,(_+.5)*X/ee,oe))Y<0&&(Y=_);else if(Y>=0){if((_-Y)*X/ee>=Math.min(X,k==="walk"?1.6:.8)){const O={a:ie(Y),b:ie(_),kind:k,width:U,residential:F,side:A,dropA:Y>0,dropB:_<ee,normalA:Y===0?D:null,normalB:_===ee?C:null},J=Y*X/ee;if(oe.length&&(O.bands=oe.filter(P=>P.hi+1.2>J&&P.lo-1.2<_*X/ee).map(P=>({lo:P.lo-J,hi:P.hi-J}))),k==="walk"&&(O.normalA||O.normalB)){const P=j=>j?(R*j[0]+G*j[1])/X:0,B=A*(P(O.normalB)-P(O.normalA)),Q=(_-Y)*X/ee;Q+Math.min((-U/2-.15)*B,U/2*B)>.001?l.push(O):B<0&&O.dropA!==O.dropB&&!O.bands?.length&&(O.backLimit=(Q-.02)/-B,l.push(O))}else l.push(O)}Y=-1}}}for(const y of s)S(y);for(const{a:y,b:z,width:v}of l)g({points:[y,z]},v/2);for(const y of c)S(y);return l}function no(e,t){const i=[],n=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.5))continue;let c=0;for(let l=1;l<a.points.length;l++){const[o,f]=a.points[l-1],[d,u]=a.points[l],p=Math.hypot(d-o,u-f);p<.01||(i.push({line:a,x:o,z:f,u:d,v:u,start:c,length:p,r:s,dx:(d-o)/p,dz:(u-f)/p,left:Math.min(o,d)-s,right:Math.max(o,d)+s,low:Math.min(f,u)-s,high:Math.max(f,u)+s}),c+=p)}}function r(a,s,c,l,o){if(a.r<3)return;const f=n.get(a.line)||[],d=a.start+Math.max(0,Math.min(s,a.length)),u=(c.r+a.r*o+.55)/l,p=Math.min(18,u);let h=d-p,m=d+p;if(t){const g=t.get(a.line)||[];g.push([h,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-s,-u),b=Math.min(a.length-s,u);const w=a.dx*c.dx+a.dz*c.dz;if(Math.abs(w)>1e-8){const M=(a.x+s*a.dx-c.x)*c.dx+(a.z+s*a.dz-c.z)*c.dz,S=a.r*l+.55,y=(-S-M)/w,z=(c.length+S-M)/w,v=(-.55-M)*w,x=(c.length+.55-M)*w,k=(c.r+.55)*l;g=Math.max(g,Math.min(y,z),Math.min(v,x)-k),b=Math.min(b,Math.max(y,z),Math.max(v,x)+k)}b>g&&(h=Math.min(h,a.start+s+g),m=Math.max(m,a.start+s+b))}f.push([h,m]),n.set(a.line,f)}i.sort((a,s)=>a.left-s.left);for(let a=0;a<i.length;a++){const s=i[a];for(let c=a+1;c<i.length&&i[c].left<=s.right;c++){const l=i[c];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<3&&l.r<3||s.line.bridge===!0!=(l.line.bridge===!0))continue;const o=s.dx*l.dz-s.dz*l.dx,f=Math.abs(o);if(f<.2)continue;const d=l.x-s.x,u=l.z-s.z,p=(d*l.dz-u*l.dx)/o,h=(d*s.dz-u*s.dx)/o;if(p<-l.r||p>s.length+l.r||h<-s.r||h>l.length+s.r)continue;const m=Math.abs(s.dx*l.dx+s.dz*l.dz);r(s,p,l,f,m),r(l,h,s,f,m)}}for(const a of n.values())a.sort((s,c)=>s[0]-c[0]);return n}function Oo(e,t,i){if(!e)return[[0,1,1]];const n=[];let r=0;for(const[a,s]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),l=Math.min(1,(s-t)/i);l<=r||(c>r&&n.push([r,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(r,c),l,0]),r=l)}return r<1&&n.push([r,1,1]),n}function Wo(e,t){const i=[];for(let n=1;n<e.length-1;n++){const[r,a]=e[n],s=e[n-1],c=e[n+1],l=r-s[0],o=a-s[1],f=c[0]-r,d=c[1]-a,u=Math.hypot(l,o),p=Math.hypot(f,d);if(Math.min(u,p)<.01)continue;const h=1+(l*f+o*d)/(u*p);h<.5||t*Math.abs(l*d-o*f)/(u*p*h)>.45*Math.min(u,p)||(i[n]=[(o/u+d/p)/h,-(l/u+f/p)/h])}return i}const Pi=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Fi(e,t,i){const n=e.points;if(e.bridge||!Pi.has(e.roadClass)||n.length<3||i.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const s=[n[0]];let c=0;for(let l=1;l<n.length-1;l++){const o=n[l],[f,d]=o,u=f-n[l-1][0],p=d-n[l-1][1],h=n[l+1][0]-f,m=n[l+1][1]-d,g=Math.hypot(u,p),b=Math.hypot(h,m);c+=g;const w=Math.atan2(u*m-p*h,u*h+p*m),M=Math.abs(w);if(M<.045||M>1.96||Math.min(g,b)<.85){s.push(o);continue}const S=Math.tan(M/2),y=Math.min(Math.max(13,r*3.1),.43*Math.min(g,b)/S,Math.min(3.4,r*.29)/(1-Math.cos(M/2))),z=y*S,v=Math.max(3,Math.ceil(M/.063));if(y<a+3.2||v>i.left||t?.some(([C,U])=>C<c+z&&U>c-z)){s.push(o);continue}const x=u/g,k=p/g,F=Math.sign(w),A=f-x*z,D=d-k*z;s.push([A,D]);for(let C=1;C<v;C++){const U=M*C/v,R=y*Math.sin(U),G=F*y*(1-Math.cos(U));s.push([A+x*R-k*G,D+k*R+x*G])}s.push([f+z*h/b,d+z*m/b]),i.left-=v}return s.push(n.at(-1)),s.length===n.length?e:{...e,points:s}}function qo(e){const t=new Map,i=no(e.roads,t),n={left:640},r=new Map,a=e.roads.map(c=>{const l=Fi(c,t.get(c),n);return l!==c&&r.set(c,l),l});if(!r.size)return{visual:e,junctions:i};const s={...e,roads:a};return e.full&&(s.full={...e.full,roads:e.full.roads.map(c=>r.get(c)||c)}),{visual:s,junctions:no(a)}}const ft=1024,gn=ft/2;let oo;function Di(){const e=new Uint8Array(ft*ft*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let a=function(c,l,o,f,d,u){const p=Math.cos(d),h=Math.sin(d),m=Math.ceil(Math.abs(p*o)+Math.abs(h*f)),g=Math.ceil(Math.abs(h*o)+Math.abs(p*f)),b=1/(o*o),w=1/(f*f);for(let M=Math.max(4,Math.floor(l)-g);M<=Math.min(gn-5,l+g);M++){const S=M-l;for(let y=Math.max(4,Math.floor(c)-m);y<=Math.min(gn-5,c+m);y++){const z=y-c,v=p*z+h*S,x=p*S-h*z;if(v*v*b+x*x*w>1)continue;const k=(r+M*ft+y)*4;u&&M>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},s=function(c,l,o,f,d,u){const p=Math.cos(o)*f,h=Math.sin(o)*f;if(a(c+p*.5,l+h*.5,f*.56,d,o,0),c+=p,l+=h,u>0){const m=(i()-.5)*.52+(Math.PI/2-o)*.28;for(let g=-1;g<=1;g++){const b=o+m+g*(.48+i()*.6),w=g===0?.75+i()*.12:.55+i()*.24;s(c-g*g*p*.19,l-g*g*h*.19,b,f*w,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*l;for(let g=0;g<(u?9:19);g++){const b=i()*6.283,w=Math.sqrt(i())*(u?16:27),M=3+i()*5;a(c+Math.cos(b)*w,l+Math.sin(b)*w,M,M*(.32+.29*i()),b+i()*.8,m*(.6+i()*.76))}}};const r=gn*((n&1)+(n>>1)*ft);s(256,6,1.57+(i()-.5)*.2,115,6,5);for(const c of[-1,1])s(256,56,1.57+c*(.64+.34*i()),85+i()*15,4,4)}return e}function Xo(){oo??=Di();const e=new jt(oo,ft,ft);return e.generateMipmaps=!0,e.minFilter=ht,e.magFilter=pt,e.needsUpdate=!0,e}const Wt=new pe(6640192),ao=[6454582,8426309,5467701,6193214,3628611].map(e=>new pe(e)),xn=2*Math.PI,Pn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Ho(e,t,i,n,r,a,s,c=0){const{pos:l,rgb:o,norm:f,uv:d,index:u}=e;let p=1021+((r+187009)%174659+174659)%174659;const h=()=>(p=p*16807%2147483647)/2147483647;h(),h(),h();const m=Math.floor(h()*ao.length),g=ao[m],b=m===4&&h()>.32,w=n*(b?3.56:2.83+.85*h()),M=a+xn*h();e.shadows.push({x:t,z:i,r:n,h:w,evergreen:b});function S(v,x,k,F,A,D,C,U,R,G,X){return l.push(t+v,c+x,i+k),f.push(F,A,D),o.push(C.r*U,C.g*U,C.b*U),d.push(R,G,X),l.length/3-1}function y(v){u.push(v,v+1,v+2,v+2,v+3,v)}const z=l.length/3;for(let v=0;v<6;v++){const x=M+v*xn/6,k=Math.cos(x),F=Math.sin(x);S(.074*n*k,0,.074*n*F,k,0,F,Wt,.58,v,0,-1),S(.022*n*k,w*.69,.022*n*F,k,0,F,Wt,.93,v,w*.69,-1);const A=z+v*2,D=z+(v+1)%6*2;u.push(A,A+1,D,A+1,D+1,D)}for(let v=0;v<10;v++){const x=M+2.39996*v,k=Math.cos(x),F=Math.sin(x),A=v/9,D=w*(.245+.21*A),C=b?.72*(1-A)+.075:.72*(1-A)+.13*h(),U=n*Math.sqrt(1-C*C)*(b?.66:.92),R=w*(.7+.31*A+.19*(h()-.5)),G=n*C;if(v<5){const ie=l.length/3;for(let oe=0;oe<3;oe++){const re=x+xn*oe/3,T=Math.cos(re),ne=Math.sin(re);S(n*.044*T,D,n*.044*ne,T,0,ne,Wt,.74,oe,D,-1)}S(k*G*.74,D+(R-D)*.74,F*G*.74,k,0,F,Wt,.78,1,R,-1),u.push(ie,ie+1,ie+3,ie+1,ie+2,ie+3,ie+2,ie,ie+3)}const X=Math.floor(h()*4),ee=(s?.79:1)*(.69+.41*h());y(l.length/3);for(const[ie,oe]of[[-1,0],[1,0],[1,1],[-1,1]]){const re=k*G*oe-F*U*ie,T=F*G*oe+k*U*ie,ne=(X%2+.5+.496*ie)*.5,N=(Math.floor(X/2)+.004+.992*oe)*.5;S(re,D+(R-D)*oe,T,k*.87-F*ie,-.19+oe,F*.87+k*ie,g,ee*(.27+.89*oe+.19*A),ne,N,b?1:0)}}}function Fn(e,t,i,n){if(!i.pos.length)return;const r=new lt;for(const[l,o]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))r.setAttribute(l,new Le(o,3));r.setIndex(i.index);const a=new ut({side:At,vertexColors:!0}),s=Xo();a.addEventListener("dispose",()=>s.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:n},l.uniforms.sprays={value:s},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),l.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new at(r,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}const Ke=256;let io;function _i(){const e=new Uint8Array(Ke*Ke*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+i()*19,e[n+1]=i()*255,e[n+2]=90+i()*90,e[n+3]=255;for(let n=0;n<540;n++){const r=i()*Ke,a=i()*Ke,s=4+i()*9,c=115+i()*112,l=40+155*i();for(let o=Math.floor(a-s);o<=a+s;o++)for(let f=Math.floor(r-s);f<=r+s;f++){const d=(f-r)/s,u=(o-a)/s,p=d*d+u*u;if(p>.9+i()*.19)continue;const h=4*((o+Ke)%Ke*Ke+(f+Ke)%Ke),m=c*(.54+.38*Math.sqrt(Math.max(0,1-p))-.24*d+.18*u)*(.82+i()*.25);e[h]=Math.min(255,m),e[h+2]=l}}return e}function Ko(){io??=_i();const e=new jt(io,Ke,Ke);return e.wrapS=e.wrapT=Rt,e.generateMipmaps=!0,e.minFilter=ht,e.magFilter=pt,e.needsUpdate=!0,e}const so={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function $o(e,t){const i=new Ee(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(so[a]||so.summer),s==="snow"?i.lerp(new Ee(1.6,1.3,1.55),.64):s==="rain"&&i.multiplyScalar(.83)},!t)return i;const n=Ko(),r=t.material;return r.addEventListener("dispose",()=>n.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},i}function ro(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const r=n.getImageData(0,0,t,t).data;return(a,s)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),l=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&l>=0&&c<t&&l<t))return null;const o=4*(c+l*t),f=r[o],d=r[o+1],u=r[o+2];return r[o+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{i.width=i.height=0}}const Qt=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),vn=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(Qt),It=135;function Ii({data:e,terrain:t,level:i,bearing:n=180,offset:r=[0,0],w:a,d:s,atlas:c,renderer:l,season:o,layout:f}={}){if(!e||!(a>0&&s>0)||!r.every(Number.isFinite)||!Number.isFinite(n))return null;const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,u=la(d),p=l?.capabilities?.maxTextureSize??4096;if(u<2||p<1024)return null;const h=u===2||p<2048,m=h?38:90,g=h?6:12,b=h?28:64,w=P=>dt(P,n,r),M=i||f?.level||(()=>0),S=e.full||e,y=(e.roads||[]).filter(Qt),{visual:z}=qo({...e,roads:y,full:e.full&&{...S,roads:S.roads||y}}),v=Go(z,w,a,s,r),x=vn(S.buildings,e.buildings,e.extra),k=vn(S.land,e.land,e.distantBeach),F=k.filter(P=>P.kind==="wood"),A=k.filter(P=>P.kind==="field"),D=[],C=[],U=[],R=[],G=[];function X(P,B=0,Q=!0,j=!1){let E=1/0,V=-1/0,H=1/0,W=-1/0;for(const[$,de]of P.points)E=Math.min(E,$),V=Math.max(V,$),H=Math.min(H,de),W=Math.max(W,de);const[q,ae]=r;q<E-It-B||q>V+It+B||ae<H-It-B||ae>W+It+B||D.push({row:P,l:E-B,r:V+B,b:H-B,t:W+B,pad:B,closed:Q,fence:j})}for(const P of[...x,...(e.distantBuildings||[]).filter(Qt)])X(P,.45);for(const P of[...k,...(t?.coast||[]).filter(Qt)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&X(P,1);for(const P of vn(S.roads,z.roads,e.distantRoads))X(P,(P.width||5)/2+.45,!1);for(const P of v)X({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])X({points:[P]},2.5,!1);for(const P of e.gaps||[])X({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});f?.group?.traverse?.(P=>{for(const B of P.userData.treeShadows||[])C.push(B)});function ee(P,B,Q=!1){const[j,E]=P,[V,H]=w(P);if(Math.hypot(V,H)+B>It||Math.max(Math.abs(j),Math.abs(E))+B>et||Math.abs(V)<a/2+15+B&&Math.abs(H)<s/2+15+B)return;for(const q of D){if(j+B<q.l||j-B>q.r||E+B<q.b||E-B>q.t||Q&&q.fence)continue;if((q.row.points.length===1?(j-q.row.points[0][0])**2+(E-q.row.points[0][1])**2:ze(q.row,P,q.closed))<=(q.pad+B)**2)return}if(C.some(q=>(q.x-V)**2+(q.z-H)**2<(q.r+B+.28)**2))return;const W=M(V,H);if(Number.isFinite(W)){for(const[q,ae]of[[B,0],[0,B],[-B,0],[0,-B]]){const $=M(V+q,H+ae);if(!Number.isFinite($)||Math.abs($-W)>B*.65+.1)return}return{x:V,y:W,z:H,r:B}}}let ie=0;for(const P of v){if(P.kind!=="fence"||ie>=b)continue;const[B,Q]=P.a,j=P.b[0]-B,E=P.b[1]-Q,V=Math.hypot(j,E),H=Math.ceil(V/2.5);for(let W=0;W<=H&&ie<b;W++){const q=ee([B+j*W/H,Q+E*W/H],.12,!0);if(!q)continue;const{x:ae,y:$,z:de}=q;C.push(q),ie++,R.push([ae,$+.56,de,.105,1.62,.105,0,6909545],[ae,$+1.4,de,.14,.07,.14,0,9738644])}}for(const P of z.roads){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||U.length>=g)continue;let B=14;for(let Q=1;Q<P.points.length&&U.length<g;Q++){const[j,E]=P.points[Q-1],V=P.points[Q][0]-j,H=P.points[Q][1]-E,W=Math.hypot(V,H);if(W>0&&W<2e3){for(;B<W&&U.length<g;B+=34)if(!(B<4||B>W-4))for(const q of[1,-1]){const ae=q*(P.width/2+4.6),$=ee([j+(B*V-ae*H)/W,E+(B*H+ae*V)/W],1.24);if(!$||U.some(Pe=>Math.hypot(Pe.x-$.x,Pe.z-$.z)<23))continue;const{x:de,y:ye,z:le}=$,ce=8.65+.36*Math.sin(de+le),Re=-Math.atan2(H,V)-n*Math.PI/180+Math.PI/2;C.push($),U.push($),R.push([de,ye+ce/2-.3,le,.21,ce+.6,.21,0,10328462],[de,ye+ce-.43,le,2.15,.13,.13,Re,7169886]);for(const Pe of[-.91,-.49,.49,.91])R.push([de+Math.cos(Re)*Pe,ye+ce-.25,le-Math.sin(Re)*Pe,.11,.24,.11,0,7831413]);break}B-=W}}}const oe=ro(c?.near),re=ro(c?.far),T=(P,B)=>oe?.(P,B)??re?.(P,B),ne=(P,B)=>P.some(Q=>ze(Q,B,!0)===0);let N=13791;const K=()=>(N=N*16807%2147483647)/2147483647;if(oe||re||F.length||e.coverGrid?.length)for(let P=0;P<(h?380:760)&&G.length<m;P++){const B=P*2.399963,Q=16+116*Math.sqrt(K()),j=r[0]+Q*Math.cos(B),E=r[1]+Q*Math.sin(B),V=[j,E];if(kt(e.coverGrid,j,E)<.55&&!ne(F,V)&&(!T(j,E)||kt(e.coverGrid,j,E,"field")>.4||ne(A,V)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([W,q])=>T(j+W,E+q)).length<3))continue;const H=ee(V,1.48+1.35*K());H&&(C.push(H),G.push([H.x,H.y-.15,H.z,H.r,H.r*(.86+.3*K()),H.r,K()*6.283,new pe(.87+.2*K(),.9+.14*K(),.87+.22*K())]))}if(!G.length&&!R.length)return null;const Y=new Ct,_=new Tn,O=new pe;Y.name="근경 식생·도로변 시설",Y.userData.siteBackdrop=!0,Y.userData.counts={trees:G.length,poles:U.length,posts:ie},Y.position.set(a/2,0,s/2),Y.scale.x=-1;function J(P,B,Q,j){const E=new wt(B,Q,j.length);E.name=P,E.receiveShadow=!0,E.userData.siteBackdrop=E.userData.__noGtao=!0,j.forEach(([V,H,W,q,ae,$,de,ye],le)=>{_.position.set(V,H,W),_.scale.set(q,ae,$),_.rotation.y=de,_.updateMatrix(),E.setMatrixAt(le,_.matrix),E.setColorAt(le,O.set(ye))}),Y.add(E)}if(R.length&&J("도로변 전주·울타리 기둥",new jo,new ut,R),G.length){const P=$o(Y,null);Y.userData.applySeason({season:o});for(let B=0;B<2&&B<G.length;B++){const Q=Pn();Ho(Q,0,0,1,B?7:73,0,!0),Fn(Y,"근경 수목",Q,P);const j=Y.children.at(-1);Y.remove(j),J(j.name,j.geometry,j.material,G.filter((E,V)=>V%2===B))}delete Y.userData.treeShadows}return{group:Y,dispose(){Y.removeFromParent();for(const P of Y.children)P.dispose(),P.geometry.dispose(),P.material.dispose();Y.clear()}}}const zt=480,lo=32;function Yo(e,t){const i=[0];for(let n=t;n<e&&n<=zt;n+=t)i.push(n);for(let n=zt+lo;n<e&&n<=2080;n+=lo)i.push(n);return i.push(e),[...i.slice(1).reverse().map(n=>-n),...i]}function co(e,t,i,n){if(!e?.length)return null;const r=Yo(2112,n),a=r.length,s=new Uint8Array(a*a),c=l=>{let o=0,f=a-1;for(;f-o>1;){const d=o+f>>1;r[d]<=l?o=d:f=d}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const f of[l.points,...l.holes||[]]){if(!f?.length)continue;let[d,u]=dt(f.at(-1),i,t);for(const p of f){const[h,m]=dt(p,i,t),g=Math.min(u,m),b=Math.max(u,m),w=M=>u===m?d:d+(h-d)*(M-u)/(m-u);for(let M=c(g),S=c(b);M<=S;M++){const y=r[M];g<=y&&y<b&&o[M].push(w(y));const z=u===m?d:w(Math.max(g,y)),v=u===m?h:w(Math.min(b,r[M+1]));if(Math.max(z,v)<r[0]||Math.min(z,v)>r.at(-1)||g>r.at(-1)||b<r[0])continue;const x=c(Math.min(z,v)),k=c(Math.max(z,v))+1;for(let F=x;F<=k;F++)s[M*a+F]=s[(M+1)*a+F]=1}d=h,u=m}}o.forEach((f,d)=>{f.sort((u,p)=>u-p);for(let u=1;u<f.length;u+=2){const p=c(f[u-1]),h=c(f[u]);for(let m=p;m<=h;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(s[d*a+m]=1)}})}return(l,o)=>!!s[c(o)*a+c(l)]}function Ei(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,i,i);const r=n.getImageData(0,0,i,i).data;return(a,s)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),l=Math.floor((e.north-s)*i/(e.north-e.south));if(c<0||c>=i||l<0||l>=i)return!1;const o=4*(c+l*i),f=r[o],d=r[o+1],u=r[o+2];return r[o+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function Bi(e){const t=new Map,i=a=>Math.floor(a/48);function n(a,s=0,c=!1){if(!a.points?.length)return;let l=1/0,o=1/0,f=-1/0,d=-1/0;for(const[h,m]of a.points)l=Math.min(l,h),f=Math.max(f,h),o=Math.min(o,m),d=Math.max(d,m);const u=s+5,p={item:a,radius:s,road:c};for(let h=i(Math.max(l-u,e[0]-601));h<=i(Math.min(f+u,e[0]+601));h++)for(let m=i(Math.max(o-u,e[1]-601));m<=i(Math.min(d+u,e[1]+601));m++){const g=h*1e4+m;t.has(g)||t.set(g,[]),t.get(g).push(p)}}return{add:n,blocked:(a,s)=>t.get(i(a[0])*1e4+i(a[1]))?.some(({item:c,radius:l,road:o})=>ze(c,a,!o)<(l+s+.65)**2)}}function Dn(e,t=fa){const i=new ut({color:e,side:t});return i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},i.customProgramCacheKey=()=>"horizon-vegetation-1",i}function Ni(){const e=Dn(16777215),t=e.onBeforeCompile,i=Xo();return e.addEventListener("dispose",()=>i.dispose()),e.customProgramCacheKey=()=>"horizon-crowns-2",e.onBeforeCompile=n=>{t(n),n.uniforms.crowns={value:i},n.vertexShader=`varying vec4 crownUV;
`+n.vertexShader.replace("#include <project_vertex>",`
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
    `),n.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      vec2 local=crownUV.xy;
      float edge=abs(local.x-.5)*2.;
      float bend=sin(local.y*9.+crownUV.z*4.+crownUV.w*1.7);
      local.x+=.035*bend*local.y;
      local.y+=edge*(.032*sin(14.*local.x+crownUV.w*3.)-.11*smoothstep(.42,.85,local.y));
      local=clamp(local,0.,1.);
      vec2 uv1=.5*(crownUV.zw+.016+.968*local);
      vec2 uv2=.5*(1.-crownUV.zw+clamp(vec2(1.07-local.x,local.y*1.13-.01),.016,.984));
      vec3 mainLeaf=texture2D(crowns,uv1).rgb;
      vec3 backLeaf=texture2D(crowns,uv2).rgb;
      float leaves=max(mainLeaf.b,backLeaf.b*.45);
      float stem=max(mainLeaf.g,backLeaf.g*.72);
      float footprint=max(1.,length(fwidth(uv1))*1024.);
      float outline=(1.-smoothstep(.82,1.,edge))*(1.-smoothstep(.94,1.,crownUV.y));
      if(outline*max(leaves,stem)<mix(.51,.24,smoothstep(1.,32.,footprint)))discard;
      float light=(mainLeaf.r+.53*backLeaf.r)/max(.015,mainLeaf.b+backLeaf.b);
      vec3 tint=diffuseColor.rgb*(.50+1.04*light)*(.56+.56*local.y);
      diffuseColor.rgb=mix(vec3(.068,.058,.044),tint,smoothstep(.025,.31,leaves));
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},e}function Ui({data:e,terrain:t,level:i,bearing:n=180,offset:r=[0,0],w:a=0,d:s=0,atlas:c,renderer:l,season:o}={}){const f=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||f>=2||l?.capabilities?.maxTextureSize<1024)return null;const d=f>0||l?.capabilities?.maxTextureSize<2048,u=e.full||e,p=[...u.roads||e.roads||[],...e.distantRoads||[]],h=u.land||e.land||[],m=h.filter(T=>T.kind==="wood"&&T.points?.length),g=[...u.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],{add:b,blocked:w}=Bi(r);for(const T of g)b(T);for(const T of[...h,...e.distantBeach||[],...t?.coast||[]])(!T.kind||T.kind==="water"||T.kind==="beach"||T.ocean)&&b(T,3);for(const T of p)b(T,(T.width||5)/2,!0);const M=T=>dt(T,n,r),S=([T,ne])=>Math.hypot(T-r[0],ne-r[1]),y=(T,ne)=>{if(S(T)<140+ne||S(T)>600-ne||Vn(e,T)||w(T,ne))return;const[N,K]=M(T);if(Math.abs(N)<a/2+ne+15&&Math.abs(K)<s/2+ne+15)return;const Y=i?.(N,K)??0;if(Number.isFinite(Y))return[N,Y,K]},z=new Ct,v=[],x=[],k=[],F=[];z.name="원경 · 수목과 전주 위치 추정",z.position.set(a/2,0,s/2),z.scale.x=-1,z.userData.siteBackdrop=!0;let A=419;const D=()=>(A=A*16807%2147483647)/2147483647,C=Ei(c?.far),U=o==="winter"?[6446930,5265740,5526856]:o==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],R=d?245:680,G=(T,ne)=>kt(e.coverGrid,T,ne)>.52||C?.(T,ne)||Math.max(Math.abs(T),Math.abs(ne))<225&&m.some(N=>ze(N,[T,ne],!0)===0);function X(T){if(F.length>=R)return;const ne=2.05+D()*1.9,N=y(T,ne);if(!N||F.some(B=>(T[0]-B[0])**2+(T[1]-B[1])**2<9))return;F.push(T);const[K,Y,_]=N,O=ne*(2.3+D()*1.45),J=D()*Math.PI*2,P=new pe(U[Math.floor(D()*U.length)]).multiplyScalar(.8+D()*.34);v.push([K,Y+O*.52,_,ne*2,O,1,J,P]),x.push([K,Y+O*.17-.3,_,.2,O*.35+.6,.2,J,5327169])}if(C||m.length||e.coverGrid?.length)for(let T=0;T<2300&&F.length<R;T++){const ne=T*2.39996323,N=145+450*D(),K=r[0]+N*Math.cos(ne),Y=r[1]+N*Math.sin(ne);if(!G(K,Y))continue;const _=3+Math.floor(7*D());for(let O=0;O<_;O++){const J=K+D()*34-17,P=Y+D()*24-12;G(J,P)&&X([J,P])}}for(const T of p){if(k.length>=(d?28:70))break;const ne=T.width||5;if(T.bridge||T.tunnel||["motorway","trunk","path"].includes(T.roadClass)||ne<3||ne>17||!T.points?.length)continue;let N=18+D()*16;for(let K=1;K<T.points.length;K++){const[Y,_]=T.points[K-1],O=T.points[K][0]-Y,J=T.points[K][1]-_,P=Math.hypot(O,J);if(P>0&&P<3e3){for(;N<P&&!(k.length>=(d?28:70));N+=37+D()*8){const B=ne/2+2.35,Q=[Y+(N*O-B*J)/P,_+(N*J+B*O)/P],j=y(Q,1.23);if(!j||k.some(ae=>Math.hypot(ae[0]-Q[0],ae[1]-Q[1])<28))continue;k.push(Q);const[E,V,H]=j,W=10+D()*1.8,q=Math.PI/2-Math.atan2(J,O)-n*Math.PI/180;x.push([E,V+W*.5-.35,H,.34,W+.7,.34,q,7960171],[E,V+W-.6,H,2.3,.22,.22,q,5262920])}N-=P}}}function ee(T,ne){T.name=ne,T.userData.siteBackdrop=T.userData.__noGtao=!0,T.onBeforeRender=(N,K,Y)=>{T.geometry.setDrawRange(0,Y.matrixWorld.elements[13]>=56?0:1/0)},z.add(T)}function ie(T,ne,N,K=Dn(16777215)){const Y=new wt(ne,K,T.length),_=new Tn,O=new pe;T.forEach(([J,P,B,Q,j,E,V,H],W)=>{_.position.set(J,P,B),_.scale.set(Q,j,E),_.rotation.y=V,_.updateMatrix(),Y.setMatrixAt(W,_.matrix),Y.setColorAt(W,O.set(H))}),ee(Y,N)}v.length&&ie(v,new St,"원경 수관",Ni()),x.length&&ie(x,new jo,"원경 줄기와 전주");const oe=new Set([...e.buildings||[],...e.extra||[],...i?.connected?e.distantBuildings||[]:[]]),re=[];for(const T of g){if(re.length>(d?3500:9600))break;if(oe.has(T)||!(T.height>0&&T.height<=650)||!T.points?.length||T.points.some(_=>S(_)<140||S(_)>600))continue;const ne=Vt(T,M,96);if(!ne)continue;const N=ne.rings.flat(),K=N.map(([_,O])=>i?.(_,O)??0),Y=K.reduce((_,O)=>_+O,0)/K.length+Number(T.height);if(!(!Number.isFinite(Y)||Math.max(...K)>=Y)){for(const _ of ne.faces)for(const O of _)re.push(N[O][0],Y,N[O][1]);for(const _ of ne.rings)for(let O=0;O<_.length;O++){const[J,P]=_[O],[B,Q]=_.at(O-1),j=Math.min(i?.(J,P)??0,i?.(B,Q)??0)-.5;re.push(J,j,P,J,Y,P,B,Y,Q,J,j,P,B,Y,Q,B,j,Q)}oe.add(T)}}if(re.length){const T=new lt;T.setAttribute("position",new Le(re,3)),T.computeVertexNormals(),ee(new at(T,Dn(10328718,At)),"원경 미표시 건물")}return z.children.length?(z.userData.detailCounts={trees:F.length,poles:k.length},{group:z,dispose(){z.removeFromParent();for(const T of z.children)T.dispose?.(),T.geometry.dispose(),T.material.dispose();z.clear()}}):null}const Ti=["asphalt","concrete","soil","gravel","grass"];function Ri(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function Li(e,t,i,n){return n<2048||i&&Math.min(e,t)<640?1024:2048}function Vi(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const n=i.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let a=0;a<n.length;a+=4)r[Ri(...n.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,s)=>r[s]-r[a]).slice(0,2)]}async function Gi(e,t,i,n){const r="./ground-pbr/"+e+"/"+Ti[t]+"-"+i+".webp",a=await fetch(r,{mode:"same-origin",credentials:"omit",signal:n});if(!a.ok)throw Error("material");const s=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(n.aborted||s.width!==e||s.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(s,0,0),l.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{s.close()}}async function Oi(e,t,i,n,r){const a=e*e*4,s=new Uint8Array(a*t.length);for(const[l,o]of t.entries())s.set(await Gi(e,o,i,n),l*a);const c=new ua(s,e,e,t.length);return c.wrapS=c.wrapT=Rt,c.generateMipmaps=!0,c.minFilter=ht,c.magFilter=pt,c.anisotropy=r,i==="color"&&(c.colorSpace=cn),c.needsUpdate=!0,c}function Wi(e,t,i,n){const r=e.domElement,a=new AbortController,{signal:s}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ee},scanReady:{value:0},scanLight:{value:new Ee(...n.dir).normalize()}};let l=!1,o=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=Vi(t),p=e.capabilities.getMaxAnisotropy(),h=Li(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>Oi(h,u,g,s,p)));if(o||s.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,r.dataset.groundDetail=String(h),i()}catch{o||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){l||o||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(l=!0,r.dataset.groundDetail="loading",f())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),l&&delete r.dataset.groundDetail}}}const qi=`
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
 // A vertex shared by two grass triangles must use the same sample on both
 // sides. Hash only map coordinates, never the camera or the fragment ID.
 void grassCorner(vec2 vertex,vec2 p,vec2 dx,vec2 dy,float layer,float weight,
                  inout vec3 colorSum,inout vec2 slopeSum,inout float roughSum){
  vec3 h=fract(vec3(vertex.xyx)*vec3(.1031,.1030,.0973)+vec3(.36,.62,.17));
  h+=dot(h,h.yzx+33.33);
  h=fract((h.xxy+h.yzz)*h.zyx);
  vec2 axis=h.xy*2.-1.;
  axis=dot(axis,axis)<.00001?vec2(1.,0.):normalize(axis);
  mat2 rot=mat2(axis,vec2(-axis.y,axis.x));
  // Keep the original 2 m capture dominant, with the existing secondary octave.
  mat2 uvFrame=rot*(h.z<.25?.617:1.);
  vec3 uv=vec3(uvFrame*p+h.yz,layer);
  vec2 gx=uvFrame*dx,gy=uvFrame*dy;
  vec3 surface=textureGrad(scanNormal,uv,gx,gy).rgb;
  colorSum+=weight*textureGrad(scanColor,uv,gx,gy).rgb;
  slopeSum+=weight*((surface.xy*2.-1.)*rot);
  roughSum+=weight*surface.z;
 }
 vec3 scanFinish(vec2 en,vec3 tint,vec3 base,float kind,float road){
  float layer=scanLayer(kind);
  float id=layer==0.?0.:layer==1.?scanTypes.y:scanTypes.z;
  float scale=id==0.?2.3:id==3.?3.:2.;
  vec2 p=en/scale;
  vec3 avg=id==0.?vec3(.299,.225,.169):id==1.?vec3(.197,.161,.110):
   id==2.?vec3(.126,.086,.049):id==3.?vec3(.302,.241,.155):vec3(.324,.239,.109);
  vec2 dx=dFdx(p),dy=dFdy(p);
  vec3 c=vec3(0.);
  vec2 slope=vec2(0.);
  float rough=0.;
  if(kind==4.){
   // Barycentric weights on an equilateral grid. Each patch has its own
   // offset and rotation. The gradients above exclude discontinuous cell IDs.
   vec2 grid=vec2(p.x-p.y*.57735027,p.y*1.15470054)*.91;
   vec2 cell=floor(grid),f=fract(grid);
   float side=step(1.,f.x+f.y);
   vec2 edge=mix(f,1.-f,side);
   vec3 w=vec3(max(0.,1.-edge.x-edge.y),edge);
   w*=w;
   w/=dot(w,vec3(1.));
   grassCorner(cell+vec2(side),p,dx,dy,layer,w.x,c,slope,rough);
   grassCorner(cell+vec2(1.-side,side),p,dx,dy,layer,w.y,c,slope,rough);
   grassCorner(cell+vec2(side,1.-side),p,dx,dy,layer,w.z,c,slope,rough);
   // Limit contrast loss where multiple independent scans overlap.
   float gain=min(1.48,inversesqrt(dot(w,w)));
   c=avg+(c-avg)*gain;
   slope*=.88*gain;
   rough=clamp(rough,.47,1.);
  }else{
   float angle=6.283185*fract(sin(dot(blendGrid.zw+blendCentre+blendGrid.xy,vec2(23.41,9.13)))*1291.);
   mat2 a=mat2(cos(angle),sin(angle),-sin(angle),cos(angle));
   mat2 b=a*mat2(.6,.8,-.8,.6);
   vec2 u=a*p,v=b*p*.617+vec2(.32,.61);
   float amount=.43+.32*sin(dot(p,vec2(.735,.83))+sin(p.x*1.43))*cos(p.y*.93);
   c=mix(textureGrad(scanColor,vec3(u,layer),a*dx,a*dy).rgb,
    textureGrad(scanColor,vec3(v,layer),b*dx*.617,b*dy*.617).rgb,amount);
   vec3 m=textureGrad(scanNormal,vec3(u,layer),a*dx,a*dy).rgb;
   vec3 t=textureGrad(scanNormal,vec3(v,layer),b*dx*.617,b*dy*.617).rgb;
   slope=mix((m.xy*2.-1.)*a,(t.xy*2.-1.)*b,amount)*.88;
   rough=clamp(mix(m.z,t.z,amount),.47,1.);
  }
  vec2 horizontal=mat2(blendGrid.x,blendGrid.y,blendGrid.y,-blendGrid.x)*slope;
  vec3 n=normalize(vec3(horizontal.x,sqrt(max(.07,1.-dot(slope,slope))),horizontal.y));
  vec3 eye=normalize(cameraPosition-vec3(blendXY.x+blendCentre.x,0.,blendCentre.y-blendXY.y));
  vec3 h=normalize(eye+scanLight);
  float ndl=max(0.,dot(n,scanLight)),nh=max(0.,dot(n,h)),nv=max(.01,dot(n,eye));
  float a2=pow(rough,4.),k=pow(rough+1.,2.)*.125;
  float distribution=a2/(3.141593*pow(nh*nh*(a2-1.)+1.,2.));
  float spec=.038*distribution*ndl/(4.*mix(nv,1.,k)*mix(ndl,1.,k));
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
`;async function Xi(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},n]=await Promise.all([ca(()=>import("./HDRLoader-B5e3c5Vo.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const r=await n.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:s,height:c,type:l}=new i().parse(r);if(s!==1024||c!==512||a.length!==4*s*c)return null;const o=new jt(a,s,c,da,l);return o.colorSpace=ha,o.wrapS=Rt,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=ht,o.magFilter=pt,o.needsUpdate=!0,new Lt({side:Ao,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new pe},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function fo(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Hi({skyScene:e,renderer:t,wake:i}){const n=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,s=null,c=null,l=null,o=null,f,d=!1;function u(){a++,s&&n.material===c&&(n.material=s),s=null}function p(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",p);function h(){if(!l){const b=o=new AbortController;f=setTimeout(()=>b.abort(),12e3),l=Xi(b.signal).then(w=>w&&(d||b.signal.aborted)?(w.uniforms.skyHDR.value.dispose(),w.dispose(),null):c=w).catch(()=>null).finally(()=>clearTimeout(f))}return l}async function m(b,w=b){const M=s?.uniforms??n?.material?.uniforms,S=M?.night?.value||(M?.cover?.value??0)>.5;if(d||S||!n||r?.dataset?.aerial!=="active"||!fo(b,w))return u(),!1;const y=++a,z=n.material,v=c||await h();if(!v||d||y!==a||r.dataset.aerial!=="active"||n.material!==z||!fo(b,w))return!1;z!==v&&(s=z);const x=v.uniforms;return x.horizon.value.copy(s.uniforms?.horizon?.value??new pe(12374749)),x.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),x.targetAlt.value=b.alt*Math.PI/180,n.material=v,i?.(),!0}function g(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",p),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=l=o=null)}return{show:m,pause:u,dispose:g}}const uo=[60,80],_n=`smoothstep(${uo[0]}.,${uo[1]}.,length(blendView))`,bn=new WeakMap;function Zo(e){return bn.has(e)||bn.set(e,{value:0}),bn.get(e)}function ho(e,t=0){Zo(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ki(e,t,i,n,r){const a=new Map;function s(l){const o=t?.__neoTexCache?.near,f=l?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!l.userData.siteBackdrop||a.has(l))return;const d=f.clone(),u=l.geometry.parameters,p=l.position,h=({position:m})=>new Ee((m.x-p.x)/u.width,(m.z-p.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(n?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=Zo(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(m.uniforms.yardKey={value:h(r[0])},m.uniforms.yardFill={value:h(r[1])},m.uniforms.yardRatio={value:new Tt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${_n};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=d,a.set(l,()=>{l.material===d&&(l.material=f),d.dispose()})}for(const l of e.children)s(l);const c=l=>s(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of a.values())l();a.clear()}}const In=Math.PI/180,$i=2*Math.PI*6378137,Yi=Math.atan(Math.sinh(Math.PI))/In,Zi=19,Ji=(e,t)=>(e%t+t)%t,ot=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Qi(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function es(e,t,i){const{c:n,s:r}=e;return[-t*n+i*r,-t*r-i*n]}function Jo(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function ts(e,t){return Jo(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Qo(e,t,[i,n,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,n],[i+r,n],[i+r,n+r],[i,n+r]]}}function po(e,t,i,n,r){const{x:a,y:s,n:c,step:l}=Qi(e,t),o=n/l,f=Math.floor(a-o),d=Math.ceil(a+o),u=Math.max(0,Math.floor(s-o)),p=Math.min(c,Math.ceil(s+o)),h=d-f,m=p-u;if(h<1||m<1||h>c||h*m>r)return null;const g=(M,S)=>es(e,(M-a)*l,(s-S)*l),b=[];for(let M=u;M<p;M++)for(let S=f;S<d;S++){const y={z:t,x:Ji(S,c),y:M},z=[g(S,M),g(S+1,M),g(S+1,M+1),g(S,M+1)];b.push(Qo({tile:y,col:S-f,row:M-u,inner:i,outer:n,corners:z},y,[0,0,1]))}const w={z:t,columns:h,rows:m,metresPerTile:l,west:(f-a)*l,north:(s-u)*l,corners:[g(f,u),g(d,u),g(d,p),g(f,p)]};return{cells:b,bounds:w}}function ns(e={}){const{origin:t,offset:i=[0,0],bearing:n=180,nearRadius:r=170,farRadius:a=920,farZoom:s=16,maxTiles:c=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(i)||i.length!==2||![l,o,n,r,a,...i].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Yi||!(r>0&&a>r)||![16,17].includes(s)||!Number.isSafeInteger(c)||c<0)return ot("invalid");const f=o*In,d=n%360*In,u=$i*Math.cos(f),p={metres:u,c:Math.cos(d),s:Math.sin(d),x:(l+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||p.y-a/u<0||p.y+a/u>1)return ot("extent");const h=po(p,Zi,0,r,c);if(!h)return ot("budget");const m=h.cells;for(let g=s;g>=16;g--){const b=po(p,g,r,a,c-m.length);if(!b)continue;const w=b.cells;return{mode:"aerial",reason:null,frame:p,nearRadius:r,farRadius:a,farZoom:g,near:m,far:w,nearGrid:h.bounds,farGrid:b.bounds,tiles:[...m,...w].map(M=>M.tile)}}return ot("budget")}function os(e,t){if(e?.mode!=="aerial")return ot(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return ot("incomplete");const n=[...e.near,...e.far],r=[];for(let a=0;a<n.length;a++){const s=n[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return ot("missing");if(!Jo(s.tile,c.tile))return ot("mismatch");const l=ts(s.tile,c.source);if(!l)return ot("mismatch");r.push(Qo(s,c.source,l))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function as(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function is({z:e,x:t,y:i}){const n=as(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const vt=({z:e,x:t,y:i})=>[e,i,t].join("/"),mo=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function un(e){try{e?.close()}catch{return!1}}async function ss(e,t,i,n){const r=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(n.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await r.blob();if(n.aborted||!(s?.size>=4096))return null;const c=await i(s,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(un(c),null):c}function rs(e,t,i){return new Promise(n=>{const r=new AbortController;let a=!1;function s(o){if(a){un(o);return}a=!0,clearTimeout(l),i.delete(c),n(o)}function c(){s(null),r.abort()}const l=setTimeout(c,t.timeoutMs);i.add(c),ss(e,t.fetchImpl,t.decode,r.signal).then(s,()=>s(null))})}function ls(e,t,i){i.users++;const n=e.z!==t.z,r=i.image.width/(n?2:1),a=i.image.height/(n?2:1);let s=!1;return{tile:e,source:t,sw:r,sh:a,sx:n?e.x%2*r:0,sy:n?e.y%2*a:0,get bitmap(){return s?null:i.image},release(){s||(s=!0,--i.users===0&&(un(i.image),i.image=null))}}}function cs({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:n},s=new Set;let c=0;function l(){for(;c<r&&s.size;){const u=s.values().next().value;s.delete(u),u()}}function o(u,p){return new Promise((h,m)=>{function g(){s.delete(b),h(null)}function b(){p.delete(g),c++,u().then(h,m).finally(()=>{c--,l()})}s.add(b),p.add(g),l()})}async function f(u,{signal:p}={}){const h=Array.from(u,is),m=new Set,g=new Map,b=()=>{for(const y of m)y();m.clear()};function w(){if(p?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(y,z){if(!e||!t||p?.aborted)return null;let v;try{v=e({...y,path:vt(y)})}catch{return null}if(!v)return null;for(let x=0;x<z&&!p?.aborted;x++){const k=await rs(v,a,m);if(k)return{image:k,users:0}}return null}async function S(y,z){const v=[];for(const F of y){const A=vt(F);g.has(A)||(g.set(A,null),v.push(F))}let x=0;async function k(){for(;x<v.length&&!p?.aborted;){const F=v[x++],A=await o(()=>M(F,z),m);g.set(vt(F),A)}}await Promise.all(Array.from({length:Math.min(r,v.length)},k)),w()}w(),p?.addEventListener("abort",b,{once:!0});try{await S(h,2);const y=h.filter(v=>v.z>0&&!g.get(vt(v)));y.length&&await S(y.map(mo),1),w();const z=h.map(v=>{const x=g.get(vt(v))||!v.z?v:mo(v),k=g.get(vt(x));return k?ls(v,x,k):null});return{tiles:z,release(){for(const v of z)v?.release()}}}finally{p?.removeEventListener("abort",b);for(const y of g.values())y&&!y.users&&un(y.image);g.clear()}}async function d(u,p){return(await f([u],p)).tiles[0]}return{loadTile:d,loadTiles:f}}const ea="05588178-69B6-40BA-A74C-BB01AF78E554",fs="https://junghakrok-prog.github.io";function us(e){if(!/^1[5-9]\/\d{1,6}\/\d{1,6}$/.test(e))return null;const[t,i,n]=e.split("/").map(Number);return n>=2**t||i>=2**t?null:"https://api.vworld.kr/req/wmts/1.0.0/"+ea+"/Satellite/"+e+".jpeg"}function En(e,t=Date.now()){return!e||!ea||t>=Date.UTC(2026,11,18,9)&&t<Date.UTC(2026,11,18,21)?!1:e.origin===fs||!1}function ds({path:e}){return En(globalThis.location)?us(e):null}const hs=cs({urlFor:({path:e})=>ds({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),bt=256;function qt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function ps(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:i}}function go(e,t,i,n,[r,a],s){const c=document.createElement("canvas");c.width=e.columns*bt,c.height=e.rows*bt;try{const l=c.getContext("2d");if(!l)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:p,row:h}=t[u],{bitmap:m,sx:g,sy:b,sw:w,sh:M}=i[n+u];l.drawImage(m,g,b,w,M,p*bt,h*bt,bt,bt)}if(l.isContextLost?.())throw new Error("Aerial canvas lost");const o=new Rn(c);s.push(o),o.colorSpace=cn,o.flipY=!1;const f=e.west+r,d=e.north+a;return{texture:o,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(l){throw c.width=c.height=0,l}}async function ms({pin:e,offset:t=[0,0],bearing:i=180,signal:n}={}){if(qt(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=ns({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:c}=ps(n);let l,o=!1;try{l=await hs.loadTiles(r.tiles,{signal:n}),qt(n);const f=os(r,l);if(f.mode!=="aerial")return null;const d=go(f.nearGrid,f.near,l.tiles,0,a,s),u=go(f.farGrid,f.far,l.tiles,f.near.length,a,s);return qt(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(qt(n),f?.name==="AbortError")throw f;return null}finally{l?.release(),o||c()}}const xo=3;function gs({radius:e=50,w:t,d:i,offset:n=[0,0],bearing:r=180}){if(![e,t,i,r,...n].every(Number.isFinite)||n.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-xo,outer:e+xo,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function xs(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),n=i?e.near:e,r=i?e.far:e;for(const a of[n,r]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<r.west||n.east>r.east||n.north>r.north||n.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:r}}function vs(e,{near:t,far:i}){const n=r=>new Hn(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Hn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(i)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function yn(e,t,i){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function bs(e,t,i){const n=e.clone(),r=t==="road"||t==="walk",a=!!i.scanReady&&["road","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,n.onBeforeCompile=function(s,c){if(e.onBeforeCompile.call(this,s,c),Object.assign(s.uniforms,i),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+yn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+yn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${_n});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?qi:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+yn(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${_n};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     ${r?"if(photoWeight>=1.)discard;":""}
     vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
     vec2 uvN=(enBlend-blendNearBounds.xy)*blendNearBounds.zw;
     vec2 uvF=(enBlend-blendFarBounds.xy)*blendFarBounds.zw;
     float fBlend=photoWeight*smoothstep(0.,5.,blendMargin(uvF,blendFarBounds));
     float detailBlend=smoothstep(0.,8.,blendMargin(uvN,blendNearBounds));
     vec4 sampleBlend=mix(texture2D(blendFar,uvF),texture2D(blendNear,uvN),detailBlend);
     // On a steep face the top-down image is too foreshortened at eye
     // level. Retain the terrain finish when viewing that slope edge-on.
     ${t==="ground"&&s.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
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
      float influence=${t==="ground"?"smoothstep(.12,.30,padDistance)":"1."};
      gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,influence*(1.-smoothstep(60.,80.,length(blendView))*(1.-siteFar)));
     }`:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
    }
  `)},n}function ys({ground:e,group:t,options:i,atlas:n,detail:r,verify:a}){const s=gs(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=xs(n,s),l={...vs(s,c),...r?.uniforms},o=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:h,material:m,mat:g}of o)h.material===g&&(h===e&&(m.map=g.map),h.material=m),g.dispose()}}function p(h,m){const{material:g}=h;if(Array.isArray(g)||h.isInstancedMesh)throw Error("unsupported surface");const b=bs(g,m,l);o.push({mesh:h,material:g,mat:b})}try{p(e,"ground"),t.traverse(h=>{if(!h.isMesh)return;const m=h.geometry.attributes;m.roadInfo?p(h,"road"):m.edge?p(h,"walk"):m.cover?p(h,"cover"):h.name==="지도 해변"?p(h,"beach"):h.userData.siteBackdrop&&h.material.isMeshBasicMaterial&&h.material.map?.isCanvasTexture&&h.material.transparent&&!h.material.depthWrite&&h.renderOrder===4&&h.position.y===.145&&p(h,"shadow")});for(const h of o)h.mesh.material=h.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(h,m,g,...b){f?.call(this,h,m,g,...b),r.consider(g)}),{restore:u}}catch(h){throw u(),h}}function ws(e,t,i){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const d=n.getError();if(d===n.NO_ERROR)break;if(f>=4||d!==n.INVALID_ENUM&&d!==n.INVALID_VALUE&&d!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const r=new pa(2,2),a=e.getRenderTarget(),s=e.debug,c=s.onShaderError,l=s.checkShaderErrors;let o=!0;try{return s.onShaderError=()=>{o=!1},s.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=c,r.dispose()}}function Xt(e=180){const n=Math.PI/180,r=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*n),-Math.cos(r)*a]}}function Ms(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Ht=new WeakMap;function ks(e,t,i){let n=Ht.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),c=ms({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));n={key:t,controller:a,pending:c},Ht.set(e,n)}const r=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==r||Ht.get(e)!==n||(Ht.delete(e),n.controller.abort())}}}function Ss({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a},s,c){const l=n.domElement;let o,f,d,u,p,h=0;function m(S){!l?.dataset||l.dataset.aerial===S||(l.dataset.aerial=S,l.dispatchEvent(new Event("neo-aerial")))}function g(){p?.dispose(),p=null,o?.release(),o=null}function b(){++h,ho(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function w(){b(),u?.dispose(),u=null,d=null,p?.dispose(),p=null;const S=o;o=null,S&&queueMicrotask(S.release)}function M(S,y,z){const{pin:v,offset:x=[0,0],bearing:k=180,data:F}=S;if(!y||!F||!v||S.regional||!En(globalThis.location)){w();return}if(d===S){m("fallback");return}d=null;const A=[v.latitude,v.longitude,...x].join("/"),D=++h;A!==o?.key&&(g(),o=ks(l,A,{pin:v,offset:x,bearing:k})),m("loading"),o.pending.then(C=>{if(D===h){try{if(!C||!En(globalThis.location)){d=S,g(),m("fallback");return}const U={w:r,d:a,bearing:k,offset:x,radius:Ms(F)},R=!S.day||S.day==="now"?Xt(k):S.sun;p??=Wi(n,C,c,R?.dir?R:Xt(k)),R?.dir&&p.uniforms.scanLight.value.set(...R.dir).normalize(),f={layer:ys({ground:s,group:y.group,options:U,atlas:C,detail:p,verify:()=>ws(n,e,i)}),layout:y};try{const X=Ui({...S,w:r,d:a,level:y.level,atlas:C,renderer:n,sun:R});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}try{f.nature=Ii({...S,w:r,d:a,level:y.level,atlas:C,renderer:n,sun:R,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0),ho(e,U.radius),(!S.day||S.day==="now")&&z(Xt(k)),m("active"),u??=Hi({skyScene:t,renderer:n,wake:c}),u.show(Xt(k),S).catch(()=>u?.pause())}catch{const U=!!f;w(),d=S,U&&z(S.sun),m("fallback")}c()}})}return{pause:b,show:M,dispose:w}}const Ut={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},vo={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function zs(e,t){const i=new AbortController,{signal:n}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const s=await a.blob();if(n.aborted)return;const c=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const l=new va(c);l.flipY=!1,l.colorSpace=cn,l.wrapS=Rt,l.needsUpdate=!0,r.texture=l}).catch(()=>{}),r}const wn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function js(e){return()=>(e=e*16807%2147483647)/2147483647}function As(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new jt(t,128,128,Co);return i.wrapS=i.wrapT=Rt,i.generateMipmaps=!0,i.magFilter=pt,i.minFilter=ht,i.needsUpdate=!0,i}const ta=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Cs({profile:e,weather:t,night:i,season:n,mapped:r,grain:a,haze:s,horizon:c,lightDir:l,join:o}){return new Lt({side:Ao,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:l},sky:{value:i?new pe(529970):new pe(n.sky).lerp(s.value,e.clouds*.83)},autumn:{value:n===Ut.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ta}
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
      }`})}function Ps(e,t,i,n){const r=e.material,a=e.material=r.clone();return a.blending=ga,a.blendSrcAlpha=xa,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,c){r.onBeforeCompile.call(this,s,c),s.uniforms.siteJoin=t,s.uniforms.siteGrain=i,s.uniforms.siteSnow={value:n},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function Fs({w:e,d:t,h:i,size:n,weather:r,night:a,grain:s,haze:c,time:l}){const o=new at(new St(n*14,n*14),new Lt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:c,time:l,height:{value:i},size:{value:n},halfSize:{value:new Tt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ta}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function Ds({size:e,w:t,d:i,h:n,weather:r,random:a,time:s,renderer:c,night:l}){const o=r==="snow",f=o?1:2,d=(c?.domElement?.width<850?1900:3900)*(o?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const b=g*f*3;u[b]=a()-.5,u[b+1]=a(),u[b+2]=a()-.5,o||u.copyWithin(b+3,b,b+3)}const p=new lt;p.setAttribute("position",new Pt(u,3));const h=new Lt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:o},night:{value:l},size:{value:e},room:{value:new Ee(t/2+.35,n+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=o?new ba(p,h):new ya(p,h);return m.name=o?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function _s(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+r*Math.cos(a)),c=Math.round(48+r*Math.sin(a)),l=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([l,l,l,255],((c+o)*96+s+f)*4)}const i=new jt(t,96,96);return i.generateMipmaps=!0,i.magFilter=pt,i.minFilter=ht,i.needsUpdate=!0,i}function Is({group:e,w:t,d:i,size:n,season:r,random:a,weather:s},c,l){const o=Po.clamp(n*.5,10,19)+6.5,f=r===Ut.winter;for(const d of[-1,0,1]){const u=new Ct;u.name="site-trees",u.position.set(t/2+d*(t/2+o),0,d?i/2:i+o),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const p=(d?i:t)+o*1.4,h=Math.min(18,Math.max(3,Math.floor(p/5.8))),m=new wt(new $n(.64,1,1,6),new ut({color:6508610}),h*9),g=new wt(new $n(1,1,.085,16),new ut({color:s==="snow"?14213869:6577746}),h),b=new wt(new St,new ut({map:l,alphaTest:.43,side:At}),h*99),w=new wt(new St(5,5),new Lt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),h);w.renderOrder=2,u.add(m,g,b,w);const M=new Tn,S=new Ee(0,1,0),y=new pe,z=(v,x,k,F)=>{const A=k.clone().sub(x);M.position.lerpVectors(x,k,.5),M.scale.set(F,A.length(),F),M.quaternion.setFromUnitVectors(S,A.normalize()),M.updateMatrix(),m.setMatrixAt(v,M.matrix)};for(let v=0;v<h;v++){const x=p*((v+.38+a()*.24)/h-.5),k=a()*3.1,F=3.9+a()*2.7,A=new Ee(x,0,k),D=r.leaves[(v+d+1)%r.leaves.length];M.position.set(x,.043,k),M.rotation.set(0,0,0),M.scale.set(.76,1,.76),M.updateMatrix(),g.setMatrixAt(v,M.matrix),M.position.y=.055,M.rotation.x=-Math.PI/2,M.scale.set(1,1,1),M.updateMatrix(),w.setMatrixAt(v,M.matrix),z(9*v,A,new Ee(x,F*.93,k),F*.018);for(let C=0;C<9;C++){const U=C*2.4+x,R=.45+C*.062,G=F*(f?(1-R)*.29:(1-R)*.41),X=new Ee(x+G*Math.cos(U),F*R,k+G*Math.sin(U));C<8&&z(9*v+C+1,new Ee(x,F*(R-.21),k),X,F*.006);for(let ee=0;ee<11;ee++){M.position.copy(X),M.position.x+=(a()-.5)*1.5,M.position.z+=(a()-.5)*1.5,M.position.y+=a()*.55,M.rotation.set((a()-.5)*2,ee*1.76,a()-.5);const ie=F*(.19+a()*.13)*(f?1.3-R*.84:1);M.scale.set(ie,ie*(f?.75:1),1),M.updateMatrix();const oe=v*99+C*11+ee;b.setMatrixAt(oe,M.matrix),y.setHex(D).multiplyScalar(.69+a()*.46+R*.31),s==="snow"&&y.lerp(new pe(15134450),ee%3===0?.47:.12),b.setColorAt(oe,y)}}}}}function Es({scene:e,skyScene:t,camera:i,renderer:n,w:r,d:a,h:s,sun:c,sunRoof:l}){const o=e.userData.__neoBounds?.topH||s||4,f=Math.max(r,a,o,8),d=t?.children.find(v=>v.isMesh&&v.geometry.type==="SphereGeometry"),u=e.children.find(v=>v.userData.reviewGround),p=u?.material,h=e.children.find(v=>v.material?.isShadowMaterial)?.material,m={value:0};let g=null,b=0,w=null;function M(){w?.dispose(),w=null}function S(){if(!g)return;const{group:v,sky:x,original:k,lights:F,grain:A,foliage:D}=g;e.remove(v),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),p&&p.color.copy(k.ground),h&&(h.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:C,color:U,intensity:R}of F)C.color.copy(U),C.intensity=R;v.traverse(C=>{C.isInstancedMesh&&C.dispose(),C.material?.dispose(),C.geometry?.dispose()}),x?.dispose(),A.value.dispose(),D?.dispose(),g=null}function y(v){if(!g)return!1;const{animated:x,original:k,sky:F,sides:A}=g,D=w?.texture,C=D&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=D||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!D),i){const U=i.position,R=U.x-r/2,G=U.z-a/2,X=Math.hypot(R,U.y-o*.4,G);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(U.y)/(f*5.75))),n&&g.darkMap){const ee=Po.smoothstep(X/f,3,13);n.toneMappingExposure=k.exposure*(.235+.067*ee)}e.fog.near=Math.max(f*.06,X-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:ee,side:ie}of A)ee.visible=U.y>o+9||(ie?ie*R:G)<Math.hypot(R,G)*.25}if(x){const U=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(v)?v:(U-b)/1e3)),b=U}return x||!!C}function z(v){if(S(),!v){w&&queueMicrotask(()=>{g||M()});return}const{weather:x="clear",night:k=!1,mapped:F=!1}=v,A=Object.hasOwn(wn,x)?wn[x]:wn.clear,D=Object.hasOwn(Ut,v.season)?Ut[v.season]:Ut.summer,C=js(32873),U=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:d?.material,fog:e.fog,ground:p?.color.clone(),shadow:h?.opacity,exposure:n?.toneMappingExposure},G=[c,l].filter(Boolean).map(P=>({light:P,color:P.color.clone(),intensity:P.intensity})),X=c?c.position.clone().sub(c.target.position).normalize():new Ee(.5,.8,-.3).normalize(),ee=new Ct,ie=[];ee.name="site-atmosphere";const oe={value:As(C)},re={value:new pe(Uo(x,k))},T=re.value.clone();if(!F&&x!=="fog"){const P=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;T.lerp(new pe(P),.89)}const ne={value:0};!F&&x!=="fog"&&d&&p?.isMeshBasicMaterial&&i&&(R.resetPaving=Ps(u,ne,oe,x==="snow"));const N={size:f,w:r,d:a,h:o,season:D,profile:A,weather:x,night:k,mapped:F,group:ee,renderer:n,random:C,time:m,grain:oe,haze:re,horizon:T,lightDir:X,join:ne},K=d?Cs(N):null,Y=K&&!k&&!F&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(vo,v.season)?vo[v.season]:null;(w?.url||null)!==Y&&(M(),Y&&(w=zs(Y,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const _=F||Y?null:_s(C),O=v.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:ee,sky:K,mapped:F,darkMap:k&&F,grain:oe,foliage:_,lights:G,sides:ie,join:ne,range:A.range,animated:U,minSpan:x==="fog"?10:F?O:17},d&&(d.material=K),e.fog=new ma(T,0,f*A.range),n&&(n.toneMappingExposure=R.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&X.copy(c.position).sub(c.target.position).normalize();for(const{light:P}of G)P.intensity*=k?.52:A.sunlight,P.color.lerp(new pe(k?9418736:D.sun),k?1:.55)},g.relight(),p&&u.material.color.multiply(new pe(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),h&&(h.opacity*=k?.44:A.sunlight),_&&Is(N,ie,_);const J=[];if(k){const P=Math.max(9,Math.min(35,f*.86)),B=new Kn(16766639,P*P*3.42,P*3.6,2);B.position.set(r*.72,o*1.45,-P);const Q=new Kn(9812976,P*P*1.9,P*3.6,2);Q.position.set(-P*1.1,o*1.55,a*.91),F&&(B.position.set(r*.76+P*.25,o*1.6,-P*.8),Q.position.set(-P*.76,o*1.68,a+P*.63),B.intensity*=1.58,Q.intensity*=2.12),J.push(B,Q),ee.add(B,Q)}F&&(R.resetPaving=Ki(e,n,x,k,J)),(x==="rain"||x==="snow")&&ee.add(Fs(N)),(x==="rain"||x==="snow")&&ee.add(Ds(N)),ee.traverse(P=>{P.userData.siteBackdrop=!0,P.userData.__noGtao=!0}),e.add(ee),b=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),M()}}}const na=1520,$e=1024,Et=$e/na,Mn=new WeakMap;function Bs(e){const t=new Uint8Array($e*$e);let i=18e5;for(const{points:n,width:r}of e){const a=Math.min(18,Math.max(.65,r*Et*.5));for(let s=1;s<n.length;s++){let[c,l]=n[s-1],[o,f]=n[s];const d=Math.abs(o-c)<Math.abs(f-l);d&&([c,l]=[l,c],[o,f]=[f,o]),c>o&&([c,l,o,f]=[o,f,c,l]);const u=(o-c)*Et,p=(f-l)*Et;if(!(u>0))continue;const h=u*u+p*p;c=c*Et+($e-1)/2,l=l*Et+($e-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min($e-1,c+u+a+1);for(let b=m;b<=g;b++){const w=l+p*Math.min(1,Math.max(0,(b-c)/u)),M=(a+1)*1.415,S=Math.max(0,Math.ceil(w-M)),y=Math.min($e-1,w+M);for(let z=S;z<=y;z++){if(--i<0)return null;const v=Math.max(0,Math.min(1,((b-c)*u+(z-l)*p)/h)),x=Math.sqrt((b-c-u*v)**2+(z-l-p*v)**2),k=d?b*$e+z:z*$e+b;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Ns(e){if(!e?.length)return null;Mn.has(e)||Mn.set(e,Bs(e));const t=Mn.get(e);if(!t)return null;const i=new jt(t,$e,$e,Co);return i.generateMipmaps=!0,i.minFilter=ht,i.magFilter=pt,i.needsUpdate=!0,i}function Us(e,{data:t,bearing:i=180,offset:n=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),s=i*Math.PI/180,c=Math.cos(s),l=Math.sin(s),o=t?.coverGrid;if(o)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),p=n[0]+d*c+u*l,h=n[1]-d*l+u*c;a[3*f]=Math.round(kt(o,p,h)*255),a[3*f+1]=Math.round(kt(o,p,h,"field")*255),a[3*f+2]=Math.round(kt(o,p,h,"grass")*255)}e.setAttribute("siteCover",new Pt(a,3,!0))}function Ts(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const r=t.count/n;for(let a=0;a<t.count;a++){const s=Math.floor(a/n),c=a%n,l=t.getZ(a),o=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let p=0,h=0;for(let m=0;m<3;m++){const b=u*(m===0?1:m===1?3:8),w=a+b*n,M=a+b;s+b>=0&&s+b<r&&(p=Math.max(p,(t.getZ(w)-l)/Math.abs(t.getX(w)-o))),c+b>=0&&c+b<n&&(h=Math.max(h,(t.getZ(M)-l)/Math.abs(t.getY(M)-f)))}d+=Math.min(1,p)+Math.min(1,h)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Pt(i,1,!0))}const bo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},yo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Rs=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Ls=`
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
    float street=texture2D(siteRoad,en/${na}.+.5).r;
    float tail=smoothstep(${et-12}.,${et}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ta}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ra).toFixed(3)};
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
`;function Vs(e,{w:t,d:i,grain:n,data:r,geometry:a,shore:s,weather:c="clear",season:l="summer",night:o,sun:f,groundSun:d,bearing:u=180,offset:p=[0,0]}){const h=e.material,m=h.clone();Ts(a);const g=Ns(r?.distantRoads),b=Ko(),w=u*Math.PI/180,M=new Float32Array([Math.cos(w),Math.sin(w),...p]),S=k=>{const F=new pe(k);return c==="snow"&&F.lerp(new pe(14937070),.81),c==="rain"&&F.multiplyScalar(.62),o&&F.multiply(new pe(3687519)),{value:F}},[y,z,v,x]=(bo[l]||bo.summer).map(S);return m.customProgramCacheKey=()=>h.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){h.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:s||null},siteSand:S(14929832),siteGrid:{value:M},siteFoliage:{value:b},siteNoise:{value:n},sitePad:{value:new Tt(t/2,i/2)},siteSunDir:d||{value:new Ee(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:v,siteSoil:x,siteHaze:{value:new pe(Uo(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:yo[c]??yo.clear}}),k.vertexShader=Rs+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Ls+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(h.map=m.map,e.material=h),g?.dispose(),b.dispose(),m.dispose()}}function Gs(e,t,i){const n=e.indexOf(0),r=t.indexOf(0),a=t.length;let s,c;const l={minimum:-1/0,ground:0};return(o,f)=>{if(o===s&&f===c||(s=o,c=f,l.minimum=-1/0,l.ground=0,n<0||r<0||!Number.isFinite(o)||!Number.isFinite(f)))return l;const d=o<0?-1:1,u=f<0?-1:1;let p=n-(o<0?1:0),h=r-(f<0?1:0),m=0;function g(b,w){l.minimum=Math.max(l.minimum,(w-.2)/b+1.7),b===1&&(l.ground=w)}for(;p>=0&&p+1<e.length&&h>=0&&h+1<a;){const b=o===0?1/0:e[o>0?p+1:p]/o,w=f===0?1/0:t[f>0?h+1:h]/f,M=Math.min(b,w,1),S=e[p+1]-e[p],y=t[h+1]-t[h],z=p*a+h,v=i.getZ(z),x=i.getZ(z+a+1),k=o/S-f/y;if(k!==0){const C=(e[p]/S-t[h]/y)/k;C>m&&C<M&&g(C,v+(x-v)*(o*C-e[p])/S)}const F=(o*M-e[p])/S,A=(f*M-t[h])/y,D=i.getZ(z+(F>A?a:1));if(g(M,v*(1-Math.max(F,A))+D*Math.abs(F-A)+x*Math.min(F,A)),M===1)break;b<=w&&(p+=d),w<=b&&(h+=u),m=M}return l}}const we=16,Bt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Os({terrain:e,bearing:t=180,offset:i=[0,0],w:n,d:r,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const l=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let z=1/0,v=1/0,x=-1/0,k=-1/0;for(const[F,A]of y.points)z=Math.min(z,F),x=Math.max(x,F),k=Math.max(k,A),v=Math.min(v,A);return{a:y,l:z-44,b:v-44,r:x+44,t:k+44}}),o=t*Math.PI/180,f=Math.cos(o),d=Math.sin(o),u=s?zt/we:16,p=2*u+1,h=new Float32Array(p*p),m=s?co(e.coast,i,t,we):null,g=s&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,b=co(g,i,t,we);let w=0;function M(y,z){const v=Math.hypot(y,z);if(v>=2064||m?.(y,z))return 0;const x=i[0]-y*f-z*d,k=i[1]+y*d-z*f,F=Math.max(Math.abs(y)-n/2,Math.abs(z)-r/2);let A=Bt((F-we)/32);if(s&&(A*=Bt((2064-v)/220)),b?.(y,z)&&(A*=.12),s||(A*=Bt((243-v)/55)*Bt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!A)return 0;for(const{a:G,l:X,b:ee,r:ie,t:oe}of l){if(x<X||x>ie||k<ee||k>oe)continue;const re=Math.sqrt(ze(G,[x,k],!0));if(A=Math.min(A,Bt((re-23)/21)),A===0)break}if(!A)return 0;const D=v>2e3?2e3/v:1,C=i[0]+(x-i[0])*D,U=i[1]+(k-i[1])*D,R=e.edgeWeight?.(C,U)??1;return R?((e.surfaceElevation??e.elevation)(C,U)-c)*R*A:0}for(let y=-u;y<=u;y++)for(let z=-u;z<=u;z++){const v=M(y*we,z*we);if(!Number.isFinite(v))return null;h[(y+u)*p+z+u]=v,w=Math.max(w,Math.abs(v))}if(!s&&w<.25)return null;function S(y,z){if(s&&Math.max(Math.abs(y),Math.abs(z))>=zt){const U=M(y,z);return Number.isFinite(U)?U:0}const v=y/we+u,x=z/we+u,k=Math.floor(v),F=Math.floor(x);if(k<0||k>=p-1||F<0||F>=p-1)return 0;const A=v-k,D=x-F,C=k*p+F;return(1-Math.max(A,D))*h[C]+Math.min(A,D)*h[C+p+1]+(A>D?(A-D)*h[C+p]:(D-A)*h[C+1])}return s&&(S.connected=!0),S}function Ws(e,t,i,n,r){let a=Math.min(e(t,i),e(n,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(n),Math.abs(r))>=zt&&(a=Math.min(a,e((t+n)/2,(i+r)/2)));for(let s=0;s<3;s++){const c=s===0?t:s===1?i:t-i,l=s===0?n:s===1?r:n-r,o=Math.max(c,l);for(let f=(Math.floor(Math.min(c,l)/we)+1)*we;f<o;f+=we){const d=(f-c)/(l-c);a=Math.min(a,e(t+(n-t)*d,i+(r-i)*d))}}return a}function Bn(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=i.map(()=>[]),r=e.attributes.position,a=l=>i.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),s=l=>{let o=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,o++)n[f].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function c(l,o){if(o===3){for(let w=2;w<l.length;w++)s(l[0]),s(l[w-1]),s(l[w]);return}const f=w=>o===0?w[0]:o===1?w[2]:w[0]-w[2];let d=1/0,u=-1/0;for(const w of l)d=Math.min(d,f(w)),u=Math.max(u,f(w));const p=Math.round((d+u)/(2*we))*we;if(p<=d+1e-5||p>=u-1e-5)return c(l,o+1);const h=[],m=[];let g=l.at(-1),b=f(g)-p;for(const w of l){const M=f(w)-p;if(b*M<0){const S=b/(b-M),y=g.map((z,v)=>z+(w[v]-z)*S);h.push(y),m.push(y)}M<=0&&h.push(w),M>=0&&m.push(w),g=w,b=M}h.length>=3&&c(h,o),m.length>=3&&c(m,o)}for(let l=0;l<r.count;l+=3)c([a(l),a(l+1),a(l+2)],0);i.forEach(([l,o],f)=>e.setAttribute(l,new Pt(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function qs(e){const t=e.attributes.position.array,i=e.index.array,n=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const s=3*i[a],c=3*i[a+1],l=3*i[a+2],o=t[l]-t[c],f=t[l+1]-t[c+1],d=t[l+2]-t[c+2],u=t[s]-t[c],p=t[s+1]-t[c+1],h=t[s+2]-t[c+2],m=f*h-d*p,g=d*u-o*h,b=o*p-f*u;for(let w=a;w<a+3;w++){const M=3*i[w];n[M]+=m,n[M+1]+=g,n[M+2]+=b}}for(let a=0;a<n.length;a+=3){const s=n[a],c=n[a+1],l=n[a+2],o=1/(Math.sqrt(s*s+c*c+l*l)||1);n[a]=s*o,n[a+1]=c*o,n[a+2]=l*o}const r=new Pt(n,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function oa(e,t,i=!1,n=!1){const{width:r,height:a}=e.parameters,s=t.connected?zt/we:16,c=b=>{if(t.connected)return Yo(n?Math.max(b/2,2112):b/2,we);const w=[-b/2];for(let M=-s;M<=s;M++)Math.abs(M*we)<b/2&&w.push(M*we);return w.push(b/2),w},l=c(r),o=c(a),f=[],d=[],u=[],p=o.length;function h(b,w){const M=i?b:-b,S=-w,y=f.length/3;return f.push(M,S,t(b,w)),d.push(M/r+.5,S/a+.5),y}for(const b of l)for(const w of o)h(b,w);function m(b,w,M){i?u.push(b,M,w):u.push(b,w,M)}for(let b=0;b<l.length-1;b++)for(let w=0;w<p-1;w++){const M=b*p+w,S=M+p,y=M+p+1,z=M+1,v=l[b],x=o[w],k=l[b+1],F=o[w+1];if(k-v===we&&F-x===we||Math.max(Math.abs(v),Math.abs(x),Math.abs(k),Math.abs(F))>s*we){m(M,S,y),m(M,y,z);continue}const A=we*(Math.floor(v/we)-Math.floor(x/we));if(v-F>=A||k-x<=A){m(M,S,y),m(M,y,z);continue}const D=[[M,v,x],[S,k,x],[y,k,F],[z,v,F]],C=[],U=[];for(let R=0;R<4;R++){const[G,X,ee]=D[R],[,ie,oe]=D[(R+1)%4],re=X-ee-A,T=ie-oe-A;if(re>=0&&C.push(G),re<=0&&U.push(G),re*T<0){const ne=h(X+(ie-X)*re/(re-T),ee+(oe-ee)*re/(re-T));C.push(ne),U.push(ne)}}for(const R of[C,U])for(let G=2;G<R.length;G++)m(R[0],R[G-1],R[G])}const g=new lt;return g.setAttribute("position",new Le(f,3)),g.setAttribute("uv",new Le(d,2)),g.setIndex(u),qs(g),g.parameters={...e.parameters},n&&!i&&(g.orbitSurface=Gs(l,o,g.attributes.position)),g}function Xs(e,t,i){if(!t)return;const n=new Map;function r(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const c=s.geometry,l=oa(c,t,!1,!!s.userData.reviewGround);let o;t.connected&&s.userData.reviewGround&&i?.grain&&s.material?.isMeshBasicMaterial&&(Us(l,i),o=Vs(s,{...i,geometry:l})),n.set(s,{original:c,placed:l,reset:o}),s.geometry=l}const a=s=>r(s.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:c,placed:l,reset:o}]of n)o?.(),s.geometry===l&&(s.geometry=c),l.dispose();n.clear()}}function Hs(e,t,i,n,r,a,s){const c=r-i,l=s-n;let[o,f]=e.at(-1);for(const[d,u]of e){const p=d-o,h=u-f,m=c*h-l*p;if(Math.abs(m)>1e-8){const g=((o-i)*h-(f-n)*p)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const b=((o-i)*l-(f-n)*c)/m;if(b>=0&&b<=1)return!0}}o=d,f=u}return!1}function wo({mesh:e,parts:t},i,n,r,a,s){let c=!1,l=0;for(const u of t){const p=s||!i.some(([h,m])=>u.rings.some(g=>Hs(g,u.H,h,m,n,r,a)));p&&l++,u.mesh.visible!==p&&(u.mesh.visible=p,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const u=o.attributes.position.count,p=u<65535?new Uint16Array(u):new Uint32Array(u);o.setIndex(new Pt(p,1).setUsage(wa))}const f=o.index;let d=0;for(const u of t)if(u.mesh.visible)for(let p=u.start;p<u.end;p++)f.array[d++]=p;return f.needsUpdate=!0,o.setDrawRange(0,d),!0}const Ks=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],$s=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ys(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=Ks.filter(o=>o[1].test(t));if(i.length!==1)return;const[n,,r,a,s,c,l]=i[0];return{id:n,shell:r,accent:a,roof:s,stripe:c,signHeight:l,rise:1,...$s.get(t)}}function sn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Zs(e,t,i){const n=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,c]=e[a],l=e[r][0]-s,o=e[r][1]-c,f=Math.hypot(l,o),d=sn(f);if(d<6||d>=16||Math.abs(l*t+o*i)>=f*.4)continue;const u=Math.sign(l*i-o*t),p=u*((s+l*.5)*t+(c+o*.5)*i)+f*.35;(!n.has(u)||n.get(u).score<p)&&n.set(u,{score:p,i:r})}return new Set([...n.values()].map(r=>r.i))}const Mo=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Js(e){const t=new Map,i=[];function n(r,a,s){const c=r,l=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=l?f:512,o.height=l?512:f;const d=o.getContext("2d");if(!d)return;d.translate(o.width/2,o.height/2),l&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const p=new Rn(o);p.colorSpace=cn,p.anisotropy=4;const h=new Fo({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,h),Mo.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,b=m.naturalWidth*g,w=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-b/2,-w/2,b,w),l){const M=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";h.customProgramCacheKey=()=>M,h.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+M)},h.needsUpdate=!0}h.userData.mark=a,p.needsUpdate=!0,e?.()},m.src=Mo.get(a),h.addEventListener("dispose",()=>{m.onload=null})}return h}return{add(r,a,s,c,l,o,f,d,u){if(!globalThis.document||!s)return;const p=Math.hypot(o,f);if(sn(p)<6)return;const h=u?.mark,m=n(s,h,u?.inverse);if(!m)return;const g=h==="ipark2021"?4:h==="raemian2021"?.75:.25,b=.5+(u?.stripe??.24)*.5,w=d*(u?.signHeight??.78),M=Math.min(p*(2-2*b-.09),g===4?2.3:h?7.6:9.6,(d-w-.55)*2/g);if(M<=0)return;const S=new at(new St(M,M*g),m);S.name="단지 외벽 · "+s,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+o*b-f*.07/p,w+(a.base||0),l+f*b+o*.07/p),S.rotation.y=-Math.atan2(f,o),S.scale.x=-1,i.push({owner:a,mesh:S}),r.add(S)},show(r){for(const{mesh:a,owner:s}of i)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const Qs=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],er=[8424592,9606806,7572872,8750981,9605258],ct=e=>e-Math.floor(e),ko=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Nn=1e-9,aa=e=>e>=17-Nn;function tr(e,t,i,n,r,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!aa(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,c=-1/0,l=1/0,o=-1/0;for(const[u,p]of e){const h=u*r+p*a,m=p*r-u*a;s=Math.min(s,h),c=Math.max(c,h),l=Math.min(l,m),o=Math.max(o,m)}const f=c-s,d=o-l;return d>=8-Nn&&n>=f*.85-Nn&&Math.abs(Ln(e))>=1.8*f*d?n:0}function nr(e,t,i){let n=1/0,r=1/0,a=0,s=1,c=0;for(let g=0,b=e.length-1;g<e.length;b=g++){const[w,M]=e[g],S=w-e[b][0],y=M-e[b][1];n=Math.min(n,w),r=Math.min(r,M);const z=Math.hypot(S,y);if(!z||z<a)continue;const v=S<0||S===0&&y<0?-1:1,x=S*v/z,k=y*v/z;(z>a||x>s||x===s&&k>c)&&(a=z,s=x||0,c=k||0)}const l=ct(Math.sin(Math.round(n*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),o=ct(l*23.37),f=tr(e,i,t,a,s,c),d=i?.residential?5:f?4:i?.floors?1:t<10&&aa(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,u=Math.floor(ct(l*13.51)*5),p=d===4?[6585223,9017241,8161685][u%3]:er[Math.floor(ct(l*9.81)*5)],h=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*ct(l*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const y of i.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const b=Ys(i.sign);if(b)return{kind:d,seed:ct(g*.61803398875),pitch:3.8,levels:m,ux:s,uy:c,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[w,M,S]=ko[g%ko.length];return{kind:d,seed:ct(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:w,accent:M,ux:s,uy:c}}return i?.levels?{kind:d,seed:l,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:s,uy:c}:{kind:d,seed:l,pitch:h,levels:m,roof:p,shell:Qs[d-1][u],ux:s,uy:c,hall:f}}const or=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  // Existing street UVs still drive every opening. A byte above ten marks
  // only a short ground-floor wall, never a roof, parapet or gable panel.
  bool dressed=siteAerial>.5;
  float useId=dressed?mod(floor(siteUse+.5),10.):0.;
  if(siteUV.z>0.||(dressed&&siteUse>10.)){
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
    bool works=useId==4.,warehouse=useId==5.;
    if(dressed){
      factory=works||warehouse;
      home=apartment;
      tower=tower&&!factory&&!house&&!home&&!retail;
      strip=(strip||retail)&&!factory&&!house&&!home;
    }
    float shop=dressed?(retail?base:0.):((!factory&&!home&&siteUV.w>.35)?base:0.);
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
    if(works){
      lo=vec2(.078,.47+.08*style);hi=vec2(.922,.775+.045*style);
    }else if(warehouse){
      lo=vec2(.145,.645);hi=vec2(.855,.79);
    }else if(house){
      // A pair of domestic sliding lights in painted plaster, no guard rail.
      float jamb=mix(.17,.245,step(.55,stack));
      lo=vec2(jamb,.285);hi=vec2(1.-jamb,.79);
    }else if(apartment){
      // Recess the stair cores, with taller glazing on the two living bays.
      lo.y=mix(.36,mix(.16,.09,living),balcony);
      hi.y=mix(.756,.882,balcony);
    }else if(retail){
      lo=vec2(.07,.215);hi=vec2(.93,.85);
    }
    lo=mix(lo,vec2(.04,.045),shop);hi=mix(hi,vec2(.96,.83),shop);
    vec2 gap=min(uv-lo,hi-uv);
    vec2 mask=smoothstep(-aa,aa,gap);
    float opening=mask.x*mask.y;
    if(warehouse&&mod(cell.x+face,3.)<.5){opening=0.;mask.x=0.;}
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
    if(dressed){
      // Keep the skirt at the real first row, even on a raised foundation.
      // Low-frequency paint is stable per building. Fine ribs fade with distance.
      vec3 stucco=mix(vec3(.53,.493,.425),vec3(.67,.66,.613),style);
      vec3 mineral=mix(vec3(.16,.198,.225),vec3(.305,.325,.33),style);
      vec3 ash=mix(vec3(.39,.42,.417),vec3(.535,.524,.495),style);
      vec3 shell=house?stucco:factory?ash:retail?mix(mineral,ash,.45):stucco;
      diffuseColor.rgb=mix(diffuseColor.rgb,shell,apartment?.28:house?.74:factory?.71:retail?.68:.23);
      float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
      float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;
      if(factory){
        // Folded metal seams with a continuous darker cap and concrete skirt.
        float panel=abs(fract(siteUV.x*3.+.5)-.5);
        float joint=lineSite(panel,.019,min(.45,aa.x*3.));
        float stripe=smoothstep(.807-aa.y,.821+aa.y,uv.y)*(1.-smoothstep(.9-aa.y,.917+aa.y,uv.y));
        diffuseColor.rgb=mix(diffuseColor.rgb,mineral,warehouse?.98*stripe:.73*stripe);
        shade*=1.-.24*joint*detail-.1*stripe;
      }else if(apartment){
        float pierSide=1.-smoothstep(.038,.09+aa.x,edge.x);
        float course=1.-smoothstep(.025,.078+aa.y,edge.y);
        diffuseColor.rgb=mix(diffuseColor.rgb,mineral,.28*(1.-balcony)+.26*pierSide*detail);
        shade*=1.+.20*course-.19*lineSite(uv.y-.938,.025,aa.y)*detail;
      }else if(house){
        float brick=lineSite(abs(fract(siteUV.y*12.)-.5),.036,min(.45,12.*aa.y));
        shade*=1.-.08*brick*detail-.26*smoothstep(.785,.98,uv.y);
      }else if(retail){
        float lintel=smoothstep(.816,.875,uv.y);
        shade*=1.-.22*lintel-.14*lineSite(uv.y-.86,.018,aa.y)*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,mineral,base*.68*lintel);
      }
      diffuseColor.rgb=mix(diffuseColor.rgb,mineral,plinth*.83);
      shade*=1.+ledge*.25;
    }
    diffuseColor.rgb*=shade;
    if(kind==6.&&(!dressed||factory)&&cell.x==0.&&base>.5){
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
      if(dressed){
        float sill=lineSite(uv.y-.022,.015,aa.y);
        float hood=lineSite(uv.y-top+.036,.013,aa.y);
        metal*=1.-(.39*sill+.23*hood)*detail;
        metal*=.83+.17*smoothstep(.0,.085,.443-edgeX);
      }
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
    if(house||works)across=0.;
    if(retail&&base>.5){
      float door=lineSite(abs(sashX-.5)-.19,.013,aa.x);
      vertical=max(door,lineSite(sashX-.5,.008,aa.x));
    }
    float bars=max(frame,max(vertical,across))*detail;
    float blindTop=hi.y-(hi.y-lo.y)*(.14+.63*fract(room*3.93));
    float blind=step(.54,.67*suite+.33*room)*smoothstep(blindTop-aa.y,blindTop+aa.y,uv.y);
    float drape=abs(sashX-.5+.085*(suite-.5));
    float curtain=step(.53,room)*smoothstep(.21+.10*suite,.25+.10*suite,drape);
    if(dressed&&(factory||shop>.5)){blind=0.;curtain=0.;}
    float screen=max(blind,curtain*.83);
    float corners=smoothstep(.0,.085,depth);
    float reveal=(.59+.41*corners)*(1.-.47*head*detail);
    vec3 pane=mix(vec3(.027,.048,.062),vec3(.058,.106,.133),siteUV.w);
    pane*=.58+.33*suite+.25*room+.15*uv.y;
    if(dressed){
      if(factory)pane=mix(pane,vec3(.116,.16,.18),.58);
      if(shop>.5)pane=mix(vec3(.031,.046,.052),vec3(.113,.157,.176),smoothstep(.07,.77,uv.y));
      if(apartment)pane*=.81+.24*balcony;
    }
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
`,ar=`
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
`,en=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function ir(e,t,{kind:i,levels:n,hall:r}){const a=en,s=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return s==="warehouse"?a.warehouse:s==="factory"?a.factory:r>=32&&n===1?a.warehouse:a.factory;if(s==="apartments")return a.apartment;if(s==="house"||s==="detached"||s==="terrace")return a.house;if(s==="retail"||s==="supermarket"||s==="commercial")return a.shop;if(e.residential)return n>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(s==="warehouse")return a.warehouse;if(s==="factory"||s==="industrial")return a.factory;if(r>0&&n===1)return r>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&n>=2&&n<=5&&i!==5?a.shop:a.other}const sr=900,Kt=.72,So=12;function rr(e){const t=e.length,i=e.map(([c,l],o)=>{const[f,d]=e[(o+1)%t],u=Math.hypot(f-c,d-l);return{x:c,z:l,l:u,dx:(f-c)/u,dz:(d-l)/u}});let n=1/0,r=1;const a=[];for(let c=0;c<t;c++){const l=i.at(c-1),o=i[c],f=1+l.dx*o.dx+l.dz*o.dz;if(f<.22)return null;const d=(l.dz+o.dz)/f,u=-(l.dx+o.dx)/f;r=Math.max(r,Math.hypot(d,u)),a.push([d,u]);for(const p of i){if(p===l||p===o)continue;const h=o.x-p.x,m=o.z-p.z,g=Math.max(0,Math.min(p.l,h*p.dx+m*p.dz));n=Math.min(n,Math.hypot(h-g*p.dx,m-g*p.dz))}}const s=Math.min(.26,.41*n/r);return s>=.075?{edges:i,inner:a.map(([c,l],o)=>[i[o].x+s*c,i[o].z+s*l])}:null}function lr(e){const t=e.reduce((s,c)=>s+c.x,0)/e.length,i=e.reduce((s,c)=>s+c.z,0)/e.length;let n=null,r=-1/0;function a(s,c){let l=!1,o=1/0;for(const d of e){const u=s-d.x,p=c-d.z,h=Math.max(0,Math.min(d.l,u*d.dx+p*d.dz));o=Math.min(o,Math.hypot(u-h*d.dx,p-h*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<p*d.dx/d.dz&&(l=!l)}const f=Math.min(o,6)-.06*Math.hypot(s-t,c-i);l&&o>4.16&&f>r+1e-6&&(r=f,n=[s,c])}a(t,i);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return n}function cr({ring:e,H:t,U:i,V:n,shell:r,roof:a,quad:s,budget:c}){const l=e.length,o=2*l;if(l>36||o>c)return null;const f=rr(e);if(!f)return null;const{inner:d,edges:u}=f,p=a.clone().multiplyScalar(.52),h=r.clone().multiplyScalar(1.09),m=([x,k])=>{const F=x-e[0][0],A=k-e[0][1];return[x,t+Kt,k,(F*i+A*n)/4,(-F*n+A*i)/4,-1]},g=([x,k],F)=>[x,t+F,k];for(let x=0,k=l-1;x<l;k=x++)s(m(e[k]),m(e[x]),m(d[x]),m(d[k]),h),s(g(d[x],0),g(d[k],0),g(d[k],Kt),g(d[x],Kt),p);const b={rise:Kt,quads:o};if(t<24||c-o<So)return b;const w=lr(u);if(!w)return b;const M=(x,k,F,A=!1)=>[w[0]+x*i-k*n,t+F,w[1]+x*n+k*i,x/3,k/3,A?-1:0],S=(x,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,D])=>M(A*(2.45+k),D*(1.65+k),x,F)),y=S(.035,0),z=S(1.93,0),v=S(2.12,.09);s(...S(.035,.29),p);for(let x=0,k=3;x<4;k=x++)s(y[k],y[x],z[x],z[k],r),s(z[k],z[x],v[x],v[k],p);s(...S(2.12,.09,!0),h);for(const x of[-1.68,1.68])s(M(-1.5,x,.93),M(-.1,x,.93),M(-.1,x,1.52),M(-1.5,x,1.52),p);return b.quads+=So,b}const fr={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},ur=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),dr=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function hr(e){const t=e.roadClass==="track",i=dr.has(e.roadClass),n=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[r,a]=fr[ur.get(e.surface)||(n?"loose":"plain")],s=r>=3,c=e.lanes,l=!s&&!i&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,o=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new pe(a);r===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=s||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new pe(8948104);return{paving:f,curb:u,margin:d,info:[r,l,o,i?2:t?1:0]}}function pr(){const e=[];return{startRoad(t,i){const n=hr(t);return e.push({first:i,info:n.info}),n},bindRoads(t){const i=t.attributes.position.count,n=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:a,info:s}=e[r],c=e[r+1]?.first??i;for(let l=a;l<c;l++)n.set(s,l*4)}t.setAttribute("roadInfo",new Do(n,4)),e.length=0}}}const mr=`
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
`;function gr(){const e={value:0},t={value:0},i={value:0},n={value:0},r=c=>{const l=new _o({vertexColors:!0,side:At,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);o.vertexShader=f+(c?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+o.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),o.fragmentShader=f+`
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
        `+(c?mr:or)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ar}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=r(!0),s=r(!1);return{road:a,wall:s,...pr(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function xr(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,n=320,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d");if(!a)return null;const s=new Rn(r),c=new Fo({map:s,transparent:!0,depthWrite:!1,color:924456}),l=new at(new St(n,n),c);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let o="",f;function d(u,p,h,m){f=[u,p,h,m];const[g,b,w]=h?.dir||[.42,.76,-.35],M=-g/Math.max(b,.26),S=-w/Math.max(b,.26),y=[M.toFixed(2),S.toFixed(2),p,u,m].join("/");if(y!==o){o=y,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/n,0,0,i/n,i/2,i/2),a.fillStyle="white",a.globalAlpha=p?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:v,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=M*v,F=S*v;for(let A=0,D=z.length-1;A<z.length;D=A++){const[C,U]=z[D],[R,G]=z[A];(R-C)*F-(G-U)*k<=0||(a.moveTo(C,U),a.lineTo(R,G),a.lineTo(R+k,G+F),a.lineTo(C+k,U+F),a.closePath())}}a.fill();for(const{x:z,z:v,r:x,h:k,evergreen:F}of t){const A=M*k*.66,D=S*k*.66;if(!(Math.abs(z)>n/2+30||Math.abs(v)>n/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,v,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(p?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let C=0;C<5;C++){const U=C*2.4+z,R=C?.43*x:0;a.beginPath(),a.arc(z+A*(.83+.09*C)+R*Math.cos(U),v+D*(.83+.09*C)+R*Math.sin(U),x*(C?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:v}of e)if(v?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of z)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}s.needsUpdate=!0}}return{mesh:l,paint:d,refresh(){f&&(o="",d(...f))},dispose(){l.geometry.dispose(),c.dispose(),s.dispose()}}}const vr=new Set(["primary","secondary","tertiary"]),br=new Set(["minor","residential","unclassified","service"]),ia=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),rn=e=>!!e&&e!=="no"&&e!=="0",sa=e=>rn(e.bridge)||rn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function yr(e){const t=vr.has(e.roadClass);return(t||br.has(e.roadClass))&&!rn(e.ramp)&&!rn(e.motorroad)&&!sa(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function wr(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||sa(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(ia))return;const n=i.map(t),[r,a]=n[0],[s,c]=n.at(-1),l=Math.hypot(s-r,c-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(s-r)/l,f=(c-a)/l;let d=0;for(const[u,p]of n){const h=(u-r)*o+(p-a)*f;if(h<d-.06||Math.abs((u-r)*f-(p-a)*o)>.62)return;d=h}return{x:r,z:a,dx:o,dz:f,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Mr(e,t){const i=[];for(const n of e.roads){if(!n||!yr(n)||!Array.isArray(n.points)||n.points.length<2)continue;if(i.length+n.points.length>6144)return[];if(!n.points.every(ia))continue;const r=n.points.map(t),a=n.width/2,s=Wo(r,a+.45),c=[];let l=0;for(let o=1;o<r.length;o++){const[f,d]=r[o-1],[u,p]=r[o],h=Math.hypot(u-f,p-d);if(!Number.isFinite(h)||h<.01)continue;const m=(u-f)/h,g=(p-d)/h,b={x:f,z:d,dx:m,dz:g,len:h,start:l,r:a,line:n,edges:c,p:s[o-1],q:s[o]};c.push(b),i.push(b),l+=h}}return i}function kr(e,t){const i=[];for(const n of t){const r=n.dz*e.dx-n.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-n.x,s=e.z-n.z,c=(s*e.dx-a*e.dz)/r;if(c<-.001||c>n.len+.001)continue;const l=(s*n.dx-a*n.dz)/r,o=l*Math.abs(r),f=(e.length-l)*Math.abs(r);if(Math.min(o,f)<n.r*.48)continue;const d=n.start+Math.max(0,Math.min(c,n.len));if(i.some(m=>m.e.line===n.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=n.r-.42,p=-Math.min(u,(r>0?o:f)-.12),h=Math.min(u,(r>0?f:o)-.12);h-p<2||i.push({e:n,at:d,s:l,lo:p,hi:h,skew:(n.dx*e.dx+n.dz*e.dz)/r})}return i.sort((n,r)=>n.s-r.s),i.some((n,r)=>r&&n.s-i[r-1].s<n.e.r+i[r-1].e.r-.1)?[]:i}function Sr(e,{e:t,at:i,lo:n,hi:r,skew:a},s,c,l){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],d=e.kind===1?1:Math.max(3,Math.round((r-n)/.92)),u=(r-n)/d,p=e.kind===1?0:.245*u,h=[];let m=1/0,g=-1/0;for(let b=0;b<d;b++){const w=n+b*u+p,M=n+(b+1)*u-p,S=i+(w+M)*a*.5,y=e.kind===1?(M-w)*a*.5:0;for(const[z,v]of f){const x=S+z,k=S+v,F=x-Math.abs(y),A=k+Math.abs(y);if(m=Math.min(m,F),g=Math.max(g,A),F<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=A)break;if(D.start+D.len<=F)continue;if(D.dx*t.dx+D.dz*t.dz<.955||h.length>=l)return;const C=(R,G)=>{const X=Math.min(1,Math.max(0,(R-D.start)/D.len)),ee=(D.p?.[0]??D.dz)*(1-X)+(D.q?.[0]??D.dz)*X,ie=(D.p?.[1]??-D.dx)*(1-X)+(D.q?.[1]??-D.dx)*X;return[D.x+D.dx*D.len*X+G*ee,.132,D.z+D.dz*D.len*X+G*ie]},U=[C(x+y,M),C(x-y,w),C(k-y,w),C(k+y,M)];if(![0,2].some(R=>U.every(G=>G[R]>(R===0?s:c)/2+.35)||U.every(G=>G[R]<-(R===0?s:c)/2-.35)))return;h.push(U)}}}return h.length?{pieces:h,start:m,end:g}:null}function zr(e,t,i,n,r=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const s=Mr(e,t);if(!s.length)return[];const c=globalThis.window?.__neoMemTier?176:416,l=[],o=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>wr(u,t)).filter(Boolean);d.sort((u,p)=>p.kind-u.kind||u.x*u.x+u.z*u.z-p.x*p.x-p.z*p.z);for(const u of d){if((f-=s.length)<0||l.length>=c)break;if(!jn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,n/2+.35))for(const p of kr(u,s)){const h=p.e.line,m=o.get(h)||[];if((f-=p.e.edges.length*(u.kind===1?2:Math.ceil(p.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Sr(u,p,i,n,c-l.length);!g||m.some(([b,w])=>b<g.end+.1&&w>g.start-.1)||(m.push([g.start-.1,g.end+.1]),o.set(h,m),a&&pi(a,u,p),l.push(...g.pieces))}}for(const[u,p]of o)r.set(u,[...r.get(u)||[],...p].sort((h,m)=>h[0]-m[0]));return l}const jr=new pe(5398890),Ar=new pe(12502728),kn=new pe(3752776),$t=.12,yt=.24,Yt=.31;function Cr(e,t,i,n,r,a=jr){const s=[];for(const[u,p]of e){const h=s.at(-1);if(!h){s.push({x:u,z:p,along:0});continue}const m=u-h.x,g=p-h.z,b=Math.hypot(m,g);b<.01||(h.n=[g/b,-m/b],s.push({x:u,z:p,along:h.along+b}))}if(s.length<2)return;const c=s.at(-1).along,l=Math.min(1.5,c/3),o=[],f=[],d=t+.45;for(let u=0;u<s.length;u++){const p=s[u],h=s[u-1]?.n||p.n,m=p.n||h,g=h[0]*m[0]+h[1]*m[1];p.nx=g<-.5?m[0]:(h[0]+m[0])/(1+g),p.nz=g<-.5?m[1]:(h[1]+m[1])/(1+g),o.push([p.x-p.nx*t,p.z-p.nz*t]),f.push([p.x+p.nx*t,p.z+p.nz*t])}r.push({pts:o.concat(f.reverse()),H:yt});for(let u=1;u<s.length;u++){const p=s[u-1],h=s[u],m=h.along-p.along,g=(w,M,S,y=0,z=0)=>{const v=(w-p.along)/m,x=Math.max(0,Math.min(1,w/l,(c-w)/l));return[p.x+(h.x-p.x)*v+M*(p.nx+(h.nx-p.nx)*v),S===0?0:$t+(S-$t)*x,p.z+(h.z-p.z)*v+M*(p.nz+(h.nz-p.nz)*v),M,w,y,z]},b=w=>n(g(w,-d,$t),g(w,d,$t),g(w,d,0),g(w,-d,0),kn);u===1&&b(0),u===s.length-1&&b(c);for(const[w,M,S]of Oo(i,p.along,m)){let y=p.along+w*m;const z=p.along+M*m;for(const v of[l,c-l,z])if(!(v<=y||v>z)){n(g(y,t,yt,t,S),g(y,-t,yt,t,S),g(v,-t,yt,t,S),g(v,t,yt,t,S),a);for(const x of[-1,1]){const k=(F,A,D,C,U)=>n(g(y,F*x,A),g(v,F*x,A),g(v,D*x,C),g(y,D*x,C),U);k(t,yt,t+.12,Yt,kn),k(t+.12,Yt,d,Yt,Ar),k(d,Yt,d,0,kn)}y=v}}}}const Pr=`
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
`;function Fr(){const e=new ut({side:At}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=n=>{t.value=+(n==="rain"),i.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:i}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Pr)},e}function Dr(e,t,i){if(!e.length)return null;const n=[],r=[];let a=0,s=0;function c(u,p,h){for(const m of[u,p,h])n.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function l(u,p,h,m){c(u,p,h),c(h,m,u)}const o=t([0,0]);for(const{a:u,b:p,width:h,kind:m,residential:g,dropA:b,dropB:w,side:M,normalA:S,normalB:y,bands:z,backLimit:v}of e){let re=function(_,O,J,P,B,Q){const j=H=>[[-J,P],[-J,B],[J,B],[J,P]].map(([W,q])=>{const ae=oe(H,W,q);return ae[6]=Q,ae}),E=j(_),V=j(O);for(let H=0;H<4;H++){const W=(H+1)%4;l(E[H],E[W],V[W],V[H])}l(...E),l(...V.reverse())},Y=function(_){G?G!==2&&l(..._):(l(_[0],_[1],_[3],_[6]),c(_[1],_[2],_[3]),l(_[3],_[4],_[5],_[6]))};const[x,k]=t(u),[F,A]=t(p),D=Math.hypot(F-x,A-k),C=(F-x)/D,U=(A-k)/D,R=h*.5,G={walk:0,wall:1,fence:2,hedge:3}[m],X=_=>{if(!_)return[-U,C];const O=t(_);return[O[0]-o[0],O[1]-o[1]]},ee=X(S),ie=X(y),oe=(_,O,J)=>{const P=_/D,B=ee[0]*(1-P)+ie[0]*P,Q=ee[1]*(1-P)+ie[1]*P;return[x+C*_+B*O,J,k+U*_+Q*O,_,G?J:O*M,R,G]};if(G?s+=D:a+=D,g){const _=m==="hedge",O=_?.41:m==="wall"?1.44:1.03;if(re(0,D,_?.33:.135,0,O,4),re(0,D,_?.37:.175,O,O+.085,6),!_){const J=Math.max(1,Math.round((D-.5)/4.2));for(let P=0;P<=J;P++){const B=.25+(D-.5)*P/J;if(P&&D<1.05)break;re(B-.206,B+.206,.206,0,O+.24,5),re(B-.245,B+.245,.245,O+.24,O+.34,6)}continue}}const T=z?.length?xi(z,D):null,ne=_=>{const O=m==="hedge",J=m==="fence",P=Math.min(1,b?_:1,w?D-_:1);if(!G){const V=T?.depth(_)??0,H=v??R,W=Math.min(P,1-V),q=.126+.144*W,ae=[oe(_,(-R-.15)*M,.06),oe(_,(-R-.15)*M,q-.022),oe(_,(-R-.127)*M,q),oe(_,(-R-.025)*M,q),oe(_,-R*M,.126+.124*W),oe(_,H*M,.126+.124*P),oe(_,H*M,.06)];if(V)for(const $ of ae)$[6]=-V;return ae}const B=O?.94+.055*Math.sin((x+k+_)*1.7):1.31,Q=O?R*(.81+.07*Math.sin(x+3*_+k)):R;if(J)return[oe(_,0,0),oe(_,0,B)];const j=g?.495:0,E=g?.294:R;return[oe(_,-E,j),oe(_,-Q,B),oe(_,Q,B),oe(_,E,j)]},N=[0];if(m==="hedge")for(let _=1.6;_<D-.25;_+=1.6)N.push(_);if(!G){const _=Math.min(1,D/2);b&&N.push(_),w&&D-_>N.at(-1)&&N.push(D-_)}if(T){N.push(...T.rows),N.sort((_,O)=>_-O);for(let _=N.length-1;_>0;_--)N[_]-N[_-1]<.001&&N.splice(_,1)}N.push(D);let K=ne(0);S||Y(K);for(const _ of N.slice(1)){const O=ne(_);for(let J=1;J<O.length;J++)l(K[J-1],K[J],O[J],O[J-1]);K=O}y||Y(K)}const f=new lt;f.setAttribute("position",new Le(n,3)),f.setAttribute("edge",new Le(r,4)),i?Bn(f,i):f.computeVertexNormals();const d=new at(f,Fr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),d.receiveShadow=!0,d}const st=.06,zo={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},_r={beach:st+.001,estate:st-.02,field:st-.002,grass:st,park:st+.002,wood:st+.004,water:st+.006};function ln([e,t],i){let n=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){const[s,c]=i[a],[l,o]=i[r];c>t!=o>t&&e<s+(l-s)*(t-c)/(o-c)&&(n=!n)}return n}function Mt([e,t],i,n,r=!0){for(let a=r?0:1,s=r?i.length-1:0;a<i.length;s=a++){const[c,l]=i[s],o=i[a][0]-c,f=i[a][1]-l,d=Math.max(0,Math.min(1,((e-c)*o+(t-l)*f)/(o*o+f*f||1)));if((e-c-o*d)**2+(t-l-f*d)**2<n*n)return!0}return!1}function Sn(e,{points:t,holes:i},n){return Mt(e,t,n)||ln(e,t)&&!i?.some(r=>r?.length>=3&&ln(e,r)&&!Mt(e,r,n))}function zn(e,t,i,n,r,a){if(!i.length)return;const s=new lt;s.setAttribute("position",new Le(i,3)),s.setAttribute("color",new Le(n,3)),s.computeVertexNormals();const c=new _o({vertexColors:!0,roughness:r,side:At}),l=new at(s,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Ir(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Vt(r,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const n=r=>Math.round(r*1e6)/1e6;try{return Io.union(...i.map(r=>r.map(a=>a.map(([s,c])=>[n(s),n(c)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function Er(e,t,i,n){const{rings:r}=e;if(!Gn(r[0],i,n,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,s=n/2+.4;try{return Io.difference(r,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...o])=>Vt({points:l,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const rt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Br(e,t){const i=e.points.map(c=>c[0]),n=e.points.map(c=>c[1]),r=Math.max(...i),a=Math.max(...n),s=[];for(let c=Math.floor(Math.min(...i)/9)*9;c<=r;c+=9)for(let l=Math.floor(Math.min(...n)/9)*9;l<=a;l+=9){const o=c*487+l,f=[c+rt(o)*4-2,l+rt(o+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?s.push({seed:o,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:o,p:f}}if(e.kind==="wood")yield*s.sort((c,l)=>rt(c.seed+31)-rt(l.seed+31));else if(e.kind==="estate"){for(const c of s)c.rank=Math.sqrt(c.d)+rt(c.seed+15)*83;yield*s.sort((c,l)=>c.rank-l.rank)}else yield*s.sort((c,l)=>c.d-l.d)}function Nr({data:e,edges:t=[],bearing:i=0,offset:n=[0,0],w:r,d:a,shore:s,level:c,continuous:l=!1}){const o=new Ct;if(o.name="현장 수면·녹지",o.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return o;const f=N=>dt(N,i,n),d=[],u=[],p=[],h=[],m=[],g=[],b=[],w=[],M=[],S=[],y=i*Math.PI/180,z=Math.cos(y),v=Math.sin(y),x=[],k=(e.full?.land||e.land||[]).filter(N=>N.kind==="water"&&N.points?.length),F=Ir(e.land||[]).sort((N,K)=>ze(N,n,!0)-ze(K,n,!0)),A=(e.estates||[]).filter(N=>N.points.length<=512).sort((N,K)=>ze(N,n,!0)-ze(K,n,!0)).slice(0,20).map(N=>({...N,kind:"estate"}));for(const N of[...F,...(e.land||[]).filter(K=>K.kind!=="park"),...A]){if(s&&N.kind==="beach"||!Object.hasOwn(zo,N.kind)||!N.points?.length)continue;const K=Vt(N,f,2048);if(!K)continue;const Y=N.kind==="water"&&N.ocean===!0,_=Er(K,Y?"ocean":N.kind,r,a);if(Y&&g.push(N),l&&N.kind==="wood"&&e.coverGrid?.some(B=>N.points.every(([Q,j])=>Q>=B.west-.01&&Q<=B.east+.01&&j>=B.south-.01&&j<=B.north+.01))){_.length&&x.push(N);continue}if(!_.length)continue;const O=N.kind==="water",J=new pe(zo[N.kind]),P=_r[N.kind];for(const{rings:B,faces:Q}of _){const j=B.flat();for(const[E,V,H]of Q)for(const W of[E,H,V]){const[q,ae]=j[W];if(Y){h.push(q,P,ae),m.push(n[0]-z*q-v*ae,n[1]+v*q-z*ae);continue}if(N.kind==="beach"){u.push(q,P,ae),p.push(J.r,J.g,J.b);continue}O||d.push(n[0]-z*q-v*ae,n[1]+v*q-z*ae,N.kind==="estate"?-1:N.kind==="field"?2:N.kind==="wood"?1:0),(O?M:b).push(q,P,ae),(O?S:w).push(J.r,J.g,J.b)}}(N.kind==="wood"||N.kind==="park"||N.kind==="estate")&&x.push(N)}const D=()=>{zn(o,"지도 녹지",b,w,.96);const N=o.getObjectByName("지도 녹지");return N&&N.geometry.setAttribute("cover",new Le(d,3)),$o(o,N)};if(zn(o,"지도 수면",M,S,.34),u.length){zn(o,"지도 해변",u,p,1);const N=o.children.at(-1).material;N.onBeforeCompile=K=>{K.vertexShader=`varying vec2 sandPoint;
`+K.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),K.fragmentShader=`varying vec2 sandPoint;
`+K.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(h.length){const N=new lt;N.setAttribute("position",new Le(h,3)),N.setAttribute("uv",new Le(m,2));const K=new at(N,La(o,g,s));K.name="지도 바다 · 해안선",K.userData.siteBackdrop=K.userData.__noGtao=!0,o.add(K)}if(!x.length)return D(),o;const C=new Set,U=Pn(),R=Pn(),G=e.full||e,X=t.map(N=>({points:[N.a,N.b],radius:N.width/2})),ee=(e.buildings||[]).filter(N=>N.residential&&N.sign&&N.height>=18),ie=[...G.buildings||[],...e.extra||[]],oe=(G.land||[]).filter(N=>N.points?.length);let re=0,T=x.filter(N=>N.kind==="wood").length;for(const N of x){const K=N.kind==="estate",Y=N.kind==="park",_=Y?48:96;let O=_;if(N.kind==="wood"&&(O=C.size+Math.ceil((_-C.size)/T),T--),!(C.size>=O))for(const{p:J,seed:P}of Br(N,n)){if(C.size>=O)break;const B=Y?1.68+rt(P+2)*1.2:K?1.72+rt(P+2)*1.28:1.8+rt(P+2)*1.55;if(K){if(re>=48)break;if(!ee.some(E=>{const V=ze(E,J,!0);return V>16&&V<361})||oe.some(E=>Sn(J,E,B)))continue}if(C.has(P)||!ln(J,N.points)||Mt(J,N.points,B)||N.holes?.some(E=>ln(J,E)||Mt(J,E,B))||k.some(E=>Sn(J,E,B))||ie.some(E=>Sn(J,E,B))||X.some(E=>Mt(J,E.points,E.radius+(K?B:.4),!1))||G.roads?.some(E=>Mt(J,E.points,B+(E.width||5)/2+.5,!1)))continue;const[Q,j]=f(J);if(!(Math.abs(Q)<r/2+B+1&&Math.abs(j)<a/2+B+1)){if(C.add(P),K){re++;const[E,V]=J,H=(W,q)=>{const ae=E+q*B*Math.cos(W),$=V+q*B*Math.sin(W),[de,ye]=f([ae,$]);b.push(de,st-.008,ye),w.push(.14,.21,.075),d.push(ae,$,-2-q)};for(let W=0;W<10;W++)H(0,0),H((W+1)*Math.PI/5,1),H(W*Math.PI/5,1)}Ho(Y||l&&!K?U:R,Q,j,B,P,i*Math.PI/180,N.kind==="wood",c?.(Q,j)??0)}}}const ne=D();return Fn(o,"공원 조경 · 위치 추정",U,ne),Fn(o,"수림 표현 · 위치 추정",R,ne),o}function Ur({data:e,bearing:t=180,offset:i=[0,0],w:n,d:r,terrain:a,connected:s=!1,wake:c}){const l=Os({terrain:a,data:e,bearing:t,offset:i,w:n,d:r,connected:s}),o=new Ct;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,r/2),o.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),p=j=>dt(j,t,i),h=gr(),m=[],g=Js(c);let b=!1,w=!1;const M=[];function S(){if(g.show(b),w)for(const j of M)j.visible=!1}const y=l?.connected?Va(e,a):null,{visual:z,junctions:v}=qo(e),x=new Map,k=zr(z,p,n,r,v,x),F=Go(z,p,n,r,i,x),A=Nr({data:z,edges:F,bearing:t,offset:i,w:n,d:r,shore:y,level:l,continuous:!!l?.connected});if(o.add(A),l)for(const j of A.children)(j.name==="지도 녹지"||j.name==="지도 해변")&&Bn(j.geometry,l);const D=new Map,C=[],U=new Map;function R(j){return D.has(j)||D.set(j,{pos:[],rgb:[],attr:[]}),D.get(j)}function G(j,E,V,H,W){for(const q of[E,V,H])j.pos.push(q[0],q[1],q[2]),j.attr.push(q[3]||0,q[4]||0,q[5]||0,q[6]||0);for(let q=0;q<3;q++)j.rgb.push(W.r,W.g,W.b)}function X(j,E,V,H,W,q){G(j,E,V,H,q),G(j,H,W,E,q)}let ee=sr,ie=0,oe=0,re=0,T=0,ne=0;const N=e.extra?[...e.buildings,...e.extra]:e.buildings,K=l?.connected?e.distantBuildings:null;let Y=0;for(let j=0;j<N.length+(K?.length||0);j++){const E=j>=N.length,V=E?K[j-N.length]:N[j],H=Vt(V,p);if(!H)continue;const{rings:W,faces:q}=H;if(Gn(W[0],n,r,W.slice(1))){!E&&!V.size&&re++;continue}const ae=W[0].reduce(([me,be],[Ie,je])=>[me+Ie,be+je],[0,0]),$=Math.min(E?650:400,Math.max(2,Number(V.height)||7)),de=R(E?"skyline":Math.round(Math.atan2(ae[0],ae[1])*12/Math.PI)),ye=l?l(ae[0]/W[0].length,ae[1]/W[0].length):0,le={mesh:{visible:!0},start:de.pos.length/3,rings:W,H:$+ye,base:ye};(de.parts??=[]).push(le),E||U.set(V,le);const{kind:ce,seed:Re,pitch:Pe,levels:We,ux:Be,uy:Ye,shell:Ne,roof:tt,accent:Ft,design:ve,hall:Se}=nr(V.points,$,V);le.use=ir(V,$,{kind:ce,levels:We,hall:Se});const Ue=new pe(Ne),Ve=new pe(tt),Fe=Ue.clone().multiplyScalar(.68),De=W.flat(),xe=-Be*d+Ye*u,_e=-Be*u-Ye*d,Ge=me=>{const[be,Ie]=De[me],je=be-De[0][0],Te=Ie-De[0][1];return[be,$,Ie,(je*xe+Te*_e)/(ce===4?.72:3.6),(-je*_e+Te*xe)/5,ce===4?-2:-1,Re]};for(const[me,be,Ie]of q)G(de,Ge(me),Ge(Ie),Ge(be),Ve);const it=!E&&V.residential&&$>=18&&W.length===1&&ee>0&&cr({ring:W[0],H:$,U:xe,V:_e,shell:Ue,roof:Ve,quad:(...me)=>X(de,...me),budget:ee});if(it&&(ee-=it.quads),!E)for(const me of W)m.push({pts:me,H:$,owner:le});const mt=!E&&V.sign?Zs(W[0],xe,_e):null;for(const me of W)for(let be=0,Ie=me.length-1;be<me.length;Ie=be++){const[je,Te]=me[Ie],[L,te]=[me[be][0]-je,me[be][1]-Te],Z=Math.hypot(L,te);if(Z<1e-6)continue;const he=Se>0&&!E&&We===1&&me===W[0]&&L*xe+te*_e<-.8*Se,fe=he?2*Math.floor(Z/Pe/2)+1:Math.max(1,Math.round(Z/Pe)),ge=he?6+Math.min(.86,4.2/($-.23)):ce+.1+.8*((Re+(be+1)*.61803398875)%1),ue=(Me,Oe,qe)=>[je+Me*L,Oe,Te+Me*te,Me*fe-(he?(fe-1)/2:0),Oe*We/(E?$:$-.23),qe,Re],ke=(Me,Oe,qe,Dt)=>X(de,ue(0,Me,Dt),ue(1,Me,Dt),ue(1,Oe,Dt),ue(0,Oe,Dt),qe);if(!E&&(V.levels||V.sign&&$>=18)&&me===W[0]){const Me=new pe(Ft??7049602),Oe=new pe(10197902),qe=sn(Z);if(qe<16&&(!V.housingFloors||Math.abs(L*xe+te*_e)<Z*.4)){if(ke(0,3,Oe,0),ke(3,$-.23,Ue,0),mt?.has(be)){const Ce=o.children.length;g.add(o,le,V.sign,je,Te,L,te,$,ve),o.children.length>Ce&&M.push(o.children[Ce])}const Ze=(Ce,He)=>[je+Ce*L-te*.04/Z,He,Te+Ce*te+L*.04/Z],Ae=ve?.stripe??.24,Xe=$*(ve?.rise??1)-.23,nt=(Ce,He,_t,Je,gt)=>X(de,Ze(Ce,_t),Ze(He,_t),Ze(He,Je),Ze(Ce,Je),gt);nt(.025,Ae,3,Xe,Me),ve&&(nt(Ae+.01,Ae+.027,3,$-.23,Fe),nt(.86,.98,3,Math.min(.39*$,15),Me),.13*$>3&&nt(Ae+.027,.86,3,Math.min(.13*$,5.5),Oe))}else if(qe<6)ke(0,$-.23,Ue,Z>=2.1?ge:0);else{const Ze=Math.max(1,Math.round((Z+1e-9)/12)),Ae=(Xe,nt,Ce,He)=>[je+Xe*L-Ce*te/Z,nt,Te+Xe*te+Ce*L/Z,Xe*Ze*3,nt*We/($-.23),He,Re];for(let Xe=0;Xe<Ze;Xe++){const nt=Xe/Ze,Ce=(Xe+1/3)/Ze,He=(Xe+1)/Ze,_t=(Je,gt,Wn,qn,ra,Gt)=>X(de,Ae(Je,Wn,gt,Gt),Ae(qn,Wn,gt,Gt),Ae(qn,$-.23,gt,Gt),Ae(Je,$-.23,gt,Gt),ra);_t(nt,0,0,Ce,Me,ge),_t(Ce,.57,0,He,Ue,ge);for(const Je of[Ce,He])X(de,Ae(Je,0,0,0),Ae(Je,0,.57,0),Ae(Je,$-.23,.57,0),Ae(Je,$-.23,0,0),Fe);X(de,Ae(Ce,$-.23,0,0),Ae(He,$-.23,0,0),Ae(He,$-.23,.57,0),Ae(Ce,$-.23,.57,0),Ve)}}}else{const Me=V.residential&&$>=18&&sn(Z)<=16&&Math.abs(L*xe+te*_e)<.2*Z;!E&&!Me&&Z>2&&$>=2.8&&$<3.5&&le.use!==en.other&&(!Se||le.use===en.house||le.use===en.shop)&&(le.low??=[]).push(de.pos.length/3),ke(0,E?$:$-.23,Ue,!Me&&Z>2&&($>=3.5||Se>0&&!E)?ge:0)}E||(it?ke($-.23,$+it.rise,Ue,0):ke($-.23,$,Fe,0))}if(l){for(let me=le.start*3+1;me<de.pos.length;me+=3)de.pos[me]+=ye;for(const me of W)for(let be=0;be<me.length;be++){const[Ie,je]=me.at(be-1),[Te,L]=me[be],te=Math.ceil(Math.hypot(Te-Ie,L-je)/(E?16:6));let Z=Ie,he=je;for(let fe=1;fe<=te;fe++){const ge=fe/te,ue=Ie+(Te-Ie)*ge,ke=je+(L-je)*ge,Me=Ws(l,Z,he,ue,ke)-.2;Me<ye-.2&&X(de,[Z,Me,he],[ue,Me,ke],[ue,ye,ke],[Z,ye,he],Fe),Z=ue,he=ke}}}le.end=de.pos.length/3,E?Y++:V.size?oe++:ie++}const _=R("roads");for(let j=0;j<e.roads.length;j++){const E=z.roads[j],{paving:V,curb:H,margin:W}=h.startRoad(E,_.pos.length/3),q=E.points.map(p),ae=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){q.some((le,ce)=>ce&&jn(q[ce-1],le,n/2+ae,r/2+ae))&&ne++,Cr(q,ae,v.get(E),(...le)=>X(_,...le),m,V);continue}const $=Wo(q,ae+W),de=E===e.roads[j]?q:e.roads[j].points.map(p);de.some((le,ce)=>ce&&jn(de[ce-1],le,n/2+ae,r/2+ae))&&T++;let ye=0;for(let le=1;le<q.length;le++){const[ce,Re]=q[le-1],[Pe,We]=q[le],Be=Pe-ce,Ye=We-Re,Ne=Math.hypot(Be,Ye);if(Ne<.01)continue;const tt=(ve,Se,Ue,Ve=0,Fe=0)=>{const De=$[le-1],xe=$[le],_e=Ye/Ne,Ge=-Be/Ne;return[ce+Be*ve+Se*((De?.[0]??_e)*(1-ve)+(xe?.[0]??_e)*ve),Ue,Re+Ye*ve+Se*((De?.[1]??Ge)*(1-ve)+(xe?.[1]??Ge)*ve),Se,ye+Ne*ve,Ve,Fe]},Ft=E.roadClass==="path"?.106:.12;for(const[ve,Se,Ue]of[[ae+W,.087,H],[ae,Ft,V]]){const Ve=ve===ae?ae:0;for(const[Fe,De,xe]of Ve?Oo(v.get(E),ye,Ne):[[0,1,0]])X(_,tt(Fe,ve,Se,Ve,xe),tt(Fe,-ve,Se,Ve,xe),tt(De,-ve,Se,Ve,xe),tt(De,ve,Se,Ve,xe),Ue);for(const Fe of le===1?[0,1]:[1]){if($[le-1+Fe])continue;const De=xe=>[ce+Be*Fe+ve*Math.cos(xe*Math.PI/6),Se-.009,Re+Ye*Fe+ve*Math.sin(xe*Math.PI/6)];for(let xe=0;xe<12;xe++)G(_,tt(Fe,0,Se-.009),De(xe),De(xe+1),Ue)}}ye+=Ne}}if(k.length){h.startRoad({surface:"asphalt"},_.pos.length/3);const j=new pe(15329503);for(const[E,V,H,W]of k)X(_,E,V,H,W,j)}for(const[j,E]of D){if(!E.pos.length)continue;const V=new lt;if(V.setAttribute("position",new Le(E.pos,3)),V.setAttribute("color",new Le(E.rgb,3)),V.computeVertexNormals(),V.setAttribute("street",new Le(E.attr,4)),j!=="roads"){const W=new Uint8Array(E.pos.length/3);for(const q of E.parts){W.fill(q.use,q.start,q.end);for(const ae of q.low||[])W.fill(q.use+10,ae,ae+6)}V.setAttribute("facadeUse",new Do(W,1))}j==="roads"&&(h.bindRoads(V),l&&Bn(V,l));const H=new at(V,j==="roads"?h.road:h.wall);H.userData.siteBackdrop=!0,H.userData.__noGtao=!0,H.receiveShadow=!0,o.add(H),E.mesh=H,j==="skyline"&&(H.name="원경 건물"),j!=="roads"&&C.push({mesh:H,parts:E.parts,far:j==="skyline",outside:!1})}const O=Dr(F,p,l);O&&o.add(O);const J=[[0,0],[-n/2,-r/2],[n/2,-r/2],[-n/2,r/2],[n/2,r/2]],P=et-Math.max(Math.abs(i[0]),Math.abs(i[1]));let B;const Q=xr(m,A.userData.treeShadows);if(Q&&l){const j=Q.mesh.geometry;Q.mesh.geometry=oa(j,l,!0),j.dispose()}return Q&&o.add(Q.mesh),{group:o,shore:y,count:ie,distantCount:Y,illustrated:oe,omitted:re,cutRoads:T,cutBridges:ne,walls:m,level:l,setAerial(j){h.setAerial(j),w=j===!0,S()},baseAt:(j,E,V)=>U.get(j)?.base??l?.(E,V)??0,displayed:j=>!!U.get(j)?.mesh?.visible,lighting(j){A.userData.applyWater?.(j),A.userData.applySeason?.(j),O?.material.userData.weather(j.weather),h.apply(j),b=j.night;const E=j.sun;Q?.paint(j.weather,j.night,E?.dir?{dir:[-E.dir[0],E.dir[1],E.dir[2]]}:E,j.season)},update(j,E=!1){const V=n/2-j.position.x,H=j.position.z-r/2,W=j.position.y;if(!B||B.x!==V||B.z!==H||B.h!==W||B.walking!==E){B={x:V,h:W,z:H,walking:E};let q=!1;for(const ae of C)if(ae.far){const $=Math.max(Math.hypot(V,H),Math.hypot(n,r)/2)>=P;($||ae.outside)&&wo(ae,J,V,W,H,E),ae.outside=$}else wo(ae,J,V,W,H,E)&&(q=!0);q&&Q?.refresh()}S()},dispose(){o.removeFromParent(),Q?.dispose(),A.removeFromParent();for(const j of A.children)j.geometry.dispose(),j.material.dispose();for(const j of o.children)j.geometry.dispose();O?.material.dispose(),g.dispose(),h.dispose(),y?.dispose()}}}function Tr(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,n=t.sun;if(i.alt!==n.alt||i.az!==n.az||!i.dir||!n.dir||i.dir.length!==n.dir.length||i.dir.some((a,s)=>a!==n.dir[s]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Qr(e,t,i,n){const{scene:r,camera:a,w:s,d:c}=e;let l,o,f,d,u,p;const h=r.children.find(C=>C.userData.reviewGround),m=h?.geometry?.type==="PlaneGeometry"&&h.rotation.x===-Math.PI/2&&h.material?.isMeshBasicMaterial&&h.geometry.parameters.width>=960&&h.geometry.parameters.height>=960,g=r.children.filter(C=>C.userData.yardStripe),b=new Set,w={value:null},M=[-.55,.64,.53],S=m?Ss(e,h,n):null;let y=null,z=null;function v(){if(!(!o?.group.visible||!p))return h?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-c/2)}function x(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(x(),!!f){S?.pause(),p?.(),p=null,u?.apply(null),l?.apply(null),d&&(d.visible=!1),o&&(o.group.visible=!1);for(const C of b)C.visible=!0;b.clear()}}function F(){if(f){if(o){o.group.visible=!0;for(const C of g)C.visible&&(b.add(C),C.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f)}d&&(d.visible=!0),l.apply({...f,mapped:!!o}),w.value=f.sun?.dir||M,o?.level&&!p&&(p=Xs(r,o.level,{...f,w:s,d:c,groundSun:w,grain:l.grain,shore:o.shore})),u.apply(f),p?S?.show(f,o,C=>{const U={...f,sun:C};t.siteSun=C?.alt>0?C:null,i(t.siteSun?"현장":"기본"),o.lighting(U),l.relight(),w.value=C?.dir||M}):S?.dispose(),n()}}function A(C,U=!1){if(U&&Tr(f,C)||!C&&!f)return;if(k(),(!C?.data||f?.data!==C.data||f?.terrain!==C.terrain||f?.bearing!==C.bearing||f?.offset!==C.offset)&&(o?.dispose(),o=null),(!d||!C||f?.terrain!==C.terrain||f?.offset!==C.offset||f?.bearing!==C.bearing||f?.data!==C.data||f?.season!==C.season||f?.weather!==C.weather||f?.night!==C.night)&&(d?.dispose(),d=null),f=t.siteContext=C,!f){S?.dispose(),i("기본");return}try{l??=Es(e),u??=Ea(e),C.data&&!o&&(o=Ur({...C,w:s,d:c,connected:m,wake:n}),r.add(o.group)),C.terrain&&!d&&(d=Ga({...C,w:s,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),d&&r.add(d)),t.siteSun=C.sun?.alt>0?C.sun:null,i(t.siteSun?"현장":"기본"),F()}catch(G){throw k(),S?.dispose(),d?.dispose(),d=null,o?.dispose(),o=null,f=t.siteContext=null,i("기본"),G}}function D(){k(),S?.dispose(),d?.dispose(),d=null,l?.dispose(),o?.dispose(),u?.dispose(),u=null,o=null,l=null,f=null}return t.siteContext&&A(t.siteContext),{beforeFrame(C){return z=C,n(),()=>{z===C&&(z=null)}},apply:A,suspend:k,resume:F,dispose:D,active:()=>!!f,clearOrbit(){const C=v();C&&Number.isFinite(C.minimum)&&(a.position.y=Math.max(a.position.y,C.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(C,U)=>!!o?.group.visible&&Qa(e,t,C,U,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const C=z;if(C&&(z=null,C(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const U=y&&a.near===y.near?y.base:a.near,R=a.position.y-(v()?.ground??0),G=Math.max(U,Math.min(12,R/32));G!==a.near&&(a.near=G,a.updateProjectionMatrix(),y={base:U,near:G})}else x();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Ha(e.renderer.domElement,a,f.bearing),Ja(e,f,o,t.fp?.on||t.fp?.trans),!!l.update()||!!C}}}const Zt=(e,t,i)=>Math.max(t,Math.min(i,e));function Rr({data:e,bearing:t=180,offset:i=[0,0]},n,r,a){const s=v=>dt(v,t,i),c=[];for(const v of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Ba(v,s);if(!x||Gn(x[0],n,r,x.slice(1)))continue;const k=Math.sqrt(ze(v,i,!0)),F=Zt(v.height||5,2,400);let A=0,D=0;for(const C of x[0])A+=C[0],D+=C[1];c.push({distance:k,height:F,angle:Math.atan2(A,D)})}c.sort((v,x)=>v.distance-x.distance);const l=e.roads.map(v=>Math.sqrt(ze(v,i,!1))).sort((v,x)=>v-x),o=Math.max(n,r),f=c.slice(0,4),d=Math.max(0,...f.map(v=>v.height)),u=f[0]?.distance||0,p=l.length?Math.min(l[0]+9,f.length?2*u+35:1/0):0,h=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(p,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let v=0;v<12;v++){const x=Math.PI-.58+v*Math.PI/6;let k=0;for(const F of f){const A=Math.cos(x-F.angle);k+=(A>.65?-3:-A)/(1+F.distance/50)}k>g&&(g=k,m=x)}const b=fn({data:e,bearing:t,offset:i},n,r).filter(v=>v.kind!=="road"&&v.distance<100),w=b.filter((v,x)=>b.findIndex(k=>k.name===v.name)===x).slice(0,3);let M=h;if(w.length){let v=0,x=0;for(const k of w){const F=k.height>20?1.85:1;v+=F*k.x/k.distance,x+=F*k.z/k.distance,M=Math.max(M,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(v,x)>.45&&(m=Math.atan2(-v,-x))}const S=w.length&&e.extra?.length?1.06:Zt(.84+d*.002,.84,1.04),y=a>=1.8,z=Math.max(M*2/Zt(a,.42,1.22),Math.hypot(n,r)*(y?1.85:1.55)/Zt(a,.42,1));return{rx:S,ry:m,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function el(e,t,i,n,r){if(!e?.data)return!1;const{rx:a,ry:s,span:c,vx9:l,vy9:o}=Rr(e,t,i,n.aspect),f={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:o};if(!r(f))return!1;const u=2*(Math.hypot(n.position.x-t/2,n.position.z-i/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,c/u)})}export{Jr as Controls,el as moveOverview,Qr as siteView};
