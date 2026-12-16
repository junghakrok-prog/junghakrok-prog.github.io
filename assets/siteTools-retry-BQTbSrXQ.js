const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as ue,bT as Rn,j as I,cD as Kn,r as ca,_ as fa}from"./index-BhqsWtJw.js";import{V as Oe,D as Ct,y as pt,L as mt,B as ct,F as qe,ay as dt,x as Pt,M as it,f as we,az as Co,m as Tn,t as Po,r as jt,s as Fo,R as Tt,aA as _o,ah as Ft,b as Rt,J as _t,I as Do,aw as ua,ao as kt,ap as Ln,aB as da,n as cn,k as ha,aC as pa,S as Lt,a9 as Io,W as ma,ar as $n,aD as ga,aE as Yn,C as xa,aF as va,T as ba,a5 as Eo,X as Zn,aG as ya,a2 as wa,aH as Ma}from"./vendor-three-BsLS6JRJ.js";import{n as fn,f as ka,s as Ot,l as Jn,t as Vn,a as zt,i as Bo}from"./siteSources-retry-C-ABH6Ex.js";import{bC as Sa,bD as dn,bE as za,bF as hn,bG as ja,bH as Aa,bI as No,bJ as Uo,bK as Ca,bL as Pa,bM as Fa,bN as Ro,bO as Qn,bP as eo,bQ as _a,bR as Da,bS as Ia,bT as Ea,bU as Gn,bV as Ee,bW as nt,bX as ht,bY as jn,bZ as On,b_ as Ba,b$ as Na}from"./usePreviewWarm-BRrCvcyL.js";import{l as to,a as Ua,b as Ra,h as To,s as Ta,c as La,d as Vt,e as Va,m as Ga,t as Oa}from"./siteEnvironment-retry-B77taaqa.js";import{b as no}from"./siteLocator-retry-BNQ2ttFb.js";import{suggestAddress as Wa,lookupCommittedAddress as qa}from"./siteLookup-retry-Cz3_kdVb.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-CPbRz2tw.js";import"./siteLots-retry-f3k7buhq.js";function Xa(e,t,i){const n=e*Math.PI/180,s=Math.sin(n),a=Math.cos(n);return Math.atan2(-s*t-a*i,a*t-s*i)*180/Math.PI}const tn=new WeakMap;function Lo(e,t){e.style.setProperty("--north",t+"deg")}function Ha(e,t){const i=tn.get(e)||{};return i.node=t,tn.set(e,i),i.angle!=null&&Lo(t,i.angle),()=>{i.node===t&&(i.node=null)}}function Ka(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,s=Math.round(Xa(i,n[0],n[2])*10)/10;let a=tn.get(e);a||tn.set(e,a={}),s!==a.angle&&(a.angle=s,a.node&&Lo(a.node,s))}const Jt=new WeakMap;function $a(e,t){const i={host:t};return Jt.set(e,i),()=>{Jt.get(e)===i&&Jt.delete(e)}}function Ya(e,t,i,n){const s=new Set,a=[];for(const r of e){const{x:c,y:l,name:o,half:f}=r,d=o.replace(/\s+/gu,"").toLowerCase();if(!(s.has(d)||c<f+5||c>t-f-5||l<32||l>i-6)&&!n.some(([u,h,p,m])=>c+f>u&&c-f<p&&l>h&&l-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(l-u.y)<34)&&(a.push(r),s.add(d),a.length===5))break}return a}function Za([e,t,i],[n,s,a],r){const c=n-e,l=a-i;if(s<.75*Math.hypot(c,l))return!0;for(const{pts:o,H:f,owner:d}of r){const u=d?.H??f;if(u<=Math.min(t,s)||!d?.mesh?.visible)continue;let[h,p]=o.at(-1);for(const[m,g]of o){const b=m-h,M=g-p,w=c*M-l*b;if(Math.abs(w)>1e-8){const S=((h-e)*M-(p-i)*b)/w;if(S>0&&S<1&&t+S*(s-t)<u){const y=((h-e)*l-(p-i)*c)/w;if(y>=0&&y<=1)return!0}}h=m,p=g}}return!1}function Ja(e,t,i){const[n,s,a,r]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,s-4,a+4,r+4]}function Qa({renderer:e,camera:t,w:i,d:n},s,a,r){const c=e.domElement,l=Jt.get(c);if(!l)return;const{host:o}=l;if(!a?.group.visible||r){o.hidden=!0;return}o.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(l.signature===f&&l.layout===a&&l.width===c.width&&l.height===c.height)return;l.layout!==a&&(l.places=fn(s,i,n)),Object.assign(l,{layout:a,signature:f,width:c.width,height:c.height});const d=o.clientWidth,u=o.clientHeight;if(!(d>0&&u>0))return;const h=o.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],b=[...o.children],M=new Oe(i/2,2,n/2).project(t),w=(M.x+1)*d/2,S=(1-M.y)*u/2,y=[[w-22/m,S-20/m,w+22/m,S+18/m]],z=o.parentElement.querySelector(".ns-stamp");z&&y.push([z.offsetLeft-6,z.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const v=y.map(j=>j.map(D=>D*m)),x=o.parentElement.parentElement;for(const j of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=j.getBoundingClientRect();D.width&&D.height&&v.push(Ja(h,D,p))}const k=[i/2-t.position.x,t.position.y,t.position.z-n/2];for(const j of l.places){const D=a.baseAt?.(j.block,j.x,j.z)??0;if(j.kind==="road"&&Za([j.x,D+1,j.z],k,a.walls)||j.block&&!a.displayed(j.block))continue;const A=b.find(E=>E.dataset.place===j.name);if(A)for(const[E,V]of[[j.x,j.z],...j.near?[j.near]:[]])for(const O of j.height>12?[j.height+1,j.height*.53,j.height*.23]:[j.height+(j.kind==="park"?4:1)]){const H=new Oe(i/2-E,O+D,n/2+V).project(t);if(H.z>1||H.z<-1)continue;const Y=(1+H.x)*d/2,re=(1-H.y)*u/2;g.push({...j,node:A,x:Y*m,y:re*m,half:A.offsetWidth*m/2})}}const F=Ya(g,d*m,u*m,v);for(const j of b){const D=F.find(A=>A.node===j);j.style.visibility=D?"visible":"hidden",D&&(j.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function ei({camera:e,renderer:t,w:i,d:n,h:s,scene:a,canApproach:r},c,l,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||s||4,g=new Oe;let b=1/0,M=-1/0,w=1/0,S=-1/0;for(const v of[0,i])for(const x of[0,m])for(const k of[0,n]){if(g.set(v,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+h*(1+(f?g.y:g.x))/2,j=u+p*(1+(f?g.x:-g.y))/2;b=Math.min(b,F),M=Math.max(M,F),w=Math.min(w,j),S=Math.max(S,j)}if(M-b>h*.46||S-w>p*.46)return!1;const y=(l-(b+M)/2)/Math.max(22,(M-b)*.55),z=(o-(w+S)/2)/Math.max(22,(S-w)*.55);return y*y+z*z<=1&&r?.(l,o)!==!1}function ti(e,t,i){let n;const s=()=>{n=null};function a(o){if(s(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function r(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&s()}function c(o){r(o);const f=n;if(s(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&o.target===d.element&&d.site.onBuilding(o.clientX,o.clientY)&&i(d)&&d.site.finishBuildingTap()}const l={pointerdown:a,pointermove:r,pointerup:c,pointercancel:s,wheel:s,blur:o=>{o.target===e&&s()},resize:s};for(const[o,f]of Object.entries(l))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{s();for(const[o,f]of Object.entries(l))e.removeEventListener(o,f,!0)}}const ni={spring:"04",summer:"07",autumn:"10",winter:"01"},oi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:n,season:s,day:a,bearing:r,forecast:c}=e,l=s==="now"?i.slice(0,10):i.slice(0,5)+ni[s]+"-15",o=a==="now"?i.slice(11,16):a,f=u=>Sa({...n,date:l,time:u,bearing:r});let d=f(o>"17:00"?"17:00":o);return d&&d.alt<=0&&o<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:s==="now"?oi(+l.slice(5,7)):s,weather:c?.weather||e.weather}}function ai(e,t,i,n=globalThis){let s=!1,a,r,c;const l=()=>{s||(s=!0,a?.(),r!==void 0&&n.clearTimeout(r),t=i=a=r=c=null)},o=f=>{if(s)return;const d=i;l(),d(f)};return e.then(f=>{if(s)return;const d=t();if(!f.detail||!d?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(u=>{s||o({...c,...u,detail:null})}),a=d.beforeFrame(()=>o(c)),r=n.setTimeout(()=>o(c),100)}),l}const ii={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function si(e,t,i,n,s){const a=e[t-1],r=e[t];let c=a[0]+i*(r[0]-a[0]),l=a[1]+i*(r[1]-a[1]),o=0;for(let f=s>0?t:t-1;f>=0&&f<e.length&&o<n;f+=s){const[d,u]=e[f],h=Math.hypot(d-c,u-l);if(!h)continue;const p=Math.min(n-o,h);c+=(d-c)*p/h,l+=(u-l)*p/h,o+=p}return{x:c,y:l,length:o}}function ri({road:e,index:t,along:i,len:n},s){if(typeof s?.elevation!="function"||e.bridge)return;const a=p=>si(e.points,t,i/n,50,p),r=a(-1),c=a(1),l=r.length+c.length,o=c.x-r.x,f=c.y-r.y;if(l+1e-9<Math.max(50,(s.resolution||30)*1.6)||Math.hypot(o,f)<.9*l)return;const d=s.elevation(c.x,c.y)-s.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,l*.035))return;const u=Math.atan2(o*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function li(e,t,i){const n=ka(e,t);if(!n)return"";const s=n.road,a=s.width>0?"폭 "+(s.estimated?"약 ":"")+Math.round(s.width*10)/10+"m":"";return["인접 도로",ii[s.surface],s.lanes&&s.lanes+"차로",a,ri(n,i)].filter(Boolean).join(" · ")}const ci={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},nn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},tt=[0,0];function on(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function fi({tiles:e,canvas:t}){const[i,n]=ue.useState(!1);return ue.useEffect(()=>{if(i)return;let s;const a=t.parentElement;function r(o){(o.target===t||o.target.closest?.(".ns-compass"))&&n(!0)}function c(){clearTimeout(s),document.hidden||(s=setTimeout(()=>n(!0),5200))}c(),document.addEventListener("visibilitychange",c);const l=["pointerdown","wheel","click"];for(const o of l)a?.addEventListener(o,r,{capture:!0,passive:!0});return()=>{clearTimeout(s),document.removeEventListener("visibilitychange",c);for(const o of l)a?.removeEventListener(o,r,!0)}},[t,i]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function ui({shown:e,children:t,overlap:i,canvas:n}){const[s,a]=ue.useState(!1);ue.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const r=ue.useRef(null);ue.useEffect(()=>{function o(f){const d=r.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[s&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(fi,{canvas:n,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:r,className:i?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+nn[e.forecast.weather]:nn[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Ro,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),on(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function di({canvas:e,action:t,onPress:i}){const n=ue.useRef(null);return Rn.useLayoutEffect(()=>Ha(e,n.current),[e]),I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:s=>s.stopPropagation(),onClick:i,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,a)=>I.jsx("b",{style:{"--turn":a*90+"deg"},children:I.jsx("i",{children:s})},s)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})})}function hi({canvas:e,state:t,dimensions:i}){const n=ue.useRef(null);Rn.useLayoutEffect(()=>$a(e,n.current),[e,t,i]);const s=fn(t,...i);return I.jsx("div",{className:"ns-places",ref:n,children:s.filter((a,r)=>s.findIndex(c=>c.name===a.name)===r).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function pi({data:e,offset:t,setOffset:i,bearing:n,dimensions:s,addressPin:a}){const[r,c]=s,l=ue.useMemo(()=>No(e,n,t,r,c),[e,n,t,r,c]),o=ue.useMemo(()=>Uo(e,a,t),[e,a,t]),f=Ia(e),d=e.roads.filter(M=>M.bridge),[u,h]=ue.useState(null),p=Ea(e,n,t,r,c),m=M=>M.map(([w,S])=>w+","+-S).join(" "),g=ue.useRef(null),b=M=>{const w=new DOMPoint(M.clientX,M.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(w.x),-Math.round(w.y)];if(Gn(e,S))return h(e);h(null),i(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:M,east:w,north:S,south:y},z)=>I.jsx("rect",{x:M,y:-S,width:w-M,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:M.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+w)),e.roads.map((M,w)=>!M.bridge&&I.jsx("polyline",{points:m(M.points),strokeWidth:M.width,strokeLinecap:"round",fill:"none",stroke:"white"},w)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((M,w)=>I.jsx("polyline",{points:m(M.points),strokeWidth:M.width+1.8,stroke:no.edge},"edge"+w)),d.map((M,w)=>I.jsx("polyline",{"data-bridge":"",points:m(M.points),strokeWidth:M.width,stroke:no.deck},"deck"+w))]}),e.buildings.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},w)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-r/2,y:-c/2,width:r,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:on(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),i(tt)},children:"중심 복원"})]})]})}function Jr({onSiteRegion:e,commit:t,beginScene:i,records:n,setRecords:s,api:a,active:r,hidden:c,close:l,clearRef:o,onLight:f,photoMode:d}){const[u,h]=ue.useState(""),[p,m]=ue.useState([]),[g,b]=ue.useState(dn),M=!!g.city&&!u.trim(),w=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=ue.useRef(null);ue.useEffect(()=>()=>S.current?.abort(),[r,n]);const[y,z]=ue.useState(null),[v,x]=ue.useState(null),[k,F]=ue.useState(tt),[j,D]=ue.useState(null),A=ue.useMemo(()=>za(v,k),[v,k]),[E,V]=ue.useState("now"),[O,H]=ue.useState("now"),[Y,re]=ue.useState("clear"),[oe,he]=ue.useState(null),[pe,me]=ue.useState(!0),L=ue.useMemo(()=>Ot(A,k,oe),[A,k,oe]),ce=L??oe??180,R=ue.useMemo(()=>li(A,k,y),[A,k,y]),[_,W]=ue.useState(null),[$,N]=ue.useState(""),[q,ee]=ue.useState(""),[C,B]=ue.useState(null),[T,te]=ue.useState(null),Z=ue.useRef(null),ae=ue.useRef(null),ie=ue.useRef(null),[P,U]=ue.useState(!1);Rn.useImperativeHandle(t,()=>Me);function J(G,ne=C){const Q=G.read();G.overview(ne)&&(ie.current||(ie.current=Q),U(!0))}function X(G){return!ie.current||!G?.move(ie.current)?!1:(ie.current=null,U(!1),!0)}ue.useEffect(()=>{if(!(!P||c||d||!C?.data))return ti(window,()=>a.current?.review,X)},[a,P,c,d,C?.data]);const K=()=>a.current?.review,de=hn.address||!!n,fe=()=>{S.current?.abort(),Z.current?.abort(),Z.current=null,ee("")};function le(){X(K()),fe(),B(null),te(null),K()?.site.apply(null)}ue.useEffect(()=>{if(!C?.data)return;const G=a.current?.review?.element;if(!G)return;const ne=()=>{const Q=a.current?.review;Q?.element===G&&te(Q.site.summary())};return G.addEventListener("neo-site-layout",ne),ne(),()=>G.removeEventListener("neo-site-layout",ne)},[a,C?.data]),ue.useEffect(()=>{o.current=le}),ue.useEffect(()=>{d&&X(a.current?.review)},[a,d]),ue.useEffect(()=>()=>{o.current=null,Z.current?.abort()},[o]);function se(){le(),he(null),D(null),m([]),x(null),z(null),F(tt),W(null),N("")}function ye(G){se(),D(G),g.province||h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6))}async function ge(G,ne){fe();const Q=new AbortController;Z.current=Q,ee(G),N("");try{const ke=await ne(Q.signal);Q.signal.aborted||ke()}catch(ke){Q.signal.aborted||N(ke instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ke.message||"지금은 불러올 수 없습니다.")}finally{Z.current===Q&&fe()}}async function Me(G,ne,Q,ke,xe,ze){i?.();const ve={...G,bearing:Ot(G.data)??180,season:"now",day:"now",offset:tt,weather:"clear"},_e=await ja(K,xe,Ke=>Ke.site.apply(vt(ve)));if(xe.aborted||!_e)return;const{pin:Fe,regional:He}=ve;(ve.data?.extra?.length||ve.data?.places?.length&&fn(ve,..._e.dimensions).some(Ke=>Ke.kind!=="road"&&Ke.distance<100))&&J(_e,ve),ze&&e?.(ze),b(Q),he(null),F(tt),h(Q.province?ke:ne||Fe.latitude.toFixed(6)+", "+Fe.longitude.toFixed(6)),D({...Fe,addressPin:ve.addressPin,regional:He,osm:ve.osm,officialAddress:ve.officialAddress}),me(!He),x(ve.data),z(ve.terrain),W(ve.forecast),B(ve),te(_e.site.summary()),f(_e.light()),N(He?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ve.data?!ve.detail&&!ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Be(){if(se(),b(dn),h(""),!navigator.geolocation)return N("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");ge("위치 확인 중",async()=>{const G=await new Promise((ke,xe)=>navigator.geolocation.getCurrentPosition(ke,()=>xe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ne=eo(G.coords.latitude+", "+G.coords.longitude);if(!ne)throw new Error("국내 위치만 지원합니다.");const Q=_a(ne,G.coords.accuracy);return()=>{Q.exact?(D(Q),h(ne.latitude+", "+ne.longitude)):m([Q]),N(Q.label+" · 지도에서 위치를 확인해 주세요.")}})}function be(G){const ne=G||u;ae.current?.querySelector('input[type="search"]')?.blur();const Q=!g.province&&eo(ne,{allowCenter:!1});if(Q)return ye(Q);se(),ge("주소 찾는 중",async ke=>{const xe=await qa(ne,ke,n,g);if(xe.length===1&&xe[0].singleBuilding){const ze=xe[0],ve=await to(ze,ke,E==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{D(ze),x(ve.data),me(!0),z(ve.terrain),W(ve.forecast),Le({...ve,offset:tt,bearing:Ot(ve.data)??180,season:E,day:O,weather:Y})}}return()=>{m(xe),xe.length?xe[0].warning&&!(xe[0].lot&&xe[0].verifyOnMap)?N(xe[0].warning):xe[0].regional&&!M&&N("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):N("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Ce(){ge("주변 지도 읽는 중",async G=>{const[ne,Q]=await Promise.allSettled([Ua(j,G),Ra(j,{signal:G})]);if(ne.status==="rejected")throw ne.reason;const ke=ne.value,xe=[];return Da(ke)?(Q.status==="rejected"&&xe.push("먼 지형은 불러오지 못했습니다."),()=>{x(ke),z(Q.value||null),me(!0),F(tt),k!==tt&&W(null),N(xe.join(" "))}):()=>N(ke.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const De=j&&Aa(j,k);function Ie(){le(),W(null),ge("예보 확인 중",async G=>{const ne=await Jn(De,{signal:G,accepted:!0});return()=>{W(ne),H("now"),V("now")}})}ue.useEffect(()=>{r||fe()},[r]);function Te(){if(!j&&(u.trim()||g.province||p.length)){if(!p.length)return be();const ne=ae.current?.querySelector(".ns-options");ne?.scrollIntoView({block:"nearest"}),ne?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!v&&!_&&!C)return ge("선택한 현장 불러오는 중",async ne=>{const Q=await to(j,ne,j.regional||E==="now"&&O==="now"&&Y==="clear",!1,!0);return()=>{x(Q.data),me(!j.regional),z(Q.terrain),W(Q.forecast),Le({...Q,osm:Q.osm||j.osm,offset:tt,bearing:Ot(Q.data,tt,oe)??oe??180,season:E,day:O,weather:Y})}});if(_&&_.expiresAt<=Date.now())return W(null),N("예보가 만료되었습니다. 다시 조회해 주세요.");const G={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:Qn(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:De||{latitude:36.8,longitude:127},bearing:ce,season:E,day:O,weather:Y,data:pe?A:null,terrain:pe?y:null,offset:k,forecast:_};C?.detail&&G.data&&C.data===G.data&&C.offset===G.offset&&C.pin?.latitude===G.pin.latitude&&C.pin?.longitude===G.pin.longitude&&C.forecast===G.forecast&&C.terrain===G.terrain&&C.season===G.season&&C.day===G.day&&C.weather===G.weather&&(G.detail=C.detail),Le(G)}function Le(G){const ne=K();if(!ne)return N("3D 화면을 준비 중입니다.");try{const Q=vt(G);ne.site.apply(Q),G.data&&(!C?.data||P&&(G.data!==C.data||G.offset!==C.offset||G.bearing!==C.bearing))&&J(ne,G),G.data||X(ne),B(G),te(ne.site.summary()),f(ne.light()),G.detail&&Z.current&&(Z.current=null,ee("")),l()}catch{le(),N("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ue.useEffect(()=>{if(!C?.detail||r)return;let G=!1;const ne=ai(C.detail,()=>a.current?.review?.site,({forecast:Q,terrain:ke,data:xe=C.data,detail:ze=null})=>{if(G||!a.current?.review)return;const ve={...C,detail:ze,forecast:Q,terrain:ke,data:xe};try{a.current.review.site.apply(vt(ve),!0),xe!==C.data&&(x(xe),te(a.current.review.site.summary())),W(Q),z(ke),B(ve),ze||N(Q?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const _e={...C,detail:ze};a.current.review.site.apply(vt(_e)),B(_e),N(ze?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{G=!0,ne()}},[a,C,r]),ue.useEffect(()=>{if(!C)return;const G=new AbortController;let ne=!1;async function Q(){if(!(document.hidden||ne||G.signal.aborted)){ne=!0;try{let xe=C;if(C.forecast)try{const ze=await Jn(C.pin,{signal:G.signal,accepted:!0});if(G.signal.aborted)return;(ze.time!==C.forecast.time||ze.expiresAt!==C.forecast.expiresAt)&&(xe={...C,forecast:ze},B(xe),W(ve=>ve===C.forecast?ze:ve))}catch{if(G.signal.aborted)return;if(W(null),C.data){const ze={...C,forecast:null};a.current?.review?.site.apply(vt(ze)),B(ze),N("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else X(a.current?.review),B(null),a.current?.review?.site.apply(null),N("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(xe.day==="now"||xe!==C)&&a.current?.review?.site.apply(vt(xe),!0)}catch{X(a.current?.review),B(null),N("현장을 다시 적용해 주세요.")}finally{ne=!1}}}const ke=setInterval(Q,6e4);return document.addEventListener("visibilitychange",Q),()=>{clearInterval(ke),G.abort(),document.removeEventListener("visibilitychange",Q)}},[a,C]);const je=(G,ne,Q,ke)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":G,children:Object.entries(ne).map(([xe,ze])=>I.jsx("button",{type:"button","aria-pressed":String(Q)===xe,onClick:()=>ke(xe),children:ze},xe))}),[Ve,Xe]=K()?.dimensions||[],st=ue.useMemo(()=>C?.data?.full&&Ve&&Xe?No(C.data,C.bearing,C.offset,Ve,Xe):null,[C,Ve,Xe]),gt=T?.cutRoads||st?.road,Se=T?.omitted||st?.building,Ae=T?.cutBridges||st?.bridge,Ge=Ae?gt?"도로·교량":"교량":"도로",Ne=ue.useMemo(()=>Uo(C?.data,C?.addressPin,C?.offset),[C]),We=K()?.bounds();return I.jsxs(I.Fragment,{children:[C?.data?.places?.length>0&&P&&!d&&!c&&We&&K().element.parentElement&&Kn.createPortal(I.jsx(hi,{canvas:K().element,state:C,dimensions:K().dimensions}),K().element.parentElement),C&&!c&&We&&K().element.parentElement&&Kn.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":C.bearing,"data-buildings":C.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,We.width-24)+"px"},children:[C.data&&!d&&I.jsx(di,{canvas:K().element,action:P?"내 건물 확대":"주변 조감도",onPress:()=>P?X(K()):J(K())}),I.jsxs(ui,{canvas:K().element,shown:C,overlap:!!(gt||Ae||Se),children:[C.data?.missing||C.data?.truncated||!C.data&&C.emptyMap?I.jsx("span",{className:"ns-risk",children:C.emptyMap?"지도 자료 없음":C.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,gt||Ae||Se?I.jsx("span",{className:"ns-risk",children:gt||Ae?Ge+" 겹침 가능 · "+(Se?"건물 겹침 가능":Ae?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ne?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),K().element.parentElement),r&&I.jsxs("div",{className:"ns-editor",ref:ae,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),C?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{P?X(K()):J(K()),l()},children:P?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Be,children:"내 위치"})]}),I.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),I.jsx(Ca,{region:g,onChange:G=>{se(),b(G),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Pa(g),onKeyDown:G=>{G.key==="Enter"&&!G.nativeEvent.isComposing&&(u.trim()||M)&&!q&&(G.preventDefault(),be())},onChange:G=>{se();const ne=G.target.value;h(ne),S.current=Wa(ne,g,n,Q=>{!Q[0].exact&&(!Q[0].regional||Q[0].lot)&&m(Q)})}}),!w&&I.jsx("button",{type:"button",disabled:!u.trim()&&!M||!!q,onClick:()=>be(),children:M?"지도":de?"검색":"위치 설정"})]}),p.length>0&&I.jsx(Fa,{api:a,bearing:oe,openMap:M&&p[0]?.regional,points:p,onPick:ye,editor:!0,onAlternate:G=>{const ne=g.town&&(!/[읍면]$/.test(g.town)||g.village)?G.number:G.address;h(ne),be(ne)}}),(g.province||p[0]?.regional||j?.regional)&&I.jsx(Ro,{}),p[0]?.source==="OpenStreetMap"&&on(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:hn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:G=>{const ne=G.target.files[0];ne&&(se(),s(null),ge("주소록 확인 중",async()=>{if(ne.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const Q=JSON.parse(await ne.text());if(!Array.isArray(Q)||!Q.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{s(Q),N("주소록 "+Q.length+"건을 열었습니다.")}}))}})]}),j&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!j.regional&&I.jsx("button",{type:"button",disabled:!!q,onClick:Ce,children:"주변 지도 보기"}),hn.weather&&I.jsx("button",{type:"button",disabled:!!q,onClick:Ie,children:"현재 예보 조회"})]})]}),q&&I.jsx("div",{role:"status",children:q}),$&&I.jsx("div",{role:"status",className:"ns-notice",children:$}),v&&I.jsxs(I.Fragment,{children:[Ve&&Xe?I.jsx(pi,{addressPin:Qn(j),data:A,offset:k,setOffset:G=>{fe(),W(null),F(G)},bearing:ce,dimensions:[Ve,Xe]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&I.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:pe,onChange:G=>me(G.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",L!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[L!=null&&I.jsx("button",{type:"button","aria-pressed":oe==null,onClick:()=>he(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((G,ne)=>I.jsx("button",{type:"button","aria-pressed":(L==null?ce:oe)===ne*90,onClick:()=>he(ne*90),children:G},G))]}),R&&I.jsx("small",{className:"ns-street",children:R}),v&&L==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:G=>he(+G.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),je("계절",{now:"현재",...ci},E,G=>{V(G),W(null)}),je("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,H),I.jsx("b",{children:"날씨"}),je("날씨",nn,_?"":Y,G=>{re(G),W(null)}),_&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[nn[_.weather]," · ",_.temperature," °C · 풍속 ",_.wind," m/s"]}),I.jsxs("small",{children:[_.time.replace("T"," ")," 한국 시각부터 ",_.periodHours,"시간 예보 · 강수량 ",_.precipitation,"mm"]}),on(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",pe&&v?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),T&&C?.data===A&&pe&&C.bearing===ce&&C.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",T.buildings,"개",T.illustrated?" · 대장 면적 기반 배치 추정 "+T.illustrated+"개":""," · 겹친 윤곽 ",T.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",T.cutRoads,"곳",T.cutBridges?" · 교량 "+T.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{se(),b(dn),s(null),h(""),H("now"),V("now"),re("clear"),f(K()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!q,onClick:Te,children:"3D에 적용"})]})]})]})}function mi(e,t,{e:i,s:n}){const s=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(s),r=e.get(i.line)||[];for(const c of[-1,1]){const l=n+c*i.r/s,o=Math.min(1.5,.38*i.r);l<-o||l>t.length+o||r.push({c:t,side:c,at:l,half:a})}r.length&&e.set(i.line,r)}function gi(e,t,i,n){if(!t?.length)return[];const{a:s,b:a,normalA:r,normalB:c,side:l,width:o}=e,f=[(s[1]-a[1])/n,(a[0]-s[0])/n],d=(w,S=f)=>w.map((y,z)=>y-l*(o/2+.15)*S[z]),u=d(s,r),h=d(a,c),[p,m]=i(u),[g,b]=i(h),M=[];for(const w of t){if(w.side!==l)continue;const{c:S,at:y,half:z}=w,v=(g-p)*S.dz-(b-m)*S.dx;if(Math.abs(v)<.76*Math.hypot(g-p,b-m)||Math.abs(v)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/v,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(b-m)*x)*S.dz;if(Math.abs(k-y)>1.6)continue;const F=x*n,j=z*n/Math.abs(v);if(F+j+1.2<0||F-j-1.2>n)continue;const D=u.map((A,E)=>A+(h[E]-A)*x);M.push({lo:F-j,hi:F+j,point:D})}return M}function xi(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:n,hi:s,point:a})=>t>n-1.2&&t<s+1.2&&Ee(e,a,!1)<2.25)}function vi(e,t){const i=[];for(const{lo:s,hi:a}of e)for(const r of[s-1.2,s,a,a+1.2])r>.001&&r<t-.001&&i.push(r);function n(s){let a=0;for(const{lo:r,hi:c}of e)a=Math.max(a,1-Math.max(r-s,s-c,0)/1.2);return a}return{rows:i,depth:n}}const Vo=new Set(["primary","secondary","tertiary"]),Go=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),An=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Nt=e=>e!=null&&!["no","false","0"].includes(String(e));function bi(e){return e.frontage===!1?!1:(Vo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Nt(e.bridge)&&!Nt(e.tunnel)&&!e.tracktype&&!Nt(e.ramp)&&!Nt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Go.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function yi(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function wi(e){const t=[];for(const i of e.slice(0,650)){const n=i?.points;if(!Array.isArray(n)||n.length<3||n.length>128||!n.every(An))continue;let s=0,a=0;for(const[r,c]of n)s+=r,a+=c;t.push([s/n.length,a/n.length])}return t}function Mi({a:e,dx:t,dy:i,length:n},s){let a=0;for(const[r,c]of s){const l=r-e[0],o=c-e[1],f=l*t+o*i;if(f>=-30&&f<=n+30&&Math.abs(t*o-i*l)<=60&&++a>=3)return!0}return!1}function ki(e,t){const{line:i,a:n,dx:s,dy:a,length:r}=e;let c=0,l;for(const o of t){if(o.line===i||!(o.oneway||e.oneway)||Math.abs(o.dx*s+o.dy*a)<.94)continue;const f=o.a[0]-n[0],d=o.a[1]-n[1],u=f*s+d*a,h=u+o.length*(o.dx*s+o.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(r,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*r,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const b=((p+m)*.5-u)/(h-u),M=s*d-a*f+b*o.length*(s*o.dy-a*o.dx),w=(i.width+o.line.width)*.5;if(Math.abs(M)<w*.55||Math.abs(M)>w+10)continue;const S=M>0?1:2;if(g){const y=l;if(l={q:o,side:S,span:m-p},!y||y.side!==S||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*s+o.dy*a)<1-1e-8||y.span+m-p<r-1e-8)continue}c|=S}return c}function Si(e,t,i){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const s=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=i*s;(n<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(s):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function zi(e){if(!Array.isArray(e?.roads))return[];const t=wi(Array.isArray(e.buildings)?e.buildings:[]),i=[],n=[];let s=2048;for(const r of e.roads.slice(0,130)){if(!r||!bi(r)||!Array.isArray(r.points))continue;const c=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,l=Nt(r.oneway)||r.paintFlow==="one-way";for(let o=1;o<r.points.length&&s>0&&i.length<768;o++,s--){const f=r.points[o-1],d=r.points[o];if(!An(f)||!An(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&i.push({line:r,explicit:c,oneway:l,index:o,a:f,b:d,dx:u/p,dy:h/p,length:p})}}i.sort((r,c)=>Number(c.explicit)-Number(r.explicit));const a=new Map;for(const r of i){const{line:c,a:l,b:o,dx:f,dy:d,explicit:u}=r,h=c.lanes>=4&&c.width>=10&&Go.has(c.surface);if(!u&&(!Vo.has(c.roadClass)||c.width<5||!h&&!Mi(r,t)))continue;const p=ki(r,i),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||yi(c,g)===!1)continue;const b=g>0?c.walkWidthLeft:c.walkWidthRight,M=Number.isFinite(b)&&b>=.8&&b<=10?b:m,w=g*(c.width*.5+M*.5+.15),S=([v,x])=>[v-d*w,x+f*w],y={a:S(l),b:S(o),width:M,owner:c,side:g},z=a.get(g);if(z?.line===c&&Si(z,{...r,edge:y},w),a.set(g,{...r,edge:y}),n.push(y),n.length===384)return n}}return n}const oo=e=>Number.isFinite(e)&&Math.abs(e)<=nt+.01,ji=e=>Array.isArray(e)&&e.length===2&&oo(e[0])&&oo(e[1]),Wn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(ji),pn=e=>Wn(e,3)&&Math.abs(Vn(e))>2,mn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],an=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Cn=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function Ai({latitude:e,longitude:t}={}){const i=[[0,-nt],[0,nt],[1,-nt],[1,nt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,s=2**14,a=2*Math.PI*6378137*Math.cos(n)/s,r=(t+180)*s/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*s/2;i.push([0,(Math.round(r)-r)*a],[1,(c-Math.round(c))*a])}return(n,s)=>i.some(([a,r])=>Math.abs(n[a]-r)<.05&&Math.abs(s[a]-r)<.05)}function Oo(e,t,i,n){const s=an(t,i);if(s<2)return!1;const a=(i[0]-t[0])/s,r=(i[1]-t[1])/s,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*r,l=d=>(d[0]-t[0])*r-(d[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=s+1.5&&Math.abs(o-f)>=.96*an(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function Ci(e,t,i,n){const s=e.full?.roads||e.roads;if(!Array.isArray(s)||s.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(r.kind==="hedge")continue;const c=Cn(r.a,r.b,.5);for(const l of i){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((u,h)=>{const p=o[(h+1)%o.length];return!n(u,p)&&Oo(r,u,p,8)}))continue;const f=Ee(l,c,!0);if(f<.25||f>64)continue;s.every(u=>!Wn(u?.points,2)||(a-=u.points.length,a<0)?!1:Ee(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function Pi(e){const t=[],i=Ai(e?.origin||{}),n=new Set;let s=1600;function a(o,f,d,u=!1){const h=an(o,f);if(h<.5||h>s||t.length>=160||i(o,f))return;const p=[o,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),s-=h,t.push({a:o.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const o of mn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(o?.kind)||!Wn(o.points,2))){for(let f=1;f<o.points.length;f++)if(a(o.points[f-1],o.points[f],o.kind),t.length>=160||s<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=mn(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!pn(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Vn(o.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Ci(e,t,r,i),t;const c=t.filter(o=>o.kind!=="hedge");let l=5e5;for(const o of mn(e.estates,20)){if(!pn(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:d=[]}=o;if(!Array.isArray(d)||d.length>16||!d.every(pn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(l-=u,l>=0&&Ee(o,p,!0)===0);if(!r.some(p=>p.points.every(h))){if(l<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],b=an(m,g);if(i(m,g))continue;for(const x of c)!x.residential&&Oo(x,m,g,1.5)&&(x.residential=!0);if(b<6||t.length>=160||s<.5)continue;const M=(g[0]-m[0])/b,w=(g[1]-m[1])/b,S=x=>(x[0]-m[0])*M+(x[1]-m[1])*w,y=x=>Math.abs((x[0]-m[0])*w-(x[1]-m[1])*M)<1.5;if(t.some(x=>y(x.a)&&y(x.b)&&Math.min(S(x.a),S(x.b))<b&&Math.max(S(x.a),S(x.b))>0))continue;const z=Math.ceil(b/32),v=Math.min(3,b*.2)/b;for(let x=0;x<z&&(a(Cn(m,g,x/z+v),Cn(m,g,(x+1)/z-v),"hedge",!0),!(t.length>=160||s<.5));x++);}}return t}function Wo(e,t,i,n,s=[0,0],a){const r=zi(e),c=Pi(e),l=[];if(!r.length&&!c.length)return l;const o=(y,z)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(z/2+.15):0,f=r.reduce((y,z)=>Math.max(y,z.width*.5+.75,o(z.normalA,z.width),o(z.normalB,z.width)),2),d=new Map,u=y=>Math.floor(y/14),h=e.full||e;let p=42e3,m=12e5;function g(y,z,v=!1,x=!1){const k=y.points;if(!k?.length)return;let F=1/0,j=1/0,D=-1/0,A=-1/0;for(const[O,H]of k)F=Math.min(F,O),D=Math.max(D,O),j=Math.min(j,H),A=Math.max(A,H);const E=z+f,V={row:y,r:z,closed:v,gate:x,cost:k.length+(y.holes||[]).reduce((O,H)=>O+H.length,0)};for(let O=u(F-E);O<=u(D+E);O++)for(let H=u(j-E);H<=u(A+E);H++){if(--p<0)return;const Y=O*100+H;d.has(Y)||d.set(Y,[]),d.get(Y).push(V)}}for(const y of h.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of h.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of h.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const b=new Set;for(const y of e.roads||[])!y.bridge&&Ee(y,s,!1)<(y.width/2)**2&&b.add(y);const M=(y,z,v,x,k)=>{const[F,j]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+z>nt||Gn(e,y)||!b.has(v)&&Math.abs(F)<i/2+z+1&&Math.abs(j)<n/2+z+1)return!1;for(const{row:D,r:A,closed:E,gate:V,cost:O}of d.get(u(y[0])*100+u(y[1]))||[]){if(D===v||V&&v)continue;if((m-=O)<0||(V?(D.points[0][0]-y[0])**2+(D.points[0][1]-y[1])**2:Ee(D,y,E))<(A+z)**2&&!(k.length&&xi(D,x,k)))return!1}return!0};let w=9e3;function S(y){const{a:z,b:v,owner:x,kind:k="walk",residential:F,side:j,normalA:D,normalB:A}=y,E=y.width??(k==="hedge"?.76:F?.5:.24),V=v[0]-z[0],O=v[1]-z[1],H=Math.hypot(V,O);if(!(H>.05))return;const Y=Math.ceil(H/1.25),re=_=>[z[0]+V*_/Y,z[1]+O*_/Y],oe=x?gi(y,a?.get(x),t,H):[],he=Math.hypot(E/2,H/(2*Y)),pe=o(D,E),me=o(A,E),L=pe&&!M(z,pe,x,0,oe),ce=me&&!M(v,me,x,H,oe);let R=-1;for(let _=0;_<=Y;_++){if(--w<0||m<0||p<0||l.length>=420)return;if(_<Y&&!(_===0&&L)&&!(_===Y-1&&ce)&&M(re(_+.5),he,x,(_+.5)*H/Y,oe))R<0&&(R=_);else if(R>=0){if((_-R)*H/Y>=Math.min(H,k==="walk"?1.6:.8)){const W={a:re(R),b:re(_),kind:k,width:E,residential:F,side:j,dropA:R>0,dropB:_<Y,normalA:R===0?D:null,normalB:_===Y?A:null},$=R*H/Y;if(oe.length&&(W.bands=oe.filter(N=>N.hi+1.2>$&&N.lo-1.2<_*H/Y).map(N=>({lo:N.lo-$,hi:N.hi-$}))),k==="walk"&&(W.normalA||W.normalB)){const N=C=>C?(V*C[0]+O*C[1])/H:0,q=j*(N(W.normalB)-N(W.normalA)),ee=(_-R)*H/Y;ee+Math.min((-E/2-.15)*q,E/2*q)>.001?l.push(W):q<0&&W.dropA!==W.dropB&&!W.bands?.length&&(W.backLimit=(ee-.02)/-q,l.push(W))}else l.push(W)}R=-1}}}for(const y of r)S(y);for(const{a:y,b:z,width:v}of l)g({points:[y,z]},v/2);for(const y of c)S(y);return l}function ao(e,t){const i=[],n=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.5))continue;let c=0;for(let l=1;l<a.points.length;l++){const[o,f]=a.points[l-1],[d,u]=a.points[l],h=Math.hypot(d-o,u-f);h<.01||(i.push({line:a,x:o,z:f,u:d,v:u,start:c,length:h,r,dx:(d-o)/h,dz:(u-f)/h,left:Math.min(o,d)-r,right:Math.max(o,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),c+=h)}}function s(a,r,c,l,o){if(a.r<3)return;const f=n.get(a.line)||[],d=a.start+Math.max(0,Math.min(r,a.length)),u=(c.r+a.r*o+.55)/l,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-r,-u),b=Math.min(a.length-r,u);const M=a.dx*c.dx+a.dz*c.dz;if(Math.abs(M)>1e-8){const w=(a.x+r*a.dx-c.x)*c.dx+(a.z+r*a.dz-c.z)*c.dz,S=a.r*l+.55,y=(-S-w)/M,z=(c.length+S-w)/M,v=(-.55-w)*M,x=(c.length+.55-w)*M,k=(c.r+.55)*l;g=Math.max(g,Math.min(y,z),Math.min(v,x)-k),b=Math.min(b,Math.max(y,z),Math.max(v,x)+k)}b>g&&(p=Math.min(p,a.start+r+g),m=Math.max(m,a.start+r+b))}f.push([p,m]),n.set(a.line,f)}i.sort((a,r)=>a.left-r.left);for(let a=0;a<i.length;a++){const r=i[a];for(let c=a+1;c<i.length&&i[c].left<=r.right;c++){const l=i[c];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<3&&l.r<3||r.line.bridge===!0!=(l.line.bridge===!0))continue;const o=r.dx*l.dz-r.dz*l.dx,f=Math.abs(o);if(f<.2)continue;const d=l.x-r.x,u=l.z-r.z,h=(d*l.dz-u*l.dx)/o,p=(d*r.dz-u*r.dx)/o;if(h<-l.r||h>r.length+l.r||p<-r.r||p>l.length+r.r)continue;const m=Math.abs(r.dx*l.dx+r.dz*l.dz);s(r,h,l,f,m),s(l,p,r,f,m)}}for(const a of n.values())a.sort((r,c)=>r[0]-c[0]);return n}function qo(e,t,i){if(!e)return[[0,1,1]];const n=[];let s=0;for(const[a,r]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),l=Math.min(1,(r-t)/i);l<=s||(c>s&&n.push([s,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(s,c),l,0]),s=l)}return s<1&&n.push([s,1,1]),n}function Xo(e,t){const i=[];for(let n=1;n<e.length-1;n++){const[s,a]=e[n],r=e[n-1],c=e[n+1],l=s-r[0],o=a-r[1],f=c[0]-s,d=c[1]-a,u=Math.hypot(l,o),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(l*f+o*d)/(u*h);p<.5||t*Math.abs(l*d-o*f)/(u*h*p)>.45*Math.min(u,h)||(i[n]=[(o/u+d/h)/p,-(l/u+f/h)/p])}return i}const Fi=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function _i(e,t,i){const n=e.points;if(e.bridge||!Fi.has(e.roadClass)||n.length<3||i.left<4)return e;const s=e.width,a=s/2;if(!(s>=3&&s<=40))return e;const r=[n[0]];let c=0;for(let l=1;l<n.length-1;l++){const o=n[l],[f,d]=o,u=f-n[l-1][0],h=d-n[l-1][1],p=n[l+1][0]-f,m=n[l+1][1]-d,g=Math.hypot(u,h),b=Math.hypot(p,m);c+=g;const M=Math.atan2(u*m-h*p,u*p+h*m),w=Math.abs(M);if(w<.045||w>1.96||Math.min(g,b)<.85){r.push(o);continue}const S=Math.tan(w/2),y=Math.min(Math.max(13,s*3.1),.43*Math.min(g,b)/S,Math.min(3.4,s*.29)/(1-Math.cos(w/2))),z=y*S,v=Math.max(3,Math.ceil(w/.063));if(y<a+3.2||v>i.left||t?.some(([A,E])=>A<c+z&&E>c-z)){r.push(o);continue}const x=u/g,k=h/g,F=Math.sign(M),j=f-x*z,D=d-k*z;r.push([j,D]);for(let A=1;A<v;A++){const E=w*A/v,V=y*Math.sin(E),O=F*y*(1-Math.cos(E));r.push([j+x*V-k*O,D+k*V+x*O])}r.push([f+z*p/b,d+z*m/b]),i.left-=v}return r.push(n.at(-1)),r.length===n.length?e:{...e,points:r}}function Ho(e){const t=new Map,i=ao(e.roads,t),n={left:640},s=new Map,a=e.roads.map(c=>{const l=_i(c,t.get(c),n);return l!==c&&s.set(c,l),l});if(!s.size)return{visual:e,junctions:i};const r={...e,roads:a};return e.full&&(r.full={...e.full,roads:e.full.roads.map(c=>s.get(c)||c)}),{visual:r,junctions:ao(a)}}const ut=1024,gn=ut/2;let io;function Di(){const e=new Uint8Array(ut*ut*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let a=function(c,l,o,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*o)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*o)+Math.abs(h*f)),b=1/(o*o),M=1/(f*f);for(let w=Math.max(4,Math.floor(l)-g);w<=Math.min(gn-5,l+g);w++){const S=w-l;for(let y=Math.max(4,Math.floor(c)-m);y<=Math.min(gn-5,c+m);y++){const z=y-c,v=h*z+p*S,x=h*S-p*z;if(v*v*b+x*x*M>1)continue;const k=(s+w*ut+y)*4;u&&w>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},r=function(c,l,o,f,d,u){const h=Math.cos(o)*f,p=Math.sin(o)*f;if(a(c+h*.5,l+p*.5,f*.56,d,o,0),c+=h,l+=p,u>0){const m=(i()-.5)*.52+(Math.PI/2-o)*.28;for(let g=-1;g<=1;g++){const b=o+m+g*(.48+i()*.6),M=g===0?.75+i()*.12:.55+i()*.24;r(c-g*g*h*.19,l-g*g*p*.19,b,f*M,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*l;for(let g=0;g<(u?9:19);g++){const b=i()*6.283,M=Math.sqrt(i())*(u?16:27),w=3+i()*5;a(c+Math.cos(b)*M,l+Math.sin(b)*M,w,w*(.32+.29*i()),b+i()*.8,m*(.6+i()*.76))}}};const s=gn*((n&1)+(n>>1)*ut);r(256,6,1.57+(i()-.5)*.2,115,6,5);for(const c of[-1,1])r(256,56,1.57+c*(.64+.34*i()),85+i()*15,4,4)}return e}function Ko(){io??=Di();const e=new Ct(io,ut,ut);return e.generateMipmaps=!0,e.minFilter=pt,e.magFilter=mt,e.needsUpdate=!0,e}const Wt=new we(6640192),so=[6454582,8426309,5467701,6193214,3628611].map(e=>new we(e)),xn=2*Math.PI,Pn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Fn(e,t,i,n,s,a,r,c=0){const{pos:l,rgb:o,norm:f,uv:d,index:u}=e;let h=1021+((s+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*so.length),g=so[m],b=m===4&&p()>.32,M=n*(b?3.56:2.83+.85*p()),w=a+xn*p();e.shadows.push({x:t,z:i,r:n,h:M,evergreen:b});function S(v,x,k,F,j,D,A,E,V,O,H){return l.push(t+v,c+x,i+k),f.push(F,j,D),o.push(A.r*E,A.g*E,A.b*E),d.push(V,O,H),l.length/3-1}function y(v){u.push(v,v+1,v+2,v+2,v+3,v)}const z=l.length/3;for(let v=0;v<6;v++){const x=w+v*xn/6,k=Math.cos(x),F=Math.sin(x);S(.074*n*k,0,.074*n*F,k,0,F,Wt,.58,v,0,-1),S(.022*n*k,M*.69,.022*n*F,k,0,F,Wt,.93,v,M*.69,-1);const j=z+v*2,D=z+(v+1)%6*2;u.push(j,j+1,D,j+1,D+1,D)}for(let v=0;v<10;v++){const x=w+2.39996*v,k=Math.cos(x),F=Math.sin(x),j=v/9,D=M*(.245+.21*j),A=b?.72*(1-j)+.075:.72*(1-j)+.13*p(),E=n*Math.sqrt(1-A*A)*(b?.66:.92),V=M*(.7+.31*j+.19*(p()-.5)),O=n*A;if(v<5){const re=l.length/3;for(let oe=0;oe<3;oe++){const he=x+xn*oe/3,pe=Math.cos(he),me=Math.sin(he);S(n*.044*pe,D,n*.044*me,pe,0,me,Wt,.74,oe,D,-1)}S(k*O*.74,D+(V-D)*.74,F*O*.74,k,0,F,Wt,.78,1,V,-1),u.push(re,re+1,re+3,re+1,re+2,re+3,re+2,re,re+3)}const H=Math.floor(p()*4),Y=(r?.79:1)*(.69+.41*p());y(l.length/3);for(const[re,oe]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=k*O*oe-F*E*re,pe=F*O*oe+k*E*re,me=(H%2+.5+.496*re)*.5,L=(Math.floor(H/2)+.004+.992*oe)*.5;S(he,D+(V-D)*oe,pe,k*.87-F*re,-.19+oe,F*.87+k*re,g,Y*(.27+.89*oe+.19*j),me,L,b?1:0)}}}function _n(e,t,i,n){if(!i.pos.length)return;const s=new ct;for(const[l,o]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))s.setAttribute(l,new qe(o,3));s.setIndex(i.index);const a=new dt({side:Pt,vertexColors:!0}),r=Ko();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:n},l.uniforms.sprays={value:r},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new it(s,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}const Ii={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ei=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),Bi=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function Ni(e){const t=e.roadClass==="track",i=Bi.has(e.roadClass),n=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[s,a]=Ii[Ei.get(e.surface)||(n?"loose":"plain")],r=s>=3,c=e.lanes,l=!r&&!i&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,o=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new we(a);s===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=r||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new we(8948104);return{paving:f,curb:u,margin:d,info:[s,l,o,i?2:t?1:0]}}function Ui(){const e=[];return{startRoad(t,i){const n=Ni(t);return e.push({first:i,info:n.info}),n},bindRoads(t){const i=t.attributes.position.count,n=new Uint8Array(i*4);for(let s=0;s<e.length;s++){const{first:a,info:r}=e[s],c=e[s+1]?.first??i;for(let l=a;l<c;l++)n.set(r,l*4)}t.setAttribute("roadInfo",new Co(n,4)),e.length=0}}}const Ri=`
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
`,Ti=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Li=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Vi(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=Ti.filter(o=>o[1].test(t));if(i.length!==1)return;const[n,,s,a,r,c,l]=i[0];return{id:n,shell:s,accent:a,roof:r,stripe:c,signHeight:l,rise:1,...Li.get(t)}}function sn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Gi(e,t,i){const n=new Map;for(let s=0,a=e.length-1;s<e.length;a=s++){const[r,c]=e[a],l=e[s][0]-r,o=e[s][1]-c,f=Math.hypot(l,o),d=sn(f);if(d<6||d>=16||Math.abs(l*t+o*i)>=f*.4)continue;const u=Math.sign(l*i-o*t),h=u*((r+l*.5)*t+(c+o*.5)*i)+f*.35;(!n.has(u)||n.get(u).score<h)&&n.set(u,{score:h,i:s})}return new Set([...n.values()].map(s=>s.i))}const Oi=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Wi=[8424592,9606806,7572872,8750981,9605258],ft=e=>e-Math.floor(e),ro=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Dn=1e-9,$o=e=>e>=17-Dn;function qi(e,t,i,n,s,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!$o(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,c=-1/0,l=1/0,o=-1/0;for(const[u,h]of e){const p=u*s+h*a,m=h*s-u*a;r=Math.min(r,p),c=Math.max(c,p),l=Math.min(l,m),o=Math.max(o,m)}const f=c-r,d=o-l;return d>=8-Dn&&n>=f*.85-Dn&&Math.abs(Vn(e))>=1.8*f*d?n:0}function Xi(e,t,i){let n=1/0,s=1/0,a=0,r=1,c=0;for(let g=0,b=e.length-1;g<e.length;b=g++){const[M,w]=e[g],S=M-e[b][0],y=w-e[b][1];n=Math.min(n,M),s=Math.min(s,w);const z=Math.hypot(S,y);if(!z||z<a)continue;const v=S<0||S===0&&y<0?-1:1,x=S*v/z,k=y*v/z;(z>a||x>r||x===r&&k>c)&&(a=z,r=x||0,c=k||0)}const l=ft(Math.sin(Math.round(n*10)*.73+Math.round(s*10)*.31+t*1.7)*4573.49),o=ft(l*23.37),f=qi(e,i,t,a,r,c),d=i?.residential?5:f?4:i?.floors?1:t<10&&$o(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,u=Math.floor(ft(l*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:Wi[Math.floor(ft(l*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*ft(l*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const y of i.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const b=Vi(i.sign);if(b)return{kind:d,seed:ft(g*.61803398875),pitch:3.8,levels:m,ux:r,uy:c,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[M,w,S]=ro[g%ro.length];return{kind:d,seed:ft(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:M,accent:w,ux:r,uy:c}}return i?.levels?{kind:d,seed:l,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:c}:{kind:d,seed:l,pitch:p,levels:m,roof:h,shell:Oi[d-1][u],ux:r,uy:c,hall:f}}const Hi=`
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
`,Ki=`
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
`;function $i(){const e={value:0},t={value:0},i={value:0},n={value:0},s=c=>{const l=new Fo({vertexColors:!0,side:Pt,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?Ri:Hi)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Ki}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=s(!0),r=s(!1);return{road:a,wall:r,...Ui(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function Yo(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,n=320,s=document.createElement("canvas");s.width=s.height=i;const a=s.getContext("2d");if(!a)return null;const r=new Tn(s),c=new Po({map:r,transparent:!0,depthWrite:!1,color:924456}),l=new it(new jt(n,n),c);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let o="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,b,M]=p?.dir||[.42,.76,-.35],w=-g/Math.max(b,.26),S=-M/Math.max(b,.26),y=[w.toFixed(2),S.toFixed(2),h,u,m].join("/");if(y!==o){o=y,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/n,0,0,i/n,i/2,i/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:v,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=w*v,F=S*v;for(let j=0,D=z.length-1;j<z.length;D=j++){const[A,E]=z[D],[V,O]=z[j];(V-A)*F-(O-E)*k<=0||(a.moveTo(A,E),a.lineTo(V,O),a.lineTo(V+k,O+F),a.lineTo(A+k,E+F),a.closePath())}}a.fill();for(const{x:z,z:v,r:x,h:k,evergreen:F}of t){const j=w*k*.66,D=S*k*.66;if(!(Math.abs(z)>n/2+30||Math.abs(v)>n/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,v,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let A=0;A<5;A++){const E=A*2.4+z,V=A?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+V*Math.cos(E),v+D*(.83+.09*A)+V*Math.sin(E),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:v}of e)if(v?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of z)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}r.needsUpdate=!0}}return{mesh:l,paint:d,refresh(){f&&(o="",d(...f))},dispose(){l.geometry.dispose(),c.dispose(),r.dispose()}}}const Ze=256;let lo;function Yi(){const e=new Uint8Array(Ze*Ze*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+i()*19,e[n+1]=i()*255,e[n+2]=90+i()*90,e[n+3]=255;for(let n=0;n<540;n++){const s=i()*Ze,a=i()*Ze,r=4+i()*9,c=115+i()*112,l=40+155*i();for(let o=Math.floor(a-r);o<=a+r;o++)for(let f=Math.floor(s-r);f<=s+r;f++){const d=(f-s)/r,u=(o-a)/r,h=d*d+u*u;if(h>.9+i()*.19)continue;const p=4*((o+Ze)%Ze*Ze+(f+Ze)%Ze),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+i()*.25);e[p]=Math.min(255,m),e[p+2]=l}}return e}function Zo(){lo??=Yi();const e=new Ct(lo,Ze,Ze);return e.wrapS=e.wrapT=Tt,e.generateMipmaps=!0,e.minFilter=pt,e.magFilter=mt,e.needsUpdate=!0,e}const co={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Jo(e,t){const i=new Oe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(co[a]||co.summer),r==="snow"?i.lerp(new Oe(1.6,1.3,1.55),.64):r==="rain"&&i.multiplyScalar(.83)},!t)return i;const n=Zo(),s=t.material;return s.addEventListener("dispose",()=>n.dispose()),s.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Qo=1520,Je=1024,Et=Je/Qo,vn=new WeakMap;function Zi(e){const t=new Uint8Array(Je*Je);let i=18e5;for(const{points:n,width:s}of e){const a=Math.min(18,Math.max(.65,s*Et*.5));for(let r=1;r<n.length;r++){let[c,l]=n[r-1],[o,f]=n[r];const d=Math.abs(o-c)<Math.abs(f-l);d&&([c,l]=[l,c],[o,f]=[f,o]),c>o&&([c,l,o,f]=[o,f,c,l]);const u=(o-c)*Et,h=(f-l)*Et;if(!(u>0))continue;const p=u*u+h*h;c=c*Et+(Je-1)/2,l=l*Et+(Je-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(Je-1,c+u+a+1);for(let b=m;b<=g;b++){const M=l+h*Math.min(1,Math.max(0,(b-c)/u)),w=(a+1)*1.415,S=Math.max(0,Math.ceil(M-w)),y=Math.min(Je-1,M+w);for(let z=S;z<=y;z++){if(--i<0)return null;const v=Math.max(0,Math.min(1,((b-c)*u+(z-l)*h)/p)),x=Math.sqrt((b-c-u*v)**2+(z-l-h*v)**2),k=d?b*Je+z:z*Je+b;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Ji(e){if(!e?.length)return null;vn.has(e)||vn.set(e,Zi(e));const t=vn.get(e);if(!t)return null;const i=new Ct(t,Je,Je,_o);return i.generateMipmaps=!0,i.minFilter=pt,i.magFilter=mt,i.needsUpdate=!0,i}function Qi(e,{data:t,bearing:i=180,offset:n=[0,0]}){const s=e.attributes.position,a=new Uint8Array(s.count*3),r=i*Math.PI/180,c=Math.cos(r),l=Math.sin(r),o=t?.coverGrid;if(o)for(let f=0;f<s.count;f++){const d=s.getX(f),u=s.getY(f),h=n[0]+d*c+u*l,p=n[1]-d*l+u*c;a[3*f]=Math.round(zt(o,h,p)*255),a[3*f+1]=Math.round(zt(o,h,p,"field")*255),a[3*f+2]=Math.round(zt(o,h,p,"grass")*255)}e.setAttribute("siteCover",new Ft(a,3,!0))}function es(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const s=t.count/n;for(let a=0;a<t.count;a++){const r=Math.floor(a/n),c=a%n,l=t.getZ(a),o=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const b=u*(m===0?1:m===1?3:8),M=a+b*n,w=a+b;r+b>=0&&r+b<s&&(h=Math.max(h,(t.getZ(M)-l)/Math.abs(t.getX(M)-o))),c+b>=0&&c+b<n&&(p=Math.max(p,(t.getZ(w)-l)/Math.abs(t.getY(w)-f)))}d+=Math.min(1,h)+Math.min(1,p)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Ft(i,1,!0))}const fo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},uo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},ts=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,ns=`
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
    float street=texture2D(siteRoad,en/${Qo}.+.5).r;
    float tail=smoothstep(${nt-12}.,${nt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ta}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*La).toFixed(3)};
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
`;function os(e,{w:t,d:i,grain:n,data:s,geometry:a,shore:r,weather:c="clear",season:l="summer",night:o,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();es(a);const g=Ji(s?.distantRoads),b=Zo(),M=u*Math.PI/180,w=new Float32Array([Math.cos(M),Math.sin(M),...h]),S=k=>{const F=new we(k);return c==="snow"&&F.lerp(new we(14937070),.81),c==="rain"&&F.multiplyScalar(.62),o&&F.multiply(new we(3687519)),{value:F}},[y,z,v,x]=(fo[l]||fo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){p.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:r||null},siteSand:S(14929832),siteGrid:{value:w},siteFoliage:{value:b},siteNoise:{value:n},sitePad:{value:new Rt(t/2,i/2)},siteSunDir:d||{value:new Oe(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:v,siteSoil:x,siteHaze:{value:new we(To(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:uo[c]??uo.clear}}),k.vertexShader=ts+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=ns+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),b.dispose(),m.dispose()}}const At=480,ho=32;function ea(e,t){const i=[0];for(let n=t;n<e&&n<=At;n+=t)i.push(n);for(let n=At+ho;n<e&&n<=2080;n+=ho)i.push(n);return i.push(e),[...i.slice(1).reverse().map(n=>-n),...i]}function po(e,t,i,n){if(!e?.length)return null;const s=ea(2112,n),a=s.length,r=new Uint8Array(a*a),c=l=>{let o=0,f=a-1;for(;f-o>1;){const d=o+f>>1;s[d]<=l?o=d:f=d}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const f of[l.points,...l.holes||[]]){if(!f?.length)continue;let[d,u]=ht(f.at(-1),i,t);for(const h of f){const[p,m]=ht(h,i,t),g=Math.min(u,m),b=Math.max(u,m),M=w=>u===m?d:d+(p-d)*(w-u)/(m-u);for(let w=c(g),S=c(b);w<=S;w++){const y=s[w];g<=y&&y<b&&o[w].push(M(y));const z=u===m?d:M(Math.max(g,y)),v=u===m?p:M(Math.min(b,s[w+1]));if(Math.max(z,v)<s[0]||Math.min(z,v)>s.at(-1)||g>s.at(-1)||b<s[0])continue;const x=c(Math.min(z,v)),k=c(Math.max(z,v))+1;for(let F=x;F<=k;F++)r[w*a+F]=r[(w+1)*a+F]=1}d=p,u=m}}o.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)s[m]>=f[u-1]&&s[m]<=f[u]&&(r[d*a+m]=1)}})}return(l,o)=>!!r[c(o)*a+c(l)]}function as(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,i,i);const s=n.getImageData(0,0,i,i).data;return(a,r)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),l=Math.floor((e.north-r)*i/(e.north-e.south));if(c<0||c>=i||l<0||l>=i)return!1;const o=4*(c+l*i),f=s[o],d=s[o+1],u=s[o+2];return s[o+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function is(e,t){const i=new Map,n=r=>Math.floor(r/48);function s(r,c=0,l=!1){if(!r.points?.length)return;let o=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of r.points)o=Math.min(o,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:r,radius:c,road:l};for(let m=n(Math.max(o-h,e[0]-t));m<=n(Math.min(d+h,e[0]+t));m++)for(let g=n(Math.max(f-h,e[1]-t));g<=n(Math.min(u+h,e[1]+t));g++){const b=m*1e4+g;i.has(b)||i.set(b,[]),i.get(b).push(p)}}return{add:s,blocked:(r,c)=>i.get(n(r[0])*1e4+n(r[1]))?.some(({item:l,radius:o,road:f})=>Ee(l,r,!f)<(o+c+.65)**2)}}function In(e,t=ua){const i=new dt({color:e,side:t});return i.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},i.customProgramCacheKey=()=>"horizon-vegetation-1",i}function ss(e){const t=In(16777215),i=t.onBeforeCompile,n=Ko();return t.addEventListener("dispose",()=>n.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=s=>{i(s),s.uniforms.crowns={value:n},e&&(s.uniforms.canopyRange={value:e},s.fragmentShader=`uniform float canopyRange;
`+s.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)").replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.45*metres/canopyRange));
          #endif`)),s.vertexShader=`varying vec4 crownUV;
`+s.vertexShader.replace("#include <project_vertex>",`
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
    `),s.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+s.fragmentShader.replace("#include <color_fragment>",`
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function rs({data:e,terrain:t,level:i,bearing:n=180,offset:s=[0,0],w:a=0,d:r=0,atlas:c,renderer:l,season:o,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||l?.capabilities?.maxTextureSize<1024)return null;const u=d>0||l?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(R=>R.kind==="wood"&&R.points?.length),b=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=i?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:w,blocked:S}=is(s,M?1800:601);for(const R of b)w(R);for(const R of[...m,...e.distantBeach||[],...t?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&w(R,3);for(const R of p)w(R,(R.width||5)/2,!0);const y=R=>ht(R,n,s),z=([R,_])=>Math.hypot(R-s[0],_-s[1]),v=(R,_,W=600)=>{if(z(R)<140+_||z(R)>W-_||Gn(e,R)||S(R,_))return;const[$,N]=y(R);if(Math.abs($)<a/2+_+15&&Math.abs(N)<r/2+_+15)return;const q=i?.($,N)??0;if(Number.isFinite(q))return[$,q,N]},x=new _t,k=[],F=[],j=[],D=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,r/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let A=419;const E=()=>(A=A*16807%2147483647)/2147483647,V=as(c?.far),O=o==="winter"?[6446930,5265740,5526856]:o==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],H=u?245:680,Y=(R,_)=>zt(e.coverGrid,R,_)>.52||V?.(R,_)||Math.max(Math.abs(R),Math.abs(_))<225&&g.some(W=>Ee(W,[R,_],!0)===0);function re(R){if(D.length>=H)return;const _=2.05+E()*1.9,W=v(R,_);if(!W||D.some(T=>(R[0]-T[0])**2+(R[1]-T[1])**2<9))return;D.push(R);const[$,N,q]=W,ee=_*(2.3+E()*1.45),C=E()*Math.PI*2,B=new we(O[Math.floor(E()*O.length)]).multiplyScalar(.8+E()*.34);k.push([$,N+ee*.52,q,_*2,ee,1,C,B]),F.push([$,N+ee*.17-.3,q,.2,ee*.35+.6,.2,C,5327169])}if(M&&(V||e.coverGrid?.length)){const R=u?72:144;for(let _=0;_<R;_++){const W=_*2*Math.PI/R,$=Math.cos(W),N=Math.sin(W);let q=-1/0,ee;for(let B=210;B<1740;B+=u?80:48){const T=[s[0]+B*$,s[1]+B*N];if(!Y(...T))continue;const te=v(T,6,1800);if(!te)continue;const Z=(te[1]+10)/B;Z>q&&(q=Z,ee=T)}if(!ee)continue;const C=u?3:4;for(let B=0;B<C;B++){const T=(B-(C-1)/2)*8,te=E()*9-4.5,Z=[ee[0]-N*T+$*te,ee[1]+$*T+N*te];if(!Y(...Z))continue;const ae=v(Z,6,1800);if(!ae)continue;const[ie,P,U]=ae,J=11+E()*10,X=new we(O[Math.floor(E()*O.length)]).multiplyScalar(.72+E()*.32);k.push([ie,P+J*.45,U,9+E()*3,J,1,0,X]),D.push(Z)}}}const oe=D.length;if(V||g.length||e.coverGrid?.length)for(let R=0;R<2300&&D.length<H;R++){const _=R*2.39996323,W=145+450*E(),$=s[0]+W*Math.cos(_),N=s[1]+W*Math.sin(_);if(!Y($,N))continue;const q=3+Math.floor(7*E());for(let ee=0;ee<q;ee++){const C=$+E()*34-17,B=N+E()*24-12;Y(C,B)&&re([C,B])}}for(const R of p){if(j.length>=(u?28:70))break;const _=R.width||5;if(R.bridge||R.tunnel||["motorway","trunk","path"].includes(R.roadClass)||_<3||_>17||!R.points?.length)continue;let W=18+E()*16;for(let $=1;$<R.points.length;$++){const[N,q]=R.points[$-1],ee=R.points[$][0]-N,C=R.points[$][1]-q,B=Math.hypot(ee,C);if(B>0&&B<3e3){for(;W<B&&!(j.length>=(u?28:70));W+=37+E()*8){const T=_/2+2.35,te=[N+(W*ee-T*C)/B,q+(W*C+T*ee)/B],Z=v(te,1.23);if(!Z||j.some(X=>Math.hypot(X[0]-te[0],X[1]-te[1])<28))continue;j.push(te);const[ae,ie,P]=Z,U=10+E()*1.8,J=Math.PI/2-Math.atan2(C,ee)-n*Math.PI/180;F.push([ae,ie+U*.5-.35,P,.34,U+.7,.34,J,7960171],[ae,ie+U-.6,P,2.3,.22,.22,J,5262920])}W-=B}}}function he(R,_){R.name=_,R.userData.siteBackdrop=R.userData.__noGtao=!0,R.onBeforeRender=(W,$,N)=>{R.geometry.setDrawRange(0,N.matrixWorld.elements[13]>=56?0:1/0)},x.add(R)}function pe(R,_,W,$=In(16777215)){const N=new kt(_,$,R.length),q=new Ln,ee=new we;R.forEach(([C,B,T,te,Z,ae,ie,P],U)=>{q.position.set(C,B,T),q.scale.set(te,Z,ae),q.rotation.y=ie,q.updateMatrix(),N.setMatrixAt(U,q.matrix),N.setColorAt(U,ee.set(P))}),he(N,W)}const me={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&pe(k,new jt,"원경 수관",ss(M?me[f]??me.clear:0)),F.length&&pe(F,new Do,"원경 줄기와 전주");const L=new Set([...e.buildings||[],...e.extra||[],...i?.connected?e.distantBuildings||[]:[]]),ce=[];for(const R of b){if(ce.length>(u?3500:9600))break;if(L.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(q=>z(q)<140||z(q)>600))continue;const _=Vt(R,y,96);if(!_)continue;const W=_.rings.flat(),$=W.map(([q,ee])=>i?.(q,ee)??0),N=$.reduce((q,ee)=>q+ee,0)/$.length+Number(R.height);if(!(!Number.isFinite(N)||Math.max(...$)>=N)){for(const q of _.faces)for(const ee of q)ce.push(W[ee][0],N,W[ee][1]);for(const q of _.rings)for(let ee=0;ee<q.length;ee++){const[C,B]=q[ee],[T,te]=q.at(ee-1),Z=Math.min(i?.(C,B)??0,i?.(T,te)??0)-.5;ce.push(C,Z,B,C,N,B,T,N,te,C,Z,B,T,N,te,T,Z,te)}L.add(R)}}if(ce.length){const R=new ct;R.setAttribute("position",new qe(ce,3)),R.computeVertexNormals(),he(new it(R,In(10328718,Pt)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:D.length,poles:j.length,ridgeTrees:oe},{group:x,dispose(){x.removeFromParent();for(const R of x.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();x.clear()}}):null}function ls(e,t,i){const n=e.indexOf(0),s=t.indexOf(0),a=t.length;let r,c;const l={minimum:-1/0,ground:0};return(o,f)=>{if(o===r&&f===c||(r=o,c=f,l.minimum=-1/0,l.ground=0,n<0||s<0||!Number.isFinite(o)||!Number.isFinite(f)))return l;const d=o<0?-1:1,u=f<0?-1:1;let h=n-(o<0?1:0),p=s-(f<0?1:0),m=0;function g(b,M){l.minimum=Math.max(l.minimum,(M-.2)/b+1.7),b===1&&(l.ground=M)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const b=o===0?1/0:e[o>0?h+1:h]/o,M=f===0?1/0:t[f>0?p+1:p]/f,w=Math.min(b,M,1),S=e[h+1]-e[h],y=t[p+1]-t[p],z=h*a+p,v=i.getZ(z),x=i.getZ(z+a+1),k=o/S-f/y;if(k!==0){const A=(e[h]/S-t[p]/y)/k;A>m&&A<w&&g(A,v+(x-v)*(o*A-e[h])/S)}const F=(o*w-e[h])/S,j=(f*w-t[p])/y,D=i.getZ(z+(F>j?a:1));if(g(w,v*(1-Math.max(F,j))+D*Math.abs(F-j)+x*Math.min(F,j)),w===1)break;b<=M&&(h+=d),M<=b&&(p+=u),m=w}return l}}const Pe=16,Bt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function cs({terrain:e,bearing:t=180,offset:i=[0,0],w:n,d:s,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const l=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let z=1/0,v=1/0,x=-1/0,k=-1/0;for(const[F,j]of y.points)z=Math.min(z,F),x=Math.max(x,F),k=Math.max(k,j),v=Math.min(v,j);return{a:y,l:z-44,b:v-44,r:x+44,t:k+44}}),o=t*Math.PI/180,f=Math.cos(o),d=Math.sin(o),u=r?At/Pe:16,h=2*u+1,p=new Float32Array(h*h),m=r?po(e.coast,i,t,Pe):null,g=r&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,b=po(g,i,t,Pe);let M=0;function w(y,z){const v=Math.hypot(y,z);if(v>=2064||m?.(y,z))return 0;const x=i[0]-y*f-z*d,k=i[1]+y*d-z*f,F=Math.max(Math.abs(y)-n/2,Math.abs(z)-s/2);let j=Bt((F-Pe)/32);if(r&&(j*=Bt((2064-v)/220)),b?.(y,z)&&(j*=.12),r||(j*=Bt((243-v)/55)*Bt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!j)return 0;for(const{a:O,l:H,b:Y,r:re,t:oe}of l){if(x<H||x>re||k<Y||k>oe)continue;const he=Math.sqrt(Ee(O,[x,k],!0));if(j=Math.min(j,Bt((he-23)/21)),j===0)break}if(!j)return 0;const D=v>2e3?2e3/v:1,A=i[0]+(x-i[0])*D,E=i[1]+(k-i[1])*D,V=e.edgeWeight?.(A,E)??1;return V?((e.surfaceElevation??e.elevation)(A,E)-c)*V*j:0}for(let y=-u;y<=u;y++)for(let z=-u;z<=u;z++){const v=w(y*Pe,z*Pe);if(!Number.isFinite(v))return null;p[(y+u)*h+z+u]=v,M=Math.max(M,Math.abs(v))}if(!r&&M<.25)return null;function S(y,z){if(r&&Math.max(Math.abs(y),Math.abs(z))>=At){const E=w(y,z);return Number.isFinite(E)?E:0}const v=y/Pe+u,x=z/Pe+u,k=Math.floor(v),F=Math.floor(x);if(k<0||k>=h-1||F<0||F>=h-1)return 0;const j=v-k,D=x-F,A=k*h+F;return(1-Math.max(j,D))*p[A]+Math.min(j,D)*p[A+h+1]+(j>D?(j-D)*p[A+h]:(D-j)*p[A+1])}return r&&(S.connected=!0),S}function fs(e,t,i,n,s){let a=Math.min(e(t,i),e(n,s));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(n),Math.abs(s))>=At&&(a=Math.min(a,e((t+n)/2,(i+s)/2)));for(let r=0;r<3;r++){const c=r===0?t:r===1?i:t-i,l=r===0?n:r===1?s:n-s,o=Math.max(c,l);for(let f=(Math.floor(Math.min(c,l)/Pe)+1)*Pe;f<o;f+=Pe){const d=(f-c)/(l-c);a=Math.min(a,e(t+(n-t)*d,i+(s-i)*d))}}return a}function En(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=i.map(()=>[]),s=e.attributes.position,a=l=>i.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),r=l=>{let o=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,o++)n[f].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function c(l,o){if(o===3){for(let M=2;M<l.length;M++)r(l[0]),r(l[M-1]),r(l[M]);return}const f=M=>o===0?M[0]:o===1?M[2]:M[0]-M[2];let d=1/0,u=-1/0;for(const M of l)d=Math.min(d,f(M)),u=Math.max(u,f(M));const h=Math.round((d+u)/(2*Pe))*Pe;if(h<=d+1e-5||h>=u-1e-5)return c(l,o+1);const p=[],m=[];let g=l.at(-1),b=f(g)-h;for(const M of l){const w=f(M)-h;if(b*w<0){const S=b/(b-w),y=g.map((z,v)=>z+(M[v]-z)*S);p.push(y),m.push(y)}w<=0&&p.push(M),w>=0&&m.push(M),g=M,b=w}p.length>=3&&c(p,o),m.length>=3&&c(m,o)}for(let l=0;l<s.count;l+=3)c([a(l),a(l+1),a(l+2)],0);i.forEach(([l,o],f)=>e.setAttribute(l,new Ft(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function us(e){const t=e.attributes.position.array,i=e.index.array,n=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const r=3*i[a],c=3*i[a+1],l=3*i[a+2],o=t[l]-t[c],f=t[l+1]-t[c+1],d=t[l+2]-t[c+2],u=t[r]-t[c],h=t[r+1]-t[c+1],p=t[r+2]-t[c+2],m=f*p-d*h,g=d*u-o*p,b=o*h-f*u;for(let M=a;M<a+3;M++){const w=3*i[M];n[w]+=m,n[w+1]+=g,n[w+2]+=b}}for(let a=0;a<n.length;a+=3){const r=n[a],c=n[a+1],l=n[a+2],o=1/(Math.sqrt(r*r+c*c+l*l)||1);n[a]=r*o,n[a+1]=c*o,n[a+2]=l*o}const s=new Ft(n,3);s.needsUpdate=!0,e.setAttribute("normal",s)}function qn(e,t,i=!1,n=!1){const{width:s,height:a}=e.parameters,r=t.connected?At/Pe:16,c=b=>{if(t.connected)return ea(n?Math.max(b/2,2112):b/2,Pe);const M=[-b/2];for(let w=-r;w<=r;w++)Math.abs(w*Pe)<b/2&&M.push(w*Pe);return M.push(b/2),M},l=c(s),o=c(a),f=[],d=[],u=[],h=o.length;function p(b,M){const w=i?b:-b,S=-M,y=f.length/3;return f.push(w,S,t(b,M)),d.push(w/s+.5,S/a+.5),y}for(const b of l)for(const M of o)p(b,M);function m(b,M,w){i?u.push(b,w,M):u.push(b,M,w)}for(let b=0;b<l.length-1;b++)for(let M=0;M<h-1;M++){const w=b*h+M,S=w+h,y=w+h+1,z=w+1,v=l[b],x=o[M],k=l[b+1],F=o[M+1];if(k-v===Pe&&F-x===Pe||Math.max(Math.abs(v),Math.abs(x),Math.abs(k),Math.abs(F))>r*Pe){m(w,S,y),m(w,y,z);continue}const j=Pe*(Math.floor(v/Pe)-Math.floor(x/Pe));if(v-F>=j||k-x<=j){m(w,S,y),m(w,y,z);continue}const D=[[w,v,x],[S,k,x],[y,k,F],[z,v,F]],A=[],E=[];for(let V=0;V<4;V++){const[O,H,Y]=D[V],[,re,oe]=D[(V+1)%4],he=H-Y-j,pe=re-oe-j;if(he>=0&&A.push(O),he<=0&&E.push(O),he*pe<0){const me=p(H+(re-H)*he/(he-pe),Y+(oe-Y)*he/(he-pe));A.push(me),E.push(me)}}for(const V of[A,E])for(let O=2;O<V.length;O++)m(V[0],V[O-1],V[O])}const g=new ct;return g.setAttribute("position",new qe(f,3)),g.setAttribute("uv",new qe(d,2)),g.setIndex(u),us(g),g.parameters={...e.parameters},n&&!i&&(g.orbitSurface=ls(l,o,g.attributes.position)),g}function ds(e,t,i){if(!t)return;const n=new Map;function s(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const c=r.geometry,l=qn(c,t,!1,!!r.userData.reviewGround);let o;t.connected&&r.userData.reviewGround&&i?.grain&&r.material?.isMeshBasicMaterial&&(Qi(l,i),o=os(r,{...i,geometry:l})),n.set(r,{original:c,placed:l,reset:o}),r.geometry=l}const a=r=>s(r.child);return e.traverse(s),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:c,placed:l,reset:o}]of n)o?.(),r.geometry===l&&(r.geometry=c),l.dispose();n.clear()}}function mo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const n=i.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const s=n.getImageData(0,0,t,t).data;return(a,r)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),l=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(c>=0&&l>=0&&c<t&&l<t))return null;const o=4*(c+l*t),f=s[o],d=s[o+1],u=s[o+2];return s[o+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{i.width=i.height=0}}const Qt=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),bn=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(Qt),bt=135;function hs({data:e,terrain:t,level:i,bearing:n=180,offset:s=[0,0],w:a,d:r,atlas:c,renderer:l,season:o,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&r>0)||!s.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=ca(p),g=l?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const b=m===2||g<2048,M=b?38:90,w=b?6:12,S=b?28:64,y=P=>ht(P,n,s),z=i||f?.level||(()=>0),v=e.full||e,x=(e.roads||[]).filter(Qt),{visual:k}=Ho({...e,roads:x,full:e.full&&{...v,roads:v.roads||x}}),F=Wo(k,y,a,r,s),j=bn(v.buildings,e.buildings,e.extra),D=bn(v.land,e.land,e.distantBeach),A=D.filter(P=>P.kind==="wood"),E=D.filter(P=>P.kind==="field"),V=[],O=[],H=[],Y=[],re=[];function oe(P,U=0,J=!0,X=!1){let K=1/0,de=-1/0,fe=1/0,le=-1/0;for(const[ge,Me]of P.points)K=Math.min(K,ge),de=Math.max(de,ge),fe=Math.min(fe,Me),le=Math.max(le,Me);const[se,ye]=s;se<K-bt-U||se>de+bt+U||ye<fe-bt-U||ye>le+bt+U||V.push({row:P,l:K-U,r:de+U,b:fe-U,t:le+U,pad:U,closed:J,fence:X})}for(const P of[...j,...(e.distantBuildings||[]).filter(Qt)])oe(P,.45);for(const P of[...D,...(t?.coast||[]).filter(Qt)])(!P.kind||P.ocean||["water","beach"].includes(P.kind))&&oe(P,1);for(const P of bn(v.roads,k.roads,e.distantRoads))oe(P,(P.width||5)/2+.45,!1);for(const P of F)oe({points:[P.a,P.b]},P.width/2+.22,!1,P.kind==="fence");for(const P of e.gates||[])oe({points:[P]},2.5,!1);for(const P of e.gaps||[])oe({points:[[P.west,P.north],[P.east,P.north],[P.east,P.south],[P.west,P.south]]});f?.group?.traverse?.(P=>{for(const U of P.userData.treeShadows||[])O.push(U)});function he(P,U,J=!1){const[X,K]=P,[de,fe]=y(P);if(Math.hypot(de,fe)+U>bt||Math.max(Math.abs(X),Math.abs(K))+U>nt||Math.abs(de)<a/2+15+U&&Math.abs(fe)<r/2+15+U)return;for(const se of V){if(X+U<se.l||X-U>se.r||K+U<se.b||K-U>se.t||J&&se.fence)continue;if((se.row.points.length===1?(X-se.row.points[0][0])**2+(K-se.row.points[0][1])**2:Ee(se.row,P,se.closed))<=(se.pad+U)**2)return}if(O.some(se=>(se.x-de)**2+(se.z-fe)**2<(se.r+U+.28)**2))return;const le=z(de,fe);if(Number.isFinite(le)){for(const[se,ye]of[[U,0],[0,U],[-U,0],[0,-U]]){const ge=z(de+se,fe+ye);if(!Number.isFinite(ge)||Math.abs(ge-le)>U*.65+.1)return}return{x:de,y:le,z:fe,r:U}}}let pe=0;for(const P of F){if(P.kind!=="fence"||pe>=S)continue;const[U,J]=P.a,X=P.b[0]-U,K=P.b[1]-J,de=Math.hypot(X,K),fe=Math.ceil(de/2.5);for(let le=0;le<=fe&&pe<S;le++){const se=he([U+X*le/fe,J+K*le/fe],.12,!0);if(!se)continue;const{x:ye,y:ge,z:Me}=se;O.push(se),pe++,Y.push([ye,ge+.56,Me,.105,1.62,.105,0,6909545],[ye,ge+1.4,Me,.14,.07,.14,0,9738644])}}const me=(P,U)=>P[0]-U[0]||P[1]-U[1],L=k.roads.filter(P=>P.points.length>=2).map(P=>{const U=[];for(const J of P.points){const X=U.at(-1),K=U.at(-2);if(!(X&&!me(X,J))){if(K){const de=X[0]-K[0],fe=X[1]-K[1],le=J[0]-X[0],se=J[1]-X[1];de*le+fe*se>0&&Math.abs(de*se-fe*le)<1e-7&&Math.hypot(de+le,fe+se)<2e3&&U.pop()}U.push(J)}}return U.length===1&&U.push(U[0]),me(U[0],U.at(-1))>0&&U.reverse(),{...P,points:U}}).sort((P,U)=>me(P.points[0],U.points[0])||me(P.points.at(-1),U.points.at(-1))||P.width-U.width);for(const P of L){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!["minor","service","tertiary","secondary"].includes(P.roadClass)||!(P.width>=2&&P.width<=14)||H.length>=w)continue;let U=14;for(let J=1;J<P.points.length&&H.length<w;J++){const[X,K]=P.points[J-1],de=P.points[J][0]-X,fe=P.points[J][1]-K,le=Math.hypot(de,fe);if(le>0&&le<2e3){for(;U<le&&H.length<w;U+=34)if(!(U<4||U>le-4))for(const se of[1,-1]){const ye=se*(P.width/2+4.6),ge=he([X+(U*de-ye*fe)/le,K+(U*fe+ye*de)/le],1.24);if(!ge||H.some(Ie=>Math.hypot(Ie.x-ge.x,Ie.z-ge.z)<23))continue;const{x:Me,y:Be,z:be}=ge,Ce=8.65+.36*Math.sin(Me+be),De=-Math.atan2(fe,de)-n*Math.PI/180+Math.PI/2;O.push(ge),H.push(ge),Y.push([Me,Be+Ce/2-.3,be,.21,Ce+.6,.21,0,10328462],[Me,Be+Ce-.43,be,2.15,.13,.13,De,7169886]);for(const Ie of[-.91,-.49,.49,.91])Y.push([Me+Math.cos(De)*Ie,Be+Ce-.25,be-Math.sin(De)*Ie,.11,.24,.11,0,7831413]);break}U-=le}}}const ce=mo(c?.near),R=mo(c?.far),_=(P,U)=>ce?.(P,U)??R?.(P,U),W=(P,U)=>P.some(J=>Ee(J,U,!0)===0);let $=13791;const N=()=>($=$*16807%2147483647)/2147483647;function q(P,U){if(!(zt(e.coverGrid,...P,"field")>.4||E.some(J=>Ee(J,P,!0)<=U*U)))return he(P,U)}function ee(P){O.push(P);const{x:U,y:J,z:X,r:K}=P;re.push([U,J-.15,X,K,.48+K*(.55+.5*N()),K*(.72+.28*N()),N()*6.283,new we(.78+.42*N(),.8+.32*N(),.76+.38*N())])}const C=[];for(const P of L){if(P.bridge||P.tunnel||P.ramp||P.motorroad||!(P.width>=2&&P.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(P.roadClass))continue;const U=[];let J=6;for(let X=1;X<P.points.length;X++){const[K,de]=P.points[X-1],fe=P.points[X][0]-K,le=P.points[X][1]-de,se=Math.hypot(fe,le);if(se>0&&se<2e3){for(;J<se;J+=11){const ye=J;for(const ge of[-1,1]){const Me=ge*(P.width/2+3.1),Be=[K+(ye*fe-Me*le)/se,de+(ye*le+Me*fe)/se],be=Math.hypot(Be[0]-s[0],Be[1]-s[1]);be<bt&&U.push({p:Be,dist:be})}}J-=se}}U.sort((X,K)=>X.dist-K.dist||me(X.p,K.p)),U.forEach((X,K)=>C.push({...X,rank:K}))}for(const{p:P}of C.sort((U,J)=>U.rank-J.rank||U.dist-J.dist||me(U.p,J.p))){if(re.length>=(b?16:32))break;if(W(E,P))continue;const U=q(P,1.32+N()*1.15);!U||re.some(([J,,X])=>Math.hypot(U.x-J,U.z-X)<8)||ee(U)}const B=re.length;if(ce||R||A.length||e.coverGrid?.length)for(let P=0;P<(b?380:760)&&re.length<M;P++){const U=P*2.399963,J=16+116*Math.sqrt(N()),X=s[0]+J*Math.cos(U),K=s[1]+J*Math.sin(U),de=[X,K];if(zt(e.coverGrid,X,K)<.55&&!W(A,de)&&(!_(X,K)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,se])=>_(X+le,K+se)).length<3))continue;const fe=q(de,1.25+2.42*N());fe&&ee(fe)}if(!re.length&&!Y.length)return null;const T=new _t,te=new Ln,Z=new we;T.name="근경 식생·도로변 시설",T.userData.siteBackdrop=!0,T.userData.counts={trees:re.length,roadside:B,poles:H.length,posts:pe},T.position.set(a/2,0,r/2),T.scale.x=-1;function ae(P,U,J,X){const K=new kt(U,J,X.length);K.name=P,K.receiveShadow=!0,K.userData.siteBackdrop=K.userData.__noGtao=!0,X.forEach(([de,fe,le,se,ye,ge,Me,Be],be)=>{te.position.set(de,fe,le),te.scale.set(se,ye,ge),te.rotation.y=Me,te.updateMatrix(),K.setMatrixAt(be,te.matrix),K.setColorAt(be,Z.set(Be))}),T.add(K)}Y.length&&ae("도로변 전주·울타리 기둥",new Do,new dt,Y);let ie;if(re.length){const P=Jo(T,null);T.userData.applySeason({season:o});const U=[];for(let J=0;J<2&&J<re.length;J++){const X=Pn();Fn(X,0,0,.68,J?2:89,0,!1);for(let le=0;le<(J?4:6);le++){const se=le*2.4+J,ye=.38+.13*Math.sin(5*le+J),ge=X.pos.length;Fn(X,0,0,ye,21+le*3,se,!1,1.04+.23*Math.cos(le*3+J));for(let Me=ge;Me<X.pos.length;Me+=3){const Be=Math.min(1,Math.max(0,(X.pos[Me+1]-1.1)*1.6))*(.97-ye);X.pos[Me]+=Be*Math.cos(se),X.pos[Me+2]+=Be*Math.sin(se)}}let K=0;for(let le=1;le<X.pos.length;le+=3)K=Math.max(K,X.pos[le]);const de=re.filter((le,se)=>se%2===J);for(const[le,,se,ye,ge]of de)U.push({x:le,z:se,r:ye,h:K*ge});_n(T,"근경 수목",X,P);const fe=T.children.at(-1);T.remove(fe),ae(fe.name,fe.geometry,fe.material,de)}if(delete T.userData.treeShadows,l?.domElement&&(ie=Yo([],U)),ie){if(i){const J=ie.mesh.geometry;ie.mesh.geometry=qn(J,i,!0),J.dispose()}ie.mesh.name="근경 수목 그림자",ie.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,o),T.add(ie.mesh)}}return{group:T,dispose(){T.removeFromParent(),ie&&(T.remove(ie.mesh),ie.dispose(),ie=null);for(const P of T.children)P.dispose(),P.geometry.dispose(),P.material.dispose();T.clear()}}}const ps=["asphalt","concrete","soil","gravel","grass"];function ms(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function gs(e,t,i,n){return n<2048||i&&Math.min(e,t)<640?1024:2048}function xs(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const n=i.getImageData(0,0,32,32).data,s=[0,0,0,0,0];for(let a=0;a<n.length;a+=4)s[ms(...n.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,r)=>s[r]-s[a]).slice(0,2)]}async function vs(e,t,i,n){const s="./ground-pbr/"+e+"/"+ps[t]+"-"+i+".webp",a=await fetch(s,{mode:"same-origin",credentials:"omit",signal:n});if(!a.ok)throw Error("material");const r=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(n.aborted||r.width!==e||r.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(r,0,0),l.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{r.close()}}async function bs(e,t,i,n,s){const a=e*e*4,r=new Uint8Array(a*t.length);for(const[l,o]of t.entries())r.set(await vs(e,o,i,n),l*a);const c=new da(r,e,e,t.length);return c.wrapS=c.wrapT=Tt,c.generateMipmaps=!0,c.minFilter=pt,c.magFilter=mt,c.anisotropy=s,i==="color"&&(c.colorSpace=cn),c.needsUpdate=!0,c}function ys(e,t,i,n){const s=e.domElement,a=new AbortController,{signal:r}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Oe},scanReady:{value:0},scanLight:{value:new Oe(...n.dir).normalize()}};let l=!1,o=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=xs(t),h=e.capabilities.getMaxAnisotropy(),p=gs(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>bs(p,u,g,r,h)));if(o||r.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,s.dataset.groundDetail=String(p),i()}catch{o||(s.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){l||o||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(l=!0,s.dataset.groundDetail="loading",f())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),l&&delete s.dataset.groundDetail}}}const ws=`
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
`;async function Ms(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},n]=await Promise.all([fa(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const s=await n.arrayBuffer();if(e.aborted||s.byteLength!==1435119)return null;const{data:a,width:r,height:c,type:l}=new i().parse(s);if(r!==1024||c!==512||a.length!==4*r*c)return null;const o=new Ct(a,r,c,ha,l);return o.colorSpace=pa,o.wrapS=Tt,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=pt,o.magFilter=mt,o.needsUpdate=!0,new Lt({side:Io,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new we},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function go(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function ks({skyScene:e,renderer:t,wake:i}){const n=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),s=t?.domElement;let a=0,r=null,c=null,l=null,o=null,f,d=!1;function u(){a++,r&&n.material===c&&(n.material=r),r=null}function h(){s?.dataset?.aerial!=="active"&&u()}s?.addEventListener?.("neo-aerial",h);function p(){if(!l){const b=o=new AbortController;f=setTimeout(()=>b.abort(),12e3),l=Ms(b.signal).then(M=>M&&(d||b.signal.aborted)?(M.uniforms.skyHDR.value.dispose(),M.dispose(),null):c=M).catch(()=>null).finally(()=>clearTimeout(f))}return l}async function m(b,M=b){const w=r?.uniforms??n?.material?.uniforms,S=w?.night?.value||(w?.cover?.value??0)>.5;if(d||S||!n||s?.dataset?.aerial!=="active"||!go(b,M))return u(),!1;const y=++a,z=n.material,v=c||await p();if(!v||d||y!==a||s.dataset.aerial!=="active"||n.material!==z||!go(b,M))return!1;z!==v&&(r=z);const x=v.uniforms;return x.horizon.value.copy(r.uniforms?.horizon?.value??new we(12374749)),x.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),x.targetAlt.value=b.alt*Math.PI/180,n.material=v,i?.(),!0}function g(){d||(d=!0,u(),s?.removeEventListener?.("neo-aerial",h),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=l=o=null)}return{show:m,pause:u,dispose:g}}const xo=[60,80],Bn=`smoothstep(${xo[0]}.,${xo[1]}.,length(blendView))`,yn=new WeakMap;function ta(e){return yn.has(e)||yn.set(e,{value:0}),yn.get(e)}function vo(e,t=0){ta(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ss(e,t,i,n,s){const a=new Map;function r(l){const o=t?.__neoTexCache?.near,f=l?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!l.userData.siteBackdrop||a.has(l))return;const d=f.clone(),u=l.geometry.parameters,h=l.position,p=({position:m})=>new Oe((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(n?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ta(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(m.uniforms.yardKey={value:p(s[0])},m.uniforms.yardFill={value:p(s[1])},m.uniforms.yardRatio={value:new Rt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Bn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=d,a.set(l,()=>{l.material===d&&(l.material=f),d.dispose()})}for(const l of e.children)r(l);const c=l=>r(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of a.values())l();a.clear()}}const Nn=Math.PI/180,zs=2*Math.PI*6378137,js=Math.atan(Math.sinh(Math.PI))/Nn,As=19,Cs=(e,t)=>(e%t+t)%t,at=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Ps(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Fs(e,t,i){const{c:n,s}=e;return[-t*n+i*s,-t*s-i*n]}function na(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function _s(e,t){return na(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function oa(e,t,[i,n,s]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,n],[i+s,n],[i+s,n+s],[i,n+s]]}}function bo(e,t,i,n,s){const{x:a,y:r,n:c,step:l}=Ps(e,t),o=n/l,f=Math.floor(a-o),d=Math.ceil(a+o),u=Math.max(0,Math.floor(r-o)),h=Math.min(c,Math.ceil(r+o)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>s)return null;const g=(w,S)=>Fs(e,(w-a)*l,(r-S)*l),b=[];for(let w=u;w<h;w++)for(let S=f;S<d;S++){const y={z:t,x:Cs(S,c),y:w},z=[g(S,w),g(S+1,w),g(S+1,w+1),g(S,w+1)];b.push(oa({tile:y,col:S-f,row:w-u,inner:i,outer:n,corners:z},y,[0,0,1]))}const M={z:t,columns:p,rows:m,metresPerTile:l,west:(f-a)*l,north:(r-u)*l,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:b,bounds:M}}function Ds(e={}){const{origin:t,offset:i=[0,0],bearing:n=180,nearRadius:s=170,farRadius:a=920,farZoom:r=16,maxTiles:c=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(i)||i.length!==2||![l,o,n,s,a,...i].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>js||!(s>0&&a>s)||![16,17].includes(r)||!Number.isSafeInteger(c)||c<0)return at("invalid");const f=o*Nn,d=n%360*Nn,u=zs*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(l+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return at("extent");const p=bo(h,As,0,s,c);if(!p)return at("budget");const m=p.cells;for(let g=r;g>=16;g--){const b=bo(h,g,s,a,c-m.length);if(!b)continue;const M=b.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:s,farRadius:a,farZoom:g,near:m,far:M,nearGrid:p.bounds,farGrid:b.bounds,tiles:[...m,...M].map(w=>w.tile)}}return at("budget")}function Is(e,t){if(e?.mode!=="aerial")return at(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return at("incomplete");const n=[...e.near,...e.far],s=[];for(let a=0;a<n.length;a++){const r=n[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return at("missing");if(!na(r.tile,c.tile))return at("mismatch");const l=_s(r.tile,c.source);if(!l)return at("mismatch");s.push(oa(r,c.source,l))}return{...e,near:s.slice(0,e.near.length),far:s.slice(e.near.length)}}function Es(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Bs({z:e,x:t,y:i}){const n=Es(e);if(![t,i].every(s=>Number.isInteger(s)&&s>=0&&s<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const yt=({z:e,x:t,y:i})=>[e,i,t].join("/"),yo=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function un(e){try{e?.close()}catch{return!1}}async function Ns(e,t,i,n){const s=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=s?.headers?.get("Content-Type")||"";if(n.aborted||!s?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return s?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await s.blob();if(n.aborted||!(r?.size>=4096))return null;const c=await i(r,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(un(c),null):c}function Us(e,t,i){return new Promise(n=>{const s=new AbortController;let a=!1;function r(o){if(a){un(o);return}a=!0,clearTimeout(l),i.delete(c),n(o)}function c(){r(null),s.abort()}const l=setTimeout(c,t.timeoutMs);i.add(c),Ns(e,t.fetchImpl,t.decode,s.signal).then(r,()=>r(null))})}function Rs(e,t,i){i.users++;const n=e.z!==t.z,s=i.image.width/(n?2:1),a=i.image.height/(n?2:1);let r=!1;return{tile:e,source:t,sw:s,sh:a,sx:n?e.x%2*s:0,sy:n?e.y%2*a:0,get bitmap(){return r?null:i.image},release(){r||(r=!0,--i.users===0&&(un(i.image),i.image=null))}}}function Ts({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:s=4}={}){if(!Number.isInteger(s)||s<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:n},r=new Set;let c=0;function l(){for(;c<s&&r.size;){const u=r.values().next().value;r.delete(u),u()}}function o(u,h){return new Promise((p,m)=>{function g(){r.delete(b),p(null)}function b(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,l()})}r.add(b),h.add(g),l()})}async function f(u,{signal:h}={}){const p=Array.from(u,Bs),m=new Set,g=new Map,b=()=>{for(const y of m)y();m.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function w(y,z){if(!e||!t||h?.aborted)return null;let v;try{v=e({...y,path:yt(y)})}catch{return null}if(!v)return null;for(let x=0;x<z&&!h?.aborted;x++){const k=await Us(v,a,m);if(k)return{image:k,users:0}}return null}async function S(y,z){const v=[];for(const F of y){const j=yt(F);g.has(j)||(g.set(j,null),v.push(F))}let x=0;async function k(){for(;x<v.length&&!h?.aborted;){const F=v[x++],j=await o(()=>w(F,z),m);g.set(yt(F),j)}}await Promise.all(Array.from({length:Math.min(s,v.length)},k)),M()}M(),h?.addEventListener("abort",b,{once:!0});try{await S(p,2);const y=p.filter(v=>v.z>0&&!g.get(yt(v)));y.length&&await S(y.map(yo),1),M();const z=p.map(v=>{const x=g.get(yt(v))||!v.z?v:yo(v),k=g.get(yt(x));return k?Rs(v,x,k):null});return{tiles:z,release(){for(const v of z)v?.release()}}}finally{h?.removeEventListener("abort",b);for(const y of g.values())y&&!y.users&&un(y.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const aa="05588178-69B6-40BA-A74C-BB01AF78E554",Ls="https://junghakrok-prog.github.io";function Vs(e){if(!/^1[5-9]\/\d{1,6}\/\d{1,6}$/.test(e))return null;const[t,i,n]=e.split("/").map(Number);return n>=2**t||i>=2**t?null:"https://api.vworld.kr/req/wmts/1.0.0/"+aa+"/Satellite/"+e+".jpeg"}function Un(e,t=Date.now()){return!e||!aa||t>=Date.UTC(2026,11,18,9)&&t<Date.UTC(2026,11,18,21)?!1:e.origin===Ls||!1}function Gs({path:e}){return Un(globalThis.location)?Vs(e):null}const Os=Ts({urlFor:({path:e})=>Gs({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),wt=256;function qt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ws(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:i}}function wo(e,t,i,n,[s,a],r){const c=document.createElement("canvas");c.width=e.columns*wt,c.height=e.rows*wt;try{const l=c.getContext("2d");if(!l)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:b,sw:M,sh:w}=i[n+u];l.drawImage(m,g,b,M,w,h*wt,p*wt,wt,wt)}if(l.isContextLost?.())throw new Error("Aerial canvas lost");const o=new Tn(c);r.push(o),o.colorSpace=cn,o.flipY=!1;const f=e.west+s,d=e.north+a;return{texture:o,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(l){throw c.width=c.height=0,l}}async function qs({pin:e,offset:t=[0,0],bearing:i=180,signal:n}={}){if(qt(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const s=Ds({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(s.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:c}=Ws(n);let l,o=!1;try{l=await Os.loadTiles(s.tiles,{signal:n}),qt(n);const f=Is(s,l);if(f.mode!=="aerial")return null;const d=wo(f.nearGrid,f.near,l.tiles,0,a,r),u=wo(f.farGrid,f.far,l.tiles,f.near.length,a,r);return qt(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(qt(n),f?.name==="AbortError")throw f;return null}finally{l?.release(),o||c()}}const Mo=3;function Xs({radius:e=50,w:t,d:i,offset:n=[0,0],bearing:s=180}){if(![e,t,i,s,...n].every(Number.isFinite)||n.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=s*Math.PI/180;return{radius:e,inner:e-Mo,outer:e+Mo,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function Hs(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),n=i?e.near:e,s=i?e.far:e;for(const a of[n,s]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<s.west||n.east>s.east||n.north>s.north||n.south<s.south)throw Error("misaligned bounds");if(Math.min(t.east-s.west,s.east-t.east,t.north-s.south,s.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:s}}function Ks(e,{near:t,far:i}){const n=s=>new $n(s.west,s.north,1/(s.east-s.west),1/(s.south-s.north));return{blendCentre:{value:new Rt(e.x,e.z)},blendGrid:{value:new $n(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(i)},blendRange:{value:new Rt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function wn(e,t,i){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function $s(e,t,i){const n=e.clone(),s=t==="road"||t==="walk",a=!!i.scanReady&&["road","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,n.onBeforeCompile=function(r,c){if(e.onBeforeCompile.call(this,r,c),Object.assign(r.uniforms,i),r.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+wn(r.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){r.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+wn(r.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Bn});`);return}r.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?ws:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+wn(r.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${Bn};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     ${s?"if(photoWeight>=1.)discard;":""}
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
  `)},n}function Ys({ground:e,group:t,options:i,atlas:n,detail:s,verify:a}){const r=Xs(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Hs(n,r),l={...Ks(r,c),...s?.uniforms},o=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of o)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const b=$s(g,m,l);o.push({mesh:p,material:g,mat:b})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of o)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return s&&(e.onBeforeRender=function(p,m,g,...b){f?.call(this,p,m,g,...b),s.consider(g)}),{restore:u}}catch(p){throw u(),p}}function Zs(e,t,i){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const d=n.getError();if(d===n.NO_ERROR)break;if(f>=4||d!==n.INVALID_ENUM&&d!==n.INVALID_VALUE&&d!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const s=new ma(2,2),a=e.getRenderTarget(),r=e.debug,c=r.onShaderError,l=r.checkShaderErrors;let o=!0;try{return r.onShaderError=()=>{o=!1},r.checkShaderErrors=!0,e.setRenderTarget(s),e.render(t,i),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=l,r.onShaderError=c,s.dispose()}}function Xt(e=180){const n=Math.PI/180,s=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(s)*a,Math.sin(46.2*n),-Math.cos(s)*a]}}function Js(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Ht=new WeakMap;function Qs(e,t,i){let n=Ht.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),c=qs({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));n={key:t,controller:a,pending:c},Ht.set(e,n)}const s=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==s||Ht.get(e)!==n||(Ht.delete(e),n.controller.abort())}}}function er({scene:e,skyScene:t,camera:i,renderer:n,w:s,d:a},r,c){const l=n.domElement;let o,f,d,u,h,p=0;function m(S){!l?.dataset||l.dataset.aerial===S||(l.dataset.aerial=S,l.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,o?.release(),o=null}function b(){++p,vo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function M(){b(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=o;o=null,S&&queueMicrotask(S.release)}function w(S,y,z){const{pin:v,offset:x=[0,0],bearing:k=180,data:F}=S;if(!y||!F||!v||S.regional||!Un(globalThis.location)){M();return}if(d===S){m("fallback");return}d=null;const j=[v.latitude,v.longitude,...x].join("/"),D=++p;j!==o?.key&&(g(),o=Qs(l,j,{pin:v,offset:x,bearing:k})),m("loading"),o.pending.then(A=>{if(D===p){try{if(!A||!Un(globalThis.location)){d=S,g(),m("fallback");return}const E={w:s,d:a,bearing:k,offset:x,radius:Js(F)},V=!S.day||S.day==="now"?Xt(k):S.sun;h??=ys(n,A,c,V?.dir?V:Xt(k)),V?.dir&&h.uniforms.scanLight.value.set(...V.dir).normalize(),f={layer:Ys({ground:r,group:y.group,options:E,atlas:A,detail:h,verify:()=>Zs(n,e,i)}),layout:y};try{const H=rs({...S,w:s,d:a,level:y.level,atlas:A,renderer:n,sun:V});H&&(H.group.name="site-horizon-belt",e.add(H.group),f.horizon=H)}catch{f.horizon=null}try{f.nature=hs({...S,w:s,d:a,level:y.level,atlas:A,renderer:n,sun:V,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0),vo(e,E.radius),(!S.day||S.day==="now")&&z(Xt(k)),m("active"),u??=ks({skyScene:t,renderer:n,wake:c}),u.show(Xt(k),S).catch(()=>u?.pause())}catch{const E=!!f;M(),d=S,E&&z(S.sun),m("fallback")}c()}})}return{pause:b,show:w,dispose:M}}const Ut={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ko={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function tr(e,t){const i=new AbortController,{signal:n}=i,s={url:e,texture:null,dispose(){i.abort(),s.texture?.dispose(),s.texture?.image.close(),s.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const r=await a.blob();if(n.aborted)return;const c=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const l=new ba(c);l.flipY=!1,l.colorSpace=cn,l.wrapS=Tt,l.needsUpdate=!0,s.texture=l}).catch(()=>{}),s}const Mn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function nr(e){return()=>(e=e*16807%2147483647)/2147483647}function or(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new Ct(t,128,128,_o);return i.wrapS=i.wrapT=Tt,i.generateMipmaps=!0,i.magFilter=mt,i.minFilter=pt,i.needsUpdate=!0,i}const ia=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function ar({profile:e,weather:t,night:i,season:n,mapped:s,grain:a,haze:r,horizon:c,lightDir:l,join:o}){return new Lt({side:Io,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:l},sky:{value:i?new we(529970):new we(n.sky).lerp(r.value,e.clouds*.83)},autumn:{value:n===Ut.autumn},photoWeight:{value:s||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ia}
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
      }`})}function ir(e,t,i,n){const s=e.material,a=e.material=s.clone();return a.blending=xa,a.blendSrcAlpha=va,a.customProgramCacheKey=()=>s.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,c){s.onBeforeCompile.call(this,r,c),r.uniforms.siteJoin=t,r.uniforms.siteGrain=i,r.uniforms.siteSnow={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{s.map=a.map,e.material=s,a.dispose()}}function sr({w:e,d:t,h:i,size:n,weather:s,night:a,grain:r,haze:c,time:l}){const o=new it(new jt(n*14,n*14),new Lt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:c,time:l,height:{value:i},size:{value:n},halfSize:{value:new Rt(e/2,t/2)},snow:{value:s==="snow"},rain:{value:s==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ia}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function rr({size:e,w:t,d:i,h:n,weather:s,random:a,time:r,renderer:c,night:l}){const o=s==="snow",f=o?1:2,d=(c?.domElement?.width<850?1900:3900)*(o?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const b=g*f*3;u[b]=a()-.5,u[b+1]=a(),u[b+2]=a()-.5,o||u.copyWithin(b+3,b,b+3)}const h=new ct;h.setAttribute("position",new Ft(u,3));const p=new Lt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:o},night:{value:l},size:{value:e},room:{value:new Oe(t/2+.35,n+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=o?new ya(h,p):new wa(h,p);return m.name=o?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function lr(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const s=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+s*Math.cos(a)),c=Math.round(48+s*Math.sin(a)),l=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([l,l,l,255],((c+o)*96+r+f)*4)}const i=new Ct(t,96,96);return i.generateMipmaps=!0,i.magFilter=mt,i.minFilter=pt,i.needsUpdate=!0,i}function cr({group:e,w:t,d:i,size:n,season:s,random:a,weather:r},c,l){const o=Eo.clamp(n*.5,10,19)+6.5,f=s===Ut.winter;for(const d of[-1,0,1]){const u=new _t;u.name="site-trees",u.position.set(t/2+d*(t/2+o),0,d?i/2:i+o),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?i:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new kt(new Zn(.64,1,1,6),new dt({color:6508610}),p*9),g=new kt(new Zn(1,1,.085,16),new dt({color:r==="snow"?14213869:6577746}),p),b=new kt(new jt,new dt({map:l,alphaTest:.43,side:Pt}),p*99),M=new kt(new jt(5,5),new Lt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);M.renderOrder=2,u.add(m,g,b,M);const w=new Ln,S=new Oe(0,1,0),y=new we,z=(v,x,k,F)=>{const j=k.clone().sub(x);w.position.lerpVectors(x,k,.5),w.scale.set(F,j.length(),F),w.quaternion.setFromUnitVectors(S,j.normalize()),w.updateMatrix(),m.setMatrixAt(v,w.matrix)};for(let v=0;v<p;v++){const x=h*((v+.38+a()*.24)/p-.5),k=a()*3.1,F=3.9+a()*2.7,j=new Oe(x,0,k),D=s.leaves[(v+d+1)%s.leaves.length];w.position.set(x,.043,k),w.rotation.set(0,0,0),w.scale.set(.76,1,.76),w.updateMatrix(),g.setMatrixAt(v,w.matrix),w.position.y=.055,w.rotation.x=-Math.PI/2,w.scale.set(1,1,1),w.updateMatrix(),M.setMatrixAt(v,w.matrix),z(9*v,j,new Oe(x,F*.93,k),F*.018);for(let A=0;A<9;A++){const E=A*2.4+x,V=.45+A*.062,O=F*(f?(1-V)*.29:(1-V)*.41),H=new Oe(x+O*Math.cos(E),F*V,k+O*Math.sin(E));A<8&&z(9*v+A+1,new Oe(x,F*(V-.21),k),H,F*.006);for(let Y=0;Y<11;Y++){w.position.copy(H),w.position.x+=(a()-.5)*1.5,w.position.z+=(a()-.5)*1.5,w.position.y+=a()*.55,w.rotation.set((a()-.5)*2,Y*1.76,a()-.5);const re=F*(.19+a()*.13)*(f?1.3-V*.84:1);w.scale.set(re,re*(f?.75:1),1),w.updateMatrix();const oe=v*99+A*11+Y;b.setMatrixAt(oe,w.matrix),y.setHex(D).multiplyScalar(.69+a()*.46+V*.31),r==="snow"&&y.lerp(new we(15134450),Y%3===0?.47:.12),b.setColorAt(oe,y)}}}}}function fr({scene:e,skyScene:t,camera:i,renderer:n,w:s,d:a,h:r,sun:c,sunRoof:l}){const o=e.userData.__neoBounds?.topH||r||4,f=Math.max(s,a,o,8),d=t?.children.find(v=>v.isMesh&&v.geometry.type==="SphereGeometry"),u=e.children.find(v=>v.userData.reviewGround),h=u?.material,p=e.children.find(v=>v.material?.isShadowMaterial)?.material,m={value:0};let g=null,b=0,M=null;function w(){M?.dispose(),M=null}function S(){if(!g)return;const{group:v,sky:x,original:k,lights:F,grain:j,foliage:D}=g;e.remove(v),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:E,intensity:V}of F)A.color.copy(E),A.intensity=V;v.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),j.value.dispose(),D?.dispose(),g=null}function y(v){if(!g)return!1;const{animated:x,original:k,sky:F,sides:j}=g,D=M?.texture,A=D&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=D||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!D),i){const E=i.position,V=E.x-s/2,O=E.z-a/2,H=Math.hypot(V,E.y-o*.4,O);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(E.y)/(f*5.75))),n&&g.darkMap){const Y=Eo.smoothstep(H/f,3,13);n.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,H-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:re}of j)Y.visible=E.y>o+9||(re?re*V:O)<Math.hypot(V,O)*.25}if(x){const E=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(v)?v:(E-b)/1e3)),b=E}return x||!!A}function z(v){if(S(),!v){M&&queueMicrotask(()=>{g||w()});return}const{weather:x="clear",night:k=!1,mapped:F=!1}=v,j=Object.hasOwn(Mn,x)?Mn[x]:Mn.clear,D=Object.hasOwn(Ut,v.season)?Ut[v.season]:Ut.summer,A=nr(32873),E=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,V={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},O=[c,l].filter(Boolean).map(N=>({light:N,color:N.color.clone(),intensity:N.intensity})),H=c?c.position.clone().sub(c.target.position).normalize():new Oe(.5,.8,-.3).normalize(),Y=new _t,re=[];Y.name="site-atmosphere";const oe={value:or(A)},he={value:new we(To(x,k))},pe=he.value.clone();if(!F&&x!=="fog"){const N=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;pe.lerp(new we(N),.89)}const me={value:0};!F&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&i&&(V.resetPaving=ir(u,me,oe,x==="snow"));const L={size:f,w:s,d:a,h:o,season:D,profile:j,weather:x,night:k,mapped:F,group:Y,renderer:n,random:A,time:m,grain:oe,haze:he,horizon:pe,lightDir:H,join:me},ce=d?ar(L):null,R=ce&&!k&&!F&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ko,v.season)?ko[v.season]:null;(M?.url||null)!==R&&(w(),R&&(M=tr(R,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const _=F||R?null:lr(A),W=v.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:V,group:Y,sky:ce,mapped:F,darkMap:k&&F,grain:oe,foliage:_,lights:O,sides:re,join:me,range:j.range,animated:E,minSpan:x==="fog"?10:F?W:17},d&&(d.material=ce),e.fog=new ga(pe,0,f*j.range),n&&(n.toneMappingExposure=V.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&H.copy(c.position).sub(c.target.position).normalize();for(const{light:N}of O)N.intensity*=k?.52:j.sunlight,N.color.lerp(new we(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new we(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:j.sunlight),_&&cr(L,re,_);const $=[];if(k){const N=Math.max(9,Math.min(35,f*.86)),q=new Yn(16766639,N*N*3.42,N*3.6,2);q.position.set(s*.72,o*1.45,-N);const ee=new Yn(9812976,N*N*1.9,N*3.6,2);ee.position.set(-N*1.1,o*1.55,a*.91),F&&(q.position.set(s*.76+N*.25,o*1.6,-N*.8),ee.position.set(-N*.76,o*1.68,a+N*.63),q.intensity*=1.58,ee.intensity*=2.12),$.push(q,ee),Y.add(q,ee)}F&&(V.resetPaving=Ss(e,n,x,k,$)),(x==="rain"||x==="snow")&&Y.add(sr(L)),(x==="rain"||x==="snow")&&Y.add(rr(L)),Y.traverse(N=>{N.userData.siteBackdrop=!0,N.userData.__noGtao=!0}),e.add(Y),b=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),w()}}}function ur(e,t,i,n,s,a,r){const c=s-i,l=r-n;let[o,f]=e.at(-1);for(const[d,u]of e){const h=d-o,p=u-f,m=c*p-l*h;if(Math.abs(m)>1e-8){const g=((o-i)*p-(f-n)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const b=((o-i)*l-(f-n)*c)/m;if(b>=0&&b<=1)return!0}}o=d,f=u}return!1}function So({mesh:e,parts:t},i,n,s,a,r){let c=!1,l=0;for(const u of t){const h=r||!i.some(([p,m])=>u.rings.some(g=>ur(g,u.H,p,m,n,s,a)));h&&l++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const u=o.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);o.setIndex(new Ft(h,1).setUsage(Ma))}const f=o.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,o.setDrawRange(0,d),!0}const zo=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function dr(e){const t=new Map,i=[];function n(s,a,r){const c=s,l=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=l?f:512,o.height=l?512:f;const d=o.getContext("2d");if(!d)return;d.translate(o.width/2,o.height/2),l&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(s).width));d.font="bold "+u+"px sans-serif",d.fillText(s,0,0);const h=new Tn(o);h.colorSpace=cn,h.anisotropy=4;const p=new Po({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),zo.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,b=m.naturalWidth*g,M=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-b/2,-M/2,b,M),l){const w=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>w,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=zo.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(s,a,r,c,l,o,f,d,u){if(!globalThis.document||!r)return;const h=Math.hypot(o,f);if(sn(h)<6)return;const p=u?.mark,m=n(r,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,b=.5+(u?.stripe??.24)*.5,M=d*(u?.signHeight??.78),w=Math.min(h*(2-2*b-.09),g===4?2.3:p?7.6:9.6,(d-M-.55)*2/g);if(w<=0)return;const S=new it(new jt(w,w*g),m);S.name="단지 외벽 · "+r,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+o*b-f*.07/h,M+(a.base||0),l+f*b+o*.07/h),S.rotation.y=-Math.atan2(f,o),S.scale.x=-1,i.push({owner:a,mesh:S}),s.add(S)},show(s){for(const{mesh:a,owner:r}of i)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=s?.48:.95},dispose(){for(const s of t.values())s.map.dispose(),s.dispose();t.clear()}}}const en=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function hr(e,t,{kind:i,levels:n,hall:s}){const a=en,r=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return r==="warehouse"?a.warehouse:r==="factory"?a.factory:s>=32&&n===1?a.warehouse:a.factory;if(r==="apartments")return a.apartment;if(r==="house"||r==="detached"||r==="terrace")return a.house;if(r==="retail"||r==="supermarket"||r==="commercial")return a.shop;if(e.residential)return n>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(r==="warehouse")return a.warehouse;if(r==="factory"||r==="industrial")return a.factory;if(s>0&&n===1)return s>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&n>=2&&n<=5&&i!==5?a.shop:a.other}const pr=900,Kt=.72,jo=12;function mr(e){const t=e.length,i=e.map(([c,l],o)=>{const[f,d]=e[(o+1)%t],u=Math.hypot(f-c,d-l);return{x:c,z:l,l:u,dx:(f-c)/u,dz:(d-l)/u}});let n=1/0,s=1;const a=[];for(let c=0;c<t;c++){const l=i.at(c-1),o=i[c],f=1+l.dx*o.dx+l.dz*o.dz;if(f<.22)return null;const d=(l.dz+o.dz)/f,u=-(l.dx+o.dx)/f;s=Math.max(s,Math.hypot(d,u)),a.push([d,u]);for(const h of i){if(h===l||h===o)continue;const p=o.x-h.x,m=o.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));n=Math.min(n,Math.hypot(p-g*h.dx,m-g*h.dz))}}const r=Math.min(.26,.41*n/s);return r>=.075?{edges:i,inner:a.map(([c,l],o)=>[i[o].x+r*c,i[o].z+r*l])}:null}function gr(e){const t=e.reduce((r,c)=>r+c.x,0)/e.length,i=e.reduce((r,c)=>r+c.z,0)/e.length;let n=null,s=-1/0;function a(r,c){let l=!1,o=1/0;for(const d of e){const u=r-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));o=Math.min(o,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(l=!l)}const f=Math.min(o,6)-.06*Math.hypot(r-t,c-i);l&&o>4.16&&f>s+1e-6&&(s=f,n=[r,c])}a(t,i);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return n}function xr({ring:e,H:t,U:i,V:n,shell:s,roof:a,quad:r,budget:c}){const l=e.length,o=2*l;if(l>36||o>c)return null;const f=mr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=s.clone().multiplyScalar(1.09),m=([x,k])=>{const F=x-e[0][0],j=k-e[0][1];return[x,t+Kt,k,(F*i+j*n)/4,(-F*n+j*i)/4,-1]},g=([x,k],F)=>[x,t+F,k];for(let x=0,k=l-1;x<l;k=x++)r(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),r(g(d[x],0),g(d[k],0),g(d[k],Kt),g(d[x],Kt),h);const b={rise:Kt,quads:o};if(t<24||c-o<jo)return b;const M=gr(u);if(!M)return b;const w=(x,k,F,j=!1)=>[M[0]+x*i-k*n,t+F,M[1]+x*n+k*i,x/3,k/3,j?-1:0],S=(x,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,D])=>w(j*(2.45+k),D*(1.65+k),x,F)),y=S(.035,0),z=S(1.93,0),v=S(2.12,.09);r(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)r(y[k],y[x],z[x],z[k],s),r(z[k],z[x],v[x],v[k],h);r(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])r(w(-1.5,x,.93),w(-.1,x,.93),w(-.1,x,1.52),w(-1.5,x,1.52),h);return b.quads+=jo,b}const vr=new Set(["primary","secondary","tertiary"]),br=new Set(["minor","residential","unclassified","service"]),sa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),rn=e=>!!e&&e!=="no"&&e!=="0",ra=e=>rn(e.bridge)||rn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function yr(e){const t=vr.has(e.roadClass);return(t||br.has(e.roadClass))&&!rn(e.ramp)&&!rn(e.motorroad)&&!ra(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function wr(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||ra(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(sa))return;const n=i.map(t),[s,a]=n[0],[r,c]=n.at(-1),l=Math.hypot(r-s,c-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(r-s)/l,f=(c-a)/l;let d=0;for(const[u,h]of n){const p=(u-s)*o+(h-a)*f;if(p<d-.06||Math.abs((u-s)*f-(h-a)*o)>.62)return;d=p}return{x:s,z:a,dx:o,dz:f,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function Mr(e,t){const i=[];for(const n of e.roads){if(!n||!yr(n)||!Array.isArray(n.points)||n.points.length<2)continue;if(i.length+n.points.length>6144)return[];if(!n.points.every(sa))continue;const s=n.points.map(t),a=n.width/2,r=Xo(s,a+.45),c=[];let l=0;for(let o=1;o<s.length;o++){const[f,d]=s[o-1],[u,h]=s[o],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,b={x:f,z:d,dx:m,dz:g,len:p,start:l,r:a,line:n,edges:c,p:r[o-1],q:r[o]};c.push(b),i.push(b),l+=p}}return i}function kr(e,t){const i=[];for(const n of t){const s=n.dz*e.dx-n.dx*e.dz;if(Math.abs(s)<.86)continue;const a=e.x-n.x,r=e.z-n.z,c=(r*e.dx-a*e.dz)/s;if(c<-.001||c>n.len+.001)continue;const l=(r*n.dx-a*n.dz)/s,o=l*Math.abs(s),f=(e.length-l)*Math.abs(s);if(Math.min(o,f)<n.r*.48)continue;const d=n.start+Math.max(0,Math.min(c,n.len));if(i.some(m=>m.e.line===n.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=n.r-.42,h=-Math.min(u,(s>0?o:f)-.12),p=Math.min(u,(s>0?f:o)-.12);p-h<2||i.push({e:n,at:d,s:l,lo:h,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/s})}return i.sort((n,s)=>n.s-s.s),i.some((n,s)=>s&&n.s-i[s-1].s<n.e.r+i[s-1].e.r-.1)?[]:i}function Sr(e,{e:t,at:i,lo:n,hi:s,skew:a},r,c,l){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],d=e.kind===1?1:Math.max(3,Math.round((s-n)/.92)),u=(s-n)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let b=0;b<d;b++){const M=n+b*u+h,w=n+(b+1)*u-h,S=i+(M+w)*a*.5,y=e.kind===1?(w-M)*a*.5:0;for(const[z,v]of f){const x=S+z,k=S+v,F=x-Math.abs(y),j=k+Math.abs(y);if(m=Math.min(m,F),g=Math.max(g,j),F<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=j)break;if(D.start+D.len<=F)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=l)return;const A=(V,O)=>{const H=Math.min(1,Math.max(0,(V-D.start)/D.len)),Y=(D.p?.[0]??D.dz)*(1-H)+(D.q?.[0]??D.dz)*H,re=(D.p?.[1]??-D.dx)*(1-H)+(D.q?.[1]??-D.dx)*H;return[D.x+D.dx*D.len*H+O*Y,.132,D.z+D.dz*D.len*H+O*re]},E=[A(x+y,w),A(x-y,M),A(k-y,M),A(k+y,w)];if(![0,2].some(V=>E.every(O=>O[V]>(V===0?r:c)/2+.35)||E.every(O=>O[V]<-(V===0?r:c)/2-.35)))return;p.push(E)}}}return p.length?{pieces:p,start:m,end:g}:null}function zr(e,t,i,n,s=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=Mr(e,t);if(!r.length)return[];const c=globalThis.window?.__neoMemTier?176:416,l=[],o=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>wr(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=r.length)<0||l.length>=c)break;if(!jn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,n/2+.35))for(const h of kr(u,r)){const p=h.e.line,m=o.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Sr(u,h,i,n,c-l.length);!g||m.some(([b,M])=>b<g.end+.1&&M>g.start-.1)||(m.push([g.start-.1,g.end+.1]),o.set(p,m),a&&mi(a,u,h),l.push(...g.pieces))}}for(const[u,h]of o)s.set(u,[...s.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return l}const jr=new we(5398890),Ar=new we(12502728),kn=new we(3752776),$t=.12,Mt=.24,Yt=.31;function Cr(e,t,i,n,s,a=jr){const r=[];for(const[u,h]of e){const p=r.at(-1);if(!p){r.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,b=Math.hypot(m,g);b<.01||(p.n=[g/b,-m/b],r.push({x:u,z:h,along:p.along+b}))}if(r.length<2)return;const c=r.at(-1).along,l=Math.min(1.5,c/3),o=[],f=[],d=t+.45;for(let u=0;u<r.length;u++){const h=r[u],p=r[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),o.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}s.push({pts:o.concat(f.reverse()),H:Mt});for(let u=1;u<r.length;u++){const h=r[u-1],p=r[u],m=p.along-h.along,g=(M,w,S,y=0,z=0)=>{const v=(M-h.along)/m,x=Math.max(0,Math.min(1,M/l,(c-M)/l));return[h.x+(p.x-h.x)*v+w*(h.nx+(p.nx-h.nx)*v),S===0?0:$t+(S-$t)*x,h.z+(p.z-h.z)*v+w*(h.nz+(p.nz-h.nz)*v),w,M,y,z]},b=M=>n(g(M,-d,$t),g(M,d,$t),g(M,d,0),g(M,-d,0),kn);u===1&&b(0),u===r.length-1&&b(c);for(const[M,w,S]of qo(i,h.along,m)){let y=h.along+M*m;const z=h.along+w*m;for(const v of[l,c-l,z])if(!(v<=y||v>z)){n(g(y,t,Mt,t,S),g(y,-t,Mt,t,S),g(v,-t,Mt,t,S),g(v,t,Mt,t,S),a);for(const x of[-1,1]){const k=(F,j,D,A,E)=>n(g(y,F*x,j),g(v,F*x,j),g(v,D*x,A),g(y,D*x,A),E);k(t,Mt,t+.12,Yt,kn),k(t+.12,Yt,d,Yt,Ar),k(d,Yt,d,0,kn)}y=v}}}}const Pr=`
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
`;function Fr(){const e=new dt({side:Pt}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=n=>{t.value=+(n==="rain"),i.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:i}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Pr)},e}function _r(e,t,i){if(!e.length)return null;const n=[],s=[];let a=0,r=0;function c(u,h,p){for(const m of[u,h,p])n.push(m[0],m[1],m[2]),s.push(m[3],m[4],m[5],m[6])}function l(u,h,p,m){c(u,h,p),c(p,m,u)}const o=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:b,dropB:M,side:w,normalA:S,normalB:y,bands:z,backLimit:v}of e){let he=function(_,W,$,N,q,ee){const C=te=>[[-$,N],[-$,q],[$,q],[$,N]].map(([Z,ae])=>{const ie=oe(te,Z,ae);return ie[6]=ee,ie}),B=C(_),T=C(W);for(let te=0;te<4;te++){const Z=(te+1)%4;l(B[te],B[Z],T[Z],T[te])}l(...B),l(...T.reverse())},R=function(_){O?O!==2&&l(..._):(l(_[0],_[1],_[3],_[6]),c(_[1],_[2],_[3]),l(_[3],_[4],_[5],_[6]))};const[x,k]=t(u),[F,j]=t(h),D=Math.hypot(F-x,j-k),A=(F-x)/D,E=(j-k)/D,V=p*.5,O={walk:0,wall:1,fence:2,hedge:3}[m],H=_=>{if(!_)return[-E,A];const W=t(_);return[W[0]-o[0],W[1]-o[1]]},Y=H(S),re=H(y),oe=(_,W,$)=>{const N=_/D,q=Y[0]*(1-N)+re[0]*N,ee=Y[1]*(1-N)+re[1]*N;return[x+A*_+q*W,$,k+E*_+ee*W,_,O?$:W*w,V,O]};if(O?r+=D:a+=D,g){const _=m==="hedge",W=_?.41:m==="wall"?1.44:1.03;if(he(0,D,_?.33:.135,0,W,4),he(0,D,_?.37:.175,W,W+.085,6),!_){const $=Math.max(1,Math.round((D-.5)/4.2));for(let N=0;N<=$;N++){const q=.25+(D-.5)*N/$;if(N&&D<1.05)break;he(q-.206,q+.206,.206,0,W+.24,5),he(q-.245,q+.245,.245,W+.24,W+.34,6)}continue}}const pe=z?.length?vi(z,D):null,me=_=>{const W=m==="hedge",$=m==="fence",N=Math.min(1,b?_:1,M?D-_:1);if(!O){const T=pe?.depth(_)??0,te=v??V,Z=Math.min(N,1-T),ae=.126+.144*Z,ie=[oe(_,(-V-.15)*w,.06),oe(_,(-V-.15)*w,ae-.022),oe(_,(-V-.127)*w,ae),oe(_,(-V-.025)*w,ae),oe(_,-V*w,.126+.124*Z),oe(_,te*w,.126+.124*N),oe(_,te*w,.06)];if(T)for(const P of ie)P[6]=-T;return ie}const q=W?.94+.055*Math.sin((x+k+_)*1.7):1.31,ee=W?V*(.81+.07*Math.sin(x+3*_+k)):V;if($)return[oe(_,0,0),oe(_,0,q)];const C=g?.495:0,B=g?.294:V;return[oe(_,-B,C),oe(_,-ee,q),oe(_,ee,q),oe(_,B,C)]},L=[0];if(m==="hedge")for(let _=1.6;_<D-.25;_+=1.6)L.push(_);if(!O){const _=Math.min(1,D/2);b&&L.push(_),M&&D-_>L.at(-1)&&L.push(D-_)}if(pe){L.push(...pe.rows),L.sort((_,W)=>_-W);for(let _=L.length-1;_>0;_--)L[_]-L[_-1]<.001&&L.splice(_,1)}L.push(D);let ce=me(0);S||R(ce);for(const _ of L.slice(1)){const W=me(_);for(let $=1;$<W.length;$++)l(ce[$-1],ce[$],W[$],W[$-1]);ce=W}y||R(ce)}const f=new ct;f.setAttribute("position",new qe(n,3)),f.setAttribute("edge",new qe(s,4)),i?En(f,i):f.computeVertexNormals();const d=new it(f,Fr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),d.receiveShadow=!0,d}const rt=.06,Ao={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Dr={beach:rt+.001,estate:rt-.02,field:rt-.002,grass:rt,park:rt+.002,wood:rt+.004,water:rt+.006};function ln([e,t],i){let n=!1;for(let s=0,a=i.length-1;s<i.length;a=s++){const[r,c]=i[a],[l,o]=i[s];c>t!=o>t&&e<r+(l-r)*(t-c)/(o-c)&&(n=!n)}return n}function St([e,t],i,n,s=!0){for(let a=s?0:1,r=s?i.length-1:0;a<i.length;r=a++){const[c,l]=i[r],o=i[a][0]-c,f=i[a][1]-l,d=Math.max(0,Math.min(1,((e-c)*o+(t-l)*f)/(o*o+f*f||1)));if((e-c-o*d)**2+(t-l-f*d)**2<n*n)return!0}return!1}function Sn(e,{points:t,holes:i},n){return St(e,t,n)||ln(e,t)&&!i?.some(s=>s?.length>=3&&ln(e,s)&&!St(e,s,n))}function zn(e,t,i,n,s,a){if(!i.length)return;const r=new ct;r.setAttribute("position",new qe(i,3)),r.setAttribute("color",new qe(n,3)),r.computeVertexNormals();const c=new Fo({vertexColors:!0,roughness:s,side:Pt}),l=new it(r,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Ir(e){const t=e.filter(s=>s.kind==="park"&&s.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(s=>Vt(s,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const n=s=>Math.round(s*1e6)/1e6;try{return Bo.union(...i.map(s=>s.map(a=>a.map(([r,c])=>[n(r),n(c)])))).map(([s,...a])=>({kind:"park",points:s,holes:a}))}catch{return t}}function Er(e,t,i,n){const{rings:s}=e;if(!On(s[0],i,n,s.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,r=n/2+.4;try{return Bo.difference(s,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([l,...o])=>Vt({points:l,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const lt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Br(e,t){const i=e.points.map(c=>c[0]),n=e.points.map(c=>c[1]),s=Math.max(...i),a=Math.max(...n),r=[];for(let c=Math.floor(Math.min(...i)/9)*9;c<=s;c+=9)for(let l=Math.floor(Math.min(...n)/9)*9;l<=a;l+=9){const o=c*487+l,f=[c+lt(o)*4-2,l+lt(o+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:o,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:o,p:f}}if(e.kind==="wood")yield*r.sort((c,l)=>lt(c.seed+31)-lt(l.seed+31));else if(e.kind==="estate"){for(const c of r)c.rank=Math.sqrt(c.d)+lt(c.seed+15)*83;yield*r.sort((c,l)=>c.rank-l.rank)}else yield*r.sort((c,l)=>c.d-l.d)}function Nr({data:e,edges:t=[],bearing:i=0,offset:n=[0,0],w:s,d:a,shore:r,level:c,continuous:l=!1}){const o=new _t;if(o.name="현장 수면·녹지",o.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return o;const f=L=>ht(L,i,n),d=[],u=[],h=[],p=[],m=[],g=[],b=[],M=[],w=[],S=[],y=i*Math.PI/180,z=Math.cos(y),v=Math.sin(y),x=[],k=(e.full?.land||e.land||[]).filter(L=>L.kind==="water"&&L.points?.length),F=Ir(e.land||[]).sort((L,ce)=>Ee(L,n,!0)-Ee(ce,n,!0)),j=(e.estates||[]).filter(L=>L.points.length<=512).sort((L,ce)=>Ee(L,n,!0)-Ee(ce,n,!0)).slice(0,20).map(L=>({...L,kind:"estate"}));for(const L of[...F,...(e.land||[]).filter(ce=>ce.kind!=="park"),...j]){if(r&&L.kind==="beach"||!Object.hasOwn(Ao,L.kind)||!L.points?.length)continue;const ce=Vt(L,f,2048);if(!ce)continue;const R=L.kind==="water"&&L.ocean===!0,_=Er(ce,R?"ocean":L.kind,s,a);if(R&&g.push(L),l&&L.kind==="wood"&&e.coverGrid?.some(q=>L.points.every(([ee,C])=>ee>=q.west-.01&&ee<=q.east+.01&&C>=q.south-.01&&C<=q.north+.01))){_.length&&x.push(L);continue}if(!_.length)continue;const W=L.kind==="water",$=new we(Ao[L.kind]),N=Dr[L.kind];for(const{rings:q,faces:ee}of _){const C=q.flat();for(const[B,T,te]of ee)for(const Z of[B,te,T]){const[ae,ie]=C[Z];if(R){p.push(ae,N,ie),m.push(n[0]-z*ae-v*ie,n[1]+v*ae-z*ie);continue}if(L.kind==="beach"){u.push(ae,N,ie),h.push($.r,$.g,$.b);continue}W||d.push(n[0]-z*ae-v*ie,n[1]+v*ae-z*ie,L.kind==="estate"?-1:L.kind==="field"?2:L.kind==="wood"?1:0),(W?w:b).push(ae,N,ie),(W?S:M).push($.r,$.g,$.b)}}(L.kind==="wood"||L.kind==="park"||L.kind==="estate")&&x.push(L)}const D=()=>{zn(o,"지도 녹지",b,M,.96);const L=o.getObjectByName("지도 녹지");return L&&L.geometry.setAttribute("cover",new qe(d,3)),Jo(o,L)};if(zn(o,"지도 수면",w,S,.34),u.length){zn(o,"지도 해변",u,h,1);const L=o.children.at(-1).material;L.onBeforeCompile=ce=>{ce.vertexShader=`varying vec2 sandPoint;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ce.fragmentShader=`varying vec2 sandPoint;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const L=new ct;L.setAttribute("position",new qe(p,3)),L.setAttribute("uv",new qe(m,2));const ce=new it(L,Va(o,g,r));ce.name="지도 바다 · 해안선",ce.userData.siteBackdrop=ce.userData.__noGtao=!0,o.add(ce)}if(!x.length)return D(),o;const A=new Set,E=Pn(),V=Pn(),O=e.full||e,H=t.map(L=>({points:[L.a,L.b],radius:L.width/2})),Y=(e.buildings||[]).filter(L=>L.residential&&L.sign&&L.height>=18),re=[...O.buildings||[],...e.extra||[]],oe=(O.land||[]).filter(L=>L.points?.length);let he=0,pe=x.filter(L=>L.kind==="wood").length;for(const L of x){const ce=L.kind==="estate",R=L.kind==="park",_=R?48:96;let W=_;if(L.kind==="wood"&&(W=A.size+Math.ceil((_-A.size)/pe),pe--),!(A.size>=W))for(const{p:$,seed:N}of Br(L,n)){if(A.size>=W)break;const q=R?1.68+lt(N+2)*1.2:ce?1.72+lt(N+2)*1.28:1.8+lt(N+2)*1.55;if(ce){if(he>=48)break;if(!Y.some(B=>{const T=Ee(B,$,!0);return T>16&&T<361})||oe.some(B=>Sn($,B,q)))continue}if(A.has(N)||!ln($,L.points)||St($,L.points,q)||L.holes?.some(B=>ln($,B)||St($,B,q))||k.some(B=>Sn($,B,q))||re.some(B=>Sn($,B,q))||H.some(B=>St($,B.points,B.radius+(ce?q:.4),!1))||O.roads?.some(B=>St($,B.points,q+(B.width||5)/2+.5,!1)))continue;const[ee,C]=f($);if(!(Math.abs(ee)<s/2+q+1&&Math.abs(C)<a/2+q+1)){if(A.add(N),ce){he++;const[B,T]=$,te=(Z,ae)=>{const ie=B+ae*q*Math.cos(Z),P=T+ae*q*Math.sin(Z),[U,J]=f([ie,P]);b.push(U,rt-.008,J),M.push(.14,.21,.075),d.push(ie,P,-2-ae)};for(let Z=0;Z<10;Z++)te(0,0),te((Z+1)*Math.PI/5,1),te(Z*Math.PI/5,1)}Fn(R||l&&!ce?E:V,ee,C,q,N,i*Math.PI/180,L.kind==="wood",c?.(ee,C)??0)}}}const me=D();return _n(o,"공원 조경 · 위치 추정",E,me),_n(o,"수림 표현 · 위치 추정",V,me),o}function Ur({data:e,bearing:t=180,offset:i=[0,0],w:n,d:s,terrain:a,connected:r=!1,wake:c}){const l=cs({terrain:a,data:e,bearing:t,offset:i,w:n,d:s,connected:r}),o=new _t;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,s/2),o.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=C=>ht(C,t,i),p=$i(),m=[],g=dr(c);let b=!1,M=!1;const w=[];function S(){if(g.show(b),M)for(const C of w)C.visible=!1}const y=l?.connected?Ga(e,a):null,{visual:z,junctions:v}=Ho(e),x=new Map,k=zr(z,h,n,s,v,x),F=Wo(z,h,n,s,i,x),j=Nr({data:z,edges:F,bearing:t,offset:i,w:n,d:s,shore:y,level:l,continuous:!!l?.connected});if(o.add(j),l)for(const C of j.children)(C.name==="지도 녹지"||C.name==="지도 해변")&&En(C.geometry,l);const D=new Map,A=[],E=new Map;function V(C){return D.has(C)||D.set(C,{pos:[],rgb:[],attr:[]}),D.get(C)}function O(C,B,T,te,Z){for(const ae of[B,T,te])C.pos.push(ae[0],ae[1],ae[2]),C.attr.push(ae[3]||0,ae[4]||0,ae[5]||0,ae[6]||0);for(let ae=0;ae<3;ae++)C.rgb.push(Z.r,Z.g,Z.b)}function H(C,B,T,te,Z,ae){O(C,B,T,te,ae),O(C,te,Z,B,ae)}let Y=pr,re=0,oe=0,he=0,pe=0,me=0;const L=e.extra?[...e.buildings,...e.extra]:e.buildings,ce=l?.connected?e.distantBuildings:null;let R=0;for(let C=0;C<L.length+(ce?.length||0);C++){const B=C>=L.length,T=B?ce[C-L.length]:L[C],te=Vt(T,h);if(!te)continue;const{rings:Z,faces:ae}=te;if(On(Z[0],n,s,Z.slice(1))){!B&&!T.size&&he++;continue}const ie=Z[0].reduce(([Se,Ae],[Ge,Ne])=>[Se+Ge,Ae+Ne],[0,0]),P=Math.min(B?650:400,Math.max(2,Number(T.height)||7)),U=V(B?"skyline":Math.round(Math.atan2(ie[0],ie[1])*12/Math.PI)),J=l?l(ie[0]/Z[0].length,ie[1]/Z[0].length):0,X={mesh:{visible:!0},start:U.pos.length/3,rings:Z,H:P+J,base:J};(U.parts??=[]).push(X),B||E.set(T,X);const{kind:K,seed:de,pitch:fe,levels:le,ux:se,uy:ye,shell:ge,roof:Me,accent:Be,design:be,hall:Ce}=Xi(T.points,P,T);X.use=hr(T,P,{kind:K,levels:le,hall:Ce});const De=new we(ge),Ie=new we(Me),Te=De.clone().multiplyScalar(.68),Le=Z.flat(),je=-se*d+ye*u,Ve=-se*u-ye*d,Xe=Se=>{const[Ae,Ge]=Le[Se],Ne=Ae-Le[0][0],We=Ge-Le[0][1];return[Ae,P,Ge,(Ne*je+We*Ve)/(K===4?.72:3.6),(-Ne*Ve+We*je)/5,K===4?-2:-1,de]};for(const[Se,Ae,Ge]of ae)O(U,Xe(Se),Xe(Ge),Xe(Ae),Ie);const st=!B&&T.residential&&P>=18&&Z.length===1&&Y>0&&xr({ring:Z[0],H:P,U:je,V:Ve,shell:De,roof:Ie,quad:(...Se)=>H(U,...Se),budget:Y});if(st&&(Y-=st.quads),!B)for(const Se of Z)m.push({pts:Se,H:P,owner:X});const gt=!B&&T.sign?Gi(Z[0],je,Ve):null;for(const Se of Z)for(let Ae=0,Ge=Se.length-1;Ae<Se.length;Ge=Ae++){const[Ne,We]=Se[Ge],[G,ne]=[Se[Ae][0]-Ne,Se[Ae][1]-We],Q=Math.hypot(G,ne);if(Q<1e-6)continue;const ke=Ce>0&&!B&&le===1&&Se===Z[0]&&G*je+ne*Ve<-.8*Ce,xe=ke?2*Math.floor(Q/fe/2)+1:Math.max(1,Math.round(Q/fe)),ze=ke?6+Math.min(.86,4.2/(P-.23)):K+.1+.8*((de+(Ae+1)*.61803398875)%1),ve=(Fe,He,Ke)=>[Ne+Fe*G,He,We+Fe*ne,Fe*xe-(ke?(xe-1)/2:0),He*le/(B?P:P-.23),Ke,de],_e=(Fe,He,Ke,Dt)=>H(U,ve(0,Fe,Dt),ve(1,Fe,Dt),ve(1,He,Dt),ve(0,He,Dt),Ke);if(!B&&(T.levels||T.sign&&P>=18)&&Se===Z[0]){const Fe=new we(Be??7049602),He=new we(10197902),Ke=sn(Q);if(Ke<16&&(!T.housingFloors||Math.abs(G*je+ne*Ve)<Q*.4)){if(_e(0,3,He,0),_e(3,P-.23,De,0),gt?.has(Ae)){const Re=o.children.length;g.add(o,X,T.sign,Ne,We,G,ne,P,be),o.children.length>Re&&w.push(o.children[Re])}const Qe=(Re,Ye)=>[Ne+Re*G-ne*.04/Q,Ye,We+Re*ne+G*.04/Q],Ue=be?.stripe??.24,$e=P*(be?.rise??1)-.23,ot=(Re,Ye,It,et,xt)=>H(U,Qe(Re,It),Qe(Ye,It),Qe(Ye,et),Qe(Re,et),xt);ot(.025,Ue,3,$e,Fe),be&&(ot(Ue+.01,Ue+.027,3,P-.23,Te),ot(.86,.98,3,Math.min(.39*P,15),Fe),.13*P>3&&ot(Ue+.027,.86,3,Math.min(.13*P,5.5),He))}else if(Ke<6)_e(0,P-.23,De,Q>=2.1?ze:0);else{const Qe=Math.max(1,Math.round((Q+1e-9)/12)),Ue=($e,ot,Re,Ye)=>[Ne+$e*G-Re*ne/Q,ot,We+$e*ne+Re*G/Q,$e*Qe*3,ot*le/(P-.23),Ye,de];for(let $e=0;$e<Qe;$e++){const ot=$e/Qe,Re=($e+1/3)/Qe,Ye=($e+1)/Qe,It=(et,xt,Xn,Hn,la,Gt)=>H(U,Ue(et,Xn,xt,Gt),Ue(Hn,Xn,xt,Gt),Ue(Hn,P-.23,xt,Gt),Ue(et,P-.23,xt,Gt),la);It(ot,0,0,Re,Fe,ze),It(Re,.57,0,Ye,De,ze);for(const et of[Re,Ye])H(U,Ue(et,0,0,0),Ue(et,0,.57,0),Ue(et,P-.23,.57,0),Ue(et,P-.23,0,0),Te);H(U,Ue(Re,P-.23,0,0),Ue(Ye,P-.23,0,0),Ue(Ye,P-.23,.57,0),Ue(Re,P-.23,.57,0),Ie)}}}else{const Fe=T.residential&&P>=18&&sn(Q)<=16&&Math.abs(G*je+ne*Ve)<.2*Q;!B&&!Fe&&Q>2&&P>=2.8&&P<3.5&&X.use!==en.other&&(!Ce||X.use===en.house||X.use===en.shop)&&(X.low??=[]).push(U.pos.length/3),_e(0,B?P:P-.23,De,!Fe&&Q>2&&(P>=3.5||Ce>0&&!B)?ze:0)}B||(st?_e(P-.23,P+st.rise,De,0):_e(P-.23,P,Te,0))}if(l){for(let Se=X.start*3+1;Se<U.pos.length;Se+=3)U.pos[Se]+=J;for(const Se of Z)for(let Ae=0;Ae<Se.length;Ae++){const[Ge,Ne]=Se.at(Ae-1),[We,G]=Se[Ae],ne=Math.ceil(Math.hypot(We-Ge,G-Ne)/(B?16:6));let Q=Ge,ke=Ne;for(let xe=1;xe<=ne;xe++){const ze=xe/ne,ve=Ge+(We-Ge)*ze,_e=Ne+(G-Ne)*ze,Fe=fs(l,Q,ke,ve,_e)-.2;Fe<J-.2&&H(U,[Q,Fe,ke],[ve,Fe,_e],[ve,J,_e],[Q,J,ke],Te),Q=ve,ke=_e}}}X.end=U.pos.length/3,B?R++:T.size?oe++:re++}const _=V("roads");for(let C=0;C<e.roads.length;C++){const B=z.roads[C],{paving:T,curb:te,margin:Z}=p.startRoad(B,_.pos.length/3),ae=B.points.map(h),ie=Math.max(.75,Math.min(20,B.width/2||2.5));if(B.bridge===!0){ae.some((X,K)=>K&&jn(ae[K-1],X,n/2+ie,s/2+ie))&&me++,Cr(ae,ie,v.get(B),(...X)=>H(_,...X),m,T);continue}const P=Xo(ae,ie+Z),U=B===e.roads[C]?ae:e.roads[C].points.map(h);U.some((X,K)=>K&&jn(U[K-1],X,n/2+ie,s/2+ie))&&pe++;let J=0;for(let X=1;X<ae.length;X++){const[K,de]=ae[X-1],[fe,le]=ae[X],se=fe-K,ye=le-de,ge=Math.hypot(se,ye);if(ge<.01)continue;const Me=(be,Ce,De,Ie=0,Te=0)=>{const Le=P[X-1],je=P[X],Ve=ye/ge,Xe=-se/ge;return[K+se*be+Ce*((Le?.[0]??Ve)*(1-be)+(je?.[0]??Ve)*be),De,de+ye*be+Ce*((Le?.[1]??Xe)*(1-be)+(je?.[1]??Xe)*be),Ce,J+ge*be,Ie,Te]},Be=B.roadClass==="path"?.106:.12;for(const[be,Ce,De]of[[ie+Z,.087,te],[ie,Be,T]]){const Ie=be===ie?ie:0;for(const[Te,Le,je]of Ie?qo(v.get(B),J,ge):[[0,1,0]])H(_,Me(Te,be,Ce,Ie,je),Me(Te,-be,Ce,Ie,je),Me(Le,-be,Ce,Ie,je),Me(Le,be,Ce,Ie,je),De);for(const Te of X===1?[0,1]:[1]){if(P[X-1+Te])continue;const Le=je=>[K+se*Te+be*Math.cos(je*Math.PI/6),Ce-.009,de+ye*Te+be*Math.sin(je*Math.PI/6)];for(let je=0;je<12;je++)O(_,Me(Te,0,Ce-.009),Le(je),Le(je+1),De)}}J+=ge}}if(k.length){p.startRoad({surface:"asphalt"},_.pos.length/3);const C=new we(15329503);for(const[B,T,te,Z]of k)H(_,B,T,te,Z,C)}for(const[C,B]of D){if(!B.pos.length)continue;const T=new ct;if(T.setAttribute("position",new qe(B.pos,3)),T.setAttribute("color",new qe(B.rgb,3)),T.computeVertexNormals(),T.setAttribute("street",new qe(B.attr,4)),C!=="roads"){const Z=new Uint8Array(B.pos.length/3);for(const ae of B.parts){Z.fill(ae.use,ae.start,ae.end);for(const ie of ae.low||[])Z.fill(ae.use+10,ie,ie+6)}T.setAttribute("facadeUse",new Co(Z,1))}C==="roads"&&(p.bindRoads(T),l&&En(T,l));const te=new it(T,C==="roads"?p.road:p.wall);te.userData.siteBackdrop=!0,te.userData.__noGtao=!0,te.receiveShadow=!0,o.add(te),B.mesh=te,C==="skyline"&&(te.name="원경 건물"),C!=="roads"&&A.push({mesh:te,parts:B.parts,far:C==="skyline",outside:!1})}const W=_r(F,h,l);W&&o.add(W);const $=[[0,0],[-n/2,-s/2],[n/2,-s/2],[-n/2,s/2],[n/2,s/2]],N=nt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let q;const ee=Yo(m,j.userData.treeShadows);if(ee&&l){const C=ee.mesh.geometry;ee.mesh.geometry=qn(C,l,!0),C.dispose()}return ee&&o.add(ee.mesh),{group:o,shore:y,count:re,distantCount:R,illustrated:oe,omitted:he,cutRoads:pe,cutBridges:me,walls:m,level:l,setAerial(C){p.setAerial(C),M=C===!0,S()},baseAt:(C,B,T)=>E.get(C)?.base??l?.(B,T)??0,displayed:C=>!!E.get(C)?.mesh?.visible,lighting(C){j.userData.applyWater?.(C),j.userData.applySeason?.(C),W?.material.userData.weather(C.weather),p.apply(C),b=C.night;const B=C.sun;ee?.paint(C.weather,C.night,B?.dir?{dir:[-B.dir[0],B.dir[1],B.dir[2]]}:B,C.season)},update(C,B=!1){const T=n/2-C.position.x,te=C.position.z-s/2,Z=C.position.y;if(!q||q.x!==T||q.z!==te||q.h!==Z||q.walking!==B){q={x:T,h:Z,z:te,walking:B};let ae=!1;for(const ie of A)if(ie.far){const P=Math.max(Math.hypot(T,te),Math.hypot(n,s)/2)>=N;(P||ie.outside)&&So(ie,$,T,Z,te,B),ie.outside=P}else So(ie,$,T,Z,te,B)&&(ae=!0);ae&&ee?.refresh()}S()},dispose(){o.removeFromParent(),ee?.dispose(),j.removeFromParent();for(const C of j.children)C.geometry.dispose(),C.material.dispose();for(const C of o.children)C.geometry.dispose();W?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function Rr(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,n=t.sun;if(i.alt!==n.alt||i.az!==n.az||!i.dir||!n.dir||i.dir.length!==n.dir.length||i.dir.some((a,r)=>a!==n.dir[r]))return!1;const s=Object.keys(e);return s.length===Object.keys(t).length&&s.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Qr(e,t,i,n){const{scene:s,camera:a,w:r,d:c}=e;let l,o,f,d,u,h;const p=s.children.find(A=>A.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=s.children.filter(A=>A.userData.yardStripe),b=new Set,M={value:null},w=[-.55,.64,.53],S=m?er(e,p,n):null;let y=null,z=null;function v(){if(!(!o?.group.visible||!h))return p?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-c/2)}function x(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),l?.apply(null),d&&(d.visible=!1),o&&(o.group.visible=!1);for(const A of b)A.visible=!0;b.clear()}}function F(){if(f){if(o){o.group.visible=!0;for(const A of g)A.visible&&(b.add(A),A.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f)}if(d&&(d.visible=!0),l.apply({...f,mapped:!!o}),M.value=f.sun?.dir||w,o?.level&&!h&&(h=ds(s,o.level,{...f,w:r,d:c,groundSun:M,grain:l.grain,shore:o.shore})),h){const A=o.level,E=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:c/2,radius:E,height(V,O){const H=r/2-V,Y=O-c/2,re=E/Math.max(E,Math.hypot(H,Y));return A(H*re,Y*re)}}}u.apply(f),h?S?.show(f,o,A=>{const E={...f,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),o.lighting(E),l.relight(),M.value=A?.dir||w}):S?.dispose(),n()}}function j(A,E=!1){if(E&&Rr(f,A)||!A&&!f)return;if(k(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(o?.dispose(),o=null),(!d||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(d?.dispose(),d=null),f=t.siteContext=A,!f){S?.dispose(),i("기본");return}try{l??=fr(e),u??=Ba(e),A.data&&!o&&(o=Ur({...A,w:r,d:c,connected:m,wake:n}),s.add(o.group)),A.terrain&&!d&&(d=Oa({...A,w:r,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),d&&s.add(d)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),F()}catch(O){throw k(),S?.dispose(),d?.dispose(),d=null,o?.dispose(),o=null,f=t.siteContext=null,i("기본"),O}}function D(){k(),S?.dispose(),d?.dispose(),d=null,l?.dispose(),o?.dispose(),u?.dispose(),u=null,o=null,l=null,f=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,n(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:F,dispose:D,active:()=>!!f,clearOrbit(){const A=v();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,E)=>!!o?.group.visible&&ei(e,t,A,E,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const E=y&&a.near===y.near?y.base:a.near,V=a.position.y-(v()?.ground??0),O=Math.max(E,Math.min(12,V/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),y={base:E,near:O})}else x();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&Ka(e.renderer.domElement,a,f.bearing),Qa(e,f,o,t.fp?.on||t.fp?.trans),!!l.update()||!!A}}}const Zt=(e,t,i)=>Math.max(t,Math.min(i,e));function Tr({data:e,bearing:t=180,offset:i=[0,0]},n,s,a){const r=v=>ht(v,t,i),c=[];for(const v of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Na(v,r);if(!x||On(x[0],n,s,x.slice(1)))continue;const k=Math.sqrt(Ee(v,i,!0)),F=Zt(v.height||5,2,400);let j=0,D=0;for(const A of x[0])j+=A[0],D+=A[1];c.push({distance:k,height:F,angle:Math.atan2(j,D)})}c.sort((v,x)=>v.distance-x.distance);const l=e.roads.map(v=>Math.sqrt(Ee(v,i,!1))).sort((v,x)=>v-x),o=Math.max(n,s),f=c.slice(0,4),d=Math.max(0,...f.map(v=>v.height)),u=f[0]?.distance||0,h=l.length?Math.min(l[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let v=0;v<12;v++){const x=Math.PI-.58+v*Math.PI/6;let k=0;for(const F of f){const j=Math.cos(x-F.angle);k+=(j>.65?-3:-j)/(1+F.distance/50)}k>g&&(g=k,m=x)}const b=fn({data:e,bearing:t,offset:i},n,s).filter(v=>v.kind!=="road"&&v.distance<100),M=b.filter((v,x)=>b.findIndex(k=>k.name===v.name)===x).slice(0,3);let w=p;if(M.length){let v=0,x=0;for(const k of M){const F=k.height>20?1.85:1;v+=F*k.x/k.distance,x+=F*k.z/k.distance,w=Math.max(w,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(v,x)>.45&&(m=Math.atan2(-v,-x))}const S=M.length&&e.extra?.length?1.06:Zt(.84+d*.002,.84,1.04),y=a>=1.8,z=Math.max(w*2/Zt(a,.42,1.22),Math.hypot(n,s)*(y?1.85:1.55)/Zt(a,.42,1));return{rx:S,ry:m,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function el(e,t,i,n,s){if(!e?.data)return!1;const{rx:a,ry:r,span:c,vx9:l,vy9:o}=Tr(e,t,i,n.aspect),f={rx:a,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:o};if(!s(f))return!1;const u=2*(Math.hypot(n.position.x-t/2,n.position.z-i/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return s({...f,dk9:Math.max(1.5,c/u)})}export{Jr as Controls,el as moveOverview,Qr as siteView};
