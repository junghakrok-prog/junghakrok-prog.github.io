const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as ue,bT as Lt,j as I,cD as Cn,r as la,_ as ca}from"./index-BCGJD5WK.js";import{V as Ge,I as Pn,D as Pt,y as gt,L as xt,B as ft,F as He,ay as pt,x as Ft,M as it,f as Se,az as Po,m as Gn,t as Fo,r as At,s as _o,R as Vt,aA as Do,ah as _t,b as Tt,J as Dt,X as Fn,aw as fa,ao as St,ap as On,aB as ua,n as un,k as da,aC as ha,S as Gt,a9 as Io,W as pa,ar as Zn,aD as ma,aE as Jn,C as ga,aF as xa,T as va,a5 as Eo,aG as ba,a2 as ya,aH as wa}from"./vendor-three-BsLS6JRJ.js";import{n as dn,f as Ma,s as Et,l as Qn,t as Wn,a as jt,i as Ro}from"./siteSources-retry-BSkzOiXA.js";import{bH as ka,bI as qt,bJ as Sa,bK as pn,bL as za,bM as ja,bN as Bo,bO as No,bP as Aa,bQ as Ca,bR as Pa,bS as Fa,bT as Uo,bU as eo,bV as to,bW as _a,bX as Da,bY as Ia,bZ as Ea,b_ as qn,b$ as Ne,c0 as nt,c1 as mt,c2 as _n,c3 as Xn,c4 as Ra,c5 as Ba}from"./usePreviewWarm-BAYkMPTa.js";import{l as mn,a as Na,b as Ua,h as Lo,s as La,c as Ta,d as Ot,e as Va,m as Ga,t as Oa}from"./siteEnvironment-retry-D_RJtoxF.js";import{b as no}from"./siteLocator-retry-Q_lBE6s8.js";import{s as Wa,l as qa}from"./siteLookup-retry-DHaxhv9Y.js";import{a as Xa,b as oo}from"./siteAerialConfig-D-pW6g7V.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-5r1vwgqC.js";import"./siteLots-retry-TKk1LKwz.js";function Ha(e,t,s){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const on=new WeakMap;function To(e,t){e.style.setProperty("--north",t+"deg")}function Ka(e,t){const s=on.get(e)||{};return s.node=t,on.set(e,s),s.angle!=null&&To(t,s.angle),()=>{s.node===t&&(s.node=null)}}function $a(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(Ha(s,n[0],n[2])*10)/10;let a=on.get(e);a||on.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&To(a.node,i))}const en=new WeakMap;function Ya(e,t){const s={host:t};return en.set(e,s),()=>{en.get(e)===s&&en.delete(e)}}function Za(e,t,s,n){const i=new Set,a=[];for(const r of e){const{x:c,y:l,name:o,half:f}=r,d=o.replace(/\s+/gu,"").toLowerCase();if(!(i.has(d)||c<f+5||c>t-f-5||l<32||l>s-6)&&!n.some(([u,h,p,m])=>c+f>u&&c-f<p&&l>h&&l-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(l-u.y)<34)&&(a.push(r),i.add(d),a.length===5))break}return a}function Ja([e,t,s],[n,i,a],r){const c=n-e,l=a-s;if(i<.75*Math.hypot(c,l))return!0;for(const{pts:o,H:f,owner:d}of r){const u=d?.H??f;if(u<=Math.min(t,i)||!d?.mesh?.visible)continue;let[h,p]=o.at(-1);for(const[m,g]of o){const v=m-h,M=g-p,w=c*M-l*v;if(Math.abs(w)>1e-8){const S=((h-e)*M-(p-s)*v)/w;if(S>0&&S<1&&t+S*(i-t)<u){const y=((h-e)*l-(p-s)*c)/w;if(y>=0&&y<=1)return!0}}h=m,p=g}}return!1}function Qa(e,t,s){const[n,i,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,r+4]}function es({renderer:e,camera:t,w:s,d:n},i,a,r){const c=e.domElement,l=en.get(c);if(!l)return;const{host:o}=l;if(!a?.group.visible||r){o.hidden=!0;return}o.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(l.signature===f&&l.layout===a&&l.width===c.width&&l.height===c.height)return;l.layout!==a&&(l.places=dn(i,s,n)),Object.assign(l,{layout:a,signature:f,width:c.width,height:c.height});const d=o.clientWidth,u=o.clientHeight;if(!(d>0&&u>0))return;const h=o.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...o.children],M=new Ge(s/2,2,n/2).project(t),w=(M.x+1)*d/2,S=(1-M.y)*u/2,y=[[w-22/m,S-20/m,w+22/m,S+18/m]],j=o.parentElement.querySelector(".ns-stamp");j&&y.push([j.offsetLeft-6,j.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const b=y.map(C=>C.map(D=>D*m)),x=o.parentElement.parentElement;for(const C of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=C.getBoundingClientRect();D.width&&D.height&&b.push(Qa(h,D,p))}const k=[s/2-t.position.x,t.position.y,t.position.z-n/2];for(const C of l.places){const D=a.baseAt?.(C.block,C.x,C.z)??0;if(C.kind==="road"&&Ja([C.x,D+1,C.z],k,a.walls)||C.block&&!a.displayed(C.block))continue;const A=v.find(U=>U.dataset.place===C.name);if(A)for(const[U,N]of[[C.x,C.z],...C.near?[C.near]:[]])for(const O of C.height>12?[C.height+1,C.height*.53,C.height*.23]:[C.height+(C.kind==="park"?4:1)]){const q=new Ge(s/2-U,O+D,n/2+N).project(t);if(q.z>1||q.z<-1)continue;const Y=(1+q.x)*d/2,oe=(1-q.y)*u/2;g.push({...C,node:A,x:Y*m,y:oe*m,half:A.offsetWidth*m/2})}}const _=Za(g,d*m,u*m,b);for(const C of v){const D=_.find(A=>A.node===C);C.style.visibility=D?"visible":"hidden",D&&(C.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function ts({camera:e,renderer:t,w:s,d:n,h:i,scene:a,canApproach:r},c,l,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||i||4,g=new Ge;let v=1/0,M=-1/0,w=1/0,S=-1/0;for(const b of[0,s])for(const x of[0,m])for(const k of[0,n]){if(g.set(b,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const _=d+h*(1+(f?g.y:g.x))/2,C=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,_),M=Math.max(M,_),w=Math.min(w,C),S=Math.max(S,C)}if(M-v>h*.46||S-w>p*.46)return!1;const y=(l-(v+M)/2)/Math.max(22,(M-v)*.55),j=(o-(w+S)/2)/Math.max(22,(S-w)*.55);return y*y+j*j<=1&&r?.(l,o)!==!1}function ns(e,t,s){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function r(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function c(o){r(o);const f=n;if(i(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&o.target===d.element&&d.site.onBuilding(o.clientX,o.clientY)&&s(d)&&d.site.finishBuildingTap()}const l={pointerdown:a,pointermove:r,pointerup:c,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,f]of Object.entries(l))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{i();for(const[o,f]of Object.entries(l))e.removeEventListener(o,f,!0)}}const os={spring:"04",summer:"07",autumn:"10",winter:"01"},as=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function bt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:r,forecast:c}=e,l=i==="now"?s.slice(0,10):s.slice(0,5)+os[i]+"-15",o=a==="now"?s.slice(11,16):a,f=u=>ka({...n,date:l,time:u,bearing:r});let d=f(o>"17:00"?"17:00":o);return d&&d.alt<=0&&o<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:i==="now"?as(+l.slice(5,7)):i,weather:c?.weather||e.weather}}function ss(e,t,s,n=globalThis){let i=!1,a,r,c;const l=()=>{i||(i=!0,a?.(),r!==void 0&&n.clearTimeout(r),t=s=a=r=c=null)},o=f=>{if(i)return;const d=s;l(),d(f)};return e.then(f=>{if(i)return;const d=t();if(!f.detail||!d?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(u=>{i||o({...c,...u,detail:null})}),a=d.beforeFrame(()=>o(c)),r=n.setTimeout(()=>o(c),100)}),l}const is={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function rs(e,t,s,n,i){const a=e[t-1],r=e[t];let c=a[0]+s*(r[0]-a[0]),l=a[1]+s*(r[1]-a[1]),o=0;for(let f=i>0?t:t-1;f>=0&&f<e.length&&o<n;f+=i){const[d,u]=e[f],h=Math.hypot(d-c,u-l);if(!h)continue;const p=Math.min(n-o,h);c+=(d-c)*p/h,l+=(u-l)*p/h,o+=p}return{x:c,y:l,length:o}}function ls({road:e,index:t,along:s,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=p=>rs(e.points,t,s/n,50,p),r=a(-1),c=a(1),l=r.length+c.length,o=c.x-r.x,f=c.y-r.y;if(l+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,f)<.9*l)return;const d=i.elevation(c.x,c.y)-i.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,l*.035))return;const u=Math.atan2(o*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function cs(e,t,s){const n=Ma(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",is[i.surface],i.lanes&&i.lanes+"차로",a,ls(n,s)].filter(Boolean).join(" · ")}const fs={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},an={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},$e=[0,0];function sn(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function us({tiles:e,canvas:t}){const[s,n]=ue.useState(!1);return ue.useEffect(()=>{if(s)return;let i;const a=t.parentElement;function r(o){(o.target===t||o.target.closest?.(".ns-compass"))&&n(!0)}function c(){clearTimeout(i),document.hidden||(i=setTimeout(()=>n(!0),5200))}c(),document.addEventListener("visibilitychange",c);const l=["pointerdown","wheel","click"];for(const o of l)a?.addEventListener(o,r,{capture:!0,passive:!0});return()=>{clearTimeout(i),document.removeEventListener("visibilitychange",c);for(const o of l)a?.removeEventListener(o,r,!0)}},[t,s]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:s?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function ds({shown:e,children:t,overlap:s,canvas:n}){const[i,a]=ue.useState(!1);ue.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const r=ue.useRef(null);Lt.useLayoutEffect(()=>{const o=r.current.closest(".ns-stamp"),f=o.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[n]),ue.useEffect(()=>{function o(f){const d=r.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),l=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[i&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(us,{canvas:n,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":l,title:l,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+an[e.forecast.weather]:an[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Uo,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),sn(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function hs({canvas:e,action:t,onPress:s}){const n=ue.useRef(null),[i,a]=ue.useState(null);return Lt.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(r.querySelector(".ns-dial-slot"));c();const l=new MutationObserver(c);return l.observe(r,{subtree:!0,childList:!0}),()=>l.disconnect()},[e]),Lt.useLayoutEffect(()=>i?Ka(e,n.current):void 0,[e,i]),i&&Cn.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:r=>r.stopPropagation(),onClick:s,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:r})},r)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function ps({canvas:e,state:t,dimensions:s}){const n=ue.useRef(null);Lt.useLayoutEffect(()=>Ya(e,n.current),[e,t,s]);const i=dn(t,...s);return I.jsx("div",{className:"ns-places",ref:n,children:i.filter((a,r)=>i.findIndex(c=>c.name===a.name)===r).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function ms({data:e,offset:t,setOffset:s,bearing:n,dimensions:i,addressPin:a}){const[r,c]=i,l=ue.useMemo(()=>Bo(e,n,t,r,c),[e,n,t,r,c]),o=ue.useMemo(()=>No(e,a,t),[e,a,t]),f=Ia(e),d=e.roads.filter(M=>M.bridge),[u,h]=ue.useState(null),p=Ea(e,n,t,r,c),m=M=>M.map(([w,S])=>w+","+-S).join(" "),g=ue.useRef(null),v=M=>{const w=new DOMPoint(M.clientX,M.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(w.x),-Math.round(w.y)];if(qn(e,S))return h(e);h(null),s(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:M,east:w,north:S,south:y},j)=>I.jsx("rect",{x:M,y:-S,width:w-M,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:M.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+w)),e.roads.map((M,w)=>!M.bridge&&I.jsx("polyline",{points:m(M.points),strokeWidth:M.width,strokeLinecap:"round",fill:"none",stroke:"white"},w)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((M,w)=>I.jsx("polyline",{points:m(M.points),strokeWidth:M.width+1.8,stroke:no.edge},"edge"+w)),d.map((M,w)=>I.jsx("polyline",{"data-bridge":"",points:m(M.points),strokeWidth:M.width,stroke:no.deck},"deck"+w))]}),e.buildings.map((M,w)=>I.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},w)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-r/2,y:-c/2,width:r,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:sn(!0,!1)})]}),(l.building||l.road||l.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[l.road?"도로와 겹칠 수 있습니다. ":"",l.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",l.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!l.building&&!l.road&&!l.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),s($e)},children:"중심 복원"})]})]})}function Jr({onSiteRegion:e,commit:t,beginScene:s,records:n,setRecords:i,api:a,active:r,hidden:c,close:l,clearRef:o,onLight:f,photoMode:d}){const[u,h]=ue.useState(""),[p,m]=ue.useState([]),[g,v]=ue.useState(qt),M=!!g.city&&!u.trim(),w=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=ue.useRef(null);ue.useEffect(()=>()=>S.current?.abort(),[r,n]);const[y,j]=ue.useState(null),[b,x]=ue.useState(null),[k,_]=ue.useState($e),[C,D]=ue.useState(null),A=ue.useMemo(()=>Sa(b,k),[b,k]),[U,N]=ue.useState("now"),[O,q]=ue.useState("now"),[Y,oe]=ue.useState("clear"),[ne,pe]=ue.useState(null),[ve,me]=ue.useState(!0),V=ue.useMemo(()=>Et(A,k,ne),[A,k,ne]),ce=V??ne??180,ge=ue.useMemo(()=>cs(A,k,y),[A,k,y]),[z,T]=ue.useState(null),[$,B]=ue.useState(""),[W,ee]=ue.useState(""),[E,L]=ue.useState(null),[P,Z]=ue.useState(null),[H,J]=ue.useState(null),te=ue.useRef(null),F=ue.useRef(null),R=ue.useRef(null),[K,X]=ue.useState(!1);Lt.useImperativeHandle(t,()=>we);function Q(G,ie=P){const ae=G.read();G.overview(ie)&&(R.current||(R.current=ae),X(!0))}function fe(G){return!R.current||!G?.move(R.current)?!1:(R.current=null,X(!1),!0)}ue.useEffect(()=>{if(!(!K||c||d||!P?.data))return ns(window,()=>a.current?.review,fe)},[a,K,c,d,P?.data]);const se=()=>a.current?.review,le=pn.address||!!n,re=()=>{S.current?.abort(),te.current?.abort(),te.current=null,ee("")};function ye(){fe(se()),re(),Z(null),J(null),se()?.site.apply(null)}ue.useEffect(()=>{if(!P?.data)return;const G=a.current?.review?.element;if(!G)return;const ie=()=>{const ae=a.current?.review;ae?.element===G&&J(ae.site.summary())};return G.addEventListener("neo-site-layout",ie),ie(),()=>G.removeEventListener("neo-site-layout",ie)},[a,P?.data]),ue.useEffect(()=>{o.current=ye}),ue.useEffect(()=>{d&&fe(a.current?.review)},[a,d]),ue.useEffect(()=>()=>{o.current=null,te.current?.abort()},[o]);function xe(){ye(),pe(null),D(null),m([]),x(null),j(null),_($e),T(null),B("")}function Me(G){xe(),D(G),g.province||h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6))}async function Ae(G,ie){re();const ae=new AbortController;te.current=ae,ee(G),B("");try{const ke=await ie(ae.signal);ae.signal.aborted||ke()}catch(ke){ae.signal.aborted||B(ke instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ke.message||"지금은 불러올 수 없습니다.")}finally{te.current===ae&&re()}}async function we(G,ie,ae,ke,de,he){s?.();const be={...G,bearing:Et(G.data)??180,season:"now",day:"now",offset:$e,weather:"clear"},qe=await za(se,de,De=>De.site.apply(bt(be)));if(de.aborted||!qe)return;const{pin:ot,regional:Xe}=be;(be.data?.extra?.length||be.data?.places?.length&&dn(be,...qe.dimensions).some(De=>De.kind!=="road"&&De.distance<100))&&Q(qe,be),he&&e?.(he),v(ae),pe(null),_($e),h(ae.province?ke:ie||ot.latitude.toFixed(6)+", "+ot.longitude.toFixed(6)),D({...ot,addressPin:be.addressPin,regional:Xe,osm:be.osm,officialAddress:be.officialAddress}),me(!Xe),x(be.data),j(be.terrain),T(be.forecast),Z(be),J(qe.site.summary()),f(qe.light()),B(Xe?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":be.data?!be.detail&&!be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Pe(){if(xe(),v(qt),h(""),!navigator.geolocation)return B("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");Ae("위치 확인 중",async()=>{const G=await new Promise((ke,de)=>navigator.geolocation.getCurrentPosition(ke,()=>de(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ie=to(G.coords.latitude+", "+G.coords.longitude);if(!ie)throw new Error("국내 위치만 지원합니다.");const ae=_a(ie,G.coords.accuracy);return()=>{ae.exact?(D(ae),h(ie.latitude+", "+ie.longitude)):m([ae]),B(ae.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ie(G){const ie=G||u;F.current?.querySelector('input[type="search"]')?.blur();const ae=!g.province&&to(ie,{allowCenter:!1});if(ae)return Me(ae);xe(),Ae("주소 찾는 중",async ke=>{const de=await qa(ie,ke,n,g),[he]=de;if(de.length===1&&!he.confirmPlace&&!he.regional&&!he.missingRoads?.length&&(he.source!=="Esri_KR"||he.singleBuilding)){const be=await mn(he,ke,U==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{D(he),x(be.data),me(!0),j(be.terrain),T(be.forecast),Ye({...be,offset:$e,bearing:Et(be.data)??180,season:U,day:O,weather:Y})}}return()=>{m(de),de.length?de[0].warning&&!(de[0].lot&&de[0].verifyOnMap)?B(de[0].warning):de[0].regional&&!M&&B("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):B("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Ee(G){L(null),Ae("현장 이동 중",async ie=>{const ae=await mn(G,ie,U==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{D(G),me(!0),_($e),x(ae.data),j(ae.terrain),T(ae.forecast),v(qt),m([]),h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6)),Ye({...ae,offset:$e,bearing:ne??Et(ae.data)??180,season:U,day:O,weather:Y})}})}function Te(){Ae("주변 지도 읽는 중",async G=>{const[ie,ae]=await Promise.allSettled([Na(C,G),Ua(C,{signal:G})]);if(ie.status==="rejected")throw ie.reason;const ke=ie.value,de=[];return Da(ke)?(ae.status==="rejected"&&de.push("먼 지형은 불러오지 못했습니다."),()=>{x(ke),j(ae.value||null),me(!0),_($e),k!==$e&&T(null),B(de.join(" "))}):()=>B(ke.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Oe=C&&ja(C,k);function je(){ye(),T(null),Ae("예보 확인 중",async G=>{const ie=await Qn(Oe,{signal:G,accepted:!0});return()=>{T(ie),q("now"),N("now")}})}ue.useEffect(()=>{r||re()},[r]);function Ke(){if(!C&&(u.trim()||g.province||p.length)){if(!p.length)return Ie();const ie=F.current?.querySelector(".ns-options");ie?.scrollIntoView({block:"nearest"}),ie?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!b&&!z&&!P)return Ae("선택한 현장 불러오는 중",async ie=>{const ae=await mn(C,ie,C.regional||U==="now"&&O==="now"&&Y==="clear",!1,!0);return()=>{x(ae.data),me(!C.regional),j(ae.terrain),T(ae.forecast),Ye({...ae,osm:ae.osm||C.osm,offset:$e,bearing:Et(ae.data,$e,ne)??ne??180,season:U,day:O,weather:Y})}});if(z&&z.expiresAt<=Date.now())return T(null),B("예보가 만료되었습니다. 다시 조회해 주세요.");const G={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:eo(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:Oe||{latitude:36.8,longitude:127},bearing:ce,season:U,day:O,weather:Y,data:ve?A:null,terrain:ve?y:null,offset:k,forecast:z};P?.detail&&G.data&&P.data===G.data&&P.offset===G.offset&&P.pin?.latitude===G.pin.latitude&&P.pin?.longitude===G.pin.longitude&&P.forecast===G.forecast&&P.terrain===G.terrain&&P.season===G.season&&P.day===G.day&&P.weather===G.weather&&(G.detail=P.detail),Ye(G)}function Ye(G){const ie=se();if(!ie)return B("3D 화면을 준비 중입니다.");try{const ae=bt(G);ie.site.apply(ae),G.data&&(!P?.data||K&&(G.data!==P.data||G.offset!==P.offset||G.bearing!==P.bearing))&&Q(ie,G),G.data||fe(ie),Z(G),J(ie.site.summary()),f(ie.light()),G.detail&&te.current&&(te.current=null,ee("")),l()}catch{ye(),B("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ue.useEffect(()=>{if(!P?.detail||r)return;let G=!1;const ie=ss(P.detail,()=>a.current?.review?.site,({forecast:ae,terrain:ke,data:de=P.data,detail:he=null})=>{if(G||!a.current?.review)return;const be={...P,detail:he,forecast:ae,terrain:ke,data:de};try{a.current.review.site.apply(bt(be),!0),de!==P.data&&(x(de),J(a.current.review.site.summary())),T(ae),j(ke),Z(be),he||B(ae?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const qe={...P,detail:he};a.current.review.site.apply(bt(qe)),Z(qe),B(he?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{G=!0,ie()}},[a,P,r]),ue.useEffect(()=>{if(!P)return;const G=new AbortController;let ie=!1;async function ae(){if(!(document.hidden||ie||G.signal.aborted)){ie=!0;try{let de=P;if(P.forecast)try{const he=await Qn(P.pin,{signal:G.signal,accepted:!0});if(G.signal.aborted)return;(he.time!==P.forecast.time||he.expiresAt!==P.forecast.expiresAt)&&(de={...P,forecast:he},Z(de),T(be=>be===P.forecast?he:be))}catch{if(G.signal.aborted)return;if(T(null),P.data){const he={...P,forecast:null};a.current?.review?.site.apply(bt(he)),Z(he),B("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else fe(a.current?.review),Z(null),a.current?.review?.site.apply(null),B("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(de.day==="now"||de!==P)&&a.current?.review?.site.apply(bt(de),!0)}catch{fe(a.current?.review),Z(null),B("현장을 다시 적용해 주세요.")}finally{ie=!1}}}const ke=setInterval(ae,6e4);return document.addEventListener("visibilitychange",ae),()=>{clearInterval(ke),G.abort(),document.removeEventListener("visibilitychange",ae)}},[a,P]);const rt=(G,ie,ae,ke)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":G,children:Object.entries(ie).map(([de,he])=>I.jsx("button",{type:"button","aria-pressed":String(ae)===de,onClick:()=>ke(de),children:he},de))}),[ut,ze]=se()?.dimensions||[],_e=ue.useMemo(()=>P?.data?.full&&ut&&ze?Bo(P.data,P.bearing,P.offset,ut,ze):null,[P,ut,ze]),Re=H?.cutRoads||_e?.road,Be=H?.omitted||_e?.building,Ue=H?.cutBridges||_e?.bridge,We=Ue?Re?"도로·교량":"교량":"도로",Ve=ue.useMemo(()=>No(P?.data,P?.addressPin,P?.offset),[P]),Ce=se()?.bounds();return I.jsxs(I.Fragment,{children:[E&&P&&!c&&I.jsx(Aa,{api:a,bearing:P.bearing,points:E,initialIndex:0,onPick:Ee,onClose:()=>L(null)}),P?.data?.places?.length>0&&K&&!d&&!c&&Ce&&se().element.parentElement&&Cn.createPortal(I.jsx(ps,{canvas:se().element,state:P,dimensions:se().dimensions}),se().element.parentElement),P&&!c&&Ce&&se().element.parentElement&&Cn.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":P.bearing,"data-buildings":P.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ce.width-24)+"px"},children:[P.data&&!d&&I.jsx(hs,{canvas:se().element,action:K?"내 건물 확대":"주변 조감도",onPress:()=>K?fe(se()):Q(se())}),C&&!d&&!P.regional&&I.jsxs("button",{type:"button",className:"ns-move",disabled:!!W,onClick:()=>L([{...P.pin,label:"현재 현장",addressPin:P.addressPin,osm:P.osm,officialAddress:P.officialAddress}]),children:[W||"위치 옮기기",Ve&&!W&&I.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),I.jsxs(ds,{canvas:se().element,shown:P,overlap:!!(Re||Ue||Be),children:[P.data?.missing||P.data?.truncated||!P.data&&P.emptyMap?I.jsx("span",{className:"ns-risk",children:P.emptyMap?"지도 자료 없음":P.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Re||Ue||Be?I.jsx("span",{className:"ns-risk",children:Re||Ue?We+" 겹침 가능 · "+(Be?"건물 겹침 가능":Ue?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ve?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),se().element.parentElement),r&&I.jsxs("div",{className:"ns-editor",ref:F,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),P?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{K?fe(se()):Q(se()),l()},children:K?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Pe,children:"내 위치"})]}),I.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",I.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),I.jsx(Ca,{region:g,onChange:G=>{xe(),v(G),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Pa(g),onKeyDown:G=>{G.key==="Enter"&&!G.nativeEvent.isComposing&&(u.trim()||M)&&!W&&(G.preventDefault(),Ie())},onChange:G=>{xe();const ie=G.target.value;h(ie),S.current=Wa(ie,g,n,ae=>{!ae[0].exact&&(!ae[0].regional||ae[0].lot)&&m(ae)})}}),!w&&I.jsx("button",{type:"button",disabled:!u.trim()&&!M||!!W,onClick:()=>Ie(),children:M?"지도":le?"검색":"위치 설정"})]}),p.length>0&&I.jsx(Fa,{api:a,bearing:ne,openMap:M&&p[0]?.regional,points:p,onPick:Me,onDirect:Ee,editor:!0,onAlternate:G=>{const ie=g.town&&(!/[읍면]$/.test(g.town)||g.village)?G.number:G.address;h(ie),Ie(ie)}}),(g.province||p[0]?.regional||C?.regional)&&I.jsx(Uo,{}),p[0]?.source==="OpenStreetMap"&&sn(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:pn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:G=>{const ie=G.target.files[0];ie&&(xe(),i(null),Ae("주소록 확인 중",async()=>{if(ie.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ae=JSON.parse(await ie.text());if(!Array.isArray(ae)||!ae.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ae),B("주소록 "+ae.length+"건을 열었습니다.")}}))}})]}),C&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!C.regional&&I.jsx("button",{type:"button",disabled:!!W,onClick:Te,children:"주변 지도 보기"}),pn.weather&&I.jsx("button",{type:"button",disabled:!!W,onClick:je,children:"현재 예보 조회"})]})]}),W&&I.jsx("div",{role:"status",children:W}),$&&I.jsx("div",{role:"status",className:"ns-notice",children:$}),b&&I.jsxs(I.Fragment,{children:[ut&&ze?I.jsx(ms,{addressPin:eo(C),data:A,offset:k,setOffset:G=>{re(),T(null),_(G)},bearing:ce,dimensions:[ut,ze]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&I.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:ve,onChange:G=>me(G.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",V!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[V!=null&&I.jsx("button",{type:"button","aria-pressed":ne==null,onClick:()=>pe(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((G,ie)=>I.jsx("button",{type:"button","aria-pressed":(V==null?ce:ne)===ie*90,onClick:()=>pe(ie*90),children:G},G))]}),ge&&I.jsx("small",{className:"ns-street",children:ge}),b&&V==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:G=>pe(+G.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),rt("계절",{now:"현재",...fs},U,G=>{N(G),T(null)}),rt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,q),I.jsx("b",{children:"날씨"}),rt("날씨",an,z?"":Y,G=>{oe(G),T(null)}),z&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[an[z.weather]," · ",z.temperature," °C · 풍속 ",z.wind," m/s"]}),I.jsxs("small",{children:[z.time.replace("T"," ")," 한국 시각부터 ",z.periodHours,"시간 예보 · 강수량 ",z.precipitation,"mm"]}),sn(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",ve&&b?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),H&&P?.data===A&&ve&&P.bearing===ce&&P.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",H.buildings,"개",H.illustrated?" · 대장 면적 기반 배치 추정 "+H.illustrated+"개":""," · 겹친 윤곽 ",H.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",H.cutRoads,"곳",H.cutBridges?" · 교량 "+H.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{xe(),v(qt),i(null),h(""),q("now"),N("now"),oe("clear"),f(se()?.light()),l()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!W,onClick:Ke,children:"3D에 적용"})]})]})]})}function gs(e){if(!e.some(i=>i[8]))return new Pn;const t=new Pn(1,1,1,4,1,4),s=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),r=s.getZ(i),c=Math.max(Math.abs(a),Math.abs(r));if(!c)continue;const l=Math.hypot(a,r);s.setX(i,c*a/l),s.setZ(i,c*r/l),n.getY(i)||n.setXYZ(i,a/l,0,r/l)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[n],t}function xs(e,t,{e:s,s:n}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),r=e.get(s.line)||[];for(const c of[-1,1]){const l=n+c*s.r/i,o=Math.min(1.5,.38*s.r);l<-o||l>t.length+o||r.push({c:t,side:c,at:l,half:a})}r.length&&e.set(s.line,r)}function vs(e,t,s,n){if(!t?.length)return[];const{a:i,b:a,normalA:r,normalB:c,side:l,width:o}=e,f=[(i[1]-a[1])/n,(a[0]-i[0])/n],d=(w,S=f)=>w.map((y,j)=>y-l*(o/2+.15)*S[j]),u=d(i,r),h=d(a,c),[p,m]=s(u),[g,v]=s(h),M=[];for(const w of t){if(w.side!==l)continue;const{c:S,at:y,half:j}=w,b=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(b)<.76*Math.hypot(g-p,v-m)||Math.abs(b)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/b,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(v-m)*x)*S.dz;if(Math.abs(k-y)>1.6)continue;const _=x*n,C=j*n/Math.abs(b);if(_+C+1.2<0||_-C-1.2>n)continue;const D=u.map((A,U)=>A+(h[U]-A)*x);M.push({lo:_-C,hi:_+C,point:D})}return M}function bs(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:n,hi:i,point:a})=>t>n-1.2&&t<i+1.2&&Ne(e,a,!1)<2.25)}function ys(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const r of[i-1.2,i,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function n(i){let a=0;for(const{lo:r,hi:c}of e)a=Math.max(a,1-Math.max(r-i,i-c,0)/1.2);return a}return{rows:s,depth:n}}const Vo=new Set(["primary","secondary","tertiary"]),Go=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Dn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Nt=e=>e!=null&&!["no","false","0"].includes(String(e));function ws(e){return e.frontage===!1?!1:(Vo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Nt(e.bridge)&&!Nt(e.tunnel)&&!e.tracktype&&!Nt(e.ramp)&&!Nt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Go.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ms(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function ks(e){const t=[];for(const s of e.slice(0,650)){const n=s?.points;if(!Array.isArray(n)||n.length<3||n.length>128||!n.every(Dn))continue;let i=0,a=0;for(const[r,c]of n)i+=r,a+=c;t.push([i/n.length,a/n.length])}return t}function Ss({a:e,dx:t,dy:s,length:n},i){let a=0;for(const[r,c]of i){const l=r-e[0],o=c-e[1],f=l*t+o*s;if(f>=-30&&f<=n+30&&Math.abs(t*o-s*l)<=60&&++a>=3)return!0}return!1}function zs(e,t){const{line:s,a:n,dx:i,dy:a,length:r}=e;let c=0,l;for(const o of t){if(o.line===s||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const f=o.a[0]-n[0],d=o.a[1]-n[1],u=f*i+d*a,h=u+o.length*(o.dx*i+o.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(r,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*r,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((p+m)*.5-u)/(h-u),M=i*d-a*f+v*o.length*(i*o.dy-a*o.dx),w=(s.width+o.line.width)*.5;if(Math.abs(M)<w*.55||Math.abs(M)>w+10)continue;const S=M>0?1:2;if(g){const y=l;if(l={q:o,side:S,span:m-p},!y||y.side!==S||y.q.line!==o.line||y.q.index+1!==o.index||y.q.dx*o.dx+y.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||y.span+m-p<r-1e-8)continue}c|=S}return c}function js(e,t,s){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=s*i;(n<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function As(e){if(!Array.isArray(e?.roads))return[];const t=ks(Array.isArray(e.buildings)?e.buildings:[]),s=[],n=[];let i=2048;for(const r of e.roads.slice(0,130)){if(!r||!ws(r)||!Array.isArray(r.points))continue;const c=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,l=Nt(r.oneway)||r.paintFlow==="one-way";for(let o=1;o<r.points.length&&i>0&&s.length<768;o++,i--){const f=r.points[o-1],d=r.points[o];if(!Dn(f)||!Dn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&s.push({line:r,explicit:c,oneway:l,index:o,a:f,b:d,dx:u/p,dy:h/p,length:p})}}s.sort((r,c)=>Number(c.explicit)-Number(r.explicit));const a=new Map;for(const r of s){const{line:c,a:l,b:o,dx:f,dy:d,explicit:u}=r,h=c.lanes>=4&&c.width>=10&&Go.has(c.surface);if(!u&&(!Vo.has(c.roadClass)||c.width<5||!h&&!Ss(r,t)))continue;const p=zs(r,s),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||Ms(c,g)===!1)continue;const v=g>0?c.walkWidthLeft:c.walkWidthRight,M=Number.isFinite(v)&&v>=.8&&v<=10?v:m,w=g*(c.width*.5+M*.5+.15),S=([b,x])=>[b-d*w,x+f*w],y={a:S(l),b:S(o),width:M,owner:c,side:g},j=a.get(g);if(j?.line===c&&js(j,{...r,edge:y},w),a.set(g,{...r,edge:y}),n.push(y),n.length===384)return n}}return n}const ao=e=>Number.isFinite(e)&&Math.abs(e)<=nt+.01,Cs=e=>Array.isArray(e)&&e.length===2&&ao(e[0])&&ao(e[1]),Hn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Cs),gn=e=>Hn(e,3)&&Math.abs(Wn(e))>2,xn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],rn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),In=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Ps({latitude:e,longitude:t}={}){const s=[[0,-nt],[0,nt],[1,-nt],[1,nt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,r=(t+180)*i/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;s.push([0,(Math.round(r)-r)*a],[1,(c-Math.round(c))*a])}return(n,i)=>s.some(([a,r])=>Math.abs(n[a]-r)<.05&&Math.abs(i[a]-r)<.05)}function Oo(e,t,s,n){const i=rn(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,r=(s[1]-t[1])/i,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*r,l=d=>(d[0]-t[0])*r-(d[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=i+1.5&&Math.abs(o-f)>=.96*rn(e.a,e.b)&&Math.max(Math.abs(l(e.a)),Math.abs(l(e.b)))<=n}function Fs(e,t,s,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(r.kind==="hedge")continue;const c=In(r.a,r.b,.5);for(const l of s){const o=l.points;if(a-=o.length,a<0)return;if(l.holes?.length||!o.some((u,h)=>{const p=o[(h+1)%o.length];return!n(u,p)&&Oo(r,u,p,8)}))continue;const f=Ne(l,c,!0);if(f<.25||f>64)continue;i.every(u=>!Hn(u?.points,2)||(a-=u.points.length,a<0)?!1:Ne(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function _s(e){const t=[],s=Ps(e?.origin||{}),n=new Set;let i=1600;function a(o,f,d,u=!1){const h=rn(o,f);if(h<.5||h>i||t.length>=160||s(o,f))return;const p=[o,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),i-=h,t.push({a:o.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const o of xn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(o?.kind)||!Hn(o.points,2))){for(let f=1;f<o.points.length;f++)if(a(o.points[f-1],o.points[f],o.kind),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=xn(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!gn(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Wn(o.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Fs(e,t,r,s),t;const c=t.filter(o=>o.kind!=="hedge");let l=5e5;for(const o of xn(e.estates,20)){if(!gn(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:d=[]}=o;if(!Array.isArray(d)||d.length>16||!d.every(gn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(l-=u,l>=0&&Ne(o,p,!0)===0);if(!r.some(p=>p.points.every(h))){if(l<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=rn(m,g);if(s(m,g))continue;for(const x of c)!x.residential&&Oo(x,m,g,1.5)&&(x.residential=!0);if(v<6||t.length>=160||i<.5)continue;const M=(g[0]-m[0])/v,w=(g[1]-m[1])/v,S=x=>(x[0]-m[0])*M+(x[1]-m[1])*w,y=x=>Math.abs((x[0]-m[0])*w-(x[1]-m[1])*M)<1.5;if(t.some(x=>y(x.a)&&y(x.b)&&Math.min(S(x.a),S(x.b))<v&&Math.max(S(x.a),S(x.b))>0))continue;const j=Math.ceil(v/32),b=Math.min(3,v*.2)/v;for(let x=0;x<j&&(a(In(m,g,x/j+b),In(m,g,(x+1)/j-b),"hedge",!0),!(t.length>=160||i<.5));x++);}}return t}function Wo(e,t,s,n,i=[0,0],a){const r=As(e),c=_s(e),l=[];if(!r.length&&!c.length)return l;const o=(y,j)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(j/2+.15):0,f=r.reduce((y,j)=>Math.max(y,j.width*.5+.75,o(j.normalA,j.width),o(j.normalB,j.width)),2),d=new Map,u=y=>Math.floor(y/14),h=e.full||e;let p=42e3,m=12e5;function g(y,j,b=!1,x=!1){const k=y.points;if(!k?.length)return;let _=1/0,C=1/0,D=-1/0,A=-1/0;for(const[O,q]of k)_=Math.min(_,O),D=Math.max(D,O),C=Math.min(C,q),A=Math.max(A,q);const U=j+f,N={row:y,r:j,closed:b,gate:x,cost:k.length+(y.holes||[]).reduce((O,q)=>O+q.length,0)};for(let O=u(_-U);O<=u(D+U);O++)for(let q=u(C-U);q<=u(A+U);q++){if(--p<0)return;const Y=O*100+q;d.has(Y)||d.set(Y,[]),d.get(Y).push(N)}}for(const y of h.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of h.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of h.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Ne(y,i,!1)<(y.width/2)**2&&v.add(y);const M=(y,j,b,x,k)=>{const[_,C]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+j>nt||qn(e,y)||!v.has(b)&&Math.abs(_)<s/2+j+1&&Math.abs(C)<n/2+j+1)return!1;for(const{row:D,r:A,closed:U,gate:N,cost:O}of d.get(u(y[0])*100+u(y[1]))||[]){if(D===b||N&&b)continue;if((m-=O)<0||(N?(D.points[0][0]-y[0])**2+(D.points[0][1]-y[1])**2:Ne(D,y,U))<(A+j)**2&&!(k.length&&bs(D,x,k)))return!1}return!0};let w=9e3;function S(y){const{a:j,b,owner:x,kind:k="walk",residential:_,side:C,normalA:D,normalB:A}=y,U=y.width??(k==="hedge"?.76:_?.5:.24),N=b[0]-j[0],O=b[1]-j[1],q=Math.hypot(N,O);if(!(q>.05))return;const Y=Math.ceil(q/1.25),oe=z=>[j[0]+N*z/Y,j[1]+O*z/Y],ne=x?vs(y,a?.get(x),t,q):[],pe=Math.hypot(U/2,q/(2*Y)),ve=o(D,U),me=o(A,U),V=ve&&!M(j,ve,x,0,ne),ce=me&&!M(b,me,x,q,ne);let ge=-1;for(let z=0;z<=Y;z++){if(--w<0||m<0||p<0||l.length>=420)return;if(z<Y&&!(z===0&&V)&&!(z===Y-1&&ce)&&M(oe(z+.5),pe,x,(z+.5)*q/Y,ne))ge<0&&(ge=z);else if(ge>=0){if((z-ge)*q/Y>=Math.min(q,k==="walk"?1.6:.8)){const T={a:oe(ge),b:oe(z),kind:k,width:U,residential:_,side:C,dropA:ge>0,dropB:z<Y,normalA:ge===0?D:null,normalB:z===Y?A:null},$=ge*q/Y;if(ne.length&&(T.bands=ne.filter(B=>B.hi+1.2>$&&B.lo-1.2<z*q/Y).map(B=>({lo:B.lo-$,hi:B.hi-$}))),k==="walk"&&(T.normalA||T.normalB)){const B=E=>E?(N*E[0]+O*E[1])/q:0,W=C*(B(T.normalB)-B(T.normalA)),ee=(z-ge)*q/Y;ee+Math.min((-U/2-.15)*W,U/2*W)>.001?l.push(T):W<0&&T.dropA!==T.dropB&&!T.bands?.length&&(T.backLimit=(ee-.02)/-W,l.push(T))}else l.push(T)}ge=-1}}}for(const y of r)S(y);for(const{a:y,b:j,width:b}of l)g({points:[y,j]},b/2);for(const y of c)S(y);return l}function so(e,t){const s=[],n=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.5))continue;let c=0;for(let l=1;l<a.points.length;l++){const[o,f]=a.points[l-1],[d,u]=a.points[l],h=Math.hypot(d-o,u-f);h<.01||(s.push({line:a,x:o,z:f,u:d,v:u,start:c,length:h,r,dx:(d-o)/h,dz:(u-f)/h,left:Math.min(o,d)-r,right:Math.max(o,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),c+=h)}}function i(a,r,c,l,o){if(a.r<3)return;const f=n.get(a.line)||[],d=a.start+Math.max(0,Math.min(r,a.length)),u=(c.r+a.r*o+.55)/l,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-r,-u),v=Math.min(a.length-r,u);const M=a.dx*c.dx+a.dz*c.dz;if(Math.abs(M)>1e-8){const w=(a.x+r*a.dx-c.x)*c.dx+(a.z+r*a.dz-c.z)*c.dz,S=a.r*l+.55,y=(-S-w)/M,j=(c.length+S-w)/M,b=(-.55-w)*M,x=(c.length+.55-w)*M,k=(c.r+.55)*l;g=Math.max(g,Math.min(y,j),Math.min(b,x)-k),v=Math.min(v,Math.max(y,j),Math.max(b,x)+k)}v>g&&(p=Math.min(p,a.start+r+g),m=Math.max(m,a.start+r+v))}f.push([p,m]),n.set(a.line,f)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let c=a+1;c<s.length&&s[c].left<=r.right;c++){const l=s[c];if(r.line===l.line||r.high<l.low||r.low>l.high||r.r<3&&l.r<3||r.line.bridge===!0!=(l.line.bridge===!0))continue;const o=r.dx*l.dz-r.dz*l.dx,f=Math.abs(o);if(f<.2)continue;const d=l.x-r.x,u=l.z-r.z,h=(d*l.dz-u*l.dx)/o,p=(d*r.dz-u*r.dx)/o;if(h<-l.r||h>r.length+l.r||p<-r.r||p>l.length+r.r)continue;const m=Math.abs(r.dx*l.dx+r.dz*l.dz);i(r,h,l,f,m),i(l,p,r,f,m)}}for(const a of n.values())a.sort((r,c)=>r[0]-c[0]);return n}function qo(e,t,s){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,r]of e){if(a>=t+s)break;const c=Math.max(0,(a-t)/s),l=Math.min(1,(r-t)/s);l<=i||(c>i&&n.push([i,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=l:n.push([Math.max(i,c),l,0]),i=l)}return i<1&&n.push([i,1,1]),n}function Xo(e,t){const s=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],r=e[n-1],c=e[n+1],l=i-r[0],o=a-r[1],f=c[0]-i,d=c[1]-a,u=Math.hypot(l,o),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(l*f+o*d)/(u*h);p<.5||t*Math.abs(l*d-o*f)/(u*h*p)>.45*Math.min(u,h)||(s[n]=[(o/u+d/h)/p,-(l/u+f/h)/p])}return s}const Ds=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Is(e,t,s){const n=e.points;if(e.bridge||!Ds.has(e.roadClass)||n.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const r=[n[0]];let c=0;for(let l=1;l<n.length-1;l++){const o=n[l],[f,d]=o,u=f-n[l-1][0],h=d-n[l-1][1],p=n[l+1][0]-f,m=n[l+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);c+=g;const M=Math.atan2(u*m-h*p,u*p+h*m),w=Math.abs(M);if(w<.045||w>1.96||Math.min(g,v)<.85){r.push(o);continue}const S=Math.tan(w/2),y=Math.min(Math.max(13,i*3.1),.43*Math.min(g,v)/S,Math.min(3.4,i*.29)/(1-Math.cos(w/2))),j=y*S,b=Math.max(3,Math.ceil(w/.063));if(y<a+3.2||b>s.left||t?.some(([A,U])=>A<c+j&&U>c-j)){r.push(o);continue}const x=u/g,k=h/g,_=Math.sign(M),C=f-x*j,D=d-k*j;r.push([C,D]);for(let A=1;A<b;A++){const U=w*A/b,N=y*Math.sin(U),O=_*y*(1-Math.cos(U));r.push([C+x*N-k*O,D+k*N+x*O])}r.push([f+j*p/v,d+j*m/v]),s.left-=b}return r.push(n.at(-1)),r.length===n.length?e:{...e,points:r}}function Ho(e){const t=new Map,s=so(e.roads,t),n={left:640},i=new Map,a=e.roads.map(c=>{const l=Is(c,t.get(c),n);return l!==c&&i.set(c,l),l});if(!i.size)return{visual:e,junctions:s};const r={...e,roads:a};return e.full&&(r.full={...e.full,roads:e.full.roads.map(c=>i.get(c)||c)}),{visual:r,junctions:so(a)}}const ht=1024,vn=ht/2;let io;function Es(){const e=new Uint8Array(ht*ht*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let a=function(c,l,o,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*o)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*o)+Math.abs(h*f)),v=1/(o*o),M=1/(f*f);for(let w=Math.max(4,Math.floor(l)-g);w<=Math.min(vn-5,l+g);w++){const S=w-l;for(let y=Math.max(4,Math.floor(c)-m);y<=Math.min(vn-5,c+m);y++){const j=y-c,b=h*j+p*S,x=h*S-p*j;if(b*b*v+x*x*M>1)continue;const k=(i+w*ht+y)*4;u&&w>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},r=function(c,l,o,f,d,u){const h=Math.cos(o)*f,p=Math.sin(o)*f;if(a(c+h*.5,l+p*.5,f*.56,d,o,0),c+=h,l+=p,u>0){const m=(s()-.5)*.52+(Math.PI/2-o)*.28;for(let g=-1;g<=1;g++){const v=o+m+g*(.48+s()*.6),M=g===0?.75+s()*.12:.55+s()*.24;r(c-g*g*h*.19,l-g*g*p*.19,v,f*M,d*.7,u-1)}}if(u<=2){const m=91+s()*85+.04*l;for(let g=0;g<(u?9:19);g++){const v=s()*6.283,M=Math.sqrt(s())*(u?16:27),w=3+s()*5;a(c+Math.cos(v)*M,l+Math.sin(v)*M,w,w*(.32+.29*s()),v+s()*.8,m*(.6+s()*.76))}}};const i=vn*((n&1)+(n>>1)*ht);r(256,6,1.57+(s()-.5)*.2,115,6,5);for(const c of[-1,1])r(256,56,1.57+c*(.64+.34*s()),85+s()*15,4,4)}return e}function Ko(){io??=Es();const e=new Pt(io,ht,ht);return e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const Xt=new Se(6640192),ro=[6454582,8426309,5467701,6193214,3628611].map(e=>new Se(e)),bn=2*Math.PI,En=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Rn(e,t,s,n,i,a,r,c=0){const{pos:l,rgb:o,norm:f,uv:d,index:u}=e;let h=1021+((i+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*ro.length),g=ro[m],v=m===4&&p()>.32,M=n*(v?3.56:2.83+.85*p()),w=a+bn*p();e.shadows.push({x:t,z:s,r:n,h:M,evergreen:v});function S(b,x,k,_,C,D,A,U,N,O,q){return l.push(t+b,c+x,s+k),f.push(_,C,D),o.push(A.r*U,A.g*U,A.b*U),d.push(N,O,q),l.length/3-1}function y(b){u.push(b,b+1,b+2,b+2,b+3,b)}const j=l.length/3;for(let b=0;b<6;b++){const x=w+b*bn/6,k=Math.cos(x),_=Math.sin(x);S(.074*n*k,0,.074*n*_,k,0,_,Xt,.58,b,0,-1),S(.022*n*k,M*.69,.022*n*_,k,0,_,Xt,.93,b,M*.69,-1);const C=j+b*2,D=j+(b+1)%6*2;u.push(C,C+1,D,C+1,D+1,D)}for(let b=0;b<10;b++){const x=w+2.39996*b,k=Math.cos(x),_=Math.sin(x),C=b/9,D=M*(.245+.21*C),A=v?.72*(1-C)+.075:.72*(1-C)+.13*p(),U=n*Math.sqrt(1-A*A)*(v?.66:.92),N=M*(.7+.31*C+.19*(p()-.5)),O=n*A;if(b<5){const oe=l.length/3;for(let ne=0;ne<3;ne++){const pe=x+bn*ne/3,ve=Math.cos(pe),me=Math.sin(pe);S(n*.044*ve,D,n*.044*me,ve,0,me,Xt,.74,ne,D,-1)}S(k*O*.74,D+(N-D)*.74,_*O*.74,k,0,_,Xt,.78,1,N,-1),u.push(oe,oe+1,oe+3,oe+1,oe+2,oe+3,oe+2,oe,oe+3)}const q=Math.floor(p()*4),Y=(r?.79:1)*(.69+.41*p());y(l.length/3);for(const[oe,ne]of[[-1,0],[1,0],[1,1],[-1,1]]){const pe=k*O*ne-_*U*oe,ve=_*O*ne+k*U*oe,me=(q%2+.5+.496*oe)*.5,V=(Math.floor(q/2)+.004+.992*ne)*.5;S(pe,D+(N-D)*ne,ve,k*.87-_*oe,-.19+ne,_*.87+k*oe,g,Y*(.27+.89*ne+.19*C),me,V,v?1:0)}}}function Bn(e,t,s,n){if(!s.pos.length)return;const i=new ft;for(const[l,o]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(l,new He(o,3));i.setIndex(s.index);const a=new pt({side:Ft,vertexColors:!0}),r=Ko();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=l=>{l.uniforms.seasonTint={value:n},l.uniforms.sprays={value:r},l.uniforms.leafSeason=e.userData.leafSeason,l.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new it(i,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(c)}const Rs={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Bs=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Ns=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function Us(e){const t=e.roadClass==="track",s=Ns.has(e.roadClass),n=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[i,a]=Rs[Bs.get(e.surface)||(n?"loose":"plain")],r=i>=3,c=e.lanes,l=!r&&!s&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,o=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new Se(a);i===0&&!e.surface&&(t||s)&&f.setHex(t?9012346:9737101);const d=r||s||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new Se(8948104);return{paving:f,curb:u,margin:d,info:[i,l,o,s?2:t?1:0]}}function Ls(){const e=[];return{startRoad(t,s){const n=Us(t);return e.push({first:s,info:n.info}),n},bindRoads(t){const s=t.attributes.position.count,n=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:r}=e[i],c=e[i+1]?.first??s;for(let l=a;l<c;l++)n.set(r,l*4)}t.setAttribute("roadInfo",new Po(n,4)),e.length=0}}}const Ts=`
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
`,Vs=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Gs=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Os(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=Vs.filter(o=>o[1].test(t));if(s.length!==1)return;const[n,,i,a,r,c,l]=s[0];return{id:n,shell:i,accent:a,roof:r,stripe:c,signHeight:l,rise:1,...Gs.get(t)}}function ln(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Ws(e,t,s){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[r,c]=e[a],l=e[i][0]-r,o=e[i][1]-c,f=Math.hypot(l,o),d=ln(f);if(d<6||d>=16||Math.abs(l*t+o*s)>=f*.4)continue;const u=Math.sign(l*s-o*t),h=u*((r+l*.5)*t+(c+o*.5)*s)+f*.35;(!n.has(u)||n.get(u).score<h)&&n.set(u,{score:h,i})}return new Set([...n.values()].map(i=>i.i))}const qs=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Xs=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),lo=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Nn=1e-9,$o=e=>e>=17-Nn;function Hs(e,t,s,n,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!$o(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,c=-1/0,l=1/0,o=-1/0;for(const[u,h]of e){const p=u*i+h*a,m=h*i-u*a;r=Math.min(r,p),c=Math.max(c,p),l=Math.min(l,m),o=Math.max(o,m)}const f=c-r,d=o-l;return d>=8-Nn&&n>=f*.85-Nn&&Math.abs(Wn(e))>=1.8*f*d?n:0}function Ks(e,t,s){let n=1/0,i=1/0,a=0,r=1,c=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[M,w]=e[g],S=M-e[v][0],y=w-e[v][1];n=Math.min(n,M),i=Math.min(i,w);const j=Math.hypot(S,y);if(!j||j<a)continue;const b=S<0||S===0&&y<0?-1:1,x=S*b/j,k=y*b/j;(j>a||x>r||x===r&&k>c)&&(a=j,r=x||0,c=k||0)}const l=dt(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=dt(l*23.37),f=Hs(e,s,t,a,r,c),d=s?.residential?5:f?4:s?.floors?1:t<10&&$o(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,u=Math.floor(dt(l*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:Xs[Math.floor(dt(l*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*dt(l*41)),m=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const y of s.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const v=Os(s.sign);if(v)return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,ux:r,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[M,w,S]=lo[g%lo.length];return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:M,accent:w,ux:r,uy:c}}return s?.levels?{kind:d,seed:l,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:c}:{kind:d,seed:l,pitch:p,levels:m,roof:h,shell:qs[d-1][u],ux:r,uy:c,hall:f}}const $s=`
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
`,Ys=`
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
`;function Zs(){const e={value:0},t={value:0},s={value:0},n={value:0},i=c=>{const l=new _o({vertexColors:!0,side:Ft,roughness:c?.98:.8});return l.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",l.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?Ts:$s)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${Ys}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},l},a=i(!0),r=i(!1);return{road:a,wall:r,...Ls(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),s.value=+(c.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function Yo(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,n=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const r=new Gn(i),c=new Fo({map:r,transparent:!0,depthWrite:!1,color:924456}),l=new it(new At(n,n),c);l.position.y=.145,l.rotation.x=-Math.PI/2,l.renderOrder=4,l.userData.siteBackdrop=!0,l.userData.__noGtao=!0;let o="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,M]=p?.dir||[.42,.76,-.35],w=-g/Math.max(v,.26),S=-M/Math.max(v,.26),y=[w.toFixed(2),S.toFixed(2),h,u,m].join("/");if(y!==o){o=y,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/n,0,0,s/n,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:j,H:b,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=w*b,_=S*b;for(let C=0,D=j.length-1;C<j.length;D=C++){const[A,U]=j[D],[N,O]=j[C];(N-A)*_-(O-U)*k<=0||(a.moveTo(A,U),a.lineTo(N,O),a.lineTo(N+k,O+_),a.lineTo(A+k,U+_),a.closePath())}}a.fill();for(const{x:j,z:b,r:x,h:k,evergreen:_}of t){const C=w*k*.66,D=S*k*.66;if(!(Math.abs(j)>n/2+30||Math.abs(b)>n/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(j,b,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!_?.3:1);for(let A=0;A<5;A++){const U=A*2.4+j,N=A?.43*x:0;a.beginPath(),a.arc(j+C*(.83+.09*A)+N*Math.cos(U),b+D*(.83+.09*A)+N*Math.sin(U),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:j,owner:b}of e)if(b?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of j)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}r.needsUpdate=!0}}return{mesh:l,paint:d,refresh(){f&&(o="",d(...f))},dispose(){l.geometry.dispose(),c.dispose(),r.dispose()}}}const Qe=256;let co;function Js(){const e=new Uint8Array(Qe*Qe*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+s()*19,e[n+1]=s()*255,e[n+2]=90+s()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=s()*Qe,a=s()*Qe,r=4+s()*9,c=115+s()*112,l=40+155*s();for(let o=Math.floor(a-r);o<=a+r;o++)for(let f=Math.floor(i-r);f<=i+r;f++){const d=(f-i)/r,u=(o-a)/r,h=d*d+u*u;if(h>.9+s()*.19)continue;const p=4*((o+Qe)%Qe*Qe+(f+Qe)%Qe),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+s()*.25);e[p]=Math.min(255,m),e[p+2]=l}}return e}function Zo(){co??=Js();const e=new Pt(co,Qe,Qe);return e.wrapS=e.wrapT=Vt,e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const fo={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Jo(e,t){const s=new Ge(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(fo[a]||fo.summer),r==="snow"?s.lerp(new Ge(1.6,1.3,1.55),.64):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const n=Zo(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},s}const Qo=1520,et=1024,Rt=et/Qo,yn=new WeakMap;function Qs(e){const t=new Uint8Array(et*et);let s=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*Rt*.5));for(let r=1;r<n.length;r++){let[c,l]=n[r-1],[o,f]=n[r];const d=Math.abs(o-c)<Math.abs(f-l);d&&([c,l]=[l,c],[o,f]=[f,o]),c>o&&([c,l,o,f]=[o,f,c,l]);const u=(o-c)*Rt,h=(f-l)*Rt;if(!(u>0))continue;const p=u*u+h*h;c=c*Rt+(et-1)/2,l=l*Rt+(et-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(et-1,c+u+a+1);for(let v=m;v<=g;v++){const M=l+h*Math.min(1,Math.max(0,(v-c)/u)),w=(a+1)*1.415,S=Math.max(0,Math.ceil(M-w)),y=Math.min(et-1,M+w);for(let j=S;j<=y;j++){if(--s<0)return null;const b=Math.max(0,Math.min(1,((v-c)*u+(j-l)*h)/p)),x=Math.sqrt((v-c-u*b)**2+(j-l-h*b)**2),k=d?v*et+j:j*et+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function ei(e){if(!e?.length)return null;yn.has(e)||yn.set(e,Qs(e));const t=yn.get(e);if(!t)return null;const s=new Pt(t,et,et,Do);return s.generateMipmaps=!0,s.minFilter=gt,s.magFilter=xt,s.needsUpdate=!0,s}function ti(e,{data:t,bearing:s=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),r=s*Math.PI/180,c=Math.cos(r),l=Math.sin(r),o=t?.coverGrid;if(o)for(let f=0;f<i.count;f++){const d=i.getX(f),u=i.getY(f),h=n[0]+d*c+u*l,p=n[1]-d*l+u*c;a[3*f]=Math.round(jt(o,h,p)*255),a[3*f+1]=Math.round(jt(o,h,p,"field")*255),a[3*f+2]=Math.round(jt(o,h,p,"grass")*255)}e.setAttribute("siteCover",new _t(a,3,!0))}function ni(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const i=t.count/n;for(let a=0;a<t.count;a++){const r=Math.floor(a/n),c=a%n,l=t.getZ(a),o=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),M=a+v*n,w=a+v;r+v>=0&&r+v<i&&(h=Math.max(h,(t.getZ(M)-l)/Math.abs(t.getX(M)-o))),c+v>=0&&c+v<n&&(p=Math.max(p,(t.getZ(w)-l)/Math.abs(t.getY(w)-f)))}d+=Math.min(1,h)+Math.min(1,p)}s[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new _t(s,1,!0))}const uo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},ho={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},oi=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,ai=`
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
    vec2 beach=texture2D(siteShore,en/${La}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Ta).toFixed(3)};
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
`;function si(e,{w:t,d:s,grain:n,data:i,geometry:a,shore:r,weather:c="clear",season:l="summer",night:o,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();ni(a);const g=ei(i?.distantRoads),v=Zo(),M=u*Math.PI/180,w=new Float32Array([Math.cos(M),Math.sin(M),...h]),S=k=>{const _=new Se(k);return c==="snow"&&_.lerp(new Se(14937070),.81),c==="rain"&&_.multiplyScalar(.62),o&&_.multiply(new Se(3687519)),{value:_}},[y,j,b,x]=(uo[l]||uo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,_){p.onBeforeCompile.call(this,k,_),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:r||null},siteSand:S(14929832),siteGrid:{value:w},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Tt(t/2,s/2)},siteSunDir:d||{value:new Ge(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:j,siteGrass:b,siteSoil:x,siteHaze:{value:new Se(Lo(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:ho[c]??ho.clear}}),k.vertexShader=oi+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=ai+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const Ct=480,po=32;function ea(e,t){const s=[0];for(let n=t;n<e&&n<=Ct;n+=t)s.push(n);for(let n=Ct+po;n<e&&n<=2080;n+=po)s.push(n);return s.push(e),[...s.slice(1).reverse().map(n=>-n),...s]}function mo(e,t,s,n){if(!e?.length)return null;const i=ea(2112,n),a=i.length,r=new Uint8Array(a*a),c=l=>{let o=0,f=a-1;for(;f-o>1;){const d=o+f>>1;i[d]<=l?o=d:f=d}return o};for(const l of e){const o=Array.from({length:a},()=>[]);for(const f of[l.points,...l.holes||[]]){if(!f?.length)continue;let[d,u]=mt(f.at(-1),s,t);for(const h of f){const[p,m]=mt(h,s,t),g=Math.min(u,m),v=Math.max(u,m),M=w=>u===m?d:d+(p-d)*(w-u)/(m-u);for(let w=c(g),S=c(v);w<=S;w++){const y=i[w];g<=y&&y<v&&o[w].push(M(y));const j=u===m?d:M(Math.max(g,y)),b=u===m?p:M(Math.min(v,i[w+1]));if(Math.max(j,b)<i[0]||Math.min(j,b)>i.at(-1)||g>i.at(-1)||v<i[0])continue;const x=c(Math.min(j,b)),k=c(Math.max(j,b))+1;for(let _=x;_<=k;_++)r[w*a+_]=r[(w+1)*a+_]=1}d=p,u=m}}o.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)i[m]>=f[u-1]&&i[m]<=f[u]&&(r[d*a+m]=1)}})}return(l,o)=>!!r[c(o)*a+c(l)]}function ii(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,s,s);const i=n.getImageData(0,0,s,s).data;return(a,r)=>{const c=Math.floor((a-e.west)*s/(e.east-e.west)),l=Math.floor((e.north-r)*s/(e.north-e.south));if(c<0||c>=s||l<0||l>=s)return!1;const o=4*(c+l*s),f=i[o],d=i[o+1],u=i[o+2];return i[o+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function ri(e,t){const s=new Map,n=r=>Math.floor(r/48);function i(r,c=0,l=!1){if(!r.points?.length)return;let o=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of r.points)o=Math.min(o,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:r,radius:c,road:l};for(let m=n(Math.max(o-h,e[0]-t));m<=n(Math.min(d+h,e[0]+t));m++)for(let g=n(Math.max(f-h,e[1]-t));g<=n(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;s.has(v)||s.set(v,[]),s.get(v).push(p)}}return{add:i,blocked:(r,c)=>s.get(n(r[0])*1e4+n(r[1]))?.some(({item:l,radius:o,road:f})=>Ne(l,r,!f)<(o+c+.65)**2)}}function Un(e,t=fa){const s=new pt({color:e,side:t});return s.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function li(e){const t=Un(16777215),s=t.onBeforeCompile,n=Ko();return t.addEventListener("dispose",()=>n.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:n},e&&(i.uniforms.canopyRange={value:e},i.fragmentShader=`uniform float canopyRange;
`+i.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)").replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.45*metres/canopyRange));
          #endif`)),i.vertexShader=`varying vec4 crownUV;
`+i.vertexShader.replace("#include <project_vertex>",`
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
    `),i.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+i.fragmentShader.replace("#include <color_fragment>",`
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function ci({data:e,terrain:t,level:s,bearing:n=180,offset:i=[0,0],w:a=0,d:r=0,atlas:c,renderer:l,season:o,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||l?.capabilities?.maxTextureSize<1024)return null;const u=d>0||l?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(z=>z.kind==="wood"&&z.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=s?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:w,blocked:S}=ri(i,M?1800:601);for(const z of v)w(z);for(const z of[...m,...e.distantBeach||[],...t?.coast||[]])(!z.kind||z.kind==="water"||z.kind==="beach"||z.ocean)&&w(z,3);for(const z of p)w(z,(z.width||5)/2,!0);const y=z=>mt(z,n,i),j=([z,T])=>Math.hypot(z-i[0],T-i[1]),b=(z,T,$=600)=>{if(j(z)<140+T||j(z)>$-T||qn(e,z)||S(z,T))return;const[B,W]=y(z);if(Math.abs(B)<a/2+T+15&&Math.abs(W)<r/2+T+15)return;const ee=s?.(B,W)??0;if(Number.isFinite(ee))return[B,ee,W]},x=new Dt,k=[],_=[],C=[],D=[],A=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,r/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let U=419;const N=()=>(U=U*16807%2147483647)/2147483647,O=ii(c?.far),q=o==="winter"?[6446930,5265740,5526856]:o==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],Y=u?245:680,oe=(z,T)=>jt(e.coverGrid,z,T)>.52||O?.(z,T)||Math.max(Math.abs(z),Math.abs(T))<225&&g.some($=>Ne($,[z,T],!0)===0);function ne(z){if(A.length>=Y)return;const T=2.05+N()*1.9,$=b(z,T);if(!$||A.some(Z=>(z[0]-Z[0])**2+(z[1]-Z[1])**2<9))return;A.push(z);const[B,W,ee]=$,E=T*(2.3+N()*1.45),L=N()*Math.PI*2,P=new Se(q[Math.floor(N()*q.length)]).multiplyScalar(.8+N()*.34);k.push([B,W+E*.52,ee,T*2,E,1,L,P]),_.push([B,W+E*.17-.3,ee,.2,E*.35+.6,.2,L,5327169])}if(M&&(O||e.coverGrid?.length)){const z=u?72:144;for(let T=0;T<z;T++){const $=T*2*Math.PI/z,B=Math.cos($),W=Math.sin($);let ee=-1/0,E;for(let P=210;P<1740;P+=u?80:48){const Z=[i[0]+P*B,i[1]+P*W];if(!oe(...Z))continue;const H=b(Z,6,1800);if(!H)continue;const J=(H[1]+10)/P;J>ee&&(ee=J,E=Z)}if(!E)continue;const L=u?3:4;for(let P=0;P<L;P++){const Z=(P-(L-1)/2)*8,H=N()*9-4.5,J=[E[0]-W*Z+B*H,E[1]+B*Z+W*H];if(!oe(...J))continue;const te=b(J,6,1800);if(!te)continue;const[F,R,K]=te,X=11+N()*10,Q=new Se(q[Math.floor(N()*q.length)]).multiplyScalar(.72+N()*.32);k.push([F,R+X*.45,K,9+N()*3,X,1,0,Q]),A.push(J)}}}const pe=A.length;if(O||g.length||e.coverGrid?.length)for(let z=0;z<2300&&A.length<Y;z++){const T=z*2.39996323,$=145+450*N(),B=i[0]+$*Math.cos(T),W=i[1]+$*Math.sin(T);if(!oe(B,W))continue;const ee=3+Math.floor(7*N());for(let E=0;E<ee;E++){const L=B+N()*34-17,P=W+N()*24-12;oe(L,P)&&ne([L,P])}}for(const z of p){if(D.length>=(u?28:70))break;const T=z.width||5;if(z.bridge||z.tunnel||["motorway","trunk","path"].includes(z.roadClass)||T<3||T>17||!z.points?.length)continue;let $=18+N()*16;for(let B=1;B<z.points.length;B++){const[W,ee]=z.points[B-1],E=z.points[B][0]-W,L=z.points[B][1]-ee,P=Math.hypot(E,L);if(P>0&&P<3e3){for(;$<P&&!(D.length>=(u?28:70));$+=37+N()*8){const Z=T/2+2.35,H=[W+($*E-Z*L)/P,ee+($*L+Z*E)/P],J=b(H,1.23);if(!J||D.some(Q=>Math.hypot(Q[0]-H[0],Q[1]-H[1])<28))continue;D.push(H);const[te,F,R]=J,K=10+N()*1.8,X=Math.PI/2-Math.atan2(L,E)-n*Math.PI/180;C.push([te,F+K*.5-.35,R,.34,K+.7,.34,X,7960171]),_.push([te,F+K-.6,R,2.3,.22,.22,X,5262920])}$-=P}}}function ve(z,T){z.name=T,z.userData.siteBackdrop=z.userData.__noGtao=!0,z.onBeforeRender=($,B,W)=>{z.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=56?0:1/0)},x.add(z)}function me(z,T,$,B=Un(16777215)){const W=new St(T,B,z.length),ee=new On,E=new Se;z.forEach(([L,P,Z,H,J,te,F,R],K)=>{ee.position.set(L,P,Z),ee.scale.set(H,J,te),ee.rotation.y=F,ee.updateMatrix(),W.setMatrixAt(K,ee.matrix),W.setColorAt(K,E.set(R))}),ve(W,$)}const V={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&me(k,new At,"원경 수관",li(M?V[f]??V.clear:0)),C.length&&me(C,new Fn(.5,.5,16),"원경 전주 몸통"),_.length&&me(_,new Pn,"원경 줄기와 전주");const ce=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),ge=[];for(const z of v){if(ge.length>(u?3500:9600))break;if(ce.has(z)||!(z.height>0&&z.height<=650)||!z.points?.length||z.points.some(ee=>j(ee)<140||j(ee)>600))continue;const T=Ot(z,y,96);if(!T)continue;const $=T.rings.flat(),B=$.map(([ee,E])=>s?.(ee,E)??0),W=B.reduce((ee,E)=>ee+E,0)/B.length+Number(z.height);if(!(!Number.isFinite(W)||Math.max(...B)>=W)){for(const ee of T.faces)for(const E of ee)ge.push($[E][0],W,$[E][1]);for(const ee of T.rings)for(let E=0;E<ee.length;E++){const[L,P]=ee[E],[Z,H]=ee.at(E-1),J=Math.min(s?.(L,P)??0,s?.(Z,H)??0)-.5;ge.push(L,J,P,L,W,P,Z,W,H,L,J,P,Z,W,H,Z,J,H)}ce.add(z)}}if(ge.length){const z=new ft;z.setAttribute("position",new He(ge,3)),z.computeVertexNormals(),ve(new it(z,Un(10328718,Ft)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:A.length,poles:D.length,ridgeTrees:pe},{group:x,dispose(){x.removeFromParent();for(const z of x.children)z.dispose?.(),z.geometry.dispose(),z.material.dispose();x.clear()}}):null}function fi(e,t,s){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let r,c;const l={minimum:-1/0,ground:0};return(o,f)=>{if(o===r&&f===c||(r=o,c=f,l.minimum=-1/0,l.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(f)))return l;const d=o<0?-1:1,u=f<0?-1:1;let h=n-(o<0?1:0),p=i-(f<0?1:0),m=0;function g(v,M){l.minimum=Math.max(l.minimum,(M-.2)/v+1.7),v===1&&(l.ground=M)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const v=o===0?1/0:e[o>0?h+1:h]/o,M=f===0?1/0:t[f>0?p+1:p]/f,w=Math.min(v,M,1),S=e[h+1]-e[h],y=t[p+1]-t[p],j=h*a+p,b=s.getZ(j),x=s.getZ(j+a+1),k=o/S-f/y;if(k!==0){const A=(e[h]/S-t[p]/y)/k;A>m&&A<w&&g(A,b+(x-b)*(o*A-e[h])/S)}const _=(o*w-e[h])/S,C=(f*w-t[p])/y,D=s.getZ(j+(_>C?a:1));if(g(w,b*(1-Math.max(_,C))+D*Math.abs(_-C)+x*Math.min(_,C)),w===1)break;v<=M&&(h+=d),M<=v&&(p+=u),m=w}return l}}const Fe=16,Bt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function ui({terrain:e,bearing:t=180,offset:s=[0,0],w:n,d:i,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...s);if(!Number.isFinite(c))return null;const l=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let j=1/0,b=1/0,x=-1/0,k=-1/0;for(const[_,C]of y.points)j=Math.min(j,_),x=Math.max(x,_),k=Math.max(k,C),b=Math.min(b,C);return{a:y,l:j-44,b:b-44,r:x+44,t:k+44}}),o=t*Math.PI/180,f=Math.cos(o),d=Math.sin(o),u=r?Ct/Fe:16,h=2*u+1,p=new Float32Array(h*h),m=r?mo(e.coast,s,t,Fe):null,g=r&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,v=mo(g,s,t,Fe);let M=0;function w(y,j){const b=Math.hypot(y,j);if(b>=2064||m?.(y,j))return 0;const x=s[0]-y*f-j*d,k=s[1]+y*d-j*f,_=Math.max(Math.abs(y)-n/2,Math.abs(j)-i/2);let C=Bt((_-Fe)/32);if(r&&(C*=Bt((2064-b)/220)),v?.(y,j)&&(C*=.12),r||(C*=Bt((243-b)/55)*Bt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!C)return 0;for(const{a:O,l:q,b:Y,r:oe,t:ne}of l){if(x<q||x>oe||k<Y||k>ne)continue;const pe=Math.sqrt(Ne(O,[x,k],!0));if(C=Math.min(C,Bt((pe-23)/21)),C===0)break}if(!C)return 0;const D=b>2e3?2e3/b:1,A=s[0]+(x-s[0])*D,U=s[1]+(k-s[1])*D,N=e.edgeWeight?.(A,U)??1;return N?((e.surfaceElevation??e.elevation)(A,U)-c)*N*C:0}for(let y=-u;y<=u;y++)for(let j=-u;j<=u;j++){const b=w(y*Fe,j*Fe);if(!Number.isFinite(b))return null;p[(y+u)*h+j+u]=b,M=Math.max(M,Math.abs(b))}if(!r&&M<.25)return null;function S(y,j){if(r&&Math.max(Math.abs(y),Math.abs(j))>=Ct){const U=w(y,j);return Number.isFinite(U)?U:0}const b=y/Fe+u,x=j/Fe+u,k=Math.floor(b),_=Math.floor(x);if(k<0||k>=h-1||_<0||_>=h-1)return 0;const C=b-k,D=x-_,A=k*h+_;return(1-Math.max(C,D))*p[A]+Math.min(C,D)*p[A+h+1]+(C>D?(C-D)*p[A+h]:(D-C)*p[A+1])}return r&&(S.connected=!0),S}function di(e,t,s,n,i){let a=Math.min(e(t,s),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(n),Math.abs(i))>=Ct&&(a=Math.min(a,e((t+n)/2,(s+i)/2)));for(let r=0;r<3;r++){const c=r===0?t:r===1?s:t-s,l=r===0?n:r===1?i:n-i,o=Math.max(c,l);for(let f=(Math.floor(Math.min(c,l)/Fe)+1)*Fe;f<o;f+=Fe){const d=(f-c)/(l-c);a=Math.min(a,e(t+(n-t)*d,s+(i-s)*d))}}return a}function Ln(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([l])=>l!=="normal"),n=s.map(()=>[]),i=e.attributes.position,a=l=>s.flatMap(([,o])=>Array.from(o.array.subarray(l*o.itemSize,(l+1)*o.itemSize))),r=l=>{let o=0;for(let f=0;f<s.length;f++){const d=s[f][1].itemSize;for(let u=0;u<d;u++,o++)n[f].push(o===1?l[o]+t(l[0],l[2]):l[o])}};function c(l,o){if(o===3){for(let M=2;M<l.length;M++)r(l[0]),r(l[M-1]),r(l[M]);return}const f=M=>o===0?M[0]:o===1?M[2]:M[0]-M[2];let d=1/0,u=-1/0;for(const M of l)d=Math.min(d,f(M)),u=Math.max(u,f(M));const h=Math.round((d+u)/(2*Fe))*Fe;if(h<=d+1e-5||h>=u-1e-5)return c(l,o+1);const p=[],m=[];let g=l.at(-1),v=f(g)-h;for(const M of l){const w=f(M)-h;if(v*w<0){const S=v/(v-w),y=g.map((j,b)=>j+(M[b]-j)*S);p.push(y),m.push(y)}w<=0&&p.push(M),w>=0&&m.push(M),g=M,v=w}p.length>=3&&c(p,o),m.length>=3&&c(m,o)}for(let l=0;l<i.count;l+=3)c([a(l),a(l+1),a(l+2)],0);s.forEach(([l,o],f)=>e.setAttribute(l,new _t(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function hi(e){const t=e.attributes.position.array,s=e.index.array,n=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],c=3*s[a+1],l=3*s[a+2],o=t[l]-t[c],f=t[l+1]-t[c+1],d=t[l+2]-t[c+2],u=t[r]-t[c],h=t[r+1]-t[c+1],p=t[r+2]-t[c+2],m=f*p-d*h,g=d*u-o*p,v=o*h-f*u;for(let M=a;M<a+3;M++){const w=3*s[M];n[w]+=m,n[w+1]+=g,n[w+2]+=v}}for(let a=0;a<n.length;a+=3){const r=n[a],c=n[a+1],l=n[a+2],o=1/(Math.sqrt(r*r+c*c+l*l)||1);n[a]=r*o,n[a+1]=c*o,n[a+2]=l*o}const i=new _t(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Kn(e,t,s=!1,n=!1){const{width:i,height:a}=e.parameters,r=t.connected?Ct/Fe:16,c=v=>{if(t.connected)return ea(n?Math.max(v/2,2112):v/2,Fe);const M=[-v/2];for(let w=-r;w<=r;w++)Math.abs(w*Fe)<v/2&&M.push(w*Fe);return M.push(v/2),M},l=c(i),o=c(a),f=[],d=[],u=[],h=o.length;function p(v,M){const w=s?v:-v,S=-M,y=f.length/3;return f.push(w,S,t(v,M)),d.push(w/i+.5,S/a+.5),y}for(const v of l)for(const M of o)p(v,M);function m(v,M,w){s?u.push(v,w,M):u.push(v,M,w)}for(let v=0;v<l.length-1;v++)for(let M=0;M<h-1;M++){const w=v*h+M,S=w+h,y=w+h+1,j=w+1,b=l[v],x=o[M],k=l[v+1],_=o[M+1];if(k-b===Fe&&_-x===Fe||Math.max(Math.abs(b),Math.abs(x),Math.abs(k),Math.abs(_))>r*Fe){m(w,S,y),m(w,y,j);continue}const C=Fe*(Math.floor(b/Fe)-Math.floor(x/Fe));if(b-_>=C||k-x<=C){m(w,S,y),m(w,y,j);continue}const D=[[w,b,x],[S,k,x],[y,k,_],[j,b,_]],A=[],U=[];for(let N=0;N<4;N++){const[O,q,Y]=D[N],[,oe,ne]=D[(N+1)%4],pe=q-Y-C,ve=oe-ne-C;if(pe>=0&&A.push(O),pe<=0&&U.push(O),pe*ve<0){const me=p(q+(oe-q)*pe/(pe-ve),Y+(ne-Y)*pe/(pe-ve));A.push(me),U.push(me)}}for(const N of[A,U])for(let O=2;O<N.length;O++)m(N[0],N[O-1],N[O])}const g=new ft;return g.setAttribute("position",new He(f,3)),g.setAttribute("uv",new He(d,2)),g.setIndex(u),hi(g),g.parameters={...e.parameters},n&&!s&&(g.orbitSurface=fi(l,o,g.attributes.position)),g}function pi(e,t,s){if(!t)return;const n=new Map;function i(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const c=r.geometry,l=Kn(c,t,!1,!!r.userData.reviewGround);let o;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&(ti(l,s),o=si(r,{...s,geometry:l})),n.set(r,{original:c,placed:l,reset:o}),r.geometry=l}const a=r=>i(r.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:c,placed:l,reset:o}]of n)o?.(),r.geometry===l&&(r.geometry=c),l.dispose();n.clear()}}function go(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const n=s.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,r)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),l=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(c>=0&&l>=0&&c<t&&l<t))return null;const o=4*(c+l*t),f=i[o],d=i[o+1],u=i[o+2];return i[o+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{s.width=s.height=0}}const tn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),wn=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(tn),yt=135;function mi({data:e,terrain:t,level:s,bearing:n=180,offset:i=[0,0],w:a,d:r,atlas:c,renderer:l,season:o,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&r>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=la(p),g=l?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,M=v?38:90,w=v?6:12,S=v?28:64,y=F=>mt(F,n,i),j=s||f?.level||(()=>0),b=e.full||e,x=(e.roads||[]).filter(tn),{visual:k}=Ho({...e,roads:x,full:e.full&&{...b,roads:b.roads||x}}),_=Wo(k,y,a,r,i),C=wn(b.buildings,e.buildings,e.extra),D=wn(b.land,e.land,e.distantBeach),A=D.filter(F=>F.kind==="wood"),U=D.filter(F=>F.kind==="field"),N=[],O=[],q=[],Y=[],oe=[];function ne(F,R=0,K=!0,X=!1){let Q=1/0,fe=-1/0,se=1/0,le=-1/0;for(const[xe,Me]of F.points)Q=Math.min(Q,xe),fe=Math.max(fe,xe),se=Math.min(se,Me),le=Math.max(le,Me);const[re,ye]=i;re<Q-yt-R||re>fe+yt+R||ye<se-yt-R||ye>le+yt+R||N.push({row:F,l:Q-R,r:fe+R,b:se-R,t:le+R,pad:R,closed:K,fence:X})}for(const F of[...C,...(e.distantBuildings||[]).filter(tn)])ne(F,.45);for(const F of[...D,...(t?.coast||[]).filter(tn)])(!F.kind||F.ocean||["water","beach"].includes(F.kind))&&ne(F,1);for(const F of wn(b.roads,k.roads,e.distantRoads))ne(F,(F.width||5)/2+.45,!1);for(const F of _)ne({points:[F.a,F.b]},F.width/2+.22,!1,F.kind==="fence");for(const F of e.gates||[])ne({points:[F]},2.5,!1);for(const F of e.gaps||[])ne({points:[[F.west,F.north],[F.east,F.north],[F.east,F.south],[F.west,F.south]]});f?.group?.traverse?.(F=>{for(const R of F.userData.treeShadows||[])O.push(R)});function pe(F,R,K=!1){const[X,Q]=F,[fe,se]=y(F);if(Math.hypot(fe,se)+R>yt||Math.max(Math.abs(X),Math.abs(Q))+R>nt||Math.abs(fe)<a/2+15+R&&Math.abs(se)<r/2+15+R)return;for(const re of N){if(X+R<re.l||X-R>re.r||Q+R<re.b||Q-R>re.t||K&&re.fence)continue;if((re.row.points.length===1?(X-re.row.points[0][0])**2+(Q-re.row.points[0][1])**2:Ne(re.row,F,re.closed))<=(re.pad+R)**2)return}if(O.some(re=>(re.x-fe)**2+(re.z-se)**2<(re.r+R+.28)**2))return;const le=j(fe,se);if(Number.isFinite(le)){for(const[re,ye]of[[R,0],[0,R],[-R,0],[0,-R]]){const xe=j(fe+re,se+ye);if(!Number.isFinite(xe)||Math.abs(xe-le)>R*.65+.1)return}return{x:fe,y:le,z:se,r:R}}}let ve=0;for(const F of _){if(F.kind!=="fence"||ve>=S)continue;const[R,K]=F.a,X=F.b[0]-R,Q=F.b[1]-K,fe=Math.hypot(X,Q),se=Math.ceil(fe/2.5);for(let le=0;le<=se&&ve<S;le++){const re=pe([R+X*le/se,K+Q*le/se],.12,!0);if(!re)continue;const{x:ye,y:xe,z:Me}=re;O.push(re),ve++,Y.push([ye,xe+.56,Me,.105,1.62,.105,0,6909545],[ye,xe+1.4,Me,.14,.07,.14,0,9738644])}}const me=(F,R)=>F[0]-R[0]||F[1]-R[1],V=k.roads.filter(F=>F.points.length>=2).map(F=>{const R=[];for(const K of F.points){const X=R.at(-1),Q=R.at(-2);if(!(X&&!me(X,K))){if(Q){const fe=X[0]-Q[0],se=X[1]-Q[1],le=K[0]-X[0],re=K[1]-X[1];fe*le+se*re>0&&Math.abs(fe*re-se*le)<1e-7&&Math.hypot(fe+le,se+re)<2e3&&R.pop()}R.push(K)}}return R.length===1&&R.push(R[0]),me(R[0],R.at(-1))>0&&R.reverse(),{...F,points:R}}).sort((F,R)=>me(F.points[0],R.points[0])||me(F.points.at(-1),R.points.at(-1))||F.width-R.width);for(const F of V){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!["minor","service","tertiary","secondary"].includes(F.roadClass)||!(F.width>=2&&F.width<=14)||q.length>=w)continue;let R=14;for(let K=1;K<F.points.length&&q.length<w;K++){const[X,Q]=F.points[K-1],fe=F.points[K][0]-X,se=F.points[K][1]-Q,le=Math.hypot(fe,se);if(le>0&&le<2e3){for(;R<le&&q.length<w;R+=34)if(!(R<4||R>le-4))for(const re of[1,-1]){const ye=re*(F.width/2+4.6),xe=pe([X+(R*fe-ye*se)/le,Q+(R*se+ye*fe)/le],1.24);if(!xe||q.some(Ee=>Math.hypot(Ee.x-xe.x,Ee.z-xe.z)<23))continue;const{x:Me,y:Ae,z:we}=xe,Pe=8.65+.36*Math.sin(Me+we),Ie=-Math.atan2(se,fe)-n*Math.PI/180+Math.PI/2;O.push(xe),q.push(xe),Y.push([Me,Ae+Pe/2-.3,we,.21,Pe+.6,.21,0,10328462,!0],[Me,Ae+Pe-.43,we,2.15,.13,.13,Ie,7169886]);for(const Ee of[-.91,-.49,.49,.91])Y.push([Me+Math.cos(Ie)*Ee,Ae+Pe-.25,we-Math.sin(Ie)*Ee,.11,.24,.11,0,7831413]);break}R-=le}}}const ce=go(c?.near),ge=go(c?.far),z=(F,R)=>ce?.(F,R)??ge?.(F,R),T=(F,R)=>F.some(K=>Ne(K,R,!0)===0);let $=13791;const B=()=>($=$*16807%2147483647)/2147483647;function W(F,R){if(!(jt(e.coverGrid,...F,"field")>.4||U.some(K=>Ne(K,F,!0)<=R*R)))return pe(F,R)}function ee(F){O.push(F);const{x:R,y:K,z:X,r:Q}=F;oe.push([R,K-.15,X,Q,.48+Q*(.55+.5*B()),Q*(.72+.28*B()),B()*6.283,new Se(.78+.42*B(),.8+.32*B(),.76+.38*B())])}const E=[];for(const F of V){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!(F.width>=2&&F.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(F.roadClass))continue;const R=[];let K=6;for(let X=1;X<F.points.length;X++){const[Q,fe]=F.points[X-1],se=F.points[X][0]-Q,le=F.points[X][1]-fe,re=Math.hypot(se,le);if(re>0&&re<2e3){for(;K<re;K+=11){const ye=K;for(const xe of[-1,1]){const Me=xe*(F.width/2+3.1),Ae=[Q+(ye*se-Me*le)/re,fe+(ye*le+Me*se)/re],we=Math.hypot(Ae[0]-i[0],Ae[1]-i[1]);we<yt&&R.push({p:Ae,dist:we})}}K-=re}}R.sort((X,Q)=>X.dist-Q.dist||me(X.p,Q.p)),R.forEach((X,Q)=>E.push({...X,rank:Q}))}for(const{p:F}of E.sort((R,K)=>R.rank-K.rank||R.dist-K.dist||me(R.p,K.p))){if(oe.length>=(v?16:32))break;if(T(U,F))continue;const R=W(F,1.32+B()*1.15);!R||oe.some(([K,,X])=>Math.hypot(R.x-K,R.z-X)<8)||ee(R)}const L=oe.length;if(ce||ge||A.length||e.coverGrid?.length)for(let F=0;F<(v?380:760)&&oe.length<M;F++){const R=F*2.399963,K=16+116*Math.sqrt(B()),X=i[0]+K*Math.cos(R),Q=i[1]+K*Math.sin(R),fe=[X,Q];if(jt(e.coverGrid,X,Q)<.55&&!T(A,fe)&&(!z(X,Q)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,re])=>z(X+le,Q+re)).length<3))continue;const se=W(fe,1.25+2.42*B());se&&ee(se)}if(!oe.length&&!Y.length)return null;const P=new Dt,Z=new On,H=new Se;P.name="근경 식생·도로변 시설",P.userData.siteBackdrop=!0,P.userData.counts={trees:oe.length,roadside:L,poles:q.length,posts:ve},P.position.set(a/2,0,r/2),P.scale.x=-1;function J(F,R,K,X){const Q=new St(R,K,X.length);Q.name=F,Q.receiveShadow=!0,Q.userData.siteBackdrop=Q.userData.__noGtao=!0,X.forEach(([fe,se,le,re,ye,xe,Me,Ae],we)=>{Z.position.set(fe,se,le),Z.scale.set(re,ye,xe),Z.rotation.y=Me,Z.updateMatrix(),Q.setMatrixAt(we,Z.matrix),Q.setColorAt(we,H.set(Ae))}),R.morphAttributes.position&&(X.forEach((fe,se)=>Q.setMorphAt(se,{morphTargetInfluences:[fe[8]?1:0]})),Q.morphTexture.needsUpdate=!0),P.add(Q)}Y.length&&J("도로변 전주·울타리 기둥",gs(Y),new pt,Y);let te;if(oe.length){const F=Jo(P,null);P.userData.applySeason({season:o});const R=[];for(let K=0;K<2&&K<oe.length;K++){const X=En();Rn(X,0,0,.68,K?2:89,0,!1);for(let le=0;le<(K?4:6);le++){const re=le*2.4+K,ye=.38+.13*Math.sin(5*le+K),xe=X.pos.length;Rn(X,0,0,ye,21+le*3,re,!1,1.04+.23*Math.cos(le*3+K));for(let Me=xe;Me<X.pos.length;Me+=3){const Ae=Math.min(1,Math.max(0,(X.pos[Me+1]-1.1)*1.6))*(.97-ye);X.pos[Me]+=Ae*Math.cos(re),X.pos[Me+2]+=Ae*Math.sin(re)}}let Q=0;for(let le=1;le<X.pos.length;le+=3)Q=Math.max(Q,X.pos[le]);const fe=oe.filter((le,re)=>re%2===K);for(const[le,,re,ye,xe]of fe)R.push({x:le,z:re,r:ye,h:Q*xe});Bn(P,"근경 수목",X,F);const se=P.children.at(-1);P.remove(se),J(se.name,se.geometry,se.material,fe)}if(delete P.userData.treeShadows,l?.domElement&&(te=Yo([],R)),te){if(s){const K=te.mesh.geometry;te.mesh.geometry=Kn(K,s,!0),K.dispose()}te.mesh.name="근경 수목 그림자",te.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,o),P.add(te.mesh)}}return{group:P,dispose(){P.removeFromParent(),te&&(P.remove(te.mesh),te.dispose(),te=null);for(const F of P.children)F.dispose(),F.geometry.dispose(),F.material.dispose();P.clear()}}}const gi=["asphalt","concrete","soil","gravel","grass"];function xi(e,t,s){return t>e*.96&&t>s*1.095&&t>45?4:e>s*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function vi(e,t,s,n){return n<2048||s&&Math.min(e,t)<640?1024:2048}function bi(e){const t=document.createElement("canvas");t.width=t.height=32;const s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(e.near.texture.image,0,0,32,32);const n=s.getImageData(0,0,32,32).data,i=[0,0,0,0,0];for(let a=0;a<n.length;a+=4)i[xi(...n.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,r)=>i[r]-i[a]).slice(0,2)]}async function yi(e,t,s,n){const i="./ground-pbr/"+e+"/"+gi[t]+"-"+s+".webp",a=await fetch(i,{mode:"same-origin",credentials:"omit",signal:n});if(!a.ok)throw Error("material");const r=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(n.aborted||r.width!==e||r.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const l=c.getContext("2d",{willReadFrequently:!0});return l.drawImage(r,0,0),l.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{r.close()}}async function wi(e,t,s,n,i){const a=e*e*4,r=new Uint8Array(a*t.length);for(const[l,o]of t.entries())r.set(await yi(e,o,s,n),l*a);const c=new ua(r,e,e,t.length);return c.wrapS=c.wrapT=Vt,c.generateMipmaps=!0,c.minFilter=gt,c.magFilter=xt,c.anisotropy=i,s==="color"&&(c.colorSpace=un),c.needsUpdate=!0,c}function Mi(e,t,s,n){const i=e.domElement,a=new AbortController,{signal:r}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ge},scanReady:{value:0},scanLight:{value:new Ge(...n.dir).normalize()}};let l=!1,o=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=bi(t),h=e.capabilities.getMaxAnisotropy(),p=vi(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>wi(p,u,g,r,h)));if(o||r.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,i.dataset.groundDetail=String(p),s()}catch{o||(i.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){l||o||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(l=!0,i.dataset.groundDetail="loading",f())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),l&&delete i.dataset.groundDetail}}}const ki=`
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
`;async function Si(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},n]=await Promise.all([ca(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:r,height:c,type:l}=new s().parse(i);if(r!==1024||c!==512||a.length!==4*r*c)return null;const o=new Pt(a,r,c,da,l);return o.colorSpace=ha,o.wrapS=Vt,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=gt,o.magFilter=xt,o.needsUpdate=!0,new Gt({side:Io,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Se},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function xo(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function zi({skyScene:e,renderer:t,wake:s}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,r=null,c=null,l=null,o=null,f,d=!1;function u(){a++,r&&n.material===c&&(n.material=r),r=null}function h(){i?.dataset?.aerial!=="active"&&u()}i?.addEventListener?.("neo-aerial",h);function p(){if(!l){const v=o=new AbortController;f=setTimeout(()=>v.abort(),12e3),l=Si(v.signal).then(M=>M&&(d||v.signal.aborted)?(M.uniforms.skyHDR.value.dispose(),M.dispose(),null):c=M).catch(()=>null).finally(()=>clearTimeout(f))}return l}async function m(v,M=v){const w=r?.uniforms??n?.material?.uniforms,S=w?.night?.value||(w?.cover?.value??0)>.5;if(d||S||!n||i?.dataset?.aerial!=="active"||!xo(v,M))return u(),!1;const y=++a,j=n.material,b=c||await p();if(!b||d||y!==a||i.dataset.aerial!=="active"||n.material!==j||!xo(v,M))return!1;j!==b&&(r=j);const x=b.uniforms;return x.horizon.value.copy(r.uniforms?.horizon?.value??new Se(12374749)),x.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),x.targetAlt.value=v.alt*Math.PI/180,n.material=b,s?.(),!0}function g(){d||(d=!0,u(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=l=o=null)}return{show:m,pause:u,dispose:g}}const vo=[60,80],Tn=`smoothstep(${vo[0]}.,${vo[1]}.,length(blendView))`,Mn=new WeakMap;function ta(e){return Mn.has(e)||Mn.set(e,{value:0}),Mn.get(e)}function bo(e,t=0){ta(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ji(e,t,s,n,i){const a=new Map;function r(l){const o=t?.__neoTexCache?.near,f=l?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!l.userData.siteBackdrop||a.has(l))return;const d=f.clone(),u=l.geometry.parameters,h=l.position,p=({position:m})=>new Ge((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(n?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ta(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(m.uniforms.yardKey={value:p(i[0])},m.uniforms.yardFill={value:p(i[1])},m.uniforms.yardRatio={value:new Tt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Tn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},l.material=d,a.set(l,()=>{l.material===d&&(l.material=f),d.dispose()})}for(const l of e.children)r(l);const c=l=>r(l.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const l of a.values())l();a.clear()}}const Vn=Math.PI/180,Ai=2*Math.PI*6378137,Ci=Math.atan(Math.sinh(Math.PI))/Vn,Pi=19,Fi=(e,t)=>(e%t+t)%t,st=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function _i(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Di(e,t,s){const{c:n,s:i}=e;return[-t*n+s*i,-t*i-s*n]}function na(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Ii(e,t){return na(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function oa(e,t,[s,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,n],[s+i,n],[s+i,n+i],[s,n+i]]}}function yo(e,t,s,n,i){const{x:a,y:r,n:c,step:l}=_i(e,t),o=n/l,f=Math.floor(a-o),d=Math.ceil(a+o),u=Math.max(0,Math.floor(r-o)),h=Math.min(c,Math.ceil(r+o)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>i)return null;const g=(w,S)=>Di(e,(w-a)*l,(r-S)*l),v=[];for(let w=u;w<h;w++)for(let S=f;S<d;S++){const y={z:t,x:Fi(S,c),y:w},j=[g(S,w),g(S+1,w),g(S+1,w+1),g(S,w+1)];v.push(oa({tile:y,col:S-f,row:w-u,inner:s,outer:n,corners:j},y,[0,0,1]))}const M={z:t,columns:p,rows:m,metresPerTile:l,west:(f-a)*l,north:(r-u)*l,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:M}}function Ei(e={}){const{origin:t,offset:s=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:r=16,maxTiles:c=74}=e||{},{longitude:l,latitude:o}=t||{};if(!Array.isArray(s)||s.length!==2||![l,o,n,i,a,...s].every(Number.isFinite)||Math.abs(l)>180||Math.abs(o)>Ci||!(i>0&&a>i)||![16,17].includes(r)||!Number.isSafeInteger(c)||c<0)return st("invalid");const f=o*Vn,d=n%360*Vn,u=Ai*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(l+180)/360+s[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-s[1]/u};if(Math.abs(s[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return st("extent");const p=yo(h,Pi,0,i,c);if(!p)return st("budget");const m=p.cells;for(let g=r;g>=16;g--){const v=yo(h,g,i,a,c-m.length);if(!v)continue;const M=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:m,far:M,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...M].map(w=>w.tile)}}return st("budget")}function Ri(e,t){if(e?.mode!=="aerial")return st(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return st("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const r=n[a],c=s[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return st("missing");if(!na(r.tile,c.tile))return st("mismatch");const l=Ii(r.tile,c.source);if(!l)return st("mismatch");i.push(oa(r,c.source,l))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Bi(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Ni({z:e,x:t,y:s}){const n=Bi(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const wt=({z:e,x:t,y:s})=>[e,s,t].join("/"),wo=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function hn(e){try{e?.close()}catch{return!1}}async function Ui(e,t,s,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await i.blob();if(n.aborted||!(r?.size>=4096))return null;const c=await s(r,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(hn(c),null):c}function Li(e,t,s){return new Promise(n=>{const i=new AbortController;let a=!1;function r(o){if(a){hn(o);return}a=!0,clearTimeout(l),s.delete(c),n(o)}function c(){r(null),i.abort()}const l=setTimeout(c,t.timeoutMs);s.add(c),Ui(e,t.fetchImpl,t.decode,i.signal).then(r,()=>r(null))})}function Ti(e,t,s){s.users++;const n=e.z!==t.z,i=s.image.width/(n?2:1),a=s.image.height/(n?2:1);let r=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(hn(s.image),s.image=null))}}}function Vi({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:n},r=new Set;let c=0;function l(){for(;c<i&&r.size;){const u=r.values().next().value;r.delete(u),u()}}function o(u,h){return new Promise((p,m)=>{function g(){r.delete(v),p(null)}function v(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,l()})}r.add(v),h.add(g),l()})}async function f(u,{signal:h}={}){const p=Array.from(u,Ni),m=new Set,g=new Map,v=()=>{for(const y of m)y();m.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function w(y,j){if(!e||!t||h?.aborted)return null;let b;try{b=e({...y,path:wt(y)})}catch{return null}if(!b)return null;for(let x=0;x<j&&!h?.aborted;x++){const k=await Li(b,a,m);if(k)return{image:k,users:0}}return null}async function S(y,j){const b=[];for(const _ of y){const C=wt(_);g.has(C)||(g.set(C,null),b.push(_))}let x=0;async function k(){for(;x<b.length&&!h?.aborted;){const _=b[x++],C=await o(()=>w(_,j),m);g.set(wt(_),C)}}await Promise.all(Array.from({length:Math.min(i,b.length)},k)),M()}M(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const y=p.filter(b=>b.z>0&&!g.get(wt(b)));y.length&&await S(y.map(wo),1),M();const j=p.map(b=>{const x=g.get(wt(b))||!b.z?b:wo(b),k=g.get(wt(x));return k?Ti(b,x,k):null});return{tiles:j,release(){for(const b of j)b?.release()}}}finally{h?.removeEventListener("abort",v);for(const y of g.values())y&&!y.users&&hn(y.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const Gi=Vi({urlFor:({path:e})=>Xa({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Mt=256;function Ht(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Oi(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:s}}function Mo(e,t,s,n,[i,a],r){const c=document.createElement("canvas");c.width=e.columns*Mt,c.height=e.rows*Mt;try{const l=c.getContext("2d");if(!l)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:M,sh:w}=s[n+u];l.drawImage(m,g,v,M,w,h*Mt,p*Mt,Mt,Mt)}if(l.isContextLost?.())throw new Error("Aerial canvas lost");const o=new Gn(c);r.push(o),o.colorSpace=un,o.flipY=!1;const f=e.west+i,d=e.north+a;return{texture:o,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(l){throw c.width=c.height=0,l}}async function Wi({pin:e,offset:t=[0,0],bearing:s=180,signal:n}={}){if(Ht(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Ei({origin:e,offset:t,bearing:s,nearRadius:110,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:c}=Oi(n);let l,o=!1;try{l=await Gi.loadTiles(i.tiles,{signal:n}),Ht(n);const f=Ri(i,l);if(f.mode!=="aerial")return null;const d=Mo(f.nearGrid,f.near,l.tiles,0,a,r),u=Mo(f.farGrid,f.far,l.tiles,f.near.length,a,r);return Ht(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Ht(n),f?.name==="AbortError")throw f;return null}finally{l?.release(),o||c()}}const ko=3;function qi({radius:e=50,w:t,d:s,offset:n=[0,0],bearing:i=180}){if(![e,t,s,i,...n].every(Number.isFinite)||n.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-ko,outer:e+ko,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function Xi(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),n=s?e.near:e,i=s?e.far:e;for(const a of[n,i]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function Hi(e,{near:t,far:s}){const n=i=>new Zn(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Tt(e.x,e.z)},blendGrid:{value:new Zn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(s)},blendRange:{value:new Tt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function kn(e,t,s){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function Ki(e,t,s){const n=e.clone(),i=t==="road"||t==="walk",a=!!s.scanReady&&["road","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,n.onBeforeCompile=function(r,c){if(e.onBeforeCompile.call(this,r,c),Object.assign(r.uniforms,s),r.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+kn(r.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){r.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+kn(r.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Tn});`);return}r.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?ki:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+kn(r.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${Tn};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     ${i?"if(photoWeight>=1.)discard;":""}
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
  `)},n}function $i({ground:e,group:t,options:s,atlas:n,detail:i,verify:a}){const r=qi(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Xi(n,r),l={...Hi(r,c),...i?.uniforms},o=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of o)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=Ki(g,m,l);o.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of o)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),i.consider(g)}),{restore:u}}catch(p){throw u(),p}}function Yi(e,t,s){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const d=n.getError();if(d===n.NO_ERROR)break;if(f>=4||d!==n.INVALID_ENUM&&d!==n.INVALID_VALUE&&d!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new pa(2,2),a=e.getRenderTarget(),r=e.debug,c=r.onShaderError,l=r.checkShaderErrors;let o=!0;try{return r.onShaderError=()=>{o=!1},r.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=l,r.onShaderError=c,i.dispose()}}function Kt(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function Zi(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const $t=new WeakMap;function Ji(e,t,s){let n=$t.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),c=Wi({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));n={key:t,controller:a,pending:c},$t.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||$t.get(e)!==n||($t.delete(e),n.controller.abort())}}}function Qi({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a},r,c){const l=n.domElement;let o,f,d,u,h,p=0;function m(S){!l?.dataset||l.dataset.aerial===S||(l.dataset.aerial=S,l.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,o?.release(),o=null}function v(){++p,bo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function M(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=o;o=null,S&&queueMicrotask(S.release)}function w(S,y,j){const{pin:b,offset:x=[0,0],bearing:k=180,data:_}=S;if(!y||!_||!b||S.regional||!oo(globalThis.location)){M();return}if(d===S){m("fallback");return}d=null;const C=[b.latitude,b.longitude,...x].join("/"),D=++p;C!==o?.key&&(g(),o=Ji(l,C,{pin:b,offset:x,bearing:k})),m("loading"),o.pending.then(A=>{if(D===p){try{if(!A||!oo(globalThis.location)){d=S,g(),m("fallback");return}const U={w:i,d:a,bearing:k,offset:x,radius:Zi(_)},N=!S.day||S.day==="now"?Kt(k):S.sun;h??=Mi(n,A,c,N?.dir?N:Kt(k)),N?.dir&&h.uniforms.scanLight.value.set(...N.dir).normalize(),f={layer:$i({ground:r,group:y.group,options:U,atlas:A,detail:h,verify:()=>Yi(n,e,s)}),layout:y};try{const q=ci({...S,w:i,d:a,level:y.level,atlas:A,renderer:n,sun:N});q&&(q.group.name="site-horizon-belt",e.add(q.group),f.horizon=q)}catch{f.horizon=null}try{f.nature=mi({...S,w:i,d:a,level:y.level,atlas:A,renderer:n,sun:N,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0),bo(e,U.radius),(!S.day||S.day==="now")&&j(Kt(k)),m("active"),u??=zi({skyScene:t,renderer:n,wake:c}),u.show(Kt(k),S).catch(()=>u?.pause())}catch{const U=!!f;M(),d=S,U&&j(S.sun),m("fallback")}c()}})}return{pause:v,show:w,dispose:M}}const Ut={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},So={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function er(e,t){const s=new AbortController,{signal:n}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const r=await a.blob();if(n.aborted)return;const c=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const l=new va(c);l.flipY=!1,l.colorSpace=un,l.wrapS=Vt,l.needsUpdate=!0,i.texture=l}).catch(()=>{}),i}const Sn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function tr(e){return()=>(e=e*16807%2147483647)/2147483647}function nr(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new Pt(t,128,128,Do);return s.wrapS=s.wrapT=Vt,s.generateMipmaps=!0,s.magFilter=xt,s.minFilter=gt,s.needsUpdate=!0,s}const aa=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function or({profile:e,weather:t,night:s,season:n,mapped:i,grain:a,haze:r,horizon:c,lightDir:l,join:o}){return new Gt({side:Io,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:c},night:{value:s},cover:{value:e.clouds},lightDir:{value:l},sky:{value:s?new Se(529970):new Se(n.sky).lerp(r.value,e.clouds*.83)},autumn:{value:n===Ut.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${aa}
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
      }`})}function ar(e,t,s,n){const i=e.material,a=e.material=i.clone();return a.blending=ga,a.blendSrcAlpha=xa,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,c){i.onBeforeCompile.call(this,r,c),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function sr({w:e,d:t,h:s,size:n,weather:i,night:a,grain:r,haze:c,time:l}){const o=new it(new At(n*14,n*14),new Gt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:c,time:l,height:{value:s},size:{value:n},halfSize:{value:new Tt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${aa}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function ir({size:e,w:t,d:s,h:n,weather:i,random:a,time:r,renderer:c,night:l}){const o=i==="snow",f=o?1:2,d=(c?.domElement?.width<850?1900:3900)*(o?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=a()-.5,u[v+1]=a(),u[v+2]=a()-.5,o||u.copyWithin(v+3,v,v+3)}const h=new ft;h.setAttribute("position",new _t(u,3));const p=new Gt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:o},night:{value:l},size:{value:e},room:{value:new Ge(t/2+.35,n+.45,s/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=o?new ba(h,p):new ya(h,p);return m.name=o?"site-snow":"site-rain",m.position.set(t/2,0,s/2),m.renderOrder=6,m.frustumCulled=!1,m}function rr(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+i*Math.cos(a)),c=Math.round(48+i*Math.sin(a)),l=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([l,l,l,255],((c+o)*96+r+f)*4)}const s=new Pt(t,96,96);return s.generateMipmaps=!0,s.magFilter=xt,s.minFilter=gt,s.needsUpdate=!0,s}function lr({group:e,w:t,d:s,size:n,season:i,random:a,weather:r},c,l){const o=Eo.clamp(n*.5,10,19)+6.5,f=i===Ut.winter;for(const d of[-1,0,1]){const u=new Dt;u.name="site-trees",u.position.set(t/2+d*(t/2+o),0,d?s/2:s+o),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?s:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new St(new Fn(.64,1,1,6),new pt({color:6508610}),p*9),g=new St(new Fn(1,1,.085,16),new pt({color:r==="snow"?14213869:6577746}),p),v=new St(new At,new pt({map:l,alphaTest:.43,side:Ft}),p*99),M=new St(new At(5,5),new Gt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);M.renderOrder=2,u.add(m,g,v,M);const w=new On,S=new Ge(0,1,0),y=new Se,j=(b,x,k,_)=>{const C=k.clone().sub(x);w.position.lerpVectors(x,k,.5),w.scale.set(_,C.length(),_),w.quaternion.setFromUnitVectors(S,C.normalize()),w.updateMatrix(),m.setMatrixAt(b,w.matrix)};for(let b=0;b<p;b++){const x=h*((b+.38+a()*.24)/p-.5),k=a()*3.1,_=3.9+a()*2.7,C=new Ge(x,0,k),D=i.leaves[(b+d+1)%i.leaves.length];w.position.set(x,.043,k),w.rotation.set(0,0,0),w.scale.set(.76,1,.76),w.updateMatrix(),g.setMatrixAt(b,w.matrix),w.position.y=.055,w.rotation.x=-Math.PI/2,w.scale.set(1,1,1),w.updateMatrix(),M.setMatrixAt(b,w.matrix),j(9*b,C,new Ge(x,_*.93,k),_*.018);for(let A=0;A<9;A++){const U=A*2.4+x,N=.45+A*.062,O=_*(f?(1-N)*.29:(1-N)*.41),q=new Ge(x+O*Math.cos(U),_*N,k+O*Math.sin(U));A<8&&j(9*b+A+1,new Ge(x,_*(N-.21),k),q,_*.006);for(let Y=0;Y<11;Y++){w.position.copy(q),w.position.x+=(a()-.5)*1.5,w.position.z+=(a()-.5)*1.5,w.position.y+=a()*.55,w.rotation.set((a()-.5)*2,Y*1.76,a()-.5);const oe=_*(.19+a()*.13)*(f?1.3-N*.84:1);w.scale.set(oe,oe*(f?.75:1),1),w.updateMatrix();const ne=b*99+A*11+Y;v.setMatrixAt(ne,w.matrix),y.setHex(D).multiplyScalar(.69+a()*.46+N*.31),r==="snow"&&y.lerp(new Se(15134450),Y%3===0?.47:.12),v.setColorAt(ne,y)}}}}}function cr({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a,h:r,sun:c,sunRoof:l}){const o=e.userData.__neoBounds?.topH||r||4,f=Math.max(i,a,o,8),d=t?.children.find(b=>b.isMesh&&b.geometry.type==="SphereGeometry"),u=e.children.find(b=>b.userData.reviewGround),h=u?.material,p=e.children.find(b=>b.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,M=null;function w(){M?.dispose(),M=null}function S(){if(!g)return;const{group:b,sky:x,original:k,lights:_,grain:C,foliage:D}=g;e.remove(b),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:A,color:U,intensity:N}of _)A.color.copy(U),A.intensity=N;b.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),C.value.dispose(),D?.dispose(),g=null}function y(b){if(!g)return!1;const{animated:x,original:k,sky:_,sides:C}=g,D=M?.texture,A=D&&_&&!_.uniforms.strip.value;if(_&&(_.uniforms.photo.value=D||k.sky.map,_.uniforms.withPhoto.value=!!k.sky.map,_.uniforms.strip.value=!!D),s){const U=s.position,N=U.x-i/2,O=U.z-a/2,q=Math.hypot(N,U.y-o*.4,O);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(U.y)/(f*5.75))),n&&g.darkMap){const Y=Eo.smoothstep(q/f,3,13);n.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,q-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:oe}of C)Y.visible=U.y>o+9||(oe?oe*N:O)<Math.hypot(N,O)*.25}if(x){const U=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(b)?b:(U-v)/1e3)),v=U}return x||!!A}function j(b){if(S(),!b){M&&queueMicrotask(()=>{g||w()});return}const{weather:x="clear",night:k=!1,mapped:_=!1}=b,C=Object.hasOwn(Sn,x)?Sn[x]:Sn.clear,D=Object.hasOwn(Ut,b.season)?Ut[b.season]:Ut.summer,A=tr(32873),U=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,N={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},O=[c,l].filter(Boolean).map(B=>({light:B,color:B.color.clone(),intensity:B.intensity})),q=c?c.position.clone().sub(c.target.position).normalize():new Ge(.5,.8,-.3).normalize(),Y=new Dt,oe=[];Y.name="site-atmosphere";const ne={value:nr(A)},pe={value:new Se(Lo(x,k))},ve=pe.value.clone();if(!_&&x!=="fog"){const B=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;ve.lerp(new Se(B),.89)}const me={value:0};!_&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&s&&(N.resetPaving=ar(u,me,ne,x==="snow"));const V={size:f,w:i,d:a,h:o,season:D,profile:C,weather:x,night:k,mapped:_,group:Y,renderer:n,random:A,time:m,grain:ne,haze:pe,horizon:ve,lightDir:q,join:me},ce=d?or(V):null,ge=ce&&!k&&!_&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(So,b.season)?So[b.season]:null;(M?.url||null)!==ge&&(w(),ge&&(M=er(ge,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const z=_||ge?null:rr(A),T=b.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:N,group:Y,sky:ce,mapped:_,darkMap:k&&_,grain:ne,foliage:z,lights:O,sides:oe,join:me,range:C.range,animated:U,minSpan:x==="fog"?10:_?T:17},d&&(d.material=ce),e.fog=new ma(ve,0,f*C.range),n&&(n.toneMappingExposure=N.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&q.copy(c.position).sub(c.target.position).normalize();for(const{light:B}of O)B.intensity*=k?.52:C.sunlight,B.color.lerp(new Se(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new Se(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:C.sunlight),z&&lr(V,oe,z);const $=[];if(k){const B=Math.max(9,Math.min(35,f*.86)),W=new Jn(16766639,B*B*3.42,B*3.6,2);W.position.set(i*.72,o*1.45,-B);const ee=new Jn(9812976,B*B*1.9,B*3.6,2);ee.position.set(-B*1.1,o*1.55,a*.91),_&&(W.position.set(i*.76+B*.25,o*1.6,-B*.8),ee.position.set(-B*.76,o*1.68,a+B*.63),W.intensity*=1.58,ee.intensity*=2.12),$.push(W,ee),Y.add(W,ee)}_&&(N.resetPaving=ji(e,n,x,k,$)),(x==="rain"||x==="snow")&&Y.add(sr(V)),(x==="rain"||x==="snow")&&Y.add(ir(V)),Y.traverse(B=>{B.userData.siteBackdrop=!0,B.userData.__noGtao=!0}),e.add(Y),v=performance.now(),y(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:j,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),w()}}}function fr(e,t,s,n,i,a,r){const c=i-s,l=r-n;let[o,f]=e.at(-1);for(const[d,u]of e){const h=d-o,p=u-f,m=c*p-l*h;if(Math.abs(m)>1e-8){const g=((o-s)*p-(f-n)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((o-s)*l-(f-n)*c)/m;if(v>=0&&v<=1)return!0}}o=d,f=u}return!1}function zo({mesh:e,parts:t},s,n,i,a,r){let c=!1,l=0;for(const u of t){const h=r||!s.some(([p,m])=>u.rings.some(g=>fr(g,u.H,p,m,n,i,a)));h&&l++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=l>0,!l)return!0;const o=e.geometry;if(l===t.length&&!o.index)return!0;if(!o.index){const u=o.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);o.setIndex(new _t(h,1).setUsage(wa))}const f=o.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,o.setDrawRange(0,d),!0}const jo=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function ur(e){const t=new Map,s=[];function n(i,a,r){const c=i,l=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=l?f:512,o.height=l?512:f;const d=o.getContext("2d");if(!d)return;d.translate(o.width/2,o.height/2),l&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(i).width));d.font="bold "+u+"px sans-serif",d.fillText(i,0,0);const h=new Gn(o);h.colorSpace=un,h.anisotropy=4;const p=new Fo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),jo.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,M=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-M/2,v,M),l){const w=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>w,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=jo.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(i,a,r,c,l,o,f,d,u){if(!globalThis.document||!r)return;const h=Math.hypot(o,f);if(ln(h)<6)return;const p=u?.mark,m=n(r,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,M=d*(u?.signHeight??.78),w=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-M-.55)*2/g);if(w<=0)return;const S=new it(new At(w,w*g),m);S.name="단지 외벽 · "+r,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+o*v-f*.07/h,M+(a.base||0),l+f*v+o*.07/h),S.rotation.y=-Math.atan2(f,o),S.scale.x=-1,s.push({owner:a,mesh:S}),i.add(S)},show(i){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const nn=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function dr(e,t,{kind:s,levels:n,hall:i}){const a=nn,r=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return r==="warehouse"?a.warehouse:r==="factory"?a.factory:i>=32&&n===1?a.warehouse:a.factory;if(r==="apartments")return a.apartment;if(r==="house"||r==="detached"||r==="terrace")return a.house;if(r==="retail"||r==="supermarket"||r==="commercial")return a.shop;if(e.residential)return n>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(r==="warehouse")return a.warehouse;if(r==="factory"||r==="industrial")return a.factory;if(i>0&&n===1)return i>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&n>=2&&n<=5&&s!==5?a.shop:a.other}const hr=900,Yt=.72,Ao=12;function pr(e){const t=e.length,s=e.map(([c,l],o)=>{const[f,d]=e[(o+1)%t],u=Math.hypot(f-c,d-l);return{x:c,z:l,l:u,dx:(f-c)/u,dz:(d-l)/u}});let n=1/0,i=1;const a=[];for(let c=0;c<t;c++){const l=s.at(c-1),o=s[c],f=1+l.dx*o.dx+l.dz*o.dz;if(f<.22)return null;const d=(l.dz+o.dz)/f,u=-(l.dx+o.dx)/f;i=Math.max(i,Math.hypot(d,u)),a.push([d,u]);for(const h of s){if(h===l||h===o)continue;const p=o.x-h.x,m=o.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));n=Math.min(n,Math.hypot(p-g*h.dx,m-g*h.dz))}}const r=Math.min(.26,.41*n/i);return r>=.075?{edges:s,inner:a.map(([c,l],o)=>[s[o].x+r*c,s[o].z+r*l])}:null}function mr(e){const t=e.reduce((r,c)=>r+c.x,0)/e.length,s=e.reduce((r,c)=>r+c.z,0)/e.length;let n=null,i=-1/0;function a(r,c){let l=!1,o=1/0;for(const d of e){const u=r-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));o=Math.min(o,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(l=!l)}const f=Math.min(o,6)-.06*Math.hypot(r-t,c-s);l&&o>4.16&&f>i+1e-6&&(i=f,n=[r,c])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return n}function gr({ring:e,H:t,U:s,V:n,shell:i,roof:a,quad:r,budget:c}){const l=e.length,o=2*l;if(l>36||o>c)return null;const f=pr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=i.clone().multiplyScalar(1.09),m=([x,k])=>{const _=x-e[0][0],C=k-e[0][1];return[x,t+Yt,k,(_*s+C*n)/4,(-_*n+C*s)/4,-1]},g=([x,k],_)=>[x,t+_,k];for(let x=0,k=l-1;x<l;k=x++)r(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),r(g(d[x],0),g(d[k],0),g(d[k],Yt),g(d[x],Yt),h);const v={rise:Yt,quads:o};if(t<24||c-o<Ao)return v;const M=mr(u);if(!M)return v;const w=(x,k,_,C=!1)=>[M[0]+x*s-k*n,t+_,M[1]+x*n+k*s,x/3,k/3,C?-1:0],S=(x,k,_=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,D])=>w(C*(2.45+k),D*(1.65+k),x,_)),y=S(.035,0),j=S(1.93,0),b=S(2.12,.09);r(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)r(y[k],y[x],j[x],j[k],i),r(j[k],j[x],b[x],b[k],h);r(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])r(w(-1.5,x,.93),w(-.1,x,.93),w(-.1,x,1.52),w(-1.5,x,1.52),h);return v.quads+=Ao,v}const xr=new Set(["primary","secondary","tertiary"]),vr=new Set(["minor","residential","unclassified","service"]),sa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),cn=e=>!!e&&e!=="no"&&e!=="0",ia=e=>cn(e.bridge)||cn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function br(e){const t=xr.has(e.roadClass);return(t||vr.has(e.roadClass))&&!cn(e.ramp)&&!cn(e.motorroad)&&!ia(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function yr(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||ia(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(sa))return;const n=s.map(t),[i,a]=n[0],[r,c]=n.at(-1),l=Math.hypot(r-i,c-a);if(!Number.isFinite(l)||l<2||l>74)return;const o=(r-i)/l,f=(c-a)/l;let d=0;for(const[u,h]of n){const p=(u-i)*o+(h-a)*f;if(p<d-.06||Math.abs((u-i)*f-(h-a)*o)>.62)return;d=p}return{x:i,z:a,dx:o,dz:f,length:l,kind:e.kind,half:e.kind===3?2.5:1.7}}function wr(e,t){const s=[];for(const n of e.roads){if(!n||!br(n)||!Array.isArray(n.points)||n.points.length<2)continue;if(s.length+n.points.length>6144)return[];if(!n.points.every(sa))continue;const i=n.points.map(t),a=n.width/2,r=Xo(i,a+.45),c=[];let l=0;for(let o=1;o<i.length;o++){const[f,d]=i[o-1],[u,h]=i[o],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:l,r:a,line:n,edges:c,p:r[o-1],q:r[o]};c.push(v),s.push(v),l+=p}}return s}function Mr(e,t){const s=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,r=e.z-n.z,c=(r*e.dx-a*e.dz)/i;if(c<-.001||c>n.len+.001)continue;const l=(r*n.dx-a*n.dz)/i,o=l*Math.abs(i),f=(e.length-l)*Math.abs(i);if(Math.min(o,f)<n.r*.48)continue;const d=n.start+Math.max(0,Math.min(c,n.len));if(s.some(m=>m.e.line===n.line&&Math.abs(m.at-d)<.01))continue;if(s.length>=4)return[];const u=n.r-.42,h=-Math.min(u,(i>0?o:f)-.12),p=Math.min(u,(i>0?f:o)-.12);p-h<2||s.push({e:n,at:d,s:l,lo:h,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return s.sort((n,i)=>n.s-i.s),s.some((n,i)=>i&&n.s-s[i-1].s<n.e.r+s[i-1].e.r-.1)?[]:s}function kr(e,{e:t,at:s,lo:n,hi:i,skew:a},r,c,l){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],d=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),u=(i-n)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const M=n+v*u+h,w=n+(v+1)*u-h,S=s+(M+w)*a*.5,y=e.kind===1?(w-M)*a*.5:0;for(const[j,b]of f){const x=S+j,k=S+b,_=x-Math.abs(y),C=k+Math.abs(y);if(m=Math.min(m,_),g=Math.max(g,C),_<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=C)break;if(D.start+D.len<=_)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=l)return;const A=(N,O)=>{const q=Math.min(1,Math.max(0,(N-D.start)/D.len)),Y=(D.p?.[0]??D.dz)*(1-q)+(D.q?.[0]??D.dz)*q,oe=(D.p?.[1]??-D.dx)*(1-q)+(D.q?.[1]??-D.dx)*q;return[D.x+D.dx*D.len*q+O*Y,.132,D.z+D.dz*D.len*q+O*oe]},U=[A(x+y,w),A(x-y,M),A(k-y,M),A(k+y,w)];if(![0,2].some(N=>U.every(O=>O[N]>(N===0?r:c)/2+.35)||U.every(O=>O[N]<-(N===0?r:c)/2-.35)))return;p.push(U)}}}return p.length?{pieces:p,start:m,end:g}:null}function Sr(e,t,s,n,i=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=wr(e,t);if(!r.length)return[];const c=globalThis.window?.__neoMemTier?176:416,l=[],o=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>yr(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=r.length)<0||l.length>=c)break;if(!_n([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],s/2+.35,n/2+.35))for(const h of Mr(u,r)){const p=h.e.line,m=o.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=kr(u,h,s,n,c-l.length);!g||m.some(([v,M])=>v<g.end+.1&&M>g.start-.1)||(m.push([g.start-.1,g.end+.1]),o.set(p,m),a&&xs(a,u,h),l.push(...g.pieces))}}for(const[u,h]of o)i.set(u,[...i.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return l}const zr=new Se(5398890),jr=new Se(12502728),zn=new Se(3752776),Zt=.12,kt=.24,Jt=.31;function Ar(e,t,s,n,i,a=zr){const r=[];for(const[u,h]of e){const p=r.at(-1);if(!p){r.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],r.push({x:u,z:h,along:p.along+v}))}if(r.length<2)return;const c=r.at(-1).along,l=Math.min(1.5,c/3),o=[],f=[],d=t+.45;for(let u=0;u<r.length;u++){const h=r[u],p=r[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),o.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:o.concat(f.reverse()),H:kt});for(let u=1;u<r.length;u++){const h=r[u-1],p=r[u],m=p.along-h.along,g=(M,w,S,y=0,j=0)=>{const b=(M-h.along)/m,x=Math.max(0,Math.min(1,M/l,(c-M)/l));return[h.x+(p.x-h.x)*b+w*(h.nx+(p.nx-h.nx)*b),S===0?0:Zt+(S-Zt)*x,h.z+(p.z-h.z)*b+w*(h.nz+(p.nz-h.nz)*b),w,M,y,j]},v=M=>n(g(M,-d,Zt),g(M,d,Zt),g(M,d,0),g(M,-d,0),zn);u===1&&v(0),u===r.length-1&&v(c);for(const[M,w,S]of qo(s,h.along,m)){let y=h.along+M*m;const j=h.along+w*m;for(const b of[l,c-l,j])if(!(b<=y||b>j)){n(g(y,t,kt,t,S),g(y,-t,kt,t,S),g(b,-t,kt,t,S),g(b,t,kt,t,S),a);for(const x of[-1,1]){const k=(_,C,D,A,U)=>n(g(y,_*x,C),g(b,_*x,C),g(b,D*x,A),g(y,D*x,A),U);k(t,kt,t+.12,Jt,zn),k(t+.12,Jt,d,Jt,jr),k(d,Jt,d,0,zn)}y=b}}}}const Cr=`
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
`;function Pr(){const e=new pt({side:Ft}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=n=>{t.value=+(n==="rain"),s.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:s}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Cr)},e}function Fr(e,t,s){if(!e.length)return null;const n=[],i=[];let a=0,r=0;function c(u,h,p){for(const m of[u,h,p])n.push(m[0],m[1],m[2]),i.push(m[3],m[4],m[5],m[6])}function l(u,h,p,m){c(u,h,p),c(p,m,u)}const o=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:v,dropB:M,side:w,normalA:S,normalB:y,bands:j,backLimit:b}of e){let pe=function(z,T,$,B,W,ee){const E=Z=>[[-$,B],[-$,W],[$,W],[$,B]].map(([H,J])=>{const te=ne(Z,H,J);return te[6]=ee,te}),L=E(z),P=E(T);for(let Z=0;Z<4;Z++){const H=(Z+1)%4;l(L[Z],L[H],P[H],P[Z])}l(...L),l(...P.reverse())},ge=function(z){O?O!==2&&l(...z):(l(z[0],z[1],z[3],z[6]),c(z[1],z[2],z[3]),l(z[3],z[4],z[5],z[6]))};const[x,k]=t(u),[_,C]=t(h),D=Math.hypot(_-x,C-k),A=(_-x)/D,U=(C-k)/D,N=p*.5,O={walk:0,wall:1,fence:2,hedge:3}[m],q=z=>{if(!z)return[-U,A];const T=t(z);return[T[0]-o[0],T[1]-o[1]]},Y=q(S),oe=q(y),ne=(z,T,$)=>{const B=z/D,W=Y[0]*(1-B)+oe[0]*B,ee=Y[1]*(1-B)+oe[1]*B;return[x+A*z+W*T,$,k+U*z+ee*T,z,O?$:T*w,N,O]};if(O?r+=D:a+=D,g){const z=m==="hedge",T=z?.41:m==="wall"?1.44:1.03;if(pe(0,D,z?.33:.135,0,T,4),pe(0,D,z?.37:.175,T,T+.085,6),!z){const $=Math.max(1,Math.round((D-.5)/4.2));for(let B=0;B<=$;B++){const W=.25+(D-.5)*B/$;if(B&&D<1.05)break;pe(W-.206,W+.206,.206,0,T+.24,5),pe(W-.245,W+.245,.245,T+.24,T+.34,6)}continue}}const ve=j?.length?ys(j,D):null,me=z=>{const T=m==="hedge",$=m==="fence",B=Math.min(1,v?z:1,M?D-z:1);if(!O){const P=ve?.depth(z)??0,Z=b??N,H=Math.min(B,1-P),J=.126+.144*H,te=[ne(z,(-N-.15)*w,.06),ne(z,(-N-.15)*w,J-.022),ne(z,(-N-.127)*w,J),ne(z,(-N-.025)*w,J),ne(z,-N*w,.126+.124*H),ne(z,Z*w,.126+.124*B),ne(z,Z*w,.06)];if(P)for(const F of te)F[6]=-P;return te}const W=T?.94+.055*Math.sin((x+k+z)*1.7):1.31,ee=T?N*(.81+.07*Math.sin(x+3*z+k)):N;if($)return[ne(z,0,0),ne(z,0,W)];const E=g?.495:0,L=g?.294:N;return[ne(z,-L,E),ne(z,-ee,W),ne(z,ee,W),ne(z,L,E)]},V=[0];if(m==="hedge")for(let z=1.6;z<D-.25;z+=1.6)V.push(z);if(!O){const z=Math.min(1,D/2);v&&V.push(z),M&&D-z>V.at(-1)&&V.push(D-z)}if(ve){V.push(...ve.rows),V.sort((z,T)=>z-T);for(let z=V.length-1;z>0;z--)V[z]-V[z-1]<.001&&V.splice(z,1)}V.push(D);let ce=me(0);S||ge(ce);for(const z of V.slice(1)){const T=me(z);for(let $=1;$<T.length;$++)l(ce[$-1],ce[$],T[$],T[$-1]);ce=T}y||ge(ce)}const f=new ft;f.setAttribute("position",new He(n,3)),f.setAttribute("edge",new He(i,4)),s?Ln(f,s):f.computeVertexNormals();const d=new it(f,Pr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),d.receiveShadow=!0,d}const lt=.06,Co={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},_r={beach:lt+.001,estate:lt-.02,field:lt-.002,grass:lt,park:lt+.002,wood:lt+.004,water:lt+.006};function fn([e,t],s){let n=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[r,c]=s[a],[l,o]=s[i];c>t!=o>t&&e<r+(l-r)*(t-c)/(o-c)&&(n=!n)}return n}function zt([e,t],s,n,i=!0){for(let a=i?0:1,r=i?s.length-1:0;a<s.length;r=a++){const[c,l]=s[r],o=s[a][0]-c,f=s[a][1]-l,d=Math.max(0,Math.min(1,((e-c)*o+(t-l)*f)/(o*o+f*f||1)));if((e-c-o*d)**2+(t-l-f*d)**2<n*n)return!0}return!1}function jn(e,{points:t,holes:s},n){return zt(e,t,n)||fn(e,t)&&!s?.some(i=>i?.length>=3&&fn(e,i)&&!zt(e,i,n))}function An(e,t,s,n,i,a){if(!s.length)return;const r=new ft;r.setAttribute("position",new He(s,3)),r.setAttribute("color",new He(n,3)),r.computeVertexNormals();const c=new _o({vertexColors:!0,roughness:i,side:Ft}),l=new it(r,c);l.name=t,l.userData.siteBackdrop=l.userData.__noGtao=!0,l.receiveShadow=!0,e.add(l)}function Dr(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>Ot(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Ro.union(...s.map(i=>i.map(a=>a.map(([r,c])=>[n(r),n(c)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function Ir(e,t,s,n){const{rings:i}=e;if(!Xn(i[0],s,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=n/2+.4;try{return Ro.difference(i,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([l,...o])=>Ot({points:l,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const ct=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Er(e,t){const s=e.points.map(c=>c[0]),n=e.points.map(c=>c[1]),i=Math.max(...s),a=Math.max(...n),r=[];for(let c=Math.floor(Math.min(...s)/9)*9;c<=i;c+=9)for(let l=Math.floor(Math.min(...n)/9)*9;l<=a;l+=9){const o=c*487+l,f=[c+ct(o)*4-2,l+ct(o+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:o,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:o,p:f}}if(e.kind==="wood")yield*r.sort((c,l)=>ct(c.seed+31)-ct(l.seed+31));else if(e.kind==="estate"){for(const c of r)c.rank=Math.sqrt(c.d)+ct(c.seed+15)*83;yield*r.sort((c,l)=>c.rank-l.rank)}else yield*r.sort((c,l)=>c.d-l.d)}function Rr({data:e,edges:t=[],bearing:s=0,offset:n=[0,0],w:i,d:a,shore:r,level:c,continuous:l=!1}){const o=new Dt;if(o.name="현장 수면·녹지",o.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return o;const f=V=>mt(V,s,n),d=[],u=[],h=[],p=[],m=[],g=[],v=[],M=[],w=[],S=[],y=s*Math.PI/180,j=Math.cos(y),b=Math.sin(y),x=[],k=(e.full?.land||e.land||[]).filter(V=>V.kind==="water"&&V.points?.length),_=Dr(e.land||[]).sort((V,ce)=>Ne(V,n,!0)-Ne(ce,n,!0)),C=(e.estates||[]).filter(V=>V.points.length<=512).sort((V,ce)=>Ne(V,n,!0)-Ne(ce,n,!0)).slice(0,20).map(V=>({...V,kind:"estate"}));for(const V of[..._,...(e.land||[]).filter(ce=>ce.kind!=="park"),...C]){if(r&&V.kind==="beach"||!Object.hasOwn(Co,V.kind)||!V.points?.length)continue;const ce=Ot(V,f,2048);if(!ce)continue;const ge=V.kind==="water"&&V.ocean===!0,z=Ir(ce,ge?"ocean":V.kind,i,a);if(ge&&g.push(V),l&&V.kind==="wood"&&e.coverGrid?.some(W=>V.points.every(([ee,E])=>ee>=W.west-.01&&ee<=W.east+.01&&E>=W.south-.01&&E<=W.north+.01))){z.length&&x.push(V);continue}if(!z.length)continue;const T=V.kind==="water",$=new Se(Co[V.kind]),B=_r[V.kind];for(const{rings:W,faces:ee}of z){const E=W.flat();for(const[L,P,Z]of ee)for(const H of[L,Z,P]){const[J,te]=E[H];if(ge){p.push(J,B,te),m.push(n[0]-j*J-b*te,n[1]+b*J-j*te);continue}if(V.kind==="beach"){u.push(J,B,te),h.push($.r,$.g,$.b);continue}T||d.push(n[0]-j*J-b*te,n[1]+b*J-j*te,V.kind==="estate"?-1:V.kind==="field"?2:V.kind==="wood"?1:0),(T?w:v).push(J,B,te),(T?S:M).push($.r,$.g,$.b)}}(V.kind==="wood"||V.kind==="park"||V.kind==="estate")&&x.push(V)}const D=()=>{An(o,"지도 녹지",v,M,.96);const V=o.getObjectByName("지도 녹지");return V&&V.geometry.setAttribute("cover",new He(d,3)),Jo(o,V)};if(An(o,"지도 수면",w,S,.34),u.length){An(o,"지도 해변",u,h,1);const V=o.children.at(-1).material;V.onBeforeCompile=ce=>{ce.vertexShader=`varying vec2 sandPoint;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ce.fragmentShader=`varying vec2 sandPoint;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const V=new ft;V.setAttribute("position",new He(p,3)),V.setAttribute("uv",new He(m,2));const ce=new it(V,Va(o,g,r));ce.name="지도 바다 · 해안선",ce.userData.siteBackdrop=ce.userData.__noGtao=!0,o.add(ce)}if(!x.length)return D(),o;const A=new Set,U=En(),N=En(),O=e.full||e,q=t.map(V=>({points:[V.a,V.b],radius:V.width/2})),Y=(e.buildings||[]).filter(V=>V.residential&&V.sign&&V.height>=18),oe=[...O.buildings||[],...e.extra||[]],ne=(O.land||[]).filter(V=>V.points?.length);let pe=0,ve=x.filter(V=>V.kind==="wood").length;for(const V of x){const ce=V.kind==="estate",ge=V.kind==="park",z=ge?48:96;let T=z;if(V.kind==="wood"&&(T=A.size+Math.ceil((z-A.size)/ve),ve--),!(A.size>=T))for(const{p:$,seed:B}of Er(V,n)){if(A.size>=T)break;const W=ge?1.68+ct(B+2)*1.2:ce?1.72+ct(B+2)*1.28:1.8+ct(B+2)*1.55;if(ce){if(pe>=48)break;if(!Y.some(L=>{const P=Ne(L,$,!0);return P>16&&P<361})||ne.some(L=>jn($,L,W)))continue}if(A.has(B)||!fn($,V.points)||zt($,V.points,W)||V.holes?.some(L=>fn($,L)||zt($,L,W))||k.some(L=>jn($,L,W))||oe.some(L=>jn($,L,W))||q.some(L=>zt($,L.points,L.radius+(ce?W:.4),!1))||O.roads?.some(L=>zt($,L.points,W+(L.width||5)/2+.5,!1)))continue;const[ee,E]=f($);if(!(Math.abs(ee)<i/2+W+1&&Math.abs(E)<a/2+W+1)){if(A.add(B),ce){pe++;const[L,P]=$,Z=(H,J)=>{const te=L+J*W*Math.cos(H),F=P+J*W*Math.sin(H),[R,K]=f([te,F]);v.push(R,lt-.008,K),M.push(.14,.21,.075),d.push(te,F,-2-J)};for(let H=0;H<10;H++)Z(0,0),Z((H+1)*Math.PI/5,1),Z(H*Math.PI/5,1)}Rn(ge||l&&!ce?U:N,ee,E,W,B,s*Math.PI/180,V.kind==="wood",c?.(ee,E)??0)}}}const me=D();return Bn(o,"공원 조경 · 위치 추정",U,me),Bn(o,"수림 표현 · 위치 추정",N,me),o}function Br({data:e,bearing:t=180,offset:s=[0,0],w:n,d:i,terrain:a,connected:r=!1,wake:c}){const l=ui({terrain:a,data:e,bearing:t,offset:s,w:n,d:i,connected:r}),o=new Dt;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>mt(E,t,s),p=Zs(),m=[],g=ur(c);let v=!1,M=!1;const w=[];function S(){if(g.show(v),M)for(const E of w)E.visible=!1}const y=l?.connected?Ga(e,a):null,{visual:j,junctions:b}=Ho(e),x=new Map,k=Sr(j,h,n,i,b,x),_=Wo(j,h,n,i,s,x),C=Rr({data:j,edges:_,bearing:t,offset:s,w:n,d:i,shore:y,level:l,continuous:!!l?.connected});if(o.add(C),l)for(const E of C.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&Ln(E.geometry,l);const D=new Map,A=[],U=new Map;function N(E){return D.has(E)||D.set(E,{pos:[],rgb:[],attr:[]}),D.get(E)}function O(E,L,P,Z,H){for(const J of[L,P,Z])E.pos.push(J[0],J[1],J[2]),E.attr.push(J[3]||0,J[4]||0,J[5]||0,J[6]||0);for(let J=0;J<3;J++)E.rgb.push(H.r,H.g,H.b)}function q(E,L,P,Z,H,J){O(E,L,P,Z,J),O(E,Z,H,L,J)}let Y=hr,oe=0,ne=0,pe=0,ve=0,me=0;const V=e.extra?[...e.buildings,...e.extra]:e.buildings,ce=l?.connected?e.distantBuildings:null;let ge=0;for(let E=0;E<V.length+(ce?.length||0);E++){const L=E>=V.length,P=L?ce[E-V.length]:V[E],Z=Ot(P,h);if(!Z)continue;const{rings:H,faces:J}=Z;if(Xn(H[0],n,i,H.slice(1))){!L&&!P.size&&pe++;continue}const te=H[0].reduce(([ze,_e],[Re,Be])=>[ze+Re,_e+Be],[0,0]),F=Math.min(L?650:400,Math.max(2,Number(P.height)||7)),R=N(L?"skyline":Math.round(Math.atan2(te[0],te[1])*12/Math.PI)),K=l?l(te[0]/H[0].length,te[1]/H[0].length):0,X={mesh:{visible:!0},start:R.pos.length/3,rings:H,H:F+K,base:K};(R.parts??=[]).push(X),L||U.set(P,X);const{kind:Q,seed:fe,pitch:se,levels:le,ux:re,uy:ye,shell:xe,roof:Me,accent:Ae,design:we,hall:Pe}=Ks(P.points,F,P);X.use=dr(P,F,{kind:Q,levels:le,hall:Pe});const Ie=new Se(xe),Ee=new Se(Me),Te=Ie.clone().multiplyScalar(.68),Oe=H.flat(),je=-re*d+ye*u,Ke=-re*u-ye*d,Ye=ze=>{const[_e,Re]=Oe[ze],Be=_e-Oe[0][0],Ue=Re-Oe[0][1];return[_e,F,Re,(Be*je+Ue*Ke)/(Q===4?.72:3.6),(-Be*Ke+Ue*je)/5,Q===4?-2:-1,fe]};for(const[ze,_e,Re]of J)O(R,Ye(ze),Ye(Re),Ye(_e),Ee);const rt=!L&&P.residential&&F>=18&&H.length===1&&Y>0&&gr({ring:H[0],H:F,U:je,V:Ke,shell:Ie,roof:Ee,quad:(...ze)=>q(R,...ze),budget:Y});if(rt&&(Y-=rt.quads),!L)for(const ze of H)m.push({pts:ze,H:F,owner:X});const ut=!L&&P.sign?Ws(H[0],je,Ke):null;for(const ze of H)for(let _e=0,Re=ze.length-1;_e<ze.length;Re=_e++){const[Be,Ue]=ze[Re],[We,Ve]=[ze[_e][0]-Be,ze[_e][1]-Ue],Ce=Math.hypot(We,Ve);if(Ce<1e-6)continue;const G=Pe>0&&!L&&le===1&&ze===H[0]&&We*je+Ve*Ke<-.8*Pe,ie=G?2*Math.floor(Ce/se/2)+1:Math.max(1,Math.round(Ce/se)),ae=G?6+Math.min(.86,4.2/(F-.23)):Q+.1+.8*((fe+(_e+1)*.61803398875)%1),ke=(he,be,qe)=>[Be+he*We,be,Ue+he*Ve,he*ie-(G?(ie-1)/2:0),be*le/(L?F:F-.23),qe,fe],de=(he,be,qe,ot)=>q(R,ke(0,he,ot),ke(1,he,ot),ke(1,be,ot),ke(0,be,ot),qe);if(!L&&(P.levels||P.sign&&F>=18)&&ze===H[0]){const he=new Se(Ae??7049602),be=new Se(10197902),qe=ln(Ce);if(qe<16&&(!P.housingFloors||Math.abs(We*je+Ve*Ke)<Ce*.4)){if(de(0,3,be,0),de(3,F-.23,Ie,0),ut?.has(_e)){const Le=o.children.length;g.add(o,X,P.sign,Be,Ue,We,Ve,F,we),o.children.length>Le&&w.push(o.children[Le])}const Xe=(Le,Je)=>[Be+Le*We-Ve*.04/Ce,Je,Ue+Le*Ve+We*.04/Ce],De=we?.stripe??.24,Ze=F*(we?.rise??1)-.23,at=(Le,Je,It,tt,vt)=>q(R,Xe(Le,It),Xe(Je,It),Xe(Je,tt),Xe(Le,tt),vt);at(.025,De,3,Ze,he),we&&(at(De+.01,De+.027,3,F-.23,Te),at(.86,.98,3,Math.min(.39*F,15),he),.13*F>3&&at(De+.027,.86,3,Math.min(.13*F,5.5),be))}else if(qe<6)de(0,F-.23,Ie,Ce>=2.1?ae:0);else{const Xe=Math.max(1,Math.round((Ce+1e-9)/12)),De=(Ze,at,Le,Je)=>[Be+Ze*We-Le*Ve/Ce,at,Ue+Ze*Ve+Le*We/Ce,Ze*Xe*3,at*le/(F-.23),Je,fe];for(let Ze=0;Ze<Xe;Ze++){const at=Ze/Xe,Le=(Ze+1/3)/Xe,Je=(Ze+1)/Xe,It=(tt,vt,$n,Yn,ra,Wt)=>q(R,De(tt,$n,vt,Wt),De(Yn,$n,vt,Wt),De(Yn,F-.23,vt,Wt),De(tt,F-.23,vt,Wt),ra);It(at,0,0,Le,he,ae),It(Le,.57,0,Je,Ie,ae);for(const tt of[Le,Je])q(R,De(tt,0,0,0),De(tt,0,.57,0),De(tt,F-.23,.57,0),De(tt,F-.23,0,0),Te);q(R,De(Le,F-.23,0,0),De(Je,F-.23,0,0),De(Je,F-.23,.57,0),De(Le,F-.23,.57,0),Ee)}}}else{const he=P.residential&&F>=18&&ln(Ce)<=16&&Math.abs(We*je+Ve*Ke)<.2*Ce;!L&&!he&&Ce>2&&F>=2.8&&F<3.5&&X.use!==nn.other&&(!Pe||X.use===nn.house||X.use===nn.shop)&&(X.low??=[]).push(R.pos.length/3),de(0,L?F:F-.23,Ie,!he&&Ce>2&&(F>=3.5||Pe>0&&!L)?ae:0)}L||(rt?de(F-.23,F+rt.rise,Ie,0):de(F-.23,F,Te,0))}if(l){for(let ze=X.start*3+1;ze<R.pos.length;ze+=3)R.pos[ze]+=K;for(const ze of H)for(let _e=0;_e<ze.length;_e++){const[Re,Be]=ze.at(_e-1),[Ue,We]=ze[_e],Ve=Math.ceil(Math.hypot(Ue-Re,We-Be)/(L?16:6));let Ce=Re,G=Be;for(let ie=1;ie<=Ve;ie++){const ae=ie/Ve,ke=Re+(Ue-Re)*ae,de=Be+(We-Be)*ae,he=di(l,Ce,G,ke,de)-.2;he<K-.2&&q(R,[Ce,he,G],[ke,he,de],[ke,K,de],[Ce,K,G],Te),Ce=ke,G=de}}}X.end=R.pos.length/3,L?ge++:P.size?ne++:oe++}const z=N("roads");for(let E=0;E<e.roads.length;E++){const L=j.roads[E],{paving:P,curb:Z,margin:H}=p.startRoad(L,z.pos.length/3),J=L.points.map(h),te=Math.max(.75,Math.min(20,L.width/2||2.5));if(L.bridge===!0){J.some((X,Q)=>Q&&_n(J[Q-1],X,n/2+te,i/2+te))&&me++,Ar(J,te,b.get(L),(...X)=>q(z,...X),m,P);continue}const F=Xo(J,te+H),R=L===e.roads[E]?J:e.roads[E].points.map(h);R.some((X,Q)=>Q&&_n(R[Q-1],X,n/2+te,i/2+te))&&ve++;let K=0;for(let X=1;X<J.length;X++){const[Q,fe]=J[X-1],[se,le]=J[X],re=se-Q,ye=le-fe,xe=Math.hypot(re,ye);if(xe<.01)continue;const Me=(we,Pe,Ie,Ee=0,Te=0)=>{const Oe=F[X-1],je=F[X],Ke=ye/xe,Ye=-re/xe;return[Q+re*we+Pe*((Oe?.[0]??Ke)*(1-we)+(je?.[0]??Ke)*we),Ie,fe+ye*we+Pe*((Oe?.[1]??Ye)*(1-we)+(je?.[1]??Ye)*we),Pe,K+xe*we,Ee,Te]},Ae=L.roadClass==="path"?.106:.12;for(const[we,Pe,Ie]of[[te+H,.087,Z],[te,Ae,P]]){const Ee=we===te?te:0;for(const[Te,Oe,je]of Ee?qo(b.get(L),K,xe):[[0,1,0]])q(z,Me(Te,we,Pe,Ee,je),Me(Te,-we,Pe,Ee,je),Me(Oe,-we,Pe,Ee,je),Me(Oe,we,Pe,Ee,je),Ie);for(const Te of X===1?[0,1]:[1]){if(F[X-1+Te])continue;const Oe=je=>[Q+re*Te+we*Math.cos(je*Math.PI/6),Pe-.009,fe+ye*Te+we*Math.sin(je*Math.PI/6)];for(let je=0;je<12;je++)O(z,Me(Te,0,Pe-.009),Oe(je),Oe(je+1),Ie)}}K+=xe}}if(k.length){p.startRoad({surface:"asphalt"},z.pos.length/3);const E=new Se(15329503);for(const[L,P,Z,H]of k)q(z,L,P,Z,H,E)}for(const[E,L]of D){if(!L.pos.length)continue;const P=new ft;if(P.setAttribute("position",new He(L.pos,3)),P.setAttribute("color",new He(L.rgb,3)),P.computeVertexNormals(),P.setAttribute("street",new He(L.attr,4)),E!=="roads"){const H=new Uint8Array(L.pos.length/3);for(const J of L.parts){H.fill(J.use,J.start,J.end);for(const te of J.low||[])H.fill(J.use+10,te,te+6)}P.setAttribute("facadeUse",new Po(H,1))}E==="roads"&&(p.bindRoads(P),l&&Ln(P,l));const Z=new it(P,E==="roads"?p.road:p.wall);Z.userData.siteBackdrop=!0,Z.userData.__noGtao=!0,Z.receiveShadow=!0,o.add(Z),L.mesh=Z,E==="skyline"&&(Z.name="원경 건물"),E!=="roads"&&A.push({mesh:Z,parts:L.parts,far:E==="skyline",outside:!1})}const T=Fr(_,h,l);T&&o.add(T);const $=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],B=nt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let W;const ee=Yo(m,C.userData.treeShadows);if(ee&&l){const E=ee.mesh.geometry;ee.mesh.geometry=Kn(E,l,!0),E.dispose()}return ee&&o.add(ee.mesh),{group:o,shore:y,count:oe,distantCount:ge,illustrated:ne,omitted:pe,cutRoads:ve,cutBridges:me,walls:m,level:l,setAerial(E){p.setAerial(E),M=E===!0,S()},baseAt:(E,L,P)=>U.get(E)?.base??l?.(L,P)??0,displayed:E=>!!U.get(E)?.mesh?.visible,lighting(E){C.userData.applyWater?.(E),C.userData.applySeason?.(E),T?.material.userData.weather(E.weather),p.apply(E),v=E.night;const L=E.sun;ee?.paint(E.weather,E.night,L?.dir?{dir:[-L.dir[0],L.dir[1],L.dir[2]]}:L,E.season)},update(E,L=!1){const P=n/2-E.position.x,Z=E.position.z-i/2,H=E.position.y;if(!W||W.x!==P||W.z!==Z||W.h!==H||W.walking!==L){W={x:P,h:H,z:Z,walking:L};let J=!1;for(const te of A)if(te.far){const F=Math.max(Math.hypot(P,Z),Math.hypot(n,i)/2)>=B;(F||te.outside)&&zo(te,$,P,H,Z,L),te.outside=F}else zo(te,$,P,H,Z,L)&&(J=!0);J&&ee?.refresh()}S()},dispose(){o.removeFromParent(),ee?.dispose(),C.removeFromParent();for(const E of C.children)E.geometry.dispose(),E.material.dispose();for(const E of o.children)E.geometry.dispose();T?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function Nr(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,n=t.sun;if(s.alt!==n.alt||s.az!==n.az||!s.dir||!n.dir||s.dir.length!==n.dir.length||s.dir.some((a,r)=>a!==n.dir[r]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Qr(e,t,s,n){const{scene:i,camera:a,w:r,d:c}=e;let l,o,f,d,u,h;const p=i.children.find(A=>A.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=i.children.filter(A=>A.userData.yardStripe),v=new Set,M={value:null},w=[-.55,.64,.53],S=m?Qi(e,p,n):null;let y=null,j=null;function b(){if(!(!o?.group.visible||!h))return p?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-c/2)}function x(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),l?.apply(null),d&&(d.visible=!1),o&&(o.group.visible=!1);for(const A of v)A.visible=!0;v.clear()}}function _(){if(f){if(o){o.group.visible=!0;for(const A of g)A.visible&&(v.add(A),A.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f)}if(d&&(d.visible=!0),l.apply({...f,mapped:!!o}),M.value=f.sun?.dir||w,o?.level&&!h&&(h=pi(i,o.level,{...f,w:r,d:c,groundSun:M,grain:l.grain,shore:o.shore})),h){const A=o.level,U=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:c/2,radius:U,height(N,O){const q=r/2-N,Y=O-c/2,oe=U/Math.max(U,Math.hypot(q,Y));return A(q*oe,Y*oe)}}}u.apply(f),h?S?.show(f,o,A=>{const U={...f,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),o.lighting(U),l.relight(),M.value=A?.dir||w}):S?.dispose(),n()}}function C(A,U=!1){if(U&&Nr(f,A)||!A&&!f)return;if(k(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(o?.dispose(),o=null),(!d||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(d?.dispose(),d=null),f=t.siteContext=A,!f){S?.dispose(),s("기본");return}try{l??=cr(e),u??=Ra(e),A.data&&!o&&(o=Br({...A,w:r,d:c,connected:m,wake:n}),i.add(o.group)),A.terrain&&!d&&(d=Oa({...A,w:r,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),d&&i.add(d)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),_()}catch(O){throw k(),S?.dispose(),d?.dispose(),d=null,o?.dispose(),o=null,f=t.siteContext=null,s("기본"),O}}function D(){k(),S?.dispose(),d?.dispose(),d=null,l?.dispose(),o?.dispose(),u?.dispose(),u=null,o=null,l=null,f=null}return t.siteContext&&C(t.siteContext),{beforeFrame(A){return j=A,n(),()=>{j===A&&(j=null)}},apply:C,suspend:k,resume:_,dispose:D,active:()=>!!f,clearOrbit(){const A=b();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,U)=>!!o?.group.visible&&ts(e,t,A,U,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=j;if(A&&(j=null,A(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const U=y&&a.near===y.near?y.base:a.near,N=a.position.y-(b()?.ground??0),O=Math.max(U,Math.min(12,N/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),y={base:U,near:O})}else x();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&$a(e.renderer.domElement,a,f.bearing),es(e,f,o,t.fp?.on||t.fp?.trans),!!l.update()||!!A}}}const Qt=(e,t,s)=>Math.max(t,Math.min(s,e));function Ur({data:e,bearing:t=180,offset:s=[0,0]},n,i,a){const r=b=>mt(b,t,s),c=[];for(const b of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Ba(b,r);if(!x||Xn(x[0],n,i,x.slice(1)))continue;const k=Math.sqrt(Ne(b,s,!0)),_=Qt(b.height||5,2,400);let C=0,D=0;for(const A of x[0])C+=A[0],D+=A[1];c.push({distance:k,height:_,angle:Math.atan2(C,D)})}c.sort((b,x)=>b.distance-x.distance);const l=e.roads.map(b=>Math.sqrt(Ne(b,s,!1))).sort((b,x)=>b-x),o=Math.max(n,i),f=c.slice(0,4),d=Math.max(0,...f.map(b=>b.height)),u=f[0]?.distance||0,h=l.length?Math.min(l[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let b=0;b<12;b++){const x=Math.PI-.58+b*Math.PI/6;let k=0;for(const _ of f){const C=Math.cos(x-_.angle);k+=(C>.65?-3:-C)/(1+_.distance/50)}k>g&&(g=k,m=x)}const v=dn({data:e,bearing:t,offset:s},n,i).filter(b=>b.kind!=="road"&&b.distance<100),M=v.filter((b,x)=>v.findIndex(k=>k.name===b.name)===x).slice(0,3);let w=p;if(M.length){let b=0,x=0;for(const k of M){const _=k.height>20?1.85:1;b+=_*k.x/k.distance,x+=_*k.z/k.distance,w=Math.max(w,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(b,x)>.45&&(m=Math.atan2(-b,-x))}const S=M.length&&e.extra?.length?1.06:Qt(.84+d*.002,.84,1.04),y=a>=1.8,j=Math.max(w*2/Qt(a,.42,1.22),Math.hypot(n,i)*(y?1.85:1.55)/Qt(a,.42,1));return{rx:S,ry:m,span:j,vx9:y?-.15:0,vy9:y?.087:0}}function el(e,t,s,n,i){if(!e?.data)return!1;const{rx:a,ry:r,span:c,vx9:l,vy9:o}=Ur(e,t,s,n.aspect),f={rx:a,ry:-r,zoom:.88,dk9:1,vx9:l,vy9:o};if(!i(f))return!1;const u=2*(Math.hypot(n.position.x-t/2,n.position.z-s/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...f,dk9:Math.max(1.5,c/u)})}export{Jr as Controls,el as moveOverview,Qr as siteView};
