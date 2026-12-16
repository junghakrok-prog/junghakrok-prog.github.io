const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as de,bT as Lt,j as I,cD as An,r as ca,_ as fa}from"./index-CeNIAW6j.js";import{V as Ge,D as Pt,y as gt,L as xt,B as ft,F as He,ay as pt,x as Ft,M as st,f as Se,az as Ao,m as Vn,t as Po,r as Ct,s as Fo,R as Vt,aA as _o,ah as _t,b as Tt,J as Dt,I as Do,aw as ua,ao as St,ap as Gn,aB as da,n as un,k as ha,aC as pa,S as Gt,a9 as Io,W as ma,ar as Yn,aD as ga,aE as Zn,C as xa,aF as va,T as ba,a5 as Eo,X as Jn,aG as ya,a2 as wa,aH as Ma}from"./vendor-three-BsLS6JRJ.js";import{n as dn,f as ka,s as Et,l as Qn,t as On,a as jt,i as Bo}from"./siteSources-retry-B9KhKkh8.js";import{bD as Sa,bE as qt,bF as za,bG as pn,bH as ja,bI as Ca,bJ as Ro,bK as No,bL as Aa,bM as Pa,bN as Fa,bO as _a,bP as Uo,bQ as eo,bR as to,bS as Da,bT as Ia,bU as Ea,bV as Ba,bW as Wn,bX as Ne,bY as nt,bZ as mt,b_ as Pn,b$ as qn,c0 as Ra,c1 as Na}from"./usePreviewWarm-B1MvEex8.js";import{l as mn,a as Ua,b as La,h as Lo,s as Ta,c as Va,d as Ot,e as Ga,m as Oa,t as Wa}from"./siteEnvironment-retry-Bvcf0UIX.js";import{b as no}from"./siteLocator-retry--YcTgCVv.js";import{suggestAddress as qa,lookupCommittedAddress as Xa}from"./siteLookup-retry-B2dHFzp7.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-D-kAJNSY.js";import"./siteLots-retry-B_UQfi8D.js";function Ha(e,t,i){const o=e*Math.PI/180,r=Math.sin(o),a=Math.cos(o);return Math.atan2(-r*t-a*i,a*t-r*i)*180/Math.PI}const on=new WeakMap;function To(e,t){e.style.setProperty("--north",t+"deg")}function Ka(e,t){const i=on.get(e)||{};return i.node=t,on.set(e,i),i.angle!=null&&To(t,i.angle),()=>{i.node===t&&(i.node=null)}}function $a(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,r=Math.round(Ha(i,o[0],o[2])*10)/10;let a=on.get(e);a||on.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&To(a.node,r))}const en=new WeakMap;function Ya(e,t){const i={host:t};return en.set(e,i),()=>{en.get(e)===i&&en.delete(e)}}function Za(e,t,i,o){const r=new Set,a=[];for(const s of e){const{x:c,y:l,name:n,half:f}=s,d=n.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||c<f+5||c>t-f-5||l<32||l>i-6)&&!o.some(([u,h,p,m])=>c+f>u&&c-f<p&&l>h&&l-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(l-u.y)<34)&&(a.push(s),r.add(d),a.length===5))break}return a}function Ja([e,t,i],[o,r,a],s){const c=o-e,l=a-i;if(r<.75*Math.hypot(c,l))return!0;for(const{pts:n,H:f,owner:d}of s){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,g]of n){const v=m-h,M=g-p,w=c*M-l*v;if(Math.abs(w)>1e-8){const S=((h-e)*M-(p-i)*v)/w;if(S>0&&S<1&&t+S*(r-t)<u){const y=((h-e)*l-(p-i)*c)/w;if(y>=0&&y<=1)return!0}}h=m,p=g}}return!1}function Qa(e,t,i){const[o,r,a,s]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,r-4,a+4,s+4]}function ei({renderer:e,camera:t,w:i,d:o},r,a,s){const c=e.domElement,l=en.get(c);if(!l)return;const{host:n}=l;if(!a?.group.visible||s){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(l.signature===f&&l.layout===a&&l.width===c.width&&l.height===c.height)return;l.layout!==a&&(l.places=dn(r,i,o)),Object.assign(l,{layout:a,signature:f,width:c.width,height:c.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...n.children],M=new Ge(i/2,2,o/2).project(t),w=(M.x+1)*d/2,S=(1-M.y)*u/2,y=[[w-22/m,S-20/m,w+22/m,S+18/m]],z=n.parentElement.querySelector(".ns-stamp");z&&y.push([z.offsetLeft-6,z.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const b=y.map(j=>j.map(_=>_*m)),x=n.parentElement.parentElement;for(const j of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const _=j.getBoundingClientRect();_.width&&_.height&&b.push(Qa(h,_,p))}const k=[i/2-t.position.x,t.position.y,t.position.z-o/2];for(const j of l.places){const _=a.baseAt?.(j.block,j.x,j.z)??0;if(j.kind==="road"&&Ja([j.x,_+1,j.z],k,a.walls)||j.block&&!a.displayed(j.block))continue;const C=v.find(E=>E.dataset.place===j.name);if(C)for(const[E,G]of[[j.x,j.z],...j.near?[j.near]:[]])for(const O of j.height>12?[j.height+1,j.height*.53,j.height*.23]:[j.height+(j.kind==="park"?4:1)]){const X=new Ge(i/2-E,O+_,o/2+G).project(t);if(X.z>1||X.z<-1)continue;const Y=(1+X.x)*d/2,se=(1-X.y)*u/2;g.push({...j,node:C,x:Y*m,y:se*m,half:C.offsetWidth*m/2})}}const F=Za(g,d*m,u*m,b);for(const j of v){const _=F.find(C=>C.node===j);j.style.visibility=_?"visible":"hidden",_&&(j.style.transform="translate("+_.x/m+"px,"+_.y/m+"px) translate(-50%, -100%)")}}function ti({camera:e,renderer:t,w:i,d:o,h:r,scene:a,canApproach:s},c,l,n,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||r||4,g=new Ge;let v=1/0,M=-1/0,w=1/0,S=-1/0;for(const b of[0,i])for(const x of[0,m])for(const k of[0,o]){if(g.set(b,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+h*(1+(f?g.y:g.x))/2,j=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,F),M=Math.max(M,F),w=Math.min(w,j),S=Math.max(S,j)}if(M-v>h*.46||S-w>p*.46)return!1;const y=(l-(v+M)/2)/Math.max(22,(M-v)*.55),z=(n-(w+S)/2)/Math.max(22,(S-w)*.55);return y*y+z*z<=1&&s?.(l,n)!==!1}function ni(e,t,i){let o;const r=()=>{o=null};function a(n){if(r(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function s(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&r()}function c(n){s(n);const f=o;if(r(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&i(d)&&d.site.finishBuildingTap()}const l={pointerdown:a,pointermove:s,pointerup:c,pointercancel:r,wheel:r,blur:n=>{n.target===e&&r()},resize:r};for(const[n,f]of Object.entries(l))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{r();for(const[n,f]of Object.entries(l))e.removeEventListener(n,f,!0)}}const oi={spring:"04",summer:"07",autumn:"10",winter:"01"},ai=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function bt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:o,season:r,day:a,bearing:s,forecast:c}=e,l=r==="now"?i.slice(0,10):i.slice(0,5)+oi[r]+"-15",n=a==="now"?i.slice(11,16):a,f=u=>Sa({...o,date:l,time:u,bearing:s});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?ai(+l.slice(5,7)):r,weather:c?.weather||e.weather}}function ii(e,t,i,o=globalThis){let r=!1,a,s,c;const l=()=>{r||(r=!0,a?.(),s!==void 0&&o.clearTimeout(s),t=i=a=s=c=null)},n=f=>{if(r)return;const d=i;l(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);c=f,f.detail.then(u=>{r||n({...c,...u,detail:null})}),a=d.beforeFrame(()=>n(c)),s=o.setTimeout(()=>n(c),100)}),l}const si={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ri(e,t,i,o,r){const a=e[t-1],s=e[t];let c=a[0]+i*(s[0]-a[0]),l=a[1]+i*(s[1]-a[1]),n=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&n<o;f+=r){const[d,u]=e[f],h=Math.hypot(d-c,u-l);if(!h)continue;const p=Math.min(o-n,h);c+=(d-c)*p/h,l+=(u-l)*p/h,n+=p}return{x:c,y:l,length:n}}function li({road:e,index:t,along:i,len:o},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=p=>ri(e.points,t,i/o,50,p),s=a(-1),c=a(1),l=s.length+c.length,n=c.x-s.x,f=c.y-s.y;if(l+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(n,f)<.9*l)return;const d=r.elevation(c.x,c.y)-r.elevation(s.x,s.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,l*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function ci(e,t,i){const o=ka(e,t);if(!o)return"";const r=o.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",si[r.surface],r.lanes&&r.lanes+"차로",a,li(o,i)].filter(Boolean).join(" · ")}const fi={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},an={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},$e=[0,0];function sn(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ui({tiles:e,canvas:t}){const[i,o]=de.useState(!1);return de.useEffect(()=>{if(i)return;let r;const a=t.parentElement;function s(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function c(){clearTimeout(r),document.hidden||(r=setTimeout(()=>o(!0),5200))}c(),document.addEventListener("visibilitychange",c);const l=["pointerdown","wheel","click"];for(const n of l)a?.addEventListener(n,s,{capture:!0,passive:!0});return()=>{clearTimeout(r),document.removeEventListener("visibilitychange",c);for(const n of l)a?.removeEventListener(n,s,!0)}},[t,i]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function di({shown:e,children:t,overlap:i,canvas:o}){const[r,a]=de.useState(!1);de.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const s=de.useRef(null);Lt.useLayoutEffect(()=>{const n=s.current.closest(".ns-stamp"),f=n.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;n.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[o]),de.useEffect(()=>{function n(f){const d=s.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[r&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(ui,{canvas:o,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:s,className:i?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+an[e.forecast.weather]:an[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Uo,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),sn(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function hi({canvas:e,action:t,onPress:i}){const o=de.useRef(null),[r,a]=de.useState(null);return Lt.useLayoutEffect(()=>{const s=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(s.querySelector(".ns-dial-slot"));c();const l=new MutationObserver(c);return l.observe(s,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Lt.useLayoutEffect(()=>r?Ka(e,o.current):void 0,[e,r]),r&&An.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:s=>s.stopPropagation(),onClick:i,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((s,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:s})},s)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function pi({canvas:e,state:t,dimensions:i}){const o=de.useRef(null);Lt.useLayoutEffect(()=>Ya(e,o.current),[e,t,i]);const r=dn(t,...i);return I.jsx("div",{className:"ns-places",ref:o,children:r.filter((a,s)=>r.findIndex(c=>c.name===a.name)===s).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function mi({data:e,offset:t,setOffset:i,bearing:o,dimensions:r,addressPin:a}){const[s,c]=r,l=de.useMemo(()=>Ro(e,o,t,s,c),[e,o,t,s,c]),n=de.useMemo(()=>No(e,a,t),[e,a,t]),f=Ea(e),d=e.roads.filter(M=>M.bridge),[u,h]=de.useState(null),p=Ba(e,o,t,s,c),m=M=>M.map(([w,S])=>w+","+-S).join(" "),g=de.useRef(null),v=M=>{const w=new DOMPoint(M.clientX,M.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(w.x),-Math.round(w.y)];if(Wn(e,S))return h(e);h(null),i(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:M,east:w,north:S,south:y},z)=>I.jsx("rect",{x:M,y:-S,width:w-M,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:M.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+w)),e.roads.map((M,w)=>!M.bridge&&I.jsx("polyline",{points:m(M.points),strokeWidth:M.width,strokeLinecap:"round",fill:"none",stroke:"white"},w)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((M,w)=>I.jsx("polyline",{points:m(M.points),strokeWidth:M.width+1.8,stroke:no.edge},"edge"+w)),d.map((M,w)=>I.jsx("polyline",{"data-bridge":"",points:m(M.points),strokeWidth:M.width,stroke:no.deck},"deck"+w))]}),e.buildings.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},w)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[I.jsx("rect",{x:-s/2,y:-c/2,width:s,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:sn(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),i($e)},children:"중심 복원"})]})]})}function Qr({onSiteRegion:e,commit:t,beginScene:i,records:o,setRecords:r,api:a,active:s,hidden:c,close:l,clearRef:n,onLight:f,photoMode:d}){const[u,h]=de.useState(""),[p,m]=de.useState([]),[g,v]=de.useState(qt),M=!!g.city&&!u.trim(),w=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=de.useRef(null);de.useEffect(()=>()=>S.current?.abort(),[s,o]);const[y,z]=de.useState(null),[b,x]=de.useState(null),[k,F]=de.useState($e),[j,_]=de.useState(null),C=de.useMemo(()=>za(b,k),[b,k]),[E,G]=de.useState("now"),[O,X]=de.useState("now"),[Y,se]=de.useState("clear"),[ee,he]=de.useState(null),[ve,ge]=de.useState(!0),T=de.useMemo(()=>Et(C,k,ee),[C,k,ee]),ce=T??ee??180,L=de.useMemo(()=>ci(C,k,y),[C,k,y]),[D,W]=de.useState(null),[$,R]=de.useState(""),[q,Q]=de.useState(""),[U,N]=de.useState(null),[P,J]=de.useState(null),[K,te]=de.useState(null),ne=de.useRef(null),A=de.useRef(null),B=de.useRef(null),[Z,H]=de.useState(!1);Lt.useImperativeHandle(t,()=>we);function oe(V,ie=P){const ae=V.read();V.overview(ie)&&(B.current||(B.current=ae),H(!0))}function ue(V){return!B.current||!V?.move(B.current)?!1:(B.current=null,H(!1),!0)}de.useEffect(()=>{if(!(!Z||c||d||!P?.data))return ni(window,()=>a.current?.review,ue)},[a,Z,c,d,P?.data]);const re=()=>a.current?.review,fe=pn.address||!!o,le=()=>{S.current?.abort(),ne.current?.abort(),ne.current=null,Q("")};function ye(){ue(re()),le(),J(null),te(null),re()?.site.apply(null)}de.useEffect(()=>{if(!P?.data)return;const V=a.current?.review?.element;if(!V)return;const ie=()=>{const ae=a.current?.review;ae?.element===V&&te(ae.site.summary())};return V.addEventListener("neo-site-layout",ie),ie(),()=>V.removeEventListener("neo-site-layout",ie)},[a,P?.data]),de.useEffect(()=>{n.current=ye}),de.useEffect(()=>{d&&ue(a.current?.review)},[a,d]),de.useEffect(()=>()=>{n.current=null,ne.current?.abort()},[n]);function xe(){ye(),he(null),_(null),m([]),x(null),z(null),F($e),W(null),R("")}function Me(V){xe(),_(V),g.province||h(V.label||V.latitude.toFixed(6)+", "+V.longitude.toFixed(6))}async function Ce(V,ie){le();const ae=new AbortController;ne.current=ae,Q(V),R("");try{const ke=await ie(ae.signal);ae.signal.aborted||ke()}catch(ke){ae.signal.aborted||R(ke instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ke.message||"지금은 불러올 수 없습니다.")}finally{ne.current===ae&&le()}}async function we(V,ie,ae,ke,pe,me){i?.();const be={...V,bearing:Et(V.data)??180,season:"now",day:"now",offset:$e,weather:"clear"},qe=await ja(re,pe,De=>De.site.apply(bt(be)));if(pe.aborted||!qe)return;const{pin:ot,regional:Xe}=be;(be.data?.extra?.length||be.data?.places?.length&&dn(be,...qe.dimensions).some(De=>De.kind!=="road"&&De.distance<100))&&oe(qe,be),me&&e?.(me),v(ae),he(null),F($e),h(ae.province?ke:ie||ot.latitude.toFixed(6)+", "+ot.longitude.toFixed(6)),_({...ot,addressPin:be.addressPin,regional:Xe,osm:be.osm,officialAddress:be.officialAddress}),ge(!Xe),x(be.data),z(be.terrain),W(be.forecast),J(be),te(qe.site.summary()),f(qe.light()),R(Xe?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":be.data?!be.detail&&!be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Pe(){if(xe(),v(qt),h(""),!navigator.geolocation)return R("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");Ce("위치 확인 중",async()=>{const V=await new Promise((ke,pe)=>navigator.geolocation.getCurrentPosition(ke,()=>pe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ie=to(V.coords.latitude+", "+V.coords.longitude);if(!ie)throw new Error("국내 위치만 지원합니다.");const ae=Da(ie,V.coords.accuracy);return()=>{ae.exact?(_(ae),h(ie.latitude+", "+ie.longitude)):m([ae]),R(ae.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ie(V){const ie=V||u;A.current?.querySelector('input[type="search"]')?.blur();const ae=!g.province&&to(ie,{allowCenter:!1});if(ae)return Me(ae);xe(),Ce("주소 찾는 중",async ke=>{const pe=await Xa(ie,ke,o,g),[me]=pe;if(pe.length===1&&!me.regional&&!me.missingRoads?.length&&(me.source!=="Esri_KR"||me.singleBuilding)){const be=await mn(me,ke,E==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{_(me),x(be.data),ge(!0),z(be.terrain),W(be.forecast),Ye({...be,offset:$e,bearing:Et(be.data)??180,season:E,day:O,weather:Y})}}return()=>{m(pe),pe.length?pe[0].warning&&!(pe[0].lot&&pe[0].verifyOnMap)?R(pe[0].warning):pe[0].regional&&!M&&R("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):R("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Ee(V){N(null),Ce("현장 이동 중",async ie=>{const ae=await mn(V,ie,E==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{_(V),ge(!0),F($e),x(ae.data),z(ae.terrain),W(ae.forecast),v(qt),m([]),h(V.label||V.latitude.toFixed(6)+", "+V.longitude.toFixed(6)),Ye({...ae,offset:$e,bearing:ee??Et(ae.data)??180,season:E,day:O,weather:Y})}})}function Te(){Ce("주변 지도 읽는 중",async V=>{const[ie,ae]=await Promise.allSettled([Ua(j,V),La(j,{signal:V})]);if(ie.status==="rejected")throw ie.reason;const ke=ie.value,pe=[];return Ia(ke)?(ae.status==="rejected"&&pe.push("먼 지형은 불러오지 못했습니다."),()=>{x(ke),z(ae.value||null),ge(!0),F($e),k!==$e&&W(null),R(pe.join(" "))}):()=>R(ke.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Oe=j&&Ca(j,k);function je(){ye(),W(null),Ce("예보 확인 중",async V=>{const ie=await Qn(Oe,{signal:V,accepted:!0});return()=>{W(ie),X("now"),G("now")}})}de.useEffect(()=>{s||le()},[s]);function Ke(){if(!j&&(u.trim()||g.province||p.length)){if(!p.length)return Ie();const ie=A.current?.querySelector(".ns-options");ie?.scrollIntoView({block:"nearest"}),ie?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!b&&!D&&!P)return Ce("선택한 현장 불러오는 중",async ie=>{const ae=await mn(j,ie,j.regional||E==="now"&&O==="now"&&Y==="clear",!1,!0);return()=>{x(ae.data),ge(!j.regional),z(ae.terrain),W(ae.forecast),Ye({...ae,osm:ae.osm||j.osm,offset:$e,bearing:Et(ae.data,$e,ee)??ee??180,season:E,day:O,weather:Y})}});if(D&&D.expiresAt<=Date.now())return W(null),R("예보가 만료되었습니다. 다시 조회해 주세요.");const V={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:eo(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:Oe||{latitude:36.8,longitude:127},bearing:ce,season:E,day:O,weather:Y,data:ve?C:null,terrain:ve?y:null,offset:k,forecast:D};P?.detail&&V.data&&P.data===V.data&&P.offset===V.offset&&P.pin?.latitude===V.pin.latitude&&P.pin?.longitude===V.pin.longitude&&P.forecast===V.forecast&&P.terrain===V.terrain&&P.season===V.season&&P.day===V.day&&P.weather===V.weather&&(V.detail=P.detail),Ye(V)}function Ye(V){const ie=re();if(!ie)return R("3D 화면을 준비 중입니다.");try{const ae=bt(V);ie.site.apply(ae),V.data&&(!P?.data||Z&&(V.data!==P.data||V.offset!==P.offset||V.bearing!==P.bearing))&&oe(ie,V),V.data||ue(ie),J(V),te(ie.site.summary()),f(ie.light()),V.detail&&ne.current&&(ne.current=null,Q("")),l()}catch{ye(),R("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}de.useEffect(()=>{if(!P?.detail||s)return;let V=!1;const ie=ii(P.detail,()=>a.current?.review?.site,({forecast:ae,terrain:ke,data:pe=P.data,detail:me=null})=>{if(V||!a.current?.review)return;const be={...P,detail:me,forecast:ae,terrain:ke,data:pe};try{a.current.review.site.apply(bt(be),!0),pe!==P.data&&(x(pe),te(a.current.review.site.summary())),W(ae),z(ke),J(be),me||R(ae?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const qe={...P,detail:me};a.current.review.site.apply(bt(qe)),J(qe),R(me?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{V=!0,ie()}},[a,P,s]),de.useEffect(()=>{if(!P)return;const V=new AbortController;let ie=!1;async function ae(){if(!(document.hidden||ie||V.signal.aborted)){ie=!0;try{let pe=P;if(P.forecast)try{const me=await Qn(P.pin,{signal:V.signal,accepted:!0});if(V.signal.aborted)return;(me.time!==P.forecast.time||me.expiresAt!==P.forecast.expiresAt)&&(pe={...P,forecast:me},J(pe),W(be=>be===P.forecast?me:be))}catch{if(V.signal.aborted)return;if(W(null),P.data){const me={...P,forecast:null};a.current?.review?.site.apply(bt(me)),J(me),R("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else ue(a.current?.review),J(null),a.current?.review?.site.apply(null),R("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(pe.day==="now"||pe!==P)&&a.current?.review?.site.apply(bt(pe),!0)}catch{ue(a.current?.review),J(null),R("현장을 다시 적용해 주세요.")}finally{ie=!1}}}const ke=setInterval(ae,6e4);return document.addEventListener("visibilitychange",ae),()=>{clearInterval(ke),V.abort(),document.removeEventListener("visibilitychange",ae)}},[a,P]);const rt=(V,ie,ae,ke)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":V,children:Object.entries(ie).map(([pe,me])=>I.jsx("button",{type:"button","aria-pressed":String(ae)===pe,onClick:()=>ke(pe),children:me},pe))}),[ut,ze]=re()?.dimensions||[],_e=de.useMemo(()=>P?.data?.full&&ut&&ze?Ro(P.data,P.bearing,P.offset,ut,ze):null,[P,ut,ze]),Be=K?.cutRoads||_e?.road,Re=K?.omitted||_e?.building,Ue=K?.cutBridges||_e?.bridge,We=Ue?Be?"도로·교량":"교량":"도로",Ve=de.useMemo(()=>No(P?.data,P?.addressPin,P?.offset),[P]),Ae=re()?.bounds();return I.jsxs(I.Fragment,{children:[U&&P&&!c&&I.jsx(Aa,{api:a,bearing:P.bearing,points:U,initialIndex:0,onPick:Ee,onClose:()=>N(null)}),P?.data?.places?.length>0&&Z&&!d&&!c&&Ae&&re().element.parentElement&&An.createPortal(I.jsx(pi,{canvas:re().element,state:P,dimensions:re().dimensions}),re().element.parentElement),P&&!c&&Ae&&re().element.parentElement&&An.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":P.bearing,"data-buildings":P.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ae.width-24)+"px"},children:[P.data&&!d&&I.jsx(hi,{canvas:re().element,action:Z?"내 건물 확대":"주변 조감도",onPress:()=>Z?ue(re()):oe(re())}),j&&!d&&!P.regional&&I.jsxs("button",{type:"button",className:"ns-move",disabled:!!q,onClick:()=>N([{...P.pin,label:"현재 현장",addressPin:P.addressPin,osm:P.osm,officialAddress:P.officialAddress}]),children:[q||"위치 옮기기",Ve&&!q&&I.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),I.jsxs(di,{canvas:re().element,shown:P,overlap:!!(Be||Ue||Re),children:[P.data?.missing||P.data?.truncated||!P.data&&P.emptyMap?I.jsx("span",{className:"ns-risk",children:P.emptyMap?"지도 자료 없음":P.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Be||Ue||Re?I.jsx("span",{className:"ns-risk",children:Be||Ue?We+" 겹침 가능 · "+(Re?"건물 겹침 가능":Ue?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ve?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),re().element.parentElement),s&&I.jsxs("div",{className:"ns-editor",ref:A,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),P?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{Z?ue(re()):oe(re()),l()},children:Z?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Pe,children:"내 위치"})]}),I.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),I.jsx(Pa,{region:g,onChange:V=>{xe(),v(V),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Fa(g),onKeyDown:V=>{V.key==="Enter"&&!V.nativeEvent.isComposing&&(u.trim()||M)&&!q&&(V.preventDefault(),Ie())},onChange:V=>{xe();const ie=V.target.value;h(ie),S.current=qa(ie,g,o,ae=>{!ae[0].exact&&(!ae[0].regional||ae[0].lot)&&m(ae)})}}),!w&&I.jsx("button",{type:"button",disabled:!u.trim()&&!M||!!q,onClick:()=>Ie(),children:M?"지도":fe?"검색":"위치 설정"})]}),p.length>0&&I.jsx(_a,{api:a,bearing:ee,openMap:M&&p[0]?.regional,points:p,onPick:Me,onDirect:Ee,editor:!0,onAlternate:V=>{const ie=g.town&&(!/[읍면]$/.test(g.town)||g.village)?V.number:V.address;h(ie),Ie(ie)}}),(g.province||p[0]?.regional||j?.regional)&&I.jsx(Uo,{}),p[0]?.source==="OpenStreetMap"&&sn(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:pn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:V=>{const ie=V.target.files[0];ie&&(xe(),r(null),Ce("주소록 확인 중",async()=>{if(ie.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ae=JSON.parse(await ie.text());if(!Array.isArray(ae)||!ae.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(ae),R("주소록 "+ae.length+"건을 열었습니다.")}}))}})]}),j&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!j.regional&&I.jsx("button",{type:"button",disabled:!!q,onClick:Te,children:"주변 지도 보기"}),pn.weather&&I.jsx("button",{type:"button",disabled:!!q,onClick:je,children:"현재 예보 조회"})]})]}),q&&I.jsx("div",{role:"status",children:q}),$&&I.jsx("div",{role:"status",className:"ns-notice",children:$}),b&&I.jsxs(I.Fragment,{children:[ut&&ze?I.jsx(mi,{addressPin:eo(j),data:C,offset:k,setOffset:V=>{le(),W(null),F(V)},bearing:ce,dimensions:[ut,ze]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&I.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:ve,onChange:V=>ge(V.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",T!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[T!=null&&I.jsx("button",{type:"button","aria-pressed":ee==null,onClick:()=>he(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((V,ie)=>I.jsx("button",{type:"button","aria-pressed":(T==null?ce:ee)===ie*90,onClick:()=>he(ie*90),children:V},V))]}),L&&I.jsx("small",{className:"ns-street",children:L}),b&&T==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:V=>he(+V.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),rt("계절",{now:"현재",...fi},E,V=>{G(V),W(null)}),rt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,X),I.jsx("b",{children:"날씨"}),rt("날씨",an,D?"":Y,V=>{se(V),W(null)}),D&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[an[D.weather]," · ",D.temperature," °C · 풍속 ",D.wind," m/s"]}),I.jsxs("small",{children:[D.time.replace("T"," ")," 한국 시각부터 ",D.periodHours,"시간 예보 · 강수량 ",D.precipitation,"mm"]}),sn(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",ve&&b?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),K&&P?.data===C&&ve&&P.bearing===ce&&P.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",K.buildings,"개",K.illustrated?" · 대장 면적 기반 배치 추정 "+K.illustrated+"개":""," · 겹친 윤곽 ",K.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",K.cutRoads,"곳",K.cutBridges?" · 교량 "+K.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{xe(),v(qt),r(null),h(""),X("now"),G("now"),se("clear"),f(re()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!q,onClick:Ke,children:"3D에 적용"})]})]})]})}function gi(e,t,{e:i,s:o}){const r=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(r),s=e.get(i.line)||[];for(const c of[-1,1]){const l=o+c*i.r/r,n=Math.min(1.5,.38*i.r);l<-n||l>t.length+n||s.push({c:t,side:c,at:l,half:a})}s.length&&e.set(i.line,s)}function xi(e,t,i,o){if(!t?.length)return[];const{a:r,b:a,normalA:s,normalB:c,side:l,width:n}=e,f=[(r[1]-a[1])/o,(a[0]-r[0])/o],d=(w,S=f)=>w.map((y,z)=>y-l*(n/2+.15)*S[z]),u=d(r,s),h=d(a,c),[p,m]=i(u),[g,v]=i(h),M=[];for(const w of t){if(w.side!==l)continue;const{c:S,at:y,half:z}=w,b=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(b)<.76*Math.hypot(g-p,v-m)||Math.abs(b)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/b,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(v-m)*x)*S.dz;if(Math.abs(k-y)>1.6)continue;const F=x*o,j=z*o/Math.abs(b);if(F+j+1.2<0||F-j-1.2>o)continue;const _=u.map((C,E)=>C+(h[E]-C)*x);M.push({lo:F-j,hi:F+j,point:_})}return M}function vi(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:o,hi:r,point:a})=>t>o-1.2&&t<r+1.2&&Ne(e,a,!1)<2.25)}function bi(e,t){const i=[];for(const{lo:r,hi:a}of e)for(const s of[r-1.2,r,a,a+1.2])s>.001&&s<t-.001&&i.push(s);function o(r){let a=0;for(const{lo:s,hi:c}of e)a=Math.max(a,1-Math.max(s-r,r-c,0)/1.2);return a}return{rows:i,depth:o}}const Vo=new Set(["primary","secondary","tertiary"]),Go=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Fn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Nt=e=>e!=null&&!["no","false","0"].includes(String(e));function yi(e){return e.frontage===!1?!1:(Vo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Nt(e.bridge)&&!Nt(e.tunnel)&&!e.tracktype&&!Nt(e.ramp)&&!Nt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Go.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function wi(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Mi(e){const t=[];for(const i of e.slice(0,650)){const o=i?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(Fn))continue;let r=0,a=0;for(const[s,c]of o)r+=s,a+=c;t.push([r/o.length,a/o.length])}return t}function ki({a:e,dx:t,dy:i,length:o},r){let a=0;for(const[s,c]of r){const l=s-e[0],n=c-e[1],f=l*t+n*i;if(f>=-30&&f<=o+30&&Math.abs(t*n-i*l)<=60&&++a>=3)return!0}return!1}function Si(e,t){const{line:i,a:o,dx:r,dy:a,length:s}=e;let c=0,l;for(const n of t){if(n.line===i||!(n.oneway||e.oneway)||Math.abs(n.dx*r+n.dy*a)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*r+d*a,h=u+n.length*(n.dx*r+n.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(s,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*s,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const v=((p+m)*.5-u)/(h-u),M=r*d-a*f+v*n.length*(r*n.dy-a*n.dx),w=(i.width+n.line.width)*.5;if(Math.abs(M)<w*.55||Math.abs(M)>w+10)continue;const S=M>0?1:2;if(g){const y=l;if(l={q:n,side:S,span:m-p},!y||y.side!==S||y.q.line!==n.line||y.q.index+1!==n.index||y.q.dx*n.dx+y.q.dy*n.dy<1-1e-8||Math.abs(n.dx*r+n.dy*a)<1-1e-8||y.span+m-p<s-1e-8)continue}c|=S}return c}function zi(e,t,i){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=i*r;(o<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function ji(e){if(!Array.isArray(e?.roads))return[];const t=Mi(Array.isArray(e.buildings)?e.buildings:[]),i=[],o=[];let r=2048;for(const s of e.roads.slice(0,130)){if(!s||!yi(s)||!Array.isArray(s.points))continue;const c=s.sidewalk!=null||s.sidewalkLeft!=null||s.sidewalkRight!=null,l=Nt(s.oneway)||s.paintFlow==="one-way";for(let n=1;n<s.points.length&&r>0&&i.length<768;n++,r--){const f=s.points[n-1],d=s.points[n];if(!Fn(f)||!Fn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&i.push({line:s,explicit:c,oneway:l,index:n,a:f,b:d,dx:u/p,dy:h/p,length:p})}}i.sort((s,c)=>Number(c.explicit)-Number(s.explicit));const a=new Map;for(const s of i){const{line:c,a:l,b:n,dx:f,dy:d,explicit:u}=s,h=c.lanes>=4&&c.width>=10&&Go.has(c.surface);if(!u&&(!Vo.has(c.roadClass)||c.width<5||!h&&!ki(s,t)))continue;const p=Si(s,i),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||wi(c,g)===!1)continue;const v=g>0?c.walkWidthLeft:c.walkWidthRight,M=Number.isFinite(v)&&v>=.8&&v<=10?v:m,w=g*(c.width*.5+M*.5+.15),S=([b,x])=>[b-d*w,x+f*w],y={a:S(l),b:S(n),width:M,owner:c,side:g},z=a.get(g);if(z?.line===c&&zi(z,{...s,edge:y},w),a.set(g,{...s,edge:y}),o.push(y),o.length===384)return o}}return o}const oo=e=>Number.isFinite(e)&&Math.abs(e)<=nt+.01,Ci=e=>Array.isArray(e)&&e.length===2&&oo(e[0])&&oo(e[1]),Xn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Ci),gn=e=>Xn(e,3)&&Math.abs(On(e))>2,xn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],rn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),_n=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function Ai({latitude:e,longitude:t}={}){const i=[[0,-nt],[0,nt],[1,-nt],[1,nt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(o)/r,s=(t+180)*r/360,c=(1-Math.asinh(Math.tan(o))/Math.PI)*r/2;i.push([0,(Math.round(s)-s)*a],[1,(c-Math.round(c))*a])}return(o,r)=>i.some(([a,s])=>Math.abs(o[a]-s)<.05&&Math.abs(r[a]-s)<.05)}function Oo(e,t,i,o){const r=rn(t,i);if(r<2)return!1;const a=(i[0]-t[0])/r,s=(i[1]-t[1])/r,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*s,l=d=>(d[0]-t[0])*s-(d[1]-t[1])*a,n=c(e.a),f=c(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=r+1.5&&Math.abs(n-f)>=.96*rn(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=o}function Pi(e,t,i,o){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const s of t){if(s.kind==="hedge")continue;const c=_n(s.a,s.b,.5);for(const l of i){const n=l.points;if(a-=n.length,a<0)return;if(l.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!o(u,p)&&Oo(s,u,p,8)}))continue;const f=Ne(l,c,!0);if(f<.25||f>64)continue;r.every(u=>!Xn(u?.points,2)||(a-=u.points.length,a<0)?!1:Ne(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(s.residential=!0);break}}}function Fi(e){const t=[],i=Ai(e?.origin||{}),o=new Set;let r=1600;function a(n,f,d,u=!1){const h=rn(n,f);if(h<.5||h>r||t.length>=160||i(n,f))return;const p=[n,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");o.has(p)||(o.add(p),r-=h,t.push({a:n.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const n of xn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(n?.kind)||!Xn(n.points,2))){for(let f=1;f<n.points.length;f++)if(a(n.points[f-1],n.points[f],n.kind),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const s=xn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!gn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(On(n.points))>=240});if(!s.length)return t;if(!e.estates?.length)return Pi(e,t,s,i),t;const c=t.filter(n=>n.kind!=="hedge");let l=5e5;for(const n of xn(e.estates,20)){if(!gn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(gn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(l-=u,l>=0&&Ne(n,p,!0)===0);if(!s.some(p=>p.points.every(h))){if(l<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=rn(m,g);if(i(m,g))continue;for(const x of c)!x.residential&&Oo(x,m,g,1.5)&&(x.residential=!0);if(v<6||t.length>=160||r<.5)continue;const M=(g[0]-m[0])/v,w=(g[1]-m[1])/v,S=x=>(x[0]-m[0])*M+(x[1]-m[1])*w,y=x=>Math.abs((x[0]-m[0])*w-(x[1]-m[1])*M)<1.5;if(t.some(x=>y(x.a)&&y(x.b)&&Math.min(S(x.a),S(x.b))<v&&Math.max(S(x.a),S(x.b))>0))continue;const z=Math.ceil(v/32),b=Math.min(3,v*.2)/v;for(let x=0;x<z&&(a(_n(m,g,x/z+b),_n(m,g,(x+1)/z-b),"hedge",!0),!(t.length>=160||r<.5));x++);}}return t}function Wo(e,t,i,o,r=[0,0],a){const s=ji(e),c=Fi(e),l=[];if(!s.length&&!c.length)return l;const n=(y,z)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(z/2+.15):0,f=s.reduce((y,z)=>Math.max(y,z.width*.5+.75,n(z.normalA,z.width),n(z.normalB,z.width)),2),d=new Map,u=y=>Math.floor(y/14),h=e.full||e;let p=42e3,m=12e5;function g(y,z,b=!1,x=!1){const k=y.points;if(!k?.length)return;let F=1/0,j=1/0,_=-1/0,C=-1/0;for(const[O,X]of k)F=Math.min(F,O),_=Math.max(_,O),j=Math.min(j,X),C=Math.max(C,X);const E=z+f,G={row:y,r:z,closed:b,gate:x,cost:k.length+(y.holes||[]).reduce((O,X)=>O+X.length,0)};for(let O=u(F-E);O<=u(_+E);O++)for(let X=u(j-E);X<=u(C+E);X++){if(--p<0)return;const Y=O*100+X;d.has(Y)||d.set(Y,[]),d.get(Y).push(G)}}for(const y of h.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of h.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of h.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Ne(y,r,!1)<(y.width/2)**2&&v.add(y);const M=(y,z,b,x,k)=>{const[F,j]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+z>nt||Wn(e,y)||!v.has(b)&&Math.abs(F)<i/2+z+1&&Math.abs(j)<o/2+z+1)return!1;for(const{row:_,r:C,closed:E,gate:G,cost:O}of d.get(u(y[0])*100+u(y[1]))||[]){if(_===b||G&&b)continue;if((m-=O)<0||(G?(_.points[0][0]-y[0])**2+(_.points[0][1]-y[1])**2:Ne(_,y,E))<(C+z)**2&&!(k.length&&vi(_,x,k)))return!1}return!0};let w=9e3;function S(y){const{a:z,b,owner:x,kind:k="walk",residential:F,side:j,normalA:_,normalB:C}=y,E=y.width??(k==="hedge"?.76:F?.5:.24),G=b[0]-z[0],O=b[1]-z[1],X=Math.hypot(G,O);if(!(X>.05))return;const Y=Math.ceil(X/1.25),se=D=>[z[0]+G*D/Y,z[1]+O*D/Y],ee=x?xi(y,a?.get(x),t,X):[],he=Math.hypot(E/2,X/(2*Y)),ve=n(_,E),ge=n(C,E),T=ve&&!M(z,ve,x,0,ee),ce=ge&&!M(b,ge,x,X,ee);let L=-1;for(let D=0;D<=Y;D++){if(--w<0||m<0||p<0||l.length>=420)return;if(D<Y&&!(D===0&&T)&&!(D===Y-1&&ce)&&M(se(D+.5),he,x,(D+.5)*X/Y,ee))L<0&&(L=D);else if(L>=0){if((D-L)*X/Y>=Math.min(X,k==="walk"?1.6:.8)){const W={a:se(L),b:se(D),kind:k,width:E,residential:F,side:j,dropA:L>0,dropB:D<Y,normalA:L===0?_:null,normalB:D===Y?C:null},$=L*X/Y;if(ee.length&&(W.bands=ee.filter(R=>R.hi+1.2>$&&R.lo-1.2<D*X/Y).map(R=>({lo:R.lo-$,hi:R.hi-$}))),k==="walk"&&(W.normalA||W.normalB)){const R=U=>U?(G*U[0]+O*U[1])/X:0,q=j*(R(W.normalB)-R(W.normalA)),Q=(D-L)*X/Y;Q+Math.min((-E/2-.15)*q,E/2*q)>.001?l.push(W):q<0&&W.dropA!==W.dropB&&!W.bands?.length&&(W.backLimit=(Q-.02)/-q,l.push(W))}else l.push(W)}L=-1}}}for(const y of s)S(y);for(const{a:y,b:z,width:b}of l)g({points:[y,z]},b/2);for(const y of c)S(y);return l}function ao(e,t){const i=[],o=new Map;for(const a of e){const s=a.width/2;if(!(s>=1.5))continue;let c=0;for(let l=1;l<a.points.length;l++){const[n,f]=a.points[l-1],[d,u]=a.points[l],h=Math.hypot(d-n,u-f);h<.01||(i.push({line:a,x:n,z:f,u:d,v:u,start:c,length:h,r:s,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-s,right:Math.max(n,d)+s,low:Math.min(f,u)-s,high:Math.max(f,u)+s}),c+=h)}}function r(a,s,c,l,n){if(a.r<3)return;const f=o.get(a.line)||[],d=a.start+Math.max(0,Math.min(s,a.length)),u=(c.r+a.r*n+.55)/l,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-s,-u),v=Math.min(a.length-s,u);const M=a.dx*c.dx+a.dz*c.dz;if(Math.abs(M)>1e-8){const w=(a.x+s*a.dx-c.x)*c.dx+(a.z+s*a.dz-c.z)*c.dz,S=a.r*l+.55,y=(-S-w)/M,z=(c.length+S-w)/M,b=(-.55-w)*M,x=(c.length+.55-w)*M,k=(c.r+.55)*l;g=Math.max(g,Math.min(y,z),Math.min(b,x)-k),v=Math.min(v,Math.max(y,z),Math.max(b,x)+k)}v>g&&(p=Math.min(p,a.start+s+g),m=Math.max(m,a.start+s+v))}f.push([p,m]),o.set(a.line,f)}i.sort((a,s)=>a.left-s.left);for(let a=0;a<i.length;a++){const s=i[a];for(let c=a+1;c<i.length&&i[c].left<=s.right;c++){const l=i[c];if(s.line===l.line||s.high<l.low||s.low>l.high||s.r<3&&l.r<3||s.line.bridge===!0!=(l.line.bridge===!0))continue;const n=s.dx*l.dz-s.dz*l.dx,f=Math.abs(n);if(f<.2)continue;const d=l.x-s.x,u=l.z-s.z,h=(d*l.dz-u*l.dx)/n,p=(d*s.dz-u*s.dx)/n;if(h<-l.r||h>s.length+l.r||p<-s.r||p>l.length+s.r)continue;const m=Math.abs(s.dx*l.dx+s.dz*l.dz);r(s,h,l,f,m),r(l,p,s,f,m)}}for(const a of o.values())a.sort((s,c)=>s[0]-c[0]);return o}function qo(e,t,i){if(!e)return[[0,1,1]];const o=[];let r=0;for(const[a,s]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),l=Math.min(1,(s-t)/i);l<=r||(c>r&&o.push([r,c,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=l:o.push([Math.max(r,c),l,0]),r=l)}return r<1&&o.push([r,1,1]),o}function Xo(e,t){const i=[];for(let o=1;o<e.length-1;o++){const[r,a]=e[o],s=e[o-1],c=e[o+1],l=r-s[0],n=a-s[1],f=c[0]-r,d=c[1]-a,u=Math.hypot(l,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(l*f+n*d)/(u*h);p<.5||t*Math.abs(l*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(i[o]=[(n/u+d/h)/p,-(l/u+f/h)/p])}return i}const _i=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Di(e,t,i){const o=e.points;if(e.bridge||!_i.has(e.roadClass)||o.length<3||i.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const s=[o[0]];let c=0;for(let l=1;l<o.length-1;l++){const n=o[l],[f,d]=n,u=f-o[l-1][0],h=d-o[l-1][1],p=o[l+1][0]-f,m=o[l+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);c+=g;const M=Math.atan2(u*m-h*p,u*p+h*m),w=Math.abs(M);if(w<.045||w>1.96||Math.min(g,v)<.85){s.push(n);continue}const S=Math.tan(w/2),y=Math.min(Math.max(13,r*3.1),.43*Math.min(g,v)/S,Math.min(3.4,r*.29)/(1-Math.cos(w/2))),z=y*S,b=Math.max(3,Math.ceil(w/.063));if(y<a+3.2||b>i.left||t?.some(([C,E])=>C<c+z&&E>c-z)){s.push(n);continue}const x=u/g,k=h/g,F=Math.sign(M),j=f-x*z,_=d-k*z;s.push([j,_]);for(let C=1;C<b;C++){const E=w*C/b,G=y*Math.sin(E),O=F*y*(1-Math.cos(E));s.push([j+x*G-k*O,_+k*G+x*O])}s.push([f+z*p/v,d+z*m/v]),i.left-=b}return s.push(o.at(-1)),s.length===o.length?e:{...e,points:s}}function Ho(e){const t=new Map,i=ao(e.roads,t),o={left:640},r=new Map,a=e.roads.map(c=>{const l=Di(c,t.get(c),o);return l!==c&&r.set(c,l),l});if(!r.size)return{visual:e,junctions:i};const s={...e,roads:a};return e.full&&(s.full={...e.full,roads:e.full.roads.map(c=>r.get(c)||c)}),{visual:s,junctions:ao(a)}}const ht=1024,vn=ht/2;let io;function Ii(){const e=new Uint8Array(ht*ht*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let a=function(c,l,n,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),v=1/(n*n),M=1/(f*f);for(let w=Math.max(4,Math.floor(l)-g);w<=Math.min(vn-5,l+g);w++){const S=w-l;for(let y=Math.max(4,Math.floor(c)-m);y<=Math.min(vn-5,c+m);y++){const z=y-c,b=h*z+p*S,x=h*S-p*z;if(b*b*v+x*x*M>1)continue;const k=(r+w*ht+y)*4;u&&w>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},s=function(c,l,n,f,d,u){const h=Math.cos(n)*f,p=Math.sin(n)*f;if(a(c+h*.5,l+p*.5,f*.56,d,n,0),c+=h,l+=p,u>0){const m=(i()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const v=n+m+g*(.48+i()*.6),M=g===0?.75+i()*.12:.55+i()*.24;s(c-g*g*h*.19,l-g*g*p*.19,v,f*M,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*l;for(let g=0;g<(u?9:19);g++){const v=i()*6.283,M=Math.sqrt(i())*(u?16:27),w=3+i()*5;a(c+Math.cos(v)*M,l+Math.sin(v)*M,w,w*(.32+.29*i()),v+i()*.8,m*(.6+i()*.76))}}};const r=vn*((o&1)+(o>>1)*ht);s(256,6,1.57+(i()-.5)*.2,115,6,5);for(const c of[-1,1])s(256,56,1.57+c*(.64+.34*i()),85+i()*15,4,4)}return e}function Ko(){io??=Ii();const e=new Pt(io,ht,ht);return e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const Xt=new Se(6640192),so=[6454582,8426309,5467701,6193214,3628611].map(e=>new Se(e)),bn=2*Math.PI,Dn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function In(e,t,i,o,r,a,s,c=0){const{pos:l,rgb:n,norm:f,uv:d,index:u}=e;let h=1021+((r+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*so.length),g=so[m],v=m===4&&p()>.32,M=o*(v?3.56:2.83+.85*p()),w=a+bn*p();e.shadows.push({x:t,z:i,r:o,h:M,evergreen:v});function S(b,x,k,F,j,_,C,E,G,O,X){return l.push(t+b,c+x,i+k),f.push(F,j,_),n.push(C.r*E,C.g*E,C.b*E),d.push(G,O,X),l.length/3-1}function y(b){u.push(b,b+1,b+2,b+2,b+3,b)}const z=l.length/3;for(let b=0;b<6;b++){const x=w+b*bn/6,k=Math.cos(x),F=Math.sin(x);S(.074*o*k,0,.074*o*F,k,0,F,Xt,.58,b,0,-1),S(.022*o*k,M*.69,.022*o*F,k,0,F,Xt,.93,b,M*.69,-1);const j=z+b*2,_=z+(b+1)%6*2;u.push(j,j+1,_,j+1,_+1,_)}for(let b=0;b<10;b++){const x=w+2.39996*b,k=Math.cos(x),F=Math.sin(x),j=b/9,_=M*(.245+.21*j),C=v?.72*(1-j)+.075:.72*(1-j)+.13*p(),E=o*Math.sqrt(1-C*C)*(v?.66:.92),G=M*(.7+.31*j+.19*(p()-.5)),O=o*C;if(b<5){const se=l.length/3;for(let ee=0;ee<3;ee++){const he=x+bn*ee/3,ve=Math.cos(he),ge=Math.sin(he);S(o*.044*ve,_,o*.044*ge,ve,0,ge,Xt,.74,ee,_,-1)}S(k*O*.74,_+(G-_)*.74,F*O*.74,k,0,F,Xt,.78,1,G,-1),u.push(se,se+1,se+3,se+1,se+2,se+3,se+2,se,se+3)}const X=Math.floor(p()*4),Y=(s?.79:1)*(.69+.41*p());y(l.length/3);for(const[se,ee]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=k*O*ee-F*E*se,ve=F*O*ee+k*E*se,ge=(X%2+.5+.496*se)*.5,T=(Math.floor(X/2)+.004+.992*ee)*.5;S(he,_+(G-_)*ee,ve,k*.87-F*se,-.19+ee,F*.87+k*se,g,Y*(.27+.89*ee+.19*j),ge,T,v?1:0)}}}function En(e,t,i,o){if(!i.pos.length)return;const r=new ft;for(const[l,n]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))r.setAttribute(l,new He(n,3));r.setIndex(i.index);const a=new pt({side:Ft,vertexColors:!0}),s=Ko();a.addEventListener("dispose",()=>s.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:o},l.uniforms.sprays={value:s},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new st(r,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}const Ei={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Bi=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),Ri=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function Ni(e){const t=e.roadClass==="track",i=Ri.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[r,a]=Ei[Bi.get(e.surface)||(o?"loose":"plain")],s=r>=3,c=e.lanes,l=!s&&!i&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new Se(a);r===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=s||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new Se(8948104);return{paving:f,curb:u,margin:d,info:[r,l,n,i?2:t?1:0]}}function Ui(){const e=[];return{startRoad(t,i){const o=Ni(t);return e.push({first:i,info:o.info}),o},bindRoads(t){const i=t.attributes.position.count,o=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:a,info:s}=e[r],c=e[r+1]?.first??i;for(let l=a;l<c;l++)o.set(s,l*4)}t.setAttribute("roadInfo",new Ao(o,4)),e.length=0}}}const Li=`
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
`,Ti=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Vi=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Gi(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=Ti.filter(n=>n[1].test(t));if(i.length!==1)return;const[o,,r,a,s,c,l]=i[0];return{id:o,shell:r,accent:a,roof:s,stripe:c,signHeight:l,rise:1,...Vi.get(t)}}function ln(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Oi(e,t,i){const o=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[s,c]=e[a],l=e[r][0]-s,n=e[r][1]-c,f=Math.hypot(l,n),d=ln(f);if(d<6||d>=16||Math.abs(l*t+n*i)>=f*.4)continue;const u=Math.sign(l*i-n*t),h=u*((s+l*.5)*t+(c+n*.5)*i)+f*.35;(!o.has(u)||o.get(u).score<h)&&o.set(u,{score:h,i:r})}return new Set([...o.values()].map(r=>r.i))}const Wi=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],qi=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),ro=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Bn=1e-9,$o=e=>e>=17-Bn;function Xi(e,t,i,o,r,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!$o(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let s=1/0,c=-1/0,l=1/0,n=-1/0;for(const[u,h]of e){const p=u*r+h*a,m=h*r-u*a;s=Math.min(s,p),c=Math.max(c,p),l=Math.min(l,m),n=Math.max(n,m)}const f=c-s,d=n-l;return d>=8-Bn&&o>=f*.85-Bn&&Math.abs(On(e))>=1.8*f*d?o:0}function Hi(e,t,i){let o=1/0,r=1/0,a=0,s=1,c=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[M,w]=e[g],S=M-e[v][0],y=w-e[v][1];o=Math.min(o,M),r=Math.min(r,w);const z=Math.hypot(S,y);if(!z||z<a)continue;const b=S<0||S===0&&y<0?-1:1,x=S*b/z,k=y*b/z;(z>a||x>s||x===s&&k>c)&&(a=z,s=x||0,c=k||0)}const l=dt(Math.sin(Math.round(o*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),n=dt(l*23.37),f=Xi(e,i,t,a,s,c),d=i?.residential?5:f?4:i?.floors?1:t<10&&$o(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(dt(l*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:qi[Math.floor(dt(l*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*dt(l*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const y of i.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const v=Gi(i.sign);if(v)return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,ux:s,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[M,w,S]=ro[g%ro.length];return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:M,accent:w,ux:s,uy:c}}return i?.levels?{kind:d,seed:l,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:s,uy:c}:{kind:d,seed:l,pitch:p,levels:m,roof:h,shell:Wi[d-1][u],ux:s,uy:c,hall:f}}const Ki=`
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
`,$i=`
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
`;function Yi(){const e={value:0},t={value:0},i={value:0},o={value:0},r=c=>{const l=new Fo({vertexColors:!0,side:Ft,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);n.vertexShader=f+(c?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),n.fragmentShader=f+`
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
        `+(c?Li:Ki)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${$i}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=r(!0),s=r(!1);return{road:a,wall:s,...Ui(),setAerial(c){o.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),s.dispose()}}}function Yo(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,o=320,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d");if(!a)return null;const s=new Vn(r),c=new Po({map:s,transparent:!0,depthWrite:!1,color:924456}),l=new st(new Ct(o,o),c);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,M]=p?.dir||[.42,.76,-.35],w=-g/Math.max(v,.26),S=-M/Math.max(v,.26),y=[w.toFixed(2),S.toFixed(2),h,u,m].join("/");if(y!==n){n=y,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/o,0,0,i/o,i/2,i/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:b,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=w*b,F=S*b;for(let j=0,_=z.length-1;j<z.length;_=j++){const[C,E]=z[_],[G,O]=z[j];(G-C)*F-(O-E)*k<=0||(a.moveTo(C,E),a.lineTo(G,O),a.lineTo(G+k,O+F),a.lineTo(C+k,E+F),a.closePath())}}a.fill();for(const{x:z,z:b,r:x,h:k,evergreen:F}of t){const j=w*k*.66,_=S*k*.66;if(!(Math.abs(z)>o/2+30||Math.abs(b)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,b,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let C=0;C<5;C++){const E=C*2.4+z,G=C?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*C)+G*Math.cos(E),b+_*(.83+.09*C)+G*Math.sin(E),x*(C?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:b}of e)if(b?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of z)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}s.needsUpdate=!0}}return{mesh:l,paint:d,refresh(){f&&(n="",d(...f))},dispose(){l.geometry.dispose(),c.dispose(),s.dispose()}}}const Qe=256;let lo;function Zi(){const e=new Uint8Array(Qe*Qe*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+i()*19,e[o+1]=i()*255,e[o+2]=90+i()*90,e[o+3]=255;for(let o=0;o<540;o++){const r=i()*Qe,a=i()*Qe,s=4+i()*9,c=115+i()*112,l=40+155*i();for(let n=Math.floor(a-s);n<=a+s;n++)for(let f=Math.floor(r-s);f<=r+s;f++){const d=(f-r)/s,u=(n-a)/s,h=d*d+u*u;if(h>.9+i()*.19)continue;const p=4*((n+Qe)%Qe*Qe+(f+Qe)%Qe),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+i()*.25);e[p]=Math.min(255,m),e[p+2]=l}}return e}function Zo(){lo??=Zi();const e=new Pt(lo,Qe,Qe);return e.wrapS=e.wrapT=Vt,e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const co={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Jo(e,t){const i=new Ge(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:s})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(co[a]||co.summer),s==="snow"?i.lerp(new Ge(1.6,1.3,1.55),.64):s==="rain"&&i.multiplyScalar(.83)},!t)return i;const o=Zo(),r=t.material;return r.addEventListener("dispose",()=>o.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Qo=1520,et=1024,Bt=et/Qo,yn=new WeakMap;function Ji(e){const t=new Uint8Array(et*et);let i=18e5;for(const{points:o,width:r}of e){const a=Math.min(18,Math.max(.65,r*Bt*.5));for(let s=1;s<o.length;s++){let[c,l]=o[s-1],[n,f]=o[s];const d=Math.abs(n-c)<Math.abs(f-l);d&&([c,l]=[l,c],[n,f]=[f,n]),c>n&&([c,l,n,f]=[n,f,c,l]);const u=(n-c)*Bt,h=(f-l)*Bt;if(!(u>0))continue;const p=u*u+h*h;c=c*Bt+(et-1)/2,l=l*Bt+(et-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(et-1,c+u+a+1);for(let v=m;v<=g;v++){const M=l+h*Math.min(1,Math.max(0,(v-c)/u)),w=(a+1)*1.415,S=Math.max(0,Math.ceil(M-w)),y=Math.min(et-1,M+w);for(let z=S;z<=y;z++){if(--i<0)return null;const b=Math.max(0,Math.min(1,((v-c)*u+(z-l)*h)/p)),x=Math.sqrt((v-c-u*b)**2+(z-l-h*b)**2),k=d?v*et+z:z*et+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function Qi(e){if(!e?.length)return null;yn.has(e)||yn.set(e,Ji(e));const t=yn.get(e);if(!t)return null;const i=new Pt(t,et,et,_o);return i.generateMipmaps=!0,i.minFilter=gt,i.magFilter=xt,i.needsUpdate=!0,i}function es(e,{data:t,bearing:i=180,offset:o=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),s=i*Math.PI/180,c=Math.cos(s),l=Math.sin(s),n=t?.coverGrid;if(n)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),h=o[0]+d*c+u*l,p=o[1]-d*l+u*c;a[3*f]=Math.round(jt(n,h,p)*255),a[3*f+1]=Math.round(jt(n,h,p,"field")*255),a[3*f+2]=Math.round(jt(n,h,p,"grass")*255)}e.setAttribute("siteCover",new _t(a,3,!0))}function ts(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const r=t.count/o;for(let a=0;a<t.count;a++){const s=Math.floor(a/o),c=a%o,l=t.getZ(a),n=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),M=a+v*o,w=a+v;s+v>=0&&s+v<r&&(h=Math.max(h,(t.getZ(M)-l)/Math.abs(t.getX(M)-n))),c+v>=0&&c+v<o&&(p=Math.max(p,(t.getZ(w)-l)/Math.abs(t.getY(w)-f)))}d+=Math.min(1,h)+Math.min(1,p)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new _t(i,1,!0))}const fo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},uo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},ns=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,os=`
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
      float inland=(.5-beach.r)*${(2*Va).toFixed(3)};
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
`;function as(e,{w:t,d:i,grain:o,data:r,geometry:a,shore:s,weather:c="clear",season:l="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();ts(a);const g=Qi(r?.distantRoads),v=Zo(),M=u*Math.PI/180,w=new Float32Array([Math.cos(M),Math.sin(M),...h]),S=k=>{const F=new Se(k);return c==="snow"&&F.lerp(new Se(14937070),.81),c==="rain"&&F.multiplyScalar(.62),n&&F.multiply(new Se(3687519)),{value:F}},[y,z,b,x]=(fo[l]||fo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){p.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:s||null},siteSand:S(14929832),siteGrid:{value:w},siteFoliage:{value:v},siteNoise:{value:o},sitePad:{value:new Tt(t/2,i/2)},siteSunDir:d||{value:new Ge(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:z,siteGrass:b,siteSoil:x,siteHaze:{value:new Se(Lo(c,n))},siteContrast:{value:n?.12:c==="clear"?1:.38},siteVisibility:{value:uo[c]??uo.clear}}),k.vertexShader=ns+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=os+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const At=480,ho=32;function ea(e,t){const i=[0];for(let o=t;o<e&&o<=At;o+=t)i.push(o);for(let o=At+ho;o<e&&o<=2080;o+=ho)i.push(o);return i.push(e),[...i.slice(1).reverse().map(o=>-o),...i]}function po(e,t,i,o){if(!e?.length)return null;const r=ea(2112,o),a=r.length,s=new Uint8Array(a*a),c=l=>{let n=0,f=a-1;for(;f-n>1;){const d=n+f>>1;r[d]<=l?n=d:f=d}return n};for(const l of e){const n=Array.from({length:a},()=>[]);for(const f of[l.points,...l.holes||[]]){if(!f?.length)continue;let[d,u]=mt(f.at(-1),i,t);for(const h of f){const[p,m]=mt(h,i,t),g=Math.min(u,m),v=Math.max(u,m),M=w=>u===m?d:d+(p-d)*(w-u)/(m-u);for(let w=c(g),S=c(v);w<=S;w++){const y=r[w];g<=y&&y<v&&n[w].push(M(y));const z=u===m?d:M(Math.max(g,y)),b=u===m?p:M(Math.min(v,r[w+1]));if(Math.max(z,b)<r[0]||Math.min(z,b)>r.at(-1)||g>r.at(-1)||v<r[0])continue;const x=c(Math.min(z,b)),k=c(Math.max(z,b))+1;for(let F=x;F<=k;F++)s[w*a+F]=s[(w+1)*a+F]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(s[d*a+m]=1)}})}return(l,n)=>!!s[c(n)*a+c(l)]}function is(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,i,i);const r=o.getImageData(0,0,i,i).data;return(a,s)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),l=Math.floor((e.north-s)*i/(e.north-e.south));if(c<0||c>=i||l<0||l>=i)return!1;const n=4*(c+l*i),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function ss(e,t){const i=new Map,o=s=>Math.floor(s/48);function r(s,c=0,l=!1){if(!s.points?.length)return;let n=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of s.points)n=Math.min(n,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:s,radius:c,road:l};for(let m=o(Math.max(n-h,e[0]-t));m<=o(Math.min(d+h,e[0]+t));m++)for(let g=o(Math.max(f-h,e[1]-t));g<=o(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;i.has(v)||i.set(v,[]),i.get(v).push(p)}}return{add:r,blocked:(s,c)=>i.get(o(s[0])*1e4+o(s[1]))?.some(({item:l,radius:n,road:f})=>Ne(l,s,!f)<(n+c+.65)**2)}}function Rn(e,t=ua){const i=new pt({color:e,side:t});return i.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},i.customProgramCacheKey=()=>"horizon-vegetation-1",i}function rs(e){const t=Rn(16777215),i=t.onBeforeCompile,o=Ko();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=r=>{i(r),r.uniforms.crowns={value:o},e&&(r.uniforms.canopyRange={value:e},r.fragmentShader=`uniform float canopyRange;
`+r.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)").replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.45*metres/canopyRange));
          #endif`)),r.vertexShader=`varying vec4 crownUV;
`+r.vertexShader.replace("#include <project_vertex>",`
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
    `),r.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+r.fragmentShader.replace("#include <color_fragment>",`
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function ls({data:e,terrain:t,level:i,bearing:o=180,offset:r=[0,0],w:a=0,d:s=0,atlas:c,renderer:l,season:n,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||l?.capabilities?.maxTextureSize<1024)return null;const u=d>0||l?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(L=>L.kind==="wood"&&L.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=i?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:w,blocked:S}=ss(r,M?1800:601);for(const L of v)w(L);for(const L of[...m,...e.distantBeach||[],...t?.coast||[]])(!L.kind||L.kind==="water"||L.kind==="beach"||L.ocean)&&w(L,3);for(const L of p)w(L,(L.width||5)/2,!0);const y=L=>mt(L,o,r),z=([L,D])=>Math.hypot(L-r[0],D-r[1]),b=(L,D,W=600)=>{if(z(L)<140+D||z(L)>W-D||Wn(e,L)||S(L,D))return;const[$,R]=y(L);if(Math.abs($)<a/2+D+15&&Math.abs(R)<s/2+D+15)return;const q=i?.($,R)??0;if(Number.isFinite(q))return[$,q,R]},x=new Dt,k=[],F=[],j=[],_=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,s/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let C=419;const E=()=>(C=C*16807%2147483647)/2147483647,G=is(c?.far),O=n==="winter"?[6446930,5265740,5526856]:n==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],X=u?245:680,Y=(L,D)=>jt(e.coverGrid,L,D)>.52||G?.(L,D)||Math.max(Math.abs(L),Math.abs(D))<225&&g.some(W=>Ne(W,[L,D],!0)===0);function se(L){if(_.length>=X)return;const D=2.05+E()*1.9,W=b(L,D);if(!W||_.some(P=>(L[0]-P[0])**2+(L[1]-P[1])**2<9))return;_.push(L);const[$,R,q]=W,Q=D*(2.3+E()*1.45),U=E()*Math.PI*2,N=new Se(O[Math.floor(E()*O.length)]).multiplyScalar(.8+E()*.34);k.push([$,R+Q*.52,q,D*2,Q,1,U,N]),F.push([$,R+Q*.17-.3,q,.2,Q*.35+.6,.2,U,5327169])}if(M&&(G||e.coverGrid?.length)){const L=u?72:144;for(let D=0;D<L;D++){const W=D*2*Math.PI/L,$=Math.cos(W),R=Math.sin(W);let q=-1/0,Q;for(let N=210;N<1740;N+=u?80:48){const P=[r[0]+N*$,r[1]+N*R];if(!Y(...P))continue;const J=b(P,6,1800);if(!J)continue;const K=(J[1]+10)/N;K>q&&(q=K,Q=P)}if(!Q)continue;const U=u?3:4;for(let N=0;N<U;N++){const P=(N-(U-1)/2)*8,J=E()*9-4.5,K=[Q[0]-R*P+$*J,Q[1]+$*P+R*J];if(!Y(...K))continue;const te=b(K,6,1800);if(!te)continue;const[ne,A,B]=te,Z=11+E()*10,H=new Se(O[Math.floor(E()*O.length)]).multiplyScalar(.72+E()*.32);k.push([ne,A+Z*.45,B,9+E()*3,Z,1,0,H]),_.push(K)}}}const ee=_.length;if(G||g.length||e.coverGrid?.length)for(let L=0;L<2300&&_.length<X;L++){const D=L*2.39996323,W=145+450*E(),$=r[0]+W*Math.cos(D),R=r[1]+W*Math.sin(D);if(!Y($,R))continue;const q=3+Math.floor(7*E());for(let Q=0;Q<q;Q++){const U=$+E()*34-17,N=R+E()*24-12;Y(U,N)&&se([U,N])}}for(const L of p){if(j.length>=(u?28:70))break;const D=L.width||5;if(L.bridge||L.tunnel||["motorway","trunk","path"].includes(L.roadClass)||D<3||D>17||!L.points?.length)continue;let W=18+E()*16;for(let $=1;$<L.points.length;$++){const[R,q]=L.points[$-1],Q=L.points[$][0]-R,U=L.points[$][1]-q,N=Math.hypot(Q,U);if(N>0&&N<3e3){for(;W<N&&!(j.length>=(u?28:70));W+=37+E()*8){const P=D/2+2.35,J=[R+(W*Q-P*U)/N,q+(W*U+P*Q)/N],K=b(J,1.23);if(!K||j.some(H=>Math.hypot(H[0]-J[0],H[1]-J[1])<28))continue;j.push(J);const[te,ne,A]=K,B=10+E()*1.8,Z=Math.PI/2-Math.atan2(U,Q)-o*Math.PI/180;F.push([te,ne+B*.5-.35,A,.34,B+.7,.34,Z,7960171],[te,ne+B-.6,A,2.3,.22,.22,Z,5262920])}W-=N}}}function he(L,D){L.name=D,L.userData.siteBackdrop=L.userData.__noGtao=!0,L.onBeforeRender=(W,$,R)=>{L.geometry.setDrawRange(0,R.matrixWorld.elements[13]>=56?0:1/0)},x.add(L)}function ve(L,D,W,$=Rn(16777215)){const R=new St(D,$,L.length),q=new Gn,Q=new Se;L.forEach(([U,N,P,J,K,te,ne,A],B)=>{q.position.set(U,N,P),q.scale.set(J,K,te),q.rotation.y=ne,q.updateMatrix(),R.setMatrixAt(B,q.matrix),R.setColorAt(B,Q.set(A))}),he(R,W)}const ge={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&ve(k,new Ct,"원경 수관",rs(M?ge[f]??ge.clear:0)),F.length&&ve(F,new Do,"원경 줄기와 전주");const T=new Set([...e.buildings||[],...e.extra||[],...i?.connected?e.distantBuildings||[]:[]]),ce=[];for(const L of v){if(ce.length>(u?3500:9600))break;if(T.has(L)||!(L.height>0&&L.height<=650)||!L.points?.length||L.points.some(q=>z(q)<140||z(q)>600))continue;const D=Ot(L,y,96);if(!D)continue;const W=D.rings.flat(),$=W.map(([q,Q])=>i?.(q,Q)??0),R=$.reduce((q,Q)=>q+Q,0)/$.length+Number(L.height);if(!(!Number.isFinite(R)||Math.max(...$)>=R)){for(const q of D.faces)for(const Q of q)ce.push(W[Q][0],R,W[Q][1]);for(const q of D.rings)for(let Q=0;Q<q.length;Q++){const[U,N]=q[Q],[P,J]=q.at(Q-1),K=Math.min(i?.(U,N)??0,i?.(P,J)??0)-.5;ce.push(U,K,N,U,R,N,P,R,J,U,K,N,P,R,J,P,K,J)}T.add(L)}}if(ce.length){const L=new ft;L.setAttribute("position",new He(ce,3)),L.computeVertexNormals(),he(new st(L,Rn(10328718,Ft)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:_.length,poles:j.length,ridgeTrees:ee},{group:x,dispose(){x.removeFromParent();for(const L of x.children)L.dispose?.(),L.geometry.dispose(),L.material.dispose();x.clear()}}):null}function cs(e,t,i){const o=e.indexOf(0),r=t.indexOf(0),a=t.length;let s,c;const l={minimum:-1/0,ground:0};return(n,f)=>{if(n===s&&f===c||(s=n,c=f,l.minimum=-1/0,l.ground=0,o<0||r<0||!Number.isFinite(n)||!Number.isFinite(f)))return l;const d=n<0?-1:1,u=f<0?-1:1;let h=o-(n<0?1:0),p=r-(f<0?1:0),m=0;function g(v,M){l.minimum=Math.max(l.minimum,(M-.2)/v+1.7),v===1&&(l.ground=M)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const v=n===0?1/0:e[n>0?h+1:h]/n,M=f===0?1/0:t[f>0?p+1:p]/f,w=Math.min(v,M,1),S=e[h+1]-e[h],y=t[p+1]-t[p],z=h*a+p,b=i.getZ(z),x=i.getZ(z+a+1),k=n/S-f/y;if(k!==0){const C=(e[h]/S-t[p]/y)/k;C>m&&C<w&&g(C,b+(x-b)*(n*C-e[h])/S)}const F=(n*w-e[h])/S,j=(f*w-t[p])/y,_=i.getZ(z+(F>j?a:1));if(g(w,b*(1-Math.max(F,j))+_*Math.abs(F-j)+x*Math.min(F,j)),w===1)break;v<=M&&(h+=d),M<=v&&(p+=u),m=w}return l}}const Fe=16,Rt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function fs({terrain:e,bearing:t=180,offset:i=[0,0],w:o,d:r,data:a,connected:s=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const l=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let z=1/0,b=1/0,x=-1/0,k=-1/0;for(const[F,j]of y.points)z=Math.min(z,F),x=Math.max(x,F),k=Math.max(k,j),b=Math.min(b,j);return{a:y,l:z-44,b:b-44,r:x+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=s?At/Fe:16,h=2*u+1,p=new Float32Array(h*h),m=s?po(e.coast,i,t,Fe):null,g=s&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,v=po(g,i,t,Fe);let M=0;function w(y,z){const b=Math.hypot(y,z);if(b>=2064||m?.(y,z))return 0;const x=i[0]-y*f-z*d,k=i[1]+y*d-z*f,F=Math.max(Math.abs(y)-o/2,Math.abs(z)-r/2);let j=Rt((F-Fe)/32);if(s&&(j*=Rt((2064-b)/220)),v?.(y,z)&&(j*=.12),s||(j*=Rt((243-b)/55)*Rt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!j)return 0;for(const{a:O,l:X,b:Y,r:se,t:ee}of l){if(x<X||x>se||k<Y||k>ee)continue;const he=Math.sqrt(Ne(O,[x,k],!0));if(j=Math.min(j,Rt((he-23)/21)),j===0)break}if(!j)return 0;const _=b>2e3?2e3/b:1,C=i[0]+(x-i[0])*_,E=i[1]+(k-i[1])*_,G=e.edgeWeight?.(C,E)??1;return G?((e.surfaceElevation??e.elevation)(C,E)-c)*G*j:0}for(let y=-u;y<=u;y++)for(let z=-u;z<=u;z++){const b=w(y*Fe,z*Fe);if(!Number.isFinite(b))return null;p[(y+u)*h+z+u]=b,M=Math.max(M,Math.abs(b))}if(!s&&M<.25)return null;function S(y,z){if(s&&Math.max(Math.abs(y),Math.abs(z))>=At){const E=w(y,z);return Number.isFinite(E)?E:0}const b=y/Fe+u,x=z/Fe+u,k=Math.floor(b),F=Math.floor(x);if(k<0||k>=h-1||F<0||F>=h-1)return 0;const j=b-k,_=x-F,C=k*h+F;return(1-Math.max(j,_))*p[C]+Math.min(j,_)*p[C+h+1]+(j>_?(j-_)*p[C+h]:(_-j)*p[C+1])}return s&&(S.connected=!0),S}function us(e,t,i,o,r){let a=Math.min(e(t,i),e(o,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(o),Math.abs(r))>=At&&(a=Math.min(a,e((t+o)/2,(i+r)/2)));for(let s=0;s<3;s++){const c=s===0?t:s===1?i:t-i,l=s===0?o:s===1?r:o-r,n=Math.max(c,l);for(let f=(Math.floor(Math.min(c,l)/Fe)+1)*Fe;f<n;f+=Fe){const d=(f-c)/(l-c);a=Math.min(a,e(t+(o-t)*d,i+(r-i)*d))}}return a}function Nn(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([l])=>l!=="normal"),o=i.map(()=>[]),r=e.attributes.position,a=l=>i.flatMap(([,n])=>Array.from(n.array.subarray(l*n.itemSize,(l+1)*n.itemSize))),s=l=>{let n=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?l[n]+t(l[0],l[2]):l[n])}};function c(l,n){if(n===3){for(let M=2;M<l.length;M++)s(l[0]),s(l[M-1]),s(l[M]);return}const f=M=>n===0?M[0]:n===1?M[2]:M[0]-M[2];let d=1/0,u=-1/0;for(const M of l)d=Math.min(d,f(M)),u=Math.max(u,f(M));const h=Math.round((d+u)/(2*Fe))*Fe;if(h<=d+1e-5||h>=u-1e-5)return c(l,n+1);const p=[],m=[];let g=l.at(-1),v=f(g)-h;for(const M of l){const w=f(M)-h;if(v*w<0){const S=v/(v-w),y=g.map((z,b)=>z+(M[b]-z)*S);p.push(y),m.push(y)}w<=0&&p.push(M),w>=0&&m.push(M),g=M,v=w}p.length>=3&&c(p,n),m.length>=3&&c(m,n)}for(let l=0;l<r.count;l+=3)c([a(l),a(l+1),a(l+2)],0);i.forEach(([l,n],f)=>e.setAttribute(l,new _t(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ds(e){const t=e.attributes.position.array,i=e.index.array,o=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const s=3*i[a],c=3*i[a+1],l=3*i[a+2],n=t[l]-t[c],f=t[l+1]-t[c+1],d=t[l+2]-t[c+2],u=t[s]-t[c],h=t[s+1]-t[c+1],p=t[s+2]-t[c+2],m=f*p-d*h,g=d*u-n*p,v=n*h-f*u;for(let M=a;M<a+3;M++){const w=3*i[M];o[w]+=m,o[w+1]+=g,o[w+2]+=v}}for(let a=0;a<o.length;a+=3){const s=o[a],c=o[a+1],l=o[a+2],n=1/(Math.sqrt(s*s+c*c+l*l)||1);o[a]=s*n,o[a+1]=c*n,o[a+2]=l*n}const r=new _t(o,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function Hn(e,t,i=!1,o=!1){const{width:r,height:a}=e.parameters,s=t.connected?At/Fe:16,c=v=>{if(t.connected)return ea(o?Math.max(v/2,2112):v/2,Fe);const M=[-v/2];for(let w=-s;w<=s;w++)Math.abs(w*Fe)<v/2&&M.push(w*Fe);return M.push(v/2),M},l=c(r),n=c(a),f=[],d=[],u=[],h=n.length;function p(v,M){const w=i?v:-v,S=-M,y=f.length/3;return f.push(w,S,t(v,M)),d.push(w/r+.5,S/a+.5),y}for(const v of l)for(const M of n)p(v,M);function m(v,M,w){i?u.push(v,w,M):u.push(v,M,w)}for(let v=0;v<l.length-1;v++)for(let M=0;M<h-1;M++){const w=v*h+M,S=w+h,y=w+h+1,z=w+1,b=l[v],x=n[M],k=l[v+1],F=n[M+1];if(k-b===Fe&&F-x===Fe||Math.max(Math.abs(b),Math.abs(x),Math.abs(k),Math.abs(F))>s*Fe){m(w,S,y),m(w,y,z);continue}const j=Fe*(Math.floor(b/Fe)-Math.floor(x/Fe));if(b-F>=j||k-x<=j){m(w,S,y),m(w,y,z);continue}const _=[[w,b,x],[S,k,x],[y,k,F],[z,b,F]],C=[],E=[];for(let G=0;G<4;G++){const[O,X,Y]=_[G],[,se,ee]=_[(G+1)%4],he=X-Y-j,ve=se-ee-j;if(he>=0&&C.push(O),he<=0&&E.push(O),he*ve<0){const ge=p(X+(se-X)*he/(he-ve),Y+(ee-Y)*he/(he-ve));C.push(ge),E.push(ge)}}for(const G of[C,E])for(let O=2;O<G.length;O++)m(G[0],G[O-1],G[O])}const g=new ft;return g.setAttribute("position",new He(f,3)),g.setAttribute("uv",new He(d,2)),g.setIndex(u),ds(g),g.parameters={...e.parameters},o&&!i&&(g.orbitSurface=cs(l,n,g.attributes.position)),g}function hs(e,t,i){if(!t)return;const o=new Map;function r(s){if(!s?.isMesh||s.geometry.type!=="PlaneGeometry"||s.rotation.x!==-Math.PI/2||!s.userData.reviewGround&&!s.material.isShadowMaterial&&s.name!=="site-weather-ground"&&!(s.userData.siteBackdrop&&s.position.y===.025))return;const c=s.geometry,l=Hn(c,t,!1,!!s.userData.reviewGround);let n;t.connected&&s.userData.reviewGround&&i?.grain&&s.material?.isMeshBasicMaterial&&(es(l,i),n=as(s,{...i,geometry:l})),o.set(s,{original:c,placed:l,reset:n}),s.geometry=l}const a=s=>r(s.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[s,{original:c,placed:l,reset:n}]of o)n?.(),s.geometry===l&&(s.geometry=c),l.dispose();o.clear()}}function mo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const r=o.getImageData(0,0,t,t).data;return(a,s)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),l=Math.floor(t*(e.north-s)/(e.north-e.south));if(!(c>=0&&l>=0&&c<t&&l<t))return null;const n=4*(c+l*t),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{i.width=i.height=0}}const tn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),wn=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(tn),yt=135;function ps({data:e,terrain:t,level:i,bearing:o=180,offset:r=[0,0],w:a,d:s,atlas:c,renderer:l,season:n,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&s>0)||!r.every(Number.isFinite)||!Number.isFinite(o))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=ca(p),g=l?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,M=v?38:90,w=v?6:12,S=v?28:64,y=A=>mt(A,o,r),z=i||f?.level||(()=>0),b=e.full||e,x=(e.roads||[]).filter(tn),{visual:k}=Ho({...e,roads:x,full:e.full&&{...b,roads:b.roads||x}}),F=Wo(k,y,a,s,r),j=wn(b.buildings,e.buildings,e.extra),_=wn(b.land,e.land,e.distantBeach),C=_.filter(A=>A.kind==="wood"),E=_.filter(A=>A.kind==="field"),G=[],O=[],X=[],Y=[],se=[];function ee(A,B=0,Z=!0,H=!1){let oe=1/0,ue=-1/0,re=1/0,fe=-1/0;for(const[xe,Me]of A.points)oe=Math.min(oe,xe),ue=Math.max(ue,xe),re=Math.min(re,Me),fe=Math.max(fe,Me);const[le,ye]=r;le<oe-yt-B||le>ue+yt+B||ye<re-yt-B||ye>fe+yt+B||G.push({row:A,l:oe-B,r:ue+B,b:re-B,t:fe+B,pad:B,closed:Z,fence:H})}for(const A of[...j,...(e.distantBuildings||[]).filter(tn)])ee(A,.45);for(const A of[..._,...(t?.coast||[]).filter(tn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&ee(A,1);for(const A of wn(b.roads,k.roads,e.distantRoads))ee(A,(A.width||5)/2+.45,!1);for(const A of F)ee({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])ee({points:[A]},2.5,!1);for(const A of e.gaps||[])ee({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});f?.group?.traverse?.(A=>{for(const B of A.userData.treeShadows||[])O.push(B)});function he(A,B,Z=!1){const[H,oe]=A,[ue,re]=y(A);if(Math.hypot(ue,re)+B>yt||Math.max(Math.abs(H),Math.abs(oe))+B>nt||Math.abs(ue)<a/2+15+B&&Math.abs(re)<s/2+15+B)return;for(const le of G){if(H+B<le.l||H-B>le.r||oe+B<le.b||oe-B>le.t||Z&&le.fence)continue;if((le.row.points.length===1?(H-le.row.points[0][0])**2+(oe-le.row.points[0][1])**2:Ne(le.row,A,le.closed))<=(le.pad+B)**2)return}if(O.some(le=>(le.x-ue)**2+(le.z-re)**2<(le.r+B+.28)**2))return;const fe=z(ue,re);if(Number.isFinite(fe)){for(const[le,ye]of[[B,0],[0,B],[-B,0],[0,-B]]){const xe=z(ue+le,re+ye);if(!Number.isFinite(xe)||Math.abs(xe-fe)>B*.65+.1)return}return{x:ue,y:fe,z:re,r:B}}}let ve=0;for(const A of F){if(A.kind!=="fence"||ve>=S)continue;const[B,Z]=A.a,H=A.b[0]-B,oe=A.b[1]-Z,ue=Math.hypot(H,oe),re=Math.ceil(ue/2.5);for(let fe=0;fe<=re&&ve<S;fe++){const le=he([B+H*fe/re,Z+oe*fe/re],.12,!0);if(!le)continue;const{x:ye,y:xe,z:Me}=le;O.push(le),ve++,Y.push([ye,xe+.56,Me,.105,1.62,.105,0,6909545],[ye,xe+1.4,Me,.14,.07,.14,0,9738644])}}const ge=(A,B)=>A[0]-B[0]||A[1]-B[1],T=k.roads.filter(A=>A.points.length>=2).map(A=>{const B=[];for(const Z of A.points){const H=B.at(-1),oe=B.at(-2);if(!(H&&!ge(H,Z))){if(oe){const ue=H[0]-oe[0],re=H[1]-oe[1],fe=Z[0]-H[0],le=Z[1]-H[1];ue*fe+re*le>0&&Math.abs(ue*le-re*fe)<1e-7&&Math.hypot(ue+fe,re+le)<2e3&&B.pop()}B.push(Z)}}return B.length===1&&B.push(B[0]),ge(B[0],B.at(-1))>0&&B.reverse(),{...A,points:B}}).sort((A,B)=>ge(A.points[0],B.points[0])||ge(A.points.at(-1),B.points.at(-1))||A.width-B.width);for(const A of T){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||X.length>=w)continue;let B=14;for(let Z=1;Z<A.points.length&&X.length<w;Z++){const[H,oe]=A.points[Z-1],ue=A.points[Z][0]-H,re=A.points[Z][1]-oe,fe=Math.hypot(ue,re);if(fe>0&&fe<2e3){for(;B<fe&&X.length<w;B+=34)if(!(B<4||B>fe-4))for(const le of[1,-1]){const ye=le*(A.width/2+4.6),xe=he([H+(B*ue-ye*re)/fe,oe+(B*re+ye*ue)/fe],1.24);if(!xe||X.some(Ee=>Math.hypot(Ee.x-xe.x,Ee.z-xe.z)<23))continue;const{x:Me,y:Ce,z:we}=xe,Pe=8.65+.36*Math.sin(Me+we),Ie=-Math.atan2(re,ue)-o*Math.PI/180+Math.PI/2;O.push(xe),X.push(xe),Y.push([Me,Ce+Pe/2-.3,we,.21,Pe+.6,.21,0,10328462],[Me,Ce+Pe-.43,we,2.15,.13,.13,Ie,7169886]);for(const Ee of[-.91,-.49,.49,.91])Y.push([Me+Math.cos(Ie)*Ee,Ce+Pe-.25,we-Math.sin(Ie)*Ee,.11,.24,.11,0,7831413]);break}B-=fe}}}const ce=mo(c?.near),L=mo(c?.far),D=(A,B)=>ce?.(A,B)??L?.(A,B),W=(A,B)=>A.some(Z=>Ne(Z,B,!0)===0);let $=13791;const R=()=>($=$*16807%2147483647)/2147483647;function q(A,B){if(!(jt(e.coverGrid,...A,"field")>.4||E.some(Z=>Ne(Z,A,!0)<=B*B)))return he(A,B)}function Q(A){O.push(A);const{x:B,y:Z,z:H,r:oe}=A;se.push([B,Z-.15,H,oe,.48+oe*(.55+.5*R()),oe*(.72+.28*R()),R()*6.283,new Se(.78+.42*R(),.8+.32*R(),.76+.38*R())])}const U=[];for(const A of T){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const B=[];let Z=6;for(let H=1;H<A.points.length;H++){const[oe,ue]=A.points[H-1],re=A.points[H][0]-oe,fe=A.points[H][1]-ue,le=Math.hypot(re,fe);if(le>0&&le<2e3){for(;Z<le;Z+=11){const ye=Z;for(const xe of[-1,1]){const Me=xe*(A.width/2+3.1),Ce=[oe+(ye*re-Me*fe)/le,ue+(ye*fe+Me*re)/le],we=Math.hypot(Ce[0]-r[0],Ce[1]-r[1]);we<yt&&B.push({p:Ce,dist:we})}}Z-=le}}B.sort((H,oe)=>H.dist-oe.dist||ge(H.p,oe.p)),B.forEach((H,oe)=>U.push({...H,rank:oe}))}for(const{p:A}of U.sort((B,Z)=>B.rank-Z.rank||B.dist-Z.dist||ge(B.p,Z.p))){if(se.length>=(v?16:32))break;if(W(E,A))continue;const B=q(A,1.32+R()*1.15);!B||se.some(([Z,,H])=>Math.hypot(B.x-Z,B.z-H)<8)||Q(B)}const N=se.length;if(ce||L||C.length||e.coverGrid?.length)for(let A=0;A<(v?380:760)&&se.length<M;A++){const B=A*2.399963,Z=16+116*Math.sqrt(R()),H=r[0]+Z*Math.cos(B),oe=r[1]+Z*Math.sin(B),ue=[H,oe];if(jt(e.coverGrid,H,oe)<.55&&!W(C,ue)&&(!D(H,oe)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([fe,le])=>D(H+fe,oe+le)).length<3))continue;const re=q(ue,1.25+2.42*R());re&&Q(re)}if(!se.length&&!Y.length)return null;const P=new Dt,J=new Gn,K=new Se;P.name="근경 식생·도로변 시설",P.userData.siteBackdrop=!0,P.userData.counts={trees:se.length,roadside:N,poles:X.length,posts:ve},P.position.set(a/2,0,s/2),P.scale.x=-1;function te(A,B,Z,H){const oe=new St(B,Z,H.length);oe.name=A,oe.receiveShadow=!0,oe.userData.siteBackdrop=oe.userData.__noGtao=!0,H.forEach(([ue,re,fe,le,ye,xe,Me,Ce],we)=>{J.position.set(ue,re,fe),J.scale.set(le,ye,xe),J.rotation.y=Me,J.updateMatrix(),oe.setMatrixAt(we,J.matrix),oe.setColorAt(we,K.set(Ce))}),P.add(oe)}Y.length&&te("도로변 전주·울타리 기둥",new Do,new pt,Y);let ne;if(se.length){const A=Jo(P,null);P.userData.applySeason({season:n});const B=[];for(let Z=0;Z<2&&Z<se.length;Z++){const H=Dn();In(H,0,0,.68,Z?2:89,0,!1);for(let fe=0;fe<(Z?4:6);fe++){const le=fe*2.4+Z,ye=.38+.13*Math.sin(5*fe+Z),xe=H.pos.length;In(H,0,0,ye,21+fe*3,le,!1,1.04+.23*Math.cos(fe*3+Z));for(let Me=xe;Me<H.pos.length;Me+=3){const Ce=Math.min(1,Math.max(0,(H.pos[Me+1]-1.1)*1.6))*(.97-ye);H.pos[Me]+=Ce*Math.cos(le),H.pos[Me+2]+=Ce*Math.sin(le)}}let oe=0;for(let fe=1;fe<H.pos.length;fe+=3)oe=Math.max(oe,H.pos[fe]);const ue=se.filter((fe,le)=>le%2===Z);for(const[fe,,le,ye,xe]of ue)B.push({x:fe,z:le,r:ye,h:oe*xe});En(P,"근경 수목",H,A);const re=P.children.at(-1);P.remove(re),te(re.name,re.geometry,re.material,ue)}if(delete P.userData.treeShadows,l?.domElement&&(ne=Yo([],B)),ne){if(i){const Z=ne.mesh.geometry;ne.mesh.geometry=Hn(Z,i,!0),Z.dispose()}ne.mesh.name="근경 수목 그림자",ne.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,n),P.add(ne.mesh)}}return{group:P,dispose(){P.removeFromParent(),ne&&(P.remove(ne.mesh),ne.dispose(),ne=null);for(const A of P.children)A.dispose(),A.geometry.dispose(),A.material.dispose();P.clear()}}}const ms=["asphalt","concrete","soil","gravel","grass"];function gs(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function xs(e,t,i,o){return o<2048||i&&Math.min(e,t)<640?1024:2048}function vs(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const o=i.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let a=0;a<o.length;a+=4)r[gs(...o.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,s)=>r[s]-r[a]).slice(0,2)]}async function bs(e,t,i,o){const r="./ground-pbr/"+e+"/"+ms[t]+"-"+i+".webp",a=await fetch(r,{mode:"same-origin",credentials:"omit",signal:o});if(!a.ok)throw Error("material");const s=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||s.width!==e||s.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(s,0,0),l.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{s.close()}}async function ys(e,t,i,o,r){const a=e*e*4,s=new Uint8Array(a*t.length);for(const[l,n]of t.entries())s.set(await bs(e,n,i,o),l*a);const c=new da(s,e,e,t.length);return c.wrapS=c.wrapT=Vt,c.generateMipmaps=!0,c.minFilter=gt,c.magFilter=xt,c.anisotropy=r,i==="color"&&(c.colorSpace=un),c.needsUpdate=!0,c}function ws(e,t,i,o){const r=e.domElement,a=new AbortController,{signal:s}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ge},scanReady:{value:0},scanLight:{value:new Ge(...o.dir).normalize()}};let l=!1,n=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=vs(t),h=e.capabilities.getMaxAnisotropy(),p=xs(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>ys(p,u,g,s,h)));if(n||s.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,r.dataset.groundDetail=String(p),i()}catch{n||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){l||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(l=!0,r.dataset.groundDetail="loading",f())},dispose(){n=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),l&&delete r.dataset.groundDetail}}}const Ms=`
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
`;async function ks(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},o]=await Promise.all([fa(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const r=await o.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:s,height:c,type:l}=new i().parse(r);if(s!==1024||c!==512||a.length!==4*s*c)return null;const n=new Pt(a,s,c,ha,l);return n.colorSpace=pa,n.wrapS=Vt,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=gt,n.magFilter=xt,n.needsUpdate=!0,new Gt({side:Io,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Se},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function go(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Ss({skyScene:e,renderer:t,wake:i}){const o=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,s=null,c=null,l=null,n=null,f,d=!1;function u(){a++,s&&o.material===c&&(o.material=s),s=null}function h(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",h);function p(){if(!l){const v=n=new AbortController;f=setTimeout(()=>v.abort(),12e3),l=ks(v.signal).then(M=>M&&(d||v.signal.aborted)?(M.uniforms.skyHDR.value.dispose(),M.dispose(),null):c=M).catch(()=>null).finally(()=>clearTimeout(f))}return l}async function m(v,M=v){const w=s?.uniforms??o?.material?.uniforms,S=w?.night?.value||(w?.cover?.value??0)>.5;if(d||S||!o||r?.dataset?.aerial!=="active"||!go(v,M))return u(),!1;const y=++a,z=o.material,b=c||await p();if(!b||d||y!==a||r.dataset.aerial!=="active"||o.material!==z||!go(v,M))return!1;z!==b&&(s=z);const x=b.uniforms;return x.horizon.value.copy(s.uniforms?.horizon?.value??new Se(12374749)),x.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),x.targetAlt.value=v.alt*Math.PI/180,o.material=b,i?.(),!0}function g(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=l=n=null)}return{show:m,pause:u,dispose:g}}const xo=[60,80],Un=`smoothstep(${xo[0]}.,${xo[1]}.,length(blendView))`,Mn=new WeakMap;function ta(e){return Mn.has(e)||Mn.set(e,{value:0}),Mn.get(e)}function vo(e,t=0){ta(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function zs(e,t,i,o,r){const a=new Map;function s(l){const n=t?.__neoTexCache?.near,f=l?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!l.userData.siteBackdrop||a.has(l))return;const d=f.clone(),u=l.geometry.parameters,h=l.position,p=({position:m})=>new Ge((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ta(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:p(r[0])},m.uniforms.yardFill={value:p(r[1])},m.uniforms.yardRatio={value:new Tt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Un};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=d,a.set(l,()=>{l.material===d&&(l.material=f),d.dispose()})}for(const l of e.children)s(l);const c=l=>s(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of a.values())l();a.clear()}}const Ln=Math.PI/180,js=2*Math.PI*6378137,Cs=Math.atan(Math.sinh(Math.PI))/Ln,As=19,Ps=(e,t)=>(e%t+t)%t,it=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Fs(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function _s(e,t,i){const{c:o,s:r}=e;return[-t*o+i*r,-t*r-i*o]}function na(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Ds(e,t){return na(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function oa(e,t,[i,o,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,o],[i+r,o],[i+r,o+r],[i,o+r]]}}function bo(e,t,i,o,r){const{x:a,y:s,n:c,step:l}=Fs(e,t),n=o/l,f=Math.floor(a-n),d=Math.ceil(a+n),u=Math.max(0,Math.floor(s-n)),h=Math.min(c,Math.ceil(s+n)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>r)return null;const g=(w,S)=>_s(e,(w-a)*l,(s-S)*l),v=[];for(let w=u;w<h;w++)for(let S=f;S<d;S++){const y={z:t,x:Ps(S,c),y:w},z=[g(S,w),g(S+1,w),g(S+1,w+1),g(S,w+1)];v.push(oa({tile:y,col:S-f,row:w-u,inner:i,outer:o,corners:z},y,[0,0,1]))}const M={z:t,columns:p,rows:m,metresPerTile:l,west:(f-a)*l,north:(s-u)*l,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:M}}function Is(e={}){const{origin:t,offset:i=[0,0],bearing:o=180,nearRadius:r=170,farRadius:a=920,farZoom:s=16,maxTiles:c=74}=e||{},{longitude:l,latitude:n}=t||{};if(!Array.isArray(i)||i.length!==2||![l,n,o,r,a,...i].every(Number.isFinite)||Math.abs(l)>180||Math.abs(n)>Cs||!(r>0&&a>r)||![16,17].includes(s)||!Number.isSafeInteger(c)||c<0)return it("invalid");const f=n*Ln,d=o%360*Ln,u=js*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(l+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return it("extent");const p=bo(h,As,0,r,c);if(!p)return it("budget");const m=p.cells;for(let g=s;g>=16;g--){const v=bo(h,g,r,a,c-m.length);if(!v)continue;const M=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:r,farRadius:a,farZoom:g,near:m,far:M,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...M].map(w=>w.tile)}}return it("budget")}function Es(e,t){if(e?.mode!=="aerial")return it(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return it("incomplete");const o=[...e.near,...e.far],r=[];for(let a=0;a<o.length;a++){const s=o[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return it("missing");if(!na(s.tile,c.tile))return it("mismatch");const l=Ds(s.tile,c.source);if(!l)return it("mismatch");r.push(oa(s,c.source,l))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Bs(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Rs({z:e,x:t,y:i}){const o=Bs(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const wt=({z:e,x:t,y:i})=>[e,i,t].join("/"),yo=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function hn(e){try{e?.close()}catch{return!1}}async function Ns(e,t,i,o){const r=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(o.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const s=await r.blob();if(o.aborted||!(s?.size>=4096))return null;const c=await i(s,{signal:o});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(hn(c),null):c}function Us(e,t,i){return new Promise(o=>{const r=new AbortController;let a=!1;function s(n){if(a){hn(n);return}a=!0,clearTimeout(l),i.delete(c),o(n)}function c(){s(null),r.abort()}const l=setTimeout(c,t.timeoutMs);i.add(c),Ns(e,t.fetchImpl,t.decode,r.signal).then(s,()=>s(null))})}function Ls(e,t,i){i.users++;const o=e.z!==t.z,r=i.image.width/(o?2:1),a=i.image.height/(o?2:1);let s=!1;return{tile:e,source:t,sw:r,sh:a,sx:o?e.x%2*r:0,sy:o?e.y%2*a:0,get bitmap(){return s?null:i.image},release(){s||(s=!0,--i.users===0&&(hn(i.image),i.image=null))}}}function Ts({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:o},s=new Set;let c=0;function l(){for(;c<r&&s.size;){const u=s.values().next().value;s.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function g(){s.delete(v),p(null)}function v(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,l()})}s.add(v),h.add(g),l()})}async function f(u,{signal:h}={}){const p=Array.from(u,Rs),m=new Set,g=new Map,v=()=>{for(const y of m)y();m.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function w(y,z){if(!e||!t||h?.aborted)return null;let b;try{b=e({...y,path:wt(y)})}catch{return null}if(!b)return null;for(let x=0;x<z&&!h?.aborted;x++){const k=await Us(b,a,m);if(k)return{image:k,users:0}}return null}async function S(y,z){const b=[];for(const F of y){const j=wt(F);g.has(j)||(g.set(j,null),b.push(F))}let x=0;async function k(){for(;x<b.length&&!h?.aborted;){const F=b[x++],j=await n(()=>w(F,z),m);g.set(wt(F),j)}}await Promise.all(Array.from({length:Math.min(r,b.length)},k)),M()}M(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const y=p.filter(b=>b.z>0&&!g.get(wt(b)));y.length&&await S(y.map(yo),1),M();const z=p.map(b=>{const x=g.get(wt(b))||!b.z?b:yo(b),k=g.get(wt(x));return k?Ls(b,x,k):null});return{tiles:z,release(){for(const b of z)b?.release()}}}finally{h?.removeEventListener("abort",v);for(const y of g.values())y&&!y.users&&hn(y.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const aa="05588178-69B6-40BA-A74C-BB01AF78E554",Vs="https://junghakrok-prog.github.io";function Gs(e){if(!/^1[5-9]\/\d{1,6}\/\d{1,6}$/.test(e))return null;const[t,i,o]=e.split("/").map(Number);return o>=2**t||i>=2**t?null:"https://api.vworld.kr/req/wmts/1.0.0/"+aa+"/Satellite/"+e+".jpeg"}function Tn(e,t=Date.now()){return!e||!aa||t>=Date.UTC(2026,11,18,9)&&t<Date.UTC(2026,11,18,21)?!1:e.origin===Vs||!1}function Os({path:e}){return Tn(globalThis.location)?Gs(e):null}const Ws=Ts({urlFor:({path:e})=>Os({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Mt=256;function Ht(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function qs(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:i}}function wo(e,t,i,o,[r,a],s){const c=document.createElement("canvas");c.width=e.columns*Mt,c.height=e.rows*Mt;try{const l=c.getContext("2d");if(!l)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:M,sh:w}=i[o+u];l.drawImage(m,g,v,M,w,h*Mt,p*Mt,Mt,Mt)}if(l.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Vn(c);s.push(n),n.colorSpace=un,n.flipY=!1;const f=e.west+r,d=e.north+a;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(l){throw c.width=c.height=0,l}}async function Xs({pin:e,offset:t=[0,0],bearing:i=180,signal:o}={}){if(Ht(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Is({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:s,dispose:c}=qs(o);let l,n=!1;try{l=await Ws.loadTiles(r.tiles,{signal:o}),Ht(o);const f=Es(r,l);if(f.mode!=="aerial")return null;const d=wo(f.nearGrid,f.near,l.tiles,0,a,s),u=wo(f.farGrid,f.far,l.tiles,f.near.length,a,s);return Ht(o),o?.addEventListener("abort",c,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Ht(o),f?.name==="AbortError")throw f;return null}finally{l?.release(),n||c()}}const Mo=3;function Hs({radius:e=50,w:t,d:i,offset:o=[0,0],bearing:r=180}){if(![e,t,i,r,...o].every(Number.isFinite)||o.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-Mo,outer:e+Mo,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Ks(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),o=i?e.near:e,r=i?e.far:e;for(const a of[o,r]){const s=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(s?.width)||!Number.isInteger(s?.height)||s.width<1||s.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<r.west||o.east>r.east||o.north>r.north||o.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:r}}function $s(e,{near:t,far:i}){const o=r=>new Yn(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Yn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(i)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function kn(e,t,i){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function Ys(e,t,i){const o=e.clone(),r=t==="road"||t==="walk",a=!!i.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,o.onBeforeCompile=function(s,c){if(e.onBeforeCompile.call(this,s,c),Object.assign(s.uniforms,i),s.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+kn(s.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){s.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+kn(s.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Un});`);return}s.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Ms:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+kn(s.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${Un};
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
  `)},o}function Zs({ground:e,group:t,options:i,atlas:o,detail:r,verify:a}){const s=Hs(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Ks(o,s),l={...$s(s,c),...r?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of n)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=Ys(g,m,l);n.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of n)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),r.consider(g)}),{restore:u}}catch(p){throw u(),p}}function Js(e,t,i){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const r=new ma(2,2),a=e.getRenderTarget(),s=e.debug,c=s.onShaderError,l=s.checkShaderErrors;let n=!0;try{return s.onShaderError=()=>{n=!1},s.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),s.checkShaderErrors=l,s.onShaderError=c,r.dispose()}}function Kt(e=180){const o=Math.PI/180,r=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*o),-Math.cos(r)*a]}}function Qs(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const $t=new WeakMap;function er(e,t,i){let o=$t.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,s=setTimeout(()=>a.abort(),3e4),c=Xs({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(s));o={key:t,controller:a,pending:c},$t.set(e,o)}const r=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==r||$t.get(e)!==o||($t.delete(e),o.controller.abort())}}}function tr({scene:e,skyScene:t,camera:i,renderer:o,w:r,d:a},s,c){const l=o.domElement;let n,f,d,u,h,p=0;function m(S){!l?.dataset||l.dataset.aerial===S||(l.dataset.aerial=S,l.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function v(){++p,vo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function M(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=n;n=null,S&&queueMicrotask(S.release)}function w(S,y,z){const{pin:b,offset:x=[0,0],bearing:k=180,data:F}=S;if(!y||!F||!b||S.regional||!Tn(globalThis.location)){M();return}if(d===S){m("fallback");return}d=null;const j=[b.latitude,b.longitude,...x].join("/"),_=++p;j!==n?.key&&(g(),n=er(l,j,{pin:b,offset:x,bearing:k})),m("loading"),n.pending.then(C=>{if(_===p){try{if(!C||!Tn(globalThis.location)){d=S,g(),m("fallback");return}const E={w:r,d:a,bearing:k,offset:x,radius:Qs(F)},G=!S.day||S.day==="now"?Kt(k):S.sun;h??=ws(o,C,c,G?.dir?G:Kt(k)),G?.dir&&h.uniforms.scanLight.value.set(...G.dir).normalize(),f={layer:Zs({ground:s,group:y.group,options:E,atlas:C,detail:h,verify:()=>Js(o,e,i)}),layout:y};try{const X=ls({...S,w:r,d:a,level:y.level,atlas:C,renderer:o,sun:G});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}try{f.nature=ps({...S,w:r,d:a,level:y.level,atlas:C,renderer:o,sun:G,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0),vo(e,E.radius),(!S.day||S.day==="now")&&z(Kt(k)),m("active"),u??=Ss({skyScene:t,renderer:o,wake:c}),u.show(Kt(k),S).catch(()=>u?.pause())}catch{const E=!!f;M(),d=S,E&&z(S.sun),m("fallback")}c()}})}return{pause:v,show:w,dispose:M}}const Ut={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ko={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function nr(e,t){const i=new AbortController,{signal:o}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const s=await a.blob();if(o.aborted)return;const c=await createImageBitmap(s,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){c.close();return}const l=new ba(c);l.flipY=!1,l.colorSpace=un,l.wrapS=Vt,l.needsUpdate=!0,r.texture=l}).catch(()=>{}),r}const Sn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function or(e){return()=>(e=e*16807%2147483647)/2147483647}function ar(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new Pt(t,128,128,_o);return i.wrapS=i.wrapT=Vt,i.generateMipmaps=!0,i.magFilter=xt,i.minFilter=gt,i.needsUpdate=!0,i}const ia=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function ir({profile:e,weather:t,night:i,season:o,mapped:r,grain:a,haze:s,horizon:c,lightDir:l,join:n}){return new Gt({side:Io,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:s,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:l},sky:{value:i?new Se(529970):new Se(o.sky).lerp(s.value,e.clouds*.83)},autumn:{value:o===Ut.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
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
      }`})}function sr(e,t,i,o){const r=e.material,a=e.material=r.clone();return a.blending=xa,a.blendSrcAlpha=va,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(s,c){r.onBeforeCompile.call(this,s,c),s.uniforms.siteJoin=t,s.uniforms.siteGrain=i,s.uniforms.siteSnow={value:o},s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function rr({w:e,d:t,h:i,size:o,weather:r,night:a,grain:s,haze:c,time:l}){const n=new st(new Ct(o*14,o*14),new Gt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:s,haze:c,time:l,height:{value:i},size:{value:o},halfSize:{value:new Tt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function lr({size:e,w:t,d:i,h:o,weather:r,random:a,time:s,renderer:c,night:l}){const n=r==="snow",f=n?1:2,d=(c?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=a()-.5,u[v+1]=a(),u[v+2]=a()-.5,n||u.copyWithin(v+3,v,v+3)}const h=new ft;h.setAttribute("position",new _t(u,3));const p=new Gt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:s,snow:{value:n},night:{value:l},size:{value:e},room:{value:new Ge(t/2+.35,o+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new ya(h,p):new wa(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function cr(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,s=Math.round(48+r*Math.cos(a)),c=Math.round(48+r*Math.sin(a)),l=72+e()*127+c*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([l,l,l,255],((c+n)*96+s+f)*4)}const i=new Pt(t,96,96);return i.generateMipmaps=!0,i.magFilter=xt,i.minFilter=gt,i.needsUpdate=!0,i}function fr({group:e,w:t,d:i,size:o,season:r,random:a,weather:s},c,l){const n=Eo.clamp(o*.5,10,19)+6.5,f=r===Ut.winter;for(const d of[-1,0,1]){const u=new Dt;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?i/2:i+n),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?i:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new St(new Jn(.64,1,1,6),new pt({color:6508610}),p*9),g=new St(new Jn(1,1,.085,16),new pt({color:s==="snow"?14213869:6577746}),p),v=new St(new Ct,new pt({map:l,alphaTest:.43,side:Ft}),p*99),M=new St(new Ct(5,5),new Gt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);M.renderOrder=2,u.add(m,g,v,M);const w=new Gn,S=new Ge(0,1,0),y=new Se,z=(b,x,k,F)=>{const j=k.clone().sub(x);w.position.lerpVectors(x,k,.5),w.scale.set(F,j.length(),F),w.quaternion.setFromUnitVectors(S,j.normalize()),w.updateMatrix(),m.setMatrixAt(b,w.matrix)};for(let b=0;b<p;b++){const x=h*((b+.38+a()*.24)/p-.5),k=a()*3.1,F=3.9+a()*2.7,j=new Ge(x,0,k),_=r.leaves[(b+d+1)%r.leaves.length];w.position.set(x,.043,k),w.rotation.set(0,0,0),w.scale.set(.76,1,.76),w.updateMatrix(),g.setMatrixAt(b,w.matrix),w.position.y=.055,w.rotation.x=-Math.PI/2,w.scale.set(1,1,1),w.updateMatrix(),M.setMatrixAt(b,w.matrix),z(9*b,j,new Ge(x,F*.93,k),F*.018);for(let C=0;C<9;C++){const E=C*2.4+x,G=.45+C*.062,O=F*(f?(1-G)*.29:(1-G)*.41),X=new Ge(x+O*Math.cos(E),F*G,k+O*Math.sin(E));C<8&&z(9*b+C+1,new Ge(x,F*(G-.21),k),X,F*.006);for(let Y=0;Y<11;Y++){w.position.copy(X),w.position.x+=(a()-.5)*1.5,w.position.z+=(a()-.5)*1.5,w.position.y+=a()*.55,w.rotation.set((a()-.5)*2,Y*1.76,a()-.5);const se=F*(.19+a()*.13)*(f?1.3-G*.84:1);w.scale.set(se,se*(f?.75:1),1),w.updateMatrix();const ee=b*99+C*11+Y;v.setMatrixAt(ee,w.matrix),y.setHex(_).multiplyScalar(.69+a()*.46+G*.31),s==="snow"&&y.lerp(new Se(15134450),Y%3===0?.47:.12),v.setColorAt(ee,y)}}}}}function ur({scene:e,skyScene:t,camera:i,renderer:o,w:r,d:a,h:s,sun:c,sunRoof:l}){const n=e.userData.__neoBounds?.topH||s||4,f=Math.max(r,a,n,8),d=t?.children.find(b=>b.isMesh&&b.geometry.type==="SphereGeometry"),u=e.children.find(b=>b.userData.reviewGround),h=u?.material,p=e.children.find(b=>b.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,M=null;function w(){M?.dispose(),M=null}function S(){if(!g)return;const{group:b,sky:x,original:k,lights:F,grain:j,foliage:_}=g;e.remove(b),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:C,color:E,intensity:G}of F)C.color.copy(E),C.intensity=G;b.traverse(C=>{C.isInstancedMesh&&C.dispose(),C.material?.dispose(),C.geometry?.dispose()}),x?.dispose(),j.value.dispose(),_?.dispose(),g=null}function y(b){if(!g)return!1;const{animated:x,original:k,sky:F,sides:j}=g,_=M?.texture,C=_&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=_||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!_),i){const E=i.position,G=E.x-r/2,O=E.z-a/2,X=Math.hypot(G,E.y-n*.4,O);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(E.y)/(f*5.75))),o&&g.darkMap){const Y=Eo.smoothstep(X/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,X-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:se}of j)Y.visible=E.y>n+9||(se?se*G:O)<Math.hypot(G,O)*.25}if(x){const E=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(b)?b:(E-v)/1e3)),v=E}return x||!!C}function z(b){if(S(),!b){M&&queueMicrotask(()=>{g||w()});return}const{weather:x="clear",night:k=!1,mapped:F=!1}=b,j=Object.hasOwn(Sn,x)?Sn[x]:Sn.clear,_=Object.hasOwn(Ut,b.season)?Ut[b.season]:Ut.summer,C=or(32873),E=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,G={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:o?.toneMappingExposure},O=[c,l].filter(Boolean).map(R=>({light:R,color:R.color.clone(),intensity:R.intensity})),X=c?c.position.clone().sub(c.target.position).normalize():new Ge(.5,.8,-.3).normalize(),Y=new Dt,se=[];Y.name="site-atmosphere";const ee={value:ar(C)},he={value:new Se(Lo(x,k))},ve=he.value.clone();if(!F&&x!=="fog"){const R=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;ve.lerp(new Se(R),.89)}const ge={value:0};!F&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&i&&(G.resetPaving=sr(u,ge,ee,x==="snow"));const T={size:f,w:r,d:a,h:n,season:_,profile:j,weather:x,night:k,mapped:F,group:Y,renderer:o,random:C,time:m,grain:ee,haze:he,horizon:ve,lightDir:X,join:ge},ce=d?ir(T):null,L=ce&&!k&&!F&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ko,b.season)?ko[b.season]:null;(M?.url||null)!==L&&(w(),L&&(M=nr(L,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const D=F||L?null:cr(C),W=b.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:G,group:Y,sky:ce,mapped:F,darkMap:k&&F,grain:ee,foliage:D,lights:O,sides:se,join:ge,range:j.range,animated:E,minSpan:x==="fog"?10:F?W:17},d&&(d.material=ce),e.fog=new ga(ve,0,f*j.range),o&&(o.toneMappingExposure=G.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&X.copy(c.position).sub(c.target.position).normalize();for(const{light:R}of O)R.intensity*=k?.52:j.sunlight,R.color.lerp(new Se(k?9418736:_.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new Se(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:j.sunlight),D&&fr(T,se,D);const $=[];if(k){const R=Math.max(9,Math.min(35,f*.86)),q=new Zn(16766639,R*R*3.42,R*3.6,2);q.position.set(r*.72,n*1.45,-R);const Q=new Zn(9812976,R*R*1.9,R*3.6,2);Q.position.set(-R*1.1,n*1.55,a*.91),F&&(q.position.set(r*.76+R*.25,n*1.6,-R*.8),Q.position.set(-R*.76,n*1.68,a+R*.63),q.intensity*=1.58,Q.intensity*=2.12),$.push(q,Q),Y.add(q,Q)}F&&(G.resetPaving=zs(e,o,x,k,$)),(x==="rain"||x==="snow")&&Y.add(rr(T)),(x==="rain"||x==="snow")&&Y.add(lr(T)),Y.traverse(R=>{R.userData.siteBackdrop=!0,R.userData.__noGtao=!0}),e.add(Y),v=performance.now(),y(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),w()}}}function dr(e,t,i,o,r,a,s){const c=r-i,l=s-o;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=c*p-l*h;if(Math.abs(m)>1e-8){const g=((n-i)*p-(f-o)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((n-i)*l-(f-o)*c)/m;if(v>=0&&v<=1)return!0}}n=d,f=u}return!1}function So({mesh:e,parts:t},i,o,r,a,s){let c=!1,l=0;for(const u of t){const h=s||!i.some(([p,m])=>u.rings.some(g=>dr(g,u.H,p,m,o,r,a)));h&&l++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const n=e.geometry;if(l===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new _t(h,1).setUsage(Ma))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const zo=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function hr(e){const t=new Map,i=[];function o(r,a,s){const c=r,l=a==="ipark2021";if(t.has(c))return t.get(c);const n=document.createElement("canvas"),f=a==="raemian2021"?384:128;n.width=l?f:512,n.height=l?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),l&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const h=new Vn(n);h.colorSpace=un,h.anisotropy=4;const p=new Po({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),zo.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,M=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-M/2,v,M),l){const w=s?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>w,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=zo.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(r,a,s,c,l,n,f,d,u){if(!globalThis.document||!s)return;const h=Math.hypot(n,f);if(ln(h)<6)return;const p=u?.mark,m=o(s,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,M=d*(u?.signHeight??.78),w=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-M-.55)*2/g);if(w<=0)return;const S=new st(new Ct(w,w*g),m);S.name="단지 외벽 · "+s,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+n*v-f*.07/h,M+(a.base||0),l+f*v+n*.07/h),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,i.push({owner:a,mesh:S}),r.add(S)},show(r){for(const{mesh:a,owner:s}of i)a.visible=s.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const nn=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function pr(e,t,{kind:i,levels:o,hall:r}){const a=nn,s=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return s==="warehouse"?a.warehouse:s==="factory"?a.factory:r>=32&&o===1?a.warehouse:a.factory;if(s==="apartments")return a.apartment;if(s==="house"||s==="detached"||s==="terrace")return a.house;if(s==="retail"||s==="supermarket"||s==="commercial")return a.shop;if(e.residential)return o>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(s==="warehouse")return a.warehouse;if(s==="factory"||s==="industrial")return a.factory;if(r>0&&o===1)return r>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&o>=2&&o<=5&&i!==5?a.shop:a.other}const mr=900,Yt=.72,jo=12;function gr(e){const t=e.length,i=e.map(([c,l],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-c,d-l);return{x:c,z:l,l:u,dx:(f-c)/u,dz:(d-l)/u}});let o=1/0,r=1;const a=[];for(let c=0;c<t;c++){const l=i.at(c-1),n=i[c],f=1+l.dx*n.dx+l.dz*n.dz;if(f<.22)return null;const d=(l.dz+n.dz)/f,u=-(l.dx+n.dx)/f;r=Math.max(r,Math.hypot(d,u)),a.push([d,u]);for(const h of i){if(h===l||h===n)continue;const p=n.x-h.x,m=n.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));o=Math.min(o,Math.hypot(p-g*h.dx,m-g*h.dz))}}const s=Math.min(.26,.41*o/r);return s>=.075?{edges:i,inner:a.map(([c,l],n)=>[i[n].x+s*c,i[n].z+s*l])}:null}function xr(e){const t=e.reduce((s,c)=>s+c.x,0)/e.length,i=e.reduce((s,c)=>s+c.z,0)/e.length;let o=null,r=-1/0;function a(s,c){let l=!1,n=1/0;for(const d of e){const u=s-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(l=!l)}const f=Math.min(n,6)-.06*Math.hypot(s-t,c-i);l&&n>4.16&&f>r+1e-6&&(r=f,o=[s,c])}a(t,i);for(const s of e)s.l>7&&a(s.x+s.dx*s.l/2+s.dz*4.6,s.z+s.dz*s.l/2-s.dx*4.6);return o}function vr({ring:e,H:t,U:i,V:o,shell:r,roof:a,quad:s,budget:c}){const l=e.length,n=2*l;if(l>36||n>c)return null;const f=gr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=r.clone().multiplyScalar(1.09),m=([x,k])=>{const F=x-e[0][0],j=k-e[0][1];return[x,t+Yt,k,(F*i+j*o)/4,(-F*o+j*i)/4,-1]},g=([x,k],F)=>[x,t+F,k];for(let x=0,k=l-1;x<l;k=x++)s(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),s(g(d[x],0),g(d[k],0),g(d[k],Yt),g(d[x],Yt),h);const v={rise:Yt,quads:n};if(t<24||c-n<jo)return v;const M=xr(u);if(!M)return v;const w=(x,k,F,j=!1)=>[M[0]+x*i-k*o,t+F,M[1]+x*o+k*i,x/3,k/3,j?-1:0],S=(x,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,_])=>w(j*(2.45+k),_*(1.65+k),x,F)),y=S(.035,0),z=S(1.93,0),b=S(2.12,.09);s(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)s(y[k],y[x],z[x],z[k],r),s(z[k],z[x],b[x],b[k],h);s(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])s(w(-1.5,x,.93),w(-.1,x,.93),w(-.1,x,1.52),w(-1.5,x,1.52),h);return v.quads+=jo,v}const br=new Set(["primary","secondary","tertiary"]),yr=new Set(["minor","residential","unclassified","service"]),sa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),cn=e=>!!e&&e!=="no"&&e!=="0",ra=e=>cn(e.bridge)||cn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function wr(e){const t=br.has(e.roadClass);return(t||yr.has(e.roadClass))&&!cn(e.ramp)&&!cn(e.motorroad)&&!ra(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Mr(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||ra(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(sa))return;const o=i.map(t),[r,a]=o[0],[s,c]=o.at(-1),l=Math.hypot(s-r,c-a);if(!Number.isFinite(l)||l<2||l>74)return;const n=(s-r)/l,f=(c-a)/l;let d=0;for(const[u,h]of o){const p=(u-r)*n+(h-a)*f;if(p<d-.06||Math.abs((u-r)*f-(h-a)*n)>.62)return;d=p}return{x:r,z:a,dx:n,dz:f,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function kr(e,t){const i=[];for(const o of e.roads){if(!o||!wr(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(i.length+o.points.length>6144)return[];if(!o.points.every(sa))continue;const r=o.points.map(t),a=o.width/2,s=Xo(r,a+.45),c=[];let l=0;for(let n=1;n<r.length;n++){const[f,d]=r[n-1],[u,h]=r[n],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:l,r:a,line:o,edges:c,p:s[n-1],q:s[n]};c.push(v),i.push(v),l+=p}}return i}function Sr(e,t){const i=[];for(const o of t){const r=o.dz*e.dx-o.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-o.x,s=e.z-o.z,c=(s*e.dx-a*e.dz)/r;if(c<-.001||c>o.len+.001)continue;const l=(s*o.dx-a*o.dz)/r,n=l*Math.abs(r),f=(e.length-l)*Math.abs(r);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(c,o.len));if(i.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=o.r-.42,h=-Math.min(u,(r>0?n:f)-.12),p=Math.min(u,(r>0?f:n)-.12);p-h<2||i.push({e:o,at:d,s:l,lo:h,hi:p,skew:(o.dx*e.dx+o.dz*e.dz)/r})}return i.sort((o,r)=>o.s-r.s),i.some((o,r)=>r&&o.s-i[r-1].s<o.e.r+i[r-1].e.r-.1)?[]:i}function zr(e,{e:t,at:i,lo:o,hi:r,skew:a},s,c,l){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((r-o)/.92)),u=(r-o)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const M=o+v*u+h,w=o+(v+1)*u-h,S=i+(M+w)*a*.5,y=e.kind===1?(w-M)*a*.5:0;for(const[z,b]of f){const x=S+z,k=S+b,F=x-Math.abs(y),j=k+Math.abs(y);if(m=Math.min(m,F),g=Math.max(g,j),F<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const _ of t.edges){if(_.start>=j)break;if(_.start+_.len<=F)continue;if(_.dx*t.dx+_.dz*t.dz<.955||p.length>=l)return;const C=(G,O)=>{const X=Math.min(1,Math.max(0,(G-_.start)/_.len)),Y=(_.p?.[0]??_.dz)*(1-X)+(_.q?.[0]??_.dz)*X,se=(_.p?.[1]??-_.dx)*(1-X)+(_.q?.[1]??-_.dx)*X;return[_.x+_.dx*_.len*X+O*Y,.132,_.z+_.dz*_.len*X+O*se]},E=[C(x+y,w),C(x-y,M),C(k-y,M),C(k+y,w)];if(![0,2].some(G=>E.every(O=>O[G]>(G===0?s:c)/2+.35)||E.every(O=>O[G]<-(G===0?s:c)/2-.35)))return;p.push(E)}}}return p.length?{pieces:p,start:m,end:g}:null}function jr(e,t,i,o,r=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const s=kr(e,t);if(!s.length)return[];const c=globalThis.window?.__neoMemTier?176:416,l=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Mr(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=s.length)<0||l.length>=c)break;if(!Pn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,o/2+.35))for(const h of Sr(u,s)){const p=h.e.line,m=n.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=zr(u,h,i,o,c-l.length);!g||m.some(([v,M])=>v<g.end+.1&&M>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(p,m),a&&gi(a,u,h),l.push(...g.pieces))}}for(const[u,h]of n)r.set(u,[...r.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return l}const Cr=new Se(5398890),Ar=new Se(12502728),zn=new Se(3752776),Zt=.12,kt=.24,Jt=.31;function Pr(e,t,i,o,r,a=Cr){const s=[];for(const[u,h]of e){const p=s.at(-1);if(!p){s.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],s.push({x:u,z:h,along:p.along+v}))}if(s.length<2)return;const c=s.at(-1).along,l=Math.min(1.5,c/3),n=[],f=[],d=t+.45;for(let u=0;u<s.length;u++){const h=s[u],p=s[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}r.push({pts:n.concat(f.reverse()),H:kt});for(let u=1;u<s.length;u++){const h=s[u-1],p=s[u],m=p.along-h.along,g=(M,w,S,y=0,z=0)=>{const b=(M-h.along)/m,x=Math.max(0,Math.min(1,M/l,(c-M)/l));return[h.x+(p.x-h.x)*b+w*(h.nx+(p.nx-h.nx)*b),S===0?0:Zt+(S-Zt)*x,h.z+(p.z-h.z)*b+w*(h.nz+(p.nz-h.nz)*b),w,M,y,z]},v=M=>o(g(M,-d,Zt),g(M,d,Zt),g(M,d,0),g(M,-d,0),zn);u===1&&v(0),u===s.length-1&&v(c);for(const[M,w,S]of qo(i,h.along,m)){let y=h.along+M*m;const z=h.along+w*m;for(const b of[l,c-l,z])if(!(b<=y||b>z)){o(g(y,t,kt,t,S),g(y,-t,kt,t,S),g(b,-t,kt,t,S),g(b,t,kt,t,S),a);for(const x of[-1,1]){const k=(F,j,_,C,E)=>o(g(y,F*x,j),g(b,F*x,j),g(b,_*x,C),g(y,_*x,C),E);k(t,kt,t+.12,Jt,zn),k(t+.12,Jt,d,Jt,Ar),k(d,Jt,d,0,zn)}y=b}}}}const Fr=`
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
`;function _r(){const e=new pt({side:Ft}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=o=>{t.value=+(o==="rain"),i.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:i}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Fr)},e}function Dr(e,t,i){if(!e.length)return null;const o=[],r=[];let a=0,s=0;function c(u,h,p){for(const m of[u,h,p])o.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function l(u,h,p,m){c(u,h,p),c(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:v,dropB:M,side:w,normalA:S,normalB:y,bands:z,backLimit:b}of e){let he=function(D,W,$,R,q,Q){const U=J=>[[-$,R],[-$,q],[$,q],[$,R]].map(([K,te])=>{const ne=ee(J,K,te);return ne[6]=Q,ne}),N=U(D),P=U(W);for(let J=0;J<4;J++){const K=(J+1)%4;l(N[J],N[K],P[K],P[J])}l(...N),l(...P.reverse())},L=function(D){O?O!==2&&l(...D):(l(D[0],D[1],D[3],D[6]),c(D[1],D[2],D[3]),l(D[3],D[4],D[5],D[6]))};const[x,k]=t(u),[F,j]=t(h),_=Math.hypot(F-x,j-k),C=(F-x)/_,E=(j-k)/_,G=p*.5,O={walk:0,wall:1,fence:2,hedge:3}[m],X=D=>{if(!D)return[-E,C];const W=t(D);return[W[0]-n[0],W[1]-n[1]]},Y=X(S),se=X(y),ee=(D,W,$)=>{const R=D/_,q=Y[0]*(1-R)+se[0]*R,Q=Y[1]*(1-R)+se[1]*R;return[x+C*D+q*W,$,k+E*D+Q*W,D,O?$:W*w,G,O]};if(O?s+=_:a+=_,g){const D=m==="hedge",W=D?.41:m==="wall"?1.44:1.03;if(he(0,_,D?.33:.135,0,W,4),he(0,_,D?.37:.175,W,W+.085,6),!D){const $=Math.max(1,Math.round((_-.5)/4.2));for(let R=0;R<=$;R++){const q=.25+(_-.5)*R/$;if(R&&_<1.05)break;he(q-.206,q+.206,.206,0,W+.24,5),he(q-.245,q+.245,.245,W+.24,W+.34,6)}continue}}const ve=z?.length?bi(z,_):null,ge=D=>{const W=m==="hedge",$=m==="fence",R=Math.min(1,v?D:1,M?_-D:1);if(!O){const P=ve?.depth(D)??0,J=b??G,K=Math.min(R,1-P),te=.126+.144*K,ne=[ee(D,(-G-.15)*w,.06),ee(D,(-G-.15)*w,te-.022),ee(D,(-G-.127)*w,te),ee(D,(-G-.025)*w,te),ee(D,-G*w,.126+.124*K),ee(D,J*w,.126+.124*R),ee(D,J*w,.06)];if(P)for(const A of ne)A[6]=-P;return ne}const q=W?.94+.055*Math.sin((x+k+D)*1.7):1.31,Q=W?G*(.81+.07*Math.sin(x+3*D+k)):G;if($)return[ee(D,0,0),ee(D,0,q)];const U=g?.495:0,N=g?.294:G;return[ee(D,-N,U),ee(D,-Q,q),ee(D,Q,q),ee(D,N,U)]},T=[0];if(m==="hedge")for(let D=1.6;D<_-.25;D+=1.6)T.push(D);if(!O){const D=Math.min(1,_/2);v&&T.push(D),M&&_-D>T.at(-1)&&T.push(_-D)}if(ve){T.push(...ve.rows),T.sort((D,W)=>D-W);for(let D=T.length-1;D>0;D--)T[D]-T[D-1]<.001&&T.splice(D,1)}T.push(_);let ce=ge(0);S||L(ce);for(const D of T.slice(1)){const W=ge(D);for(let $=1;$<W.length;$++)l(ce[$-1],ce[$],W[$],W[$-1]);ce=W}y||L(ce)}const f=new ft;f.setAttribute("position",new He(o,3)),f.setAttribute("edge",new He(r,4)),i?Nn(f,i):f.computeVertexNormals();const d=new st(f,_r());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:s}),d.receiveShadow=!0,d}const lt=.06,Co={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Ir={beach:lt+.001,estate:lt-.02,field:lt-.002,grass:lt,park:lt+.002,wood:lt+.004,water:lt+.006};function fn([e,t],i){let o=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){const[s,c]=i[a],[l,n]=i[r];c>t!=n>t&&e<s+(l-s)*(t-c)/(n-c)&&(o=!o)}return o}function zt([e,t],i,o,r=!0){for(let a=r?0:1,s=r?i.length-1:0;a<i.length;s=a++){const[c,l]=i[s],n=i[a][0]-c,f=i[a][1]-l,d=Math.max(0,Math.min(1,((e-c)*n+(t-l)*f)/(n*n+f*f||1)));if((e-c-n*d)**2+(t-l-f*d)**2<o*o)return!0}return!1}function jn(e,{points:t,holes:i},o){return zt(e,t,o)||fn(e,t)&&!i?.some(r=>r?.length>=3&&fn(e,r)&&!zt(e,r,o))}function Cn(e,t,i,o,r,a){if(!i.length)return;const s=new ft;s.setAttribute("position",new He(i,3)),s.setAttribute("color",new He(o,3)),s.computeVertexNormals();const c=new Fo({vertexColors:!0,roughness:r,side:Ft}),l=new st(s,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Er(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Ot(r,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const o=r=>Math.round(r*1e6)/1e6;try{return Bo.union(...i.map(r=>r.map(a=>a.map(([s,c])=>[o(s),o(c)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function Br(e,t,i,o){const{rings:r}=e;if(!qn(r[0],i,o,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,s=o/2+.4;try{return Bo.difference(r,[[[-a,-s],[a,-s],[a,s],[-a,s]]]).map(([l,...n])=>Ot({points:l,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const ct=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Rr(e,t){const i=e.points.map(c=>c[0]),o=e.points.map(c=>c[1]),r=Math.max(...i),a=Math.max(...o),s=[];for(let c=Math.floor(Math.min(...i)/9)*9;c<=r;c+=9)for(let l=Math.floor(Math.min(...o)/9)*9;l<=a;l+=9){const n=c*487+l,f=[c+ct(n)*4-2,l+ct(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?s.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*s.sort((c,l)=>ct(c.seed+31)-ct(l.seed+31));else if(e.kind==="estate"){for(const c of s)c.rank=Math.sqrt(c.d)+ct(c.seed+15)*83;yield*s.sort((c,l)=>c.rank-l.rank)}else yield*s.sort((c,l)=>c.d-l.d)}function Nr({data:e,edges:t=[],bearing:i=0,offset:o=[0,0],w:r,d:a,shore:s,level:c,continuous:l=!1}){const n=new Dt;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=T=>mt(T,i,o),d=[],u=[],h=[],p=[],m=[],g=[],v=[],M=[],w=[],S=[],y=i*Math.PI/180,z=Math.cos(y),b=Math.sin(y),x=[],k=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),F=Er(e.land||[]).sort((T,ce)=>Ne(T,o,!0)-Ne(ce,o,!0)),j=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,ce)=>Ne(T,o,!0)-Ne(ce,o,!0)).slice(0,20).map(T=>({...T,kind:"estate"}));for(const T of[...F,...(e.land||[]).filter(ce=>ce.kind!=="park"),...j]){if(s&&T.kind==="beach"||!Object.hasOwn(Co,T.kind)||!T.points?.length)continue;const ce=Ot(T,f,2048);if(!ce)continue;const L=T.kind==="water"&&T.ocean===!0,D=Br(ce,L?"ocean":T.kind,r,a);if(L&&g.push(T),l&&T.kind==="wood"&&e.coverGrid?.some(q=>T.points.every(([Q,U])=>Q>=q.west-.01&&Q<=q.east+.01&&U>=q.south-.01&&U<=q.north+.01))){D.length&&x.push(T);continue}if(!D.length)continue;const W=T.kind==="water",$=new Se(Co[T.kind]),R=Ir[T.kind];for(const{rings:q,faces:Q}of D){const U=q.flat();for(const[N,P,J]of Q)for(const K of[N,J,P]){const[te,ne]=U[K];if(L){p.push(te,R,ne),m.push(o[0]-z*te-b*ne,o[1]+b*te-z*ne);continue}if(T.kind==="beach"){u.push(te,R,ne),h.push($.r,$.g,$.b);continue}W||d.push(o[0]-z*te-b*ne,o[1]+b*te-z*ne,T.kind==="estate"?-1:T.kind==="field"?2:T.kind==="wood"?1:0),(W?w:v).push(te,R,ne),(W?S:M).push($.r,$.g,$.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&x.push(T)}const _=()=>{Cn(n,"지도 녹지",v,M,.96);const T=n.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new He(d,3)),Jo(n,T)};if(Cn(n,"지도 수면",w,S,.34),u.length){Cn(n,"지도 해변",u,h,1);const T=n.children.at(-1).material;T.onBeforeCompile=ce=>{ce.vertexShader=`varying vec2 sandPoint;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ce.fragmentShader=`varying vec2 sandPoint;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const T=new ft;T.setAttribute("position",new He(p,3)),T.setAttribute("uv",new He(m,2));const ce=new st(T,Ga(n,g,s));ce.name="지도 바다 · 해안선",ce.userData.siteBackdrop=ce.userData.__noGtao=!0,n.add(ce)}if(!x.length)return _(),n;const C=new Set,E=Dn(),G=Dn(),O=e.full||e,X=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),Y=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),se=[...O.buildings||[],...e.extra||[]],ee=(O.land||[]).filter(T=>T.points?.length);let he=0,ve=x.filter(T=>T.kind==="wood").length;for(const T of x){const ce=T.kind==="estate",L=T.kind==="park",D=L?48:96;let W=D;if(T.kind==="wood"&&(W=C.size+Math.ceil((D-C.size)/ve),ve--),!(C.size>=W))for(const{p:$,seed:R}of Rr(T,o)){if(C.size>=W)break;const q=L?1.68+ct(R+2)*1.2:ce?1.72+ct(R+2)*1.28:1.8+ct(R+2)*1.55;if(ce){if(he>=48)break;if(!Y.some(N=>{const P=Ne(N,$,!0);return P>16&&P<361})||ee.some(N=>jn($,N,q)))continue}if(C.has(R)||!fn($,T.points)||zt($,T.points,q)||T.holes?.some(N=>fn($,N)||zt($,N,q))||k.some(N=>jn($,N,q))||se.some(N=>jn($,N,q))||X.some(N=>zt($,N.points,N.radius+(ce?q:.4),!1))||O.roads?.some(N=>zt($,N.points,q+(N.width||5)/2+.5,!1)))continue;const[Q,U]=f($);if(!(Math.abs(Q)<r/2+q+1&&Math.abs(U)<a/2+q+1)){if(C.add(R),ce){he++;const[N,P]=$,J=(K,te)=>{const ne=N+te*q*Math.cos(K),A=P+te*q*Math.sin(K),[B,Z]=f([ne,A]);v.push(B,lt-.008,Z),M.push(.14,.21,.075),d.push(ne,A,-2-te)};for(let K=0;K<10;K++)J(0,0),J((K+1)*Math.PI/5,1),J(K*Math.PI/5,1)}In(L||l&&!ce?E:G,Q,U,q,R,i*Math.PI/180,T.kind==="wood",c?.(Q,U)??0)}}}const ge=_();return En(n,"공원 조경 · 위치 추정",E,ge),En(n,"수림 표현 · 위치 추정",G,ge),n}function Ur({data:e,bearing:t=180,offset:i=[0,0],w:o,d:r,terrain:a,connected:s=!1,wake:c}){const l=fs({terrain:a,data:e,bearing:t,offset:i,w:o,d:r,connected:s}),n=new Dt;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,r/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=U=>mt(U,t,i),p=Yi(),m=[],g=hr(c);let v=!1,M=!1;const w=[];function S(){if(g.show(v),M)for(const U of w)U.visible=!1}const y=l?.connected?Oa(e,a):null,{visual:z,junctions:b}=Ho(e),x=new Map,k=jr(z,h,o,r,b,x),F=Wo(z,h,o,r,i,x),j=Nr({data:z,edges:F,bearing:t,offset:i,w:o,d:r,shore:y,level:l,continuous:!!l?.connected});if(n.add(j),l)for(const U of j.children)(U.name==="지도 녹지"||U.name==="지도 해변")&&Nn(U.geometry,l);const _=new Map,C=[],E=new Map;function G(U){return _.has(U)||_.set(U,{pos:[],rgb:[],attr:[]}),_.get(U)}function O(U,N,P,J,K){for(const te of[N,P,J])U.pos.push(te[0],te[1],te[2]),U.attr.push(te[3]||0,te[4]||0,te[5]||0,te[6]||0);for(let te=0;te<3;te++)U.rgb.push(K.r,K.g,K.b)}function X(U,N,P,J,K,te){O(U,N,P,J,te),O(U,J,K,N,te)}let Y=mr,se=0,ee=0,he=0,ve=0,ge=0;const T=e.extra?[...e.buildings,...e.extra]:e.buildings,ce=l?.connected?e.distantBuildings:null;let L=0;for(let U=0;U<T.length+(ce?.length||0);U++){const N=U>=T.length,P=N?ce[U-T.length]:T[U],J=Ot(P,h);if(!J)continue;const{rings:K,faces:te}=J;if(qn(K[0],o,r,K.slice(1))){!N&&!P.size&&he++;continue}const ne=K[0].reduce(([ze,_e],[Be,Re])=>[ze+Be,_e+Re],[0,0]),A=Math.min(N?650:400,Math.max(2,Number(P.height)||7)),B=G(N?"skyline":Math.round(Math.atan2(ne[0],ne[1])*12/Math.PI)),Z=l?l(ne[0]/K[0].length,ne[1]/K[0].length):0,H={mesh:{visible:!0},start:B.pos.length/3,rings:K,H:A+Z,base:Z};(B.parts??=[]).push(H),N||E.set(P,H);const{kind:oe,seed:ue,pitch:re,levels:fe,ux:le,uy:ye,shell:xe,roof:Me,accent:Ce,design:we,hall:Pe}=Hi(P.points,A,P);H.use=pr(P,A,{kind:oe,levels:fe,hall:Pe});const Ie=new Se(xe),Ee=new Se(Me),Te=Ie.clone().multiplyScalar(.68),Oe=K.flat(),je=-le*d+ye*u,Ke=-le*u-ye*d,Ye=ze=>{const[_e,Be]=Oe[ze],Re=_e-Oe[0][0],Ue=Be-Oe[0][1];return[_e,A,Be,(Re*je+Ue*Ke)/(oe===4?.72:3.6),(-Re*Ke+Ue*je)/5,oe===4?-2:-1,ue]};for(const[ze,_e,Be]of te)O(B,Ye(ze),Ye(Be),Ye(_e),Ee);const rt=!N&&P.residential&&A>=18&&K.length===1&&Y>0&&vr({ring:K[0],H:A,U:je,V:Ke,shell:Ie,roof:Ee,quad:(...ze)=>X(B,...ze),budget:Y});if(rt&&(Y-=rt.quads),!N)for(const ze of K)m.push({pts:ze,H:A,owner:H});const ut=!N&&P.sign?Oi(K[0],je,Ke):null;for(const ze of K)for(let _e=0,Be=ze.length-1;_e<ze.length;Be=_e++){const[Re,Ue]=ze[Be],[We,Ve]=[ze[_e][0]-Re,ze[_e][1]-Ue],Ae=Math.hypot(We,Ve);if(Ae<1e-6)continue;const V=Pe>0&&!N&&fe===1&&ze===K[0]&&We*je+Ve*Ke<-.8*Pe,ie=V?2*Math.floor(Ae/re/2)+1:Math.max(1,Math.round(Ae/re)),ae=V?6+Math.min(.86,4.2/(A-.23)):oe+.1+.8*((ue+(_e+1)*.61803398875)%1),ke=(me,be,qe)=>[Re+me*We,be,Ue+me*Ve,me*ie-(V?(ie-1)/2:0),be*fe/(N?A:A-.23),qe,ue],pe=(me,be,qe,ot)=>X(B,ke(0,me,ot),ke(1,me,ot),ke(1,be,ot),ke(0,be,ot),qe);if(!N&&(P.levels||P.sign&&A>=18)&&ze===K[0]){const me=new Se(Ce??7049602),be=new Se(10197902),qe=ln(Ae);if(qe<16&&(!P.housingFloors||Math.abs(We*je+Ve*Ke)<Ae*.4)){if(pe(0,3,be,0),pe(3,A-.23,Ie,0),ut?.has(_e)){const Le=n.children.length;g.add(n,H,P.sign,Re,Ue,We,Ve,A,we),n.children.length>Le&&w.push(n.children[Le])}const Xe=(Le,Je)=>[Re+Le*We-Ve*.04/Ae,Je,Ue+Le*Ve+We*.04/Ae],De=we?.stripe??.24,Ze=A*(we?.rise??1)-.23,at=(Le,Je,It,tt,vt)=>X(B,Xe(Le,It),Xe(Je,It),Xe(Je,tt),Xe(Le,tt),vt);at(.025,De,3,Ze,me),we&&(at(De+.01,De+.027,3,A-.23,Te),at(.86,.98,3,Math.min(.39*A,15),me),.13*A>3&&at(De+.027,.86,3,Math.min(.13*A,5.5),be))}else if(qe<6)pe(0,A-.23,Ie,Ae>=2.1?ae:0);else{const Xe=Math.max(1,Math.round((Ae+1e-9)/12)),De=(Ze,at,Le,Je)=>[Re+Ze*We-Le*Ve/Ae,at,Ue+Ze*Ve+Le*We/Ae,Ze*Xe*3,at*fe/(A-.23),Je,ue];for(let Ze=0;Ze<Xe;Ze++){const at=Ze/Xe,Le=(Ze+1/3)/Xe,Je=(Ze+1)/Xe,It=(tt,vt,Kn,$n,la,Wt)=>X(B,De(tt,Kn,vt,Wt),De($n,Kn,vt,Wt),De($n,A-.23,vt,Wt),De(tt,A-.23,vt,Wt),la);It(at,0,0,Le,me,ae),It(Le,.57,0,Je,Ie,ae);for(const tt of[Le,Je])X(B,De(tt,0,0,0),De(tt,0,.57,0),De(tt,A-.23,.57,0),De(tt,A-.23,0,0),Te);X(B,De(Le,A-.23,0,0),De(Je,A-.23,0,0),De(Je,A-.23,.57,0),De(Le,A-.23,.57,0),Ee)}}}else{const me=P.residential&&A>=18&&ln(Ae)<=16&&Math.abs(We*je+Ve*Ke)<.2*Ae;!N&&!me&&Ae>2&&A>=2.8&&A<3.5&&H.use!==nn.other&&(!Pe||H.use===nn.house||H.use===nn.shop)&&(H.low??=[]).push(B.pos.length/3),pe(0,N?A:A-.23,Ie,!me&&Ae>2&&(A>=3.5||Pe>0&&!N)?ae:0)}N||(rt?pe(A-.23,A+rt.rise,Ie,0):pe(A-.23,A,Te,0))}if(l){for(let ze=H.start*3+1;ze<B.pos.length;ze+=3)B.pos[ze]+=Z;for(const ze of K)for(let _e=0;_e<ze.length;_e++){const[Be,Re]=ze.at(_e-1),[Ue,We]=ze[_e],Ve=Math.ceil(Math.hypot(Ue-Be,We-Re)/(N?16:6));let Ae=Be,V=Re;for(let ie=1;ie<=Ve;ie++){const ae=ie/Ve,ke=Be+(Ue-Be)*ae,pe=Re+(We-Re)*ae,me=us(l,Ae,V,ke,pe)-.2;me<Z-.2&&X(B,[Ae,me,V],[ke,me,pe],[ke,Z,pe],[Ae,Z,V],Te),Ae=ke,V=pe}}}H.end=B.pos.length/3,N?L++:P.size?ee++:se++}const D=G("roads");for(let U=0;U<e.roads.length;U++){const N=z.roads[U],{paving:P,curb:J,margin:K}=p.startRoad(N,D.pos.length/3),te=N.points.map(h),ne=Math.max(.75,Math.min(20,N.width/2||2.5));if(N.bridge===!0){te.some((H,oe)=>oe&&Pn(te[oe-1],H,o/2+ne,r/2+ne))&&ge++,Pr(te,ne,b.get(N),(...H)=>X(D,...H),m,P);continue}const A=Xo(te,ne+K),B=N===e.roads[U]?te:e.roads[U].points.map(h);B.some((H,oe)=>oe&&Pn(B[oe-1],H,o/2+ne,r/2+ne))&&ve++;let Z=0;for(let H=1;H<te.length;H++){const[oe,ue]=te[H-1],[re,fe]=te[H],le=re-oe,ye=fe-ue,xe=Math.hypot(le,ye);if(xe<.01)continue;const Me=(we,Pe,Ie,Ee=0,Te=0)=>{const Oe=A[H-1],je=A[H],Ke=ye/xe,Ye=-le/xe;return[oe+le*we+Pe*((Oe?.[0]??Ke)*(1-we)+(je?.[0]??Ke)*we),Ie,ue+ye*we+Pe*((Oe?.[1]??Ye)*(1-we)+(je?.[1]??Ye)*we),Pe,Z+xe*we,Ee,Te]},Ce=N.roadClass==="path"?.106:.12;for(const[we,Pe,Ie]of[[ne+K,.087,J],[ne,Ce,P]]){const Ee=we===ne?ne:0;for(const[Te,Oe,je]of Ee?qo(b.get(N),Z,xe):[[0,1,0]])X(D,Me(Te,we,Pe,Ee,je),Me(Te,-we,Pe,Ee,je),Me(Oe,-we,Pe,Ee,je),Me(Oe,we,Pe,Ee,je),Ie);for(const Te of H===1?[0,1]:[1]){if(A[H-1+Te])continue;const Oe=je=>[oe+le*Te+we*Math.cos(je*Math.PI/6),Pe-.009,ue+ye*Te+we*Math.sin(je*Math.PI/6)];for(let je=0;je<12;je++)O(D,Me(Te,0,Pe-.009),Oe(je),Oe(je+1),Ie)}}Z+=xe}}if(k.length){p.startRoad({surface:"asphalt"},D.pos.length/3);const U=new Se(15329503);for(const[N,P,J,K]of k)X(D,N,P,J,K,U)}for(const[U,N]of _){if(!N.pos.length)continue;const P=new ft;if(P.setAttribute("position",new He(N.pos,3)),P.setAttribute("color",new He(N.rgb,3)),P.computeVertexNormals(),P.setAttribute("street",new He(N.attr,4)),U!=="roads"){const K=new Uint8Array(N.pos.length/3);for(const te of N.parts){K.fill(te.use,te.start,te.end);for(const ne of te.low||[])K.fill(te.use+10,ne,ne+6)}P.setAttribute("facadeUse",new Ao(K,1))}U==="roads"&&(p.bindRoads(P),l&&Nn(P,l));const J=new st(P,U==="roads"?p.road:p.wall);J.userData.siteBackdrop=!0,J.userData.__noGtao=!0,J.receiveShadow=!0,n.add(J),N.mesh=J,U==="skyline"&&(J.name="원경 건물"),U!=="roads"&&C.push({mesh:J,parts:N.parts,far:U==="skyline",outside:!1})}const W=Dr(F,h,l);W&&n.add(W);const $=[[0,0],[-o/2,-r/2],[o/2,-r/2],[-o/2,r/2],[o/2,r/2]],R=nt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let q;const Q=Yo(m,j.userData.treeShadows);if(Q&&l){const U=Q.mesh.geometry;Q.mesh.geometry=Hn(U,l,!0),U.dispose()}return Q&&n.add(Q.mesh),{group:n,shore:y,count:se,distantCount:L,illustrated:ee,omitted:he,cutRoads:ve,cutBridges:ge,walls:m,level:l,setAerial(U){p.setAerial(U),M=U===!0,S()},baseAt:(U,N,P)=>E.get(U)?.base??l?.(N,P)??0,displayed:U=>!!E.get(U)?.mesh?.visible,lighting(U){j.userData.applyWater?.(U),j.userData.applySeason?.(U),W?.material.userData.weather(U.weather),p.apply(U),v=U.night;const N=U.sun;Q?.paint(U.weather,U.night,N?.dir?{dir:[-N.dir[0],N.dir[1],N.dir[2]]}:N,U.season)},update(U,N=!1){const P=o/2-U.position.x,J=U.position.z-r/2,K=U.position.y;if(!q||q.x!==P||q.z!==J||q.h!==K||q.walking!==N){q={x:P,h:K,z:J,walking:N};let te=!1;for(const ne of C)if(ne.far){const A=Math.max(Math.hypot(P,J),Math.hypot(o,r)/2)>=R;(A||ne.outside)&&So(ne,$,P,K,J,N),ne.outside=A}else So(ne,$,P,K,J,N)&&(te=!0);te&&Q?.refresh()}S()},dispose(){n.removeFromParent(),Q?.dispose(),j.removeFromParent();for(const U of j.children)U.geometry.dispose(),U.material.dispose();for(const U of n.children)U.geometry.dispose();W?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function Lr(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,o=t.sun;if(i.alt!==o.alt||i.az!==o.az||!i.dir||!o.dir||i.dir.length!==o.dir.length||i.dir.some((a,s)=>a!==o.dir[s]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function el(e,t,i,o){const{scene:r,camera:a,w:s,d:c}=e;let l,n,f,d,u,h;const p=r.children.find(C=>C.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=r.children.filter(C=>C.userData.yardStripe),v=new Set,M={value:null},w=[-.55,.64,.53],S=m?tr(e,p,o):null;let y=null,z=null;function b(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(s/2-a.position.x,a.position.z-c/2)}function x(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),l?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const C of v)C.visible=!0;v.clear()}}function F(){if(f){if(n){n.group.visible=!0;for(const C of g)C.visible&&(v.add(C),C.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}if(d&&(d.visible=!0),l.apply({...f,mapped:!!n}),M.value=f.sun?.dir||w,n?.level&&!h&&(h=hs(r,n.level,{...f,w:s,d:c,groundSun:M,grain:l.grain,shore:n.shore})),h){const C=n.level,E=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:s/2,cz:c/2,radius:E,height(G,O){const X=s/2-G,Y=O-c/2,se=E/Math.max(E,Math.hypot(X,Y));return C(X*se,Y*se)}}}u.apply(f),h?S?.show(f,n,C=>{const E={...f,sun:C};t.siteSun=C?.alt>0?C:null,i(t.siteSun?"현장":"기본"),n.lighting(E),l.relight(),M.value=C?.dir||w}):S?.dispose(),o()}}function j(C,E=!1){if(E&&Lr(f,C)||!C&&!f)return;if(k(),(!C?.data||f?.data!==C.data||f?.terrain!==C.terrain||f?.bearing!==C.bearing||f?.offset!==C.offset)&&(n?.dispose(),n=null),(!d||!C||f?.terrain!==C.terrain||f?.offset!==C.offset||f?.bearing!==C.bearing||f?.data!==C.data||f?.season!==C.season||f?.weather!==C.weather||f?.night!==C.night)&&(d?.dispose(),d=null),f=t.siteContext=C,!f){S?.dispose(),i("기본");return}try{l??=ur(e),u??=Ra(e),C.data&&!n&&(n=Ur({...C,w:s,d:c,connected:m,wake:o}),r.add(n.group)),C.terrain&&!d&&(d=Wa({...C,w:s,d:c,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&r.add(d)),t.siteSun=C.sun?.alt>0?C.sun:null,i(t.siteSun?"현장":"기본"),F()}catch(O){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,i("기본"),O}}function _(){k(),S?.dispose(),d?.dispose(),d=null,l?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,l=null,f=null}return t.siteContext&&j(t.siteContext),{beforeFrame(C){return z=C,o(),()=>{z===C&&(z=null)}},apply:j,suspend:k,resume:F,dispose:_,active:()=>!!f,clearOrbit(){const C=b();C&&Number.isFinite(C.minimum)&&(a.position.y=Math.max(a.position.y,C.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(C,E)=>!!n?.group.visible&&ti(e,t,C,E,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const C=z;if(C&&(z=null,C(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const E=y&&a.near===y.near?y.base:a.near,G=a.position.y-(b()?.ground??0),O=Math.max(E,Math.min(12,G/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),y={base:E,near:O})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&$a(e.renderer.domElement,a,f.bearing),ei(e,f,n,t.fp?.on||t.fp?.trans),!!l.update()||!!C}}}const Qt=(e,t,i)=>Math.max(t,Math.min(i,e));function Tr({data:e,bearing:t=180,offset:i=[0,0]},o,r,a){const s=b=>mt(b,t,i),c=[];for(const b of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Na(b,s);if(!x||qn(x[0],o,r,x.slice(1)))continue;const k=Math.sqrt(Ne(b,i,!0)),F=Qt(b.height||5,2,400);let j=0,_=0;for(const C of x[0])j+=C[0],_+=C[1];c.push({distance:k,height:F,angle:Math.atan2(j,_)})}c.sort((b,x)=>b.distance-x.distance);const l=e.roads.map(b=>Math.sqrt(Ne(b,i,!1))).sort((b,x)=>b-x),n=Math.max(o,r),f=c.slice(0,4),d=Math.max(0,...f.map(b=>b.height)),u=f[0]?.distance||0,h=l.length?Math.min(l[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let b=0;b<12;b++){const x=Math.PI-.58+b*Math.PI/6;let k=0;for(const F of f){const j=Math.cos(x-F.angle);k+=(j>.65?-3:-j)/(1+F.distance/50)}k>g&&(g=k,m=x)}const v=dn({data:e,bearing:t,offset:i},o,r).filter(b=>b.kind!=="road"&&b.distance<100),M=v.filter((b,x)=>v.findIndex(k=>k.name===b.name)===x).slice(0,3);let w=p;if(M.length){let b=0,x=0;for(const k of M){const F=k.height>20?1.85:1;b+=F*k.x/k.distance,x+=F*k.z/k.distance,w=Math.max(w,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(b,x)>.45&&(m=Math.atan2(-b,-x))}const S=M.length&&e.extra?.length?1.06:Qt(.84+d*.002,.84,1.04),y=a>=1.8,z=Math.max(w*2/Qt(a,.42,1.22),Math.hypot(o,r)*(y?1.85:1.55)/Qt(a,.42,1));return{rx:S,ry:m,span:z,vx9:y?-.15:0,vy9:y?.087:0}}function tl(e,t,i,o,r){if(!e?.data)return!1;const{rx:a,ry:s,span:c,vx9:l,vy9:n}=Tr(e,t,i,o.aspect),f={rx:a,ry:-s,zoom:.88,dk9:1,vx9:l,vy9:n};if(!r(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-i/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,c/u)})}export{Qr as Controls,tl as moveOverview,el as siteView};
