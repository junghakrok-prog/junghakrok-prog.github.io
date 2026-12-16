const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as de,bT as Vt,j as I,cD as Fn,r as ha,_ as pa}from"./index-QOkxntxd.js";import{V as Ge,I as _n,D as Ft,y as xt,L as vt,B as ft,F as Xe,ay as mt,x as _t,M as st,f as Se,az as Eo,m as Hn,t as Ro,r as At,s as No,R as Ot,aA as Bo,ah as Dt,b as Gt,J as It,X as Dn,aw as ma,ao as zt,ap as Kn,aB as ga,n as hn,k as xa,aC as va,S as Wt,a9 as Lo,W as ba,ar as no,aD as ya,aE as oo,C as wa,aF as Ma,T as ka,a5 as Uo,aG as Sa,a2 as za,aH as ja}from"./vendor-three-BsLS6JRJ.js";import{n as pn,f as Ca,s as Rt,l as ao,t as $n,a as Ct,i as To}from"./siteSources-retry-kq5oA1ob.js";import{bH as Aa,bI as Ht,bJ as Pa,bK as gn,bL as Fa,bM as _a,bN as Vo,bO as Go,bP as Da,bQ as Ia,bR as Ea,bS as Ra,bT as Oo,bU as so,bV as io,bW as Na,bX as Ba,bY as La,bZ as Ua,b_ as Yn,b$ as Be,c0 as et,c1 as gt,c2 as In,c3 as Zn,c4 as Ta,c5 as Va}from"./usePreviewWarm-D7uzTrtT.js";import{l as xn,a as Ga,b as Oa,h as Wo,s as Wa,c as qa,d as qt,e as Xa,m as Ha,t as Ka}from"./siteEnvironment-retry-D-nb1LAk.js";import{b as ro}from"./siteLocator-retry-CQZfz6Cy.js";import{s as $a,l as Ya}from"./siteLookup-retry-CtScs7cS.js";import{a as Za,b as lo}from"./siteAerialConfig-D-pW6g7V.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-CnJHrAK_.js";import"./siteLots-retry-Cu2XIfb2.js";function Ja(e,t,s){const n=e*Math.PI/180,l=Math.sin(n),a=Math.cos(n);return Math.atan2(-l*t-a*s,a*t-l*s)*180/Math.PI}const sn=new WeakMap;function qo(e,t){e.style.setProperty("--north",t+"deg")}function Qa(e,t){const s=sn.get(e)||{};return s.node=t,sn.set(e,s),s.angle!=null&&qo(t,s.angle),()=>{s.node===t&&(s.node=null)}}function es(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,l=Math.round(Ja(s,n[0],n[2])*10)/10;let a=sn.get(e);a||sn.set(e,a={}),l!==a.angle&&(a.angle=l,a.node&&qo(a.node,l))}const nn=new WeakMap;function ts(e,t){const s={host:t};return nn.set(e,s),()=>{nn.get(e)===s&&nn.delete(e)}}function ns(e,t,s,n){const l=new Set,a=[];for(const r of e){const{x:c,y:i,name:o,half:f}=r,d=o.replace(/\s+/gu,"").toLowerCase();if(!(l.has(d)||c<f+5||c>t-f-5||i<32||i>s-6)&&!n.some(([u,h,p,m])=>c+f>u&&c-f<p&&i>h&&i-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(i-u.y)<34)&&(a.push(r),l.add(d),a.length===5))break}return a}function os([e,t,s],[n,l,a],r){const c=n-e,i=a-s;if(l<.75*Math.hypot(c,i))return!0;for(const{pts:o,H:f,owner:d}of r){const u=d?.H??f;if(u<=Math.min(t,l)||!d?.mesh?.visible)continue;let[h,p]=o.at(-1);for(const[m,g]of o){const v=m-h,y=g-p,M=c*y-i*v;if(Math.abs(M)>1e-8){const S=((h-e)*y-(p-s)*v)/M;if(S>0&&S<1&&t+S*(l-t)<u){const w=((h-e)*i-(p-s)*c)/M;if(w>=0&&w<=1)return!0}}h=m,p=g}}return!1}function as(e,t,s){const[n,l,a,r]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,l-4,a+4,r+4]}function ss({renderer:e,camera:t,w:s,d:n},l,a,r){const c=e.domElement,i=nn.get(c);if(!i)return;const{host:o}=i;if(!a?.group.visible||r){o.hidden=!0;return}o.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(i.signature===f&&i.layout===a&&i.width===c.width&&i.height===c.height)return;i.layout!==a&&(i.places=pn(l,s,n)),Object.assign(i,{layout:a,signature:f,width:c.width,height:c.height});const d=o.clientWidth,u=o.clientHeight;if(!(d>0&&u>0))return;const h=o.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...o.children],y=new Ge(s/2,2,n/2).project(t),M=(y.x+1)*d/2,S=(1-y.y)*u/2,w=[[M-22/m,S-20/m,M+22/m,S+18/m]],j=o.parentElement.querySelector(".ns-stamp");j&&w.push([j.offsetLeft-6,j.offsetTop-5,d,u]),w.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const b=w.map(A=>A.map(D=>D*m)),x=o.parentElement.parentElement;for(const A of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=A.getBoundingClientRect();D.width&&D.height&&b.push(as(h,D,p))}const k=[s/2-t.position.x,t.position.y,t.position.z-n/2];for(const A of i.places){const D=a.baseAt?.(A.block,A.x,A.z)??0;if(A.kind==="road"&&os([A.x,D+1,A.z],k,a.walls)||A.block&&!a.displayed(A.block))continue;const C=v.find(N=>N.dataset.place===A.name);if(C)for(const[N,R]of[[A.x,A.z],...A.near?[A.near]:[]])for(const O of A.height>12?[A.height+1,A.height*.53,A.height*.23]:[A.height+(A.kind==="park"?4:1)]){const X=new Ge(s/2-N,O+D,n/2+R).project(t);if(X.z>1||X.z<-1)continue;const $=(1+X.x)*d/2,ne=(1-X.y)*u/2;g.push({...A,node:C,x:$*m,y:ne*m,half:C.offsetWidth*m/2})}}const F=ns(g,d*m,u*m,b);for(const A of v){const D=F.find(C=>C.node===A);A.style.visibility=D?"visible":"hidden",D&&(A.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function is({camera:e,renderer:t,w:s,d:n,h:l,scene:a,canApproach:r},c,i,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||l||4,g=new Ge;let v=1/0,y=-1/0,M=1/0,S=-1/0;for(const b of[0,s])for(const x of[0,m])for(const k of[0,n]){if(g.set(b,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+h*(1+(f?g.y:g.x))/2,A=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,F),y=Math.max(y,F),M=Math.min(M,A),S=Math.max(S,A)}if(y-v>h*.46||S-M>p*.46)return!1;const w=(i-(v+y)/2)/Math.max(22,(y-v)*.55),j=(o-(M+S)/2)/Math.max(22,(S-M)*.55);return w*w+j*j<=1&&r?.(i,o)!==!1}function rs(e,t,s){let n;const l=()=>{n=null};function a(o){if(l(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function r(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&l()}function c(o){r(o);const f=n;if(l(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&o.target===d.element&&d.site.onBuilding(o.clientX,o.clientY)&&s(d)&&d.site.finishBuildingTap()}const i={pointerdown:a,pointermove:r,pointerup:c,pointercancel:l,wheel:l,blur:o=>{o.target===e&&l()},resize:l};for(const[o,f]of Object.entries(i))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{l();for(const[o,f]of Object.entries(i))e.removeEventListener(o,f,!0)}}const ls={spring:"04",summer:"07",autumn:"10",winter:"01"},cs=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function yt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:n,season:l,day:a,bearing:r,forecast:c}=e,i=l==="now"?s.slice(0,10):s.slice(0,5)+ls[l]+"-15",o=a==="now"?s.slice(11,16):a,f=u=>Aa({...n,date:i,time:u,bearing:r});let d=f(o>"17:00"?"17:00":o);return d&&d.alt<=0&&o<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:l==="now"?cs(+i.slice(5,7)):l,weather:c?.weather||e.weather}}function fs(e,t,s,n=globalThis){let l=!1,a,r,c;const i=()=>{l||(l=!0,a?.(),r!==void 0&&n.clearTimeout(r),t=s=a=r=c=null)},o=f=>{if(l)return;const d=s;i(),d(f)};return e.then(f=>{if(l)return;const d=t();if(!f.detail||!d?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(u=>{l||o({...c,...u,detail:null})}),a=d.beforeFrame(()=>o(c)),r=n.setTimeout(()=>o(c),100)}),i}const us={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ds(e,t,s,n,l){const a=e[t-1],r=e[t];let c=a[0]+s*(r[0]-a[0]),i=a[1]+s*(r[1]-a[1]),o=0;for(let f=l>0?t:t-1;f>=0&&f<e.length&&o<n;f+=l){const[d,u]=e[f],h=Math.hypot(d-c,u-i);if(!h)continue;const p=Math.min(n-o,h);c+=(d-c)*p/h,i+=(u-i)*p/h,o+=p}return{x:c,y:i,length:o}}function hs({road:e,index:t,along:s,len:n},l){if(typeof l?.elevation!="function"||e.bridge)return;const a=p=>ds(e.points,t,s/n,50,p),r=a(-1),c=a(1),i=r.length+c.length,o=c.x-r.x,f=c.y-r.y;if(i+1e-9<Math.max(50,(l.resolution||30)*1.6)||Math.hypot(o,f)<.9*i)return;const d=l.elevation(c.x,c.y)-l.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,i*.035))return;const u=Math.atan2(o*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function ps(e,t,s){const n=Ca(e,t);if(!n)return"";const l=n.road,a=l.width>0?"폭 "+(l.estimated?"약 ":"")+Math.round(l.width*10)/10+"m":"";return["인접 도로",us[l.surface],l.lanes&&l.lanes+"차로",a,hs(n,s)].filter(Boolean).join(" · ")}const ms={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},rn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ke=[0,0];function ln(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function gs({tiles:e,canvas:t}){const[s,n]=de.useState(!1);return de.useEffect(()=>{if(s)return;let l;const a=t.parentElement;function r(o){(o.target===t||o.target.closest?.(".ns-compass"))&&n(!0)}function c(){clearTimeout(l),document.hidden||(l=setTimeout(()=>n(!0),5200))}c(),document.addEventListener("visibilitychange",c);const i=["pointerdown","wheel","click"];for(const o of i)a?.addEventListener(o,r,{capture:!0,passive:!0});return()=>{clearTimeout(l),document.removeEventListener("visibilitychange",c);for(const o of i)a?.removeEventListener(o,r,!0)}},[t,s]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:s?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function xs({shown:e,children:t,overlap:s,canvas:n}){const[l,a]=de.useState(!1);de.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const r=de.useRef(null);Vt.useLayoutEffect(()=>{const o=r.current.closest(".ns-stamp"),f=o.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[n]),de.useEffect(()=>{function o(f){const d=r.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),i=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[l&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(gs,{canvas:n,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:r,className:s?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":i,title:i,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+rn[e.forecast.weather]:rn[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Oo,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ln(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function vs({canvas:e,action:t,onPress:s}){const n=de.useRef(null),[l,a]=de.useState(null);return Vt.useLayoutEffect(()=>{const r=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(r.querySelector(".ns-dial-slot"));c();const i=new MutationObserver(c);return i.observe(r,{subtree:!0,childList:!0}),()=>i.disconnect()},[e]),Vt.useLayoutEffect(()=>l?Qa(e,n.current):void 0,[e,l]),l&&Fn.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:r=>r.stopPropagation(),onClick:s,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((r,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:r})},r)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),l)}function bs({canvas:e,state:t,dimensions:s}){const n=de.useRef(null);Vt.useLayoutEffect(()=>ts(e,n.current),[e,t,s]);const l=pn(t,...s);return I.jsx("div",{className:"ns-places",ref:n,children:l.filter((a,r)=>l.findIndex(c=>c.name===a.name)===r).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function ys({data:e,offset:t,setOffset:s,bearing:n,dimensions:l,addressPin:a}){const[r,c]=l,i=de.useMemo(()=>Vo(e,n,t,r,c),[e,n,t,r,c]),o=de.useMemo(()=>Go(e,a,t),[e,a,t]),f=La(e),d=e.roads.filter(y=>y.bridge),[u,h]=de.useState(null),p=Ua(e,n,t,r,c),m=y=>y.map(([M,S])=>M+","+-S).join(" "),g=de.useRef(null),v=y=>{const M=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(M.x),-Math.round(M.y)];if(Yn(e,S))return h(e);h(null),s(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:y,east:M,north:S,south:w},j)=>I.jsx("rect",{x:y,y:-S,width:M-y,height:S-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((y,M)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+M)),e.roads.map((y,M)=>!y.bridge&&I.jsx("polyline",{points:m(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},M)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((y,M)=>I.jsx("polyline",{points:m(y.points),strokeWidth:y.width+1.8,stroke:ro.edge},"edge"+M)),d.map((y,M)=>I.jsx("polyline",{"data-bridge":"",points:m(y.points),strokeWidth:y.width,stroke:ro.deck},"deck"+M))]}),e.buildings.map((y,M)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},M)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-r/2,y:-c/2,width:r,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:ln(!0,!1)})]}),(i.building||i.road||i.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[i.road?"도로와 겹칠 수 있습니다. ":"",i.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",i.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!i.building&&!i.road&&!i.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),s(Ke)},children:"중심 복원"})]})]})}function cl({onSiteRegion:e,commit:t,beginScene:s,records:n,setRecords:l,api:a,active:r,hidden:c,close:i,clearRef:o,onLight:f,photoMode:d}){const[u,h]=de.useState(""),[p,m]=de.useState([]),[g,v]=de.useState(Ht),y=!!g.city&&!u.trim(),M=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=de.useRef(null);de.useEffect(()=>()=>S.current?.abort(),[r,n]);const[w,j]=de.useState(null),[b,x]=de.useState(null),[k,F]=de.useState(Ke),[A,D]=de.useState(null),C=de.useMemo(()=>Pa(b,k),[b,k]),[N,R]=de.useState("now"),[O,X]=de.useState("now"),[$,ne]=de.useState("clear"),[te,me]=de.useState(null),[ve,Me]=de.useState(!0),V=de.useMemo(()=>Rt(C,k,te),[C,k,te]),ce=V??te??180,ge=de.useMemo(()=>ps(C,k,w),[C,k,w]),[z,U]=de.useState(null),[K,B]=de.useState(""),[W,J]=de.useState(""),[E,T]=de.useState(null),[P,H]=de.useState(null),[q,Y]=de.useState(null),fe=de.useRef(null),Q=de.useRef(null),_=de.useRef(null),[L,ee]=de.useState(!1);Vt.useImperativeHandle(t,()=>je);function se(G,ae=P){const oe=G.read();G.overview(ae)&&(_.current||(_.current=oe),ee(!0))}function Z(G){return!_.current||!G?.move(_.current)?!1:(_.current=null,ee(!1),!0)}de.useEffect(()=>{if(!(!L||c||d||!P?.data))return rs(window,()=>a.current?.review,Z)},[a,L,c,d,P?.data]);const re=()=>a.current?.review,ue=gn.address||!!n,le=()=>{S.current?.abort(),fe.current?.abort(),fe.current=null,J("")};function ie(){Z(re()),le(),H(null),Y(null),re()?.site.apply(null)}de.useEffect(()=>{if(!P?.data)return;const G=a.current?.review?.element;if(!G)return;const ae=()=>{const oe=a.current?.review;oe?.element===G&&Y(oe.site.summary())};return G.addEventListener("neo-site-layout",ae),ae(),()=>G.removeEventListener("neo-site-layout",ae)},[a,P?.data]),de.useEffect(()=>{o.current=ie}),de.useEffect(()=>{d&&Z(a.current?.review)},[a,d]),de.useEffect(()=>()=>{o.current=null,fe.current?.abort()},[o]);function be(){ie(),me(null),D(null),m([]),x(null),j(null),F(Ke),U(null),B("")}function ye(G){be(),D(G),g.province||h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6))}async function xe(G,ae){le();const oe=new AbortController;fe.current=oe,J(G),B("");try{const ke=await ae(oe.signal);oe.signal.aborted||ke()}catch(ke){oe.signal.aborted||B(ke instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ke.message||"지금은 불러올 수 없습니다.")}finally{fe.current===oe&&le()}}async function je(G,ae,oe,ke,he,pe){s?.();const we={...G,bearing:Rt(G.data)??180,season:"now",day:"now",offset:Ke,weather:"clear"},We=await Fa(re,he,Ie=>Ie.site.apply(yt(we)));if(he.aborted||!We)return;const{pin:nt,regional:qe}=we;(we.data?.extra?.length||we.data?.places?.length&&pn(we,...We.dimensions).some(Ie=>Ie.kind!=="road"&&Ie.distance<100))&&se(We,we),pe&&e?.(pe),v(oe),me(null),F(Ke),h(oe.province?ke:ae||nt.latitude.toFixed(6)+", "+nt.longitude.toFixed(6)),D({...nt,addressPin:we.addressPin,regional:qe,osm:we.osm,officialAddress:we.officialAddress}),Me(!qe),x(we.data),j(we.terrain),U(we.forecast),H(we),Y(We.site.summary()),f(We.light()),B(qe?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":we.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":we.data?!we.detail&&!we.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ae(){if(be(),v(Ht),h(""),!navigator.geolocation)return B("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");xe("위치 확인 중",async()=>{const G=await new Promise((ke,he)=>navigator.geolocation.getCurrentPosition(ke,()=>he(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ae=io(G.coords.latitude+", "+G.coords.longitude);if(!ae)throw new Error("국내 위치만 지원합니다.");const oe=Na(ae,G.coords.accuracy);return()=>{oe.exact?(D(oe),h(ae.latitude+", "+ae.longitude)):m([oe]),B(oe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Pe(G){const ae=G||u;Q.current?.querySelector('input[type="search"]')?.blur();const oe=!g.province&&io(ae,{allowCenter:!1});if(oe)return ye(oe);be(),xe("주소 찾는 중",async ke=>{const he=await Ya(ae,ke,n,g),[pe]=he;if(he.length===1&&!pe.confirmPlace&&!pe.regional&&!pe.missingRoads?.length&&(pe.source!=="Esri_KR"||pe.singleBuilding)){const we=await xn(pe,ke,N==="now"&&O==="now"&&$==="clear",!0,!0);return()=>{D(pe),x(we.data),Me(!0),j(we.terrain),U(we.forecast),it({...we,offset:Ke,bearing:Rt(we.data)??180,season:N,day:O,weather:$})}}return()=>{m(he),he.length?he[0].warning&&!(he[0].lot&&he[0].verifyOnMap)?B(he[0].warning):he[0].regional&&!y&&B("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):B("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Ee(G){T(null),xe("현장 이동 중",async ae=>{const oe=await xn(G,ae,N==="now"&&O==="now"&&$==="clear",!0,!0);return()=>{D(G),Me(!0),F(Ke),x(oe.data),j(oe.terrain),U(oe.forecast),v(Ht),m([]),h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6)),it({...oe,offset:Ke,bearing:te??Rt(oe.data)??180,season:N,day:O,weather:$})}})}function Ce(){xe("주변 지도 읽는 중",async G=>{const[ae,oe]=await Promise.allSettled([Ga(A,G),Oa(A,{signal:G})]);if(ae.status==="rejected")throw ae.reason;const ke=ae.value,he=[];return Ba(ke)?(oe.status==="rejected"&&he.push("먼 지형은 불러오지 못했습니다."),()=>{x(ke),j(oe.value||null),Me(!0),F(Ke),k!==Ke&&U(null),B(he.join(" "))}):()=>B(ke.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const He=A&&_a(A,k);function Le(){ie(),U(null),xe("예보 확인 중",async G=>{const ae=await ao(He,{signal:G,accepted:!0});return()=>{U(ae),X("now"),R("now")}})}de.useEffect(()=>{r||le()},[r]);function tt(){if(!A&&(u.trim()||g.province||p.length)){if(!p.length)return Pe();const ae=Q.current?.querySelector(".ns-options");ae?.scrollIntoView({block:"nearest"}),ae?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!b&&!z&&!P)return xe("선택한 현장 불러오는 중",async ae=>{const oe=await xn(A,ae,A.regional||N==="now"&&O==="now"&&$==="clear",!1,!0);return()=>{x(oe.data),Me(!A.regional),j(oe.terrain),U(oe.forecast),it({...oe,osm:oe.osm||A.osm,offset:Ke,bearing:Rt(oe.data,Ke,te)??te??180,season:N,day:O,weather:$})}});if(z&&z.expiresAt<=Date.now())return U(null),B("예보가 만료되었습니다. 다시 조회해 주세요.");const G={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:so(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:He||{latitude:36.8,longitude:127},bearing:ce,season:N,day:O,weather:$,data:ve?C:null,terrain:ve?w:null,offset:k,forecast:z};P?.detail&&G.data&&P.data===G.data&&P.offset===G.offset&&P.pin?.latitude===G.pin.latitude&&P.pin?.longitude===G.pin.longitude&&P.forecast===G.forecast&&P.terrain===G.terrain&&P.season===G.season&&P.day===G.day&&P.weather===G.weather&&(G.detail=P.detail),it(G)}function it(G){const ae=re();if(!ae)return B("3D 화면을 준비 중입니다.");try{const oe=yt(G);ae.site.apply(oe),G.data&&(!P?.data||L&&(G.data!==P.data||G.offset!==P.offset||G.bearing!==P.bearing))&&se(ae,G),G.data||Z(ae),H(G),Y(ae.site.summary()),f(ae.light()),G.detail&&fe.current&&(fe.current=null,J("")),i()}catch{ie(),B("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}de.useEffect(()=>{if(!P?.detail||r)return;let G=!1;const ae=fs(P.detail,()=>a.current?.review?.site,({forecast:oe,terrain:ke,data:he=P.data,detail:pe=null})=>{if(G||!a.current?.review)return;const we={...P,detail:pe,forecast:oe,terrain:ke,data:he};try{a.current.review.site.apply(yt(we),!0),he!==P.data&&(x(he),Y(a.current.review.site.summary())),U(oe),j(ke),H(we),pe||B(oe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const We={...P,detail:pe};a.current.review.site.apply(yt(We)),H(We),B(pe?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{G=!0,ae()}},[a,P,r]),de.useEffect(()=>{if(!P)return;const G=new AbortController;let ae=!1;async function oe(){if(!(document.hidden||ae||G.signal.aborted)){ae=!0;try{let he=P;if(P.forecast)try{const pe=await ao(P.pin,{signal:G.signal,accepted:!0});if(G.signal.aborted)return;(pe.time!==P.forecast.time||pe.expiresAt!==P.forecast.expiresAt)&&(he={...P,forecast:pe},H(he),U(we=>we===P.forecast?pe:we))}catch{if(G.signal.aborted)return;if(U(null),P.data){const pe={...P,forecast:null};a.current?.review?.site.apply(yt(pe)),H(pe),B("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Z(a.current?.review),H(null),a.current?.review?.site.apply(null),B("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(he.day==="now"||he!==P)&&a.current?.review?.site.apply(yt(he),!0)}catch{Z(a.current?.review),H(null),B("현장을 다시 적용해 주세요.")}finally{ae=!1}}}const ke=setInterval(oe,6e4);return document.addEventListener("visibilitychange",oe),()=>{clearInterval(ke),G.abort(),document.removeEventListener("visibilitychange",oe)}},[a,P]);const rt=(G,ae,oe,ke)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":G,children:Object.entries(ae).map(([he,pe])=>I.jsx("button",{type:"button","aria-pressed":String(oe)===he,onClick:()=>ke(he),children:pe},he))}),[ut,ze]=re()?.dimensions||[],De=de.useMemo(()=>P?.data?.full&&ut&&ze?Vo(P.data,P.bearing,P.offset,ut,ze):null,[P,ut,ze]),Re=q?.cutRoads||De?.road,Ne=q?.omitted||De?.building,Ue=q?.cutBridges||De?.bridge,Oe=Ue?Re?"도로·교량":"교량":"도로",Ve=de.useMemo(()=>Go(P?.data,P?.addressPin,P?.offset),[P]),Fe=re()?.bounds();return I.jsxs(I.Fragment,{children:[E&&P&&!c&&I.jsx(Da,{api:a,bearing:P.bearing,points:E,initialIndex:0,onPick:Ee,onClose:()=>T(null)}),P?.data?.places?.length>0&&L&&!d&&!c&&Fe&&re().element.parentElement&&Fn.createPortal(I.jsx(bs,{canvas:re().element,state:P,dimensions:re().dimensions}),re().element.parentElement),P&&!c&&Fe&&re().element.parentElement&&Fn.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":P.bearing,"data-buildings":P.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Fe.width-24)+"px"},children:[P.data&&!d&&I.jsx(vs,{canvas:re().element,action:L?"내 건물 확대":"주변 조감도",onPress:()=>L?Z(re()):se(re())}),A&&!d&&!P.regional&&I.jsxs("button",{type:"button",className:"ns-move",disabled:!!W,onClick:()=>T([{...P.pin,label:"현재 현장",addressPin:P.addressPin,osm:P.osm,officialAddress:P.officialAddress}]),children:[W||"위치 옮기기",Ve&&!W&&I.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),I.jsxs(xs,{canvas:re().element,shown:P,overlap:!!(Re||Ue||Ne),children:[P.data?.missing||P.data?.truncated||!P.data&&P.emptyMap?I.jsx("span",{className:"ns-risk",children:P.emptyMap?"지도 자료 없음":P.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Re||Ue||Ne?I.jsx("span",{className:"ns-risk",children:Re||Ue?Oe+" 겹침 가능 · "+(Ne?"건물 겹침 가능":Ue?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ve?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),re().element.parentElement),r&&I.jsxs("div",{className:"ns-editor",ref:Q,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),P?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{L?Z(re()):se(re()),i()},children:L?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Ae,children:"내 위치"})]}),I.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",I.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),I.jsx(Ia,{region:g,onChange:G=>{be(),v(G),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Ea(g),onKeyDown:G=>{G.key==="Enter"&&!G.nativeEvent.isComposing&&(u.trim()||y)&&!W&&(G.preventDefault(),Pe())},onChange:G=>{be();const ae=G.target.value;h(ae),S.current=$a(ae,g,n,oe=>{!oe[0].exact&&(!oe[0].regional||oe[0].lot)&&m(oe)})}}),!M&&I.jsx("button",{type:"button",disabled:!u.trim()&&!y||!!W,onClick:()=>Pe(),children:y?"지도":ue?"검색":"위치 설정"})]}),p.length>0&&I.jsx(Ra,{api:a,bearing:te,openMap:y&&p[0]?.regional,points:p,onPick:ye,onDirect:Ee,editor:!0,onAlternate:G=>{const ae=g.town&&(!/[읍면]$/.test(g.town)||g.village)?G.number:G.address;h(ae),Pe(ae)}}),(g.province||p[0]?.regional||A?.regional)&&I.jsx(Oo,{}),p[0]?.source==="OpenStreetMap"&&ln(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:gn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:G=>{const ae=G.target.files[0];ae&&(be(),l(null),xe("주소록 확인 중",async()=>{if(ae.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const oe=JSON.parse(await ae.text());if(!Array.isArray(oe)||!oe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{l(oe),B("주소록 "+oe.length+"건을 열었습니다.")}}))}})]}),A&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!A.regional&&I.jsx("button",{type:"button",disabled:!!W,onClick:Ce,children:"주변 지도 보기"}),gn.weather&&I.jsx("button",{type:"button",disabled:!!W,onClick:Le,children:"현재 예보 조회"})]})]}),W&&I.jsx("div",{role:"status",children:W}),K&&I.jsx("div",{role:"status",className:"ns-notice",children:K}),b&&I.jsxs(I.Fragment,{children:[ut&&ze?I.jsx(ys,{addressPin:so(A),data:C,offset:k,setOffset:G=>{le(),U(null),F(G)},bearing:ce,dimensions:[ut,ze]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&I.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:ve,onChange:G=>Me(G.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",V!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[V!=null&&I.jsx("button",{type:"button","aria-pressed":te==null,onClick:()=>me(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((G,ae)=>I.jsx("button",{type:"button","aria-pressed":(V==null?ce:te)===ae*90,onClick:()=>me(ae*90),children:G},G))]}),ge&&I.jsx("small",{className:"ns-street",children:ge}),b&&V==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:G=>me(+G.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),rt("계절",{now:"현재",...ms},N,G=>{R(G),U(null)}),rt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,X),I.jsx("b",{children:"날씨"}),rt("날씨",rn,z?"":$,G=>{ne(G),U(null)}),z&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[rn[z.weather]," · ",z.temperature," °C · 풍속 ",z.wind," m/s"]}),I.jsxs("small",{children:[z.time.replace("T"," ")," 한국 시각부터 ",z.periodHours,"시간 예보 · 강수량 ",z.precipitation,"mm"]}),ln(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",ve&&b?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),q&&P?.data===C&&ve&&P.bearing===ce&&P.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",q.buildings,"개",q.illustrated?" · 대장 면적 기반 배치 추정 "+q.illustrated+"개":""," · 겹친 윤곽 ",q.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",q.cutRoads,"곳",q.cutBridges?" · 교량 "+q.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{be(),v(Ht),l(null),h(""),X("now"),R("now"),ne("clear"),f(re()?.light()),i()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!W,onClick:tt,children:"3D에 적용"})]})]})]})}const Nt=(e,t)=>e[0]-t[0]||e[1]-t[1],dt=e=>e[0]+","+e[1],ws=(e,t,s)=>{const n=t[0]-e[0],l=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1];return n*a+l*r>0&&Math.abs(n*r-l*a)<1e-7},Ms=Math.tan(Math.PI/8);function En(e,t,s){const n=t[0]-e[0],l=t[1]-e[1],a=s[0]-t[0],r=s[1]-t[1],c=n*a+l*r;return c>0&&Math.abs(n*r-l*a)<=c*Ms}const ks=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Rn(e){return Xo(e)}const Ss=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function zs(e,t){return!Ss.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function js(e){if(e.roads.length<2)return e;const t=new Map;if(Xo(e.roads,t),!t.size)return e;function s(l){const a=new Set,r=[];for(const c of l){const i=t.get(c);i?a.has(i)||(a.add(i),r.push(i)):r.push(c)}return r}const n={...e,roads:s(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:s(e.full.roads)}),n}function Xo(e,t){const s=[],n=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const i=[];for(const f of c.points){const d=i.at(-1);(!d||Nt(d,f))&&i.push(f)}if(i.length<2)continue;const o={...c,points:i,sourceRoad:c};s.push(o);for(const f of[0,i.length-1]){const d=dt(i[f]);n.has(d)||n.set(d,[]),n.get(d).push({row:o,i:f})}}for(const{points:c}of s)for(let i=1;i<c.length-1;i++)n.delete(dt(c[i]));const l=new Map;for(const c of n.values()){if(c.length!==2)continue;const[i,o]=c;if(i.row===o.row||!ks(i.row,o.row)||t&&!zs(i.row,o.row))continue;const f=({row:d,i:u})=>d.points[u?u-1:1];En(f(i),i.row.points[i.i],f(o))&&l.set(dt(i.row.points[i.i]),c)}const a=new Set,r=[];for(const c of s){if(a.has(c))continue;const i=l.has(dt(c.points[0]));if(i&&l.has(dt(c.points.at(-1)))||t&&!i&&!l.has(dt(c.points.at(-1))))continue;const o=[];let f=c,d=i;const u=[];for(;f&&!a.has(f);){a.add(f),o.push(f.sourceRoad);const p=d?f.points.slice().reverse():f.points;for(const g of p){const v=u.at(-1),y=u.at(-2);v&&!Nt(v,g)||(y&&ws(y,v,g)&&Math.hypot(g[0]-y[0],g[1]-y[1])<2e3&&u.pop(),u.push(g))}const m=l.get(dt(p.at(-1)))?.find(g=>g.row!==f);f=m?.row,d=!!m?.i}Nt(u[0],u.at(-1))>0&&u.reverse();const h={...c.sourceRoad,points:u};if(t){if(o.length>1)for(const p of o)t.set(p,h)}else r.push(h)}if(!t){for(const c of s)a.has(c)||r.push(c.sourceRoad);return r.sort((c,i)=>Nt(c.points[0],i.points[0])||Nt(c.points.at(-1),i.points.at(-1))||c.width-i.width)}}function Cs(e){if(!e.some(l=>l[8]))return new _n;const t=new _n(1,1,1,4,1,4),s=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let l=0;l<s.count;l++){const a=s.getX(l),r=s.getZ(l),c=Math.max(Math.abs(a),Math.abs(r));if(!c)continue;const i=Math.hypot(a,r);s.setX(l,c*a/i),s.setZ(l,c*r/i),n.getY(l)||n.setXYZ(l,a/i,0,r/i)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[n],t}function As(e,t,{e:s,s:n}){const l=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(l),r=e.get(s.line)||[];for(const c of[-1,1]){const i=n+c*s.r/l,o=Math.min(1.5,.38*s.r);i<-o||i>t.length+o||r.push({c:t,side:c,at:i,half:a})}r.length&&e.set(s.line,r)}function Ps(e,t,s,n){if(!t?.length)return[];const{a:l,b:a,normalA:r,normalB:c,side:i,width:o}=e,f=[(l[1]-a[1])/n,(a[0]-l[0])/n],d=(M,S=f)=>M.map((w,j)=>w-i*(o/2+.15)*S[j]),u=d(l,r),h=d(a,c),[p,m]=s(u),[g,v]=s(h),y=[];for(const M of t){if(M.side!==i)continue;const{c:S,at:w,half:j}=M,b=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(b)<.76*Math.hypot(g-p,v-m)||Math.abs(b)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/b,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(v-m)*x)*S.dz;if(Math.abs(k-w)>1.6)continue;const F=x*n,A=j*n/Math.abs(b);if(F+A+1.2<0||F-A-1.2>n)continue;const D=u.map((C,N)=>C+(h[N]-C)*x);y.push({lo:F-A,hi:F+A,point:D})}return y}function Fs(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:n,hi:l,point:a})=>t>n-1.2&&t<l+1.2&&Be(e,a,!1)<2.25)}function _s(e,t){const s=[];for(const{lo:l,hi:a}of e)for(const r of[l-1.2,l,a,a+1.2])r>.001&&r<t-.001&&s.push(r);function n(l){let a=0;for(const{lo:r,hi:c}of e)a=Math.max(a,1-Math.max(r-l,l-c,0)/1.2);return a}return{rows:s,depth:n}}const Ho=new Set(["primary","secondary","tertiary"]),Ko=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Nn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Ut=e=>e!=null&&!["no","false","0"].includes(String(e));function Ds(e){return e.frontage===!1?!1:(Ho.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Ut(e.bridge)&&!Ut(e.tunnel)&&!e.tracktype&&!Ut(e.ramp)&&!Ut(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ko.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Is(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Es(e){const t=[];for(const s of e.slice(0,650)){const n=s?.points;if(!Array.isArray(n)||n.length<3||n.length>128||!n.every(Nn))continue;let l=0,a=0;for(const[r,c]of n)l+=r,a+=c;t.push([l/n.length,a/n.length])}return t}function Rs({a:e,dx:t,dy:s,length:n},l){let a=0;for(const[r,c]of l){const i=r-e[0],o=c-e[1],f=i*t+o*s;if(f>=-30&&f<=n+30&&Math.abs(t*o-s*i)<=60&&++a>=3)return!0}return!1}function Ns(e,t){const{line:s,a:n,dx:l,dy:a,length:r}=e;let c=0,i;for(const o of t){if(o.line===s||!(o.oneway||e.oneway)||Math.abs(o.dx*l+o.dy*a)<.94)continue;const f=o.a[0]-n[0],d=o.a[1]-n[1],u=f*l+d*a,h=u+o.length*(o.dx*l+o.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(r,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*r,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((p+m)*.5-u)/(h-u),y=l*d-a*f+v*o.length*(l*o.dy-a*o.dx),M=(s.width+o.line.width)*.5;if(Math.abs(y)<M*.55||Math.abs(y)>M+10)continue;const S=y>0?1:2;if(g){const w=i;if(i={q:o,side:S,span:m-p},!w||w.side!==S||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*l+o.dy*a)<1-1e-8||w.span+m-p<r-1e-8)continue}c|=S}return c}function Bs(e,t,s){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const l=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=s*l;(n<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(l):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Ls(e){if(!Array.isArray(e?.roads))return[];const t=Es(Array.isArray(e.buildings)?e.buildings:[]),s=[],n=[];let l=2048;for(const r of e.roads.slice(0,130)){if(!r||!Ds(r)||!Array.isArray(r.points))continue;const c=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,i=Ut(r.oneway)||r.paintFlow==="one-way";for(let o=1;o<r.points.length&&l>0&&s.length<768;o++,l--){const f=r.points[o-1],d=r.points[o];if(!Nn(f)||!Nn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&s.push({line:r,explicit:c,oneway:i,index:o,a:f,b:d,dx:u/p,dy:h/p,length:p})}}s.sort((r,c)=>Number(c.explicit)-Number(r.explicit));const a=new Map;for(const r of s){const{line:c,a:i,b:o,dx:f,dy:d,explicit:u}=r,h=c.lanes>=4&&c.width>=10&&Ko.has(c.surface);if(!u&&(!Ho.has(c.roadClass)||c.width<5||!h&&!Rs(r,t)))continue;const p=Ns(r,s),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||Is(c,g)===!1)continue;const v=g>0?c.walkWidthLeft:c.walkWidthRight,y=Number.isFinite(v)&&v>=.8&&v<=10?v:m,M=g*(c.width*.5+y*.5+.15),S=([b,x])=>[b-d*M,x+f*M],w={a:S(i),b:S(o),width:y,owner:c,side:g},j=a.get(g);if(j?.line===c&&Bs(j,{...r,edge:w},M),a.set(g,{...r,edge:w}),n.push(w),n.length===384)return n}}return n}const co=e=>Number.isFinite(e)&&Math.abs(e)<=et+.01,Us=e=>Array.isArray(e)&&e.length===2&&co(e[0])&&co(e[1]),Jn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Us),vn=e=>Jn(e,3)&&Math.abs($n(e))>2,bn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],cn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Bn=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Ts({latitude:e,longitude:t}={}){const s=[[0,-et],[0,et],[1,-et],[1,et]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,l=2**14,a=2*Math.PI*6378137*Math.cos(n)/l,r=(t+180)*l/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*l/2;s.push([0,(Math.round(r)-r)*a],[1,(c-Math.round(c))*a])}return(n,l)=>s.some(([a,r])=>Math.abs(n[a]-r)<.05&&Math.abs(l[a]-r)<.05)}function $o(e,t,s,n){const l=cn(t,s);if(l<2)return!1;const a=(s[0]-t[0])/l,r=(s[1]-t[1])/l,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*r,i=d=>(d[0]-t[0])*r-(d[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=l+1.5&&Math.abs(o-f)>=.96*cn(e.a,e.b)&&Math.max(Math.abs(i(e.a)),Math.abs(i(e.b)))<=n}function Vs(e,t,s,n){const l=e.full?.roads||e.roads;if(!Array.isArray(l)||l.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(r.kind==="hedge")continue;const c=Bn(r.a,r.b,.5);for(const i of s){const o=i.points;if(a-=o.length,a<0)return;if(i.holes?.length||!o.some((u,h)=>{const p=o[(h+1)%o.length];return!n(u,p)&&$o(r,u,p,8)}))continue;const f=Be(i,c,!0);if(f<.25||f>64)continue;l.every(u=>!Jn(u?.points,2)||(a-=u.points.length,a<0)?!1:Be(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function Gs(e){const t=[],s=Ts(e?.origin||{}),n=new Set;let l=1600;function a(o,f,d,u=!1){const h=cn(o,f);if(h<.5||h>l||t.length>=160||s(o,f))return;const p=[o,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),l-=h,t.push({a:o.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const o of bn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(o?.kind)||!Jn(o.points,2))){for(let f=1;f<o.points.length;f++)if(a(o.points[f-1],o.points[f],o.kind),t.length>=160||l<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=bn(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!vn(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs($n(o.points))>=240});if(!r.length)return t;if(!e.estates?.length)return Vs(e,t,r,s),t;const c=t.filter(o=>o.kind!=="hedge");let i=5e5;for(const o of bn(e.estates,20)){if(!vn(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:d=[]}=o;if(!Array.isArray(d)||d.length>16||!d.every(vn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(i-=u,i>=0&&Be(o,p,!0)===0);if(!r.some(p=>p.points.every(h))){if(i<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=cn(m,g);if(s(m,g))continue;for(const x of c)!x.residential&&$o(x,m,g,1.5)&&(x.residential=!0);if(v<6||t.length>=160||l<.5)continue;const y=(g[0]-m[0])/v,M=(g[1]-m[1])/v,S=x=>(x[0]-m[0])*y+(x[1]-m[1])*M,w=x=>Math.abs((x[0]-m[0])*M-(x[1]-m[1])*y)<1.5;if(t.some(x=>w(x.a)&&w(x.b)&&Math.min(S(x.a),S(x.b))<v&&Math.max(S(x.a),S(x.b))>0))continue;const j=Math.ceil(v/32),b=Math.min(3,v*.2)/v;for(let x=0;x<j&&(a(Bn(m,g,x/j+b),Bn(m,g,(x+1)/j-b),"hedge",!0),!(t.length>=160||l<.5));x++);}}return t}function Yo(e,t,s,n,l=[0,0],a){const r=Ls(e),c=Gs(e),i=[];if(!r.length&&!c.length)return i;const o=(w,j)=>w&&w[0]*w[0]+w[1]*w[1]>4/3?Math.hypot(...w)*(j/2+.15):0,f=r.reduce((w,j)=>Math.max(w,j.width*.5+.75,o(j.normalA,j.width),o(j.normalB,j.width)),2),d=new Map,u=w=>Math.floor(w/14),h=e.full||e;let p=42e3,m=12e5;function g(w,j,b=!1,x=!1){const k=w.points;if(!k?.length)return;let F=1/0,A=1/0,D=-1/0,C=-1/0;for(const[O,X]of k)F=Math.min(F,O),D=Math.max(D,O),A=Math.min(A,X),C=Math.max(C,X);const N=j+f,R={row:w,r:j,closed:b,gate:x,cost:k.length+(w.holes||[]).reduce((O,X)=>O+X.length,0)};for(let O=u(F-N);O<=u(D+N);O++)for(let X=u(A-N);X<=u(C+N);X++){if(--p<0)return;const $=O*100+X;d.has($)||d.set($,[]),d.get($).push(R)}}for(const w of h.roads||[])w.bridge||g(w,Math.min(20,w.width/2||2.5)+.33);for(const w of h.buildings||[])g(w,.32,!0);for(const w of e.extra||[])g(w,.32,!0);for(const w of h.land||[])["water","beach"].includes(w.kind)&&g(w,.3,!0);for(const w of e.gates||[])g({points:[w]},2.5,!1,!0);const v=new Set;for(const w of e.roads||[])!w.bridge&&Be(w,l,!1)<(w.width/2)**2&&v.add(w);const y=(w,j,b,x,k)=>{const[F,A]=t(w);if(Math.max(Math.abs(w[0]),Math.abs(w[1]))+j>et||Yn(e,w)||!v.has(b)&&Math.abs(F)<s/2+j+1&&Math.abs(A)<n/2+j+1)return!1;for(const{row:D,r:C,closed:N,gate:R,cost:O}of d.get(u(w[0])*100+u(w[1]))||[]){if(D===b||R&&b)continue;if((m-=O)<0||(R?(D.points[0][0]-w[0])**2+(D.points[0][1]-w[1])**2:Be(D,w,N))<(C+j)**2&&!(k.length&&Fs(D,x,k)))return!1}return!0};let M=9e3;function S(w){const{a:j,b,owner:x,kind:k="walk",residential:F,side:A,normalA:D,normalB:C}=w,N=w.width??(k==="hedge"?.76:F?.5:.24),R=b[0]-j[0],O=b[1]-j[1],X=Math.hypot(R,O);if(!(X>.05))return;const $=Math.ceil(X/1.25),ne=z=>[j[0]+R*z/$,j[1]+O*z/$],te=x?Ps(w,a?.get(x),t,X):[],me=Math.hypot(N/2,X/(2*$)),ve=o(D,N),Me=o(C,N),V=ve&&!y(j,ve,x,0,te),ce=Me&&!y(b,Me,x,X,te);let ge=-1;for(let z=0;z<=$;z++){if(--M<0||m<0||p<0||i.length>=420)return;if(z<$&&!(z===0&&V)&&!(z===$-1&&ce)&&y(ne(z+.5),me,x,(z+.5)*X/$,te))ge<0&&(ge=z);else if(ge>=0){if((z-ge)*X/$>=Math.min(X,k==="walk"?1.6:.8)){const U={a:ne(ge),b:ne(z),kind:k,width:N,residential:F,side:A,dropA:ge>0,dropB:z<$,normalA:ge===0?D:null,normalB:z===$?C:null},K=ge*X/$;if(te.length&&(U.bands=te.filter(B=>B.hi+1.2>K&&B.lo-1.2<z*X/$).map(B=>({lo:B.lo-K,hi:B.hi-K}))),k==="walk"&&(U.normalA||U.normalB)){const B=E=>E?(R*E[0]+O*E[1])/X:0,W=A*(B(U.normalB)-B(U.normalA)),J=(z-ge)*X/$;J+Math.min((-N/2-.15)*W,N/2*W)>.001?i.push(U):W<0&&U.dropA!==U.dropB&&!U.bands?.length&&(U.backLimit=(J-.02)/-W,i.push(U))}else i.push(U)}ge=-1}}}for(const w of r)S(w);for(const{a:w,b:j,width:b}of i)g({points:[w,j]},b/2);for(const w of c)S(w);return i}function fo(e,t){const s=[],n=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.5))continue;let c=0;for(let i=1;i<a.points.length;i++){const[o,f]=a.points[i-1],[d,u]=a.points[i],h=Math.hypot(d-o,u-f);h<.01||(s.push({line:a,x:o,z:f,u:d,v:u,start:c,length:h,r,dx:(d-o)/h,dz:(u-f)/h,left:Math.min(o,d)-r,right:Math.max(o,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),c+=h)}}function l(a,r,c,i,o){if(a.r<3)return;const f=n.get(a.line)||[],d=a.start+Math.max(0,Math.min(r,a.length)),u=(c.r+a.r*o+.55)/i,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-r,-u),v=Math.min(a.length-r,u);const y=a.dx*c.dx+a.dz*c.dz;if(Math.abs(y)>1e-8){const M=(a.x+r*a.dx-c.x)*c.dx+(a.z+r*a.dz-c.z)*c.dz,S=a.r*i+.55,w=(-S-M)/y,j=(c.length+S-M)/y,b=(-.55-M)*y,x=(c.length+.55-M)*y,k=(c.r+.55)*i;g=Math.max(g,Math.min(w,j),Math.min(b,x)-k),v=Math.min(v,Math.max(w,j),Math.max(b,x)+k)}v>g&&(p=Math.min(p,a.start+r+g),m=Math.max(m,a.start+r+v))}f.push([p,m]),n.set(a.line,f)}s.sort((a,r)=>a.left-r.left);for(let a=0;a<s.length;a++){const r=s[a];for(let c=a+1;c<s.length&&s[c].left<=r.right;c++){const i=s[c];if(r.line===i.line||r.high<i.low||r.low>i.high||r.r<3&&i.r<3||r.line.bridge===!0!=(i.line.bridge===!0))continue;const o=r.dx*i.dz-r.dz*i.dx,f=Math.abs(o);if(f<.2)continue;const d=i.x-r.x,u=i.z-r.z,h=(d*i.dz-u*i.dx)/o,p=(d*r.dz-u*r.dx)/o;if(h<-i.r||h>r.length+i.r||p<-r.r||p>i.length+r.r)continue;const m=Math.abs(r.dx*i.dx+r.dz*i.dz);l(r,h,i,f,m),l(i,p,r,f,m)}}for(const a of n.values())a.sort((r,c)=>r[0]-c[0]);return n}function Zo(e,t,s){if(!e)return[[0,1,1]];const n=[];let l=0;for(const[a,r]of e){if(a>=t+s)break;const c=Math.max(0,(a-t)/s),i=Math.min(1,(r-t)/s);i<=l||(c>l&&n.push([l,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=i:n.push([Math.max(l,c),i,0]),l=i)}return l<1&&n.push([l,1,1]),n}function Jo(e,t){const s=[];for(let n=1;n<e.length-1;n++){const[l,a]=e[n],r=e[n-1],c=e[n+1],i=l-r[0],o=a-r[1],f=c[0]-l,d=c[1]-a,u=Math.hypot(i,o),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(i*f+o*d)/(u*h);p<.5||t*Math.abs(i*d-o*f)/(u*h*p)>.45*Math.min(u,h)||(s[n]=[(o/u+d/h)/p,-(i/u+f/h)/p])}return s}const Os=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ws(e,t,s){const n=e.points;if(e.bridge||!Os.has(e.roadClass)||n.length<3||s.left<4)return e;const l=e.width,a=l/2;if(!(l>=3&&l<=40))return e;const r=[n[0]];let c=0;for(let i=1;i<n.length-1;i++){const o=n[i],[f,d]=o,u=f-n[i-1][0],h=d-n[i-1][1],p=n[i+1][0]-f,m=n[i+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);c+=g;const y=Math.atan2(u*m-h*p,u*p+h*m),M=Math.abs(y);if(M<.045||M>1.96||Math.min(g,v)<.85){r.push(o);continue}const S=Math.tan(M/2),w=Math.min(Math.max(13,l*3.1),.43*Math.min(g,v)/S,Math.min(3.4,l*.29)/(1-Math.cos(M/2))),j=w*S,b=Math.max(3,Math.ceil(M/.063));if(w<a+3.2||b>s.left||t?.some(([C,N])=>C<c+j&&N>c-j)){r.push(o);continue}const x=u/g,k=h/g,F=Math.sign(y),A=f-x*j,D=d-k*j;r.push([A,D]);for(let C=1;C<b;C++){const N=M*C/b,R=w*Math.sin(N),O=F*w*(1-Math.cos(N));r.push([A+x*R-k*O,D+k*R+x*O])}r.push([f+j*p/v,d+j*m/v]),s.left-=b}return r.push(n.at(-1)),r.length===n.length?e:{...e,points:r}}function Ln(e){const t=js(e),s=new Map,n=fo(t.roads,s),l={left:640},a=new Map,r=t.roads.map(i=>{const o=Ws(i,s.get(i),l);return o!==i&&a.set(i,o),o});if(!a.size)return{visual:t,junctions:n};const c={...t,roads:r};return t.full&&(c.full={...t.full,roads:t.full.roads.map(i=>a.get(i)||i)}),{visual:c,junctions:fo(r)}}const pt=1024,yn=pt/2;let uo;function qs(){const e=new Uint8Array(pt*pt*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let a=function(c,i,o,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*o)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*o)+Math.abs(h*f)),v=1/(o*o),y=1/(f*f);for(let M=Math.max(4,Math.floor(i)-g);M<=Math.min(yn-5,i+g);M++){const S=M-i;for(let w=Math.max(4,Math.floor(c)-m);w<=Math.min(yn-5,c+m);w++){const j=w-c,b=h*j+p*S,x=h*S-p*j;if(b*b*v+x*x*y>1)continue;const k=(l+M*pt+w)*4;u&&M>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},r=function(c,i,o,f,d,u){const h=Math.cos(o)*f,p=Math.sin(o)*f;if(a(c+h*.5,i+p*.5,f*.56,d,o,0),c+=h,i+=p,u>0){const m=(s()-.5)*.52+(Math.PI/2-o)*.28;for(let g=-1;g<=1;g++){const v=o+m+g*(.48+s()*.6),y=g===0?.75+s()*.12:.55+s()*.24;r(c-g*g*h*.19,i-g*g*p*.19,v,f*y,d*.7,u-1)}}if(u<=2){const m=91+s()*85+.04*i;for(let g=0;g<(u?9:19);g++){const v=s()*6.283,y=Math.sqrt(s())*(u?16:27),M=3+s()*5;a(c+Math.cos(v)*y,i+Math.sin(v)*y,M,M*(.32+.29*s()),v+s()*.8,m*(.6+s()*.76))}}};const l=yn*((n&1)+(n>>1)*pt);r(256,6,1.57+(s()-.5)*.2,115,6,5);for(const c of[-1,1])r(256,56,1.57+c*(.64+.34*s()),85+s()*15,4,4)}return e}function Qo(){uo??=qs();const e=new Ft(uo,pt,pt);return e.generateMipmaps=!0,e.minFilter=xt,e.magFilter=vt,e.needsUpdate=!0,e}const Kt=new Se(6640192),ho=[6454582,8426309,5467701,6193214,3628611].map(e=>new Se(e)),wn=2*Math.PI,Un=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Tn(e,t,s,n,l,a,r,c=0){const{pos:i,rgb:o,norm:f,uv:d,index:u}=e;let h=1021+((l+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*ho.length),g=ho[m],v=m===4&&p()>.32,y=n*(v?3.56:2.83+.85*p()),M=a+wn*p();e.shadows.push({x:t,z:s,r:n,h:y,evergreen:v});function S(b,x,k,F,A,D,C,N,R,O,X){return i.push(t+b,c+x,s+k),f.push(F,A,D),o.push(C.r*N,C.g*N,C.b*N),d.push(R,O,X),i.length/3-1}function w(b){u.push(b,b+1,b+2,b+2,b+3,b)}const j=i.length/3;for(let b=0;b<6;b++){const x=M+b*wn/6,k=Math.cos(x),F=Math.sin(x);S(.074*n*k,0,.074*n*F,k,0,F,Kt,.58,b,0,-1),S(.022*n*k,y*.69,.022*n*F,k,0,F,Kt,.93,b,y*.69,-1);const A=j+b*2,D=j+(b+1)%6*2;u.push(A,A+1,D,A+1,D+1,D)}for(let b=0;b<10;b++){const x=M+2.39996*b,k=Math.cos(x),F=Math.sin(x),A=b/9,D=y*(.245+.21*A),C=v?.72*(1-A)+.075:.72*(1-A)+.13*p(),N=n*Math.sqrt(1-C*C)*(v?.66:.92),R=y*(.7+.31*A+.19*(p()-.5)),O=n*C;if(b<5){const ne=i.length/3;for(let te=0;te<3;te++){const me=x+wn*te/3,ve=Math.cos(me),Me=Math.sin(me);S(n*.044*ve,D,n*.044*Me,ve,0,Me,Kt,.74,te,D,-1)}S(k*O*.74,D+(R-D)*.74,F*O*.74,k,0,F,Kt,.78,1,R,-1),u.push(ne,ne+1,ne+3,ne+1,ne+2,ne+3,ne+2,ne,ne+3)}const X=Math.floor(p()*4),$=(r?.79:1)*(.69+.41*p());w(i.length/3);for(const[ne,te]of[[-1,0],[1,0],[1,1],[-1,1]]){const me=k*O*te-F*N*ne,ve=F*O*te+k*N*ne,Me=(X%2+.5+.496*ne)*.5,V=(Math.floor(X/2)+.004+.992*te)*.5;S(me,D+(R-D)*te,ve,k*.87-F*ne,-.19+te,F*.87+k*ne,g,$*(.27+.89*te+.19*A),Me,V,v?1:0)}}}function Vn(e,t,s,n){if(!s.pos.length)return;const l=new ft;for(const[i,o]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))l.setAttribute(i,new Xe(o,3));l.setIndex(s.index);const a=new mt({side:_t,vertexColors:!0}),r=Qo();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=i=>{i.uniforms.seasonTint={value:n},i.uniforms.sprays={value:r},i.uniforms.leafSeason=e.userData.leafSeason,i.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),i.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new st(l,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(c)}const Xs={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Hs=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Ks=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function $s(e){const t=e.roadClass==="track",s=Ks.has(e.roadClass),n=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[l,a]=Xs[Hs.get(e.surface)||(n?"loose":"plain")],r=l>=3,c=e.lanes,i=!r&&!s&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,o=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new Se(a);l===0&&!e.surface&&(t||s)&&f.setHex(t?9012346:9737101);const d=r||s||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new Se(8948104);return{paving:f,curb:u,margin:d,info:[l,i,o,s?2:t?1:0]}}function Ys(){const e=[];return{startRoad(t,s){const n=$s(t);return e.push({first:s,info:n.info}),n},bindRoads(t){const s=t.attributes.position.count,n=new Uint8Array(s*4);for(let l=0;l<e.length;l++){const{first:a,info:r}=e[l],c=e[l+1]?.first??s;for(let i=a;i<c;i++)n.set(r,i*4)}t.setAttribute("roadInfo",new Eo(n,4)),e.length=0}}}const Zs=`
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
`,Js=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Qs=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ei(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=Js.filter(o=>o[1].test(t));if(s.length!==1)return;const[n,,l,a,r,c,i]=s[0];return{id:n,shell:l,accent:a,roof:r,stripe:c,signHeight:i,rise:1,...Qs.get(t)}}function fn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ti(e,t,s){const n=new Map;for(let l=0,a=e.length-1;l<e.length;a=l++){const[r,c]=e[a],i=e[l][0]-r,o=e[l][1]-c,f=Math.hypot(i,o),d=fn(f);if(d<6||d>=16||Math.abs(i*t+o*s)>=f*.4)continue;const u=Math.sign(i*s-o*t),h=u*((r+i*.5)*t+(c+o*.5)*s)+f*.35;(!n.has(u)||n.get(u).score<h)&&n.set(u,{score:h,i:l})}return new Set([...n.values()].map(l=>l.i))}const ni=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],oi=[8424592,9606806,7572872,8750981,9605258],ht=e=>e-Math.floor(e),po=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Gn=1e-9,ea=e=>e>=17-Gn;function ai(e,t,s,n,l,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!ea(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,c=-1/0,i=1/0,o=-1/0;for(const[u,h]of e){const p=u*l+h*a,m=h*l-u*a;r=Math.min(r,p),c=Math.max(c,p),i=Math.min(i,m),o=Math.max(o,m)}const f=c-r,d=o-i;return d>=8-Gn&&n>=f*.85-Gn&&Math.abs($n(e))>=1.8*f*d?n:0}function si(e,t,s){let n=1/0,l=1/0,a=0,r=1,c=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[y,M]=e[g],S=y-e[v][0],w=M-e[v][1];n=Math.min(n,y),l=Math.min(l,M);const j=Math.hypot(S,w);if(!j||j<a)continue;const b=S<0||S===0&&w<0?-1:1,x=S*b/j,k=w*b/j;(j>a||x>r||x===r&&k>c)&&(a=j,r=x||0,c=k||0)}const i=ht(Math.sin(Math.round(n*10)*.73+Math.round(l*10)*.31+t*1.7)*4573.49),o=ht(i*23.37),f=ai(e,s,t,a,r,c),d=s?.residential?5:f?4:s?.floors?1:t<10&&ea(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,u=Math.floor(ht(i*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:oi[Math.floor(ht(i*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*ht(i*41)),m=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const w of s.sign)g=Math.imul(g,31)+w.charCodeAt(0)>>>0;const v=ei(s.sign);if(v)return{kind:d,seed:ht(g*.61803398875),pitch:3.8,levels:m,ux:r,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[y,M,S]=po[g%po.length];return{kind:d,seed:ht(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:y,accent:M,ux:r,uy:c}}return s?.levels?{kind:d,seed:i,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:c}:{kind:d,seed:i,pitch:p,levels:m,roof:h,shell:ni[d-1][u],ux:r,uy:c,hall:f}}const ii=`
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
`,ri=`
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
`;function li(){const e={value:0},t={value:0},s={value:0},n={value:0},l=c=>{const i=new No({vertexColors:!0,side:_t,roughness:c?.98:.8});return i.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",i.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?Zs:ii)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ri}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},i},a=l(!0),r=l(!1);return{road:a,wall:r,...Ys(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),s.value=+(c.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function ta(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,n=320,l=document.createElement("canvas");l.width=l.height=s;const a=l.getContext("2d");if(!a)return null;const r=new Hn(l),c=new Ro({map:r,transparent:!0,depthWrite:!1,color:924456}),i=new st(new At(n,n),c);i.position.y=.145,i.rotation.x=-Math.PI/2,i.renderOrder=4,i.userData.siteBackdrop=!0,i.userData.__noGtao=!0;let o="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,y]=p?.dir||[.42,.76,-.35],M=-g/Math.max(v,.26),S=-y/Math.max(v,.26),w=[M.toFixed(2),S.toFixed(2),h,u,m].join("/");if(w!==o){o=w,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/n,0,0,s/n,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:j,H:b,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=M*b,F=S*b;for(let A=0,D=j.length-1;A<j.length;D=A++){const[C,N]=j[D],[R,O]=j[A];(R-C)*F-(O-N)*k<=0||(a.moveTo(C,N),a.lineTo(R,O),a.lineTo(R+k,O+F),a.lineTo(C+k,N+F),a.closePath())}}a.fill();for(const{x:j,z:b,r:x,h:k,evergreen:F}of t){const A=M*k*.66,D=S*k*.66;if(!(Math.abs(j)>n/2+30||Math.abs(b)>n/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(j,b,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let C=0;C<5;C++){const N=C*2.4+j,R=C?.43*x:0;a.beginPath(),a.arc(j+A*(.83+.09*C)+R*Math.cos(N),b+D*(.83+.09*C)+R*Math.sin(N),x*(C?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:j,owner:b}of e)if(b?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of j)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}r.needsUpdate=!0}}return{mesh:i,paint:d,refresh(){f&&(o="",d(...f))},dispose(){i.geometry.dispose(),c.dispose(),r.dispose()}}}const Ze=256;let mo;function ci(){const e=new Uint8Array(Ze*Ze*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+s()*19,e[n+1]=s()*255,e[n+2]=90+s()*90,e[n+3]=255;for(let n=0;n<540;n++){const l=s()*Ze,a=s()*Ze,r=4+s()*9,c=115+s()*112,i=40+155*s();for(let o=Math.floor(a-r);o<=a+r;o++)for(let f=Math.floor(l-r);f<=l+r;f++){const d=(f-l)/r,u=(o-a)/r,h=d*d+u*u;if(h>.9+s()*.19)continue;const p=4*((o+Ze)%Ze*Ze+(f+Ze)%Ze),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+s()*.25);e[p]=Math.min(255,m),e[p+2]=i}}return e}function na(){mo??=ci();const e=new Ft(mo,Ze,Ze);return e.wrapS=e.wrapT=Ot,e.generateMipmaps=!0,e.minFilter=xt,e.magFilter=vt,e.needsUpdate=!0,e}const go={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function oa(e,t){const s=new Ge(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(go[a]||go.summer),r==="snow"?s.lerp(new Ge(1.6,1.3,1.55),.64):r==="rain"&&s.multiplyScalar(.83)},!t)return s;const n=na(),l=t.material;return l.addEventListener("dispose",()=>n.dispose()),l.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},s}const aa=1520,Je=1024,Bt=Je/aa,Mn=new WeakMap;function fi(e){const t=new Uint8Array(Je*Je);let s=18e5;for(const{points:n,width:l}of e){const a=Math.min(18,Math.max(.65,l*Bt*.5));for(let r=1;r<n.length;r++){let[c,i]=n[r-1],[o,f]=n[r];const d=Math.abs(o-c)<Math.abs(f-i);d&&([c,i]=[i,c],[o,f]=[f,o]),c>o&&([c,i,o,f]=[o,f,c,i]);const u=(o-c)*Bt,h=(f-i)*Bt;if(!(u>0))continue;const p=u*u+h*h;c=c*Bt+(Je-1)/2,i=i*Bt+(Je-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(Je-1,c+u+a+1);for(let v=m;v<=g;v++){const y=i+h*Math.min(1,Math.max(0,(v-c)/u)),M=(a+1)*1.415,S=Math.max(0,Math.ceil(y-M)),w=Math.min(Je-1,y+M);for(let j=S;j<=w;j++){if(--s<0)return null;const b=Math.max(0,Math.min(1,((v-c)*u+(j-i)*h)/p)),x=Math.sqrt((v-c-u*b)**2+(j-i-h*b)**2),k=d?v*Je+j:j*Je+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function ui(e){if(!e?.length)return null;Mn.has(e)||Mn.set(e,fi(e));const t=Mn.get(e);if(!t)return null;const s=new Ft(t,Je,Je,Bo);return s.generateMipmaps=!0,s.minFilter=xt,s.magFilter=vt,s.needsUpdate=!0,s}function di(e,{data:t,bearing:s=180,offset:n=[0,0]}){const l=e.attributes.position,a=new Uint8Array(l.count*3),r=s*Math.PI/180,c=Math.cos(r),i=Math.sin(r),o=t?.coverGrid;if(o)for(let f=0;f<l.count;f++){const d=l.getX(f),u=l.getY(f),h=n[0]+d*c+u*i,p=n[1]-d*i+u*c;a[3*f]=Math.round(Ct(o,h,p)*255),a[3*f+1]=Math.round(Ct(o,h,p,"field")*255),a[3*f+2]=Math.round(Ct(o,h,p,"grass")*255)}e.setAttribute("siteCover",new Dt(a,3,!0))}function hi(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const l=t.count/n;for(let a=0;a<t.count;a++){const r=Math.floor(a/n),c=a%n,i=t.getZ(a),o=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),y=a+v*n,M=a+v;r+v>=0&&r+v<l&&(h=Math.max(h,(t.getZ(y)-i)/Math.abs(t.getX(y)-o))),c+v>=0&&c+v<n&&(p=Math.max(p,(t.getZ(M)-i)/Math.abs(t.getY(M)-f)))}d+=Math.min(1,h)+Math.min(1,p)}s[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Dt(s,1,!0))}const xo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},vo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},pi=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,mi=`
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
    float street=texture2D(siteRoad,en/${aa}.+.5).r;
    float tail=smoothstep(${et-12}.,${et}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Wa}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*qa).toFixed(3)};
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
`;function gi(e,{w:t,d:s,grain:n,data:l,geometry:a,shore:r,weather:c="clear",season:i="summer",night:o,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();hi(a);const g=ui(l?.distantRoads),v=na(),y=u*Math.PI/180,M=new Float32Array([Math.cos(y),Math.sin(y),...h]),S=k=>{const F=new Se(k);return c==="snow"&&F.lerp(new Se(14937070),.81),c==="rain"&&F.multiplyScalar(.62),o&&F.multiply(new Se(3687519)),{value:F}},[w,j,b,x]=(xo[i]||xo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){p.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:r||null},siteSand:S(14929832),siteGrid:{value:M},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Gt(t/2,s/2)},siteSunDir:d||{value:new Ge(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:j,siteGrass:b,siteSoil:x,siteHaze:{value:new Se(Wo(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:vo[c]??vo.clear}}),k.vertexShader=pi+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=mi+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const Pt=480,bo=32;function sa(e,t){const s=[0];for(let n=t;n<e&&n<=Pt;n+=t)s.push(n);for(let n=Pt+bo;n<e&&n<=2080;n+=bo)s.push(n);return s.push(e),[...s.slice(1).reverse().map(n=>-n),...s]}function yo(e,t,s,n){if(!e?.length)return null;const l=sa(2112,n),a=l.length,r=new Uint8Array(a*a),c=i=>{let o=0,f=a-1;for(;f-o>1;){const d=o+f>>1;l[d]<=i?o=d:f=d}return o};for(const i of e){const o=Array.from({length:a},()=>[]);for(const f of[i.points,...i.holes||[]]){if(!f?.length)continue;let[d,u]=gt(f.at(-1),s,t);for(const h of f){const[p,m]=gt(h,s,t),g=Math.min(u,m),v=Math.max(u,m),y=M=>u===m?d:d+(p-d)*(M-u)/(m-u);for(let M=c(g),S=c(v);M<=S;M++){const w=l[M];g<=w&&w<v&&o[M].push(y(w));const j=u===m?d:y(Math.max(g,w)),b=u===m?p:y(Math.min(v,l[M+1]));if(Math.max(j,b)<l[0]||Math.min(j,b)>l.at(-1)||g>l.at(-1)||v<l[0])continue;const x=c(Math.min(j,b)),k=c(Math.max(j,b))+1;for(let F=x;F<=k;F++)r[M*a+F]=r[(M+1)*a+F]=1}d=p,u=m}}o.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)l[m]>=f[u-1]&&l[m]<=f[u]&&(r[d*a+m]=1)}})}return(i,o)=>!!r[c(o)*a+c(i)]}function xi(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,s,s);const l=n.getImageData(0,0,s,s).data;return(a,r)=>{const c=Math.floor((a-e.west)*s/(e.east-e.west)),i=Math.floor((e.north-r)*s/(e.north-e.south));if(c<0||c>=s||i<0||i>=s)return!1;const o=4*(c+i*s),f=l[o],d=l[o+1],u=l[o+2];return l[o+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function vi(e,t){const s=new Map,n=r=>Math.floor(r/48);function l(r,c=0,i=!1){if(!r.points?.length)return;let o=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of r.points)o=Math.min(o,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:r,radius:c,road:i};for(let m=n(Math.max(o-h,e[0]-t));m<=n(Math.min(d+h,e[0]+t));m++)for(let g=n(Math.max(f-h,e[1]-t));g<=n(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;s.has(v)||s.set(v,[]),s.get(v).push(p)}}return{add:l,blocked:(r,c)=>s.get(n(r[0])*1e4+n(r[1]))?.some(({item:i,radius:o,road:f})=>Be(i,r,!f)<(o+c+.65)**2)}}function On(e,t=ma){const s=new mt({color:e,side:t});return s.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function bi(e){const t=On(16777215),s=t.onBeforeCompile,n=Qo();return t.addEventListener("dispose",()=>n.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=l=>{s(l),l.uniforms.crowns={value:n},e&&(l.uniforms.canopyRange={value:e},l.fragmentShader=`uniform float canopyRange;
`+l.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)").replace("#include <fog_fragment>",`
          #ifdef USE_FOG
            gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.45*metres/canopyRange));
          #endif`)),l.vertexShader=`varying vec4 crownUV;
`+l.vertexShader.replace("#include <project_vertex>",`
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
    `),l.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+l.fragmentShader.replace("#include <color_fragment>",`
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function yi({data:e,terrain:t,level:s,bearing:n=180,offset:l=[0,0],w:a=0,d:r=0,atlas:c,renderer:i,season:o,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||i?.capabilities?.maxTextureSize<1024)return null;const u=d>0||i?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(z=>z.kind==="wood"&&z.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=s?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:M,blocked:S}=vi(l,y?1800:601);for(const z of v)M(z);for(const z of[...m,...e.distantBeach||[],...t?.coast||[]])(!z.kind||z.kind==="water"||z.kind==="beach"||z.ocean)&&M(z,3);for(const z of p)M(z,(z.width||5)/2,!0);const w=z=>gt(z,n,l),j=([z,U])=>Math.hypot(z-l[0],U-l[1]),b=(z,U,K=600)=>{if(j(z)<140+U||j(z)>K-U||Yn(e,z)||S(z,U))return;const[B,W]=w(z);if(Math.abs(B)<a/2+U+15&&Math.abs(W)<r/2+U+15)return;const J=s?.(B,W)??0;if(Number.isFinite(J))return[B,J,W]},x=new It,k=[],F=[],A=[],D=[],C=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,r/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let N=419;const R=()=>(N=N*16807%2147483647)/2147483647,O=xi(c?.far),X=o==="winter"?[6446930,5265740,5526856]:o==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],$=u?245:680,ne=(z,U)=>Ct(e.coverGrid,z,U)>.52||O?.(z,U)||Math.max(Math.abs(z),Math.abs(U))<225&&g.some(K=>Be(K,[z,U],!0)===0);function te(z){if(C.length>=$)return;const U=2.05+R()*1.9,K=b(z,U);if(!K||C.some(H=>(z[0]-H[0])**2+(z[1]-H[1])**2<9))return;C.push(z);const[B,W,J]=K,E=U*(2.3+R()*1.45),T=R()*Math.PI*2,P=new Se(X[Math.floor(R()*X.length)]).multiplyScalar(.8+R()*.34);k.push([B,W+E*.52,J,U*2,E,1,T,P]),F.push([B,W+E*.17-.3,J,.2,E*.35+.6,.2,T,5327169])}if(y&&(O||e.coverGrid?.length)){const z=u?72:144;for(let U=0;U<z;U++){const K=U*2*Math.PI/z,B=Math.cos(K),W=Math.sin(K);let J=-1/0,E;for(let P=210;P<1740;P+=u?80:48){const H=[l[0]+P*B,l[1]+P*W];if(!ne(...H))continue;const q=b(H,6,1800);if(!q)continue;const Y=(q[1]+10)/P;Y>J&&(J=Y,E=H)}if(!E)continue;const T=u?3:4;for(let P=0;P<T;P++){const H=(P-(T-1)/2)*8,q=R()*9-4.5,Y=[E[0]-W*H+B*q,E[1]+B*H+W*q];if(!ne(...Y))continue;const fe=b(Y,6,1800);if(!fe)continue;const[Q,_,L]=fe,ee=11+R()*10,se=new Se(X[Math.floor(R()*X.length)]).multiplyScalar(.72+R()*.32);k.push([Q,_+ee*.45,L,9+R()*3,ee,1,0,se]),C.push(Y)}}}const me=C.length;if(O||g.length||e.coverGrid?.length)for(let z=0;z<2300&&C.length<$;z++){const U=z*2.39996323,K=145+450*R(),B=l[0]+K*Math.cos(U),W=l[1]+K*Math.sin(U);if(!ne(B,W))continue;const J=3+Math.floor(7*R());for(let E=0;E<J;E++){const T=B+R()*34-17,P=W+R()*24-12;ne(T,P)&&te([T,P])}}for(const z of Rn(p)){if(D.length>=(u?28:70))break;const U=z.width||5;if(z.bridge||z.tunnel||["motorway","trunk","path"].includes(z.roadClass)||U<3||U>17||!z.points?.length)continue;let K=18+R()*16;for(let B=1;B<z.points.length;B++){const[W,J]=z.points[B-1],E=z.points[B][0]-W,T=z.points[B][1]-J,P=Math.hypot(E,T);if(P>0&&P<3e3){for(;K<P&&!(D.length>=(u?28:70));K+=37+R()*8){const H=U/2+2.35,q=[W+(K*E-H*T)/P,J+(K*T+H*E)/P],Y=b(q,1.23);if(!Y||D.some(se=>Math.hypot(se[0]-q[0],se[1]-q[1])<28))continue;D.push(q);const[fe,Q,_]=Y,L=10+R()*1.8,ee=Math.PI/2-Math.atan2(T,E)-n*Math.PI/180;A.push([fe,Q+L*.5-.35,_,.34,L+.7,.34,ee,7960171]),F.push([fe,Q+L-.6,_,2.3,.22,.22,ee,5262920])}K-=P}}}function ve(z,U){z.name=U,z.userData.siteBackdrop=z.userData.__noGtao=!0,z.onBeforeRender=(K,B,W)=>{z.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=56?0:1/0)},x.add(z)}function Me(z,U,K,B=On(16777215)){const W=new zt(U,B,z.length),J=new Kn,E=new Se;z.forEach(([T,P,H,q,Y,fe,Q,_],L)=>{J.position.set(T,P,H),J.scale.set(q,Y,fe),J.rotation.y=Q,J.updateMatrix(),W.setMatrixAt(L,J.matrix),W.setColorAt(L,E.set(_))}),ve(W,K)}const V={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&Me(k,new At,"원경 수관",bi(y?V[f]??V.clear:0)),A.length&&Me(A,new Dn(.5,.5,16),"원경 전주 몸통"),F.length&&Me(F,new _n,"원경 줄기와 전주");const ce=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),ge=[];for(const z of v){if(ge.length>(u?3500:9600))break;if(ce.has(z)||!(z.height>0&&z.height<=650)||!z.points?.length||z.points.some(J=>j(J)<140||j(J)>600))continue;const U=qt(z,w,96);if(!U)continue;const K=U.rings.flat(),B=K.map(([J,E])=>s?.(J,E)??0),W=B.reduce((J,E)=>J+E,0)/B.length+Number(z.height);if(!(!Number.isFinite(W)||Math.max(...B)>=W)){for(const J of U.faces)for(const E of J)ge.push(K[E][0],W,K[E][1]);for(const J of U.rings)for(let E=0;E<J.length;E++){const[T,P]=J[E],[H,q]=J.at(E-1),Y=Math.min(s?.(T,P)??0,s?.(H,q)??0)-.5;ge.push(T,Y,P,T,W,P,H,W,q,T,Y,P,H,W,q,H,Y,q)}ce.add(z)}}if(ge.length){const z=new ft;z.setAttribute("position",new Xe(ge,3)),z.computeVertexNormals(),ve(new st(z,On(10328718,_t)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:C.length,poles:D.length,ridgeTrees:me},{group:x,dispose(){x.removeFromParent();for(const z of x.children)z.dispose?.(),z.geometry.dispose(),z.material.dispose();x.clear()}}):null}function wi(e,t,s){const n=e.indexOf(0),l=t.indexOf(0),a=t.length;let r,c;const i={minimum:-1/0,ground:0};return(o,f)=>{if(o===r&&f===c||(r=o,c=f,i.minimum=-1/0,i.ground=0,n<0||l<0||!Number.isFinite(o)||!Number.isFinite(f)))return i;const d=o<0?-1:1,u=f<0?-1:1;let h=n-(o<0?1:0),p=l-(f<0?1:0),m=0;function g(v,y){i.minimum=Math.max(i.minimum,(y-.2)/v+1.7),v===1&&(i.ground=y)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const v=o===0?1/0:e[o>0?h+1:h]/o,y=f===0?1/0:t[f>0?p+1:p]/f,M=Math.min(v,y,1),S=e[h+1]-e[h],w=t[p+1]-t[p],j=h*a+p,b=s.getZ(j),x=s.getZ(j+a+1),k=o/S-f/w;if(k!==0){const C=(e[h]/S-t[p]/w)/k;C>m&&C<M&&g(C,b+(x-b)*(o*C-e[h])/S)}const F=(o*M-e[h])/S,A=(f*M-t[p])/w,D=s.getZ(j+(F>A?a:1));if(g(M,b*(1-Math.max(F,A))+D*Math.abs(F-A)+x*Math.min(F,A)),M===1)break;v<=y&&(h+=d),y<=v&&(p+=u),m=M}return i}}const _e=16,Lt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Mi({terrain:e,bearing:t=180,offset:s=[0,0],w:n,d:l,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...s);if(!Number.isFinite(c))return null;const i=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&w.points?.length>2).map(w=>{let j=1/0,b=1/0,x=-1/0,k=-1/0;for(const[F,A]of w.points)j=Math.min(j,F),x=Math.max(x,F),k=Math.max(k,A),b=Math.min(b,A);return{a:w,l:j-44,b:b-44,r:x+44,t:k+44}}),o=t*Math.PI/180,f=Math.cos(o),d=Math.sin(o),u=r?Pt/_e:16,h=2*u+1,p=new Float32Array(h*h),m=r?yo(e.coast,s,t,_e):null,g=r&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,v=yo(g,s,t,_e);let y=0;function M(w,j){const b=Math.hypot(w,j);if(b>=2064||m?.(w,j))return 0;const x=s[0]-w*f-j*d,k=s[1]+w*d-j*f,F=Math.max(Math.abs(w)-n/2,Math.abs(j)-l/2);let A=Lt((F-_e)/32);if(r&&(A*=Lt((2064-b)/220)),v?.(w,j)&&(A*=.12),r||(A*=Lt((243-b)/55)*Lt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!A)return 0;for(const{a:O,l:X,b:$,r:ne,t:te}of i){if(x<X||x>ne||k<$||k>te)continue;const me=Math.sqrt(Be(O,[x,k],!0));if(A=Math.min(A,Lt((me-23)/21)),A===0)break}if(!A)return 0;const D=b>2e3?2e3/b:1,C=s[0]+(x-s[0])*D,N=s[1]+(k-s[1])*D,R=e.edgeWeight?.(C,N)??1;return R?((e.surfaceElevation??e.elevation)(C,N)-c)*R*A:0}for(let w=-u;w<=u;w++)for(let j=-u;j<=u;j++){const b=M(w*_e,j*_e);if(!Number.isFinite(b))return null;p[(w+u)*h+j+u]=b,y=Math.max(y,Math.abs(b))}if(!r&&y<.25)return null;function S(w,j){if(r&&Math.max(Math.abs(w),Math.abs(j))>=Pt){const N=M(w,j);return Number.isFinite(N)?N:0}const b=w/_e+u,x=j/_e+u,k=Math.floor(b),F=Math.floor(x);if(k<0||k>=h-1||F<0||F>=h-1)return 0;const A=b-k,D=x-F,C=k*h+F;return(1-Math.max(A,D))*p[C]+Math.min(A,D)*p[C+h+1]+(A>D?(A-D)*p[C+h]:(D-A)*p[C+1])}return r&&(S.connected=!0),S}function ki(e,t,s,n,l){let a=Math.min(e(t,s),e(n,l));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(n),Math.abs(l))>=Pt&&(a=Math.min(a,e((t+n)/2,(s+l)/2)));for(let r=0;r<3;r++){const c=r===0?t:r===1?s:t-s,i=r===0?n:r===1?l:n-l,o=Math.max(c,i);for(let f=(Math.floor(Math.min(c,i)/_e)+1)*_e;f<o;f+=_e){const d=(f-c)/(i-c);a=Math.min(a,e(t+(n-t)*d,s+(l-s)*d))}}return a}function Wn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([i])=>i!=="normal"),n=s.map(()=>[]),l=e.attributes.position,a=i=>s.flatMap(([,o])=>Array.from(o.array.subarray(i*o.itemSize,(i+1)*o.itemSize))),r=i=>{let o=0;for(let f=0;f<s.length;f++){const d=s[f][1].itemSize;for(let u=0;u<d;u++,o++)n[f].push(o===1?i[o]+t(i[0],i[2]):i[o])}};function c(i,o){if(o===3){for(let y=2;y<i.length;y++)r(i[0]),r(i[y-1]),r(i[y]);return}const f=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let d=1/0,u=-1/0;for(const y of i)d=Math.min(d,f(y)),u=Math.max(u,f(y));const h=Math.round((d+u)/(2*_e))*_e;if(h<=d+1e-5||h>=u-1e-5)return c(i,o+1);const p=[],m=[];let g=i.at(-1),v=f(g)-h;for(const y of i){const M=f(y)-h;if(v*M<0){const S=v/(v-M),w=g.map((j,b)=>j+(y[b]-j)*S);p.push(w),m.push(w)}M<=0&&p.push(y),M>=0&&m.push(y),g=y,v=M}p.length>=3&&c(p,o),m.length>=3&&c(m,o)}for(let i=0;i<l.count;i+=3)c([a(i),a(i+1),a(i+2)],0);s.forEach(([i,o],f)=>e.setAttribute(i,new Dt(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function Si(e){const t=e.attributes.position.array,s=e.index.array,n=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const r=3*s[a],c=3*s[a+1],i=3*s[a+2],o=t[i]-t[c],f=t[i+1]-t[c+1],d=t[i+2]-t[c+2],u=t[r]-t[c],h=t[r+1]-t[c+1],p=t[r+2]-t[c+2],m=f*p-d*h,g=d*u-o*p,v=o*h-f*u;for(let y=a;y<a+3;y++){const M=3*s[y];n[M]+=m,n[M+1]+=g,n[M+2]+=v}}for(let a=0;a<n.length;a+=3){const r=n[a],c=n[a+1],i=n[a+2],o=1/(Math.sqrt(r*r+c*c+i*i)||1);n[a]=r*o,n[a+1]=c*o,n[a+2]=i*o}const l=new Dt(n,3);l.needsUpdate=!0,e.setAttribute("normal",l)}function Qn(e,t,s=!1,n=!1){const{width:l,height:a}=e.parameters,r=t.connected?Pt/_e:16,c=v=>{if(t.connected)return sa(n?Math.max(v/2,2112):v/2,_e);const y=[-v/2];for(let M=-r;M<=r;M++)Math.abs(M*_e)<v/2&&y.push(M*_e);return y.push(v/2),y},i=c(l),o=c(a),f=[],d=[],u=[],h=o.length;function p(v,y){const M=s?v:-v,S=-y,w=f.length/3;return f.push(M,S,t(v,y)),d.push(M/l+.5,S/a+.5),w}for(const v of i)for(const y of o)p(v,y);function m(v,y,M){s?u.push(v,M,y):u.push(v,y,M)}for(let v=0;v<i.length-1;v++)for(let y=0;y<h-1;y++){const M=v*h+y,S=M+h,w=M+h+1,j=M+1,b=i[v],x=o[y],k=i[v+1],F=o[y+1];if(k-b===_e&&F-x===_e||Math.max(Math.abs(b),Math.abs(x),Math.abs(k),Math.abs(F))>r*_e){m(M,S,w),m(M,w,j);continue}const A=_e*(Math.floor(b/_e)-Math.floor(x/_e));if(b-F>=A||k-x<=A){m(M,S,w),m(M,w,j);continue}const D=[[M,b,x],[S,k,x],[w,k,F],[j,b,F]],C=[],N=[];for(let R=0;R<4;R++){const[O,X,$]=D[R],[,ne,te]=D[(R+1)%4],me=X-$-A,ve=ne-te-A;if(me>=0&&C.push(O),me<=0&&N.push(O),me*ve<0){const Me=p(X+(ne-X)*me/(me-ve),$+(te-$)*me/(me-ve));C.push(Me),N.push(Me)}}for(const R of[C,N])for(let O=2;O<R.length;O++)m(R[0],R[O-1],R[O])}const g=new ft;return g.setAttribute("position",new Xe(f,3)),g.setAttribute("uv",new Xe(d,2)),g.setIndex(u),Si(g),g.parameters={...e.parameters},n&&!s&&(g.orbitSurface=wi(i,o,g.attributes.position)),g}function zi(e,t,s){if(!t)return;const n=new Map;function l(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const c=r.geometry,i=Qn(c,t,!1,!!r.userData.reviewGround);let o;t.connected&&r.userData.reviewGround&&s?.grain&&r.material?.isMeshBasicMaterial&&(di(i,s),o=gi(r,{...s,geometry:i})),n.set(r,{original:c,placed:i,reset:o}),r.geometry=i}const a=r=>l(r.child);return e.traverse(l),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:c,placed:i,reset:o}]of n)o?.(),r.geometry===i&&(r.geometry=c),i.dispose();n.clear()}}function wo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const n=s.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const l=n.getImageData(0,0,t,t).data;return(a,r)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),i=Math.floor(t*(e.north-r)/(e.north-e.south));if(!(c>=0&&i>=0&&c<t&&i<t))return null;const o=4*(c+i*t),f=l[o],d=l[o+1],u=l[o+2];return l[o+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{s.width=s.height=0}}const on=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),kn=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(on),wt=135;function ji({data:e,terrain:t,level:s,bearing:n=180,offset:l=[0,0],w:a,d:r,atlas:c,renderer:i,season:o,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&r>0)||!l.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=ha(p),g=i?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,y=v?38:90,M=v?6:12,S=v?28:64,w=_=>gt(_,n,l),j=s||f?.level||(()=>0),b=e.full||e,x=(e.roads||[]).filter(on),{visual:k}=Ln({...e,roads:x,full:e.full&&{...b,roads:b.roads||x}}),F=Yo(k,w,a,r,l),A=kn(b.buildings,e.buildings,e.extra),D=kn(b.land,e.land,e.distantBeach),C=D.filter(_=>_.kind==="wood"),N=D.filter(_=>_.kind==="field"),R=[],O=[],X=[],$=[],ne=[];function te(_,L=0,ee=!0,se=!1){let Z=1/0,re=-1/0,ue=1/0,le=-1/0;for(const[ye,xe]of _.points)Z=Math.min(Z,ye),re=Math.max(re,ye),ue=Math.min(ue,xe),le=Math.max(le,xe);const[ie,be]=l;ie<Z-wt-L||ie>re+wt+L||be<ue-wt-L||be>le+wt+L||R.push({row:_,l:Z-L,r:re+L,b:ue-L,t:le+L,pad:L,closed:ee,fence:se})}for(const _ of[...A,...(e.distantBuildings||[]).filter(on)])te(_,.45);for(const _ of[...D,...(t?.coast||[]).filter(on)])(!_.kind||_.ocean||["water","beach"].includes(_.kind))&&te(_,1);for(const _ of kn(b.roads,k.roads,e.distantRoads))te(_,(_.width||5)/2+.45,!1);for(const _ of F)te({points:[_.a,_.b]},_.width/2+.22,!1,_.kind==="fence");for(const _ of e.gates||[])te({points:[_]},2.5,!1);for(const _ of e.gaps||[])te({points:[[_.west,_.north],[_.east,_.north],[_.east,_.south],[_.west,_.south]]});f?.group?.traverse?.(_=>{for(const L of _.userData.treeShadows||[])O.push(L)});function me(_,L,ee=!1){const[se,Z]=_,[re,ue]=w(_);if(Math.hypot(re,ue)+L>wt||Math.max(Math.abs(se),Math.abs(Z))+L>et||Math.abs(re)<a/2+15+L&&Math.abs(ue)<r/2+15+L)return;for(const ie of R){if(se+L<ie.l||se-L>ie.r||Z+L<ie.b||Z-L>ie.t||ee&&ie.fence)continue;if((ie.row.points.length===1?(se-ie.row.points[0][0])**2+(Z-ie.row.points[0][1])**2:Be(ie.row,_,ie.closed))<=(ie.pad+L)**2)return}if(O.some(ie=>(ie.x-re)**2+(ie.z-ue)**2<(ie.r+L+.28)**2))return;const le=j(re,ue);if(Number.isFinite(le)){for(const[ie,be]of[[L,0],[0,L],[-L,0],[0,-L]]){const ye=j(re+ie,ue+be);if(!Number.isFinite(ye)||Math.abs(ye-le)>L*.65+.1)return}return{x:re,y:le,z:ue,r:L}}}let ve=0;for(const _ of F){if(_.kind!=="fence"||ve>=S)continue;const[L,ee]=_.a,se=_.b[0]-L,Z=_.b[1]-ee,re=Math.hypot(se,Z),ue=Math.ceil(re/2.5);for(let le=0;le<=ue&&ve<S;le++){const ie=me([L+se*le/ue,ee+Z*le/ue],.12,!0);if(!ie)continue;const{x:be,y:ye,z:xe}=ie;O.push(ie),ve++,$.push([be,ye+.56,xe,.105,1.62,.105,0,6909545],[be,ye+1.4,xe,.14,.07,.14,0,9738644])}}const Me=(_,L)=>_[0]-L[0]||_[1]-L[1],V=Rn(x);let ce=V;V.length===x.length?k.roads!==x&&(ce=Rn(k.roads)):V.some(_=>_.points.length>2)&&(ce=Ln({roads:V}).visual.roads);for(const _ of ce){if(_.bridge||_.tunnel||_.ramp||_.motorroad||!["minor","service","tertiary","secondary"].includes(_.roadClass)||!(_.width>=2&&_.width<=14)||X.length>=M)continue;let L=14,ee=0;const se=_.points.reduce((Z,re,ue,le)=>ue?Z+Math.hypot(re[0]-le[ue-1][0],re[1]-le[ue-1][1]):0,0);for(let Z=1;Z<_.points.length&&X.length<M;Z++){const[re,ue]=_.points[Z-1],le=_.points[Z][0]-re,ie=_.points[Z][1]-ue,be=Math.hypot(le,ie);if(be>0&&be<2e3){for(;L<be&&X.length<M;L+=34)if(!(ee+L<4||se-ee-L<4)&&!(L<4&&Z>1&&!En(_.points[Z-2],_.points[Z-1],_.points[Z]))&&!(be-L<4&&Z+1<_.points.length&&!En(_.points[Z-1],_.points[Z],_.points[Z+1])))for(const ye of[1,-1]){const xe=ye*(_.width/2+4.6),je=me([re+(L*le-xe*ie)/be,ue+(L*ie+xe*le)/be],1.24);if(!je||X.some(Le=>Math.hypot(Le.x-je.x,Le.z-je.z)<23))continue;const{x:Ae,y:Pe,z:Ee}=je,Ce=8.65+.36*Math.sin(Ae+Ee),He=-Math.atan2(ie,le)-n*Math.PI/180+Math.PI/2;O.push(je),X.push(je),$.push([Ae,Pe+Ce/2-.3,Ee,.21,Ce+.6,.21,0,10328462,!0],[Ae,Pe+Ce-.43,Ee,2.15,.13,.13,He,7169886]);for(const Le of[-.91,-.49,.49,.91])$.push([Ae+Math.cos(He)*Le,Pe+Ce-.25,Ee-Math.sin(He)*Le,.11,.24,.11,0,7831413]);break}ee+=be,L-=be}}}const ge=wo(c?.near),z=wo(c?.far),U=(_,L)=>ge?.(_,L)??z?.(_,L),K=(_,L)=>_.some(ee=>Be(ee,L,!0)===0);let B=13791;const W=()=>(B=B*16807%2147483647)/2147483647;function J(_,L){if(!(Ct(e.coverGrid,..._,"field")>.4||N.some(ee=>Be(ee,_,!0)<=L*L)))return me(_,L)}function E(_){O.push(_);const{x:L,y:ee,z:se,r:Z}=_;ne.push([L,ee-.15,se,Z,.48+Z*(.55+.5*W()),Z*(.72+.28*W()),W()*6.283,new Se(.78+.42*W(),.8+.32*W(),.76+.38*W())])}const T=[];for(const _ of ce){if(_.bridge||_.tunnel||_.ramp||_.motorroad||!(_.width>=2&&_.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(_.roadClass))continue;const L=[];let ee=6;for(let se=1;se<_.points.length;se++){const[Z,re]=_.points[se-1],ue=_.points[se][0]-Z,le=_.points[se][1]-re,ie=Math.hypot(ue,le);if(ie>0&&ie<2e3){for(;ee<ie;ee+=11){const be=ee;for(const ye of[-1,1]){const xe=ye*(_.width/2+3.1),je=[Z+(be*ue-xe*le)/ie,re+(be*le+xe*ue)/ie],Ae=Math.hypot(je[0]-l[0],je[1]-l[1]);Ae<wt&&L.push({p:je,dist:Ae})}}ee-=ie}}L.sort((se,Z)=>se.dist-Z.dist||Me(se.p,Z.p)),L.forEach((se,Z)=>T.push({...se,rank:Z}))}for(const{p:_}of T.sort((L,ee)=>L.rank-ee.rank||L.dist-ee.dist||Me(L.p,ee.p))){if(ne.length>=(v?16:32))break;if(K(N,_))continue;const L=J(_,1.32+W()*1.15);!L||ne.some(([ee,,se])=>Math.hypot(L.x-ee,L.z-se)<8)||E(L)}const P=ne.length;if(ge||z||C.length||e.coverGrid?.length)for(let _=0;_<(v?380:760)&&ne.length<y;_++){const L=_*2.399963,ee=16+116*Math.sqrt(W()),se=l[0]+ee*Math.cos(L),Z=l[1]+ee*Math.sin(L),re=[se,Z];if(Ct(e.coverGrid,se,Z)<.55&&!K(C,re)&&(!U(se,Z)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,ie])=>U(se+le,Z+ie)).length<3))continue;const ue=J(re,1.25+2.42*W());ue&&E(ue)}if(!ne.length&&!$.length)return null;const H=new It,q=new Kn,Y=new Se;H.name="근경 식생·도로변 시설",H.userData.siteBackdrop=!0,H.userData.counts={trees:ne.length,roadside:P,poles:X.length,posts:ve},H.position.set(a/2,0,r/2),H.scale.x=-1;function fe(_,L,ee,se){const Z=new zt(L,ee,se.length);Z.name=_,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,se.forEach(([re,ue,le,ie,be,ye,xe,je],Ae)=>{q.position.set(re,ue,le),q.scale.set(ie,be,ye),q.rotation.y=xe,q.updateMatrix(),Z.setMatrixAt(Ae,q.matrix),Z.setColorAt(Ae,Y.set(je))}),L.morphAttributes.position&&(se.forEach((re,ue)=>Z.setMorphAt(ue,{morphTargetInfluences:[re[8]?1:0]})),Z.morphTexture.needsUpdate=!0),H.add(Z)}$.length&&fe("도로변 전주·울타리 기둥",Cs($),new mt,$);let Q;if(ne.length){const _=oa(H,null);H.userData.applySeason({season:o});const L=[];for(let ee=0;ee<2&&ee<ne.length;ee++){const se=Un();Tn(se,0,0,.68,ee?2:89,0,!1);for(let le=0;le<(ee?4:6);le++){const ie=le*2.4+ee,be=.38+.13*Math.sin(5*le+ee),ye=se.pos.length;Tn(se,0,0,be,21+le*3,ie,!1,1.04+.23*Math.cos(le*3+ee));for(let xe=ye;xe<se.pos.length;xe+=3){const je=Math.min(1,Math.max(0,(se.pos[xe+1]-1.1)*1.6))*(.97-be);se.pos[xe]+=je*Math.cos(ie),se.pos[xe+2]+=je*Math.sin(ie)}}let Z=0;for(let le=1;le<se.pos.length;le+=3)Z=Math.max(Z,se.pos[le]);const re=ne.filter((le,ie)=>ie%2===ee);for(const[le,,ie,be,ye]of re)L.push({x:le,z:ie,r:be,h:Z*ye});Vn(H,"근경 수목",se,_);const ue=H.children.at(-1);H.remove(ue),fe(ue.name,ue.geometry,ue.material,re)}if(delete H.userData.treeShadows,i?.domElement&&(Q=ta([],L)),Q){if(s){const ee=Q.mesh.geometry;Q.mesh.geometry=Qn(ee,s,!0),ee.dispose()}Q.mesh.name="근경 수목 그림자",Q.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,o),H.add(Q.mesh)}}return{group:H,dispose(){H.removeFromParent(),Q&&(H.remove(Q.mesh),Q.dispose(),Q=null);for(const _ of H.children)_.dispose(),_.geometry.dispose(),_.material.dispose();H.clear()}}}const Ci=["asphalt","concrete","soil","gravel","grass"];function Ai(e,t,s){return t>e*.96&&t>s*1.095&&t>45?4:e>s*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function Pi(e,t,s,n){return n<2048||s&&Math.min(e,t)<640?1024:2048}function Fi(e){const t=document.createElement("canvas");t.width=t.height=32;const s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(e.near.texture.image,0,0,32,32);const n=s.getImageData(0,0,32,32).data,l=[0,0,0,0,0];for(let a=0;a<n.length;a+=4)l[Ai(...n.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,r)=>l[r]-l[a]).slice(0,2)]}async function _i(e,t,s,n){const l="./ground-pbr/"+e+"/"+Ci[t]+"-"+s+".webp",a=await fetch(l,{mode:"same-origin",credentials:"omit",signal:n});if(!a.ok)throw Error("material");const r=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(n.aborted||r.width!==e||r.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const i=c.getContext("2d",{willReadFrequently:!0});return i.drawImage(r,0,0),i.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{r.close()}}async function Di(e,t,s,n,l){const a=e*e*4,r=new Uint8Array(a*t.length);for(const[i,o]of t.entries())r.set(await _i(e,o,s,n),i*a);const c=new ga(r,e,e,t.length);return c.wrapS=c.wrapT=Ot,c.generateMipmaps=!0,c.minFilter=xt,c.magFilter=vt,c.anisotropy=l,s==="color"&&(c.colorSpace=hn),c.needsUpdate=!0,c}function Ii(e,t,s,n){const l=e.domElement,a=new AbortController,{signal:r}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ge},scanReady:{value:0},scanLight:{value:new Ge(...n.dir).normalize()}};let i=!1,o=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=Fi(t),h=e.capabilities.getMaxAnisotropy(),p=Pi(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>Di(p,u,g,r,h)));if(o||r.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,l.dataset.groundDetail=String(p),s()}catch{o||(l.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){i||o||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(i=!0,l.dataset.groundDetail="loading",f())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),i&&delete l.dataset.groundDetail}}}const Ei=`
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
`;async function Ri(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},n]=await Promise.all([pa(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const l=await n.arrayBuffer();if(e.aborted||l.byteLength!==1435119)return null;const{data:a,width:r,height:c,type:i}=new s().parse(l);if(r!==1024||c!==512||a.length!==4*r*c)return null;const o=new Ft(a,r,c,xa,i);return o.colorSpace=va,o.wrapS=Ot,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=xt,o.magFilter=vt,o.needsUpdate=!0,new Wt({side:Lo,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new Se},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Mo(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Ni({skyScene:e,renderer:t,wake:s}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),l=t?.domElement;let a=0,r=null,c=null,i=null,o=null,f,d=!1;function u(){a++,r&&n.material===c&&(n.material=r),r=null}function h(){l?.dataset?.aerial!=="active"&&u()}l?.addEventListener?.("neo-aerial",h);function p(){if(!i){const v=o=new AbortController;f=setTimeout(()=>v.abort(),12e3),i=Ri(v.signal).then(y=>y&&(d||v.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):c=y).catch(()=>null).finally(()=>clearTimeout(f))}return i}async function m(v,y=v){const M=r?.uniforms??n?.material?.uniforms,S=M?.night?.value||(M?.cover?.value??0)>.5;if(d||S||!n||l?.dataset?.aerial!=="active"||!Mo(v,y))return u(),!1;const w=++a,j=n.material,b=c||await p();if(!b||d||w!==a||l.dataset.aerial!=="active"||n.material!==j||!Mo(v,y))return!1;j!==b&&(r=j);const x=b.uniforms;return x.horizon.value.copy(r.uniforms?.horizon?.value??new Se(12374749)),x.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),x.targetAlt.value=v.alt*Math.PI/180,n.material=b,s?.(),!0}function g(){d||(d=!0,u(),l?.removeEventListener?.("neo-aerial",h),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=i=o=null)}return{show:m,pause:u,dispose:g}}const ko=[60,80],qn=`smoothstep(${ko[0]}.,${ko[1]}.,length(blendView))`,Sn=new WeakMap;function ia(e){return Sn.has(e)||Sn.set(e,{value:0}),Sn.get(e)}function So(e,t=0){ia(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Bi(e,t,s,n,l){const a=new Map;function r(i){const o=t?.__neoTexCache?.near,f=i?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!i.userData.siteBackdrop||a.has(i))return;const d=f.clone(),u=i.geometry.parameters,h=i.position,p=({position:m})=>new Ge((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(n?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ia(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(m.uniforms.yardKey={value:p(l[0])},m.uniforms.yardFill={value:p(l[1])},m.uniforms.yardRatio={value:new Gt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${qn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},i.material=d,a.set(i,()=>{i.material===d&&(i.material=f),d.dispose()})}for(const i of e.children)r(i);const c=i=>r(i.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const i of a.values())i();a.clear()}}const Xn=Math.PI/180,Li=2*Math.PI*6378137,Ui=Math.atan(Math.sinh(Math.PI))/Xn,Ti=19,Vi=(e,t)=>(e%t+t)%t,at=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Gi(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Oi(e,t,s){const{c:n,s:l}=e;return[-t*n+s*l,-t*l-s*n]}function ra(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Wi(e,t){return ra(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function la(e,t,[s,n,l]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,n],[s+l,n],[s+l,n+l],[s,n+l]]}}function zo(e,t,s,n,l){const{x:a,y:r,n:c,step:i}=Gi(e,t),o=n/i,f=Math.floor(a-o),d=Math.ceil(a+o),u=Math.max(0,Math.floor(r-o)),h=Math.min(c,Math.ceil(r+o)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>l)return null;const g=(M,S)=>Oi(e,(M-a)*i,(r-S)*i),v=[];for(let M=u;M<h;M++)for(let S=f;S<d;S++){const w={z:t,x:Vi(S,c),y:M},j=[g(S,M),g(S+1,M),g(S+1,M+1),g(S,M+1)];v.push(la({tile:w,col:S-f,row:M-u,inner:s,outer:n,corners:j},w,[0,0,1]))}const y={z:t,columns:p,rows:m,metresPerTile:i,west:(f-a)*i,north:(r-u)*i,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:y}}function qi(e={}){const{origin:t,offset:s=[0,0],bearing:n=180,nearRadius:l=170,farRadius:a=920,farZoom:r=16,maxTiles:c=74}=e||{},{longitude:i,latitude:o}=t||{};if(!Array.isArray(s)||s.length!==2||![i,o,n,l,a,...s].every(Number.isFinite)||Math.abs(i)>180||Math.abs(o)>Ui||!(l>0&&a>l)||![16,17].includes(r)||!Number.isSafeInteger(c)||c<0)return at("invalid");const f=o*Xn,d=n%360*Xn,u=Li*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(i+180)/360+s[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-s[1]/u};if(Math.abs(s[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return at("extent");const p=zo(h,Ti,0,l,c);if(!p)return at("budget");const m=p.cells;for(let g=r;g>=16;g--){const v=zo(h,g,l,a,c-m.length);if(!v)continue;const y=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:l,farRadius:a,farZoom:g,near:m,far:y,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...y].map(M=>M.tile)}}return at("budget")}function Xi(e,t){if(e?.mode!=="aerial")return at(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return at("incomplete");const n=[...e.near,...e.far],l=[];for(let a=0;a<n.length;a++){const r=n[a],c=s[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return at("missing");if(!ra(r.tile,c.tile))return at("mismatch");const i=Wi(r.tile,c.source);if(!i)return at("mismatch");l.push(la(r,c.source,i))}return{...e,near:l.slice(0,e.near.length),far:l.slice(e.near.length)}}function Hi(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Ki({z:e,x:t,y:s}){const n=Hi(e);if(![t,s].every(l=>Number.isInteger(l)&&l>=0&&l<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const Mt=({z:e,x:t,y:s})=>[e,s,t].join("/"),jo=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function mn(e){try{e?.close()}catch{return!1}}async function $i(e,t,s,n){const l=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=l?.headers?.get("Content-Type")||"";if(n.aborted||!l?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return l?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await l.blob();if(n.aborted||!(r?.size>=4096))return null;const c=await s(r,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(mn(c),null):c}function Yi(e,t,s){return new Promise(n=>{const l=new AbortController;let a=!1;function r(o){if(a){mn(o);return}a=!0,clearTimeout(i),s.delete(c),n(o)}function c(){r(null),l.abort()}const i=setTimeout(c,t.timeoutMs);s.add(c),$i(e,t.fetchImpl,t.decode,l.signal).then(r,()=>r(null))})}function Zi(e,t,s){s.users++;const n=e.z!==t.z,l=s.image.width/(n?2:1),a=s.image.height/(n?2:1);let r=!1;return{tile:e,source:t,sw:l,sh:a,sx:n?e.x%2*l:0,sy:n?e.y%2*a:0,get bitmap(){return r?null:s.image},release(){r||(r=!0,--s.users===0&&(mn(s.image),s.image=null))}}}function Ji({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:l=4}={}){if(!Number.isInteger(l)||l<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:n},r=new Set;let c=0;function i(){for(;c<l&&r.size;){const u=r.values().next().value;r.delete(u),u()}}function o(u,h){return new Promise((p,m)=>{function g(){r.delete(v),p(null)}function v(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,i()})}r.add(v),h.add(g),i()})}async function f(u,{signal:h}={}){const p=Array.from(u,Ki),m=new Set,g=new Map,v=()=>{for(const w of m)w();m.clear()};function y(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(w,j){if(!e||!t||h?.aborted)return null;let b;try{b=e({...w,path:Mt(w)})}catch{return null}if(!b)return null;for(let x=0;x<j&&!h?.aborted;x++){const k=await Yi(b,a,m);if(k)return{image:k,users:0}}return null}async function S(w,j){const b=[];for(const F of w){const A=Mt(F);g.has(A)||(g.set(A,null),b.push(F))}let x=0;async function k(){for(;x<b.length&&!h?.aborted;){const F=b[x++],A=await o(()=>M(F,j),m);g.set(Mt(F),A)}}await Promise.all(Array.from({length:Math.min(l,b.length)},k)),y()}y(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const w=p.filter(b=>b.z>0&&!g.get(Mt(b)));w.length&&await S(w.map(jo),1),y();const j=p.map(b=>{const x=g.get(Mt(b))||!b.z?b:jo(b),k=g.get(Mt(x));return k?Zi(b,x,k):null});return{tiles:j,release(){for(const b of j)b?.release()}}}finally{h?.removeEventListener("abort",v);for(const w of g.values())w&&!w.users&&mn(w.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const Qi=Ji({urlFor:({path:e})=>Za({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),kt=256;function $t(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function er(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:s}}function Co(e,t,s,n,[l,a],r){const c=document.createElement("canvas");c.width=e.columns*kt,c.height=e.rows*kt;try{const i=c.getContext("2d");if(!i)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:y,sh:M}=s[n+u];i.drawImage(m,g,v,y,M,h*kt,p*kt,kt,kt)}if(i.isContextLost?.())throw new Error("Aerial canvas lost");const o=new Hn(c);r.push(o),o.colorSpace=hn,o.flipY=!1;const f=e.west+l,d=e.north+a;return{texture:o,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(i){throw c.width=c.height=0,i}}async function tr({pin:e,offset:t=[0,0],bearing:s=180,signal:n}={}){if($t(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const l=qi({origin:e,offset:t,bearing:s,nearRadius:110,farRadius:850,farZoom:16});if(l.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:c}=er(n);let i,o=!1;try{i=await Qi.loadTiles(l.tiles,{signal:n}),$t(n);const f=Xi(l,i);if(f.mode!=="aerial")return null;const d=Co(f.nearGrid,f.near,i.tiles,0,a,r),u=Co(f.farGrid,f.far,i.tiles,f.near.length,a,r);return $t(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if($t(n),f?.name==="AbortError")throw f;return null}finally{i?.release(),o||c()}}const Ao=3;function nr({radius:e=50,w:t,d:s,offset:n=[0,0],bearing:l=180}){if(![e,t,s,l,...n].every(Number.isFinite)||n.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=l*Math.PI/180;return{radius:e,inner:e-Ao,outer:e+Ao,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function or(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),n=s?e.near:e,l=s?e.far:e;for(const a of[n,l]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<l.west||n.east>l.east||n.north>l.north||n.south<l.south)throw Error("misaligned bounds");if(Math.min(t.east-l.west,l.east-t.east,t.north-l.south,l.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:l}}function ar(e,{near:t,far:s}){const n=l=>new no(l.west,l.north,1/(l.east-l.west),1/(l.south-l.north));return{blendCentre:{value:new Gt(e.x,e.z)},blendGrid:{value:new no(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(s)},blendRange:{value:new Gt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function zn(e,t,s){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function sr(e,t,s){const n=e.clone(),l=t==="road"||t==="walk",a=!!s.scanReady&&["road","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,n.onBeforeCompile=function(r,c){if(e.onBeforeCompile.call(this,r,c),Object.assign(r.uniforms,s),r.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+zn(r.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){r.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+zn(r.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${qn});`);return}r.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Ei:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+zn(r.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${qn};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     ${l?"if(photoWeight>=1.)discard;":""}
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
  `)},n}function ir({ground:e,group:t,options:s,atlas:n,detail:l,verify:a}){const r=nr(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=or(n,r),i={...ar(r,c),...l?.uniforms},o=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of o)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=sr(g,m,i);o.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of o)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return l&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),l.consider(g)}),{restore:u}}catch(p){throw u(),p}}function rr(e,t,s){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const d=n.getError();if(d===n.NO_ERROR)break;if(f>=4||d!==n.INVALID_ENUM&&d!==n.INVALID_VALUE&&d!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const l=new ba(2,2),a=e.getRenderTarget(),r=e.debug,c=r.onShaderError,i=r.checkShaderErrors;let o=!0;try{return r.onShaderError=()=>{o=!1},r.checkShaderErrors=!0,e.setRenderTarget(l),e.render(t,s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=i,r.onShaderError=c,l.dispose()}}function Yt(e=180){const n=Math.PI/180,l=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(l)*a,Math.sin(46.2*n),-Math.cos(l)*a]}}function lr(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Zt=new WeakMap;function cr(e,t,s){let n=Zt.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),c=tr({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));n={key:t,controller:a,pending:c},Zt.set(e,n)}const l=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==l||Zt.get(e)!==n||(Zt.delete(e),n.controller.abort())}}}function fr({scene:e,skyScene:t,camera:s,renderer:n,w:l,d:a},r,c){const i=n.domElement;let o,f,d,u,h,p=0;function m(S){!i?.dataset||i.dataset.aerial===S||(i.dataset.aerial=S,i.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,o?.release(),o=null}function v(){++p,So(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function y(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=o;o=null,S&&queueMicrotask(S.release)}function M(S,w,j){const{pin:b,offset:x=[0,0],bearing:k=180,data:F}=S;if(!w||!F||!b||S.regional||!lo(globalThis.location)){y();return}if(d===S){m("fallback");return}d=null;const A=[b.latitude,b.longitude,...x].join("/"),D=++p;A!==o?.key&&(g(),o=cr(i,A,{pin:b,offset:x,bearing:k})),m("loading"),o.pending.then(C=>{if(D===p){try{if(!C||!lo(globalThis.location)){d=S,g(),m("fallback");return}const N={w:l,d:a,bearing:k,offset:x,radius:lr(F)},R=!S.day||S.day==="now"?Yt(k):S.sun;h??=Ii(n,C,c,R?.dir?R:Yt(k)),R?.dir&&h.uniforms.scanLight.value.set(...R.dir).normalize(),f={layer:ir({ground:r,group:w.group,options:N,atlas:C,detail:h,verify:()=>rr(n,e,s)}),layout:w};try{const X=yi({...S,w:l,d:a,level:w.level,atlas:C,renderer:n,sun:R});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}try{f.nature=ji({...S,w:l,d:a,level:w.level,atlas:C,renderer:n,sun:R,layout:w}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}w.setAerial(!0),So(e,N.radius),(!S.day||S.day==="now")&&j(Yt(k)),m("active"),u??=Ni({skyScene:t,renderer:n,wake:c}),u.show(Yt(k),S).catch(()=>u?.pause())}catch{const N=!!f;y(),d=S,N&&j(S.sun),m("fallback")}c()}})}return{pause:v,show:M,dispose:y}}const Tt={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Po={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function ur(e,t){const s=new AbortController,{signal:n}=s,l={url:e,texture:null,dispose(){s.abort(),l.texture?.dispose(),l.texture?.image.close(),l.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const r=await a.blob();if(n.aborted)return;const c=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const i=new ka(c);i.flipY=!1,i.colorSpace=hn,i.wrapS=Ot,i.needsUpdate=!0,l.texture=i}).catch(()=>{}),l}const jn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function dr(e){return()=>(e=e*16807%2147483647)/2147483647}function hr(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new Ft(t,128,128,Bo);return s.wrapS=s.wrapT=Ot,s.generateMipmaps=!0,s.magFilter=vt,s.minFilter=xt,s.needsUpdate=!0,s}const ca=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function pr({profile:e,weather:t,night:s,season:n,mapped:l,grain:a,haze:r,horizon:c,lightDir:i,join:o}){return new Wt({side:Lo,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:c},night:{value:s},cover:{value:e.clouds},lightDir:{value:i},sky:{value:s?new Se(529970):new Se(n.sky).lerp(r.value,e.clouds*.83)},autumn:{value:n===Tt.autumn},photoWeight:{value:l||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ca}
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
      }`})}function mr(e,t,s,n){const l=e.material,a=e.material=l.clone();return a.blending=wa,a.blendSrcAlpha=Ma,a.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,c){l.onBeforeCompile.call(this,r,c),r.uniforms.siteJoin=t,r.uniforms.siteGrain=s,r.uniforms.siteSnow={value:n},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{l.map=a.map,e.material=l,a.dispose()}}function gr({w:e,d:t,h:s,size:n,weather:l,night:a,grain:r,haze:c,time:i}){const o=new st(new At(n*14,n*14),new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:c,time:i,height:{value:s},size:{value:n},halfSize:{value:new Gt(e/2,t/2)},snow:{value:l==="snow"},rain:{value:l==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ca}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function xr({size:e,w:t,d:s,h:n,weather:l,random:a,time:r,renderer:c,night:i}){const o=l==="snow",f=o?1:2,d=(c?.domElement?.width<850?1900:3900)*(o?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=a()-.5,u[v+1]=a(),u[v+2]=a()-.5,o||u.copyWithin(v+3,v,v+3)}const h=new ft;h.setAttribute("position",new Dt(u,3));const p=new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:o},night:{value:i},size:{value:e},room:{value:new Ge(t/2+.35,n+.45,s/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=o?new Sa(h,p):new za(h,p);return m.name=o?"site-snow":"site-rain",m.position.set(t/2,0,s/2),m.renderOrder=6,m.frustumCulled=!1,m}function vr(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const l=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+l*Math.cos(a)),c=Math.round(48+l*Math.sin(a)),i=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([i,i,i,255],((c+o)*96+r+f)*4)}const s=new Ft(t,96,96);return s.generateMipmaps=!0,s.magFilter=vt,s.minFilter=xt,s.needsUpdate=!0,s}function br({group:e,w:t,d:s,size:n,season:l,random:a,weather:r},c,i){const o=Uo.clamp(n*.5,10,19)+6.5,f=l===Tt.winter;for(const d of[-1,0,1]){const u=new It;u.name="site-trees",u.position.set(t/2+d*(t/2+o),0,d?s/2:s+o),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?s:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new zt(new Dn(.64,1,1,6),new mt({color:6508610}),p*9),g=new zt(new Dn(1,1,.085,16),new mt({color:r==="snow"?14213869:6577746}),p),v=new zt(new At,new mt({map:i,alphaTest:.43,side:_t}),p*99),y=new zt(new At(5,5),new Wt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);y.renderOrder=2,u.add(m,g,v,y);const M=new Kn,S=new Ge(0,1,0),w=new Se,j=(b,x,k,F)=>{const A=k.clone().sub(x);M.position.lerpVectors(x,k,.5),M.scale.set(F,A.length(),F),M.quaternion.setFromUnitVectors(S,A.normalize()),M.updateMatrix(),m.setMatrixAt(b,M.matrix)};for(let b=0;b<p;b++){const x=h*((b+.38+a()*.24)/p-.5),k=a()*3.1,F=3.9+a()*2.7,A=new Ge(x,0,k),D=l.leaves[(b+d+1)%l.leaves.length];M.position.set(x,.043,k),M.rotation.set(0,0,0),M.scale.set(.76,1,.76),M.updateMatrix(),g.setMatrixAt(b,M.matrix),M.position.y=.055,M.rotation.x=-Math.PI/2,M.scale.set(1,1,1),M.updateMatrix(),y.setMatrixAt(b,M.matrix),j(9*b,A,new Ge(x,F*.93,k),F*.018);for(let C=0;C<9;C++){const N=C*2.4+x,R=.45+C*.062,O=F*(f?(1-R)*.29:(1-R)*.41),X=new Ge(x+O*Math.cos(N),F*R,k+O*Math.sin(N));C<8&&j(9*b+C+1,new Ge(x,F*(R-.21),k),X,F*.006);for(let $=0;$<11;$++){M.position.copy(X),M.position.x+=(a()-.5)*1.5,M.position.z+=(a()-.5)*1.5,M.position.y+=a()*.55,M.rotation.set((a()-.5)*2,$*1.76,a()-.5);const ne=F*(.19+a()*.13)*(f?1.3-R*.84:1);M.scale.set(ne,ne*(f?.75:1),1),M.updateMatrix();const te=b*99+C*11+$;v.setMatrixAt(te,M.matrix),w.setHex(D).multiplyScalar(.69+a()*.46+R*.31),r==="snow"&&w.lerp(new Se(15134450),$%3===0?.47:.12),v.setColorAt(te,w)}}}}}function yr({scene:e,skyScene:t,camera:s,renderer:n,w:l,d:a,h:r,sun:c,sunRoof:i}){const o=e.userData.__neoBounds?.topH||r||4,f=Math.max(l,a,o,8),d=t?.children.find(b=>b.isMesh&&b.geometry.type==="SphereGeometry"),u=e.children.find(b=>b.userData.reviewGround),h=u?.material,p=e.children.find(b=>b.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,y=null;function M(){y?.dispose(),y=null}function S(){if(!g)return;const{group:b,sky:x,original:k,lights:F,grain:A,foliage:D}=g;e.remove(b),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:C,color:N,intensity:R}of F)C.color.copy(N),C.intensity=R;b.traverse(C=>{C.isInstancedMesh&&C.dispose(),C.material?.dispose(),C.geometry?.dispose()}),x?.dispose(),A.value.dispose(),D?.dispose(),g=null}function w(b){if(!g)return!1;const{animated:x,original:k,sky:F,sides:A}=g,D=y?.texture,C=D&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=D||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!D),s){const N=s.position,R=N.x-l/2,O=N.z-a/2,X=Math.hypot(R,N.y-o*.4,O);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(N.y)/(f*5.75))),n&&g.darkMap){const $=Uo.smoothstep(X/f,3,13);n.toneMappingExposure=k.exposure*(.235+.067*$)}e.fog.near=Math.max(f*.06,X-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:$,side:ne}of A)$.visible=N.y>o+9||(ne?ne*R:O)<Math.hypot(R,O)*.25}if(x){const N=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(b)?b:(N-v)/1e3)),v=N}return x||!!C}function j(b){if(S(),!b){y&&queueMicrotask(()=>{g||M()});return}const{weather:x="clear",night:k=!1,mapped:F=!1}=b,A=Object.hasOwn(jn,x)?jn[x]:jn.clear,D=Object.hasOwn(Tt,b.season)?Tt[b.season]:Tt.summer,C=dr(32873),N=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},O=[c,i].filter(Boolean).map(B=>({light:B,color:B.color.clone(),intensity:B.intensity})),X=c?c.position.clone().sub(c.target.position).normalize():new Ge(.5,.8,-.3).normalize(),$=new It,ne=[];$.name="site-atmosphere";const te={value:hr(C)},me={value:new Se(Wo(x,k))},ve=me.value.clone();if(!F&&x!=="fog"){const B=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;ve.lerp(new Se(B),.89)}const Me={value:0};!F&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=mr(u,Me,te,x==="snow"));const V={size:f,w:l,d:a,h:o,season:D,profile:A,weather:x,night:k,mapped:F,group:$,renderer:n,random:C,time:m,grain:te,haze:me,horizon:ve,lightDir:X,join:Me},ce=d?pr(V):null,ge=ce&&!k&&!F&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Po,b.season)?Po[b.season]:null;(y?.url||null)!==ge&&(M(),ge&&(y=ur(ge,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const z=F||ge?null:vr(C),U=b.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:$,sky:ce,mapped:F,darkMap:k&&F,grain:te,foliage:z,lights:O,sides:ne,join:Me,range:A.range,animated:N,minSpan:x==="fog"?10:F?U:17},d&&(d.material=ce),e.fog=new ya(ve,0,f*A.range),n&&(n.toneMappingExposure=R.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&X.copy(c.position).sub(c.target.position).normalize();for(const{light:B}of O)B.intensity*=k?.52:A.sunlight,B.color.lerp(new Se(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new Se(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:A.sunlight),z&&br(V,ne,z);const K=[];if(k){const B=Math.max(9,Math.min(35,f*.86)),W=new oo(16766639,B*B*3.42,B*3.6,2);W.position.set(l*.72,o*1.45,-B);const J=new oo(9812976,B*B*1.9,B*3.6,2);J.position.set(-B*1.1,o*1.55,a*.91),F&&(W.position.set(l*.76+B*.25,o*1.6,-B*.8),J.position.set(-B*.76,o*1.68,a+B*.63),W.intensity*=1.58,J.intensity*=2.12),K.push(W,J),$.add(W,J)}F&&(R.resetPaving=Bi(e,n,x,k,K)),(x==="rain"||x==="snow")&&$.add(gr(V)),(x==="rain"||x==="snow")&&$.add(xr(V)),$.traverse(B=>{B.userData.siteBackdrop=!0,B.userData.__noGtao=!0}),e.add($),v=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:j,update:w,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),M()}}}function wr(e,t,s,n,l,a,r){const c=l-s,i=r-n;let[o,f]=e.at(-1);for(const[d,u]of e){const h=d-o,p=u-f,m=c*p-i*h;if(Math.abs(m)>1e-8){const g=((o-s)*p-(f-n)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((o-s)*i-(f-n)*c)/m;if(v>=0&&v<=1)return!0}}o=d,f=u}return!1}function Fo({mesh:e,parts:t},s,n,l,a,r){let c=!1,i=0;for(const u of t){const h=r||!s.some(([p,m])=>u.rings.some(g=>wr(g,u.H,p,m,n,l,a)));h&&i++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=i>0,!i)return!0;const o=e.geometry;if(i===t.length&&!o.index)return!0;if(!o.index){const u=o.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);o.setIndex(new Dt(h,1).setUsage(ja))}const f=o.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,o.setDrawRange(0,d),!0}const _o=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Mr(e){const t=new Map,s=[];function n(l,a,r){const c=l,i=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=i?f:512,o.height=i?512:f;const d=o.getContext("2d");if(!d)return;d.translate(o.width/2,o.height/2),i&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(l).width));d.font="bold "+u+"px sans-serif",d.fillText(l,0,0);const h=new Hn(o);h.colorSpace=hn,h.anisotropy=4;const p=new Ro({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),_o.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,y=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-y/2,v,y),i){const M=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>M,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+M)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=_o.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(l,a,r,c,i,o,f,d,u){if(!globalThis.document||!r)return;const h=Math.hypot(o,f);if(fn(h)<6)return;const p=u?.mark,m=n(r,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,y=d*(u?.signHeight??.78),M=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-y-.55)*2/g);if(M<=0)return;const S=new st(new At(M,M*g),m);S.name="단지 외벽 · "+r,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+o*v-f*.07/h,y+(a.base||0),i+f*v+o*.07/h),S.rotation.y=-Math.atan2(f,o),S.scale.x=-1,s.push({owner:a,mesh:S}),l.add(S)},show(l){for(const{mesh:a,owner:r}of s)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=l?.48:.95},dispose(){for(const l of t.values())l.map.dispose(),l.dispose();t.clear()}}}const an=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function kr(e,t,{kind:s,levels:n,hall:l}){const a=an,r=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return r==="warehouse"?a.warehouse:r==="factory"?a.factory:l>=32&&n===1?a.warehouse:a.factory;if(r==="apartments")return a.apartment;if(r==="house"||r==="detached"||r==="terrace")return a.house;if(r==="retail"||r==="supermarket"||r==="commercial")return a.shop;if(e.residential)return n>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(r==="warehouse")return a.warehouse;if(r==="factory"||r==="industrial")return a.factory;if(l>0&&n===1)return l>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&n>=2&&n<=5&&s!==5?a.shop:a.other}const Sr=900,Jt=.72,Do=12;function zr(e){const t=e.length,s=e.map(([c,i],o)=>{const[f,d]=e[(o+1)%t],u=Math.hypot(f-c,d-i);return{x:c,z:i,l:u,dx:(f-c)/u,dz:(d-i)/u}});let n=1/0,l=1;const a=[];for(let c=0;c<t;c++){const i=s.at(c-1),o=s[c],f=1+i.dx*o.dx+i.dz*o.dz;if(f<.22)return null;const d=(i.dz+o.dz)/f,u=-(i.dx+o.dx)/f;l=Math.max(l,Math.hypot(d,u)),a.push([d,u]);for(const h of s){if(h===i||h===o)continue;const p=o.x-h.x,m=o.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));n=Math.min(n,Math.hypot(p-g*h.dx,m-g*h.dz))}}const r=Math.min(.26,.41*n/l);return r>=.075?{edges:s,inner:a.map(([c,i],o)=>[s[o].x+r*c,s[o].z+r*i])}:null}function jr(e){const t=e.reduce((r,c)=>r+c.x,0)/e.length,s=e.reduce((r,c)=>r+c.z,0)/e.length;let n=null,l=-1/0;function a(r,c){let i=!1,o=1/0;for(const d of e){const u=r-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));o=Math.min(o,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(i=!i)}const f=Math.min(o,6)-.06*Math.hypot(r-t,c-s);i&&o>4.16&&f>l+1e-6&&(l=f,n=[r,c])}a(t,s);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return n}function Cr({ring:e,H:t,U:s,V:n,shell:l,roof:a,quad:r,budget:c}){const i=e.length,o=2*i;if(i>36||o>c)return null;const f=zr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=l.clone().multiplyScalar(1.09),m=([x,k])=>{const F=x-e[0][0],A=k-e[0][1];return[x,t+Jt,k,(F*s+A*n)/4,(-F*n+A*s)/4,-1]},g=([x,k],F)=>[x,t+F,k];for(let x=0,k=i-1;x<i;k=x++)r(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),r(g(d[x],0),g(d[k],0),g(d[k],Jt),g(d[x],Jt),h);const v={rise:Jt,quads:o};if(t<24||c-o<Do)return v;const y=jr(u);if(!y)return v;const M=(x,k,F,A=!1)=>[y[0]+x*s-k*n,t+F,y[1]+x*n+k*s,x/3,k/3,A?-1:0],S=(x,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,D])=>M(A*(2.45+k),D*(1.65+k),x,F)),w=S(.035,0),j=S(1.93,0),b=S(2.12,.09);r(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)r(w[k],w[x],j[x],j[k],l),r(j[k],j[x],b[x],b[k],h);r(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])r(M(-1.5,x,.93),M(-.1,x,.93),M(-.1,x,1.52),M(-1.5,x,1.52),h);return v.quads+=Do,v}const Ar=new Set(["primary","secondary","tertiary"]),Pr=new Set(["minor","residential","unclassified","service"]),fa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),un=e=>!!e&&e!=="no"&&e!=="0",ua=e=>un(e.bridge)||un(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Fr(e){const t=Ar.has(e.roadClass);return(t||Pr.has(e.roadClass))&&!un(e.ramp)&&!un(e.motorroad)&&!ua(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function _r(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||ua(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(fa))return;const n=s.map(t),[l,a]=n[0],[r,c]=n.at(-1),i=Math.hypot(r-l,c-a);if(!Number.isFinite(i)||i<2||i>74)return;const o=(r-l)/i,f=(c-a)/i;let d=0;for(const[u,h]of n){const p=(u-l)*o+(h-a)*f;if(p<d-.06||Math.abs((u-l)*f-(h-a)*o)>.62)return;d=p}return{x:l,z:a,dx:o,dz:f,length:i,kind:e.kind,half:e.kind===3?2.5:1.7}}function Dr(e,t){const s=[];for(const n of e.roads){if(!n||!Fr(n)||!Array.isArray(n.points)||n.points.length<2)continue;if(s.length+n.points.length>6144)return[];if(!n.points.every(fa))continue;const l=n.points.map(t),a=n.width/2,r=Jo(l,a+.45),c=[];let i=0;for(let o=1;o<l.length;o++){const[f,d]=l[o-1],[u,h]=l[o],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:i,r:a,line:n,edges:c,p:r[o-1],q:r[o]};c.push(v),s.push(v),i+=p}}return s}function Ir(e,t){const s=[];for(const n of t){const l=n.dz*e.dx-n.dx*e.dz;if(Math.abs(l)<.86)continue;const a=e.x-n.x,r=e.z-n.z,c=(r*e.dx-a*e.dz)/l;if(c<-.001||c>n.len+.001)continue;const i=(r*n.dx-a*n.dz)/l,o=i*Math.abs(l),f=(e.length-i)*Math.abs(l);if(Math.min(o,f)<n.r*.48)continue;const d=n.start+Math.max(0,Math.min(c,n.len));if(s.some(m=>m.e.line===n.line&&Math.abs(m.at-d)<.01))continue;if(s.length>=4)return[];const u=n.r-.42,h=-Math.min(u,(l>0?o:f)-.12),p=Math.min(u,(l>0?f:o)-.12);p-h<2||s.push({e:n,at:d,s:i,lo:h,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/l})}return s.sort((n,l)=>n.s-l.s),s.some((n,l)=>l&&n.s-s[l-1].s<n.e.r+s[l-1].e.r-.1)?[]:s}function Er(e,{e:t,at:s,lo:n,hi:l,skew:a},r,c,i){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],d=e.kind===1?1:Math.max(3,Math.round((l-n)/.92)),u=(l-n)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const y=n+v*u+h,M=n+(v+1)*u-h,S=s+(y+M)*a*.5,w=e.kind===1?(M-y)*a*.5:0;for(const[j,b]of f){const x=S+j,k=S+b,F=x-Math.abs(w),A=k+Math.abs(w);if(m=Math.min(m,F),g=Math.max(g,A),F<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=A)break;if(D.start+D.len<=F)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=i)return;const C=(R,O)=>{const X=Math.min(1,Math.max(0,(R-D.start)/D.len)),$=(D.p?.[0]??D.dz)*(1-X)+(D.q?.[0]??D.dz)*X,ne=(D.p?.[1]??-D.dx)*(1-X)+(D.q?.[1]??-D.dx)*X;return[D.x+D.dx*D.len*X+O*$,.132,D.z+D.dz*D.len*X+O*ne]},N=[C(x+w,M),C(x-w,y),C(k-w,y),C(k+w,M)];if(![0,2].some(R=>N.every(O=>O[R]>(R===0?r:c)/2+.35)||N.every(O=>O[R]<-(R===0?r:c)/2-.35)))return;p.push(N)}}}return p.length?{pieces:p,start:m,end:g}:null}function Rr(e,t,s,n,l=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=Dr(e,t);if(!r.length)return[];const c=globalThis.window?.__neoMemTier?176:416,i=[],o=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>_r(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=r.length)<0||i.length>=c)break;if(!In([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],s/2+.35,n/2+.35))for(const h of Ir(u,r)){const p=h.e.line,m=o.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Er(u,h,s,n,c-i.length);!g||m.some(([v,y])=>v<g.end+.1&&y>g.start-.1)||(m.push([g.start-.1,g.end+.1]),o.set(p,m),a&&As(a,u,h),i.push(...g.pieces))}}for(const[u,h]of o)l.set(u,[...l.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return i}const Nr=new Se(5398890),Br=new Se(12502728),Cn=new Se(3752776),Qt=.12,St=.24,en=.31;function Lr(e,t,s,n,l,a=Nr){const r=[];for(const[u,h]of e){const p=r.at(-1);if(!p){r.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],r.push({x:u,z:h,along:p.along+v}))}if(r.length<2)return;const c=r.at(-1).along,i=Math.min(1.5,c/3),o=[],f=[],d=t+.45;for(let u=0;u<r.length;u++){const h=r[u],p=r[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),o.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}l.push({pts:o.concat(f.reverse()),H:St});for(let u=1;u<r.length;u++){const h=r[u-1],p=r[u],m=p.along-h.along,g=(y,M,S,w=0,j=0)=>{const b=(y-h.along)/m,x=Math.max(0,Math.min(1,y/i,(c-y)/i));return[h.x+(p.x-h.x)*b+M*(h.nx+(p.nx-h.nx)*b),S===0?0:Qt+(S-Qt)*x,h.z+(p.z-h.z)*b+M*(h.nz+(p.nz-h.nz)*b),M,y,w,j]},v=y=>n(g(y,-d,Qt),g(y,d,Qt),g(y,d,0),g(y,-d,0),Cn);u===1&&v(0),u===r.length-1&&v(c);for(const[y,M,S]of Zo(s,h.along,m)){let w=h.along+y*m;const j=h.along+M*m;for(const b of[i,c-i,j])if(!(b<=w||b>j)){n(g(w,t,St,t,S),g(w,-t,St,t,S),g(b,-t,St,t,S),g(b,t,St,t,S),a);for(const x of[-1,1]){const k=(F,A,D,C,N)=>n(g(w,F*x,A),g(b,F*x,A),g(b,D*x,C),g(w,D*x,C),N);k(t,St,t+.12,en,Cn),k(t+.12,en,d,en,Br),k(d,en,d,0,Cn)}w=b}}}}const Ur=`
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
`;function Tr(){const e=new mt({side:_t}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=n=>{t.value=+(n==="rain"),s.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:s}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Ur)},e}function Vr(e,t,s){if(!e.length)return null;const n=[],l=[];let a=0,r=0;function c(u,h,p){for(const m of[u,h,p])n.push(m[0],m[1],m[2]),l.push(m[3],m[4],m[5],m[6])}function i(u,h,p,m){c(u,h,p),c(p,m,u)}const o=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:v,dropB:y,side:M,normalA:S,normalB:w,bands:j,backLimit:b}of e){let me=function(z,U,K,B,W,J){const E=H=>[[-K,B],[-K,W],[K,W],[K,B]].map(([q,Y])=>{const fe=te(H,q,Y);return fe[6]=J,fe}),T=E(z),P=E(U);for(let H=0;H<4;H++){const q=(H+1)%4;i(T[H],T[q],P[q],P[H])}i(...T),i(...P.reverse())},ge=function(z){O?O!==2&&i(...z):(i(z[0],z[1],z[3],z[6]),c(z[1],z[2],z[3]),i(z[3],z[4],z[5],z[6]))};const[x,k]=t(u),[F,A]=t(h),D=Math.hypot(F-x,A-k),C=(F-x)/D,N=(A-k)/D,R=p*.5,O={walk:0,wall:1,fence:2,hedge:3}[m],X=z=>{if(!z)return[-N,C];const U=t(z);return[U[0]-o[0],U[1]-o[1]]},$=X(S),ne=X(w),te=(z,U,K)=>{const B=z/D,W=$[0]*(1-B)+ne[0]*B,J=$[1]*(1-B)+ne[1]*B;return[x+C*z+W*U,K,k+N*z+J*U,z,O?K:U*M,R,O]};if(O?r+=D:a+=D,g){const z=m==="hedge",U=z?.41:m==="wall"?1.44:1.03;if(me(0,D,z?.33:.135,0,U,4),me(0,D,z?.37:.175,U,U+.085,6),!z){const K=Math.max(1,Math.round((D-.5)/4.2));for(let B=0;B<=K;B++){const W=.25+(D-.5)*B/K;if(B&&D<1.05)break;me(W-.206,W+.206,.206,0,U+.24,5),me(W-.245,W+.245,.245,U+.24,U+.34,6)}continue}}const ve=j?.length?_s(j,D):null,Me=z=>{const U=m==="hedge",K=m==="fence",B=Math.min(1,v?z:1,y?D-z:1);if(!O){const P=ve?.depth(z)??0,H=b??R,q=Math.min(B,1-P),Y=.126+.144*q,fe=[te(z,(-R-.15)*M,.06),te(z,(-R-.15)*M,Y-.022),te(z,(-R-.127)*M,Y),te(z,(-R-.025)*M,Y),te(z,-R*M,.126+.124*q),te(z,H*M,.126+.124*B),te(z,H*M,.06)];if(P)for(const Q of fe)Q[6]=-P;return fe}const W=U?.94+.055*Math.sin((x+k+z)*1.7):1.31,J=U?R*(.81+.07*Math.sin(x+3*z+k)):R;if(K)return[te(z,0,0),te(z,0,W)];const E=g?.495:0,T=g?.294:R;return[te(z,-T,E),te(z,-J,W),te(z,J,W),te(z,T,E)]},V=[0];if(m==="hedge")for(let z=1.6;z<D-.25;z+=1.6)V.push(z);if(!O){const z=Math.min(1,D/2);v&&V.push(z),y&&D-z>V.at(-1)&&V.push(D-z)}if(ve){V.push(...ve.rows),V.sort((z,U)=>z-U);for(let z=V.length-1;z>0;z--)V[z]-V[z-1]<.001&&V.splice(z,1)}V.push(D);let ce=Me(0);S||ge(ce);for(const z of V.slice(1)){const U=Me(z);for(let K=1;K<U.length;K++)i(ce[K-1],ce[K],U[K],U[K-1]);ce=U}w||ge(ce)}const f=new ft;f.setAttribute("position",new Xe(n,3)),f.setAttribute("edge",new Xe(l,4)),s?Wn(f,s):f.computeVertexNormals();const d=new st(f,Tr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),d.receiveShadow=!0,d}const lt=.06,Io={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Gr={beach:lt+.001,estate:lt-.02,field:lt-.002,grass:lt,park:lt+.002,wood:lt+.004,water:lt+.006};function dn([e,t],s){let n=!1;for(let l=0,a=s.length-1;l<s.length;a=l++){const[r,c]=s[a],[i,o]=s[l];c>t!=o>t&&e<r+(i-r)*(t-c)/(o-c)&&(n=!n)}return n}function jt([e,t],s,n,l=!0){for(let a=l?0:1,r=l?s.length-1:0;a<s.length;r=a++){const[c,i]=s[r],o=s[a][0]-c,f=s[a][1]-i,d=Math.max(0,Math.min(1,((e-c)*o+(t-i)*f)/(o*o+f*f||1)));if((e-c-o*d)**2+(t-i-f*d)**2<n*n)return!0}return!1}function An(e,{points:t,holes:s},n){return jt(e,t,n)||dn(e,t)&&!s?.some(l=>l?.length>=3&&dn(e,l)&&!jt(e,l,n))}function Pn(e,t,s,n,l,a){if(!s.length)return;const r=new ft;r.setAttribute("position",new Xe(s,3)),r.setAttribute("color",new Xe(n,3)),r.computeVertexNormals();const c=new No({vertexColors:!0,roughness:l,side:_t}),i=new st(r,c);i.name=t,i.userData.siteBackdrop=i.userData.__noGtao=!0,i.receiveShadow=!0,e.add(i)}function Or(e){const t=e.filter(l=>l.kind==="park"&&l.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(l=>qt(l,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const n=l=>Math.round(l*1e6)/1e6;try{return To.union(...s.map(l=>l.map(a=>a.map(([r,c])=>[n(r),n(c)])))).map(([l,...a])=>({kind:"park",points:l,holes:a}))}catch{return t}}function Wr(e,t,s,n){const{rings:l}=e;if(!Zn(l[0],s,n,l.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,r=n/2+.4;try{return To.difference(l,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([i,...o])=>qt({points:i,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const ct=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*qr(e,t){const s=e.points.map(c=>c[0]),n=e.points.map(c=>c[1]),l=Math.max(...s),a=Math.max(...n),r=[];for(let c=Math.floor(Math.min(...s)/9)*9;c<=l;c+=9)for(let i=Math.floor(Math.min(...n)/9)*9;i<=a;i+=9){const o=c*487+i,f=[c+ct(o)*4-2,i+ct(o+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:o,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:o,p:f}}if(e.kind==="wood")yield*r.sort((c,i)=>ct(c.seed+31)-ct(i.seed+31));else if(e.kind==="estate"){for(const c of r)c.rank=Math.sqrt(c.d)+ct(c.seed+15)*83;yield*r.sort((c,i)=>c.rank-i.rank)}else yield*r.sort((c,i)=>c.d-i.d)}function Xr({data:e,edges:t=[],bearing:s=0,offset:n=[0,0],w:l,d:a,shore:r,level:c,continuous:i=!1}){const o=new It;if(o.name="현장 수면·녹지",o.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return o;const f=V=>gt(V,s,n),d=[],u=[],h=[],p=[],m=[],g=[],v=[],y=[],M=[],S=[],w=s*Math.PI/180,j=Math.cos(w),b=Math.sin(w),x=[],k=(e.full?.land||e.land||[]).filter(V=>V.kind==="water"&&V.points?.length),F=Or(e.land||[]).sort((V,ce)=>Be(V,n,!0)-Be(ce,n,!0)),A=(e.estates||[]).filter(V=>V.points.length<=512).sort((V,ce)=>Be(V,n,!0)-Be(ce,n,!0)).slice(0,20).map(V=>({...V,kind:"estate"}));for(const V of[...F,...(e.land||[]).filter(ce=>ce.kind!=="park"),...A]){if(r&&V.kind==="beach"||!Object.hasOwn(Io,V.kind)||!V.points?.length)continue;const ce=qt(V,f,2048);if(!ce)continue;const ge=V.kind==="water"&&V.ocean===!0,z=Wr(ce,ge?"ocean":V.kind,l,a);if(ge&&g.push(V),i&&V.kind==="wood"&&e.coverGrid?.some(W=>V.points.every(([J,E])=>J>=W.west-.01&&J<=W.east+.01&&E>=W.south-.01&&E<=W.north+.01))){z.length&&x.push(V);continue}if(!z.length)continue;const U=V.kind==="water",K=new Se(Io[V.kind]),B=Gr[V.kind];for(const{rings:W,faces:J}of z){const E=W.flat();for(const[T,P,H]of J)for(const q of[T,H,P]){const[Y,fe]=E[q];if(ge){p.push(Y,B,fe),m.push(n[0]-j*Y-b*fe,n[1]+b*Y-j*fe);continue}if(V.kind==="beach"){u.push(Y,B,fe),h.push(K.r,K.g,K.b);continue}U||d.push(n[0]-j*Y-b*fe,n[1]+b*Y-j*fe,V.kind==="estate"?-1:V.kind==="field"?2:V.kind==="wood"?1:0),(U?M:v).push(Y,B,fe),(U?S:y).push(K.r,K.g,K.b)}}(V.kind==="wood"||V.kind==="park"||V.kind==="estate")&&x.push(V)}const D=()=>{Pn(o,"지도 녹지",v,y,.96);const V=o.getObjectByName("지도 녹지");return V&&V.geometry.setAttribute("cover",new Xe(d,3)),oa(o,V)};if(Pn(o,"지도 수면",M,S,.34),u.length){Pn(o,"지도 해변",u,h,1);const V=o.children.at(-1).material;V.onBeforeCompile=ce=>{ce.vertexShader=`varying vec2 sandPoint;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ce.fragmentShader=`varying vec2 sandPoint;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const V=new ft;V.setAttribute("position",new Xe(p,3)),V.setAttribute("uv",new Xe(m,2));const ce=new st(V,Xa(o,g,r));ce.name="지도 바다 · 해안선",ce.userData.siteBackdrop=ce.userData.__noGtao=!0,o.add(ce)}if(!x.length)return D(),o;const C=new Set,N=Un(),R=Un(),O=e.full||e,X=t.map(V=>({points:[V.a,V.b],radius:V.width/2})),$=(e.buildings||[]).filter(V=>V.residential&&V.sign&&V.height>=18),ne=[...O.buildings||[],...e.extra||[]],te=(O.land||[]).filter(V=>V.points?.length);let me=0,ve=x.filter(V=>V.kind==="wood").length;for(const V of x){const ce=V.kind==="estate",ge=V.kind==="park",z=ge?48:96;let U=z;if(V.kind==="wood"&&(U=C.size+Math.ceil((z-C.size)/ve),ve--),!(C.size>=U))for(const{p:K,seed:B}of qr(V,n)){if(C.size>=U)break;const W=ge?1.68+ct(B+2)*1.2:ce?1.72+ct(B+2)*1.28:1.8+ct(B+2)*1.55;if(ce){if(me>=48)break;if(!$.some(T=>{const P=Be(T,K,!0);return P>16&&P<361})||te.some(T=>An(K,T,W)))continue}if(C.has(B)||!dn(K,V.points)||jt(K,V.points,W)||V.holes?.some(T=>dn(K,T)||jt(K,T,W))||k.some(T=>An(K,T,W))||ne.some(T=>An(K,T,W))||X.some(T=>jt(K,T.points,T.radius+(ce?W:.4),!1))||O.roads?.some(T=>jt(K,T.points,W+(T.width||5)/2+.5,!1)))continue;const[J,E]=f(K);if(!(Math.abs(J)<l/2+W+1&&Math.abs(E)<a/2+W+1)){if(C.add(B),ce){me++;const[T,P]=K,H=(q,Y)=>{const fe=T+Y*W*Math.cos(q),Q=P+Y*W*Math.sin(q),[_,L]=f([fe,Q]);v.push(_,lt-.008,L),y.push(.14,.21,.075),d.push(fe,Q,-2-Y)};for(let q=0;q<10;q++)H(0,0),H((q+1)*Math.PI/5,1),H(q*Math.PI/5,1)}Tn(ge||i&&!ce?N:R,J,E,W,B,s*Math.PI/180,V.kind==="wood",c?.(J,E)??0)}}}const Me=D();return Vn(o,"공원 조경 · 위치 추정",N,Me),Vn(o,"수림 표현 · 위치 추정",R,Me),o}function Hr({data:e,bearing:t=180,offset:s=[0,0],w:n,d:l,terrain:a,connected:r=!1,wake:c}){const i=Mi({terrain:a,data:e,bearing:t,offset:s,w:n,d:l,connected:r}),o=new It;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,l/2),o.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>gt(E,t,s),p=li(),m=[],g=Mr(c);let v=!1,y=!1;const M=[];function S(){if(g.show(v),y)for(const E of M)E.visible=!1}const w=i?.connected?Ha(e,a):null,{visual:j,junctions:b}=Ln(e),x=new Map,k=Rr(j,h,n,l,b,x),F=Yo(j,h,n,l,s,x),A=Xr({data:j,edges:F,bearing:t,offset:s,w:n,d:l,shore:w,level:i,continuous:!!i?.connected});if(o.add(A),i)for(const E of A.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&Wn(E.geometry,i);const D=new Map,C=[],N=new Map;function R(E){return D.has(E)||D.set(E,{pos:[],rgb:[],attr:[]}),D.get(E)}function O(E,T,P,H,q){for(const Y of[T,P,H])E.pos.push(Y[0],Y[1],Y[2]),E.attr.push(Y[3]||0,Y[4]||0,Y[5]||0,Y[6]||0);for(let Y=0;Y<3;Y++)E.rgb.push(q.r,q.g,q.b)}function X(E,T,P,H,q,Y){O(E,T,P,H,Y),O(E,H,q,T,Y)}let $=Sr,ne=0,te=0,me=0,ve=0,Me=0;const V=e.extra?[...e.buildings,...e.extra]:e.buildings,ce=i?.connected?e.distantBuildings:null;let ge=0;for(let E=0;E<V.length+(ce?.length||0);E++){const T=E>=V.length,P=T?ce[E-V.length]:V[E],H=qt(P,h);if(!H)continue;const{rings:q,faces:Y}=H;if(Zn(q[0],n,l,q.slice(1))){!T&&!P.size&&me++;continue}const fe=q[0].reduce(([ze,De],[Re,Ne])=>[ze+Re,De+Ne],[0,0]),Q=Math.min(T?650:400,Math.max(2,Number(P.height)||7)),_=R(T?"skyline":Math.round(Math.atan2(fe[0],fe[1])*12/Math.PI)),L=i?i(fe[0]/q[0].length,fe[1]/q[0].length):0,ee={mesh:{visible:!0},start:_.pos.length/3,rings:q,H:Q+L,base:L};(_.parts??=[]).push(ee),T||N.set(P,ee);const{kind:se,seed:Z,pitch:re,levels:ue,ux:le,uy:ie,shell:be,roof:ye,accent:xe,design:je,hall:Ae}=si(P.points,Q,P);ee.use=kr(P,Q,{kind:se,levels:ue,hall:Ae});const Pe=new Se(be),Ee=new Se(ye),Ce=Pe.clone().multiplyScalar(.68),He=q.flat(),Le=-le*d+ie*u,tt=-le*u-ie*d,it=ze=>{const[De,Re]=He[ze],Ne=De-He[0][0],Ue=Re-He[0][1];return[De,Q,Re,(Ne*Le+Ue*tt)/(se===4?.72:3.6),(-Ne*tt+Ue*Le)/5,se===4?-2:-1,Z]};for(const[ze,De,Re]of Y)O(_,it(ze),it(Re),it(De),Ee);const rt=!T&&P.residential&&Q>=18&&q.length===1&&$>0&&Cr({ring:q[0],H:Q,U:Le,V:tt,shell:Pe,roof:Ee,quad:(...ze)=>X(_,...ze),budget:$});if(rt&&($-=rt.quads),!T)for(const ze of q)m.push({pts:ze,H:Q,owner:ee});const ut=!T&&P.sign?ti(q[0],Le,tt):null;for(const ze of q)for(let De=0,Re=ze.length-1;De<ze.length;Re=De++){const[Ne,Ue]=ze[Re],[Oe,Ve]=[ze[De][0]-Ne,ze[De][1]-Ue],Fe=Math.hypot(Oe,Ve);if(Fe<1e-6)continue;const G=Ae>0&&!T&&ue===1&&ze===q[0]&&Oe*Le+Ve*tt<-.8*Ae,ae=G?2*Math.floor(Fe/re/2)+1:Math.max(1,Math.round(Fe/re)),oe=G?6+Math.min(.86,4.2/(Q-.23)):se+.1+.8*((Z+(De+1)*.61803398875)%1),ke=(pe,we,We)=>[Ne+pe*Oe,we,Ue+pe*Ve,pe*ae-(G?(ae-1)/2:0),we*ue/(T?Q:Q-.23),We,Z],he=(pe,we,We,nt)=>X(_,ke(0,pe,nt),ke(1,pe,nt),ke(1,we,nt),ke(0,we,nt),We);if(!T&&(P.levels||P.sign&&Q>=18)&&ze===q[0]){const pe=new Se(xe??7049602),we=new Se(10197902),We=fn(Fe);if(We<16&&(!P.housingFloors||Math.abs(Oe*Le+Ve*tt)<Fe*.4)){if(he(0,3,we,0),he(3,Q-.23,Pe,0),ut?.has(De)){const Te=o.children.length;g.add(o,ee,P.sign,Ne,Ue,Oe,Ve,Q,je),o.children.length>Te&&M.push(o.children[Te])}const qe=(Te,Ye)=>[Ne+Te*Oe-Ve*.04/Fe,Ye,Ue+Te*Ve+Oe*.04/Fe],Ie=je?.stripe??.24,$e=Q*(je?.rise??1)-.23,ot=(Te,Ye,Et,Qe,bt)=>X(_,qe(Te,Et),qe(Ye,Et),qe(Ye,Qe),qe(Te,Qe),bt);ot(.025,Ie,3,$e,pe),je&&(ot(Ie+.01,Ie+.027,3,Q-.23,Ce),ot(.86,.98,3,Math.min(.39*Q,15),pe),.13*Q>3&&ot(Ie+.027,.86,3,Math.min(.13*Q,5.5),we))}else if(We<6)he(0,Q-.23,Pe,Fe>=2.1?oe:0);else{const qe=Math.max(1,Math.round((Fe+1e-9)/12)),Ie=($e,ot,Te,Ye)=>[Ne+$e*Oe-Te*Ve/Fe,ot,Ue+$e*Ve+Te*Oe/Fe,$e*qe*3,ot*ue/(Q-.23),Ye,Z];for(let $e=0;$e<qe;$e++){const ot=$e/qe,Te=($e+1/3)/qe,Ye=($e+1)/qe,Et=(Qe,bt,eo,to,da,Xt)=>X(_,Ie(Qe,eo,bt,Xt),Ie(to,eo,bt,Xt),Ie(to,Q-.23,bt,Xt),Ie(Qe,Q-.23,bt,Xt),da);Et(ot,0,0,Te,pe,oe),Et(Te,.57,0,Ye,Pe,oe);for(const Qe of[Te,Ye])X(_,Ie(Qe,0,0,0),Ie(Qe,0,.57,0),Ie(Qe,Q-.23,.57,0),Ie(Qe,Q-.23,0,0),Ce);X(_,Ie(Te,Q-.23,0,0),Ie(Ye,Q-.23,0,0),Ie(Ye,Q-.23,.57,0),Ie(Te,Q-.23,.57,0),Ee)}}}else{const pe=P.residential&&Q>=18&&fn(Fe)<=16&&Math.abs(Oe*Le+Ve*tt)<.2*Fe;!T&&!pe&&Fe>2&&Q>=2.8&&Q<3.5&&ee.use!==an.other&&(!Ae||ee.use===an.house||ee.use===an.shop)&&(ee.low??=[]).push(_.pos.length/3),he(0,T?Q:Q-.23,Pe,!pe&&Fe>2&&(Q>=3.5||Ae>0&&!T)?oe:0)}T||(rt?he(Q-.23,Q+rt.rise,Pe,0):he(Q-.23,Q,Ce,0))}if(i){for(let ze=ee.start*3+1;ze<_.pos.length;ze+=3)_.pos[ze]+=L;for(const ze of q)for(let De=0;De<ze.length;De++){const[Re,Ne]=ze.at(De-1),[Ue,Oe]=ze[De],Ve=Math.ceil(Math.hypot(Ue-Re,Oe-Ne)/(T?16:6));let Fe=Re,G=Ne;for(let ae=1;ae<=Ve;ae++){const oe=ae/Ve,ke=Re+(Ue-Re)*oe,he=Ne+(Oe-Ne)*oe,pe=ki(i,Fe,G,ke,he)-.2;pe<L-.2&&X(_,[Fe,pe,G],[ke,pe,he],[ke,L,he],[Fe,L,G],Ce),Fe=ke,G=he}}}ee.end=_.pos.length/3,T?ge++:P.size?te++:ne++}const z=R("roads");for(const E of e.roads){if(E.bridge===!0)continue;const T=Math.max(.75,Math.min(20,E.width/2||2.5));let P;for(const H of E.points){const q=h(H);if(P&&In(P,q,n/2+T,l/2+T)){ve++;break}P=q}}for(const E of j.roads){const{paving:T,curb:P,margin:H}=p.startRoad(E,z.pos.length/3),q=E.points.map(h),Y=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){q.some((_,L)=>L&&In(q[L-1],_,n/2+Y,l/2+Y))&&Me++,Lr(q,Y,b.get(E),(..._)=>X(z,..._),m,T);continue}const fe=Jo(q,Y+H);let Q=0;for(let _=1;_<q.length;_++){const[L,ee]=q[_-1],[se,Z]=q[_],re=se-L,ue=Z-ee,le=Math.hypot(re,ue);if(le<.01)continue;const ie=(ye,xe,je,Ae=0,Pe=0)=>{const Ee=fe[_-1],Ce=fe[_],He=ue/le,Le=-re/le;return[L+re*ye+xe*((Ee?.[0]??He)*(1-ye)+(Ce?.[0]??He)*ye),je,ee+ue*ye+xe*((Ee?.[1]??Le)*(1-ye)+(Ce?.[1]??Le)*ye),xe,Q+le*ye,Ae,Pe]},be=E.roadClass==="path"?.106:.12;for(const[ye,xe,je]of[[Y+H,.087,P],[Y,be,T]]){const Ae=ye===Y?Y:0;for(const[Pe,Ee,Ce]of Ae?Zo(b.get(E),Q,le):[[0,1,0]])X(z,ie(Pe,ye,xe,Ae,Ce),ie(Pe,-ye,xe,Ae,Ce),ie(Ee,-ye,xe,Ae,Ce),ie(Ee,ye,xe,Ae,Ce),je);for(const Pe of _===1?[0,1]:[1]){if(fe[_-1+Pe])continue;const Ee=Ce=>[L+re*Pe+ye*Math.cos(Ce*Math.PI/6),xe-.009,ee+ue*Pe+ye*Math.sin(Ce*Math.PI/6)];for(let Ce=0;Ce<12;Ce++)O(z,ie(Pe,0,xe-.009),Ee(Ce),Ee(Ce+1),je)}}Q+=le}}if(k.length){p.startRoad({surface:"asphalt"},z.pos.length/3);const E=new Se(15329503);for(const[T,P,H,q]of k)X(z,T,P,H,q,E)}for(const[E,T]of D){if(!T.pos.length)continue;const P=new ft;if(P.setAttribute("position",new Xe(T.pos,3)),P.setAttribute("color",new Xe(T.rgb,3)),P.computeVertexNormals(),P.setAttribute("street",new Xe(T.attr,4)),E!=="roads"){const q=new Uint8Array(T.pos.length/3);for(const Y of T.parts){q.fill(Y.use,Y.start,Y.end);for(const fe of Y.low||[])q.fill(Y.use+10,fe,fe+6)}P.setAttribute("facadeUse",new Eo(q,1))}E==="roads"&&(p.bindRoads(P),i&&Wn(P,i));const H=new st(P,E==="roads"?p.road:p.wall);H.userData.siteBackdrop=!0,H.userData.__noGtao=!0,H.receiveShadow=!0,o.add(H),T.mesh=H,E==="skyline"&&(H.name="원경 건물"),E!=="roads"&&C.push({mesh:H,parts:T.parts,far:E==="skyline",outside:!1})}const U=Vr(F,h,i);U&&o.add(U);const K=[[0,0],[-n/2,-l/2],[n/2,-l/2],[-n/2,l/2],[n/2,l/2]],B=et-Math.max(Math.abs(s[0]),Math.abs(s[1]));let W;const J=ta(m,A.userData.treeShadows);if(J&&i){const E=J.mesh.geometry;J.mesh.geometry=Qn(E,i,!0),E.dispose()}return J&&o.add(J.mesh),{group:o,shore:w,count:ne,distantCount:ge,illustrated:te,omitted:me,cutRoads:ve,cutBridges:Me,walls:m,level:i,setAerial(E){p.setAerial(E),y=E===!0,S()},baseAt:(E,T,P)=>N.get(E)?.base??i?.(T,P)??0,displayed:E=>!!N.get(E)?.mesh?.visible,lighting(E){A.userData.applyWater?.(E),A.userData.applySeason?.(E),U?.material.userData.weather(E.weather),p.apply(E),v=E.night;const T=E.sun;J?.paint(E.weather,E.night,T?.dir?{dir:[-T.dir[0],T.dir[1],T.dir[2]]}:T,E.season)},update(E,T=!1){const P=n/2-E.position.x,H=E.position.z-l/2,q=E.position.y;if(!W||W.x!==P||W.z!==H||W.h!==q||W.walking!==T){W={x:P,h:q,z:H,walking:T};let Y=!1;for(const fe of C)if(fe.far){const Q=Math.max(Math.hypot(P,H),Math.hypot(n,l)/2)>=B;(Q||fe.outside)&&Fo(fe,K,P,q,H,T),fe.outside=Q}else Fo(fe,K,P,q,H,T)&&(Y=!0);Y&&J?.refresh()}S()},dispose(){o.removeFromParent(),J?.dispose(),A.removeFromParent();for(const E of A.children)E.geometry.dispose(),E.material.dispose();for(const E of o.children)E.geometry.dispose();U?.material.dispose(),g.dispose(),p.dispose(),w?.dispose()}}}function Kr(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,n=t.sun;if(s.alt!==n.alt||s.az!==n.az||!s.dir||!n.dir||s.dir.length!==n.dir.length||s.dir.some((a,r)=>a!==n.dir[r]))return!1;const l=Object.keys(e);return l.length===Object.keys(t).length&&l.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function fl(e,t,s,n){const{scene:l,camera:a,w:r,d:c}=e;let i,o,f,d,u,h;const p=l.children.find(C=>C.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=l.children.filter(C=>C.userData.yardStripe),v=new Set,y={value:null},M=[-.55,.64,.53],S=m?fr(e,p,n):null;let w=null,j=null;function b(){if(!(!o?.group.visible||!h))return p?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-c/2)}function x(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),i?.apply(null),d&&(d.visible=!1),o&&(o.group.visible=!1);for(const C of v)C.visible=!0;v.clear()}}function F(){if(f){if(o){o.group.visible=!0;for(const C of g)C.visible&&(v.add(C),C.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f)}if(d&&(d.visible=!0),i.apply({...f,mapped:!!o}),y.value=f.sun?.dir||M,o?.level&&!h&&(h=zi(l,o.level,{...f,w:r,d:c,groundSun:y,grain:i.grain,shore:o.shore})),h){const C=o.level,N=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:r/2,cz:c/2,radius:N,height(R,O){const X=r/2-R,$=O-c/2,ne=N/Math.max(N,Math.hypot(X,$));return C(X*ne,$*ne)}}}u.apply(f),h?S?.show(f,o,C=>{const N={...f,sun:C};t.siteSun=C?.alt>0?C:null,s(t.siteSun?"현장":"기본"),o.lighting(N),i.relight(),y.value=C?.dir||M}):S?.dispose(),n()}}function A(C,N=!1){if(N&&Kr(f,C)||!C&&!f)return;if(k(),(!C?.data||f?.data!==C.data||f?.terrain!==C.terrain||f?.bearing!==C.bearing||f?.offset!==C.offset)&&(o?.dispose(),o=null),(!d||!C||f?.terrain!==C.terrain||f?.offset!==C.offset||f?.bearing!==C.bearing||f?.data!==C.data||f?.season!==C.season||f?.weather!==C.weather||f?.night!==C.night)&&(d?.dispose(),d=null),f=t.siteContext=C,!f){S?.dispose(),s("기본");return}try{i??=yr(e),u??=Ta(e),C.data&&!o&&(o=Hr({...C,w:r,d:c,connected:m,wake:n}),l.add(o.group)),C.terrain&&!d&&(d=Ka({...C,w:r,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),d&&l.add(d)),t.siteSun=C.sun?.alt>0?C.sun:null,s(t.siteSun?"현장":"기본"),F()}catch(O){throw k(),S?.dispose(),d?.dispose(),d=null,o?.dispose(),o=null,f=t.siteContext=null,s("기본"),O}}function D(){k(),S?.dispose(),d?.dispose(),d=null,i?.dispose(),o?.dispose(),u?.dispose(),u=null,o=null,i=null,f=null}return t.siteContext&&A(t.siteContext),{beforeFrame(C){return j=C,n(),()=>{j===C&&(j=null)}},apply:A,suspend:k,resume:F,dispose:D,active:()=>!!f,clearOrbit(){const C=b();C&&Number.isFinite(C.minimum)&&(a.position.y=Math.max(a.position.y,C.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(C,N)=>!!o?.group.visible&&is(e,t,C,N,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const C=j;if(C&&(j=null,C(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const N=w&&a.near===w.near?w.base:a.near,R=a.position.y-(b()?.ground??0),O=Math.max(N,Math.min(12,R/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),w={base:N,near:O})}else x();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&es(e.renderer.domElement,a,f.bearing),ss(e,f,o,t.fp?.on||t.fp?.trans),!!i.update()||!!C}}}const tn=(e,t,s)=>Math.max(t,Math.min(s,e));function $r({data:e,bearing:t=180,offset:s=[0,0]},n,l,a){const r=b=>gt(b,t,s),c=[];for(const b of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Va(b,r);if(!x||Zn(x[0],n,l,x.slice(1)))continue;const k=Math.sqrt(Be(b,s,!0)),F=tn(b.height||5,2,400);let A=0,D=0;for(const C of x[0])A+=C[0],D+=C[1];c.push({distance:k,height:F,angle:Math.atan2(A,D)})}c.sort((b,x)=>b.distance-x.distance);const i=e.roads.map(b=>Math.sqrt(Be(b,s,!1))).sort((b,x)=>b-x),o=Math.max(n,l),f=c.slice(0,4),d=Math.max(0,...f.map(b=>b.height)),u=f[0]?.distance||0,h=i.length?Math.min(i[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let b=0;b<12;b++){const x=Math.PI-.58+b*Math.PI/6;let k=0;for(const F of f){const A=Math.cos(x-F.angle);k+=(A>.65?-3:-A)/(1+F.distance/50)}k>g&&(g=k,m=x)}const v=pn({data:e,bearing:t,offset:s},n,l).filter(b=>b.kind!=="road"&&b.distance<100),y=v.filter((b,x)=>v.findIndex(k=>k.name===b.name)===x).slice(0,3);let M=p;if(y.length){let b=0,x=0;for(const k of y){const F=k.height>20?1.85:1;b+=F*k.x/k.distance,x+=F*k.z/k.distance,M=Math.max(M,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(b,x)>.45&&(m=Math.atan2(-b,-x))}const S=y.length&&e.extra?.length?1.06:tn(.84+d*.002,.84,1.04),w=a>=1.8,j=Math.max(M*2/tn(a,.42,1.22),Math.hypot(n,l)*(w?1.85:1.55)/tn(a,.42,1));return{rx:S,ry:m,span:j,vx9:w?-.15:0,vy9:w?.087:0}}function ul(e,t,s,n,l){if(!e?.data)return!1;const{rx:a,ry:r,span:c,vx9:i,vy9:o}=$r(e,t,s,n.aspect),f={rx:a,ry:-r,zoom:.88,dk9:1,vx9:i,vy9:o};if(!l(f))return!1;const u=2*(Math.hypot(n.position.x-t/2,n.position.z-s/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return l({...f,dk9:Math.max(1.5,c/u)})}export{cl as Controls,ul as moveOverview,fl as siteView};
