import{d as Q,bP as dn,j as P,cz as yn}from"./index-Dldi8Eqi.js";import{V as Ne,b as hn,J as Gt,f as ge,ay as yo,az as wn,D as St,aA as Xn,R as pn,L as jt,y as zt,C as wo,aB as Mo,S as qt,a9 as ko,T as So,n as Hn,a5 as Kn,ao as Pt,X as Mn,aC as yt,r as Mt,x as At,ap as jo,M as st,B as lt,ah as mt,aD as zo,a2 as Ao,F as Oe,aE as Co,m as $n,t as Yn,aF as Po,s as Jn}from"./vendor-three-CrQIOPBj.js";import{n as Xt,f as Do,s as Dt,l as kn,a as Kt,t as mn,i as Zn}from"./siteSources-retry-D376xtt1.js";import{bC as _o,bD as $t,bE as Fo,bF as Yt,bG as Uo,bH as Io,bI as Qn,bJ as eo,bK as Bo,bL as Eo,bM as No,bN as to,bO as Sn,bP as jn,bQ as Lo,bR as Vo,bS as Ro,bT as To,bU as no,bV as et,bW as kt,bX as Le,bY as rn,bZ as gn,b_ as Oo,b$ as Wo}from"./usePreviewWarm-DRSYbQze.js";import{l as zn,a as Go,b as qo,h as oo,s as Xo,c as Ho,d as Ht,e as Ko,m as $o,t as Yo}from"./siteEnvironment-retry-CI5jchV-.js";import{b as An}from"./siteLocator-retry-Cv3SbBzR.js";import{suggestAddress as Jo,lookupCommittedAddress as Zo}from"./siteLookup-retry-DYJi1Z2C.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-Ra5Sw8i3.js";import"./siteLots-retry-D2MnB3VY.js";function Qo(e,o,i){const a=e*Math.PI/180,c=Math.sin(a),n=Math.cos(a);return Math.atan2(-c*o-n*i,n*o-c*i)*180/Math.PI}const Nt=new WeakMap;function so(e,o){e.style.setProperty("--north",o+"deg")}function es(e,o){const i=Nt.get(e)||{};return i.node=o,Nt.set(e,i),i.angle!=null&&so(o,i.angle),()=>{i.node===o&&(i.node=null)}}function ts(e,o,i){if(!e||!Number.isFinite(i))return;o.updateMatrixWorld();const a=o.matrixWorld.elements,c=Math.round(Qo(i,a[0],a[2])*10)/10;let n=Nt.get(e);n||Nt.set(e,n={}),c!==n.angle&&(n.angle=c,n.node&&so(n.node,c))}const Et=new WeakMap;function ns(e,o){const i={host:o};return Et.set(e,i),()=>{Et.get(e)===i&&Et.delete(e)}}function os(e,o,i,a){const c=new Set,n=[];for(const r of e){const{x:l,y:s,name:t,half:f}=r,d=t.replace(/\s+/gu,"").toLowerCase();if(!(c.has(d)||l<f+5||l>o-f-5||s<32||s>i-6)&&!a.some(([u,h,p,m])=>l+f>u&&l-f<p&&s>h&&s-30<m)&&!n.some(u=>Math.abs(l-u.x)<f+u.half+6&&Math.abs(s-u.y)<34)&&(n.push(r),c.add(d),n.length===5))break}return n}function ss([e,o,i],[a,c,n],r){const l=a-e,s=n-i;if(c<.75*Math.hypot(l,s))return!0;for(const{pts:t,H:f,owner:d}of r){if(f<=o||!d?.mesh?.visible)continue;let[u,h]=t.at(-1);for(const[p,m]of t){const x=p-u,M=m-h,b=l*M-s*x;if(Math.abs(b)>1e-8){const v=((u-e)*M-(h-i)*x)/b;if(v>0&&v<1&&o+v*(c-o)<f){const A=((u-e)*s-(h-i)*l)/b;if(A>=0&&A<=1)return!0}}u=p,h=m}}return!1}function as(e,o,i){const[a,c,n,r]=i?[o.top-e.top,e.right-o.right,o.bottom-e.top,e.right-o.left]:[o.left-e.left,o.top-e.top,o.right-e.left,o.bottom-e.top];return[a-4,c-4,n+4,r+4]}function is({renderer:e,camera:o,w:i,d:a},c,n,r){const l=e.domElement,s=Et.get(l);if(!s)return;const{host:t}=s;if(!n?.group.visible||r){t.hidden=!0;return}t.hidden=!1,o.updateMatrixWorld();const f=o.matrixWorld.elements.join(",")+"|"+o.projectionMatrix.elements.join(",");if(s.signature===f&&s.layout===n&&s.width===l.width&&s.height===l.height)return;s.layout!==n&&(s.places=Xt(c,i,a)),Object.assign(s,{layout:n,signature:f,width:l.width,height:l.height});const d=t.clientWidth,u=t.clientHeight;if(!(d>0&&u>0))return;const h=t.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,x=[],M=[...t.children],b=new Ne(i/2,2,a/2).project(o),v=(b.x+1)*d/2,A=(1-b.y)*u/2,k=[[v-22/m,A-20/m,v+22/m,A+18/m]],z=t.parentElement.querySelector(".ns-stamp");z&&k.push([z.offsetLeft-6,z.offsetTop-5,d,u]),k.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const y=k.map(j=>j.map(D=>D*m)),g=t.parentElement.parentElement;for(const j of g.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=j.getBoundingClientRect();D.width&&D.height&&y.push(as(h,D,p))}const w=[i/2-o.position.x,o.position.y,o.position.z-a/2];for(const j of s.places){const D=n.baseAt?.(j.block,j.x,j.z)??0;if(j.kind==="road"&&ss([j.x,D+1,j.z],w,n.walls)||j.block&&!n.displayed(j.block))continue;const _=M.find(N=>N.dataset.place===j.name);if(_)for(const[N,L]of[[j.x,j.z],...j.near?[j.near]:[]])for(const V of j.height>12?[j.height+1,j.height*.53,j.height*.23]:[j.height+(j.kind==="park"?4:1)]){const G=new Ne(i/2-N,V+D,a/2+L).project(o);if(G.z>1||G.z<-1)continue;const q=(1+G.x)*d/2,Z=(1-G.y)*u/2;x.push({...j,node:_,x:q*m,y:Z*m,half:_.offsetWidth*m/2})}}const S=os(x,d*m,u*m,y);for(const j of M){const D=S.find(_=>_.node===j);j.style.visibility=D?"visible":"hidden",D&&(j.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function rs({camera:e,renderer:o,w:i,d:a,h:c,scene:n,canApproach:r},l,s,t,f){if(l.fp?.on||l.fp?.trans||l.pending||l.pendingArm||l.dir==="dragOpen"||l.dir==="pinch"||l.dir==="armedPlace"||l.dir==="scroll"||l.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=o.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=n.userData.__neoBounds?.topH||c||4,x=new Ne;let M=1/0,b=-1/0,v=1/0,A=-1/0;for(const y of[0,i])for(const g of[0,m])for(const w of[0,a]){if(x.set(y,g,w).project(e),!(x.z>=-1&&x.z<=1))return!1;const S=d+h*(1+(f?x.y:x.x))/2,j=u+p*(1+(f?x.x:-x.y))/2;M=Math.min(M,S),b=Math.max(b,S),v=Math.min(v,j),A=Math.max(A,j)}if(b-M>h*.46||A-v>p*.46)return!1;const k=(s-(M+b)/2)/Math.max(22,(b-M)*.55),z=(t-(v+A)/2)/Math.max(22,(A-v)*.55);return k*k+z*z<=1&&r?.(s,t)!==!1}function ls(e,o,i){let a;const c=()=>{a=null};function n(t){if(c(),!t.isPrimary||t.button!==0||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;const f=o();!f||t.target!==f.element||!f.site.onBuilding(t.clientX,t.clientY)||(a={ctrl:f,id:t.pointerId,x:t.clientX,y:t.clientY,time:t.timeStamp})}function r(t){a&&(a.id!==t.pointerId||Math.hypot(t.clientX-a.x,t.clientY-a.y)>4)&&c()}function l(t){r(t);const f=a;if(c(),!f||!t.isPrimary||t.button!==0||t.timeStamp-f.time>420)return;const d=o();d===f.ctrl&&t.target===d.element&&d.site.onBuilding(t.clientX,t.clientY)&&i(d)&&d.site.finishBuildingTap()}const s={pointerdown:n,pointermove:r,pointerup:l,pointercancel:c,wheel:c,blur:t=>{t.target===e&&c()},resize:c};for(const[t,f]of Object.entries(s))e.addEventListener(t,f,{capture:!0,passive:!0});return()=>{c();for(const[t,f]of Object.entries(s))e.removeEventListener(t,f,!0)}}const cs={spring:"04",summer:"07",autumn:"10",winter:"01"},fs=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function ut(e,o=Date.now()){const i=new Date(o+324e5).toISOString(),{pin:a,season:c,day:n,bearing:r,forecast:l}=e,s=c==="now"?i.slice(0,10):i.slice(0,5)+cs[c]+"-15",t=n==="now"?i.slice(11,16):n,f=u=>_o({...a,date:s,time:u,bearing:r});let d=f(t>"17:00"?"17:00":t);return d&&d.alt<=0&&t<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:c==="now"?fs(+s.slice(5,7)):c,weather:l?.weather||e.weather}}function us(e,o,i,a=globalThis){let c=!1,n,r,l;const s=()=>{c||(c=!0,n?.(),r!==void 0&&a.clearTimeout(r),o=i=n=r=l=null)},t=f=>{if(c)return;const d=i;s(),d(f)};return e.then(f=>{if(c)return;const d=o();if(!f.detail||!d?.beforeFrame||a.document?.hidden)return t(f);l=f,f.detail.then(u=>{c||t({...l,...u,detail:null})}),n=d.beforeFrame(()=>t(l)),r=a.setTimeout(()=>t(l),100)}),s}const ds={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function hs(e,o,i,a,c){const n=e[o-1],r=e[o];let l=n[0]+i*(r[0]-n[0]),s=n[1]+i*(r[1]-n[1]),t=0;for(let f=c>0?o:o-1;f>=0&&f<e.length&&t<a;f+=c){const[d,u]=e[f],h=Math.hypot(d-l,u-s);if(!h)continue;const p=Math.min(a-t,h);l+=(d-l)*p/h,s+=(u-s)*p/h,t+=p}return{x:l,y:s,length:t}}function ps({road:e,index:o,along:i,len:a},c){if(typeof c?.elevation!="function"||e.bridge)return;const n=p=>hs(e.points,o,i/a,50,p),r=n(-1),l=n(1),s=r.length+l.length,t=l.x-r.x,f=l.y-r.y;if(s+1e-9<Math.max(50,(c.resolution||30)*1.6)||Math.hypot(t,f)<.9*s)return;const d=c.elevation(l.x,l.y)-c.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,s*.035))return;const u=Math.atan2(t*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function ms(e,o,i){const a=Do(e,o);if(!a)return"";const c=a.road,n=c.width>0?"폭 "+(c.estimated?"약 ":"")+Math.round(c.width*10)/10+"m":"";return["인접 도로",ds[c.surface],c.lanes&&c.lanes+"차로",n,ps(a,i)].filter(Boolean).join(" · ")}const gs={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Lt={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ye=[0,0];function Vt(e,o){return P.jsxs(P.Fragment,{children:[e&&P.jsxs("span",{children:[P.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",P.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",P.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),o&&P.jsxs("span",{children:[P.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",P.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function xs({tiles:e,canvas:o}){const[i,a]=Q.useState(!1);return Q.useEffect(()=>{if(i)return;let c;const n=o.parentElement;function r(t){(t.target===o||t.target.closest?.(".ns-compass"))&&a(!0)}function l(){clearTimeout(c),document.hidden||(c=setTimeout(()=>a(!0),5200))}l(),document.addEventListener("visibilitychange",l);const s=["pointerdown","wheel","click"];for(const t of s)n?.addEventListener(t,r,{capture:!0,passive:!0});return()=>{clearTimeout(c),document.removeEventListener("visibilitychange",l);for(const t of s)n?.removeEventListener(t,r,!0)}},[o,i]),P.jsxs("div",{className:"ns-attribution",children:[e&&P.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),P.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function vs({shown:e,children:o,overlap:i,canvas:a}){const c=Q.useRef(null);Q.useEffect(()=>{function l(s){const t=c.current;if(t?.open){if(s.type==="keydown"){if(s.key!=="Escape")return;s.stopPropagation(),t.querySelector("summary").focus()}else if(t.contains(s.target))return;t.open=!1}}return document.addEventListener("pointerdown",l,!0),document.addEventListener("keydown",l,!0),()=>{document.removeEventListener("pointerdown",l,!0),document.removeEventListener("keydown",l,!0)}},[]);const n=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return P.jsxs("div",{className:"ns-origin",children:[(n||e.osm)&&P.jsx(xs,{canvas:a,tiles:n},e.pin?.latitude+","+e.pin?.longitude),P.jsxs("details",{ref:c,className:i?"ns-attention":void 0,children:[P.jsx("summary",{"aria-label":r,title:r,children:"©"}),P.jsxs("div",{className:"ns-sources",children:[P.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Lt[e.forecast.weather]:Lt[e.weather]+" 예시"]}),o,P.jsx("strong",{children:"자료 출처"}),P.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&P.jsxs("span",{children:[P.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(l=>l.registryHeight||!l.official&&(l.floors||l.levels)))&&P.jsxs("span",{children:[P.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(l=>l.levels||l.registryHeight))&&P.jsxs(P.Fragment,{children:[" · ",P.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(l=>l.housing)||e.data?.buildings.some(l=>l.housingFloors))&&P.jsxs("span",{children:[P.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",P.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",P.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&P.jsxs("span",{children:[P.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",P.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&P.jsxs(P.Fragment,{children:[" · ",P.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&P.jsx(to,{}),e.osm&&!n&&P.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Vt(n,e.forecast),e.terrain?.partial&&P.jsx("span",{children:"지형 일부 누락"}),e.terrain&&P.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function bs({canvas:e,action:o,onPress:i}){const a=Q.useRef(null);return dn.useLayoutEffect(()=>es(e,a.current),[e]),P.jsx("button",{type:"button",className:"ns-compass","aria-label":o,title:o,ref:a,onPointerDown:c=>c.stopPropagation(),onClick:i,children:P.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((c,n)=>P.jsx("b",{style:{"--turn":n*90+"deg"},children:P.jsx("i",{children:c})},c)),P.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[P.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),P.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})})}function ys({canvas:e,state:o,dimensions:i}){const a=Q.useRef(null);dn.useLayoutEffect(()=>ns(e,a.current),[e,o,i]);const c=Xt(o,...i);return P.jsx("div",{className:"ns-places",ref:a,children:c.filter((n,r)=>c.findIndex(l=>l.name===n.name)===r).map(n=>P.jsxs("span",{"data-place":n.name,"data-kind":n.kind,children:[n.name,n.range&&P.jsx("small",{children:n.range})]},n.name))})}function ws({data:e,offset:o,setOffset:i,bearing:a,dimensions:c,addressPin:n}){const[r,l]=c,s=Q.useMemo(()=>Qn(e,a,o,r,l),[e,a,o,r,l]),t=Q.useMemo(()=>eo(e,n,o),[e,n,o]),f=Ro(e),d=e.roads.filter(b=>b.bridge),[u,h]=Q.useState(null),p=To(e,a,o,r,l),m=b=>b.map(([v,A])=>v+","+-A).join(" "),x=Q.useRef(null),M=b=>{const v=new DOMPoint(b.clientX,b.clientY).matrixTransform(x.current.getScreenCTM().inverse()),A=[Math.round(v.x),-Math.round(v.y)];if(no(e,A))return h(e);h(null),i(A)};return P.jsxs(P.Fragment,{children:[P.jsxs("div",{className:"ns-plan",children:[P.jsxs("svg",{ref:x,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:M,children:[e.gaps?.map(({west:b,east:v,north:A,south:k},z)=>P.jsx("rect",{x:b,y:-A,width:v-b,height:A-k,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((b,v)=>P.jsx("path",{d:[b.points,...b.holes||[]].map(A=>"M"+m(A)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+v)),e.roads.map((b,v)=>!b.bridge&&P.jsx("polyline",{points:m(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},v)),d.length>0&&P.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((b,v)=>P.jsx("polyline",{points:m(b.points),strokeWidth:b.width+1.8,stroke:An.edge},"edge"+v)),d.map((b,v)=>P.jsx("polyline",{"data-bridge":"",points:m(b.points),strokeWidth:b.width,stroke:An.deck},"deck"+v))]}),e.buildings.map((b,v)=>P.jsx("path",{d:[b.points,...b.holes||[]].map(A=>"M"+m(A)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},v)),P.jsxs("g",{transform:"translate("+o[0]+" "+-o[1]+") rotate("+a+")",children:[P.jsx("rect",{x:-r/2,y:-l/2,width:r,height:l,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),P.jsx("path",{d:"M0 "+(-l/2-8)+"l5 7h-10Z",fill:"#b45309"}),P.jsx("circle",{r:"2",fill:"white"})]}),P.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[P.jsx("text",{x:"110",y:"-69",children:"↑ N"}),P.jsx("text",{x:"-120",y:"70",children:"50 m"}),P.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),P.jsx("div",{className:"ns-credit",children:Vt(!0,!1)})]}),(s.building||s.road||s.bridge)&&P.jsxs("div",{className:"ns-notice",role:"status",children:[s.road?"도로와 겹칠 수 있습니다. ":"",s.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",s.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),t&&!s.building&&!s.road&&!s.bridge&&e.buildings.length>0&&P.jsxs("div",{className:"ns-notice",role:"status",children:[t.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+t.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),P.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&P.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&P.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),P.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),P.jsxs("div",{className:"nr-row",children:[P.jsxs("small",{children:["동 ",o[0],"m · 북 ",o[1],"m"]}),P.jsx("button",{type:"button",onClick:()=>{h(null),i(Ye)},children:"중심 복원"})]})]})}function bi({onSiteRegion:e,commit:o,beginScene:i,records:a,setRecords:c,api:n,active:r,hidden:l,close:s,clearRef:t,onLight:f,photoMode:d}){const[u,h]=Q.useState(""),[p,m]=Q.useState([]),[x,M]=Q.useState($t),b=!!x.city&&!u.trim(),v=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),A=Q.useRef(null);Q.useEffect(()=>()=>A.current?.abort(),[r,a]);const[k,z]=Q.useState(null),[y,g]=Q.useState(null),[w,S]=Q.useState(Ye),[j,D]=Q.useState(null),_=Q.useMemo(()=>Fo(y,w),[y,w]),[N,L]=Q.useState("now"),[V,G]=Q.useState("now"),[q,Z]=Q.useState("clear"),[K,ne]=Q.useState(null),[fe,de]=Q.useState(!0),B=Q.useMemo(()=>Dt(_,w,K),[_,w,K]),J=B??K??180,le=Q.useMemo(()=>ms(_,w,k),[_,w,k]),[U,R]=Q.useState(null),[$,C]=Q.useState(""),[I,O]=Q.useState(""),[F,T]=Q.useState(null),[Y,ee]=Q.useState(null),W=Q.useRef(null),oe=Q.useRef(null),re=Q.useRef(null),[ie,ke]=Q.useState(!1);dn.useImperativeHandle(o,()=>je);function Ce(E,X=F){const H=E.read();E.overview(X)&&(re.current||(re.current=H),ke(!0))}function Ve(E){return!re.current||!E?.move(re.current)?!1:(re.current=null,ke(!1),!0)}Q.useEffect(()=>{if(!(!ie||l||d||!F?.data))return ls(window,()=>n.current?.review,Ve)},[n,ie,l,d,F?.data]);const pe=()=>n.current?.review,Je=Yt.address||!!a,Re=()=>{A.current?.abort(),W.current?.abort(),W.current=null,O("")};function Te(){Ve(pe()),Re(),T(null),ee(null),pe()?.site.apply(null)}Q.useEffect(()=>{if(!F?.data)return;const E=n.current?.review?.element;if(!E)return;const X=()=>{const H=n.current?.review;H?.element===E&&ee(H.site.summary())};return E.addEventListener("neo-site-layout",X),X(),()=>E.removeEventListener("neo-site-layout",X)},[n,F?.data]),Q.useEffect(()=>{t.current=Te}),Q.useEffect(()=>{d&&Ve(n.current?.review)},[n,d]),Q.useEffect(()=>()=>{t.current=null,W.current?.abort()},[t]);function Pe(){Te(),ne(null),D(null),m([]),g(null),z(null),S(Ye),R(null),C("")}function ct(E){Pe(),D(E),x.province||h(E.label||E.latitude.toFixed(6)+", "+E.longitude.toFixed(6))}async function he(E,X){Re();const H=new AbortController;W.current=H,O(E),C("");try{const ce=await X(H.signal);H.signal.aborted||ce()}catch(ce){H.signal.aborted||C(ce instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ce.message||"지금은 불러올 수 없습니다.")}finally{W.current===H&&Re()}}async function je(E,X,H,ce,te,ae){i?.();const se={...E,bearing:Dt(E.data)??180,season:"now",day:"now",offset:Ye,weather:"clear"},Ue=await Uo(pe,te,ye=>ye.site.apply(ut(se)));if(te.aborted||!Ue)return;const{pin:Ze,regional:Be}=se;(se.data?.extra?.length||se.data?.places?.length&&Xt(se,...Ue.dimensions).some(ye=>ye.kind!=="road"&&ye.distance<100))&&Ce(Ue,se),ae&&e?.(ae),M(H),ne(null),S(Ye),h(H.province?ce:X||Ze.latitude.toFixed(6)+", "+Ze.longitude.toFixed(6)),D({...Ze,addressPin:se.addressPin,regional:Be,osm:se.osm,officialAddress:se.officialAddress}),de(!Be),g(se.data),z(se.terrain),R(se.forecast),T(se),ee(Ue.site.summary()),f(Ue.light()),C(Be?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":se.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":se.data?!se.detail&&!se.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ie(){if(Pe(),M($t),h(""),!navigator.geolocation)return C("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");he("위치 확인 중",async()=>{const E=await new Promise((ce,te)=>navigator.geolocation.getCurrentPosition(ce,()=>te(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),X=jn(E.coords.latitude+", "+E.coords.longitude);if(!X)throw new Error("국내 위치만 지원합니다.");const H=Lo(X,E.coords.accuracy);return()=>{H.exact?(D(H),h(X.latitude+", "+X.longitude)):m([H]),C(H.label+" · 지도에서 위치를 확인해 주세요.")}})}function ze(E){const X=E||u;oe.current?.querySelector('input[type="search"]')?.blur();const H=!x.province&&jn(X,{allowCenter:!1});if(H)return ct(H);Pe(),he("주소 찾는 중",async ce=>{const te=await Zo(X,ce,a,x);if(te.length===1&&te[0].singleBuilding){const ae=te[0],se=await zn(ae,ce,N==="now"&&V==="now"&&q==="clear",!0,!0);return()=>{D(ae),g(se.data),de(!0),z(se.terrain),R(se.forecast),Ke({...se,offset:Ye,bearing:Dt(se.data)??180,season:N,day:V,weather:q})}}return()=>{m(te),te.length?te[0].warning&&!(te[0].lot&&te[0].verifyOnMap)?C(te[0].warning):te[0].regional&&!b&&C("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):C("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Ae(){he("주변 지도 읽는 중",async E=>{const[X,H]=await Promise.allSettled([Go(j,E),qo(j,{signal:E})]);if(X.status==="rejected")throw X.reason;const ce=X.value,te=[];return Vo(ce)?(H.status==="rejected"&&te.push("먼 지형은 불러오지 못했습니다."),()=>{g(ce),z(H.value||null),de(!0),S(Ye),w!==Ye&&R(null),C(te.join(" "))}):()=>C(ce.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const De=j&&Io(j,w);function me(){Te(),R(null),he("예보 확인 중",async E=>{const X=await kn(De,{signal:E,accepted:!0});return()=>{R(X),G("now"),L("now")}})}Q.useEffect(()=>{r||Re()},[r]);function We(){if(!j&&(u.trim()||x.province||p.length)){if(!p.length)return ze();const X=oe.current?.querySelector(".ns-options");X?.scrollIntoView({block:"nearest"}),X?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!y&&!U&&!F)return he("선택한 현장 불러오는 중",async X=>{const H=await zn(j,X,j.regional||N==="now"&&V==="now"&&q==="clear",!1,!0);return()=>{g(H.data),de(!j.regional),z(H.terrain),R(H.forecast),Ke({...H,osm:H.osm||j.osm,offset:Ye,bearing:Dt(H.data,Ye,K)??K??180,season:N,day:V,weather:q})}});if(U&&U.expiresAt<=Date.now())return R(null),C("예보가 만료되었습니다. 다시 조회해 주세요.");const E={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:Sn(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:De||{latitude:36.8,longitude:127},bearing:J,season:N,day:V,weather:q,data:fe?_:null,terrain:fe?k:null,offset:w,forecast:U};F?.detail&&E.data&&F.data===E.data&&F.offset===E.offset&&F.pin?.latitude===E.pin.latitude&&F.pin?.longitude===E.pin.longitude&&F.forecast===E.forecast&&F.terrain===E.terrain&&F.season===E.season&&F.day===E.day&&F.weather===E.weather&&(E.detail=F.detail),Ke(E)}function Ke(E){const X=pe();if(!X)return C("3D 화면을 준비 중입니다.");try{const H=ut(E);X.site.apply(H),E.data&&(!F?.data||ie&&(E.data!==F.data||E.offset!==F.offset||E.bearing!==F.bearing))&&Ce(X,E),E.data||Ve(X),T(E),ee(X.site.summary()),f(X.light()),E.detail&&W.current&&(W.current=null,O("")),s()}catch{Te(),C("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}Q.useEffect(()=>{if(!F?.detail||r)return;let E=!1;const X=us(F.detail,()=>n.current?.review?.site,({forecast:H,terrain:ce,data:te=F.data,detail:ae=null})=>{if(E||!n.current?.review)return;const se={...F,detail:ae,forecast:H,terrain:ce,data:te};try{n.current.review.site.apply(ut(se),!0),te!==F.data&&(g(te),ee(n.current.review.site.summary())),R(H),z(ce),T(se),ae||C(H?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Ue={...F,detail:ae};n.current.review.site.apply(ut(Ue)),T(Ue),C(ae?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{E=!0,X()}},[n,F,r]),Q.useEffect(()=>{if(!F)return;const E=new AbortController;let X=!1;async function H(){if(!(document.hidden||X||E.signal.aborted)){X=!0;try{let te=F;if(F.forecast)try{const ae=await kn(F.pin,{signal:E.signal,accepted:!0});if(E.signal.aborted)return;(ae.time!==F.forecast.time||ae.expiresAt!==F.forecast.expiresAt)&&(te={...F,forecast:ae},T(te),R(se=>se===F.forecast?ae:se))}catch{if(E.signal.aborted)return;if(R(null),F.data){const ae={...F,forecast:null};n.current?.review?.site.apply(ut(ae)),T(ae),C("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ve(n.current?.review),T(null),n.current?.review?.site.apply(null),C("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(te.day==="now"||te!==F)&&n.current?.review?.site.apply(ut(te),!0)}catch{Ve(n.current?.review),T(null),C("현장을 다시 적용해 주세요.")}finally{X=!1}}}const ce=setInterval(H,6e4);return document.addEventListener("visibilitychange",H),()=>{clearInterval(ce),E.abort(),document.removeEventListener("visibilitychange",H)}},[n,F]);const tt=(E,X,H,ce)=>P.jsx("div",{className:"ns-choices",role:"group","aria-label":E,children:Object.entries(X).map(([te,ae])=>P.jsx("button",{type:"button","aria-pressed":String(H)===te,onClick:()=>ce(te),children:ae},te))}),[at,ue]=pe()?.dimensions||[],be=Q.useMemo(()=>F?.data?.full&&at&&ue?Qn(F.data,F.bearing,F.offset,at,ue):null,[F,at,ue]),we=Y?.cutRoads||be?.road,Me=Y?.omitted||be?.building,Se=Y?.cutBridges||be?.bridge,_e=Se?we?"도로·교량":"교량":"도로",Fe=Q.useMemo(()=>eo(F?.data,F?.addressPin,F?.offset),[F]),xe=pe()?.bounds();return P.jsxs(P.Fragment,{children:[F?.data?.places?.length>0&&ie&&!d&&!l&&xe&&pe().element.parentElement&&yn.createPortal(P.jsx(ys,{canvas:pe().element,state:F,dimensions:pe().dimensions}),pe().element.parentElement),F&&!l&&xe&&pe().element.parentElement&&yn.createPortal(P.jsxs("div",{className:"ns-stamp","data-bearing":F.bearing,"data-buildings":F.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,xe.width-24)+"px"},children:[F.data&&!d&&P.jsx(bs,{canvas:pe().element,action:ie?"내 건물 확대":"주변 조감도",onPress:()=>ie?Ve(pe()):Ce(pe())}),P.jsxs(vs,{canvas:pe().element,shown:F,overlap:!!(we||Se||Me),children:[F.data?.missing||F.data?.truncated||!F.data&&F.emptyMap?P.jsx("span",{className:"ns-risk",children:F.emptyMap?"지도 자료 없음":F.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,we||Se||Me?P.jsx("span",{className:"ns-risk",children:we||Se?_e+" 겹침 가능 · "+(Me?"건물 겹침 가능":Se?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Fe?P.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),pe().element.parentElement),r&&P.jsxs("div",{className:"ns-editor",ref:oe,children:[P.jsxs("div",{className:"nr-row",children:[P.jsx("b",{children:"현장 위치"}),F?.data&&!d&&P.jsx("button",{type:"button",onClick:()=>{ie?Ve(pe()):Ce(pe()),s()},children:ie?"내 건물 확대":"주변 조감도"}),P.jsx("button",{type:"button",onClick:Ie,children:"내 위치"})]}),P.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),P.jsx(Bo,{region:x,onChange:E=>{Pe(),M(E),h("")}}),P.jsxs("div",{className:"ns-search",children:[P.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Eo(x),onKeyDown:E=>{E.key==="Enter"&&!E.nativeEvent.isComposing&&(u.trim()||b)&&!I&&(E.preventDefault(),ze())},onChange:E=>{Pe();const X=E.target.value;h(X),A.current=Jo(X,x,a,H=>{!H[0].exact&&(!H[0].regional||H[0].lot)&&m(H)})}}),!v&&P.jsx("button",{type:"button",disabled:!u.trim()&&!b||!!I,onClick:()=>ze(),children:b?"지도":Je?"검색":"위치 설정"})]}),p.length>0&&P.jsx(No,{api:n,bearing:K,openMap:b&&p[0]?.regional,points:p,onPick:ct,editor:!0,onAlternate:E=>{const X=x.town&&(!/[읍면]$/.test(x.town)||x.village)?E.number:E.address;h(X),ze(X)}}),(x.province||p[0]?.regional||j?.regional)&&P.jsx(to,{}),p[0]?.source==="OpenStreetMap"&&Vt(!0,!1),P.jsxs("details",{children:[P.jsx("summary",{children:"주소로 위치 찾기"}),P.jsx("small",{children:Yt.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),P.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),P.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),P.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:E=>{const X=E.target.files[0];X&&(Pe(),c(null),he("주소록 확인 중",async()=>{if(X.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const H=JSON.parse(await X.text());if(!Array.isArray(H)||!H.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{c(H),C("주소록 "+H.length+"건을 열었습니다.")}}))}})]}),j&&P.jsxs(P.Fragment,{children:[P.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),P.jsxs("div",{className:"nr-grid two",children:[!j.regional&&P.jsx("button",{type:"button",disabled:!!I,onClick:Ae,children:"주변 지도 보기"}),Yt.weather&&P.jsx("button",{type:"button",disabled:!!I,onClick:me,children:"현재 예보 조회"})]})]}),I&&P.jsx("div",{role:"status",children:I}),$&&P.jsx("div",{role:"status",className:"ns-notice",children:$}),y&&P.jsxs(P.Fragment,{children:[at&&ue?P.jsx(ws,{addressPin:Sn(j),data:_,offset:w,setOffset:E=>{Re(),R(null),S(E)},bearing:J,dimensions:[at,ue]}):P.jsx("small",{children:"건물 규격을 확인 중입니다."}),k&&P.jsxs("small",{children:["약 ",Math.round(k.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",P.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:k.source})," · ",k.accessedAt.slice(0,10)]}),P.jsxs("label",{children:[P.jsx("input",{type:"checkbox",checked:fe,onChange:E=>de(E.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),P.jsxs("b",{children:["건물 정면",B!=null&&" · 도로 평행 "+Math.round(J*10)%3600/10+"°"]}),P.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[B!=null&&P.jsx("button",{type:"button","aria-pressed":K==null,onClick:()=>ne(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((E,X)=>P.jsx("button",{type:"button","aria-pressed":(B==null?J:K)===X*90,onClick:()=>ne(X*90),children:E},E))]}),le&&P.jsx("small",{className:"ns-street",children:le}),y&&B==null&&P.jsxs("label",{children:["도로 방향 미확인 · ",J,"° ",P.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:J,onChange:E=>ne(+E.target.value)})]}),P.jsx("b",{children:"계절과 시간"}),tt("계절",{now:"현재",...gs},N,E=>{L(E),R(null)}),tt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},V,G),P.jsx("b",{children:"날씨"}),tt("날씨",Lt,U?"":q,E=>{Z(E),R(null)}),U&&P.jsxs("div",{className:"ns-forecast",children:[P.jsxs("b",{children:[Lt[U.weather]," · ",U.temperature," °C · 풍속 ",U.wind," m/s"]}),P.jsxs("small",{children:[U.time.replace("T"," ")," 한국 시각부터 ",U.periodHours,"시간 예보 · 강수량 ",U.precipitation,"mm"]}),Vt(!1,!0)]}),P.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",fe&&y?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Y&&F?.data===_&&fe&&F.bearing===J&&F.offset===w&&P.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Y.buildings,"개",Y.illustrated?" · 대장 면적 기반 배치 추정 "+Y.illustrated+"개":""," · 겹친 윤곽 ",Y.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Y.cutRoads,"곳",Y.cutBridges?" · 교량 "+Y.cutBridges+"곳":""]}),P.jsxs("div",{className:"ns-actions",children:[P.jsx("button",{type:"button",onClick:()=>{Pe(),M($t),c(null),h(""),G("now"),L("now"),Z("clear"),f(pe()?.light()),s()},children:"기본 복원"}),P.jsx("button",{type:"button",disabled:!!I,onClick:We,children:"3D에 적용"})]})]})]})}function Ms(e,o,i,a,c){const n=new Map;function r(s){const t=o?.__neoTexCache?.near,f=s?.material;if(!t||f?.map!==t||!f.isMeshBasicMaterial||!f.transparent||!s.userData.siteBackdrop||n.has(s))return;const d=f.clone(),u=s.geometry.parameters,h=s.position,p=({position:m})=>new Ne((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(a?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v1-"+Number(a),d.onBeforeCompile=function(m,x){f.onBeforeCompile.call(this,m,x),a&&(m.uniforms.yardKey={value:p(c[0])},m.uniforms.yardFill={value:p(c[1])},m.uniforms.yardRatio={value:new hn(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
        #include <common>
        ${a?`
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
        ${a?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},s.material=d,n.set(s,()=>{s.material===d&&(s.material=f),d.dispose()})}for(const s of e.children)r(s);const l=s=>r(s.child);return e.addEventListener("childadded",l),()=>{e.removeEventListener("childadded",l);for(const s of n.values())s();n.clear()}}const wt={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Cn={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function ks(e,o){const i=new AbortController,{signal:a}=i,c={url:e,texture:null,dispose(){i.abort(),c.texture?.dispose(),c.texture?.image.close(),c.texture=null}};return fetch(e,{signal:a}).then(async n=>{if(!n.ok||a.aborted)return;const r=await n.blob();if(a.aborted)return;const l=await createImageBitmap(r,0,512,2048,512,o?{resizeWidth:1024,resizeHeight:256}:{});if(a.aborted){l.close();return}const s=new So(l);s.flipY=!1,s.colorSpace=Hn,s.wrapS=pn,s.needsUpdate=!0,c.texture=s}).catch(()=>{}),c}const Jt={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Ss(e){return()=>(e=e*16807%2147483647)/2147483647}function js(e){const o=Uint8Array.from({length:16384},()=>e()*256),i=new St(o,128,128,Xn);return i.wrapS=i.wrapT=pn,i.generateMipmaps=!0,i.magFilter=jt,i.minFilter=zt,i.needsUpdate=!0,i}const ao=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function zs({profile:e,weather:o,night:i,season:a,mapped:c,grain:n,haze:r,horizon:l,lightDir:s,join:t}){return new qt({side:ko,depthWrite:!1,toneMapped:!1,uniforms:{grain:n,join:t,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:l},night:{value:i},cover:{value:e.clouds},lightDir:{value:s},sky:{value:i?new ge(529970):new ge(a.sky).lerp(r.value,e.clouds*.83)},autumn:{value:a===wt.autumn},photoWeight:{value:c||o==="fog"?0:o==="rain"||o==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ao}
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
      }`})}function As(e,o,i,a){const c=e.material,n=e.material=c.clone();return n.blending=wo,n.blendSrcAlpha=Mo,n.customProgramCacheKey=()=>c.customProgramCacheKey()+"|site-pavement-v1",n.onBeforeCompile=function(r,l){c.onBeforeCompile.call(this,r,l),r.uniforms.siteJoin=o,r.uniforms.siteGrain=i,r.uniforms.siteSnow={value:a},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{c.map=n.map,e.material=c,n.dispose()}}function Cs({w:e,d:o,h:i,size:a,weather:c,night:n,grain:r,haze:l,time:s}){const t=new st(new Mt(a*14,a*14),new qt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:l,time:s,height:{value:i},size:{value:a},halfSize:{value:new hn(e/2,o/2)},snow:{value:c==="snow"},rain:{value:c==="rain"},night:{value:n}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ao}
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
      }`}));return t.name="site-weather-ground",t.rotation.x=-Math.PI/2,t.position.set(e/2,.039,o/2),t}function Ps({size:e,w:o,d:i,h:a,weather:c,random:n,time:r,renderer:l,night:s}){const t=c==="snow",f=t?1:2,d=(l?.domElement?.width<850?1900:3900)*(t?1:2),u=new Float32Array(d*f*3);for(let x=0;x<d;x++){const M=x*f*3;u[M]=n()-.5,u[M+1]=n(),u[M+2]=n()-.5,t||u.copyWithin(M+3,M,M+3)}const h=new lt;h.setAttribute("position",new mt(u,3));const p=new qt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:t},night:{value:s},size:{value:e},room:{value:new Ne(o/2+.35,a+.45,i/2+.35)},ratio:{value:l?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=t?new zo(h,p):new Ao(h,p);return m.name=t?"site-snow":"site-rain",m.position.set(o/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function Ds(e){const o=new Uint8Array(36864);for(let a=0;a<1040;a++){const c=Math.pow(e(),.83)*45,n=e()*2*Math.PI,r=Math.round(48+c*Math.cos(n)),l=Math.round(48+c*Math.sin(n)),s=72+e()*127+l*.51;for(let t=-2;t<=2;t++)for(let f=-2;f<=2;f++)t*t+f*f>2||o.set([s,s,s,255],((l+t)*96+r+f)*4)}const i=new St(o,96,96);return i.generateMipmaps=!0,i.magFilter=jt,i.minFilter=zt,i.needsUpdate=!0,i}function _s({group:e,w:o,d:i,size:a,season:c,random:n,weather:r},l,s){const t=Kn.clamp(a*.5,10,19)+6.5,f=c===wt.winter;for(const d of[-1,0,1]){const u=new Gt;u.name="site-trees",u.position.set(o/2+d*(o/2+t),0,d?i/2:i+t),u.rotation.y=d*Math.PI/2,e.add(u),l.push({line:u,side:d});const h=(d?i:o)+t*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new Pt(new Mn(.64,1,1,6),new yt({color:6508610}),p*9),x=new Pt(new Mn(1,1,.085,16),new yt({color:r==="snow"?14213869:6577746}),p),M=new Pt(new Mt,new yt({map:s,alphaTest:.43,side:At}),p*99),b=new Pt(new Mt(5,5),new qt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);b.renderOrder=2,u.add(m,x,M,b);const v=new jo,A=new Ne(0,1,0),k=new ge,z=(y,g,w,S)=>{const j=w.clone().sub(g);v.position.lerpVectors(g,w,.5),v.scale.set(S,j.length(),S),v.quaternion.setFromUnitVectors(A,j.normalize()),v.updateMatrix(),m.setMatrixAt(y,v.matrix)};for(let y=0;y<p;y++){const g=h*((y+.38+n()*.24)/p-.5),w=n()*3.1,S=3.9+n()*2.7,j=new Ne(g,0,w),D=c.leaves[(y+d+1)%c.leaves.length];v.position.set(g,.043,w),v.rotation.set(0,0,0),v.scale.set(.76,1,.76),v.updateMatrix(),x.setMatrixAt(y,v.matrix),v.position.y=.055,v.rotation.x=-Math.PI/2,v.scale.set(1,1,1),v.updateMatrix(),b.setMatrixAt(y,v.matrix),z(9*y,j,new Ne(g,S*.93,w),S*.018);for(let _=0;_<9;_++){const N=_*2.4+g,L=.45+_*.062,V=S*(f?(1-L)*.29:(1-L)*.41),G=new Ne(g+V*Math.cos(N),S*L,w+V*Math.sin(N));_<8&&z(9*y+_+1,new Ne(g,S*(L-.21),w),G,S*.006);for(let q=0;q<11;q++){v.position.copy(G),v.position.x+=(n()-.5)*1.5,v.position.z+=(n()-.5)*1.5,v.position.y+=n()*.55,v.rotation.set((n()-.5)*2,q*1.76,n()-.5);const Z=S*(.19+n()*.13)*(f?1.3-L*.84:1);v.scale.set(Z,Z*(f?.75:1),1),v.updateMatrix();const K=y*99+_*11+q;M.setMatrixAt(K,v.matrix),k.setHex(D).multiplyScalar(.69+n()*.46+L*.31),r==="snow"&&k.lerp(new ge(15134450),q%3===0?.47:.12),M.setColorAt(K,k)}}}}}function Fs({scene:e,skyScene:o,camera:i,renderer:a,w:c,d:n,h:r,sun:l,sunRoof:s}){const t=e.userData.__neoBounds?.topH||r||4,f=Math.max(c,n,t,8),d=o?.children.find(y=>y.isMesh&&y.geometry.type==="SphereGeometry"),u=e.children.find(y=>y.userData.reviewGround),h=u?.material,p=e.children.find(y=>y.material?.isShadowMaterial)?.material,m={value:0};let x=null,M=0,b=null;function v(){b?.dispose(),b=null}function A(){if(!x)return;const{group:y,sky:g,original:w,lights:S,grain:j,foliage:D}=x;e.remove(y),e.fog=w.fog,w.resetPaving?.(),d&&(d.material=w.sky),h&&h.color.copy(w.ground),p&&(p.opacity=w.shadow),a&&(a.toneMappingExposure=w.exposure,a.shadowMap&&(a.shadowMap.needsUpdate=!0));for(const{light:_,color:N,intensity:L}of S)_.color.copy(N),_.intensity=L;y.traverse(_=>{_.isInstancedMesh&&_.dispose(),_.material?.dispose(),_.geometry?.dispose()}),g?.dispose(),j.value.dispose(),D?.dispose(),x=null}function k(y){if(!x)return!1;const{animated:g,original:w,sky:S,sides:j}=x,D=b?.texture,_=D&&S&&!S.uniforms.strip.value;if(S&&(S.uniforms.photo.value=D||w.sky.map,S.uniforms.withPhoto.value=!!w.sky.map,S.uniforms.strip.value=!!D),i){const N=i.position,L=N.x-c/2,V=N.z-n/2,G=Math.hypot(L,N.y-t*.4,V);if(w.resetPaving&&!x.mapped&&(x.join.value=Math.min(.087,Math.abs(N.y)/(f*5.75))),a&&x.darkMap){const q=Kn.smoothstep(G/f,3,13);a.toneMappingExposure=w.exposure*(.235+.067*q)}e.fog.near=Math.max(f*.06,G-f*.89),e.fog.far=e.fog.near+x.range*Math.max(f,x.minSpan);for(const{line:q,side:Z}of j)q.visible=N.y>t+9||(Z?Z*L:V)<Math.hypot(L,V)*.25}if(g){const N=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(y)?y:(N-M)/1e3)),M=N}return g||!!_}function z(y){if(A(),!y){b&&queueMicrotask(()=>{x||v()});return}const{weather:g="clear",night:w=!1,mapped:S=!1}=y,j=Object.hasOwn(Jt,g)?Jt[g]:Jt.clear,D=Object.hasOwn(wt,y.season)?wt[y.season]:wt.summer,_=Ss(32873),N=(g==="rain"||g==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,L={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:a?.toneMappingExposure},V=[l,s].filter(Boolean).map(C=>({light:C,color:C.color.clone(),intensity:C.intensity})),G=l?l.position.clone().sub(l.target.position).normalize():new Ne(.5,.8,-.3).normalize(),q=new Gt,Z=[];q.name="site-atmosphere";const K={value:js(_)},ne={value:new ge(oo(g,w))},fe=ne.value.clone();if(!S&&g!=="fog"){const C=w?g==="snow"?6385798:2635592:g==="rain"?5002847:g==="snow"?14017002:9145999;fe.lerp(new ge(C),.89)}const de={value:0};!S&&g!=="fog"&&d&&h?.isMeshBasicMaterial&&i&&(L.resetPaving=As(u,de,K,g==="snow"));const B={size:f,w:c,d:n,h:t,season:D,profile:j,weather:g,night:w,mapped:S,group:q,renderer:a,random:_,time:m,grain:K,haze:ne,horizon:fe,lightDir:G,join:de},J=d?zs(B):null,le=J&&!w&&!S&&g!=="fog"&&g!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Cn,y.season)?Cn[y.season]:null;(b?.url||null)!==le&&(v(),le&&(b=ks(le,globalThis.__neoLowMem||a?.capabilities?.maxTextureSize<2048)));const U=S||le?null:Ds(_),R=y.data?.distantBuildings?.length?g==="clear"?91:104:42;x={original:L,group:q,sky:J,mapped:S,darkMap:w&&S,grain:K,foliage:U,lights:V,sides:Z,join:de,range:j.range,animated:N,minSpan:g==="fog"?10:S?R:17},d&&(d.material=J),e.fog=new yo(fe,0,f*j.range),a&&(a.toneMappingExposure=L.exposure*(w?.205:g==="rain"?.73:1));for(const{light:C}of V)C.intensity*=w?.52:j.sunlight,C.color.lerp(new ge(w?9418736:D.sun),w?1:.55);h&&u.material.color.multiply(new ge(w?11780828:g==="rain"?7702166:g==="cloudy"?14936303:16777215)),p&&(p.opacity*=w?.44:j.sunlight),U&&_s(B,Z,U);const $=[];if(w){const C=Math.max(9,Math.min(35,f*.86)),I=new wn(16766639,C*C*3.42,C*3.6,2);I.position.set(c*.72,t*1.45,-C);const O=new wn(9812976,C*C*1.9,C*3.6,2);O.position.set(-C*1.1,t*1.55,n*.91),S&&(I.position.set(c*.76+C*.25,t*1.6,-C*.8),O.position.set(-C*.76,t*1.68,n+C*.63),I.intensity*=1.58,O.intensity*=2.12),$.push(I,O),q.add(I,O)}S&&(L.resetPaving=Ms(e,a,g,w,$)),(g==="rain"||g==="snow")&&q.add(Cs(B)),(g==="rain"||g==="snow")&&q.add(Ps(B)),q.traverse(C=>{C.userData.siteBackdrop=!0,C.userData.__noGtao=!0}),e.add(q),M=performance.now(),k(0),a?.shadowMap&&(a.shadowMap.needsUpdate=!0)}return{apply:z,update:k,get grain(){return x?.grain.value},dispose(){A(),v()}}}const Xe=256;let Pn;function Us(){const e=new Uint8Array(Xe*Xe*4);let o=2917;const i=()=>(o=o*16807%2147483647)/2147483647;for(let a=0;a<e.length;a+=4)e[a]=48+i()*19,e[a+1]=i()*255,e[a+2]=90+i()*90,e[a+3]=255;for(let a=0;a<540;a++){const c=i()*Xe,n=i()*Xe,r=4+i()*9,l=115+i()*112,s=40+155*i();for(let t=Math.floor(n-r);t<=n+r;t++)for(let f=Math.floor(c-r);f<=c+r;f++){const d=(f-c)/r,u=(t-n)/r,h=d*d+u*u;if(h>.9+i()*.19)continue;const p=4*((t+Xe)%Xe*Xe+(f+Xe)%Xe),m=l*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+i()*.25);e[p]=Math.min(255,m),e[p+2]=s}}return e}function io(){Pn??=Us();const e=new St(Pn,Xe,Xe);return e.wrapS=e.wrapT=pn,e.generateMipmaps=!0,e.minFilter=zt,e.magFilter=jt,e.needsUpdate=!0,e}const Dn={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Is(e,o){const i=new Ne(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:n,weather:r})=>{e.userData.leafSeason.value=n==="winter"?0:n==="spring"?.78:1,i.fromArray(Dn[n]||Dn.summer),r==="snow"?i.lerp(new Ne(1.6,1.3,1.55),.64):r==="rain"&&i.multiplyScalar(.83)},!o)return i;const a=io(),c=o.material;return c.addEventListener("dispose",()=>a.dispose()),c.onBeforeCompile=n=>{n.uniforms.plants={value:a},n.uniforms.seasonTint={value:i},n.vertexShader=`attribute vec3 cover; varying vec3 enKind;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover;`),n.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind;
`+n.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb*=tint*grain;`)},i}const ro=1520,He=1024,xt=He/ro,Zt=new WeakMap;function Bs(e){const o=new Uint8Array(He*He);let i=18e5;for(const{points:a,width:c}of e){const n=Math.min(18,Math.max(.65,c*xt*.5));for(let r=1;r<a.length;r++){let[l,s]=a[r-1],[t,f]=a[r];const d=Math.abs(t-l)<Math.abs(f-s);d&&([l,s]=[s,l],[t,f]=[f,t]),l>t&&([l,s,t,f]=[t,f,l,s]);const u=(t-l)*xt,h=(f-s)*xt;if(!(u>0))continue;const p=u*u+h*h;l=l*xt+(He-1)/2,s=s*xt+(He-1)/2;const m=Math.max(0,Math.ceil(l-n-1)),x=Math.min(He-1,l+u+n+1);for(let M=m;M<=x;M++){const b=s+h*Math.min(1,Math.max(0,(M-l)/u)),v=(n+1)*1.415,A=Math.max(0,Math.ceil(b-v)),k=Math.min(He-1,b+v);for(let z=A;z<=k;z++){if(--i<0)return null;const y=Math.max(0,Math.min(1,((M-l)*u+(z-s)*h)/p)),g=Math.sqrt((M-l-u*y)**2+(z-s-h*y)**2),w=d?M*He+z:z*He+M;o[w]=Math.max(o[w],Math.min(255,Math.round(255*(n+.5-g))))}}}}return o}function Es(e){if(!e?.length)return null;Zt.has(e)||Zt.set(e,Bs(e));const o=Zt.get(e);if(!o)return null;const i=new St(o,He,He,Xn);return i.generateMipmaps=!0,i.minFilter=zt,i.magFilter=jt,i.needsUpdate=!0,i}function Ns(e,{data:o,bearing:i=180,offset:a=[0,0]}){const c=e.attributes.position,n=new Uint8Array(c.count*3),r=i*Math.PI/180,l=Math.cos(r),s=Math.sin(r),t=o?.coverGrid;if(t)for(let f=0;f<c.count;f++){const d=c.getX(f),u=c.getY(f),h=a[0]+d*l+u*s,p=a[1]-d*s+u*l;n[3*f]=Math.round(Kt(t,h,p)*255),n[3*f+1]=Math.round(Kt(t,h,p,"field")*255),n[3*f+2]=Math.round(Kt(t,h,p,"grass")*255)}e.setAttribute("siteCover",new mt(n,3,!0))}function Ls(e){const o=e.attributes.position,i=new Uint8Array(o.count).fill(255);let a=1;for(;a<o.count&&o.getX(a)===o.getX(0);)a++;if(a>2&&o.count%a===0){const c=o.count/a;for(let n=0;n<o.count;n++){const r=Math.floor(n/a),l=n%a,s=o.getZ(n),t=o.getX(n),f=o.getY(n);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const M=u*(m===0?1:m===1?3:8),b=n+M*a,v=n+M;r+M>=0&&r+M<c&&(h=Math.max(h,(o.getZ(b)-s)/Math.abs(o.getX(b)-t))),l+M>=0&&l+M<a&&(p=Math.max(p,(o.getZ(v)-s)/Math.abs(o.getY(v)-f)))}d+=Math.min(1,h)+Math.min(1,p)}i[n]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new mt(i,1,!0))}const _n={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Fn={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},Vs=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Rs=`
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
    float street=texture2D(siteRoad,en/${ro}.+.5).r;
    float tail=smoothstep(${et-12}.,${et}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Xo}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ho).toFixed(3)};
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
`;function Ts(e,{w:o,d:i,grain:a,data:c,geometry:n,shore:r,weather:l="clear",season:s="summer",night:t,sun:f,bearing:d=180,offset:u=[0,0]}){const h=e.material,p=h.clone();Ls(n);const m=Es(c?.distantRoads),x=io(),M=d*Math.PI/180,b=new Float32Array([Math.cos(M),Math.sin(M),...u]),v=g=>{const w=new ge(g);return l==="snow"&&w.lerp(new ge(14937070),.81),l==="rain"&&w.multiplyScalar(.62),t&&w.multiply(new ge(3687519)),{value:w}},[A,k,z,y]=(_n[s]||_n.summer).map(v);return p.customProgramCacheKey=()=>h.customProgramCacheKey()+"|site-plane-1",p.onBeforeCompile=function(g,w){h.onBeforeCompile.call(this,g,w),Object.assign(g.uniforms,{siteRoad:{value:m},sitePaving:v(7567226),siteShore:{value:r||null},siteSand:v(14929832),siteGrid:{value:b},siteFoliage:{value:x},siteNoise:{value:a},sitePad:{value:new hn(o/2,i/2)},siteSunDir:{value:new Ne(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:A,siteField:k,siteGrass:z,siteSoil:y,siteHaze:{value:new ge(oo(l,t))},siteContrast:{value:t?.12:l==="clear"?1:.38},siteVisibility:{value:Fn[l]??Fn.clear}}),g.vertexShader=Vs+g.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),g.fragmentShader=Rs+g.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=p,()=>{e.material===p&&(h.map=p.map,e.material=h),m?.dispose(),x.dispose(),p.dispose()}}const pt=480,Un=32;function lo(e,o){const i=[0];for(let a=o;a<e&&a<=pt;a+=o)i.push(a);for(let a=pt+Un;a<e&&a<=2080;a+=Un)i.push(a);return i.push(e),[...i.slice(1).reverse().map(a=>-a),...i]}function In(e,o,i,a){if(!e?.length)return null;const c=lo(2112,a),n=c.length,r=new Uint8Array(n*n),l=s=>{let t=0,f=n-1;for(;f-t>1;){const d=t+f>>1;c[d]<=s?t=d:f=d}return t};for(const s of e){const t=Array.from({length:n},()=>[]);for(const f of[s.points,...s.holes||[]]){if(!f?.length)continue;let[d,u]=kt(f.at(-1),i,o);for(const h of f){const[p,m]=kt(h,i,o),x=Math.min(u,m),M=Math.max(u,m),b=v=>u===m?d:d+(p-d)*(v-u)/(m-u);for(let v=l(x),A=l(M);v<=A;v++){const k=c[v];x<=k&&k<M&&t[v].push(b(k));const z=u===m?d:b(Math.max(x,k)),y=u===m?p:b(Math.min(M,c[v+1]));if(Math.max(z,y)<c[0]||Math.min(z,y)>c.at(-1)||x>c.at(-1)||M<c[0])continue;const g=l(Math.min(z,y)),w=l(Math.max(z,y))+1;for(let S=g;S<=w;S++)r[v*n+S]=r[(v+1)*n+S]=1}d=p,u=m}}t.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=l(f[u-1]),p=l(f[u]);for(let m=h;m<=p;m++)c[m]>=f[u-1]&&c[m]<=f[u]&&(r[d*n+m]=1)}})}return(s,t)=>!!r[l(t)*n+l(s)]}function Os(e,o,i){const a=e.indexOf(0),c=o.indexOf(0),n=o.length;let r,l;const s={minimum:-1/0,ground:0};return(t,f)=>{if(t===r&&f===l||(r=t,l=f,s.minimum=-1/0,s.ground=0,a<0||c<0||!Number.isFinite(t)||!Number.isFinite(f)))return s;const d=t<0?-1:1,u=f<0?-1:1;let h=a-(t<0?1:0),p=c-(f<0?1:0),m=0;function x(M,b){s.minimum=Math.max(s.minimum,(b-.2)/M+1.7),M===1&&(s.ground=b)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<n;){const M=t===0?1/0:e[t>0?h+1:h]/t,b=f===0?1/0:o[f>0?p+1:p]/f,v=Math.min(M,b,1),A=e[h+1]-e[h],k=o[p+1]-o[p],z=h*n+p,y=i.getZ(z),g=i.getZ(z+n+1),w=t/A-f/k;if(w!==0){const _=(e[h]/A-o[p]/k)/w;_>m&&_<v&&x(_,y+(g-y)*(t*_-e[h])/A)}const S=(t*v-e[h])/A,j=(f*v-o[p])/k,D=i.getZ(z+(S>j?n:1));if(x(v,y*(1-Math.max(S,j))+D*Math.abs(S-j)+g*Math.min(S,j)),v===1)break;M<=b&&(h+=d),b<=M&&(p+=u),m=v}return s}}const ve=16,vt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ws({terrain:e,bearing:o=180,offset:i=[0,0],w:a,d:c,data:n,connected:r=!1}){if(typeof e?.elevation!="function")return null;const l=e.elevation(...i);if(!Number.isFinite(l))return null;const s=(n?.full?.land||n?.land||[]).filter(k=>k.kind==="water"&&k.points?.length>2).map(k=>{let z=1/0,y=1/0,g=-1/0,w=-1/0;for(const[S,j]of k.points)z=Math.min(z,S),g=Math.max(g,S),w=Math.max(w,j),y=Math.min(y,j);return{a:k,l:z-44,b:y-44,r:g+44,t:w+44}}),t=o*Math.PI/180,f=Math.cos(t),d=Math.sin(t),u=r?pt/ve:16,h=2*u+1,p=new Float32Array(h*h),m=r?In(e.coast,i,o,ve):null,x=r&&e.coast?.length?[...(n?.land||[]).filter(k=>k.kind==="beach"),...n?.distantBeach||[]]:null,M=In(x,i,o,ve);let b=0;function v(k,z){const y=Math.hypot(k,z);if(y>=2064||m?.(k,z))return 0;const g=i[0]-k*f-z*d,w=i[1]+k*d-z*f,S=Math.max(Math.abs(k)-a/2,Math.abs(z)-c/2);let j=vt((S-ve)/32);if(r&&(j*=vt((2064-y)/220)),M?.(k,z)&&(j*=.12),r||(j*=vt((243-y)/55)*vt((224-Math.max(Math.abs(g),Math.abs(w)))/45)),!j)return 0;for(const{a:V,l:G,b:q,r:Z,t:K}of s){if(g<G||g>Z||w<q||w>K)continue;const ne=Math.sqrt(Le(V,[g,w],!0));if(j=Math.min(j,vt((ne-23)/21)),j===0)break}if(!j)return 0;const D=y>2e3?2e3/y:1,_=i[0]+(g-i[0])*D,N=i[1]+(w-i[1])*D,L=e.edgeWeight?.(_,N)??1;return L?((e.surfaceElevation??e.elevation)(_,N)-l)*L*j:0}for(let k=-u;k<=u;k++)for(let z=-u;z<=u;z++){const y=v(k*ve,z*ve);if(!Number.isFinite(y))return null;p[(k+u)*h+z+u]=y,b=Math.max(b,Math.abs(y))}if(!r&&b<.25)return null;function A(k,z){if(r&&Math.max(Math.abs(k),Math.abs(z))>=pt){const N=v(k,z);return Number.isFinite(N)?N:0}const y=k/ve+u,g=z/ve+u,w=Math.floor(y),S=Math.floor(g);if(w<0||w>=h-1||S<0||S>=h-1)return 0;const j=y-w,D=g-S,_=w*h+S;return(1-Math.max(j,D))*p[_]+Math.min(j,D)*p[_+h+1]+(j>D?(j-D)*p[_+h]:(D-j)*p[_+1])}return r&&(A.connected=!0),A}function Gs(e,o,i,a,c){let n=Math.min(e(o,i),e(a,c));e.connected&&Math.max(Math.abs(o),Math.abs(i),Math.abs(a),Math.abs(c))>=pt&&(n=Math.min(n,e((o+a)/2,(i+c)/2)));for(let r=0;r<3;r++){const l=r===0?o:r===1?i:o-i,s=r===0?a:r===1?c:a-c,t=Math.max(l,s);for(let f=(Math.floor(Math.min(l,s)/ve)+1)*ve;f<t;f+=ve){const d=(f-l)/(s-l);n=Math.min(n,e(o+(a-o)*d,i+(c-i)*d))}}return n}function ln(e,o){if(!o)return;const i=Object.entries(e.attributes).filter(([s])=>s!=="normal"),a=i.map(()=>[]),c=e.attributes.position,n=s=>i.flatMap(([,t])=>Array.from(t.array.subarray(s*t.itemSize,(s+1)*t.itemSize))),r=s=>{let t=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,t++)a[f].push(t===1?s[t]+o(s[0],s[2]):s[t])}};function l(s,t){if(t===3){for(let b=2;b<s.length;b++)r(s[0]),r(s[b-1]),r(s[b]);return}const f=b=>t===0?b[0]:t===1?b[2]:b[0]-b[2];let d=1/0,u=-1/0;for(const b of s)d=Math.min(d,f(b)),u=Math.max(u,f(b));const h=Math.round((d+u)/(2*ve))*ve;if(h<=d+1e-5||h>=u-1e-5)return l(s,t+1);const p=[],m=[];let x=s.at(-1),M=f(x)-h;for(const b of s){const v=f(b)-h;if(M*v<0){const A=M/(M-v),k=x.map((z,y)=>z+(b[y]-z)*A);p.push(k),m.push(k)}v<=0&&p.push(b),v>=0&&m.push(b),x=b,M=v}p.length>=3&&l(p,t),m.length>=3&&l(m,t)}for(let s=0;s<c.count;s+=3)l([n(s),n(s+1),n(s+2)],0);i.forEach(([s,t],f)=>e.setAttribute(s,new mt(new t.array.constructor(a[f]),t.itemSize,t.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function qs(e){const o=e.attributes.position.array,i=e.index.array,a=new Float32Array(o.length);for(let n=0;n<i.length;n+=3){const r=3*i[n],l=3*i[n+1],s=3*i[n+2],t=o[s]-o[l],f=o[s+1]-o[l+1],d=o[s+2]-o[l+2],u=o[r]-o[l],h=o[r+1]-o[l+1],p=o[r+2]-o[l+2],m=f*p-d*h,x=d*u-t*p,M=t*h-f*u;for(let b=n;b<n+3;b++){const v=3*i[b];a[v]+=m,a[v+1]+=x,a[v+2]+=M}}for(let n=0;n<a.length;n+=3){const r=a[n],l=a[n+1],s=a[n+2],t=1/(Math.sqrt(r*r+l*l+s*s)||1);a[n]=r*t,a[n+1]=l*t,a[n+2]=s*t}const c=new mt(a,3);c.needsUpdate=!0,e.setAttribute("normal",c)}function co(e,o,i=!1,a=!1){const{width:c,height:n}=e.parameters,r=o.connected?pt/ve:16,l=M=>{if(o.connected)return lo(a?Math.max(M/2,2112):M/2,ve);const b=[-M/2];for(let v=-r;v<=r;v++)Math.abs(v*ve)<M/2&&b.push(v*ve);return b.push(M/2),b},s=l(c),t=l(n),f=[],d=[],u=[],h=t.length;function p(M,b){const v=i?M:-M,A=-b,k=f.length/3;return f.push(v,A,o(M,b)),d.push(v/c+.5,A/n+.5),k}for(const M of s)for(const b of t)p(M,b);function m(M,b,v){i?u.push(M,v,b):u.push(M,b,v)}for(let M=0;M<s.length-1;M++)for(let b=0;b<h-1;b++){const v=M*h+b,A=v+h,k=v+h+1,z=v+1,y=s[M],g=t[b],w=s[M+1],S=t[b+1];if(w-y===ve&&S-g===ve||Math.max(Math.abs(y),Math.abs(g),Math.abs(w),Math.abs(S))>r*ve){m(v,A,k),m(v,k,z);continue}const j=ve*(Math.floor(y/ve)-Math.floor(g/ve));if(y-S>=j||w-g<=j){m(v,A,k),m(v,k,z);continue}const D=[[v,y,g],[A,w,g],[k,w,S],[z,y,S]],_=[],N=[];for(let L=0;L<4;L++){const[V,G,q]=D[L],[,Z,K]=D[(L+1)%4],ne=G-q-j,fe=Z-K-j;if(ne>=0&&_.push(V),ne<=0&&N.push(V),ne*fe<0){const de=p(G+(Z-G)*ne/(ne-fe),q+(K-q)*ne/(ne-fe));_.push(de),N.push(de)}}for(const L of[_,N])for(let V=2;V<L.length;V++)m(L[0],L[V-1],L[V])}const x=new lt;return x.setAttribute("position",new Oe(f,3)),x.setAttribute("uv",new Oe(d,2)),x.setIndex(u),qs(x),x.parameters={...e.parameters},a&&!i&&(x.orbitSurface=Os(s,t,x.attributes.position)),x}function Xs(e,o,i){if(!o)return;const a=new Map;function c(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const l=r.geometry,s=co(l,o,!1,!!r.userData.reviewGround);let t;o.connected&&r.userData.reviewGround&&i?.grain&&r.material?.isMeshBasicMaterial&&(Ns(s,i),t=Ts(r,{...i,geometry:s})),a.set(r,{original:l,placed:s,reset:t}),r.geometry=s}const n=r=>c(r.child);return e.traverse(c),e.addEventListener("childadded",n),()=>{e.removeEventListener("childadded",n);for(const[r,{original:l,placed:s,reset:t}]of a)t?.(),r.geometry===s&&(r.geometry=l),s.dispose();a.clear()}}function Hs(e,o,i,a,c,n,r){const l=c-i,s=r-a;let[t,f]=e.at(-1);for(const[d,u]of e){const h=d-t,p=u-f,m=l*p-s*h;if(Math.abs(m)>1e-8){const x=((t-i)*p-(f-a)*h)/m;if(x>0&&x<1&&1.2+x*(n-1.2)<o+.25){const M=((t-i)*s-(f-a)*l)/m;if(M>=0&&M<=1)return!0}}t=d,f=u}return!1}function Bn({mesh:e,parts:o},i,a,c,n,r){let l=!1,s=0;for(const u of o){const h=r||!i.some(([p,m])=>u.rings.some(x=>Hs(x,u.H,p,m,a,c,n)));h&&s++,u.mesh.visible!==h&&(u.mesh.visible=h,l=!0)}if(!l)return!1;if(e.visible=s>0,!s)return!0;const t=e.geometry;if(s===o.length&&!t.index)return!0;if(!t.index){const u=t.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);t.setIndex(new mt(h,1).setUsage(Co))}const f=t.index;let d=0;for(const u of o)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,t.setDrawRange(0,d),!0}const Ks=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],$s=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ys(e){if(typeof e!="string"||e.length>100)return;const o=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(o))return;const i=Ks.filter(t=>t[1].test(o));if(i.length!==1)return;const[a,,c,n,r,l,s]=i[0];return{id:a,shell:c,accent:n,roof:r,stripe:l,signHeight:s,rise:1,...$s.get(o)}}function Rt(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Js(e,o,i){const a=new Map;for(let c=0,n=e.length-1;c<e.length;n=c++){const[r,l]=e[n],s=e[c][0]-r,t=e[c][1]-l,f=Math.hypot(s,t),d=Rt(f);if(d<6||d>=16||Math.abs(s*o+t*i)>=f*.4)continue;const u=Math.sign(s*i-t*o),h=u*((r+s*.5)*o+(l+t*.5)*i)+f*.35;(!a.has(u)||a.get(u).score<h)&&a.set(u,{score:h,i:c})}return new Set([...a.values()].map(c=>c.i))}const En=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Zs(e){const o=new Map,i=[];function a(c,n,r){const l=c,s=n==="ipark2021";if(o.has(l))return o.get(l);const t=document.createElement("canvas"),f=n==="raemian2021"?384:128;t.width=s?f:512,t.height=s?512:f;const d=t.getContext("2d");if(!d)return;d.translate(t.width/2,t.height/2),s&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(c).width));d.font="bold "+u+"px sans-serif",d.fillText(c,0,0);const h=new $n(t);h.colorSpace=Hn,h.anisotropy=4;const p=new Yn({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(o.set(l,p),En.has(n)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!o.has(l))return;const x=n==="ipark2021"?500/m.naturalWidth:1.14,M=m.naturalWidth*x,b=m.naturalHeight*x;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-M/2,-b/2,M,b),s){const v=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>v,p.onBeforeCompile=A=>{A.fragmentShader=A.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+v)},p.needsUpdate=!0}p.userData.mark=n,h.needsUpdate=!0,e?.()},m.src=En.get(n),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(c,n,r,l,s,t,f,d,u){if(!globalThis.document||!r)return;const h=Math.hypot(t,f);if(Rt(h)<6)return;const p=u?.mark,m=a(r,p,u?.inverse);if(!m)return;const x=p==="ipark2021"?4:p==="raemian2021"?.75:.25,M=.5+(u?.stripe??.24)*.5,b=d*(u?.signHeight??.78),v=Math.min(h*(2-2*M-.09),x===4?2.3:p?7.6:9.6,(d-b-.55)*2/x);if(v<=0)return;const A=new st(new Mt(v,v*x),m);A.name="단지 외벽 · "+r,A.userData.siteBackdrop=A.userData.__noGtao=!0,A.position.set(l+t*M-f*.07/h,b+(n.base||0),s+f*M+t*.07/h),A.rotation.y=-Math.atan2(f,t),A.scale.x=-1,i.push({owner:n,mesh:A}),c.add(A)},show(c){for(const{mesh:n,owner:r}of i)n.visible=r.mesh.visible;for(const n of o.values())n.opacity=c?.48:.95},dispose(){for(const c of o.values())c.map.dispose(),c.dispose();o.clear()}}}const Qs=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],ea=[8424592,9606806,7572872,8750981,9605258],it=e=>e-Math.floor(e),Nn=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],cn=1e-9,fo=e=>e>=17-cn;function ta(e,o,i,a,c,n){if(i<3||o?.industrial===!1||i>=10&&!o?.industrial||!fo(a)||o?.residential||o?.levels||o?.housingFloors||o?.sign||o?.size||o?.holes?.length||o?.floors&&o.floors!==1)return 0;let r=1/0,l=-1/0,s=1/0,t=-1/0;for(const[u,h]of e){const p=u*c+h*n,m=h*c-u*n;r=Math.min(r,p),l=Math.max(l,p),s=Math.min(s,m),t=Math.max(t,m)}const f=l-r,d=t-s;return d>=8-cn&&a>=f*.85-cn&&Math.abs(mn(e))>=1.8*f*d?a:0}function na(e,o,i){let a=1/0,c=1/0,n=0,r=1,l=0;for(let x=0,M=e.length-1;x<e.length;M=x++){const[b,v]=e[x],A=b-e[M][0],k=v-e[M][1];a=Math.min(a,b),c=Math.min(c,v);const z=Math.hypot(A,k);if(!z||z<n)continue;const y=A<0||A===0&&k<0?-1:1,g=A*y/z,w=k*y/z;(z>n||g>r||g===r&&w>l)&&(n=z,r=g||0,l=w||0)}const s=it(Math.sin(Math.round(a*10)*.73+Math.round(c*10)*.31+o*1.7)*4573.49),t=it(s*23.37),f=ta(e,i,o,n,r,l),d=i?.residential?5:f?4:i?.floors?1:o<10&&fo(n)?4:o>24?t<.52?3:t<.84?5:2:o>11?t<.36?1:t<.74?2:5:t<.72?1:2,u=Math.floor(it(s*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:ea[Math.floor(it(s*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*it(s*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(o/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&o>=18){let x=0;for(const k of i.sign)x=Math.imul(x,31)+k.charCodeAt(0)>>>0;const M=Ys(i.sign);if(M)return{kind:d,seed:it(x*.61803398875),pitch:3.8,levels:m,ux:r,uy:l,design:M,shell:M.shell,accent:M.accent,roof:M.roof};const[b,v,A]=Nn[x%Nn.length];return{kind:d,seed:it(x*.61803398875),pitch:3.8,levels:m,roof:A,shell:b,accent:v,ux:r,uy:l}}return i?.levels?{kind:d,seed:s,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:l}:{kind:d,seed:s,pitch:p,levels:m,roof:h,shell:Qs[d-1][u],ux:r,uy:l,hall:f}}const oa=`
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
`,sa=`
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
`,aa=900,_t=.72,Ln=12;function ia(e){const o=e.length,i=e.map(([l,s],t)=>{const[f,d]=e[(t+1)%o],u=Math.hypot(f-l,d-s);return{x:l,z:s,l:u,dx:(f-l)/u,dz:(d-s)/u}});let a=1/0,c=1;const n=[];for(let l=0;l<o;l++){const s=i.at(l-1),t=i[l],f=1+s.dx*t.dx+s.dz*t.dz;if(f<.22)return null;const d=(s.dz+t.dz)/f,u=-(s.dx+t.dx)/f;c=Math.max(c,Math.hypot(d,u)),n.push([d,u]);for(const h of i){if(h===s||h===t)continue;const p=t.x-h.x,m=t.z-h.z,x=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));a=Math.min(a,Math.hypot(p-x*h.dx,m-x*h.dz))}}const r=Math.min(.26,.41*a/c);return r>=.075?{edges:i,inner:n.map(([l,s],t)=>[i[t].x+r*l,i[t].z+r*s])}:null}function ra(e){const o=e.reduce((r,l)=>r+l.x,0)/e.length,i=e.reduce((r,l)=>r+l.z,0)/e.length;let a=null,c=-1/0;function n(r,l){let s=!1,t=1/0;for(const d of e){const u=r-d.x,h=l-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));t=Math.min(t,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>l!=d.z+d.dz*d.l>l&&u<h*d.dx/d.dz&&(s=!s)}const f=Math.min(t,6)-.06*Math.hypot(r-o,l-i);s&&t>4.16&&f>c+1e-6&&(c=f,a=[r,l])}n(o,i);for(const r of e)r.l>7&&n(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return a}function la({ring:e,H:o,U:i,V:a,shell:c,roof:n,quad:r,budget:l}){const s=e.length,t=2*s;if(s>36||t>l)return null;const f=ia(e);if(!f)return null;const{inner:d,edges:u}=f,h=n.clone().multiplyScalar(.52),p=c.clone().multiplyScalar(1.09),m=([g,w])=>{const S=g-e[0][0],j=w-e[0][1];return[g,o+_t,w,(S*i+j*a)/4,(-S*a+j*i)/4,-1]},x=([g,w],S)=>[g,o+S,w];for(let g=0,w=s-1;g<s;w=g++)r(m(e[w]),m(e[g]),m(d[g]),m(d[w]),p),r(x(d[g],0),x(d[w],0),x(d[w],_t),x(d[g],_t),h);const M={rise:_t,quads:t};if(o<24||l-t<Ln)return M;const b=ra(u);if(!b)return M;const v=(g,w,S,j=!1)=>[b[0]+g*i-w*a,o+S,b[1]+g*a+w*i,g/3,w/3,j?-1:0],A=(g,w,S=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,D])=>v(j*(2.45+w),D*(1.65+w),g,S)),k=A(.035,0),z=A(1.93,0),y=A(2.12,.09);r(...A(.035,.29),h);for(let g=0,w=3;g<4;w=g++)r(k[w],k[g],z[g],z[w],c),r(z[w],z[g],y[g],y[w],h);r(...A(2.12,.09,!0),p);for(const g of[-1.68,1.68])r(v(-1.5,g,.93),v(-.1,g,.93),v(-.1,g,1.52),v(-1.5,g,1.52),h);return M.quads+=Ln,M}const ca={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},fa=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,o])=>o.map(i=>[i,e]))),ua=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function da(e){const o=e.roadClass==="track",i=ua.has(e.roadClass),a=o&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[c,n]=ca[fa.get(e.surface)||(a?"loose":"plain")],r=c>=3,l=e.lanes,s=!r&&!i&&!o&&Number.isInteger(l)&&l>0&&l<=12?l:0,t=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new ge(n);c===0&&!e.surface&&(o||i)&&f.setHex(o?9012346:9737101);const d=r||i||o?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new ge(8948104);return{paving:f,curb:u,margin:d,info:[c,s,t,i?2:o?1:0]}}function ha(){const e=[];return{startRoad(o,i){const a=da(o);return e.push({first:i,info:a.info}),a},bindRoads(o){const i=o.attributes.position.count,a=new Uint8Array(i*4);for(let c=0;c<e.length;c++){const{first:n,info:r}=e[c],l=e[c+1]?.first??i;for(let s=n;s<l;s++)a.set(r,s*4)}o.setAttribute("roadInfo",new Po(a,4)),e.length=0}}}const pa=`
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
`;function ma(){const e={value:0},o={value:0},i={value:0},a=r=>{const l=new Jn({vertexColors:!0,side:At,roughness:r?.98:.8});return l.customProgramCacheKey=()=>r?"site-road-finish-v4":"site-facade-v2",l.onBeforeCompile=s=>{Object.assign(s.uniforms,{siteNight:e,siteWet:o,siteSnow:i});const t=`varying vec3 sitePos; varying vec4 siteUV;
`+(r?`varying vec4 surfaceInfo;
`:"");s.vertexShader=t+(r?`attribute vec4 roadInfo;
`:"")+`attribute vec4 street;
`+s.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${r?"surfaceInfo=roadInfo;":""}`),s.fragmentShader=t+`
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
      `+s.fragmentShader.replace("#include <color_fragment>",`
        #include <color_fragment>
        vec2 groundUV=sitePos.xz;
        float pores=hashSite(floor(groundUV*29.));
        float mottling=noiseSite(groundUV*1.2)*.25+noiseSite(groundUV*.17)*.5+pores*.25;
        `+(r?pa:oa)),s.fragmentShader=s.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(r?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),r?s.fragmentShader=s.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):s.fragmentShader=s.fragmentShader.replace("#include <opaque_fragment>",`
        ${sa}
        #include <opaque_fragment>`)},l},c=a(!0),n=a(!1);return{road:c,wall:n,...ha(),apply(r){e.value=+!!r.night,o.value=+(r.weather==="rain"),i.value=+(r.weather==="snow")},dispose(){c.dispose(),n.dispose()}}}function ga(e,o=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,a=320,c=document.createElement("canvas");c.width=c.height=i;const n=c.getContext("2d");if(!n)return null;const r=new $n(c),l=new Yn({map:r,transparent:!0,depthWrite:!1,color:924456}),s=new st(new Mt(a,a),l);s.position.y=.145,s.rotation.x=-Math.PI/2,s.renderOrder=4,s.userData.siteBackdrop=!0,s.userData.__noGtao=!0;let t="",f;function d(u,h,p,m){f=[u,h,p,m];const[x,M,b]=p?.dir||[.42,.76,-.35],v=-x/Math.max(M,.26),A=-b/Math.max(M,.26),k=[v.toFixed(2),A.toFixed(2),h,u,m].join("/");if(k!==t){t=k,n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,i,i),n.setTransform(i/a,0,0,i/a,i/2,i/2),n.fillStyle="white",n.globalAlpha=h?.06:u==="clear"?.35:.14,n.beginPath();for(const{pts:z,H:y,owner:g}of e){if(g?.mesh?.visible===!1)continue;const w=v*y,S=A*y;for(let j=0,D=z.length-1;j<z.length;D=j++){const[_,N]=z[D],[L,V]=z[j];(L-_)*S-(V-N)*w<=0||(n.moveTo(_,N),n.lineTo(L,V),n.lineTo(L+w,V+S),n.lineTo(_+w,N+S),n.closePath())}}n.fill();for(const{x:z,z:y,r:g,h:w,evergreen:S}of o){const j=v*w*.66,D=A*w*.66;if(!(Math.abs(z)>a/2+30||Math.abs(y)>a/2+30)){n.fillStyle="white",n.globalAlpha=.19,n.beginPath(),n.arc(z,y,.46*g,0,Math.PI*2),n.fill(),n.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!S?.3:1);for(let _=0;_<5;_++){const N=_*2.4+z,L=_?.43*g:0;n.beginPath(),n.arc(z+j*(.83+.09*_)+L*Math.cos(N),y+D*(.83+.09*_)+L*Math.sin(N),g*(_?.53:.74),0,Math.PI*2),n.fill()}}}n.lineJoin="round",n.strokeStyle="white";for(const{pts:z,owner:y}of e)if(y?.mesh?.visible!==!1){n.beginPath();for(const[g,w]of z)n.lineTo(g,w);n.closePath();for(const[g,w]of[[6,.065],[3,.105],[1,.22]])n.lineWidth=g,n.globalAlpha=w,n.stroke()}r.needsUpdate=!0}}return{mesh:s,paint:d,refresh(){f&&(t="",d(...f))},dispose(){s.geometry.dispose(),l.dispose(),r.dispose()}}}function xa(e,o,{e:i,s:a}){const c=i.dx*o.dz-i.dz*o.dx,n=Math.min(o.half,i.r*.88)*Math.abs(c),r=e.get(i.line)||[];for(const l of[-1,1]){const s=a+l*i.r/c,t=Math.min(1.5,.38*i.r);s<-t||s>o.length+t||r.push({c:o,side:l,at:s,half:n})}r.length&&e.set(i.line,r)}function va(e,o,i,a){if(!o?.length)return[];const{a:c,b:n,normalA:r,normalB:l,side:s,width:t}=e,f=[(c[1]-n[1])/a,(n[0]-c[0])/a],d=(v,A=f)=>v.map((k,z)=>k-s*(t/2+.15)*A[z]),u=d(c,r),h=d(n,l),[p,m]=i(u),[x,M]=i(h),b=[];for(const v of o){if(v.side!==s)continue;const{c:A,at:k,half:z}=v,y=(x-p)*A.dz-(M-m)*A.dx;if(Math.abs(y)<.76*Math.hypot(x-p,M-m)||Math.abs(y)<.01)continue;const g=((A.x-p)*A.dz-(A.z-m)*A.dx)/y,w=(p-A.x+(x-p)*g)*A.dx+(m-A.z+(M-m)*g)*A.dz;if(Math.abs(w-k)>1.6)continue;const S=g*a,j=z*a/Math.abs(y);if(S+j+1.2<0||S-j-1.2>a)continue;const D=u.map((_,N)=>_+(h[N]-_)*g);b.push({lo:S-j,hi:S+j,point:D})}return b}function ba(e,o,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:a,hi:c,point:n})=>o>a-1.2&&o<c+1.2&&Le(e,n,!1)<2.25)}function ya(e,o){const i=[];for(const{lo:c,hi:n}of e)for(const r of[c-1.2,c,n,n+1.2])r>.001&&r<o-.001&&i.push(r);function a(c){let n=0;for(const{lo:r,hi:l}of e)n=Math.max(n,1-Math.max(r-c,c-l,0)/1.2);return n}return{rows:i,depth:a}}function Vn(e,o){const i=[],a=new Map;for(const n of e){const r=n.width/2;if(!(r>=1.5))continue;let l=0;for(let s=1;s<n.points.length;s++){const[t,f]=n.points[s-1],[d,u]=n.points[s],h=Math.hypot(d-t,u-f);h<.01||(i.push({line:n,x:t,z:f,u:d,v:u,start:l,length:h,r,dx:(d-t)/h,dz:(u-f)/h,left:Math.min(t,d)-r,right:Math.max(t,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),l+=h)}}function c(n,r,l,s,t){if(n.r<3)return;const f=a.get(n.line)||[],d=n.start+Math.max(0,Math.min(r,n.length)),u=(l.r+n.r*t+.55)/s,h=Math.min(18,u);let p=d-h,m=d+h;if(o){const x=o.get(n.line)||[];x.push([p,m]),o.set(n.line,x)}if(u>18){let x=Math.max(-r,-u),M=Math.min(n.length-r,u);const b=n.dx*l.dx+n.dz*l.dz;if(Math.abs(b)>1e-8){const v=(n.x+r*n.dx-l.x)*l.dx+(n.z+r*n.dz-l.z)*l.dz,A=n.r*s+.55,k=(-A-v)/b,z=(l.length+A-v)/b,y=(-.55-v)*b,g=(l.length+.55-v)*b,w=(l.r+.55)*s;x=Math.max(x,Math.min(k,z),Math.min(y,g)-w),M=Math.min(M,Math.max(k,z),Math.max(y,g)+w)}M>x&&(p=Math.min(p,n.start+r+x),m=Math.max(m,n.start+r+M))}f.push([p,m]),a.set(n.line,f)}i.sort((n,r)=>n.left-r.left);for(let n=0;n<i.length;n++){const r=i[n];for(let l=n+1;l<i.length&&i[l].left<=r.right;l++){const s=i[l];if(r.line===s.line||r.high<s.low||r.low>s.high||r.r<3&&s.r<3||r.line.bridge===!0!=(s.line.bridge===!0))continue;const t=r.dx*s.dz-r.dz*s.dx,f=Math.abs(t);if(f<.2)continue;const d=s.x-r.x,u=s.z-r.z,h=(d*s.dz-u*s.dx)/t,p=(d*r.dz-u*r.dx)/t;if(h<-s.r||h>r.length+s.r||p<-r.r||p>s.length+r.r)continue;const m=Math.abs(r.dx*s.dx+r.dz*s.dz);c(r,h,s,f,m),c(s,p,r,f,m)}}for(const n of a.values())n.sort((r,l)=>r[0]-l[0]);return a}function uo(e,o,i){if(!e)return[[0,1,1]];const a=[];let c=0;for(const[n,r]of e){if(n>=o+i)break;const l=Math.max(0,(n-o)/i),s=Math.min(1,(r-o)/i);s<=c||(l>c&&a.push([c,l,1]),a.at(-1)?.[2]===0?a.at(-1)[1]=s:a.push([Math.max(c,l),s,0]),c=s)}return c<1&&a.push([c,1,1]),a}function ho(e,o){const i=[];for(let a=1;a<e.length-1;a++){const[c,n]=e[a],r=e[a-1],l=e[a+1],s=c-r[0],t=n-r[1],f=l[0]-c,d=l[1]-n,u=Math.hypot(s,t),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(s*f+t*d)/(u*h);p<.5||o*Math.abs(s*d-t*f)/(u*h*p)>.45*Math.min(u,h)||(i[a]=[(t/u+d/h)/p,-(s/u+f/h)/p])}return i}const wa=new Set(["primary","secondary","tertiary"]),Ma=new Set(["minor","residential","unclassified","service"]),po=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Tt=e=>!!e&&e!=="no"&&e!=="0",mo=e=>Tt(e.bridge)||Tt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function ka(e){const o=wa.has(e.roadClass);return(o||Ma.has(e.roadClass))&&!Tt(e.ramp)&&!Tt(e.motorroad)&&!mo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||o&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Sa(e,o){const i=e?.points;if(![1,2,3].includes(e?.kind)||mo(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(po))return;const a=i.map(o),[c,n]=a[0],[r,l]=a.at(-1),s=Math.hypot(r-c,l-n);if(!Number.isFinite(s)||s<2||s>74)return;const t=(r-c)/s,f=(l-n)/s;let d=0;for(const[u,h]of a){const p=(u-c)*t+(h-n)*f;if(p<d-.06||Math.abs((u-c)*f-(h-n)*t)>.62)return;d=p}return{x:c,z:n,dx:t,dz:f,length:s,kind:e.kind,half:e.kind===3?2.5:1.7}}function ja(e,o){const i=[];for(const a of e.roads){if(!a||!ka(a)||!Array.isArray(a.points)||a.points.length<2)continue;if(i.length+a.points.length>6144)return[];if(!a.points.every(po))continue;const c=a.points.map(o),n=a.width/2,r=ho(c,n+.45),l=[];let s=0;for(let t=1;t<c.length;t++){const[f,d]=c[t-1],[u,h]=c[t],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,x=(h-d)/p,M={x:f,z:d,dx:m,dz:x,len:p,start:s,r:n,line:a,edges:l,p:r[t-1],q:r[t]};l.push(M),i.push(M),s+=p}}return i}function za(e,o){const i=[];for(const a of o){const c=a.dz*e.dx-a.dx*e.dz;if(Math.abs(c)<.86)continue;const n=e.x-a.x,r=e.z-a.z,l=(r*e.dx-n*e.dz)/c;if(l<-.001||l>a.len+.001)continue;const s=(r*a.dx-n*a.dz)/c,t=s*Math.abs(c),f=(e.length-s)*Math.abs(c);if(Math.min(t,f)<a.r*.48)continue;const d=a.start+Math.max(0,Math.min(l,a.len));if(i.some(m=>m.e.line===a.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=a.r-.42,h=-Math.min(u,(c>0?t:f)-.12),p=Math.min(u,(c>0?f:t)-.12);p-h<2||i.push({e:a,at:d,s,lo:h,hi:p,skew:(a.dx*e.dx+a.dz*e.dz)/c})}return i.sort((a,c)=>a.s-c.s),i.some((a,c)=>c&&a.s-i[c-1].s<a.e.r+i[c-1].e.r-.1)?[]:i}function Aa(e,{e:o,at:i,lo:a,hi:c,skew:n},r,l,s){const t=Math.min(e.half,o.r*.88),f=e.kind===1?[[-t,-t+.14],[t-.14,t]]:e.kind===3?[[-t,-.16],[.16,t]]:[[-t,t]],d=e.kind===1?1:Math.max(3,Math.round((c-a)/.92)),u=(c-a)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,x=-1/0;for(let M=0;M<d;M++){const b=a+M*u+h,v=a+(M+1)*u-h,A=i+(b+v)*n*.5,k=e.kind===1?(v-b)*n*.5:0;for(const[z,y]of f){const g=A+z,w=A+y,S=g-Math.abs(k),j=w+Math.abs(k);if(m=Math.min(m,S),x=Math.max(x,j),S<0||j>o.edges.at(-1).start+o.edges.at(-1).len)return;for(const D of o.edges){if(D.start>=j)break;if(D.start+D.len<=S)continue;if(D.dx*o.dx+D.dz*o.dz<.955||p.length>=s)return;const _=(L,V)=>{const G=Math.min(1,Math.max(0,(L-D.start)/D.len)),q=(D.p?.[0]??D.dz)*(1-G)+(D.q?.[0]??D.dz)*G,Z=(D.p?.[1]??-D.dx)*(1-G)+(D.q?.[1]??-D.dx)*G;return[D.x+D.dx*D.len*G+V*q,.132,D.z+D.dz*D.len*G+V*Z]},N=[_(g+k,v),_(g-k,b),_(w-k,b),_(w+k,v)];if(![0,2].some(L=>N.every(V=>V[L]>(L===0?r:l)/2+.35)||N.every(V=>V[L]<-(L===0?r:l)/2-.35)))return;p.push(N)}}}return p.length?{pieces:p,start:m,end:x}:null}function Ca(e,o,i,a,c=new Map,n){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=ja(e,o);if(!r.length)return[];const l=globalThis.window?.__neoMemTier?176:416,s=[],t=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Sa(u,o)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=r.length)<0||s.length>=l)break;if(!rn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,a/2+.35))for(const h of za(u,r)){const p=h.e.line,m=t.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const x=Aa(u,h,i,a,l-s.length);!x||m.some(([M,b])=>M<x.end+.1&&b>x.start-.1)||(m.push([x.start-.1,x.end+.1]),t.set(p,m),n&&xa(n,u,h),s.push(...x.pieces))}}for(const[u,h]of t)c.set(u,[...c.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return s}const Pa=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Da(e,o,i){const a=e.points;if(e.bridge||!Pa.has(e.roadClass)||a.length<3||i.left<4)return e;const c=e.width,n=c/2;if(!(c>=3&&c<=40))return e;const r=[a[0]];let l=0;for(let s=1;s<a.length-1;s++){const t=a[s],[f,d]=t,u=f-a[s-1][0],h=d-a[s-1][1],p=a[s+1][0]-f,m=a[s+1][1]-d,x=Math.hypot(u,h),M=Math.hypot(p,m);l+=x;const b=Math.atan2(u*m-h*p,u*p+h*m),v=Math.abs(b);if(v<.045||v>1.96||Math.min(x,M)<.85){r.push(t);continue}const A=Math.tan(v/2),k=Math.min(Math.max(13,c*3.1),.43*Math.min(x,M)/A,Math.min(3.4,c*.29)/(1-Math.cos(v/2))),z=k*A,y=Math.max(3,Math.ceil(v/.063));if(k<n+3.2||y>i.left||o?.some(([_,N])=>_<l+z&&N>l-z)){r.push(t);continue}const g=u/x,w=h/x,S=Math.sign(b),j=f-g*z,D=d-w*z;r.push([j,D]);for(let _=1;_<y;_++){const N=v*_/y,L=k*Math.sin(N),V=S*k*(1-Math.cos(N));r.push([j+g*L-w*V,D+w*L+g*V])}r.push([f+z*p/M,d+z*m/M]),i.left-=y}return r.push(a.at(-1)),r.length===a.length?e:{...e,points:r}}function _a(e){const o=new Map,i=Vn(e.roads,o),a={left:640},c=new Map,n=e.roads.map(l=>{const s=Da(l,o.get(l),a);return s!==l&&c.set(l,s),s});if(!c.size)return{visual:e,junctions:i};const r={...e,roads:n};return e.full&&(r.full={...e.full,roads:e.full.roads.map(l=>c.get(l)||l)}),{visual:r,junctions:Vn(n)}}const Fa=new ge(5398890),Ua=new ge(12502728),Qt=new ge(3752776),Ft=.12,dt=.24,Ut=.31;function Ia(e,o,i,a,c,n=Fa){const r=[];for(const[u,h]of e){const p=r.at(-1);if(!p){r.push({x:u,z:h,along:0});continue}const m=u-p.x,x=h-p.z,M=Math.hypot(m,x);M<.01||(p.n=[x/M,-m/M],r.push({x:u,z:h,along:p.along+M}))}if(r.length<2)return;const l=r.at(-1).along,s=Math.min(1.5,l/3),t=[],f=[],d=o+.45;for(let u=0;u<r.length;u++){const h=r[u],p=r[u-1]?.n||h.n,m=h.n||p,x=p[0]*m[0]+p[1]*m[1];h.nx=x<-.5?m[0]:(p[0]+m[0])/(1+x),h.nz=x<-.5?m[1]:(p[1]+m[1])/(1+x),t.push([h.x-h.nx*o,h.z-h.nz*o]),f.push([h.x+h.nx*o,h.z+h.nz*o])}c.push({pts:t.concat(f.reverse()),H:dt});for(let u=1;u<r.length;u++){const h=r[u-1],p=r[u],m=p.along-h.along,x=(b,v,A,k=0,z=0)=>{const y=(b-h.along)/m,g=Math.max(0,Math.min(1,b/s,(l-b)/s));return[h.x+(p.x-h.x)*y+v*(h.nx+(p.nx-h.nx)*y),A===0?0:Ft+(A-Ft)*g,h.z+(p.z-h.z)*y+v*(h.nz+(p.nz-h.nz)*y),v,b,k,z]},M=b=>a(x(b,-d,Ft),x(b,d,Ft),x(b,d,0),x(b,-d,0),Qt);u===1&&M(0),u===r.length-1&&M(l);for(const[b,v,A]of uo(i,h.along,m)){let k=h.along+b*m;const z=h.along+v*m;for(const y of[s,l-s,z])if(!(y<=k||y>z)){a(x(k,o,dt,o,A),x(k,-o,dt,o,A),x(y,-o,dt,o,A),x(y,o,dt,o,A),n);for(const g of[-1,1]){const w=(S,j,D,_,N)=>a(x(k,S*g,j),x(y,S*g,j),x(y,D*g,_),x(k,D*g,_),N);w(o,dt,o+.12,Ut,Qt),w(o+.12,Ut,d,Ut,Ua),w(d,Ut,d,0,Qt)}k=y}}}}const go=new Set(["primary","secondary","tertiary"]),xo=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),fn=e=>Array.isArray(e)&&e.length===2&&e.every(o=>Number.isFinite(o)&&Math.abs(o)<2e3),bt=e=>e!=null&&!["no","false","0"].includes(String(e));function Ba(e){return e.frontage===!1?!1:(go.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!bt(e.bridge)&&!bt(e.tunnel)&&!e.tracktype&&!bt(e.ramp)&&!bt(e.motorroad)&&![e.subclass,e.highway].some(o=>o==="motorway"||o==="trunk"||o?.endsWith?.("_link"))&&(!e.surface||xo.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ea(e,o){const i=o>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",o>0?"left":"right"].includes(e.sidewalk)}function Na(e){const o=[];for(const i of e.slice(0,650)){const a=i?.points;if(!Array.isArray(a)||a.length<3||a.length>128||!a.every(fn))continue;let c=0,n=0;for(const[r,l]of a)c+=r,n+=l;o.push([c/a.length,n/a.length])}return o}function La({a:e,dx:o,dy:i,length:a},c){let n=0;for(const[r,l]of c){const s=r-e[0],t=l-e[1],f=s*o+t*i;if(f>=-30&&f<=a+30&&Math.abs(o*t-i*s)<=60&&++n>=3)return!0}return!1}function Va(e,o){const{line:i,a,dx:c,dy:n,length:r}=e;let l=0,s;for(const t of o){if(t.line===i||!(t.oneway||e.oneway)||Math.abs(t.dx*c+t.dy*n)<.94)continue;const f=t.a[0]-a[0],d=t.a[1]-a[1],u=f*c+d*n,h=u+t.length*(t.dx*c+t.dy*n),p=Math.max(0,Math.min(u,h)),m=Math.min(r,Math.max(u,h));if(m<=p)continue;const x=m-p<Math.min(4,.6*r,.6*t.length);if(x&&(e.explicit||t.explicit||!e.oneway||!t.oneway))continue;const M=((p+m)*.5-u)/(h-u),b=c*d-n*f+M*t.length*(c*t.dy-n*t.dx),v=(i.width+t.line.width)*.5;if(Math.abs(b)<v*.55||Math.abs(b)>v+10)continue;const A=b>0?1:2;if(x){const k=s;if(s={q:t,side:A,span:m-p},!k||k.side!==A||k.q.line!==t.line||k.q.index+1!==t.index||k.q.dx*t.dx+k.q.dy*t.dy<1-1e-8||Math.abs(t.dx*c+t.dy*n)<1-1e-8||k.span+m-p<r-1e-8)continue}l|=A}return l}function Ra(e,o,i){if(!e||e.index+1!==o.index)return;const a=e.dx*o.dx+e.dy*o.dy;if(a<-1e-9)return;const c=(e.dx*o.dy-e.dy*o.dx)/(1+a),n=i*c;(a<.5?(Math.abs(i)+o.edge.width/2)*Math.abs(c):Math.abs(n))>.45*Math.min(e.length,o.length)||(e.edge.normalB=o.edge.normalA=[-(e.dy+o.dy)/(1+a),(e.dx+o.dx)/(1+a)],e.edge.b=o.edge.a=[o.edge.a[0]+o.dx*n,o.edge.a[1]+o.dy*n])}function Ta(e){if(!Array.isArray(e?.roads))return[];const o=Na(Array.isArray(e.buildings)?e.buildings:[]),i=[],a=[];let c=2048;for(const r of e.roads.slice(0,130)){if(!r||!Ba(r)||!Array.isArray(r.points))continue;const l=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,s=bt(r.oneway)||r.paintFlow==="one-way";for(let t=1;t<r.points.length&&c>0&&i.length<768;t++,c--){const f=r.points[t-1],d=r.points[t];if(!fn(f)||!fn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&i.push({line:r,explicit:l,oneway:s,index:t,a:f,b:d,dx:u/p,dy:h/p,length:p})}}i.sort((r,l)=>Number(l.explicit)-Number(r.explicit));const n=new Map;for(const r of i){const{line:l,a:s,b:t,dx:f,dy:d,explicit:u}=r,h=l.lanes>=4&&l.width>=10&&xo.has(l.surface);if(!u&&(!go.has(l.roadClass)||l.width<5||!h&&!La(r,o)))continue;const p=Va(r,i),m=l.width>=10||l.lanes>=4?2.4:2;for(const x of[1,-1]){if(p&(x>0?1:2)||Ea(l,x)===!1)continue;const M=x>0?l.walkWidthLeft:l.walkWidthRight,b=Number.isFinite(M)&&M>=.8&&M<=10?M:m,v=x*(l.width*.5+b*.5+.15),A=([y,g])=>[y-d*v,g+f*v],k={a:A(s),b:A(t),width:b,owner:l,side:x},z=n.get(x);if(z?.line===l&&Ra(z,{...r,edge:k},v),n.set(x,{...r,edge:k}),a.push(k),a.length===384)return a}}return a}const Rn=e=>Number.isFinite(e)&&Math.abs(e)<=et+.01,Oa=e=>Array.isArray(e)&&e.length===2&&Rn(e[0])&&Rn(e[1]),xn=(e,o)=>Array.isArray(e)&&e.length>=o&&e.length<=256&&e.every(Oa),en=e=>xn(e,3)&&Math.abs(mn(e))>2,tn=(e,o)=>Array.isArray(e)?e.slice(0,o):[],Ot=(e,o)=>Math.hypot(e[0]-o[0],e[1]-o[1]),un=(e,o,i)=>[e[0]+(o[0]-e[0])*i,e[1]+(o[1]-e[1])*i];function Wa({latitude:e,longitude:o}={}){const i=[[0,-et],[0,et],[1,-et],[1,et]];if(Number.isFinite(e)&&Number.isFinite(o)){const a=e*Math.PI/180,c=2**14,n=2*Math.PI*6378137*Math.cos(a)/c,r=(o+180)*c/360,l=(1-Math.asinh(Math.tan(a))/Math.PI)*c/2;i.push([0,(Math.round(r)-r)*n],[1,(l-Math.round(l))*n])}return(a,c)=>i.some(([n,r])=>Math.abs(a[n]-r)<.05&&Math.abs(c[n]-r)<.05)}function vo(e,o,i,a){const c=Ot(o,i);if(c<2)return!1;const n=(i[0]-o[0])/c,r=(i[1]-o[1])/c,l=d=>(d[0]-o[0])*n+(d[1]-o[1])*r,s=d=>(d[0]-o[0])*r-(d[1]-o[1])*n,t=l(e.a),f=l(e.b);return Math.min(t,f)>=-1.5&&Math.max(t,f)<=c+1.5&&Math.abs(t-f)>=.96*Ot(e.a,e.b)&&Math.max(Math.abs(s(e.a)),Math.abs(s(e.b)))<=a}function Ga(e,o,i,a){const c=e.full?.roads||e.roads;if(!Array.isArray(c)||c.length>650||e.missing||e.gaps?.length)return;let n=4e5;for(const r of o){if(r.kind==="hedge")continue;const l=un(r.a,r.b,.5);for(const s of i){const t=s.points;if(n-=t.length,n<0)return;if(s.holes?.length||!t.some((u,h)=>{const p=t[(h+1)%t.length];return!a(u,p)&&vo(r,u,p,8)}))continue;const f=Le(s,l,!0);if(f<.25||f>64)continue;c.every(u=>!xn(u?.points,2)||(n-=u.points.length,n<0)?!1:Le(u,l,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function qa(e){const o=[],i=Wa(e?.origin||{}),a=new Set;let c=1600;function n(t,f,d,u=!1){const h=Ot(t,f);if(h<.5||h>c||o.length>=160||i(t,f))return;const p=[t,f].map(m=>m.map(x=>Math.round(x*10)).join(",")).sort().join("/");a.has(p)||(a.add(p),c-=h,o.push({a:t.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const t of tn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(t?.kind)||!xn(t.points,2))){for(let f=1;f<t.points.length;f++)if(n(t.points[f-1],t.points[f],t.kind),o.length>=160||c<.5)break e}if(!e?.estates?.length&&!o.length)return o;const r=tn(e.buildings,650).filter(t=>{if(!t?.residential||typeof t.sign!="string"||!t.sign.trim()||!en(t.points))return!1;const f=t.housingFloors??t.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(t.height)&&t.height>=18)&&Math.abs(mn(t.points))>=240});if(!r.length)return o;if(!e.estates?.length)return Ga(e,o,r,i),o;const l=o.filter(t=>t.kind!=="hedge");let s=5e5;for(const t of tn(e.estates,20)){if(!en(t?.points)||t.kind&&!["estate","residential"].includes(t.kind))continue;const{points:f,holes:d=[]}=t;if(!Array.isArray(d)||d.length>16||!d.every(en))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(s-=u,s>=0&&Le(t,p,!0)===0);if(!r.some(p=>p.points.every(h))){if(s<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],x=f[(p+1)%f.length],M=Ot(m,x);if(i(m,x))continue;for(const g of l)!g.residential&&vo(g,m,x,1.5)&&(g.residential=!0);if(M<6||o.length>=160||c<.5)continue;const b=(x[0]-m[0])/M,v=(x[1]-m[1])/M,A=g=>(g[0]-m[0])*b+(g[1]-m[1])*v,k=g=>Math.abs((g[0]-m[0])*v-(g[1]-m[1])*b)<1.5;if(o.some(g=>k(g.a)&&k(g.b)&&Math.min(A(g.a),A(g.b))<M&&Math.max(A(g.a),A(g.b))>0))continue;const z=Math.ceil(M/32),y=Math.min(3,M*.2)/M;for(let g=0;g<z&&(n(un(m,x,g/z+y),un(m,x,(g+1)/z-y),"hedge",!0),!(o.length>=160||c<.5));g++);}}return o}function Xa(e,o,i,a,c=[0,0],n){const r=Ta(e),l=qa(e),s=[];if(!r.length&&!l.length)return s;const t=(k,z)=>k&&k[0]*k[0]+k[1]*k[1]>4/3?Math.hypot(...k)*(z/2+.15):0,f=r.reduce((k,z)=>Math.max(k,z.width*.5+.75,t(z.normalA,z.width),t(z.normalB,z.width)),2),d=new Map,u=k=>Math.floor(k/14),h=e.full||e;let p=42e3,m=12e5;function x(k,z,y=!1,g=!1){const w=k.points;if(!w?.length)return;let S=1/0,j=1/0,D=-1/0,_=-1/0;for(const[V,G]of w)S=Math.min(S,V),D=Math.max(D,V),j=Math.min(j,G),_=Math.max(_,G);const N=z+f,L={row:k,r:z,closed:y,gate:g,cost:w.length+(k.holes||[]).reduce((V,G)=>V+G.length,0)};for(let V=u(S-N);V<=u(D+N);V++)for(let G=u(j-N);G<=u(_+N);G++){if(--p<0)return;const q=V*100+G;d.has(q)||d.set(q,[]),d.get(q).push(L)}}for(const k of h.roads||[])k.bridge||x(k,Math.min(20,k.width/2||2.5)+.33);for(const k of h.buildings||[])x(k,.32,!0);for(const k of e.extra||[])x(k,.32,!0);for(const k of h.land||[])["water","beach"].includes(k.kind)&&x(k,.3,!0);for(const k of e.gates||[])x({points:[k]},2.5,!1,!0);const M=new Set;for(const k of e.roads||[])!k.bridge&&Le(k,c,!1)<(k.width/2)**2&&M.add(k);const b=(k,z,y,g,w)=>{const[S,j]=o(k);if(Math.max(Math.abs(k[0]),Math.abs(k[1]))+z>et||no(e,k)||!M.has(y)&&Math.abs(S)<i/2+z+1&&Math.abs(j)<a/2+z+1)return!1;for(const{row:D,r:_,closed:N,gate:L,cost:V}of d.get(u(k[0])*100+u(k[1]))||[]){if(D===y||L&&y)continue;if((m-=V)<0||(L?(D.points[0][0]-k[0])**2+(D.points[0][1]-k[1])**2:Le(D,k,N))<(_+z)**2&&!(w.length&&ba(D,g,w)))return!1}return!0};let v=9e3;function A(k){const{a:z,b:y,owner:g,kind:w="walk",residential:S,side:j,normalA:D,normalB:_}=k,N=k.width??(w==="hedge"?.76:S?.5:.24),L=y[0]-z[0],V=y[1]-z[1],G=Math.hypot(L,V);if(!(G>.05))return;const q=Math.ceil(G/1.25),Z=U=>[z[0]+L*U/q,z[1]+V*U/q],K=g?va(k,n?.get(g),o,G):[],ne=Math.hypot(N/2,G/(2*q)),fe=t(D,N),de=t(_,N),B=fe&&!b(z,fe,g,0,K),J=de&&!b(y,de,g,G,K);let le=-1;for(let U=0;U<=q;U++){if(--v<0||m<0||p<0||s.length>=420)return;if(U<q&&!(U===0&&B)&&!(U===q-1&&J)&&b(Z(U+.5),ne,g,(U+.5)*G/q,K))le<0&&(le=U);else if(le>=0){if((U-le)*G/q>=Math.min(G,w==="walk"?1.6:.8)){const R={a:Z(le),b:Z(U),kind:w,width:N,residential:S,side:j,dropA:le>0,dropB:U<q,normalA:le===0?D:null,normalB:U===q?_:null},$=le*G/q;if(K.length&&(R.bands=K.filter(C=>C.hi+1.2>$&&C.lo-1.2<U*G/q).map(C=>({lo:C.lo-$,hi:C.hi-$}))),w==="walk"&&(R.normalA||R.normalB)){const C=F=>F?(L*F[0]+V*F[1])/G:0,I=j*(C(R.normalB)-C(R.normalA)),O=(U-le)*G/q;O+Math.min((-N/2-.15)*I,N/2*I)>.001?s.push(R):I<0&&R.dropA!==R.dropB&&!R.bands?.length&&(R.backLimit=(O-.02)/-I,s.push(R))}else s.push(R)}le=-1}}}for(const k of r)A(k);for(const{a:k,b:z,width:y}of s)x({points:[k,z]},y/2);for(const k of l)A(k);return s}const Ha=`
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
`;function Ka(){const e=new yt({side:At}),o={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=a=>{o.value=+(a==="rain"),i.value=+(a==="snow")},e.onBeforeCompile=a=>{Object.assign(a.uniforms,{edgeRain:o,edgeSnow:i}),a.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
edgeUV=edge;edgePos=position;`),a.fragmentShader=`
      varying vec4 edgeUV; varying vec3 edgePos;
      uniform float edgeRain,edgeSnow;
      float edgeHash(vec2 a){
        vec3 p=fract(a.xyx*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+a.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ha)},e}function $a(e,o,i){if(!e.length)return null;const a=[],c=[];let n=0,r=0;function l(u,h,p){for(const m of[u,h,p])a.push(m[0],m[1],m[2]),c.push(m[3],m[4],m[5],m[6])}function s(u,h,p,m){l(u,h,p),l(p,m,u)}const t=o([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:x,dropA:M,dropB:b,side:v,normalA:A,normalB:k,bands:z,backLimit:y}of e){let ne=function(U,R,$,C,I,O){const F=ee=>[[-$,C],[-$,I],[$,I],[$,C]].map(([W,oe])=>{const re=K(ee,W,oe);return re[6]=O,re}),T=F(U),Y=F(R);for(let ee=0;ee<4;ee++){const W=(ee+1)%4;s(T[ee],T[W],Y[W],Y[ee])}s(...T),s(...Y.reverse())},le=function(U){V?V!==2&&s(...U):(s(U[0],U[1],U[3],U[6]),l(U[1],U[2],U[3]),s(U[3],U[4],U[5],U[6]))};const[g,w]=o(u),[S,j]=o(h),D=Math.hypot(S-g,j-w),_=(S-g)/D,N=(j-w)/D,L=p*.5,V={walk:0,wall:1,fence:2,hedge:3}[m],G=U=>{if(!U)return[-N,_];const R=o(U);return[R[0]-t[0],R[1]-t[1]]},q=G(A),Z=G(k),K=(U,R,$)=>{const C=U/D,I=q[0]*(1-C)+Z[0]*C,O=q[1]*(1-C)+Z[1]*C;return[g+_*U+I*R,$,w+N*U+O*R,U,V?$:R*v,L,V]};if(V?r+=D:n+=D,x){const U=m==="hedge",R=U?.41:m==="wall"?1.44:1.03;if(ne(0,D,U?.33:.135,0,R,4),ne(0,D,U?.37:.175,R,R+.085,6),!U){const $=Math.max(1,Math.round((D-.5)/4.2));for(let C=0;C<=$;C++){const I=.25+(D-.5)*C/$;if(C&&D<1.05)break;ne(I-.206,I+.206,.206,0,R+.24,5),ne(I-.245,I+.245,.245,R+.24,R+.34,6)}continue}}const fe=z?.length?ya(z,D):null,de=U=>{const R=m==="hedge",$=m==="fence",C=Math.min(1,M?U:1,b?D-U:1);if(!V){const Y=fe?.depth(U)??0,ee=y??L,W=Math.min(C,1-Y),oe=.126+.144*W,re=[K(U,(-L-.15)*v,.06),K(U,(-L-.15)*v,oe-.022),K(U,(-L-.127)*v,oe),K(U,(-L-.025)*v,oe),K(U,-L*v,.126+.124*W),K(U,ee*v,.126+.124*C),K(U,ee*v,.06)];if(Y)for(const ie of re)ie[6]=-Y;return re}const I=R?.94+.055*Math.sin((g+w+U)*1.7):1.31,O=R?L*(.81+.07*Math.sin(g+3*U+w)):L;if($)return[K(U,0,0),K(U,0,I)];const F=x?.495:0,T=x?.294:L;return[K(U,-T,F),K(U,-O,I),K(U,O,I),K(U,T,F)]},B=[0];if(m==="hedge")for(let U=1.6;U<D-.25;U+=1.6)B.push(U);if(!V){const U=Math.min(1,D/2);M&&B.push(U),b&&D-U>B.at(-1)&&B.push(D-U)}if(fe){B.push(...fe.rows),B.sort((U,R)=>U-R);for(let U=B.length-1;U>0;U--)B[U]-B[U-1]<.001&&B.splice(U,1)}B.push(D);let J=de(0);A||le(J);for(const U of B.slice(1)){const R=de(U);for(let $=1;$<R.length;$++)s(J[$-1],J[$],R[$],R[$-1]);J=R}k||le(J)}const f=new lt;f.setAttribute("position",new Oe(a,3)),f.setAttribute("edge",new Oe(c,4)),i?ln(f,i):f.computeVertexNormals();const d=new st(f,Ka());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:n,boundaryMetres:r}),d.receiveShadow=!0,d}const rt=1024,nn=rt/2;let Tn;function Ya(){const e=new Uint8Array(rt*rt*4);let o=3417;const i=()=>(o=o*16807%2147483647)/2147483647;for(let a=0;a<4;a++){let n=function(l,s,t,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*t)+Math.abs(p*f)),x=Math.ceil(Math.abs(p*t)+Math.abs(h*f)),M=1/(t*t),b=1/(f*f);for(let v=Math.max(4,Math.floor(s)-x);v<=Math.min(nn-5,s+x);v++){const A=v-s;for(let k=Math.max(4,Math.floor(l)-m);k<=Math.min(nn-5,l+m);k++){const z=k-l,y=h*z+p*A,g=h*A-p*z;if(y*y*M+g*g*b>1)continue;const w=(c+v*rt+k)*4;u&&v>88?(e[w]=Math.min(255,u*(g>0?1.1:.88)),e[w+2]=255):u||(e[w+1]=255),e[w+3]=255}}},r=function(l,s,t,f,d,u){const h=Math.cos(t)*f,p=Math.sin(t)*f;if(n(l+h*.5,s+p*.5,f*.56,d,t,0),l+=h,s+=p,u>0){const m=(i()-.5)*.52+(Math.PI/2-t)*.28;for(let x=-1;x<=1;x++){const M=t+m+x*(.48+i()*.6),b=x===0?.75+i()*.12:.55+i()*.24;r(l-x*x*h*.19,s-x*x*p*.19,M,f*b,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*s;for(let x=0;x<(u?9:19);x++){const M=i()*6.283,b=Math.sqrt(i())*(u?16:27),v=3+i()*5;n(l+Math.cos(M)*b,s+Math.sin(M)*b,v,v*(.32+.29*i()),M+i()*.8,m*(.6+i()*.76))}}};const c=nn*((a&1)+(a>>1)*rt);r(256,6,1.57+(i()-.5)*.2,115,6,5);for(const l of[-1,1])r(256,56,1.57+l*(.64+.34*i()),85+i()*15,4,4)}return e}function Ja(){Tn??=Ya();const e=new St(Tn,rt,rt);return e.generateMipmaps=!0,e.minFilter=zt,e.magFilter=jt,e.needsUpdate=!0,e}const It=new ge(6640192),On=[6454582,8426309,5467701,6193214,3628611].map(e=>new ge(e)),on=2*Math.PI,Wn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Za(e,o,i,a,c,n,r,l=0){const{pos:s,rgb:t,norm:f,uv:d,index:u}=e;let h=1021+((c+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*On.length),x=On[m],M=m===4&&p()>.32,b=a*(M?3.56:2.83+.85*p()),v=n+on*p();e.shadows.push({x:o,z:i,r:a,h:b,evergreen:M});function A(y,g,w,S,j,D,_,N,L,V,G){return s.push(o+y,l+g,i+w),f.push(S,j,D),t.push(_.r*N,_.g*N,_.b*N),d.push(L,V,G),s.length/3-1}function k(y){u.push(y,y+1,y+2,y+2,y+3,y)}const z=s.length/3;for(let y=0;y<6;y++){const g=v+y*on/6,w=Math.cos(g),S=Math.sin(g);A(.074*a*w,0,.074*a*S,w,0,S,It,.58,y,0,-1),A(.022*a*w,b*.69,.022*a*S,w,0,S,It,.93,y,b*.69,-1);const j=z+y*2,D=z+(y+1)%6*2;u.push(j,j+1,D,j+1,D+1,D)}for(let y=0;y<10;y++){const g=v+2.39996*y,w=Math.cos(g),S=Math.sin(g),j=y/9,D=b*(.245+.21*j),_=M?.72*(1-j)+.075:.72*(1-j)+.13*p(),N=a*Math.sqrt(1-_*_)*(M?.66:.92),L=b*(.7+.31*j+.19*(p()-.5)),V=a*_;if(y<5){const Z=s.length/3;for(let K=0;K<3;K++){const ne=g+on*K/3,fe=Math.cos(ne),de=Math.sin(ne);A(a*.044*fe,D,a*.044*de,fe,0,de,It,.74,K,D,-1)}A(w*V*.74,D+(L-D)*.74,S*V*.74,w,0,S,It,.78,1,L,-1),u.push(Z,Z+1,Z+3,Z+1,Z+2,Z+3,Z+2,Z,Z+3)}const G=Math.floor(p()*4),q=(r?.79:1)*(.69+.41*p());k(s.length/3);for(const[Z,K]of[[-1,0],[1,0],[1,1],[-1,1]]){const ne=w*V*K-S*N*Z,fe=S*V*K+w*N*Z,de=(G%2+.5+.496*Z)*.5,B=(Math.floor(G/2)+.004+.992*K)*.5;A(ne,D+(L-D)*K,fe,w*.87-S*Z,-.19+K,S*.87+w*Z,x,q*(.27+.89*K+.19*j),de,B,M?1:0)}}}function Gn(e,o,i,a){if(!i.pos.length)return;const c=new lt;for(const[s,t]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))c.setAttribute(s,new Oe(t,3));c.setIndex(i.index);const n=new yt({side:At,vertexColors:!0}),r=Ja();n.addEventListener("dispose",()=>r.dispose()),n.customProgramCacheKey=()=>"map-tree-sprays-v1",n.onBeforeCompile=s=>{s.uniforms.seasonTint={value:a},s.uniforms.sprays={value:r},s.uniforms.leafSeason=e.userData.leafSeason,s.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const l=new st(c,n);l.name=o,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(l)}const nt=.06,qn={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Qa={beach:nt+.001,estate:nt-.02,field:nt-.002,grass:nt,park:nt+.002,wood:nt+.004,water:nt+.006};function Wt([e,o],i){let a=!1;for(let c=0,n=i.length-1;c<i.length;n=c++){const[r,l]=i[n],[s,t]=i[c];l>o!=t>o&&e<r+(s-r)*(o-l)/(t-l)&&(a=!a)}return a}function ht([e,o],i,a,c=!0){for(let n=c?0:1,r=c?i.length-1:0;n<i.length;r=n++){const[l,s]=i[r],t=i[n][0]-l,f=i[n][1]-s,d=Math.max(0,Math.min(1,((e-l)*t+(o-s)*f)/(t*t+f*f||1)));if((e-l-t*d)**2+(o-s-f*d)**2<a*a)return!0}return!1}function sn(e,{points:o,holes:i},a){return ht(e,o,a)||Wt(e,o)&&!i?.some(c=>c?.length>=3&&Wt(e,c)&&!ht(e,c,a))}function an(e,o,i,a,c,n){if(!i.length)return;const r=new lt;r.setAttribute("position",new Oe(i,3)),r.setAttribute("color",new Oe(a,3)),r.computeVertexNormals();const l=new Jn({vertexColors:!0,roughness:c,side:At}),s=new st(r,l);s.name=o,s.userData.siteBackdrop=s.userData.__noGtao=!0,s.receiveShadow=!0,e.add(s)}function ei(e){const o=e.filter(c=>c.kind==="park"&&c.points?.length);if(o.length<2||o.length>32)return o;const i=o.map(c=>Ht(c,n=>n,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return o;const a=c=>Math.round(c*1e6)/1e6;try{return Zn.union(...i.map(c=>c.map(n=>n.map(([r,l])=>[a(r),a(l)])))).map(([c,...n])=>({kind:"park",points:c,holes:n}))}catch{return o}}function ti(e,o,i,a){const{rings:c}=e;if(!gn(c[0],i,a,c.slice(1)))return[e];if(o!=="ocean"&&o!=="beach"&&o!=="park"&&o!=="field"&&o!=="wood"&&o!=="estate")return[];const n=i/2+.4,r=a/2+.4;try{return Zn.difference(c,[[[-n,-r],[n,-r],[n,r],[-n,r]]]).map(([s,...t])=>Ht({points:s,holes:t},f=>f,2048)).filter(Boolean)}catch{return[]}}const ot=e=>{const o=Math.sin(e*23.121)*43151.341;return o-Math.floor(o)};function*ni(e,o){const i=e.points.map(l=>l[0]),a=e.points.map(l=>l[1]),c=Math.max(...i),n=Math.max(...a),r=[];for(let l=Math.floor(Math.min(...i)/9)*9;l<=c;l+=9)for(let s=Math.floor(Math.min(...a)/9)*9;s<=n;s+=9){const t=l*487+s,f=[l+ot(t)*4-2,s+ot(t+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:t,p:f,d:(f[0]-o[0])**2+(f[1]-o[1])**2}):yield{seed:t,p:f}}if(e.kind==="wood")yield*r.sort((l,s)=>ot(l.seed+31)-ot(s.seed+31));else if(e.kind==="estate"){for(const l of r)l.rank=Math.sqrt(l.d)+ot(l.seed+15)*83;yield*r.sort((l,s)=>l.rank-s.rank)}else yield*r.sort((l,s)=>l.d-s.d)}function oi({data:e,edges:o=[],bearing:i=0,offset:a=[0,0],w:c,d:n,shore:r,level:l,continuous:s=!1}){const t=new Gt;if(t.name="현장 수면·녹지",t.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return t;const f=B=>kt(B,i,a),d=[],u=[],h=[],p=[],m=[],x=[],M=[],b=[],v=[],A=[],k=i*Math.PI/180,z=Math.cos(k),y=Math.sin(k),g=[],w=(e.full?.land||e.land||[]).filter(B=>B.kind==="water"&&B.points?.length),S=ei(e.land||[]).sort((B,J)=>Le(B,a,!0)-Le(J,a,!0)),j=(e.estates||[]).filter(B=>B.points.length<=512).sort((B,J)=>Le(B,a,!0)-Le(J,a,!0)).slice(0,20).map(B=>({...B,kind:"estate"}));for(const B of[...S,...(e.land||[]).filter(J=>J.kind!=="park"),...j]){if(r&&B.kind==="beach"||!Object.hasOwn(qn,B.kind)||!B.points?.length)continue;const J=Ht(B,f,2048);if(!J)continue;const le=B.kind==="water"&&B.ocean===!0,U=ti(J,le?"ocean":B.kind,c,n);if(le&&x.push(B),s&&B.kind==="wood"&&e.coverGrid?.some(I=>B.points.every(([O,F])=>O>=I.west-.01&&O<=I.east+.01&&F>=I.south-.01&&F<=I.north+.01))){U.length&&g.push(B);continue}if(!U.length)continue;const R=B.kind==="water",$=new ge(qn[B.kind]),C=Qa[B.kind];for(const{rings:I,faces:O}of U){const F=I.flat();for(const[T,Y,ee]of O)for(const W of[T,ee,Y]){const[oe,re]=F[W];if(le){p.push(oe,C,re),m.push(a[0]-z*oe-y*re,a[1]+y*oe-z*re);continue}if(B.kind==="beach"){u.push(oe,C,re),h.push($.r,$.g,$.b);continue}R||d.push(a[0]-z*oe-y*re,a[1]+y*oe-z*re,B.kind==="estate"?-1:B.kind==="field"?2:B.kind==="wood"?1:0),(R?v:M).push(oe,C,re),(R?A:b).push($.r,$.g,$.b)}}(B.kind==="wood"||B.kind==="park"||B.kind==="estate")&&g.push(B)}const D=()=>{an(t,"지도 녹지",M,b,.96);const B=t.getObjectByName("지도 녹지");return B&&B.geometry.setAttribute("cover",new Oe(d,3)),Is(t,B)};if(an(t,"지도 수면",v,A,.34),u.length){an(t,"지도 해변",u,h,1);const B=t.children.at(-1).material;B.onBeforeCompile=J=>{J.vertexShader=`varying vec2 sandPoint;
`+J.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),J.fragmentShader=`varying vec2 sandPoint;
`+J.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const B=new lt;B.setAttribute("position",new Oe(p,3)),B.setAttribute("uv",new Oe(m,2));const J=new st(B,Ko(t,x,r));J.name="지도 바다 · 해안선",J.userData.siteBackdrop=J.userData.__noGtao=!0,t.add(J)}if(!g.length)return D(),t;const _=new Set,N=Wn(),L=Wn(),V=e.full||e,G=o.map(B=>({points:[B.a,B.b],radius:B.width/2})),q=(e.buildings||[]).filter(B=>B.residential&&B.sign&&B.height>=18),Z=[...V.buildings||[],...e.extra||[]],K=(V.land||[]).filter(B=>B.points?.length);let ne=0,fe=g.filter(B=>B.kind==="wood").length;for(const B of g){const J=B.kind==="estate",le=B.kind==="park",U=le?48:96;let R=U;if(B.kind==="wood"&&(R=_.size+Math.ceil((U-_.size)/fe),fe--),!(_.size>=R))for(const{p:$,seed:C}of ni(B,a)){if(_.size>=R)break;const I=le?1.68+ot(C+2)*1.2:J?1.72+ot(C+2)*1.28:1.8+ot(C+2)*1.55;if(J){if(ne>=48)break;if(!q.some(T=>{const Y=Le(T,$,!0);return Y>16&&Y<361})||K.some(T=>sn($,T,I)))continue}if(_.has(C)||!Wt($,B.points)||ht($,B.points,I)||B.holes?.some(T=>Wt($,T)||ht($,T,I))||w.some(T=>sn($,T,I))||Z.some(T=>sn($,T,I))||G.some(T=>ht($,T.points,T.radius+(J?I:.4),!1))||V.roads?.some(T=>ht($,T.points,I+(T.width||5)/2+.5,!1)))continue;const[O,F]=f($);if(!(Math.abs(O)<c/2+I+1&&Math.abs(F)<n/2+I+1)){if(_.add(C),J){ne++;const[T,Y]=$,ee=(W,oe)=>{const re=T+oe*I*Math.cos(W),ie=Y+oe*I*Math.sin(W),[ke,Ce]=f([re,ie]);M.push(ke,nt-.008,Ce),b.push(.14,.21,.075),d.push(re,ie,-2-oe)};for(let W=0;W<10;W++)ee(0,0),ee((W+1)*Math.PI/5,1),ee(W*Math.PI/5,1)}Za(le||s&&!J?N:L,O,F,I,C,i*Math.PI/180,B.kind==="wood",l?.(O,F)??0)}}}const de=D();return Gn(t,"공원 조경 · 위치 추정",N,de),Gn(t,"수림 표현 · 위치 추정",L,de),t}function si({data:e,bearing:o=180,offset:i=[0,0],w:a,d:c,terrain:n,connected:r=!1,wake:l}){const s=Ws({terrain:n,data:e,bearing:o,offset:i,w:a,d:c,connected:r}),t=new Gt;t.name="현장 주변 · 지도 윤곽",t.userData.siteBackdrop=!0,t.position.set(a/2,0,c/2),t.scale.x=-1;const f=o*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=C=>kt(C,o,i),p=ma(),m=[],x=Zs(l);let M=!1;const b=s?.connected?$o(e,n):null,{visual:v,junctions:A}=_a(e),k=new Map,z=Ca(v,h,a,c,A,k),y=Xa(v,h,a,c,i,k),g=oi({data:v,edges:y,bearing:o,offset:i,w:a,d:c,shore:b,level:s,continuous:!!s?.connected});if(t.add(g),s)for(const C of g.children)(C.name==="지도 녹지"||C.name==="지도 해변")&&ln(C.geometry,s);const w=new Map,S=[],j=new Map;function D(C){return w.has(C)||w.set(C,{pos:[],rgb:[],attr:[]}),w.get(C)}function _(C,I,O,F,T){for(const Y of[I,O,F])C.pos.push(Y[0],Y[1],Y[2]),C.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)C.rgb.push(T.r,T.g,T.b)}function N(C,I,O,F,T,Y){_(C,I,O,F,Y),_(C,F,T,I,Y)}let L=aa,V=0,G=0,q=0,Z=0,K=0;const ne=e.extra?[...e.buildings,...e.extra]:e.buildings,fe=s?.connected?e.distantBuildings:null;let de=0;for(let C=0;C<ne.length+(fe?.length||0);C++){const I=C>=ne.length,O=I?fe[C-ne.length]:ne[C],F=Ht(O,h);if(!F)continue;const{rings:T,faces:Y}=F;if(gn(T[0],a,c,T.slice(1))){!I&&!O.size&&q++;continue}const ee=T[0].reduce(([ue,be],[we,Me])=>[ue+we,be+Me],[0,0]),W=Math.min(I?650:400,Math.max(2,Number(O.height)||7)),oe=D(I?"skyline":Math.round(Math.atan2(ee[0],ee[1])*12/Math.PI)),re=s?s(ee[0]/T[0].length,ee[1]/T[0].length):0,ie={mesh:{visible:!0},start:oe.pos.length/3,rings:T,H:W+re,base:re};(oe.parts??=[]).push(ie),I||j.set(O,ie);const{kind:ke,seed:Ce,pitch:Ve,levels:pe,ux:Je,uy:Re,shell:Te,roof:Pe,accent:ct,design:he,hall:je}=na(O.points,W,O),Ie=new ge(Te),ze=new ge(Pe),Ae=Ie.clone().multiplyScalar(.68),De=T.flat(),me=-Je*d+Re*u,We=-Je*u-Re*d,Ke=ue=>{const[be,we]=De[ue],Me=be-De[0][0],Se=we-De[0][1];return[be,W,we,(Me*me+Se*We)/(ke===4?.72:3.6),(-Me*We+Se*me)/5,ke===4?-2:-1,Ce]};for(const[ue,be,we]of Y)_(oe,Ke(ue),Ke(we),Ke(be),ze);const tt=!I&&O.residential&&W>=18&&T.length===1&&L>0&&la({ring:T[0],H:W,U:me,V:We,shell:Ie,roof:ze,quad:(...ue)=>N(oe,...ue),budget:L});if(tt&&(L-=tt.quads),!I)for(const ue of T)m.push({pts:ue,H:W,owner:ie});const at=!I&&O.sign?Js(T[0],me,We):null;for(const ue of T)for(let be=0,we=ue.length-1;be<ue.length;we=be++){const[Me,Se]=ue[we],[_e,Fe]=[ue[be][0]-Me,ue[be][1]-Se],xe=Math.hypot(_e,Fe);if(xe<1e-6)continue;const E=je>0&&!I&&pe===1&&ue===T[0]&&_e*me+Fe*We<-.8*je,X=E?2*Math.floor(xe/Ve/2)+1:Math.max(1,Math.round(xe/Ve)),H=E?6+Math.min(.86,4.2/(W-.23)):ke+.1+.8*((Ce+(be+1)*.61803398875)%1),ce=(ae,se,Ue)=>[Me+ae*_e,se,Se+ae*Fe,ae*X-(E?(X-1)/2:0),se*pe/(I?W:W-.23),Ue,Ce],te=(ae,se,Ue,Ze)=>N(oe,ce(0,ae,Ze),ce(1,ae,Ze),ce(1,se,Ze),ce(0,se,Ze),Ue);if(!I&&(O.levels||O.sign&&W>=18)&&ue===T[0]){const ae=new ge(ct??7049602),se=new ge(10197902),Ue=Rt(xe);if(Ue<16&&(!O.housingFloors||Math.abs(_e*me+Fe*We)<xe*.4)){te(0,3,se,0),te(3,W-.23,Ie,0),at?.has(be)&&x.add(t,ie,O.sign,Me,Se,_e,Fe,W,he);const Be=(Ee,qe)=>[Me+Ee*_e-Fe*.04/xe,qe,Se+Ee*Fe+_e*.04/xe],ye=he?.stripe??.24,Ge=W*(he?.rise??1)-.23,Qe=(Ee,qe,gt,$e,ft)=>N(oe,Be(Ee,gt),Be(qe,gt),Be(qe,$e),Be(Ee,$e),ft);Qe(.025,ye,3,Ge,ae),he&&(Qe(ye+.01,ye+.027,3,W-.23,Ae),Qe(.86,.98,3,Math.min(.39*W,15),ae),.13*W>3&&Qe(ye+.027,.86,3,Math.min(.13*W,5.5),se))}else if(Ue<6)te(0,W-.23,Ie,xe>=2.1?H:0);else{const Be=Math.max(1,Math.round((xe+1e-9)/12)),ye=(Ge,Qe,Ee,qe)=>[Me+Ge*_e-Ee*Fe/xe,Qe,Se+Ge*Fe+Ee*_e/xe,Ge*Be*3,Qe*pe/(W-.23),qe,Ce];for(let Ge=0;Ge<Be;Ge++){const Qe=Ge/Be,Ee=(Ge+1/3)/Be,qe=(Ge+1)/Be,gt=($e,ft,vn,bn,bo,Ct)=>N(oe,ye($e,vn,ft,Ct),ye(bn,vn,ft,Ct),ye(bn,W-.23,ft,Ct),ye($e,W-.23,ft,Ct),bo);gt(Qe,0,0,Ee,ae,H),gt(Ee,.57,0,qe,Ie,H);for(const $e of[Ee,qe])N(oe,ye($e,0,0,0),ye($e,0,.57,0),ye($e,W-.23,.57,0),ye($e,W-.23,0,0),Ae);N(oe,ye(Ee,W-.23,0,0),ye(qe,W-.23,0,0),ye(qe,W-.23,.57,0),ye(Ee,W-.23,.57,0),ze)}}}else{const ae=O.residential&&W>=18&&Rt(xe)<=16&&Math.abs(_e*me+Fe*We)<.2*xe;te(0,I?W:W-.23,Ie,!ae&&xe>2&&(W>=3.5||je>0&&!I)?H:0)}I||(tt?te(W-.23,W+tt.rise,Ie,0):te(W-.23,W,Ae,0))}if(s){for(let ue=ie.start*3+1;ue<oe.pos.length;ue+=3)oe.pos[ue]+=re;for(const ue of T)for(let be=0;be<ue.length;be++){const[we,Me]=ue.at(be-1),[Se,_e]=ue[be],Fe=Math.ceil(Math.hypot(Se-we,_e-Me)/(I?16:6));let xe=we,E=Me;for(let X=1;X<=Fe;X++){const H=X/Fe,ce=we+(Se-we)*H,te=Me+(_e-Me)*H,ae=Gs(s,xe,E,ce,te)-.2;ae<re-.2&&N(oe,[xe,ae,E],[ce,ae,te],[ce,re,te],[xe,re,E],Ae),xe=ce,E=te}}}ie.end=oe.pos.length/3,I?de++:O.size?G++:V++}const B=D("roads");for(let C=0;C<e.roads.length;C++){const I=v.roads[C],{paving:O,curb:F,margin:T}=p.startRoad(I,B.pos.length/3),Y=I.points.map(h),ee=Math.max(.75,Math.min(20,I.width/2||2.5));if(I.bridge===!0){Y.some((ie,ke)=>ke&&rn(Y[ke-1],ie,a/2+ee,c/2+ee))&&K++,Ia(Y,ee,A.get(I),(...ie)=>N(B,...ie),m,O);continue}const W=ho(Y,ee+T),oe=I===e.roads[C]?Y:e.roads[C].points.map(h);oe.some((ie,ke)=>ke&&rn(oe[ke-1],ie,a/2+ee,c/2+ee))&&Z++;let re=0;for(let ie=1;ie<Y.length;ie++){const[ke,Ce]=Y[ie-1],[Ve,pe]=Y[ie],Je=Ve-ke,Re=pe-Ce,Te=Math.hypot(Je,Re);if(Te<.01)continue;const Pe=(he,je,Ie,ze=0,Ae=0)=>{const De=W[ie-1],me=W[ie],We=Re/Te,Ke=-Je/Te;return[ke+Je*he+je*((De?.[0]??We)*(1-he)+(me?.[0]??We)*he),Ie,Ce+Re*he+je*((De?.[1]??Ke)*(1-he)+(me?.[1]??Ke)*he),je,re+Te*he,ze,Ae]},ct=I.roadClass==="path"?.106:.12;for(const[he,je,Ie]of[[ee+T,.087,F],[ee,ct,O]]){const ze=he===ee?ee:0;for(const[Ae,De,me]of ze?uo(A.get(I),re,Te):[[0,1,0]])N(B,Pe(Ae,he,je,ze,me),Pe(Ae,-he,je,ze,me),Pe(De,-he,je,ze,me),Pe(De,he,je,ze,me),Ie);for(const Ae of ie===1?[0,1]:[1]){if(W[ie-1+Ae])continue;const De=me=>[ke+Je*Ae+he*Math.cos(me*Math.PI/6),je-.009,Ce+Re*Ae+he*Math.sin(me*Math.PI/6)];for(let me=0;me<12;me++)_(B,Pe(Ae,0,je-.009),De(me),De(me+1),Ie)}}re+=Te}}if(z.length){p.startRoad({surface:"asphalt"},B.pos.length/3);const C=new ge(15329503);for(const[I,O,F,T]of z)N(B,I,O,F,T,C)}for(const[C,I]of w){if(!I.pos.length)continue;const O=new lt;O.setAttribute("position",new Oe(I.pos,3)),O.setAttribute("color",new Oe(I.rgb,3)),O.computeVertexNormals(),O.setAttribute("street",new Oe(I.attr,4)),C==="roads"&&(p.bindRoads(O),s&&ln(O,s));const F=new st(O,C==="roads"?p.road:p.wall);F.userData.siteBackdrop=!0,F.userData.__noGtao=!0,F.receiveShadow=!0,t.add(F),I.mesh=F,C==="skyline"&&(F.name="원경 건물"),C!=="roads"&&S.push({mesh:F,parts:I.parts,far:C==="skyline",outside:!1})}const J=$a(y,h,s);J&&t.add(J);const le=[[0,0],[-a/2,-c/2],[a/2,-c/2],[-a/2,c/2],[a/2,c/2]],U=et-Math.max(Math.abs(i[0]),Math.abs(i[1]));let R;const $=ga(m,g.userData.treeShadows);if($&&s){const C=$.mesh.geometry;$.mesh.geometry=co(C,s,!0),C.dispose()}return $&&t.add($.mesh),{group:t,shore:b,count:V,distantCount:de,illustrated:G,omitted:q,cutRoads:Z,cutBridges:K,walls:m,level:s,baseAt:(C,I,O)=>j.get(C)?.base??s?.(I,O)??0,displayed:C=>!!j.get(C)?.mesh?.visible,lighting(C){g.userData.applyWater?.(C),g.userData.applySeason?.(C),J?.material.userData.weather(C.weather),p.apply(C),M=C.night;const I=C.sun;$?.paint(C.weather,C.night,I?.dir?{dir:[-I.dir[0],I.dir[1],I.dir[2]]}:I,C.season)},update(C,I=!1){const O=a/2-C.position.x,F=C.position.z-c/2,T=C.position.y;if(!R||R.x!==O||R.z!==F||R.h!==T||R.walking!==I){R={x:O,h:T,z:F,walking:I};let Y=!1;for(const ee of S)if(ee.far){const W=Math.max(Math.hypot(O,F),Math.hypot(a,c)/2)>=U;(W||ee.outside)&&Bn(ee,le,O,T,F,I),ee.outside=W}else Bn(ee,le,O,T,F,I)&&(Y=!0);Y&&$?.refresh()}x.show(M)},dispose(){t.removeFromParent(),$?.dispose(),g.removeFromParent();for(const C of g.children)C.geometry.dispose(),C.material.dispose();for(const C of t.children)C.geometry.dispose();J?.material.dispose(),x.dispose(),p.dispose(),b?.dispose()}}}function ai(e,o){if(!e?.sun||!o?.sun)return!1;const i=e.sun,a=o.sun;if(i.alt!==a.alt||i.az!==a.az||!i.dir||!a.dir||i.dir.length!==a.dir.length||i.dir.some((n,r)=>n!==a.dir[r]))return!1;const c=Object.keys(e);return c.length===Object.keys(o).length&&c.every(n=>n==="sun"||Object.hasOwn(o,n)&&Object.is(e[n],o[n]))}function yi(e,o,i,a){const{scene:c,camera:n,w:r,d:l}=e;let s,t,f,d,u,h;const p=c.children.find(S=>S.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,x=c.children.filter(S=>S.userData.yardStripe),M=new Set;let b=null,v=null;function A(){if(!(!t?.group.visible||!h))return p?.geometry?.orbitSurface?.(r/2-n.position.x,n.position.z-l/2)}function k(){b&&n.near===b.near&&(n.near=b.base,n.updateProjectionMatrix()),b=null}function z(){if(k(),!!f){h?.(),h=null,u?.apply(null),s?.apply(null),d&&(d.visible=!1),t&&(t.group.visible=!1);for(const S of M)S.visible=!0;M.clear()}}function y(){if(f){if(t){t.group.visible=!0;for(const S of x)S.visible&&(M.add(S),S.visible=!1);t.update(n,!!(o.fp?.on||o.fp?.trans)),t.lighting(f)}d&&(d.visible=!0),s.apply({...f,mapped:!!t}),t?.level&&!h&&(h=Xs(c,t.level,{...f,w:r,d:l,grain:s.grain,shore:t.shore})),u.apply(f),a()}}function g(S,j=!1){if(j&&ai(f,S)||!S&&!f)return;if(z(),(!S?.data||f?.data!==S.data||f?.terrain!==S.terrain||f?.bearing!==S.bearing||f?.offset!==S.offset)&&(t?.dispose(),t=null),(!d||!S||f?.terrain!==S.terrain||f?.offset!==S.offset||f?.bearing!==S.bearing||f?.data!==S.data||f?.season!==S.season||f?.weather!==S.weather||f?.night!==S.night)&&(d?.dispose(),d=null),f=o.siteContext=S,!f){i("기본");return}try{s??=Fs(e),u??=Oo(e),S.data&&!t&&(t=si({...S,w:r,d:l,connected:m,wake:a}),c.add(t.group)),S.terrain&&!d&&(d=Yo({...S,w:r,d:l,waterOnly:!!t?.level?.connected,shore:t?.shore}),d&&c.add(d)),o.siteSun=S.sun?.alt>0?S.sun:null,i(o.siteSun?"현장":"기본"),y()}catch(_){throw z(),d?.dispose(),d=null,t?.dispose(),t=null,f=o.siteContext=null,i("기본"),_}}function w(){z(),d?.dispose(),d=null,s?.dispose(),t?.dispose(),u?.dispose(),u=null,t=null,s=null,f=null}return o.siteContext&&g(o.siteContext),{beforeFrame(S){return v=S,a(),()=>{v===S&&(v=null)}},apply:g,suspend:z,resume:y,dispose:w,active:()=>!!f,clearOrbit(){const S=A();S&&Number.isFinite(S.minimum)&&(n.position.y=Math.max(n.position.y,S.minimum))},finishBuildingTap(){o.tx=null,o.on=!1},onBuilding:(S,j)=>!!t?.group.visible&&rs(e,o,S,j,!!globalThis.__rot90),summary:()=>t?{buildings:t.count,...t.illustrated?{illustrated:t.illustrated}:{},omitted:t.omitted,cutRoads:t.cutRoads,...t.cutBridges?{cutBridges:t.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const S=v;if(S&&(v=null,S(),!f))return!1;if(t&&!o.fp?.on&&!o.fp?.trans&&n.position.y>40){const j=b&&n.near===b.near?b.base:n.near,D=n.position.y-(A()?.ground??0),_=Math.max(j,Math.min(12,D/32));_!==n.near&&(n.near=_,n.updateProjectionMatrix(),b={base:j,near:_})}else k();return t?.update(n,!!(o.fp?.on||o.fp?.trans)),t&&ts(e.renderer.domElement,n,f.bearing),is(e,f,t,o.fp?.on||o.fp?.trans),!!s.update()||!!S}}}const Bt=(e,o,i)=>Math.max(o,Math.min(i,e));function ii({data:e,bearing:o=180,offset:i=[0,0]},a,c,n){const r=y=>kt(y,o,i),l=[];for(const y of e.extra?[...e.buildings,...e.extra]:e.buildings){const g=Wo(y,r);if(!g||gn(g[0],a,c,g.slice(1)))continue;const w=Math.sqrt(Le(y,i,!0)),S=Bt(y.height||5,2,400);let j=0,D=0;for(const _ of g[0])j+=_[0],D+=_[1];l.push({distance:w,height:S,angle:Math.atan2(j,D)})}l.sort((y,g)=>y.distance-g.distance);const s=e.roads.map(y=>Math.sqrt(Le(y,i,!1))).sort((y,g)=>y-g),t=Math.max(a,c),f=l.slice(0,4),d=Math.max(0,...f.map(y=>y.height)),u=f[0]?.distance||0,h=s.length?Math.min(s[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,t*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,x=-1/0;for(let y=0;y<12;y++){const g=Math.PI-.58+y*Math.PI/6;let w=0;for(const S of f){const j=Math.cos(g-S.angle);w+=(j>.65?-3:-j)/(1+S.distance/50)}w>x&&(x=w,m=g)}const M=Xt({data:e,bearing:o,offset:i},a,c).filter(y=>y.kind!=="road"&&y.distance<100),b=M.filter((y,g)=>M.findIndex(w=>w.name===y.name)===g).slice(0,3);let v=p;if(b.length){let y=0,g=0;for(const w of b){const S=w.height>20?1.85:1;y+=S*w.x/w.distance,g+=S*w.z/w.distance,v=Math.max(v,Math.min(105,w.distance+12+w.height*.25))}Math.hypot(y,g)>.45&&(m=Math.atan2(-y,-g))}const A=b.length&&e.extra?.length?1.06:Bt(.84+d*.002,.84,1.04),k=n>=1.8,z=Math.max(v*2/Bt(n,.42,1.22),Math.hypot(a,c)*(k?1.85:1.55)/Bt(n,.42,1));return{rx:A,ry:m,span:z,vx9:k?-.15:0,vy9:k?.087:0}}function wi(e,o,i,a,c){if(!e?.data)return!1;const{rx:n,ry:r,span:l,vx9:s,vy9:t}=ii(e,o,i,a.aspect),f={rx:n,ry:-r,zoom:.88,dk9:1,vx9:s,vy9:t};if(!c(f))return!1;const u=2*(Math.hypot(a.position.x-o/2,a.position.z-i/2)/Math.cos(n))*Math.tan(a.fov*Math.PI/360);return c({...f,dk9:Math.max(1.5,l/u)})}export{bi as Controls,wi as moveOverview,yi as siteView};
