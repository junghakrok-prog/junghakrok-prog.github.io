const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as de,bT as Vt,j as I,cD as _n,cF as pa,r as ma,_ as ga}from"./index-CFyC9V6I.js";import{V as Ge,I as Dn,D as At,y as mt,L as gt,B as ct,F as He,ay as ht,x as Pt,M as it,f as ze,az as Ro,m as Hn,t as No,r as jt,s as Bo,R as Ot,aA as Lo,ah as Ft,b as Gt,J as _t,X as In,aw as xa,ao as kt,ap as Kn,aB as va,n as mn,k as ba,aC as ya,S as Wt,a9 as To,W as wa,ar as no,aD as Ma,aE as oo,C as ka,aF as Sa,T as za,a5 as Uo,aG as ja,a2 as Ca,aH as Aa}from"./vendor-three-BsLS6JRJ.js";import{n as gn,f as Pa,s as Rt,l as ao,t as Yn,a as zt,i as Vo}from"./siteSources-retry-D-VqEXiZ.js";import{bL as Fa,bM as Ht,bN as _a,bO as vn,bP as Da,bQ as Ia,bR as Go,bS as Oo,bT as Ea,bU as Ra,bV as Na,bW as Ba,bX as Wo,bY as so,bZ as La,b_ as io,b$ as Ta,c0 as Ua,c1 as Va,c2 as Ga,c3 as Oa,c4 as $n,c5 as Le,c6 as tt,c7 as pt,c8 as Wa,c9 as ro,ca as En,cb as Zn,cc as qa,cd as Xa}from"./usePreviewWarm-DLtfcfAx.js";import{l as bn,a as Ha,b as Ka,h as qo,s as Ya,c as $a,d as qt,e as Za,m as Ja,t as Qa}from"./siteEnvironment-retry-CSOI685F.js";import{b as lo}from"./siteLocator-retry-iJ77O9nB.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-dBF93nVO.js";function es(e,t,s){const n=e*Math.PI/180,i=Math.sin(n),a=Math.cos(n);return Math.atan2(-i*t-a*s,a*t-i*s)*180/Math.PI}const ln=new WeakMap;function Xo(e,t){e.style.setProperty("--north",t+"deg")}function ts(e,t){const s=ln.get(e)||{};return s.node=t,ln.set(e,s),s.angle!=null&&Xo(t,s.angle),()=>{s.node===t&&(s.node=null)}}function ns(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const n=t.matrixWorld.elements,i=Math.round(es(s,n[0],n[2])*10)/10;let a=ln.get(e);a||ln.set(e,a={}),i!==a.angle&&(a.angle=i,a.node&&Xo(a.node,i))}const on=new WeakMap;function os(e,t){const s={host:t};return on.set(e,s),()=>{on.get(e)===s&&on.delete(e)}}function as(e,t,s,n){const i=new Set,a=[];for(const l of e){const{x:c,y:r,name:o,half:f}=l,d=o.replace(/\s+/gu,"").toLowerCase();if(!(i.has(d)||c<f+5||c>t-f-5||r<32||r>s-6)&&!n.some(([u,h,p,m])=>c+f>u&&c-f<p&&r>h&&r-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(r-u.y)<34)&&(a.push(l),i.add(d),a.length===5))break}return a}function ss([e,t,s],[n,i,a],l){const c=n-e,r=a-s;if(i<.75*Math.hypot(c,r))return!0;for(const{pts:o,H:f,owner:d}of l){const u=d?.H??f;if(u<=Math.min(t,i)||!d?.mesh?.visible)continue;let[h,p]=o.at(-1);for(const[m,g]of o){const v=m-h,y=g-p,M=c*y-r*v;if(Math.abs(M)>1e-8){const S=((h-e)*y-(p-s)*v)/M;if(S>0&&S<1&&t+S*(i-t)<u){const w=((h-e)*r-(p-s)*c)/M;if(w>=0&&w<=1)return!0}}h=m,p=g}}return!1}function is(e,t,s){const[n,i,a,l]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[n-4,i-4,a+4,l+4]}function rs({renderer:e,camera:t,w:s,d:n},i,a,l){const c=e.domElement,r=on.get(c);if(!r)return;const{host:o}=r;if(!a?.group.visible||l){o.hidden=!0;return}o.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(r.signature===f&&r.layout===a&&r.width===c.width&&r.height===c.height)return;r.layout!==a&&(r.places=gn(i,s,n)),Object.assign(r,{layout:a,signature:f,width:c.width,height:c.height});const d=o.clientWidth,u=o.clientHeight;if(!(d>0&&u>0))return;const h=o.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...o.children],y=new Ge(s/2,2,n/2).project(t),M=(y.x+1)*d/2,S=(1-y.y)*u/2,w=[[M-22/m,S-20/m,M+22/m,S+18/m]],j=o.parentElement.querySelector(".ns-stamp");j&&w.push([j.offsetLeft-6,j.offsetTop-5,d,u]),w.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const b=w.map(A=>A.map(D=>D*m)),x=o.parentElement.parentElement;for(const A of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=A.getBoundingClientRect();D.width&&D.height&&b.push(is(h,D,p))}const k=[s/2-t.position.x,t.position.y,t.position.z-n/2];for(const A of r.places){const D=a.baseAt?.(A.block,A.x,A.z)??0;if(A.kind==="road"&&ss([A.x,D+1,A.z],k,a.walls)||A.block&&!a.displayed(A.block))continue;const C=v.find(N=>N.dataset.place===A.name);if(C)for(const[N,R]of[[A.x,A.z],...A.near?[A.near]:[]])for(const W of A.height>12?[A.height+1,A.height*.53,A.height*.23]:[A.height+(A.kind==="park"?4:1)]){const X=new Ge(s/2-N,W+D,n/2+R).project(t);if(X.z>1||X.z<-1)continue;const Y=(1+X.x)*d/2,oe=(1-X.y)*u/2;g.push({...A,node:C,x:Y*m,y:oe*m,half:C.offsetWidth*m/2})}}const F=as(g,d*m,u*m,b);for(const A of v){const D=F.find(C=>C.node===A);A.style.visibility=D?"visible":"hidden",D&&(A.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function ls({camera:e,renderer:t,w:s,d:n,h:i,scene:a,canApproach:l},c,r,o,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||i||4,g=new Ge;let v=1/0,y=-1/0,M=1/0,S=-1/0;for(const b of[0,s])for(const x of[0,m])for(const k of[0,n]){if(g.set(b,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+h*(1+(f?g.y:g.x))/2,A=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,F),y=Math.max(y,F),M=Math.min(M,A),S=Math.max(S,A)}if(y-v>h*.46||S-M>p*.46)return!1;const w=(r-(v+y)/2)/Math.max(22,(y-v)*.55),j=(o-(M+S)/2)/Math.max(22,(S-M)*.55);return w*w+j*j<=1&&l?.(r,o)!==!1}function cs(e,t,s){let n;const i=()=>{n=null};function a(o){if(i(),!o.isPrimary||o.button!==0||o.altKey||o.ctrlKey||o.metaKey||o.shiftKey)return;const f=t();!f||o.target!==f.element||!f.site.onBuilding(o.clientX,o.clientY)||(n={ctrl:f,id:o.pointerId,x:o.clientX,y:o.clientY,time:o.timeStamp})}function l(o){n&&(n.id!==o.pointerId||Math.hypot(o.clientX-n.x,o.clientY-n.y)>4)&&i()}function c(o){l(o);const f=n;if(i(),!f||!o.isPrimary||o.button!==0||o.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&o.target===d.element&&d.site.onBuilding(o.clientX,o.clientY)&&s(d)&&d.site.finishBuildingTap()}const r={pointerdown:a,pointermove:l,pointerup:c,pointercancel:i,wheel:i,blur:o=>{o.target===e&&i()},resize:i};for(const[o,f]of Object.entries(r))e.addEventListener(o,f,{capture:!0,passive:!0});return()=>{i();for(const[o,f]of Object.entries(r))e.removeEventListener(o,f,!0)}}const fs={spring:"04",summer:"07",autumn:"10",winter:"01"},us=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function vt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:n,season:i,day:a,bearing:l,forecast:c}=e,r=i==="now"?s.slice(0,10):s.slice(0,5)+fs[i]+"-15",o=a==="now"?s.slice(11,16):a,f=u=>Fa({...n,date:r,time:u,bearing:l});let d=f(o>"17:00"?"17:00":o);return d&&d.alt<=0&&o<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:i==="now"?us(+r.slice(5,7)):i,weather:c?.weather||e.weather}}function ds(e,t,s,n=globalThis){let i=!1,a,l,c;const r=()=>{i||(i=!0,a?.(),l!==void 0&&n.clearTimeout(l),t=s=a=l=c=null)},o=f=>{if(i)return;const d=s;r(),d(f)};return e.then(f=>{if(i)return;const d=t();if(!f.detail||!d?.beforeFrame||n.document?.hidden)return o(f);c=f,f.detail.then(u=>{i||o({...c,...u,detail:null})}),a=d.beforeFrame(()=>o(c)),l=n.setTimeout(()=>o(c),100)}),r}const hs={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function ps(e,t,s,n,i){const a=e[t-1],l=e[t];let c=a[0]+s*(l[0]-a[0]),r=a[1]+s*(l[1]-a[1]),o=0;for(let f=i>0?t:t-1;f>=0&&f<e.length&&o<n;f+=i){const[d,u]=e[f],h=Math.hypot(d-c,u-r);if(!h)continue;const p=Math.min(n-o,h);c+=(d-c)*p/h,r+=(u-r)*p/h,o+=p}return{x:c,y:r,length:o}}function ms({road:e,index:t,along:s,len:n},i){if(typeof i?.elevation!="function"||e.bridge)return;const a=p=>ps(e.points,t,s/n,50,p),l=a(-1),c=a(1),r=l.length+c.length,o=c.x-l.x,f=c.y-l.y;if(r+1e-9<Math.max(50,(i.resolution||30)*1.6)||Math.hypot(o,f)<.9*r)return;const d=i.elevation(c.x,c.y)-i.elevation(l.x,l.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,r*.035))return;const u=Math.atan2(o*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function gs(e,t,s){const n=Pa(e,t);if(!n)return"";const i=n.road,a=i.width>0?"폭 "+(i.estimated?"약 ":"")+Math.round(i.width*10)/10+"m":"";return["인접 도로",hs[i.surface],i.lanes&&i.lanes+"차로",a,ms(n,s)].filter(Boolean).join(" · ")}const xs={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},cn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},$e=[0,0];function fn(e,t){return I.jsxs(I.Fragment,{children:[e&&I.jsxs("span",{children:[I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&I.jsxs("span",{children:[I.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",I.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function vs({tiles:e,canvas:t}){const[s,n]=de.useState(!1);return de.useEffect(()=>{if(s)return;let i;const a=t.parentElement;function l(o){(o.target===t||o.target.closest?.(".ns-compass"))&&n(!0)}function c(){clearTimeout(i),document.hidden||(i=setTimeout(()=>n(!0),5200))}c(),document.addEventListener("visibilitychange",c);const r=["pointerdown","wheel","click"];for(const o of r)a?.addEventListener(o,l,{capture:!0,passive:!0});return()=>{clearTimeout(i),document.removeEventListener("visibilitychange",c);for(const o of r)a?.removeEventListener(o,l,!0)}},[t,s]),I.jsxs("div",{className:"ns-attribution",children:[e&&I.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),I.jsx("a",{className:s?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function bs({shown:e,children:t,overlap:s,canvas:n}){const[i,a]=de.useState(!1);de.useEffect(()=>{const o=()=>a(n?.dataset.aerial==="active");return o(),n?.addEventListener("neo-aerial",o),()=>n?.removeEventListener("neo-aerial",o)},[n]);const l=de.useRef(null);Vt.useLayoutEffect(()=>{const o=l.current.closest(".ns-stamp"),f=o.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;o.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[n]),de.useEffect(()=>{function o(f){const d=l.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",o,!0),document.addEventListener("keydown",o,!0),()=>{document.removeEventListener("pointerdown",o,!0),document.removeEventListener("keydown",o,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),r=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return I.jsxs("div",{className:"ns-origin",children:[i&&I.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&I.jsx(vs,{canvas:n,tiles:c},e.pin?.latitude+","+e.pin?.longitude),I.jsxs("details",{ref:l,className:s?"ns-attention":void 0,children:[I.jsx("summary",{"aria-label":r,title:r,children:"©"}),I.jsxs("div",{className:"ns-sources",children:[I.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+cn[e.forecast.weather]:cn[e.weather]+" 예시"]}),t,I.jsx("strong",{children:"자료 출처"}),I.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(o=>o.registryHeight||!o.official&&(o.floors||o.levels)))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(o=>o.levels||o.registryHeight))&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(o=>o.housing)||e.data?.buildings.some(o=>o.housingFloors))&&I.jsxs("span",{children:[I.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",I.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",I.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&I.jsxs("span",{children:[I.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",I.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&I.jsxs(I.Fragment,{children:[" · ",I.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&I.jsx(Wo,{}),e.osm&&!c&&I.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),fn(c,e.forecast),e.terrain?.partial&&I.jsx("span",{children:"지형 일부 누락"}),e.terrain&&I.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function ys({canvas:e,action:t,onPress:s}){const n=de.useRef(null),[i,a]=de.useState(null);return Vt.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(l.querySelector(".ns-dial-slot"));c();const r=new MutationObserver(c);return r.observe(l,{subtree:!0,childList:!0}),()=>r.disconnect()},[e]),Vt.useLayoutEffect(()=>i?ts(e,n.current):void 0,[e,i]),i&&_n.createPortal(I.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:n,onPointerDown:l=>l.stopPropagation(),onClick:s,children:I.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,c)=>I.jsx("b",{style:{"--turn":c*90+"deg"},children:I.jsx("i",{children:l})},l)),I.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[I.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),I.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),i)}function ws({canvas:e,state:t,dimensions:s}){const n=de.useRef(null);Vt.useLayoutEffect(()=>os(e,n.current),[e,t,s]);const i=gn(t,...s);return I.jsx("div",{className:"ns-places",ref:n,children:i.filter((a,l)=>i.findIndex(c=>c.name===a.name)===l).map(a=>I.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&I.jsx("small",{children:a.range})]},a.name))})}function Ms({data:e,offset:t,setOffset:s,bearing:n,dimensions:i,addressPin:a}){const[l,c]=i,r=de.useMemo(()=>Go(e,n,t,l,c),[e,n,t,l,c]),o=de.useMemo(()=>Oo(e,a,t),[e,a,t]),f=Ga(e),d=e.roads.filter(y=>y.bridge),[u,h]=de.useState(null),p=Oa(e,n,t,l,c),m=y=>y.map(([M,S])=>M+","+-S).join(" "),g=de.useRef(null),v=y=>{const M=new DOMPoint(y.clientX,y.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(M.x),-Math.round(M.y)];if($n(e,S))return h(e);h(null),s(S)};return I.jsxs(I.Fragment,{children:[I.jsxs("div",{className:"ns-plan",children:[I.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:y,east:M,north:S,south:w},j)=>I.jsx("rect",{x:y,y:-S,width:M-y,height:S-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((y,M)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:y.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+M)),e.roads.map((y,M)=>!y.bridge&&I.jsx("polyline",{points:m(y.points),strokeWidth:y.width,strokeLinecap:"round",fill:"none",stroke:"white"},M)),d.length>0&&I.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((y,M)=>I.jsx("polyline",{points:m(y.points),strokeWidth:y.width+1.8,stroke:lo.edge},"edge"+M)),d.map((y,M)=>I.jsx("polyline",{"data-bridge":"",points:m(y.points),strokeWidth:y.width,stroke:lo.deck},"deck"+M))]}),e.buildings.map((y,M)=>I.jsx("path",{d:[y.points,...y.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},M)),I.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+n+")",children:[I.jsx("rect",{x:-l/2,y:-c/2,width:l,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),I.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),I.jsx("circle",{r:"2",fill:"white"})]}),I.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[I.jsx("text",{x:"110",y:"-69",children:"↑ N"}),I.jsx("text",{x:"-120",y:"70",children:"50 m"}),I.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),I.jsx("div",{className:"ns-credit",children:fn(!0,!1)})]}),(r.building||r.road||r.bridge)&&I.jsxs("div",{className:"ns-notice",role:"status",children:[r.road?"도로와 겹칠 수 있습니다. ":"",r.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",r.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),o&&!r.building&&!r.road&&!r.bridge&&e.buildings.length>0&&I.jsxs("div",{className:"ns-notice",role:"status",children:[o.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+o.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),I.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&I.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&I.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),I.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),I.jsxs("div",{className:"nr-row",children:[I.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),I.jsx("button",{type:"button",onClick:()=>{h(null),s($e)},children:"중심 복원"})]})]})}function il({onSiteRegion:e,commit:t,beginScene:s,records:n,setRecords:i,api:a,active:l,hidden:c,close:r,clearRef:o,onLight:f,photoMode:d}){const[u,h]=de.useState(""),[p,m]=de.useState([]),[g,v]=de.useState(Ht),y=!!g.city&&!u.trim(),M=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=de.useRef(null);de.useEffect(()=>()=>S.current?.abort(),[l,n]);const[w,j]=de.useState(null),[b,x]=de.useState(null),[k,F]=de.useState($e),[A,D]=de.useState(null),C=de.useMemo(()=>_a(b,k),[b,k]),[N,R]=de.useState("now"),[W,X]=de.useState("now"),[Y,oe]=de.useState("clear"),[te,me]=de.useState(null),[xe,ve]=de.useState(!0),V=de.useMemo(()=>Rt(C,k,te),[C,k,te]),ce=V??te??180,ge=de.useMemo(()=>gs(C,k,w),[C,k,w]),[z,T]=de.useState(null),[K,B]=de.useState(""),[O,J]=de.useState(""),[E,U]=de.useState(null),[P,H]=de.useState(null),[q,$]=de.useState(null),fe=de.useRef(null),Q=de.useRef(null),_=de.useRef(null),[L,ee]=de.useState(!1);Vt.useImperativeHandle(t,()=>Ae);function se(G,ne=P){const ae=G.read();G.overview(ne)&&(_.current||(_.current=ae),ee(!0))}function Z(G){return!_.current||!G?.move(_.current)?!1:(_.current=null,ee(!1),!0)}de.useEffect(()=>{if(!(!L||c||d||!P?.data))return cs(window,()=>a.current?.review,Z)},[a,L,c,d,P?.data]);const re=()=>a.current?.review,ue=vn.address||!!n,le=()=>{S.current?.abort(),fe.current?.abort(),fe.current=null,J("")};function ie(){Z(re()),le(),H(null),$(null),re()?.site.apply(null)}de.useEffect(()=>{if(!P?.data)return;const G=a.current?.review?.element;if(!G)return;const ne=()=>{const ae=a.current?.review;ae?.element===G&&$(ae.site.summary())};return G.addEventListener("neo-site-layout",ne),ne(),()=>G.removeEventListener("neo-site-layout",ne)},[a,P?.data]),de.useEffect(()=>{o.current=ie}),de.useEffect(()=>{d&&Z(a.current?.review)},[a,d]),de.useEffect(()=>()=>{o.current=null,fe.current?.abort()},[o]);function we(G){pe(),h(G),S.current=La(G,g,n,ne=>{!ne[0].exact&&(!ne[0].regional||ne[0].lot)&&m(ne)})}function pe(){ie(),me(null),D(null),m([]),x(null),j(null),F($e),T(null),B("")}function ye(G){pe(),D(G),g.province||h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6))}async function Se(G,ne){le();const ae=new AbortController;fe.current=ae,J(G),B("");try{const Me=await ne(ae.signal);ae.signal.aborted||Me()}catch(Me){ae.signal.aborted||B(Me instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Me.message||"지금은 불러올 수 없습니다.")}finally{fe.current===ae&&le()}}async function Ae(G,ne,ae,Me,he,ke){s?.();const be={...G,bearing:Rt(G.data)??180,season:"now",day:"now",offset:$e,weather:"clear"},qe=await Da(re,he,Ve=>Ve.site.apply(vt(be)));if(he.aborted||!qe)return;const{pin:Xe,regional:Ee}=be;(be.data?.extra?.length||be.data?.places?.length&&gn(be,...qe.dimensions).some(Ve=>Ve.kind!=="road"&&Ve.distance<100))&&se(qe,be),ke&&e?.(ke),v(ae),me(null),F($e),h(ae.province?Me:ne||Xe.latitude.toFixed(6)+", "+Xe.longitude.toFixed(6)),D({...Xe,addressPin:be.addressPin,regional:Ee,osm:be.osm,officialAddress:be.officialAddress}),ve(!Ee),x(be.data),j(be.terrain),T(be.forecast),H(be),$(qe.site.summary()),f(qe.light()),B(Ee?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":be.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":be.data?!be.detail&&!be.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Fe(){if(pe(),v(Ht),h(""),!navigator.geolocation)return B("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");Se("위치 확인 중",async()=>{const G=await new Promise((Me,he)=>navigator.geolocation.getCurrentPosition(Me,()=>he(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ne=io(G.coords.latitude+", "+G.coords.longitude);if(!ne)throw new Error("국내 위치만 지원합니다.");const ae=Ta(ne,G.coords.accuracy);return()=>{ae.exact?(D(ae),h(ne.latitude+", "+ne.longitude)):m([ae]),B(ae.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ie(G){const ne=G||u;Q.current?.querySelector('input[type="search"]')?.blur();const ae=!g.province&&io(ne,{allowCenter:!1});if(ae)return ye(ae);pe(),Se("주소 찾는 중",async Me=>{const he=await Ua(ne,Me,n,g),[ke]=he;if(he.length===1&&!ke.confirmPlace&&!ke.regional&&!ke.missingRoads?.length&&(ke.source!=="Esri_KR"||ke.singleBuilding)){const be=await bn(ke,Me,N==="now"&&W==="now"&&Y==="clear",!0,!0);return()=>{D(ke),x(be.data),ve(!0),j(be.terrain),T(be.forecast),ot({...be,offset:$e,bearing:Rt(be.data)??180,season:N,day:W,weather:Y})}}return()=>{m(he),he.length?he[0].warning&&!(he[0].lot&&he[0].verifyOnMap)?B(he[0].warning):he[0].regional&&!y&&B("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):B("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Ce(G){U(null),Se("현장 이동 중",async ne=>{const ae=await bn(G,ne,N==="now"&&W==="now"&&Y==="clear",!0,!0);return()=>{D(G),ve(!0),F($e),x(ae.data),j(ae.terrain),T(ae.forecast),v(Ht),m([]),h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6)),ot({...ae,offset:$e,bearing:te??Rt(ae.data)??180,season:N,day:W,weather:Y})}})}function Ke(){Se("주변 지도 읽는 중",async G=>{const[ne,ae]=await Promise.allSettled([Ha(A,G),Ka(A,{signal:G})]);if(ne.status==="rejected")throw ne.reason;const Me=ne.value,he=[];return Va(Me)?(ae.status==="rejected"&&he.push("먼 지형은 불러오지 못했습니다."),()=>{x(Me),j(ae.value||null),ve(!0),F($e),k!==$e&&T(null),B(he.join(" "))}):()=>B(Me.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Ne=A&&Ia(A,k);function nt(){ie(),T(null),Se("예보 확인 중",async G=>{const ne=await ao(Ne,{signal:G,accepted:!0});return()=>{T(ne),X("now"),R("now")}})}de.useEffect(()=>{l||le()},[l]);function Dt(){if(!A&&(u.trim()||g.province||p.length)){if(!p.length)return Ie();const ne=Q.current?.querySelector(".ns-options");ne?.scrollIntoView({block:"nearest"}),ne?.querySelector("button")?.focus({preventScroll:!0});return}if(A&&!b&&!z&&!P)return Se("선택한 현장 불러오는 중",async ne=>{const ae=await bn(A,ne,A.regional||N==="now"&&W==="now"&&Y==="clear",!1,!0);return()=>{x(ae.data),ve(!A.regional),j(ae.terrain),T(ae.forecast),ot({...ae,osm:ae.osm||A.osm,offset:$e,bearing:Rt(ae.data,$e,te)??te??180,season:N,day:W,weather:Y})}});if(z&&z.expiresAt<=Date.now())return T(null),B("예보가 만료되었습니다. 다시 조회해 주세요.");const G={officialAddress:A?.officialAddress||A?.source==="Esri_KR",addressPin:so(A),regional:!!A?.regional,osm:A?.osm||A?.source==="OpenStreetMap",pin:Ne||{latitude:36.8,longitude:127},bearing:ce,season:N,day:W,weather:Y,data:xe?C:null,terrain:xe?w:null,offset:k,forecast:z};P?.detail&&G.data&&P.data===G.data&&P.offset===G.offset&&P.pin?.latitude===G.pin.latitude&&P.pin?.longitude===G.pin.longitude&&P.forecast===G.forecast&&P.terrain===G.terrain&&P.season===G.season&&P.day===G.day&&P.weather===G.weather&&(G.detail=P.detail),ot(G)}function ot(G){const ne=re();if(!ne)return B("3D 화면을 준비 중입니다.");try{const ae=vt(G);ne.site.apply(ae),G.data&&(!P?.data||L&&(G.data!==P.data||G.offset!==P.offset||G.bearing!==P.bearing))&&se(ne,G),G.data||Z(ne),H(G),$(ne.site.summary()),f(ne.light()),G.detail&&fe.current&&(fe.current=null,J("")),r()}catch{ie(),B("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}de.useEffect(()=>{if(!P?.detail||l)return;let G=!1;const ne=ds(P.detail,()=>a.current?.review?.site,({forecast:ae,terrain:Me,data:he=P.data,detail:ke=null})=>{if(G||!a.current?.review)return;const be={...P,detail:ke,forecast:ae,terrain:Me,data:he};try{a.current.review.site.apply(vt(be),!0),he!==P.data&&(x(he),$(a.current.review.site.summary())),T(ae),j(Me),H(be),ke||B(ae?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const qe={...P,detail:ke};a.current.review.site.apply(vt(qe)),H(qe),B(ke?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{G=!0,ne()}},[a,P,l]),de.useEffect(()=>{if(!P)return;const G=new AbortController;let ne=!1;async function ae(){if(!(document.hidden||ne||G.signal.aborted)){ne=!0;try{let he=P;if(P.forecast)try{const ke=await ao(P.pin,{signal:G.signal,accepted:!0});if(G.signal.aborted)return;(ke.time!==P.forecast.time||ke.expiresAt!==P.forecast.expiresAt)&&(he={...P,forecast:ke},H(he),T(be=>be===P.forecast?ke:be))}catch{if(G.signal.aborted)return;if(T(null),P.data){const ke={...P,forecast:null};a.current?.review?.site.apply(vt(ke)),H(ke),B("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Z(a.current?.review),H(null),a.current?.review?.site.apply(null),B("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(he.day==="now"||he!==P)&&a.current?.review?.site.apply(vt(he),!0)}catch{Z(a.current?.review),H(null),B("현장을 다시 적용해 주세요.")}finally{ne=!1}}}const Me=setInterval(ae,6e4);return document.addEventListener("visibilitychange",ae),()=>{clearInterval(Me),G.abort(),document.removeEventListener("visibilitychange",ae)}},[a,P]);const It=(G,ne,ae,Me)=>I.jsx("div",{className:"ns-choices",role:"group","aria-label":G,children:Object.entries(ne).map(([he,ke])=>I.jsx("button",{type:"button","aria-pressed":String(ae)===he,onClick:()=>Me(he),children:ke},he))}),[je,Pe]=re()?.dimensions||[],Te=de.useMemo(()=>P?.data?.full&&je&&Pe?Go(P.data,P.bearing,P.offset,je,Pe):null,[P,je,Pe]),Re=q?.cutRoads||Te?.road,Oe=q?.omitted||Te?.building,Be=q?.cutBridges||Te?.bridge,We=Be?Re?"도로·교량":"교량":"도로",_e=de.useMemo(()=>Oo(P?.data,P?.addressPin,P?.offset),[P]),Ye=re()?.bounds();return I.jsxs(I.Fragment,{children:[E&&P&&!c&&I.jsx(Ea,{api:a,bearing:P.bearing,points:E,initialIndex:0,onPick:Ce,onClose:()=>U(null)}),P?.data?.places?.length>0&&L&&!d&&!c&&Ye&&re().element.parentElement&&_n.createPortal(I.jsx(ws,{canvas:re().element,state:P,dimensions:re().dimensions}),re().element.parentElement),P&&!c&&Ye&&re().element.parentElement&&_n.createPortal(I.jsxs("div",{className:"ns-stamp","data-bearing":P.bearing,"data-buildings":P.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ye.width-24)+"px"},children:[P.data&&!d&&I.jsx(ys,{canvas:re().element,action:L?"내 건물 확대":"주변 조감도",onPress:()=>L?Z(re()):se(re())}),A&&!d&&!P.regional&&I.jsxs("button",{type:"button",className:"ns-move",disabled:!!O,onClick:()=>U([{...P.pin,label:"현재 현장",addressPin:P.addressPin,osm:P.osm,officialAddress:P.officialAddress}]),children:[O||"위치 옮기기",_e&&!O&&I.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),I.jsxs(bs,{canvas:re().element,shown:P,overlap:!!(Re||Be||Oe),children:[P.data?.missing||P.data?.truncated||!P.data&&P.emptyMap?I.jsx("span",{className:"ns-risk",children:P.emptyMap?"지도 자료 없음":P.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Re||Be||Oe?I.jsx("span",{className:"ns-risk",children:Re||Be?We+" 겹침 가능 · "+(Oe?"건물 겹침 가능":Be?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):_e?I.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),re().element.parentElement),l&&I.jsxs("div",{className:"ns-editor",ref:Q,children:[I.jsxs("div",{className:"nr-row",children:[I.jsx("b",{children:"현장 위치"}),P?.data&&!d&&I.jsx("button",{type:"button",onClick:()=>{L?Z(re()):se(re()),r()},children:L?"내 건물 확대":"주변 조감도"}),I.jsx("button",{type:"button",onClick:Fe,children:"내 위치"})]}),I.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",I.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),I.jsx(Ra,{region:g,onChange:G=>{pe(),v(G),h("")}}),I.jsxs("div",{className:"ns-search",children:[I.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Na(g),onKeyDown:G=>{G.key==="Enter"&&!G.nativeEvent.isComposing&&(u.trim()||y)&&!O&&(G.preventDefault(),Ie())},onChange:G=>we(G.target.value)}),I.jsx(pa,{label:"주소",disabled:!!O,onText:we},JSON.stringify([g.province,g.city,g.town,O,u])),!M&&I.jsx("button",{type:"button",disabled:!u.trim()&&!y||!!O,onClick:()=>Ie(),children:y?"지도":ue?"검색":"위치 설정"})]}),p.length>0&&I.jsx(Ba,{api:a,bearing:te,openMap:y&&p[0]?.regional,points:p,onPick:ye,onDirect:Ce,editor:!0,onAlternate:G=>{const ne=g.town&&(!/[읍면]$/.test(g.town)||g.village)?G.number:G.address;h(ne),Ie(ne)}}),(g.province||p[0]?.regional||A?.regional)&&I.jsx(Wo,{}),p[0]?.source==="OpenStreetMap"&&fn(!0,!1),I.jsxs("details",{children:[I.jsx("summary",{children:"주소로 위치 찾기"}),I.jsx("small",{children:vn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),I.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),I.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),I.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:G=>{const ne=G.target.files[0];ne&&(pe(),i(null),Se("주소록 확인 중",async()=>{if(ne.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ae=JSON.parse(await ne.text());if(!Array.isArray(ae)||!ae.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{i(ae),B("주소록 "+ae.length+"건을 열었습니다.")}}))}})]}),A&&I.jsxs(I.Fragment,{children:[I.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),I.jsxs("div",{className:"nr-grid two",children:[!A.regional&&I.jsx("button",{type:"button",disabled:!!O,onClick:Ke,children:"주변 지도 보기"}),vn.weather&&I.jsx("button",{type:"button",disabled:!!O,onClick:nt,children:"현재 예보 조회"})]})]}),O&&I.jsx("div",{role:"status",children:O}),K&&I.jsx("div",{role:"status",className:"ns-notice",children:K}),b&&I.jsxs(I.Fragment,{children:[je&&Pe?I.jsx(Ms,{addressPin:so(A),data:C,offset:k,setOffset:G=>{le(),T(null),F(G)},bearing:ce,dimensions:[je,Pe]}):I.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&I.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",I.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),I.jsxs("label",{children:[I.jsx("input",{type:"checkbox",checked:xe,onChange:G=>ve(G.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),I.jsxs("b",{children:["건물 정면",V!=null&&" · 도로 평행 "+Math.round(ce*10)%3600/10+"°"]}),I.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[V!=null&&I.jsx("button",{type:"button","aria-pressed":te==null,onClick:()=>me(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((G,ne)=>I.jsx("button",{type:"button","aria-pressed":(V==null?ce:te)===ne*90,onClick:()=>me(ne*90),children:G},G))]}),ge&&I.jsx("small",{className:"ns-street",children:ge}),b&&V==null&&I.jsxs("label",{children:["도로 방향 미확인 · ",ce,"° ",I.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ce,onChange:G=>me(+G.target.value)})]}),I.jsx("b",{children:"계절과 시간"}),It("계절",{now:"현재",...xs},N,G=>{R(G),T(null)}),It("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},W,X),I.jsx("b",{children:"날씨"}),It("날씨",cn,z?"":Y,G=>{oe(G),T(null)}),z&&I.jsxs("div",{className:"ns-forecast",children:[I.jsxs("b",{children:[cn[z.weather]," · ",z.temperature," °C · 풍속 ",z.wind," m/s"]}),I.jsxs("small",{children:[z.time.replace("T"," ")," 한국 시각부터 ",z.periodHours,"시간 예보 · 강수량 ",z.precipitation,"mm"]}),fn(!1,!0)]}),I.jsxs("small",{children:["한국 시각 기준 · ",A?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",xe&&b?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),q&&P?.data===C&&xe&&P.bearing===ce&&P.offset===k&&I.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",q.buildings,"개",q.illustrated?" · 대장 면적 기반 배치 추정 "+q.illustrated+"개":""," · 겹친 윤곽 ",q.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",q.cutRoads,"곳",q.cutBridges?" · 교량 "+q.cutBridges+"곳":""]}),I.jsxs("div",{className:"ns-actions",children:[I.jsx("button",{type:"button",onClick:()=>{pe(),v(Ht),i(null),h(""),X("now"),R("now"),oe("clear"),f(re()?.light()),r()},children:"기본 복원"}),I.jsx("button",{type:"button",disabled:!!O,onClick:Dt,children:"3D에 적용"})]})]})]})}const Nt=(e,t)=>e[0]-t[0]||e[1]-t[1],ft=e=>e[0]+","+e[1],ks=(e,t,s)=>{const n=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1];return n*a+i*l>0&&Math.abs(n*l-i*a)<1e-7},Ss=Math.tan(Math.PI/8);function Rn(e,t,s){const n=t[0]-e[0],i=t[1]-e[1],a=s[0]-t[0],l=s[1]-t[1],c=n*a+i*l;return c>0&&Math.abs(n*l-i*a)<=c*Ss}const zs=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Nn(e){return Ho(e)}const js=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Cs(e,t){return!js.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(s=>e[s]===t[s])}function As(e){if(e.roads.length<2)return e;const t=new Map;if(Ho(e.roads,t),!t.size)return e;function s(i){const a=new Set,l=[];for(const c of i){const r=t.get(c);r?a.has(r)||(a.add(r),l.push(r)):l.push(c)}return l}const n={...e,roads:s(e.roads)};return e.full?.roads&&(n.full={...e.full,roads:s(e.full.roads)}),n}function Ho(e,t){const s=[],n=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const r=[];for(const f of c.points){const d=r.at(-1);(!d||Nt(d,f))&&r.push(f)}if(r.length<2)continue;const o={...c,points:r,sourceRoad:c};s.push(o);for(const f of[0,r.length-1]){const d=ft(r[f]);n.has(d)||n.set(d,[]),n.get(d).push({row:o,i:f})}}for(const{points:c}of s)for(let r=1;r<c.length-1;r++)n.delete(ft(c[r]));const i=new Map;for(const c of n.values()){if(c.length!==2)continue;const[r,o]=c;if(r.row===o.row||!zs(r.row,o.row)||t&&!Cs(r.row,o.row))continue;const f=({row:d,i:u})=>d.points[u?u-1:1];Rn(f(r),r.row.points[r.i],f(o))&&i.set(ft(r.row.points[r.i]),c)}const a=new Set,l=[];for(const c of s){if(a.has(c))continue;const r=i.has(ft(c.points[0]));if(r&&i.has(ft(c.points.at(-1)))||t&&!r&&!i.has(ft(c.points.at(-1))))continue;const o=[];let f=c,d=r;const u=[];for(;f&&!a.has(f);){a.add(f),o.push(f.sourceRoad);const p=d?f.points.slice().reverse():f.points;for(const g of p){const v=u.at(-1),y=u.at(-2);v&&!Nt(v,g)||(y&&ks(y,v,g)&&Math.hypot(g[0]-y[0],g[1]-y[1])<2e3&&u.pop(),u.push(g))}const m=i.get(ft(p.at(-1)))?.find(g=>g.row!==f);f=m?.row,d=!!m?.i}Nt(u[0],u.at(-1))>0&&u.reverse();const h={...c.sourceRoad,points:u};if(t){if(o.length>1)for(const p of o)t.set(p,h)}else l.push(h)}if(!t){for(const c of s)a.has(c)||l.push(c.sourceRoad);return l.sort((c,r)=>Nt(c.points[0],r.points[0])||Nt(c.points.at(-1),r.points.at(-1))||c.width-r.width)}}function Ps(e){if(!e.some(i=>i[8]))return new Dn;const t=new Dn(1,1,1,4,1,4),s=t.attributes.position.clone(),n=t.attributes.normal.clone();for(let i=0;i<s.count;i++){const a=s.getX(i),l=s.getZ(i),c=Math.max(Math.abs(a),Math.abs(l));if(!c)continue;const r=Math.hypot(a,l);s.setX(i,c*a/r),s.setZ(i,c*l/r),n.getY(i)||n.setXYZ(i,a/r,0,l/r)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[n],t}function Fs(e,t,{e:s,s:n}){const i=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(i),l=e.get(s.line)||[];for(const c of[-1,1]){const r=n+c*s.r/i,o=Math.min(1.5,.38*s.r);r<-o||r>t.length+o||l.push({c:t,side:c,at:r,half:a})}l.length&&e.set(s.line,l)}function _s(e,t,s,n){if(!t?.length)return[];const{a:i,b:a,normalA:l,normalB:c,side:r,width:o}=e,f=[(i[1]-a[1])/n,(a[0]-i[0])/n],d=(M,S=f)=>M.map((w,j)=>w-r*(o/2+.15)*S[j]),u=d(i,l),h=d(a,c),[p,m]=s(u),[g,v]=s(h),y=[];for(const M of t){if(M.side!==r)continue;const{c:S,at:w,half:j}=M,b=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(b)<.76*Math.hypot(g-p,v-m)||Math.abs(b)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/b,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(v-m)*x)*S.dz;if(Math.abs(k-w)>1.6)continue;const F=x*n,A=j*n/Math.abs(b);if(F+A+1.2<0||F-A-1.2>n)continue;const D=u.map((C,N)=>C+(h[N]-C)*x);y.push({lo:F-A,hi:F+A,point:D})}return y}function Ds(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:n,hi:i,point:a})=>t>n-1.2&&t<i+1.2&&Le(e,a,!1)<2.25)}function Is(e,t){const s=[];for(const{lo:i,hi:a}of e)for(const l of[i-1.2,i,a,a+1.2])l>.001&&l<t-.001&&s.push(l);function n(i){let a=0;for(const{lo:l,hi:c}of e)a=Math.max(a,1-Math.max(l-i,i-c,0)/1.2);return a}return{rows:s,depth:n}}const Ko=new Set(["primary","secondary","tertiary"]),Yo=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Bn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Tt=e=>e!=null&&!["no","false","0"].includes(String(e));function Es(e){return e.frontage===!1?!1:(Ko.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Tt(e.bridge)&&!Tt(e.tunnel)&&!e.tracktype&&!Tt(e.ramp)&&!Tt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Yo.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Rs(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Ns(e){const t=[];for(const s of e.slice(0,650)){const n=s?.points;if(!Array.isArray(n)||n.length<3||n.length>128||!n.every(Bn))continue;let i=0,a=0;for(const[l,c]of n)i+=l,a+=c;t.push([i/n.length,a/n.length])}return t}function Bs({a:e,dx:t,dy:s,length:n},i){let a=0;for(const[l,c]of i){const r=l-e[0],o=c-e[1],f=r*t+o*s;if(f>=-30&&f<=n+30&&Math.abs(t*o-s*r)<=60&&++a>=3)return!0}return!1}function Ls(e,t){const{line:s,a:n,dx:i,dy:a,length:l}=e;let c=0,r;for(const o of t){if(o.line===s||!(o.oneway||e.oneway)||Math.abs(o.dx*i+o.dy*a)<.94)continue;const f=o.a[0]-n[0],d=o.a[1]-n[1],u=f*i+d*a,h=u+o.length*(o.dx*i+o.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(l,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*l,.6*o.length);if(g&&(e.explicit||o.explicit||!e.oneway||!o.oneway))continue;const v=((p+m)*.5-u)/(h-u),y=i*d-a*f+v*o.length*(i*o.dy-a*o.dx),M=(s.width+o.line.width)*.5;if(Math.abs(y)<M*.55||Math.abs(y)>M+10)continue;const S=y>0?1:2;if(g){const w=r;if(r={q:o,side:S,span:m-p},!w||w.side!==S||w.q.line!==o.line||w.q.index+1!==o.index||w.q.dx*o.dx+w.q.dy*o.dy<1-1e-8||Math.abs(o.dx*i+o.dy*a)<1-1e-8||w.span+m-p<l-1e-8)continue}c|=S}return c}function Ts(e,t,s){if(!e||e.index+1!==t.index)return;const n=e.dx*t.dx+e.dy*t.dy;if(n<-1e-9)return;const i=(e.dx*t.dy-e.dy*t.dx)/(1+n),a=s*i;(n<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(i):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+n),(e.dx+t.dx)/(1+n)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Us(e){if(!Array.isArray(e?.roads))return[];const t=Ns(Array.isArray(e.buildings)?e.buildings:[]),s=[],n=[];let i=2048;for(const l of e.roads.slice(0,130)){if(!l||!Es(l)||!Array.isArray(l.points))continue;const c=l.sidewalk!=null||l.sidewalkLeft!=null||l.sidewalkRight!=null,r=Tt(l.oneway)||l.paintFlow==="one-way";for(let o=1;o<l.points.length&&i>0&&s.length<768;o++,i--){const f=l.points[o-1],d=l.points[o];if(!Bn(f)||!Bn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&s.push({line:l,explicit:c,oneway:r,index:o,a:f,b:d,dx:u/p,dy:h/p,length:p})}}s.sort((l,c)=>Number(c.explicit)-Number(l.explicit));const a=new Map;for(const l of s){const{line:c,a:r,b:o,dx:f,dy:d,explicit:u}=l,h=c.lanes>=4&&c.width>=10&&Yo.has(c.surface);if(!u&&(!Ko.has(c.roadClass)||c.width<5||!h&&!Bs(l,t)))continue;const p=Ls(l,s),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||Rs(c,g)===!1)continue;const v=g>0?c.walkWidthLeft:c.walkWidthRight,y=Number.isFinite(v)&&v>=.8&&v<=10?v:m,M=g*(c.width*.5+y*.5+.15),S=([b,x])=>[b-d*M,x+f*M],w={a:S(r),b:S(o),width:y,owner:c,side:g},j=a.get(g);if(j?.line===c&&Ts(j,{...l,edge:w},M),a.set(g,{...l,edge:w}),n.push(w),n.length===384)return n}}return n}const co=e=>Number.isFinite(e)&&Math.abs(e)<=tt+.01,Vs=e=>Array.isArray(e)&&e.length===2&&co(e[0])&&co(e[1]),Jn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Vs),yn=e=>Jn(e,3)&&Math.abs(Yn(e))>2,wn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],un=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Ln=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Gs({latitude:e,longitude:t}={}){const s=[[0,-tt],[0,tt],[1,-tt],[1,tt]];if(Number.isFinite(e)&&Number.isFinite(t)){const n=e*Math.PI/180,i=2**14,a=2*Math.PI*6378137*Math.cos(n)/i,l=(t+180)*i/360,c=(1-Math.asinh(Math.tan(n))/Math.PI)*i/2;s.push([0,(Math.round(l)-l)*a],[1,(c-Math.round(c))*a])}return(n,i)=>s.some(([a,l])=>Math.abs(n[a]-l)<.05&&Math.abs(i[a]-l)<.05)}function $o(e,t,s,n){const i=un(t,s);if(i<2)return!1;const a=(s[0]-t[0])/i,l=(s[1]-t[1])/i,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*l,r=d=>(d[0]-t[0])*l-(d[1]-t[1])*a,o=c(e.a),f=c(e.b);return Math.min(o,f)>=-1.5&&Math.max(o,f)<=i+1.5&&Math.abs(o-f)>=.96*un(e.a,e.b)&&Math.max(Math.abs(r(e.a)),Math.abs(r(e.b)))<=n}function Os(e,t,s,n){const i=e.full?.roads||e.roads;if(!Array.isArray(i)||i.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(l.kind==="hedge")continue;const c=Ln(l.a,l.b,.5);for(const r of s){const o=r.points;if(a-=o.length,a<0)return;if(r.holes?.length||!o.some((u,h)=>{const p=o[(h+1)%o.length];return!n(u,p)&&$o(l,u,p,8)}))continue;const f=Le(r,c,!0);if(f<.25||f>64)continue;i.every(u=>!Jn(u?.points,2)||(a-=u.points.length,a<0)?!1:Le(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function Ws(e){const t=[],s=Gs(e?.origin||{}),n=new Set;let i=1600;function a(o,f,d,u=!1){const h=un(o,f);if(h<.5||h>i||t.length>=160||s(o,f))return;const p=[o,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");n.has(p)||(n.add(p),i-=h,t.push({a:o.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const o of wn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(o?.kind)||!Jn(o.points,2))){for(let f=1;f<o.points.length;f++)if(a(o.points[f-1],o.points[f],o.kind),t.length>=160||i<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=wn(e.buildings,650).filter(o=>{if(!o?.residential||typeof o.sign!="string"||!o.sign.trim()||!yn(o.points))return!1;const f=o.housingFloors??o.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(o.height)&&o.height>=18)&&Math.abs(Yn(o.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Os(e,t,l,s),t;const c=t.filter(o=>o.kind!=="hedge");let r=5e5;for(const o of wn(e.estates,20)){if(!yn(o?.points)||o.kind&&!["estate","residential"].includes(o.kind))continue;const{points:f,holes:d=[]}=o;if(!Array.isArray(d)||d.length>16||!d.every(yn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(r-=u,r>=0&&Le(o,p,!0)===0);if(!l.some(p=>p.points.every(h))){if(r<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=un(m,g);if(s(m,g))continue;for(const x of c)!x.residential&&$o(x,m,g,1.5)&&(x.residential=!0);if(v<6||t.length>=160||i<.5)continue;const y=(g[0]-m[0])/v,M=(g[1]-m[1])/v,S=x=>(x[0]-m[0])*y+(x[1]-m[1])*M,w=x=>Math.abs((x[0]-m[0])*M-(x[1]-m[1])*y)<1.5;if(t.some(x=>w(x.a)&&w(x.b)&&Math.min(S(x.a),S(x.b))<v&&Math.max(S(x.a),S(x.b))>0))continue;const j=Math.ceil(v/32),b=Math.min(3,v*.2)/v;for(let x=0;x<j&&(a(Ln(m,g,x/j+b),Ln(m,g,(x+1)/j-b),"hedge",!0),!(t.length>=160||i<.5));x++);}}return t}function Zo(e,t,s,n,i=[0,0],a){const l=Us(e),c=Ws(e),r=[];if(!l.length&&!c.length)return r;const o=(w,j)=>w&&w[0]*w[0]+w[1]*w[1]>4/3?Math.hypot(...w)*(j/2+.15):0,f=l.reduce((w,j)=>Math.max(w,j.width*.5+.75,o(j.normalA,j.width),o(j.normalB,j.width)),2),d=new Map,u=w=>Math.floor(w/14),h=e.full||e;let p=42e3,m=12e5;function g(w,j,b=!1,x=!1){const k=w.points;if(!k?.length)return;let F=1/0,A=1/0,D=-1/0,C=-1/0;for(const[W,X]of k)F=Math.min(F,W),D=Math.max(D,W),A=Math.min(A,X),C=Math.max(C,X);const N=j+f,R={row:w,r:j,closed:b,gate:x,cost:k.length+(w.holes||[]).reduce((W,X)=>W+X.length,0)};for(let W=u(F-N);W<=u(D+N);W++)for(let X=u(A-N);X<=u(C+N);X++){if(--p<0)return;const Y=W*100+X;d.has(Y)||d.set(Y,[]),d.get(Y).push(R)}}for(const w of h.roads||[])w.bridge||g(w,Math.min(20,w.width/2||2.5)+.33);for(const w of h.buildings||[])g(w,.32,!0);for(const w of e.extra||[])g(w,.32,!0);for(const w of h.land||[])["water","beach"].includes(w.kind)&&g(w,.3,!0);for(const w of e.gates||[])g({points:[w]},2.5,!1,!0);const v=new Set;for(const w of e.roads||[])!w.bridge&&Le(w,i,!1)<(w.width/2)**2&&v.add(w);const y=(w,j,b,x,k)=>{const[F,A]=t(w);if(Math.max(Math.abs(w[0]),Math.abs(w[1]))+j>tt||$n(e,w)||!v.has(b)&&Math.abs(F)<s/2+j+1&&Math.abs(A)<n/2+j+1)return!1;for(const{row:D,r:C,closed:N,gate:R,cost:W}of d.get(u(w[0])*100+u(w[1]))||[]){if(D===b||R&&b)continue;if((m-=W)<0||(R?(D.points[0][0]-w[0])**2+(D.points[0][1]-w[1])**2:Le(D,w,N))<(C+j)**2&&!(k.length&&Ds(D,x,k)))return!1}return!0};let M=9e3;function S(w){const{a:j,b,owner:x,kind:k="walk",residential:F,side:A,normalA:D,normalB:C}=w,N=w.width??(k==="hedge"?.76:F?.5:.24),R=b[0]-j[0],W=b[1]-j[1],X=Math.hypot(R,W);if(!(X>.05))return;const Y=Math.ceil(X/1.25),oe=z=>[j[0]+R*z/Y,j[1]+W*z/Y],te=x?_s(w,a?.get(x),t,X):[],me=Math.hypot(N/2,X/(2*Y)),xe=o(D,N),ve=o(C,N),V=xe&&!y(j,xe,x,0,te),ce=ve&&!y(b,ve,x,X,te);let ge=-1;for(let z=0;z<=Y;z++){if(--M<0||m<0||p<0||r.length>=420)return;if(z<Y&&!(z===0&&V)&&!(z===Y-1&&ce)&&y(oe(z+.5),me,x,(z+.5)*X/Y,te))ge<0&&(ge=z);else if(ge>=0){if((z-ge)*X/Y>=Math.min(X,k==="walk"?1.6:.8)){const T={a:oe(ge),b:oe(z),kind:k,width:N,residential:F,side:A,dropA:ge>0,dropB:z<Y,normalA:ge===0?D:null,normalB:z===Y?C:null},K=ge*X/Y;if(te.length&&(T.bands=te.filter(B=>B.hi+1.2>K&&B.lo-1.2<z*X/Y).map(B=>({lo:B.lo-K,hi:B.hi-K}))),k==="walk"&&(T.normalA||T.normalB)){const B=E=>E?(R*E[0]+W*E[1])/X:0,O=A*(B(T.normalB)-B(T.normalA)),J=(z-ge)*X/Y;J+Math.min((-N/2-.15)*O,N/2*O)>.001?r.push(T):O<0&&T.dropA!==T.dropB&&!T.bands?.length&&(T.backLimit=(J-.02)/-O,r.push(T))}else r.push(T)}ge=-1}}}for(const w of l)S(w);for(const{a:w,b:j,width:b}of r)g({points:[w,j]},b/2);for(const w of c)S(w);return r}function fo(e,t){const s=[],n=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.5))continue;let c=0;for(let r=1;r<a.points.length;r++){const[o,f]=a.points[r-1],[d,u]=a.points[r],h=Math.hypot(d-o,u-f);h<.01||(s.push({line:a,x:o,z:f,u:d,v:u,start:c,length:h,r:l,dx:(d-o)/h,dz:(u-f)/h,left:Math.min(o,d)-l,right:Math.max(o,d)+l,low:Math.min(f,u)-l,high:Math.max(f,u)+l}),c+=h)}}function i(a,l,c,r,o){if(a.r<3)return;const f=n.get(a.line)||[],d=a.start+Math.max(0,Math.min(l,a.length)),u=(c.r+a.r*o+.55)/r,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-l,-u),v=Math.min(a.length-l,u);const y=a.dx*c.dx+a.dz*c.dz;if(Math.abs(y)>1e-8){const M=(a.x+l*a.dx-c.x)*c.dx+(a.z+l*a.dz-c.z)*c.dz,S=a.r*r+.55,w=(-S-M)/y,j=(c.length+S-M)/y,b=(-.55-M)*y,x=(c.length+.55-M)*y,k=(c.r+.55)*r;g=Math.max(g,Math.min(w,j),Math.min(b,x)-k),v=Math.min(v,Math.max(w,j),Math.max(b,x)+k)}v>g&&(p=Math.min(p,a.start+l+g),m=Math.max(m,a.start+l+v))}f.push([p,m]),n.set(a.line,f)}s.sort((a,l)=>a.left-l.left);for(let a=0;a<s.length;a++){const l=s[a];for(let c=a+1;c<s.length&&s[c].left<=l.right;c++){const r=s[c];if(l.line===r.line||l.high<r.low||l.low>r.high||l.r<3&&r.r<3||l.line.bridge===!0!=(r.line.bridge===!0))continue;const o=l.dx*r.dz-l.dz*r.dx,f=Math.abs(o);if(f<.2)continue;const d=r.x-l.x,u=r.z-l.z,h=(d*r.dz-u*r.dx)/o,p=(d*l.dz-u*l.dx)/o;if(h<-r.r||h>l.length+r.r||p<-l.r||p>r.length+l.r)continue;const m=Math.abs(l.dx*r.dx+l.dz*r.dz);i(l,h,r,f,m),i(r,p,l,f,m)}}for(const a of n.values())a.sort((l,c)=>l[0]-c[0]);return n}function Jo(e,t,s){if(!e)return[[0,1,1]];const n=[];let i=0;for(const[a,l]of e){if(a>=t+s)break;const c=Math.max(0,(a-t)/s),r=Math.min(1,(l-t)/s);r<=i||(c>i&&n.push([i,c,1]),n.at(-1)?.[2]===0?n.at(-1)[1]=r:n.push([Math.max(i,c),r,0]),i=r)}return i<1&&n.push([i,1,1]),n}function Qo(e,t){const s=[];for(let n=1;n<e.length-1;n++){const[i,a]=e[n],l=e[n-1],c=e[n+1],r=i-l[0],o=a-l[1],f=c[0]-i,d=c[1]-a,u=Math.hypot(r,o),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(r*f+o*d)/(u*h);p<.5||t*Math.abs(r*d-o*f)/(u*h*p)>.45*Math.min(u,h)||(s[n]=[(o/u+d/h)/p,-(r/u+f/h)/p])}return s}const qs=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Xs(e,t,s){const n=e.points;if(e.bridge||!qs.has(e.roadClass)||n.length<3||s.left<4)return e;const i=e.width,a=i/2;if(!(i>=3&&i<=40))return e;const l=[n[0]];let c=0;for(let r=1;r<n.length-1;r++){const o=n[r],[f,d]=o,u=f-n[r-1][0],h=d-n[r-1][1],p=n[r+1][0]-f,m=n[r+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);c+=g;const y=Math.atan2(u*m-h*p,u*p+h*m),M=Math.abs(y);if(M<.045||M>1.96||Math.min(g,v)<.85){l.push(o);continue}const S=Math.tan(M/2),w=Math.min(Math.max(13,i*3.1),.43*Math.min(g,v)/S,Math.min(3.4,i*.29)/(1-Math.cos(M/2))),j=w*S,b=Math.max(3,Math.ceil(M/.063));if(w<a+3.2||b>s.left||t?.some(([C,N])=>C<c+j&&N>c-j)){l.push(o);continue}const x=u/g,k=h/g,F=Math.sign(y),A=f-x*j,D=d-k*j;l.push([A,D]);for(let C=1;C<b;C++){const N=M*C/b,R=w*Math.sin(N),W=F*w*(1-Math.cos(N));l.push([A+x*R-k*W,D+k*R+x*W])}l.push([f+j*p/v,d+j*m/v]),s.left-=b}return l.push(n.at(-1)),l.length===n.length?e:{...e,points:l}}function Tn(e){const t=As(e),s=new Map,n=fo(t.roads,s),i={left:640},a=new Map,l=t.roads.map(r=>{const o=Xs(r,s.get(r),i);return o!==r&&a.set(r,o),o});if(!a.size)return{visual:t,junctions:n};const c={...t,roads:l};return t.full&&(c.full={...t.full,roads:t.full.roads.map(r=>a.get(r)||r)}),{visual:c,junctions:fo(l)}}const dt=1024,Mn=dt/2;let uo;function Hs(){const e=new Uint8Array(dt*dt*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<4;n++){let a=function(c,r,o,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*o)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*o)+Math.abs(h*f)),v=1/(o*o),y=1/(f*f);for(let M=Math.max(4,Math.floor(r)-g);M<=Math.min(Mn-5,r+g);M++){const S=M-r;for(let w=Math.max(4,Math.floor(c)-m);w<=Math.min(Mn-5,c+m);w++){const j=w-c,b=h*j+p*S,x=h*S-p*j;if(b*b*v+x*x*y>1)continue;const k=(i+M*dt+w)*4;u&&M>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},l=function(c,r,o,f,d,u){const h=Math.cos(o)*f,p=Math.sin(o)*f;if(a(c+h*.5,r+p*.5,f*.56,d,o,0),c+=h,r+=p,u>0){const m=(s()-.5)*.52+(Math.PI/2-o)*.28;for(let g=-1;g<=1;g++){const v=o+m+g*(.48+s()*.6),y=g===0?.75+s()*.12:.55+s()*.24;l(c-g*g*h*.19,r-g*g*p*.19,v,f*y,d*.7,u-1)}}if(u<=2){const m=91+s()*85+.04*r;for(let g=0;g<(u?9:19);g++){const v=s()*6.283,y=Math.sqrt(s())*(u?16:27),M=3+s()*5;a(c+Math.cos(v)*y,r+Math.sin(v)*y,M,M*(.32+.29*s()),v+s()*.8,m*(.6+s()*.76))}}};const i=Mn*((n&1)+(n>>1)*dt);l(256,6,1.57+(s()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*s()),85+s()*15,4,4)}return e}function ea(){uo??=Hs();const e=new At(uo,dt,dt);return e.generateMipmaps=!0,e.minFilter=mt,e.magFilter=gt,e.needsUpdate=!0,e}const Kt=new ze(6640192),ho=[6454582,8426309,5467701,6193214,3628611].map(e=>new ze(e)),kn=2*Math.PI,Un=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Vn(e,t,s,n,i,a,l,c=0){const{pos:r,rgb:o,norm:f,uv:d,index:u}=e;let h=1021+((i+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*ho.length),g=ho[m],v=m===4&&p()>.32,y=n*(v?3.56:2.83+.85*p()),M=a+kn*p();e.shadows.push({x:t,z:s,r:n,h:y,evergreen:v});function S(b,x,k,F,A,D,C,N,R,W,X){return r.push(t+b,c+x,s+k),f.push(F,A,D),o.push(C.r*N,C.g*N,C.b*N),d.push(R,W,X),r.length/3-1}function w(b){u.push(b,b+1,b+2,b+2,b+3,b)}const j=r.length/3;for(let b=0;b<6;b++){const x=M+b*kn/6,k=Math.cos(x),F=Math.sin(x);S(.074*n*k,0,.074*n*F,k,0,F,Kt,.58,b,0,-1),S(.022*n*k,y*.69,.022*n*F,k,0,F,Kt,.93,b,y*.69,-1);const A=j+b*2,D=j+(b+1)%6*2;u.push(A,A+1,D,A+1,D+1,D)}for(let b=0;b<10;b++){const x=M+2.39996*b,k=Math.cos(x),F=Math.sin(x),A=b/9,D=y*(.245+.21*A),C=v?.72*(1-A)+.075:.72*(1-A)+.13*p(),N=n*Math.sqrt(1-C*C)*(v?.66:.92),R=y*(.7+.31*A+.19*(p()-.5)),W=n*C;if(b<5){const oe=r.length/3;for(let te=0;te<3;te++){const me=x+kn*te/3,xe=Math.cos(me),ve=Math.sin(me);S(n*.044*xe,D,n*.044*ve,xe,0,ve,Kt,.74,te,D,-1)}S(k*W*.74,D+(R-D)*.74,F*W*.74,k,0,F,Kt,.78,1,R,-1),u.push(oe,oe+1,oe+3,oe+1,oe+2,oe+3,oe+2,oe,oe+3)}const X=Math.floor(p()*4),Y=(l?.79:1)*(.69+.41*p());w(r.length/3);for(const[oe,te]of[[-1,0],[1,0],[1,1],[-1,1]]){const me=k*W*te-F*N*oe,xe=F*W*te+k*N*oe,ve=(X%2+.5+.496*oe)*.5,V=(Math.floor(X/2)+.004+.992*te)*.5;S(me,D+(R-D)*te,xe,k*.87-F*oe,-.19+te,F*.87+k*oe,g,Y*(.27+.89*te+.19*A),ve,V,v?1:0)}}}function Gn(e,t,s,n){if(!s.pos.length)return;const i=new ct;for(const[r,o]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))i.setAttribute(r,new He(o,3));i.setIndex(s.index);const a=new ht({side:Pt,vertexColors:!0}),l=ea();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=r=>{r.uniforms.seasonTint={value:n},r.uniforms.sprays={value:l},r.uniforms.leafSeason=e.userData.leafSeason,r.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+r.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),r.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+r.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new it(i,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(c)}const Ks={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ys=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),$s=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function Zs(e){const t=e.roadClass==="track",s=$s.has(e.roadClass),n=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[i,a]=Ks[Ys.get(e.surface)||(n?"loose":"plain")],l=i>=3,c=e.lanes,r=!l&&!s&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,o=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new ze(a);i===0&&!e.surface&&(t||s)&&f.setHex(t?9012346:9737101);const d=l||s||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new ze(8948104);return{paving:f,curb:u,margin:d,info:[i,r,o,s?2:t?1:0]}}function Js(){const e=[];return{startRoad(t,s){const n=Zs(t);return e.push({first:s,info:n.info}),n},bindRoads(t){const s=t.attributes.position.count,n=new Uint8Array(s*4);for(let i=0;i<e.length;i++){const{first:a,info:l}=e[i],c=e[i+1]?.first??s;for(let r=a;r<c;r++)n.set(l,r*4)}t.setAttribute("roadInfo",new Ro(n,4)),e.length=0}}}const Qs=`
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
`,ei=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],ti=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ni(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=ei.filter(o=>o[1].test(t));if(s.length!==1)return;const[n,,i,a,l,c,r]=s[0];return{id:n,shell:i,accent:a,roof:l,stripe:c,signHeight:r,rise:1,...ti.get(t)}}function dn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function oi(e,t,s){const n=new Map;for(let i=0,a=e.length-1;i<e.length;a=i++){const[l,c]=e[a],r=e[i][0]-l,o=e[i][1]-c,f=Math.hypot(r,o),d=dn(f);if(d<6||d>=16||Math.abs(r*t+o*s)>=f*.4)continue;const u=Math.sign(r*s-o*t),h=u*((l+r*.5)*t+(c+o*.5)*s)+f*.35;(!n.has(u)||n.get(u).score<h)&&n.set(u,{score:h,i})}return new Set([...n.values()].map(i=>i.i))}const ai=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],si=[8424592,9606806,7572872,8750981,9605258],ut=e=>e-Math.floor(e),po=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],On=1e-9,ta=e=>e>=17-On;function ii(e,t,s,n,i,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!ta(n)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,c=-1/0,r=1/0,o=-1/0;for(const[u,h]of e){const p=u*i+h*a,m=h*i-u*a;l=Math.min(l,p),c=Math.max(c,p),r=Math.min(r,m),o=Math.max(o,m)}const f=c-l,d=o-r;return d>=8-On&&n>=f*.85-On&&Math.abs(Yn(e))>=1.8*f*d?n:0}function ri(e,t,s){let n=1/0,i=1/0,a=0,l=1,c=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[y,M]=e[g],S=y-e[v][0],w=M-e[v][1];n=Math.min(n,y),i=Math.min(i,M);const j=Math.hypot(S,w);if(!j||j<a)continue;const b=S<0||S===0&&w<0?-1:1,x=S*b/j,k=w*b/j;(j>a||x>l||x===l&&k>c)&&(a=j,l=x||0,c=k||0)}const r=ut(Math.sin(Math.round(n*10)*.73+Math.round(i*10)*.31+t*1.7)*4573.49),o=ut(r*23.37),f=ii(e,s,t,a,l,c),d=s?.residential?5:f?4:s?.floors?1:t<10&&ta(a)?4:t>24?o<.52?3:o<.84?5:2:t>11?o<.36?1:o<.74?2:5:o<.72?1:2,u=Math.floor(ut(r*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:si[Math.floor(ut(r*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*ut(r*41)),m=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const w of s.sign)g=Math.imul(g,31)+w.charCodeAt(0)>>>0;const v=ni(s.sign);if(v)return{kind:d,seed:ut(g*.61803398875),pitch:3.8,levels:m,ux:l,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[y,M,S]=po[g%po.length];return{kind:d,seed:ut(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:y,accent:M,ux:l,uy:c}}return s?.levels?{kind:d,seed:r,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:l,uy:c}:{kind:d,seed:r,pitch:p,levels:m,roof:h,shell:ai[d-1][u],ux:l,uy:c,hall:f}}const li=`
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
`,ci=`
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
`;function fi(){const e={value:0},t={value:0},s={value:0},n={value:0},i=c=>{const r=new Bo({vertexColors:!0,side:Pt,roughness:c?.98:.8});return r.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",r.onBeforeCompile=o=>{Object.assign(o.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?Qs:li)),o.fragmentShader=o.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?o.fragmentShader=o.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(o.uniforms.siteAerial=n,o.fragmentShader=`uniform float siteAerial;
`+o.fragmentShader.replace("#include <opaque_fragment>",`
          ${ci}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},r},a=i(!0),l=i(!1);return{road:a,wall:l,...Js(),setAerial(c){n.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),s.value=+(c.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function na(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,n=320,i=document.createElement("canvas");i.width=i.height=s;const a=i.getContext("2d");if(!a)return null;const l=new Hn(i),c=new No({map:l,transparent:!0,depthWrite:!1,color:924456}),r=new it(new jt(n,n),c);r.position.y=.145,r.rotation.x=-Math.PI/2,r.renderOrder=4,r.userData.siteBackdrop=!0,r.userData.__noGtao=!0;let o="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,y]=p?.dir||[.42,.76,-.35],M=-g/Math.max(v,.26),S=-y/Math.max(v,.26),w=[M.toFixed(2),S.toFixed(2),h,u,m].join("/");if(w!==o){o=w,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/n,0,0,s/n,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:j,H:b,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=M*b,F=S*b;for(let A=0,D=j.length-1;A<j.length;D=A++){const[C,N]=j[D],[R,W]=j[A];(R-C)*F-(W-N)*k<=0||(a.moveTo(C,N),a.lineTo(R,W),a.lineTo(R+k,W+F),a.lineTo(C+k,N+F),a.closePath())}}a.fill();for(const{x:j,z:b,r:x,h:k,evergreen:F}of t){const A=M*k*.66,D=S*k*.66;if(!(Math.abs(j)>n/2+30||Math.abs(b)>n/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(j,b,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let C=0;C<5;C++){const N=C*2.4+j,R=C?.43*x:0;a.beginPath(),a.arc(j+A*(.83+.09*C)+R*Math.cos(N),b+D*(.83+.09*C)+R*Math.sin(N),x*(C?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:j,owner:b}of e)if(b?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of j)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}l.needsUpdate=!0}}return{mesh:r,paint:d,refresh(){f&&(o="",d(...f))},dispose(){r.geometry.dispose(),c.dispose(),l.dispose()}}}const Je=256;let mo;function ui(){const e=new Uint8Array(Je*Je*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let n=0;n<e.length;n+=4)e[n]=48+s()*19,e[n+1]=s()*255,e[n+2]=90+s()*90,e[n+3]=255;for(let n=0;n<540;n++){const i=s()*Je,a=s()*Je,l=4+s()*9,c=115+s()*112,r=40+155*s();for(let o=Math.floor(a-l);o<=a+l;o++)for(let f=Math.floor(i-l);f<=i+l;f++){const d=(f-i)/l,u=(o-a)/l,h=d*d+u*u;if(h>.9+s()*.19)continue;const p=4*((o+Je)%Je*Je+(f+Je)%Je),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+s()*.25);e[p]=Math.min(255,m),e[p+2]=r}}return e}function oa(){mo??=ui();const e=new At(mo,Je,Je);return e.wrapS=e.wrapT=Ot,e.generateMipmaps=!0,e.minFilter=mt,e.magFilter=gt,e.needsUpdate=!0,e}const go={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function aa(e,t){const s=new Ge(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(go[a]||go.summer),l==="snow"?s.lerp(new Ge(1.6,1.3,1.55),.64):l==="rain"&&s.multiplyScalar(.83)},!t)return s;const n=oa(),i=t.material;return i.addEventListener("dispose",()=>n.dispose()),i.onBeforeCompile=a=>{a.uniforms.plants={value:n},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},s}const sa=1520,Qe=1024,Bt=Qe/sa,Sn=new WeakMap;function di(e){const t=new Uint8Array(Qe*Qe);let s=18e5;for(const{points:n,width:i}of e){const a=Math.min(18,Math.max(.65,i*Bt*.5));for(let l=1;l<n.length;l++){let[c,r]=n[l-1],[o,f]=n[l];const d=Math.abs(o-c)<Math.abs(f-r);d&&([c,r]=[r,c],[o,f]=[f,o]),c>o&&([c,r,o,f]=[o,f,c,r]);const u=(o-c)*Bt,h=(f-r)*Bt;if(!(u>0))continue;const p=u*u+h*h;c=c*Bt+(Qe-1)/2,r=r*Bt+(Qe-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(Qe-1,c+u+a+1);for(let v=m;v<=g;v++){const y=r+h*Math.min(1,Math.max(0,(v-c)/u)),M=(a+1)*1.415,S=Math.max(0,Math.ceil(y-M)),w=Math.min(Qe-1,y+M);for(let j=S;j<=w;j++){if(--s<0)return null;const b=Math.max(0,Math.min(1,((v-c)*u+(j-r)*h)/p)),x=Math.sqrt((v-c-u*b)**2+(j-r-h*b)**2),k=d?v*Qe+j:j*Qe+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function hi(e){if(!e?.length)return null;Sn.has(e)||Sn.set(e,di(e));const t=Sn.get(e);if(!t)return null;const s=new At(t,Qe,Qe,Lo);return s.generateMipmaps=!0,s.minFilter=mt,s.magFilter=gt,s.needsUpdate=!0,s}function pi(e,{data:t,bearing:s=180,offset:n=[0,0]}){const i=e.attributes.position,a=new Uint8Array(i.count*3),l=s*Math.PI/180,c=Math.cos(l),r=Math.sin(l),o=t?.coverGrid;if(o)for(let f=0;f<i.count;f++){const d=i.getX(f),u=i.getY(f),h=n[0]+d*c+u*r,p=n[1]-d*r+u*c;a[3*f]=Math.round(zt(o,h,p)*255),a[3*f+1]=Math.round(zt(o,h,p,"field")*255),a[3*f+2]=Math.round(zt(o,h,p,"grass")*255)}e.setAttribute("siteCover",new Ft(a,3,!0))}function mi(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let n=1;for(;n<t.count&&t.getX(n)===t.getX(0);)n++;if(n>2&&t.count%n===0){const i=t.count/n;for(let a=0;a<t.count;a++){const l=Math.floor(a/n),c=a%n,r=t.getZ(a),o=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),y=a+v*n,M=a+v;l+v>=0&&l+v<i&&(h=Math.max(h,(t.getZ(y)-r)/Math.abs(t.getX(y)-o))),c+v>=0&&c+v<n&&(p=Math.max(p,(t.getZ(M)-r)/Math.abs(t.getY(M)-f)))}d+=Math.min(1,h)+Math.min(1,p)}s[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Ft(s,1,!0))}const xo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},vo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},gi=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,xi=`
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
    float street=texture2D(siteRoad,en/${sa}.+.5).r;
    float tail=smoothstep(${tt-12}.,${tt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Ya}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*$a).toFixed(3)};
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
`;function vi(e,{w:t,d:s,grain:n,data:i,geometry:a,shore:l,weather:c="clear",season:r="summer",night:o,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();mi(a);const g=hi(i?.distantRoads),v=oa(),y=u*Math.PI/180,M=new Float32Array([Math.cos(y),Math.sin(y),...h]),S=k=>{const F=new ze(k);return c==="snow"&&F.lerp(new ze(14937070),.81),c==="rain"&&F.multiplyScalar(.62),o&&F.multiply(new ze(3687519)),{value:F}},[w,j,b,x]=(xo[r]||xo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){p.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:l||null},siteSand:S(14929832),siteGrid:{value:M},siteFoliage:{value:v},siteNoise:{value:n},sitePad:{value:new Gt(t/2,s/2)},siteSunDir:d||{value:new Ge(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:j,siteGrass:b,siteSoil:x,siteHaze:{value:new ze(qo(c,o))},siteContrast:{value:o?.12:c==="clear"?1:.38},siteVisibility:{value:vo[c]??vo.clear}}),k.vertexShader=gi+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=xi+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const Ct=480,bo=32;function ia(e,t){const s=[0];for(let n=t;n<e&&n<=Ct;n+=t)s.push(n);for(let n=Ct+bo;n<e&&n<=2080;n+=bo)s.push(n);return s.push(e),[...s.slice(1).reverse().map(n=>-n),...s]}function yo(e,t,s,n){if(!e?.length)return null;const i=ia(2112,n),a=i.length,l=new Uint8Array(a*a),c=r=>{let o=0,f=a-1;for(;f-o>1;){const d=o+f>>1;i[d]<=r?o=d:f=d}return o};for(const r of e){const o=Array.from({length:a},()=>[]);for(const f of[r.points,...r.holes||[]]){if(!f?.length)continue;let[d,u]=pt(f.at(-1),s,t);for(const h of f){const[p,m]=pt(h,s,t),g=Math.min(u,m),v=Math.max(u,m),y=M=>u===m?d:d+(p-d)*(M-u)/(m-u);for(let M=c(g),S=c(v);M<=S;M++){const w=i[M];g<=w&&w<v&&o[M].push(y(w));const j=u===m?d:y(Math.max(g,w)),b=u===m?p:y(Math.min(v,i[M+1]));if(Math.max(j,b)<i[0]||Math.min(j,b)>i.at(-1)||g>i.at(-1)||v<i[0])continue;const x=c(Math.min(j,b)),k=c(Math.max(j,b))+1;for(let F=x;F<=k;F++)l[M*a+F]=l[(M+1)*a+F]=1}d=p,u=m}}o.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)i[m]>=f[u-1]&&i[m]<=f[u]&&(l[d*a+m]=1)}})}return(r,o)=>!!l[c(o)*a+c(r)]}function bi(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const n=t.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,s,s);const i=n.getImageData(0,0,s,s).data;return(a,l)=>{const c=Math.floor((a-e.west)*s/(e.east-e.west)),r=Math.floor((e.north-l)*s/(e.north-e.south));if(c<0||c>=s||r<0||r>=s)return!1;const o=4*(c+r*s),f=i[o],d=i[o+1],u=i[o+2];return i[o+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function yi(e,t){const s=new Map,n=l=>Math.floor(l/48);function i(l,c=0,r=!1){if(!l.points?.length)return;let o=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of l.points)o=Math.min(o,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:l,radius:c,road:r};for(let m=n(Math.max(o-h,e[0]-t));m<=n(Math.min(d+h,e[0]+t));m++)for(let g=n(Math.max(f-h,e[1]-t));g<=n(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;s.has(v)||s.set(v,[]),s.get(v).push(p)}}return{add:i,blocked:(l,c)=>s.get(n(l[0])*1e4+n(l[1]))?.some(({item:r,radius:o,road:f})=>Le(r,l,!f)<(o+c+.65)**2)}}function Wn(e,t=xa){const s=new ht({color:e,side:t});return s.onBeforeCompile=n=>{n.fragmentShader=n.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function wi(e){const t=Wn(16777215),s=t.onBeforeCompile,n=ea();return t.addEventListener("dispose",()=>n.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=i=>{s(i),i.uniforms.crowns={value:n},e&&(i.uniforms.canopyRange={value:e},i.fragmentShader=`uniform float canopyRange;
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function Mi({data:e,terrain:t,level:s,bearing:n=180,offset:i=[0,0],w:a=0,d:l=0,atlas:c,renderer:r,season:o,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||r?.capabilities?.maxTextureSize<1024)return null;const u=d>0||r?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(z=>z.kind==="wood"&&z.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],y=s?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:M,blocked:S}=yi(i,y?1800:601);for(const z of v)M(z);for(const z of[...m,...e.distantBeach||[],...t?.coast||[]])(!z.kind||z.kind==="water"||z.kind==="beach"||z.ocean)&&M(z,3);for(const z of p)M(z,(z.width||5)/2,!0);const w=z=>pt(z,n,i),j=([z,T])=>Math.hypot(z-i[0],T-i[1]),b=(z,T,K=600)=>{if(j(z)<140+T||j(z)>K-T||$n(e,z)||S(z,T))return;const[B,O]=w(z);if(Math.abs(B)<a/2+T+15&&Math.abs(O)<l/2+T+15)return;const J=s?.(B,O)??0;if(Number.isFinite(J))return[B,J,O]},x=new _t,k=[],F=[],A=[],D=[],C=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,l/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let N=419;const R=()=>(N=N*16807%2147483647)/2147483647,W=bi(c?.far),X=o==="winter"?[6446930,5265740,5526856]:o==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],Y=u?245:680,oe=(z,T)=>zt(e.coverGrid,z,T)>.52||W?.(z,T)||Math.max(Math.abs(z),Math.abs(T))<225&&g.some(K=>Le(K,[z,T],!0)===0);function te(z){if(C.length>=Y)return;const T=2.05+R()*1.9,K=b(z,T);if(!K||C.some(H=>(z[0]-H[0])**2+(z[1]-H[1])**2<9))return;C.push(z);const[B,O,J]=K,E=T*(2.3+R()*1.45),U=R()*Math.PI*2,P=new ze(X[Math.floor(R()*X.length)]).multiplyScalar(.8+R()*.34);k.push([B,O+E*.52,J,T*2,E,1,U,P]),F.push([B,O+E*.17-.3,J,.2,E*.35+.6,.2,U,5327169])}if(y&&(W||e.coverGrid?.length)){const z=u?72:144;for(let T=0;T<z;T++){const K=T*2*Math.PI/z,B=Math.cos(K),O=Math.sin(K);let J=-1/0,E;for(let P=210;P<1740;P+=u?80:48){const H=[i[0]+P*B,i[1]+P*O];if(!oe(...H))continue;const q=b(H,6,1800);if(!q)continue;const $=(q[1]+10)/P;$>J&&(J=$,E=H)}if(!E)continue;const U=u?3:4;for(let P=0;P<U;P++){const H=(P-(U-1)/2)*8,q=R()*9-4.5,$=[E[0]-O*H+B*q,E[1]+B*H+O*q];if(!oe(...$))continue;const fe=b($,6,1800);if(!fe)continue;const[Q,_,L]=fe,ee=11+R()*10,se=new ze(X[Math.floor(R()*X.length)]).multiplyScalar(.72+R()*.32);k.push([Q,_+ee*.45,L,9+R()*3,ee,1,0,se]),C.push($)}}}const me=C.length;if(W||g.length||e.coverGrid?.length)for(let z=0;z<2300&&C.length<Y;z++){const T=z*2.39996323,K=145+450*R(),B=i[0]+K*Math.cos(T),O=i[1]+K*Math.sin(T);if(!oe(B,O))continue;const J=3+Math.floor(7*R());for(let E=0;E<J;E++){const U=B+R()*34-17,P=O+R()*24-12;oe(U,P)&&te([U,P])}}for(const z of Nn(p)){if(D.length>=(u?28:70))break;const T=z.width||5;if(z.bridge||z.tunnel||["motorway","trunk","path"].includes(z.roadClass)||T<3||T>17||!z.points?.length)continue;let K=18+R()*16;for(let B=1;B<z.points.length;B++){const[O,J]=z.points[B-1],E=z.points[B][0]-O,U=z.points[B][1]-J,P=Math.hypot(E,U);if(P>0&&P<3e3){for(;K<P&&!(D.length>=(u?28:70));K+=37+R()*8){const H=T/2+2.35,q=[O+(K*E-H*U)/P,J+(K*U+H*E)/P],$=b(q,1.23);if(!$||D.some(se=>Math.hypot(se[0]-q[0],se[1]-q[1])<28))continue;D.push(q);const[fe,Q,_]=$,L=10+R()*1.8,ee=Math.PI/2-Math.atan2(U,E)-n*Math.PI/180;A.push([fe,Q+L*.5-.35,_,.34,L+.7,.34,ee,7960171]),F.push([fe,Q+L-.6,_,2.3,.22,.22,ee,5262920])}K-=P}}}function xe(z,T){z.name=T,z.userData.siteBackdrop=z.userData.__noGtao=!0,z.onBeforeRender=(K,B,O)=>{z.geometry.setDrawRange(0,O.matrixWorld.elements[13]>=56?0:1/0)},x.add(z)}function ve(z,T,K,B=Wn(16777215)){const O=new kt(T,B,z.length),J=new Kn,E=new ze;z.forEach(([U,P,H,q,$,fe,Q,_],L)=>{J.position.set(U,P,H),J.scale.set(q,$,fe),J.rotation.y=Q,J.updateMatrix(),O.setMatrixAt(L,J.matrix),O.setColorAt(L,E.set(_))}),xe(O,K)}const V={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&ve(k,new jt,"원경 수관",wi(y?V[f]??V.clear:0)),A.length&&ve(A,new In(.5,.5,16),"원경 전주 몸통"),F.length&&ve(F,new Dn,"원경 줄기와 전주");const ce=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),ge=[];for(const z of v){if(ge.length>(u?3500:9600))break;if(ce.has(z)||!(z.height>0&&z.height<=650)||!z.points?.length||z.points.some(J=>j(J)<140||j(J)>600))continue;const T=qt(z,w,96);if(!T)continue;const K=T.rings.flat(),B=K.map(([J,E])=>s?.(J,E)??0),O=B.reduce((J,E)=>J+E,0)/B.length+Number(z.height);if(!(!Number.isFinite(O)||Math.max(...B)>=O)){for(const J of T.faces)for(const E of J)ge.push(K[E][0],O,K[E][1]);for(const J of T.rings)for(let E=0;E<J.length;E++){const[U,P]=J[E],[H,q]=J.at(E-1),$=Math.min(s?.(U,P)??0,s?.(H,q)??0)-.5;ge.push(U,$,P,U,O,P,H,O,q,U,$,P,H,O,q,H,$,q)}ce.add(z)}}if(ge.length){const z=new ct;z.setAttribute("position",new He(ge,3)),z.computeVertexNormals(),xe(new it(z,Wn(10328718,Pt)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:C.length,poles:D.length,ridgeTrees:me},{group:x,dispose(){x.removeFromParent();for(const z of x.children)z.dispose?.(),z.geometry.dispose(),z.material.dispose();x.clear()}}):null}function ki(e,t,s){const n=e.indexOf(0),i=t.indexOf(0),a=t.length;let l,c;const r={minimum:-1/0,ground:0};return(o,f)=>{if(o===l&&f===c||(l=o,c=f,r.minimum=-1/0,r.ground=0,n<0||i<0||!Number.isFinite(o)||!Number.isFinite(f)))return r;const d=o<0?-1:1,u=f<0?-1:1;let h=n-(o<0?1:0),p=i-(f<0?1:0),m=0;function g(v,y){r.minimum=Math.max(r.minimum,(y-.2)/v+1.7),v===1&&(r.ground=y)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const v=o===0?1/0:e[o>0?h+1:h]/o,y=f===0?1/0:t[f>0?p+1:p]/f,M=Math.min(v,y,1),S=e[h+1]-e[h],w=t[p+1]-t[p],j=h*a+p,b=s.getZ(j),x=s.getZ(j+a+1),k=o/S-f/w;if(k!==0){const C=(e[h]/S-t[p]/w)/k;C>m&&C<M&&g(C,b+(x-b)*(o*C-e[h])/S)}const F=(o*M-e[h])/S,A=(f*M-t[p])/w,D=s.getZ(j+(F>A?a:1));if(g(M,b*(1-Math.max(F,A))+D*Math.abs(F-A)+x*Math.min(F,A)),M===1)break;v<=y&&(h+=d),y<=v&&(p+=u),m=M}return r}}const De=16,Lt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Si({terrain:e,bearing:t=180,offset:s=[0,0],w:n,d:i,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...s);if(!Number.isFinite(c))return null;const r=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&w.points?.length>2).map(w=>{let j=1/0,b=1/0,x=-1/0,k=-1/0;for(const[F,A]of w.points)j=Math.min(j,F),x=Math.max(x,F),k=Math.max(k,A),b=Math.min(b,A);return{a:w,l:j-44,b:b-44,r:x+44,t:k+44}}),o=t*Math.PI/180,f=Math.cos(o),d=Math.sin(o),u=l?Ct/De:16,h=2*u+1,p=new Float32Array(h*h),m=l?yo(e.coast,s,t,De):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,v=yo(g,s,t,De);let y=0;function M(w,j){const b=Math.hypot(w,j);if(b>=2064||m?.(w,j))return 0;const x=s[0]-w*f-j*d,k=s[1]+w*d-j*f,F=Math.max(Math.abs(w)-n/2,Math.abs(j)-i/2);let A=Lt((F-De)/32);if(l&&(A*=Lt((2064-b)/220)),v?.(w,j)&&(A*=.12),l||(A*=Lt((243-b)/55)*Lt((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!A)return 0;for(const{a:W,l:X,b:Y,r:oe,t:te}of r){if(x<X||x>oe||k<Y||k>te)continue;const me=Math.sqrt(Le(W,[x,k],!0));if(A=Math.min(A,Lt((me-23)/21)),A===0)break}if(!A)return 0;const D=b>2e3?2e3/b:1,C=s[0]+(x-s[0])*D,N=s[1]+(k-s[1])*D,R=e.edgeWeight?.(C,N)??1;return R?((e.surfaceElevation??e.elevation)(C,N)-c)*R*A:0}for(let w=-u;w<=u;w++)for(let j=-u;j<=u;j++){const b=M(w*De,j*De);if(!Number.isFinite(b))return null;p[(w+u)*h+j+u]=b,y=Math.max(y,Math.abs(b))}if(!l&&y<.25)return null;function S(w,j){if(l&&Math.max(Math.abs(w),Math.abs(j))>=Ct){const N=M(w,j);return Number.isFinite(N)?N:0}const b=w/De+u,x=j/De+u,k=Math.floor(b),F=Math.floor(x);if(k<0||k>=h-1||F<0||F>=h-1)return 0;const A=b-k,D=x-F,C=k*h+F;return(1-Math.max(A,D))*p[C]+Math.min(A,D)*p[C+h+1]+(A>D?(A-D)*p[C+h]:(D-A)*p[C+1])}return l&&(S.connected=!0),S}function zi(e,t,s,n,i){let a=Math.min(e(t,s),e(n,i));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(n),Math.abs(i))>=Ct&&(a=Math.min(a,e((t+n)/2,(s+i)/2)));for(let l=0;l<3;l++){const c=l===0?t:l===1?s:t-s,r=l===0?n:l===1?i:n-i,o=Math.max(c,r);for(let f=(Math.floor(Math.min(c,r)/De)+1)*De;f<o;f+=De){const d=(f-c)/(r-c);a=Math.min(a,e(t+(n-t)*d,s+(i-s)*d))}}return a}function qn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([r])=>r!=="normal"),n=s.map(()=>[]),i=e.attributes.position,a=r=>s.flatMap(([,o])=>Array.from(o.array.subarray(r*o.itemSize,(r+1)*o.itemSize))),l=r=>{let o=0;for(let f=0;f<s.length;f++){const d=s[f][1].itemSize;for(let u=0;u<d;u++,o++)n[f].push(o===1?r[o]+t(r[0],r[2]):r[o])}};function c(r,o){if(o===3){for(let y=2;y<r.length;y++)l(r[0]),l(r[y-1]),l(r[y]);return}const f=y=>o===0?y[0]:o===1?y[2]:y[0]-y[2];let d=1/0,u=-1/0;for(const y of r)d=Math.min(d,f(y)),u=Math.max(u,f(y));const h=Math.round((d+u)/(2*De))*De;if(h<=d+1e-5||h>=u-1e-5)return c(r,o+1);const p=[],m=[];let g=r.at(-1),v=f(g)-h;for(const y of r){const M=f(y)-h;if(v*M<0){const S=v/(v-M),w=g.map((j,b)=>j+(y[b]-j)*S);p.push(w),m.push(w)}M<=0&&p.push(y),M>=0&&m.push(y),g=y,v=M}p.length>=3&&c(p,o),m.length>=3&&c(m,o)}for(let r=0;r<i.count;r+=3)c([a(r),a(r+1),a(r+2)],0);s.forEach(([r,o],f)=>e.setAttribute(r,new Ft(new o.array.constructor(n[f]),o.itemSize,o.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ji(e){const t=e.attributes.position.array,s=e.index.array,n=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const l=3*s[a],c=3*s[a+1],r=3*s[a+2],o=t[r]-t[c],f=t[r+1]-t[c+1],d=t[r+2]-t[c+2],u=t[l]-t[c],h=t[l+1]-t[c+1],p=t[l+2]-t[c+2],m=f*p-d*h,g=d*u-o*p,v=o*h-f*u;for(let y=a;y<a+3;y++){const M=3*s[y];n[M]+=m,n[M+1]+=g,n[M+2]+=v}}for(let a=0;a<n.length;a+=3){const l=n[a],c=n[a+1],r=n[a+2],o=1/(Math.sqrt(l*l+c*c+r*r)||1);n[a]=l*o,n[a+1]=c*o,n[a+2]=r*o}const i=new Ft(n,3);i.needsUpdate=!0,e.setAttribute("normal",i)}function Qn(e,t,s=!1,n=!1){const{width:i,height:a}=e.parameters,l=t.connected?Ct/De:16,c=v=>{if(t.connected)return ia(n?Math.max(v/2,2112):v/2,De);const y=[-v/2];for(let M=-l;M<=l;M++)Math.abs(M*De)<v/2&&y.push(M*De);return y.push(v/2),y},r=c(i),o=c(a),f=[],d=[],u=[],h=o.length;function p(v,y){const M=s?v:-v,S=-y,w=f.length/3;return f.push(M,S,t(v,y)),d.push(M/i+.5,S/a+.5),w}for(const v of r)for(const y of o)p(v,y);function m(v,y,M){s?u.push(v,M,y):u.push(v,y,M)}for(let v=0;v<r.length-1;v++)for(let y=0;y<h-1;y++){const M=v*h+y,S=M+h,w=M+h+1,j=M+1,b=r[v],x=o[y],k=r[v+1],F=o[y+1];if(k-b===De&&F-x===De||Math.max(Math.abs(b),Math.abs(x),Math.abs(k),Math.abs(F))>l*De){m(M,S,w),m(M,w,j);continue}const A=De*(Math.floor(b/De)-Math.floor(x/De));if(b-F>=A||k-x<=A){m(M,S,w),m(M,w,j);continue}const D=[[M,b,x],[S,k,x],[w,k,F],[j,b,F]],C=[],N=[];for(let R=0;R<4;R++){const[W,X,Y]=D[R],[,oe,te]=D[(R+1)%4],me=X-Y-A,xe=oe-te-A;if(me>=0&&C.push(W),me<=0&&N.push(W),me*xe<0){const ve=p(X+(oe-X)*me/(me-xe),Y+(te-Y)*me/(me-xe));C.push(ve),N.push(ve)}}for(const R of[C,N])for(let W=2;W<R.length;W++)m(R[0],R[W-1],R[W])}const g=new ct;return g.setAttribute("position",new He(f,3)),g.setAttribute("uv",new He(d,2)),g.setIndex(u),ji(g),g.parameters={...e.parameters},n&&!s&&(g.orbitSurface=ki(r,o,g.attributes.position)),g}function Ci(e,t,s){if(!t)return;const n=new Map;function i(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const c=l.geometry,r=Qn(c,t,!1,!!l.userData.reviewGround);let o;t.connected&&l.userData.reviewGround&&s?.grain&&l.material?.isMeshBasicMaterial&&(pi(r,s),o=vi(l,{...s,geometry:r})),n.set(l,{original:c,placed:r,reset:o}),l.geometry=r}const a=l=>i(l.child);return e.traverse(i),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:c,placed:r,reset:o}]of n)o?.(),l.geometry===r&&(l.geometry=c),r.dispose();n.clear()}}function wo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const n=s.getContext("2d",{willReadFrequently:!0});n.drawImage(e.texture.image,0,0,t,t);const i=n.getImageData(0,0,t,t).data;return(a,l)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),r=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(c>=0&&r>=0&&c<t&&r<t))return null;const o=4*(c+r*t),f=i[o],d=i[o+1],u=i[o+2];return i[o+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{s.width=s.height=0}}const an=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),zn=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(an),bt=135;function Ai({data:e,terrain:t,level:s,bearing:n=180,offset:i=[0,0],w:a,d:l,atlas:c,renderer:r,season:o,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&l>0)||!i.every(Number.isFinite)||!Number.isFinite(n))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=ma(p),g=r?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,y=v?38:90,M=v?6:12,S=v?28:64,w=_=>pt(_,n,i),j=s||f?.level||(()=>0),b=e.full||e,x=(e.roads||[]).filter(an),{visual:k}=Tn({...e,roads:x,full:e.full&&{...b,roads:b.roads||x}}),F=Zo(k,w,a,l,i),A=zn(b.buildings,e.buildings,e.extra),D=zn(b.land,e.land,e.distantBeach),C=D.filter(_=>_.kind==="wood"),N=D.filter(_=>_.kind==="field"),R=[],W=[],X=[],Y=[],oe=[];function te(_,L=0,ee=!0,se=!1){let Z=1/0,re=-1/0,ue=1/0,le=-1/0;for(const[pe,ye]of _.points)Z=Math.min(Z,pe),re=Math.max(re,pe),ue=Math.min(ue,ye),le=Math.max(le,ye);const[ie,we]=i;ie<Z-bt-L||ie>re+bt+L||we<ue-bt-L||we>le+bt+L||R.push({row:_,l:Z-L,r:re+L,b:ue-L,t:le+L,pad:L,closed:ee,fence:se})}for(const _ of[...A,...(e.distantBuildings||[]).filter(an)])te(_,.45);for(const _ of[...D,...(t?.coast||[]).filter(an)])(!_.kind||_.ocean||["water","beach"].includes(_.kind))&&te(_,1);for(const _ of zn(b.roads,k.roads,e.distantRoads))te(_,(_.width||5)/2+.45,!1);for(const _ of F)te({points:[_.a,_.b]},_.width/2+.22,!1,_.kind==="fence");for(const _ of e.gates||[])te({points:[_]},2.5,!1);for(const _ of e.gaps||[])te({points:[[_.west,_.north],[_.east,_.north],[_.east,_.south],[_.west,_.south]]});f?.group?.traverse?.(_=>{for(const L of _.userData.treeShadows||[])W.push(L)});function me(_,L,ee=!1){const[se,Z]=_,[re,ue]=w(_);if(Math.hypot(re,ue)+L>bt||Math.max(Math.abs(se),Math.abs(Z))+L>tt||Math.abs(re)<a/2+15+L&&Math.abs(ue)<l/2+15+L)return;for(const ie of R){if(se+L<ie.l||se-L>ie.r||Z+L<ie.b||Z-L>ie.t||ee&&ie.fence)continue;if((ie.row.points.length===1?(se-ie.row.points[0][0])**2+(Z-ie.row.points[0][1])**2:Le(ie.row,_,ie.closed))<=(ie.pad+L)**2)return}if(W.some(ie=>(ie.x-re)**2+(ie.z-ue)**2<(ie.r+L+.28)**2))return;const le=j(re,ue);if(Number.isFinite(le)){for(const[ie,we]of[[L,0],[0,L],[-L,0],[0,-L]]){const pe=j(re+ie,ue+we);if(!Number.isFinite(pe)||Math.abs(pe-le)>L*.65+.1)return}return{x:re,y:le,z:ue,r:L}}}let xe=0;for(const _ of F){if(_.kind!=="fence"||xe>=S)continue;const[L,ee]=_.a,se=_.b[0]-L,Z=_.b[1]-ee,re=Math.hypot(se,Z),ue=Math.ceil(re/2.5);for(let le=0;le<=ue&&xe<S;le++){const ie=me([L+se*le/ue,ee+Z*le/ue],.12,!0);if(!ie)continue;const{x:we,y:pe,z:ye}=ie;W.push(ie),xe++,Y.push([we,pe+.56,ye,.105,1.62,.105,0,6909545],[we,pe+1.4,ye,.14,.07,.14,0,9738644])}}const ve=(_,L)=>_[0]-L[0]||_[1]-L[1],V=Nn(x);let ce=V;V.length===x.length?k.roads!==x&&(ce=Nn(k.roads)):V.some(_=>_.points.length>2)&&(ce=Tn({roads:V}).visual.roads);for(const _ of ce){if(_.bridge||_.tunnel||_.ramp||_.motorroad||!["minor","service","tertiary","secondary"].includes(_.roadClass)||!(_.width>=2&&_.width<=14)||X.length>=M)continue;let L=14,ee=0;const se=_.points.reduce((Z,re,ue,le)=>ue?Z+Math.hypot(re[0]-le[ue-1][0],re[1]-le[ue-1][1]):0,0);for(let Z=1;Z<_.points.length&&X.length<M;Z++){const[re,ue]=_.points[Z-1],le=_.points[Z][0]-re,ie=_.points[Z][1]-ue,we=Math.hypot(le,ie);if(we>0&&we<2e3){for(;L<we&&X.length<M;L+=34)if(!(ee+L<4||se-ee-L<4)&&!(L<4&&Z>1&&!Rn(_.points[Z-2],_.points[Z-1],_.points[Z]))&&!(we-L<4&&Z+1<_.points.length&&!Rn(_.points[Z-1],_.points[Z],_.points[Z+1])))for(const pe of[1,-1]){const ye=pe*(_.width/2+4.6),Se=me([re+(L*le-ye*ie)/we,ue+(L*ie+ye*le)/we],1.24);if(!Se||X.some(Ne=>Math.hypot(Ne.x-Se.x,Ne.z-Se.z)<23))continue;const{x:Ae,y:Fe,z:Ie}=Se,Ce=8.65+.36*Math.sin(Ae+Ie),Ke=-Math.atan2(ie,le)-n*Math.PI/180+Math.PI/2;W.push(Se),X.push(Se),Y.push([Ae,Fe+Ce/2-.3,Ie,.21,Ce+.6,.21,0,10328462,!0],[Ae,Fe+Ce-.43,Ie,2.15,.13,.13,Ke,7169886]);for(const Ne of[-.91,-.49,.49,.91])Y.push([Ae+Math.cos(Ke)*Ne,Fe+Ce-.25,Ie-Math.sin(Ke)*Ne,.11,.24,.11,0,7831413]);break}ee+=we,L-=we}}}const ge=wo(c?.near),z=wo(c?.far),T=(_,L)=>ge?.(_,L)??z?.(_,L),K=(_,L)=>_.some(ee=>Le(ee,L,!0)===0);let B=13791;const O=()=>(B=B*16807%2147483647)/2147483647;function J(_,L){if(!(zt(e.coverGrid,..._,"field")>.4||N.some(ee=>Le(ee,_,!0)<=L*L)))return me(_,L)}function E(_){W.push(_);const{x:L,y:ee,z:se,r:Z}=_;oe.push([L,ee-.15,se,Z,.48+Z*(.55+.5*O()),Z*(.72+.28*O()),O()*6.283,new ze(.78+.42*O(),.8+.32*O(),.76+.38*O())])}const U=[];for(const _ of ce){if(_.bridge||_.tunnel||_.ramp||_.motorroad||!(_.width>=2&&_.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(_.roadClass))continue;const L=[];let ee=6;for(let se=1;se<_.points.length;se++){const[Z,re]=_.points[se-1],ue=_.points[se][0]-Z,le=_.points[se][1]-re,ie=Math.hypot(ue,le);if(ie>0&&ie<2e3){for(;ee<ie;ee+=11){const we=ee;for(const pe of[-1,1]){const ye=pe*(_.width/2+3.1),Se=[Z+(we*ue-ye*le)/ie,re+(we*le+ye*ue)/ie],Ae=Math.hypot(Se[0]-i[0],Se[1]-i[1]);Ae<bt&&L.push({p:Se,dist:Ae})}}ee-=ie}}L.sort((se,Z)=>se.dist-Z.dist||ve(se.p,Z.p)),L.forEach((se,Z)=>U.push({...se,rank:Z}))}for(const{p:_}of U.sort((L,ee)=>L.rank-ee.rank||L.dist-ee.dist||ve(L.p,ee.p))){if(oe.length>=(v?16:32))break;if(K(N,_))continue;const L=J(_,1.32+O()*1.15);!L||oe.some(([ee,,se])=>Math.hypot(L.x-ee,L.z-se)<8)||E(L)}const P=oe.length;if(ge||z||C.length||e.coverGrid?.length)for(let _=0;_<(v?380:760)&&oe.length<y;_++){const L=_*2.399963,ee=16+116*Math.sqrt(O()),se=i[0]+ee*Math.cos(L),Z=i[1]+ee*Math.sin(L),re=[se,Z];if(zt(e.coverGrid,se,Z)<.55&&!K(C,re)&&(!T(se,Z)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,ie])=>T(se+le,Z+ie)).length<3))continue;const ue=J(re,1.25+2.42*O());ue&&E(ue)}if(!oe.length&&!Y.length)return null;const H=new _t,q=new Kn,$=new ze;H.name="근경 식생·도로변 시설",H.userData.siteBackdrop=!0,H.userData.counts={trees:oe.length,roadside:P,poles:X.length,posts:xe},H.position.set(a/2,0,l/2),H.scale.x=-1;function fe(_,L,ee,se){const Z=new kt(L,ee,se.length);Z.name=_,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,se.forEach(([re,ue,le,ie,we,pe,ye,Se],Ae)=>{q.position.set(re,ue,le),q.scale.set(ie,we,pe),q.rotation.y=ye,q.updateMatrix(),Z.setMatrixAt(Ae,q.matrix),Z.setColorAt(Ae,$.set(Se))}),L.morphAttributes.position&&(se.forEach((re,ue)=>Z.setMorphAt(ue,{morphTargetInfluences:[re[8]?1:0]})),Z.morphTexture.needsUpdate=!0),H.add(Z)}Y.length&&fe("도로변 전주·울타리 기둥",Ps(Y),new ht,Y);let Q;if(oe.length){const _=aa(H,null);H.userData.applySeason({season:o});const L=[];for(let ee=0;ee<2&&ee<oe.length;ee++){const se=Un();Vn(se,0,0,.68,ee?2:89,0,!1);for(let le=0;le<(ee?4:6);le++){const ie=le*2.4+ee,we=.38+.13*Math.sin(5*le+ee),pe=se.pos.length;Vn(se,0,0,we,21+le*3,ie,!1,1.04+.23*Math.cos(le*3+ee));for(let ye=pe;ye<se.pos.length;ye+=3){const Se=Math.min(1,Math.max(0,(se.pos[ye+1]-1.1)*1.6))*(.97-we);se.pos[ye]+=Se*Math.cos(ie),se.pos[ye+2]+=Se*Math.sin(ie)}}let Z=0;for(let le=1;le<se.pos.length;le+=3)Z=Math.max(Z,se.pos[le]);const re=oe.filter((le,ie)=>ie%2===ee);for(const[le,,ie,we,pe]of re)L.push({x:le,z:ie,r:we,h:Z*pe});Gn(H,"근경 수목",se,_);const ue=H.children.at(-1);H.remove(ue),fe(ue.name,ue.geometry,ue.material,re)}if(delete H.userData.treeShadows,r?.domElement&&(Q=na([],L)),Q){if(s){const ee=Q.mesh.geometry;Q.mesh.geometry=Qn(ee,s,!0),ee.dispose()}Q.mesh.name="근경 수목 그림자",Q.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,o),H.add(Q.mesh)}}return{group:H,dispose(){H.removeFromParent(),Q&&(H.remove(Q.mesh),Q.dispose(),Q=null);for(const _ of H.children)_.dispose(),_.geometry.dispose(),_.material.dispose();H.clear()}}}const Pi=["asphalt","concrete","soil","gravel","grass"];function Fi(e,t,s){return t>e*.96&&t>s*1.095&&t>45?4:e>s*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function _i(e,t,s,n){return n<2048||s&&Math.min(e,t)<640?1024:2048}function Di(e){const t=document.createElement("canvas");t.width=t.height=32;const s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(e.near.texture.image,0,0,32,32);const n=s.getImageData(0,0,32,32).data,i=[0,0,0,0,0];for(let a=0;a<n.length;a+=4)i[Fi(...n.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,l)=>i[l]-i[a]).slice(0,2)]}async function Ii(e,t,s,n){const i="./ground-pbr/"+e+"/"+Pi[t]+"-"+s+".webp",a=await fetch(i,{mode:"same-origin",credentials:"omit",signal:n});if(!a.ok)throw Error("material");const l=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(n.aborted||l.width!==e||l.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const r=c.getContext("2d",{willReadFrequently:!0});return r.drawImage(l,0,0),r.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{l.close()}}async function Ei(e,t,s,n,i){const a=e*e*4,l=new Uint8Array(a*t.length);for(const[r,o]of t.entries())l.set(await Ii(e,o,s,n),r*a);const c=new va(l,e,e,t.length);return c.wrapS=c.wrapT=Ot,c.generateMipmaps=!0,c.minFilter=mt,c.magFilter=gt,c.anisotropy=i,s==="color"&&(c.colorSpace=mn),c.needsUpdate=!0,c}function Ri(e,t,s,n){const i=e.domElement,a=new AbortController,{signal:l}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ge},scanReady:{value:0},scanLight:{value:new Ge(...n.dir).normalize()}};let r=!1,o=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=Di(t),h=e.capabilities.getMaxAnisotropy(),p=_i(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>Ei(p,u,g,l,h)));if(o||l.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,i.dataset.groundDetail=String(p),s()}catch{o||(i.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){r||o||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(r=!0,i.dataset.groundDetail="loading",f())},dispose(){o=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),r&&delete i.dataset.groundDetail}}}const Mo=`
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
`;async function Ni(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},n]=await Promise.all([ga(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!n.ok||e.aborted)return null;const i=await n.arrayBuffer();if(e.aborted||i.byteLength!==1435119)return null;const{data:a,width:l,height:c,type:r}=new s().parse(i);if(l!==1024||c!==512||a.length!==4*l*c)return null;const o=new At(a,l,c,ba,r);return o.colorSpace=ya,o.wrapS=Ot,o.flipY=!0,o.generateMipmaps=!0,o.minFilter=mt,o.magFilter=gt,o.needsUpdate=!0,new Wt({side:To,depthWrite:!1,uniforms:{skyHDR:{value:o},horizon:{value:new ze},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function ko(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Bi({skyScene:e,renderer:t,wake:s}){const n=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),i=t?.domElement;let a=0,l=null,c=null,r=null,o=null,f,d=!1;function u(){a++,l&&n.material===c&&(n.material=l),l=null}function h(){i?.dataset?.aerial!=="active"&&u()}i?.addEventListener?.("neo-aerial",h);function p(){if(!r){const v=o=new AbortController;f=setTimeout(()=>v.abort(),12e3),r=Ni(v.signal).then(y=>y&&(d||v.signal.aborted)?(y.uniforms.skyHDR.value.dispose(),y.dispose(),null):c=y).catch(()=>null).finally(()=>clearTimeout(f))}return r}async function m(v,y=v){const M=l?.uniforms??n?.material?.uniforms,S=M?.night?.value||(M?.cover?.value??0)>.5;if(d||S||!n||i?.dataset?.aerial!=="active"||!ko(v,y))return u(),!1;const w=++a,j=n.material,b=c||await p();if(!b||d||w!==a||i.dataset.aerial!=="active"||n.material!==j||!ko(v,y))return!1;j!==b&&(l=j);const x=b.uniforms;return x.horizon.value.copy(l.uniforms?.horizon?.value??new ze(12374749)),x.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),x.targetAlt.value=v.alt*Math.PI/180,n.material=b,s?.(),!0}function g(){d||(d=!0,u(),i?.removeEventListener?.("neo-aerial",h),clearTimeout(f),o?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=r=o=null)}return{show:m,pause:u,dispose:g}}const So=[60,80],sn=`smoothstep(${So[0]}.,${So[1]}.,length(blendView))`,jn=new WeakMap;function ra(e){return jn.has(e)||jn.set(e,{value:0}),jn.get(e)}function zo(e,t=0){ra(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Li(e,t,s,n,i){const a=new Map;function l(r){const o=t?.__neoTexCache?.near,f=r?.material;if(!o||f?.map!==o||!f.isMeshBasicMaterial||!f.transparent||!r.userData.siteBackdrop||a.has(r))return;const d=f.clone(),u=r.geometry.parameters,h=r.position,p=({position:m})=>new Ge((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(n?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(n),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ra(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),n&&(m.uniforms.yardKey={value:p(i[0])},m.uniforms.yardFill={value:p(i[1])},m.uniforms.yardRatio={value:new Gt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${sn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${n?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},r.material=d,a.set(r,()=>{r.material===d&&(r.material=f),d.dispose()})}for(const r of e.children)l(r);const c=r=>l(r.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const r of a.values())r();a.clear()}}const Xn=Math.PI/180,Ti=2*Math.PI*6378137,Ui=Math.atan(Math.sinh(Math.PI))/Xn,Vi=19,Gi=(e,t)=>(e%t+t)%t,st=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Oi(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Wi(e,t,s){const{c:n,s:i}=e;return[-t*n+s*i,-t*i-s*n]}function la(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function qi(e,t){return la(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ca(e,t,[s,n,i]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,n],[s+i,n],[s+i,n+i],[s,n+i]]}}function jo(e,t,s,n,i){const{x:a,y:l,n:c,step:r}=Oi(e,t),o=n/r,f=Math.floor(a-o),d=Math.ceil(a+o),u=Math.max(0,Math.floor(l-o)),h=Math.min(c,Math.ceil(l+o)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>i)return null;const g=(M,S)=>Wi(e,(M-a)*r,(l-S)*r),v=[];for(let M=u;M<h;M++)for(let S=f;S<d;S++){const w={z:t,x:Gi(S,c),y:M},j=[g(S,M),g(S+1,M),g(S+1,M+1),g(S,M+1)];v.push(ca({tile:w,col:S-f,row:M-u,inner:s,outer:n,corners:j},w,[0,0,1]))}const y={z:t,columns:p,rows:m,metresPerTile:r,west:(f-a)*r,north:(l-u)*r,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:y}}function Xi(e={}){const{origin:t,offset:s=[0,0],bearing:n=180,nearRadius:i=170,farRadius:a=920,farZoom:l=16,maxTiles:c=74}=e||{},{longitude:r,latitude:o}=t||{};if(!Array.isArray(s)||s.length!==2||![r,o,n,i,a,...s].every(Number.isFinite)||Math.abs(r)>180||Math.abs(o)>Ui||!(i>0&&a>i)||![16,17].includes(l)||!Number.isSafeInteger(c)||c<0)return st("invalid");const f=o*Xn,d=n%360*Xn,u=Ti*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(r+180)/360+s[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-s[1]/u};if(Math.abs(s[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return st("extent");const p=jo(h,Vi,0,i,c);if(!p)return st("budget");const m=p.cells;for(let g=l;g>=16;g--){const v=jo(h,g,i,a,c-m.length);if(!v)continue;const y=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:i,farRadius:a,farZoom:g,near:m,far:y,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...y].map(M=>M.tile)}}return st("budget")}function Hi(e,t){if(e?.mode!=="aerial")return st(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return st("incomplete");const n=[...e.near,...e.far],i=[];for(let a=0;a<n.length;a++){const l=n[a],c=s[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return st("missing");if(!la(l.tile,c.tile))return st("mismatch");const r=qi(l.tile,c.source);if(!r)return st("mismatch");i.push(ca(l,c.source,r))}return{...e,near:i.slice(0,e.near.length),far:i.slice(e.near.length)}}function Ki(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Yi({z:e,x:t,y:s}){const n=Ki(e);if(![t,s].every(i=>Number.isInteger(i)&&i>=0&&i<n))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const yt=({z:e,x:t,y:s})=>[e,s,t].join("/"),Co=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function xn(e){try{e?.close()}catch{return!1}}async function $i(e,t,s,n){const i=await t(e,{method:"GET",cache:"no-store",signal:n,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=i?.headers?.get("Content-Type")||"";if(n.aborted||!i?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return i?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await i.blob();if(n.aborted||!(l?.size>=4096))return null;const c=await s(l,{signal:n});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(xn(c),null):c}function Zi(e,t,s){return new Promise(n=>{const i=new AbortController;let a=!1;function l(o){if(a){xn(o);return}a=!0,clearTimeout(r),s.delete(c),n(o)}function c(){l(null),i.abort()}const r=setTimeout(c,t.timeoutMs);s.add(c),$i(e,t.fetchImpl,t.decode,i.signal).then(l,()=>l(null))})}function Ji(e,t,s){s.users++;const n=e.z!==t.z,i=s.image.width/(n?2:1),a=s.image.height/(n?2:1);let l=!1;return{tile:e,source:t,sw:i,sh:a,sx:n?e.x%2*i:0,sy:n?e.y%2*a:0,get bitmap(){return l?null:s.image},release(){l||(l=!0,--s.users===0&&(xn(s.image),s.image=null))}}}function Qi({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:n=8e3,concurrency:i=4}={}){if(!Number.isInteger(i)||i<1||!Number.isFinite(n)||n<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:n},l=new Set;let c=0;function r(){for(;c<i&&l.size;){const u=l.values().next().value;l.delete(u),u()}}function o(u,h){return new Promise((p,m)=>{function g(){l.delete(v),p(null)}function v(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,r()})}l.add(v),h.add(g),r()})}async function f(u,{signal:h}={}){const p=Array.from(u,Yi),m=new Set,g=new Map,v=()=>{for(const w of m)w();m.clear()};function y(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(w,j){if(!e||!t||h?.aborted)return null;let b;try{b=e({...w,path:yt(w)})}catch{return null}if(!b)return null;for(let x=0;x<j&&!h?.aborted;x++){const k=await Zi(b,a,m);if(k)return{image:k,users:0}}return null}async function S(w,j){const b=[];for(const F of w){const A=yt(F);g.has(A)||(g.set(A,null),b.push(F))}let x=0;async function k(){for(;x<b.length&&!h?.aborted;){const F=b[x++],A=await o(()=>M(F,j),m);g.set(yt(F),A)}}await Promise.all(Array.from({length:Math.min(i,b.length)},k)),y()}y(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const w=p.filter(b=>b.z>0&&!g.get(yt(b)));w.length&&await S(w.map(Co),1),y();const j=p.map(b=>{const x=g.get(yt(b))||!b.z?b:Co(b),k=g.get(yt(x));return k?Ji(b,x,k):null});return{tiles:j,release(){for(const b of j)b?.release()}}}finally{h?.removeEventListener("abort",v);for(const w of g.values())w&&!w.users&&xn(w.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const er=Qi({urlFor:({path:e})=>Wa({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),wt=256;function Yt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function tr(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const n of t.splice(0))n.dispose(),n.image.width=n.image.height=0}return{textures:t,dispose:s}}function Ao(e,t,s,n,[i,a],l){const c=document.createElement("canvas");c.width=e.columns*wt,c.height=e.rows*wt;try{const r=c.getContext("2d");if(!r)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:y,sh:M}=s[n+u];r.drawImage(m,g,v,y,M,h*wt,p*wt,wt,wt)}if(r.isContextLost?.())throw new Error("Aerial canvas lost");const o=new Hn(c);l.push(o),o.colorSpace=mn,o.flipY=!1;const f=e.west+i,d=e.north+a;return{texture:o,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(r){throw c.width=c.height=0,r}}async function nr({pin:e,offset:t=[0,0],bearing:s=180,signal:n}={}){if(Yt(n),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const i=Xi({origin:e,offset:t,bearing:s,nearRadius:110,farRadius:850,farZoom:16});if(i.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:c}=tr(n);let r,o=!1;try{r=await er.loadTiles(i.tiles,{signal:n}),Yt(n);const f=Hi(i,r);if(f.mode!=="aerial")return null;const d=Ao(f.nearGrid,f.near,r.tiles,0,a,l),u=Ao(f.farGrid,f.far,r.tiles,f.near.length,a,l);return Yt(n),n?.addEventListener("abort",c,{once:!0}),o=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Yt(n),f?.name==="AbortError")throw f;return null}finally{r?.release(),o||c()}}const Po=3;function or({radius:e=50,w:t,d:s,offset:n=[0,0],bearing:i=180}){if(![e,t,s,i,...n].every(Number.isFinite)||n.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=i*Math.PI/180;return{radius:e,inner:e-Po,outer:e+Po,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:n[0],north:n[1]}}function ar(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),n=s?e.near:e,i=s?e.far:e;for(const a of[n,i]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(n.west<i.west||n.east>i.east||n.north>i.north||n.south<i.south)throw Error("misaligned bounds");if(Math.min(t.east-i.west,i.east-t.east,t.north-i.south,i.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:n,far:i}}function sr(e,{near:t,far:s}){const n=i=>new no(i.west,i.north,1/(i.east-i.west),1/(i.south-i.north));return{blendCentre:{value:new Gt(e.x,e.z)},blendGrid:{value:new no(e.c,e.s,e.east,e.north)},blendNearBounds:{value:n(t)},blendFarBounds:{value:n(s)},blendRange:{value:new Gt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function $t(e,t,s){const n=e.indexOf(t);if(n<0||e.indexOf(t,n+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function ir(e,t,s){const n=e.clone(),i=!!s.scanReady&&["road","ground","cover"].includes(t);return n.userData={...e.userData},n.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v4:"+t+i,n.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,s),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+$t(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${i?Mo:""}
   `+$t(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${sn};
    float fade=min(siteFar,eyeFar);
    ${i?`
    if(scanReady>.5 && eyeFar<1. && halfWidth>0. && surface==0. && flags.w==0.){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=scanFinish(enBlend,vec3(0.),gl_FragColor.rgb,0.,1.);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+$t(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${sn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${i?Mo:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+$t(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${sn};
     float siteFar=${t==="ground"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
     float photoWeight=min(siteFar,eyeFar);
     vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
     vec2 uvN=(enBlend-blendNearBounds.xy)*blendNearBounds.zw;
     vec2 uvF=(enBlend-blendFarBounds.xy)*blendFarBounds.zw;
     float fBlend=photoWeight*smoothstep(0.,5.,blendMargin(uvF,blendFarBounds));
     float detailBlend=smoothstep(0.,8.,blendMargin(uvN,blendNearBounds));
     vec4 sampleBlend=mix(texture2D(blendFar,uvF),texture2D(blendNear,uvN),detailBlend);
     // On a steep face the top-down image is too foreshortened at eye
     // level. Retain the terrain finish when viewing that slope edge-on.
     ${t==="ground"&&a.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     ${i?`
     if(scanReady>.5 && eyeFar<1.){
      // 4-8 m low-pass colour, never a stretched photograph underfoot.
      vec3 tint=mix(textureLod(blendFar,uvF,1.6).rgb,textureLod(blendNear,uvN,4.6).rgb,detailBlend);
      vec3 srgb=linearToOutputTexel(vec4(tint,1.)).rgb*255.;
      float kind=srgb.g>srgb.r*.96&&srgb.g>srgb.b*1.095&&srgb.g>45.?4.:
        srgb.r>srgb.b*1.17&&srgb.r>srgb.g*1.025?2.:srgb.g<91.?0.:srgb.g>135.?1.:3.;
      vec3 finish=scanFinish(enBlend,tint,gl_FragColor.rgb,kind,0.);
      float padDistance=length(max(abs(blendXY)-blendCentre,vec2(0.)));
      float influence=${t==="ground"?"smoothstep(.12,.30,padDistance)":"1."};
      gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,influence*(1.-smoothstep(60.,80.,length(blendView))*(1.-siteFar)));
     }`:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
    }
  `)},n}function rr({ground:e,group:t,options:s,atlas:n,detail:i,verify:a}){const l=or(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=ar(n,l),r={...sr(l,c),...i?.uniforms},o=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of o)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=ir(g,m,r);o.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)h(p,"road");else{if(m.edge)return;m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")}});for(const p of o)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return i&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),i.consider(g)}),{restore:u}}catch(p){throw u(),p}}function lr(e,t,s){const n=e.getContext();if(n.isContextLost())return!1;for(let f=0;;f++){const d=n.getError();if(d===n.NO_ERROR)break;if(f>=4||d!==n.INVALID_ENUM&&d!==n.INVALID_VALUE&&d!==n.INVALID_OPERATION)return!1}if(n.isContextLost())return!1;const i=new wa(2,2),a=e.getRenderTarget(),l=e.debug,c=l.onShaderError,r=l.checkShaderErrors;let o=!0;try{return l.onShaderError=()=>{o=!1},l.checkShaderErrors=!0,e.setRenderTarget(i),e.render(t,s),o&&!n.isContextLost()&&n.getError()===n.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=r,l.onShaderError=c,i.dispose()}}function Zt(e=180){const n=Math.PI/180,i=(135-e)*n,a=Math.cos(46.2*n);return{alt:46.2,az:135,dir:[Math.sin(i)*a,Math.sin(46.2*n),-Math.cos(i)*a]}}function cr(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Jt=new WeakMap;function fr(e,t,s){let n=Jt.get(e);if(n?.key!==t){n?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),c=nr({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));n={key:t,controller:a,pending:c},Jt.set(e,n)}const i=n.owner={};return{key:t,pending:n.pending,release(){n.owner!==i||Jt.get(e)!==n||(Jt.delete(e),n.controller.abort())}}}function ur({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a},l,c){const r=n.domElement;let o,f,d,u,h,p=0;function m(S){!r?.dataset||r.dataset.aerial===S||(r.dataset.aerial=S,r.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,o?.release(),o=null}function v(){++p,zo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function y(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=o;o=null,S&&queueMicrotask(S.release)}function M(S,w,j){const{pin:b,offset:x=[0,0],bearing:k=180,data:F}=S;if(!w||!F||!b||S.regional||!ro(globalThis.location)){y();return}if(d===S){m("fallback");return}d=null;const A=[b.latitude,b.longitude,...x].join("/"),D=++p;A!==o?.key&&(g(),o=fr(r,A,{pin:b,offset:x,bearing:k})),m("loading"),o.pending.then(C=>{if(D===p){try{if(!C||!ro(globalThis.location)){d=S,g(),m("fallback");return}const N={w:i,d:a,bearing:k,offset:x,radius:cr(F)},R=!S.day||S.day==="now"?Zt(k):S.sun;h??=Ri(n,C,c,R?.dir?R:Zt(k)),R?.dir&&h.uniforms.scanLight.value.set(...R.dir).normalize(),f={layer:rr({ground:l,group:w.group,options:N,atlas:C,detail:h,verify:()=>lr(n,e,s)}),layout:w};try{const X=Mi({...S,w:i,d:a,level:w.level,atlas:C,renderer:n,sun:R});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}try{f.nature=Ai({...S,w:i,d:a,level:w.level,atlas:C,renderer:n,sun:R,layout:w}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}w.setAerial(!0),zo(e,N.radius),(!S.day||S.day==="now")&&j(Zt(k)),m("active"),u??=Bi({skyScene:t,renderer:n,wake:c}),u.show(Zt(k),S).catch(()=>u?.pause())}catch{const N=!!f;y(),d=S,N&&j(S.sun),m("fallback")}c()}})}return{pause:v,show:M,dispose:y}}const Ut={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Fo={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function dr(e,t){const s=new AbortController,{signal:n}=s,i={url:e,texture:null,dispose(){s.abort(),i.texture?.dispose(),i.texture?.image.close(),i.texture=null}};return fetch(e,{signal:n}).then(async a=>{if(!a.ok||n.aborted)return;const l=await a.blob();if(n.aborted)return;const c=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(n.aborted){c.close();return}const r=new za(c);r.flipY=!1,r.colorSpace=mn,r.wrapS=Ot,r.needsUpdate=!0,i.texture=r}).catch(()=>{}),i}const Cn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function hr(e){return()=>(e=e*16807%2147483647)/2147483647}function pr(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new At(t,128,128,Lo);return s.wrapS=s.wrapT=Ot,s.generateMipmaps=!0,s.magFilter=gt,s.minFilter=mt,s.needsUpdate=!0,s}const fa=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function mr({profile:e,weather:t,night:s,season:n,mapped:i,grain:a,haze:l,horizon:c,lightDir:r,join:o}){return new Wt({side:To,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:o,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:c},night:{value:s},cover:{value:e.clouds},lightDir:{value:r},sky:{value:s?new ze(529970):new ze(n.sky).lerp(l.value,e.clouds*.83)},autumn:{value:n===Ut.autumn},photoWeight:{value:i||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${fa}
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
      }`})}function gr(e,t,s,n){const i=e.material,a=e.material=i.clone();return a.blending=ka,a.blendSrcAlpha=Sa,a.customProgramCacheKey=()=>i.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,c){i.onBeforeCompile.call(this,l,c),l.uniforms.siteJoin=t,l.uniforms.siteGrain=s,l.uniforms.siteSnow={value:n},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{i.map=a.map,e.material=i,a.dispose()}}function xr({w:e,d:t,h:s,size:n,weather:i,night:a,grain:l,haze:c,time:r}){const o=new it(new jt(n*14,n*14),new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:c,time:r,height:{value:s},size:{value:n},halfSize:{value:new Gt(e/2,t/2)},snow:{value:i==="snow"},rain:{value:i==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${fa}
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
      }`}));return o.name="site-weather-ground",o.rotation.x=-Math.PI/2,o.position.set(e/2,.039,t/2),o}function vr({size:e,w:t,d:s,h:n,weather:i,random:a,time:l,renderer:c,night:r}){const o=i==="snow",f=o?1:2,d=(c?.domElement?.width<850?1900:3900)*(o?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=a()-.5,u[v+1]=a(),u[v+2]=a()-.5,o||u.copyWithin(v+3,v,v+3)}const h=new ct;h.setAttribute("position",new Ft(u,3));const p=new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:o},night:{value:r},size:{value:e},room:{value:new Ge(t/2+.35,n+.45,s/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=o?new ja(h,p):new Ca(h,p);return m.name=o?"site-snow":"site-rain",m.position.set(t/2,0,s/2),m.renderOrder=6,m.frustumCulled=!1,m}function br(e){const t=new Uint8Array(36864);for(let n=0;n<1040;n++){const i=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+i*Math.cos(a)),c=Math.round(48+i*Math.sin(a)),r=72+e()*127+c*.51;for(let o=-2;o<=2;o++)for(let f=-2;f<=2;f++)o*o+f*f>2||t.set([r,r,r,255],((c+o)*96+l+f)*4)}const s=new At(t,96,96);return s.generateMipmaps=!0,s.magFilter=gt,s.minFilter=mt,s.needsUpdate=!0,s}function yr({group:e,w:t,d:s,size:n,season:i,random:a,weather:l},c,r){const o=Uo.clamp(n*.5,10,19)+6.5,f=i===Ut.winter;for(const d of[-1,0,1]){const u=new _t;u.name="site-trees",u.position.set(t/2+d*(t/2+o),0,d?s/2:s+o),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?s:t)+o*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new kt(new In(.64,1,1,6),new ht({color:6508610}),p*9),g=new kt(new In(1,1,.085,16),new ht({color:l==="snow"?14213869:6577746}),p),v=new kt(new jt,new ht({map:r,alphaTest:.43,side:Pt}),p*99),y=new kt(new jt(5,5),new Wt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);y.renderOrder=2,u.add(m,g,v,y);const M=new Kn,S=new Ge(0,1,0),w=new ze,j=(b,x,k,F)=>{const A=k.clone().sub(x);M.position.lerpVectors(x,k,.5),M.scale.set(F,A.length(),F),M.quaternion.setFromUnitVectors(S,A.normalize()),M.updateMatrix(),m.setMatrixAt(b,M.matrix)};for(let b=0;b<p;b++){const x=h*((b+.38+a()*.24)/p-.5),k=a()*3.1,F=3.9+a()*2.7,A=new Ge(x,0,k),D=i.leaves[(b+d+1)%i.leaves.length];M.position.set(x,.043,k),M.rotation.set(0,0,0),M.scale.set(.76,1,.76),M.updateMatrix(),g.setMatrixAt(b,M.matrix),M.position.y=.055,M.rotation.x=-Math.PI/2,M.scale.set(1,1,1),M.updateMatrix(),y.setMatrixAt(b,M.matrix),j(9*b,A,new Ge(x,F*.93,k),F*.018);for(let C=0;C<9;C++){const N=C*2.4+x,R=.45+C*.062,W=F*(f?(1-R)*.29:(1-R)*.41),X=new Ge(x+W*Math.cos(N),F*R,k+W*Math.sin(N));C<8&&j(9*b+C+1,new Ge(x,F*(R-.21),k),X,F*.006);for(let Y=0;Y<11;Y++){M.position.copy(X),M.position.x+=(a()-.5)*1.5,M.position.z+=(a()-.5)*1.5,M.position.y+=a()*.55,M.rotation.set((a()-.5)*2,Y*1.76,a()-.5);const oe=F*(.19+a()*.13)*(f?1.3-R*.84:1);M.scale.set(oe,oe*(f?.75:1),1),M.updateMatrix();const te=b*99+C*11+Y;v.setMatrixAt(te,M.matrix),w.setHex(D).multiplyScalar(.69+a()*.46+R*.31),l==="snow"&&w.lerp(new ze(15134450),Y%3===0?.47:.12),v.setColorAt(te,w)}}}}}function wr({scene:e,skyScene:t,camera:s,renderer:n,w:i,d:a,h:l,sun:c,sunRoof:r}){const o=e.userData.__neoBounds?.topH||l||4,f=Math.max(i,a,o,8),d=t?.children.find(b=>b.isMesh&&b.geometry.type==="SphereGeometry"),u=e.children.find(b=>b.userData.reviewGround),h=u?.material,p=e.children.find(b=>b.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,y=null;function M(){y?.dispose(),y=null}function S(){if(!g)return;const{group:b,sky:x,original:k,lights:F,grain:A,foliage:D}=g;e.remove(b),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),n&&(n.toneMappingExposure=k.exposure,n.shadowMap&&(n.shadowMap.needsUpdate=!0));for(const{light:C,color:N,intensity:R}of F)C.color.copy(N),C.intensity=R;b.traverse(C=>{C.isInstancedMesh&&C.dispose(),C.material?.dispose(),C.geometry?.dispose()}),x?.dispose(),A.value.dispose(),D?.dispose(),g=null}function w(b){if(!g)return!1;const{animated:x,original:k,sky:F,sides:A}=g,D=y?.texture,C=D&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=D||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!D),s){const N=s.position,R=N.x-i/2,W=N.z-a/2,X=Math.hypot(R,N.y-o*.4,W);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(N.y)/(f*5.75))),n&&g.darkMap){const Y=Uo.smoothstep(X/f,3,13);n.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,X-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:oe}of A)Y.visible=N.y>o+9||(oe?oe*R:W)<Math.hypot(R,W)*.25}if(x){const N=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(b)?b:(N-v)/1e3)),v=N}return x||!!C}function j(b){if(S(),!b){y&&queueMicrotask(()=>{g||M()});return}const{weather:x="clear",night:k=!1,mapped:F=!1}=b,A=Object.hasOwn(Cn,x)?Cn[x]:Cn.clear,D=Object.hasOwn(Ut,b.season)?Ut[b.season]:Ut.summer,C=hr(32873),N=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:n?.toneMappingExposure},W=[c,r].filter(Boolean).map(B=>({light:B,color:B.color.clone(),intensity:B.intensity})),X=c?c.position.clone().sub(c.target.position).normalize():new Ge(.5,.8,-.3).normalize(),Y=new _t,oe=[];Y.name="site-atmosphere";const te={value:pr(C)},me={value:new ze(qo(x,k))},xe=me.value.clone();if(!F&&x!=="fog"){const B=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;xe.lerp(new ze(B),.89)}const ve={value:0};!F&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=gr(u,ve,te,x==="snow"));const V={size:f,w:i,d:a,h:o,season:D,profile:A,weather:x,night:k,mapped:F,group:Y,renderer:n,random:C,time:m,grain:te,haze:me,horizon:xe,lightDir:X,join:ve},ce=d?mr(V):null,ge=ce&&!k&&!F&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Fo,b.season)?Fo[b.season]:null;(y?.url||null)!==ge&&(M(),ge&&(y=dr(ge,globalThis.__neoLowMem||n?.capabilities?.maxTextureSize<2048)));const z=F||ge?null:br(C),T=b.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:Y,sky:ce,mapped:F,darkMap:k&&F,grain:te,foliage:z,lights:W,sides:oe,join:ve,range:A.range,animated:N,minSpan:x==="fog"?10:F?T:17},d&&(d.material=ce),e.fog=new Ma(xe,0,f*A.range),n&&(n.toneMappingExposure=R.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&X.copy(c.position).sub(c.target.position).normalize();for(const{light:B}of W)B.intensity*=k?.52:A.sunlight,B.color.lerp(new ze(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new ze(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:A.sunlight),z&&yr(V,oe,z);const K=[];if(k){const B=Math.max(9,Math.min(35,f*.86)),O=new oo(16766639,B*B*3.42,B*3.6,2);O.position.set(i*.72,o*1.45,-B);const J=new oo(9812976,B*B*1.9,B*3.6,2);J.position.set(-B*1.1,o*1.55,a*.91),F&&(O.position.set(i*.76+B*.25,o*1.6,-B*.8),J.position.set(-B*.76,o*1.68,a+B*.63),O.intensity*=1.58,J.intensity*=2.12),K.push(O,J),Y.add(O,J)}F&&(R.resetPaving=Li(e,n,x,k,K)),(x==="rain"||x==="snow")&&Y.add(xr(V)),(x==="rain"||x==="snow")&&Y.add(vr(V)),Y.traverse(B=>{B.userData.siteBackdrop=!0,B.userData.__noGtao=!0}),e.add(Y),v=performance.now(),w(0),n?.shadowMap&&(n.shadowMap.needsUpdate=!0)}return{apply:j,update:w,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),M()}}}function Mr(e,t,s,n,i,a,l){const c=i-s,r=l-n;let[o,f]=e.at(-1);for(const[d,u]of e){const h=d-o,p=u-f,m=c*p-r*h;if(Math.abs(m)>1e-8){const g=((o-s)*p-(f-n)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((o-s)*r-(f-n)*c)/m;if(v>=0&&v<=1)return!0}}o=d,f=u}return!1}function _o({mesh:e,parts:t},s,n,i,a,l){let c=!1,r=0;for(const u of t){const h=l||!s.some(([p,m])=>u.rings.some(g=>Mr(g,u.H,p,m,n,i,a)));h&&r++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=r>0,!r)return!0;const o=e.geometry;if(r===t.length&&!o.index)return!0;if(!o.index){const u=o.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);o.setIndex(new Ft(h,1).setUsage(Aa))}const f=o.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,o.setDrawRange(0,d),!0}const Do=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function kr(e){const t=new Map,s=[];function n(i,a,l){const c=i,r=a==="ipark2021";if(t.has(c))return t.get(c);const o=document.createElement("canvas"),f=a==="raemian2021"?384:128;o.width=r?f:512,o.height=r?512:f;const d=o.getContext("2d");if(!d)return;d.translate(o.width/2,o.height/2),r&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(i).width));d.font="bold "+u+"px sans-serif",d.fillText(i,0,0);const h=new Hn(o);h.colorSpace=mn,h.anisotropy=4;const p=new No({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),Do.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,y=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-y/2,v,y),r){const M=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>M,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+M)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=Do.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(i,a,l,c,r,o,f,d,u){if(!globalThis.document||!l)return;const h=Math.hypot(o,f);if(dn(h)<6)return;const p=u?.mark,m=n(l,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,y=d*(u?.signHeight??.78),M=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-y-.55)*2/g);if(M<=0)return;const S=new it(new jt(M,M*g),m);S.name="단지 외벽 · "+l,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+o*v-f*.07/h,y+(a.base||0),r+f*v+o*.07/h),S.rotation.y=-Math.atan2(f,o),S.scale.x=-1,s.push({owner:a,mesh:S}),i.add(S)},show(i){for(const{mesh:a,owner:l}of s)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=i?.48:.95},dispose(){for(const i of t.values())i.map.dispose(),i.dispose();t.clear()}}}const rn=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function Sr(e,t,{kind:s,levels:n,hall:i}){const a=rn,l=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return l==="warehouse"?a.warehouse:l==="factory"?a.factory:i>=32&&n===1?a.warehouse:a.factory;if(l==="apartments")return a.apartment;if(l==="house"||l==="detached"||l==="terrace")return a.house;if(l==="retail"||l==="supermarket"||l==="commercial")return a.shop;if(e.residential)return n>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(l==="warehouse")return a.warehouse;if(l==="factory"||l==="industrial")return a.factory;if(i>0&&n===1)return i>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&n>=2&&n<=5&&s!==5?a.shop:a.other}const zr=900,Qt=.72,Io=12;function jr(e){const t=e.length,s=e.map(([c,r],o)=>{const[f,d]=e[(o+1)%t],u=Math.hypot(f-c,d-r);return{x:c,z:r,l:u,dx:(f-c)/u,dz:(d-r)/u}});let n=1/0,i=1;const a=[];for(let c=0;c<t;c++){const r=s.at(c-1),o=s[c],f=1+r.dx*o.dx+r.dz*o.dz;if(f<.22)return null;const d=(r.dz+o.dz)/f,u=-(r.dx+o.dx)/f;i=Math.max(i,Math.hypot(d,u)),a.push([d,u]);for(const h of s){if(h===r||h===o)continue;const p=o.x-h.x,m=o.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));n=Math.min(n,Math.hypot(p-g*h.dx,m-g*h.dz))}}const l=Math.min(.26,.41*n/i);return l>=.075?{edges:s,inner:a.map(([c,r],o)=>[s[o].x+l*c,s[o].z+l*r])}:null}function Cr(e){const t=e.reduce((l,c)=>l+c.x,0)/e.length,s=e.reduce((l,c)=>l+c.z,0)/e.length;let n=null,i=-1/0;function a(l,c){let r=!1,o=1/0;for(const d of e){const u=l-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));o=Math.min(o,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(r=!r)}const f=Math.min(o,6)-.06*Math.hypot(l-t,c-s);r&&o>4.16&&f>i+1e-6&&(i=f,n=[l,c])}a(t,s);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return n}function Ar({ring:e,H:t,U:s,V:n,shell:i,roof:a,quad:l,budget:c}){const r=e.length,o=2*r;if(r>36||o>c)return null;const f=jr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=i.clone().multiplyScalar(1.09),m=([x,k])=>{const F=x-e[0][0],A=k-e[0][1];return[x,t+Qt,k,(F*s+A*n)/4,(-F*n+A*s)/4,-1]},g=([x,k],F)=>[x,t+F,k];for(let x=0,k=r-1;x<r;k=x++)l(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),l(g(d[x],0),g(d[k],0),g(d[k],Qt),g(d[x],Qt),h);const v={rise:Qt,quads:o};if(t<24||c-o<Io)return v;const y=Cr(u);if(!y)return v;const M=(x,k,F,A=!1)=>[y[0]+x*s-k*n,t+F,y[1]+x*n+k*s,x/3,k/3,A?-1:0],S=(x,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([A,D])=>M(A*(2.45+k),D*(1.65+k),x,F)),w=S(.035,0),j=S(1.93,0),b=S(2.12,.09);l(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)l(w[k],w[x],j[x],j[k],i),l(j[k],j[x],b[x],b[k],h);l(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])l(M(-1.5,x,.93),M(-.1,x,.93),M(-.1,x,1.52),M(-1.5,x,1.52),h);return v.quads+=Io,v}const Pr=new Set(["primary","secondary","tertiary"]),Fr=new Set(["minor","residential","unclassified","service"]),ua=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),hn=e=>!!e&&e!=="no"&&e!=="0",da=e=>hn(e.bridge)||hn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function _r(e){const t=Pr.has(e.roadClass);return(t||Fr.has(e.roadClass))&&!hn(e.ramp)&&!hn(e.motorroad)&&!da(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Dr(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||da(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(ua))return;const n=s.map(t),[i,a]=n[0],[l,c]=n.at(-1),r=Math.hypot(l-i,c-a);if(!Number.isFinite(r)||r<2||r>74)return;const o=(l-i)/r,f=(c-a)/r;let d=0;for(const[u,h]of n){const p=(u-i)*o+(h-a)*f;if(p<d-.06||Math.abs((u-i)*f-(h-a)*o)>.62)return;d=p}return{x:i,z:a,dx:o,dz:f,length:r,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ir(e,t){const s=[];for(const n of e.roads){if(!n||!_r(n)||!Array.isArray(n.points)||n.points.length<2)continue;if(s.length+n.points.length>6144)return[];if(!n.points.every(ua))continue;const i=n.points.map(t),a=n.width/2,l=Qo(i,a+.45),c=[];let r=0;for(let o=1;o<i.length;o++){const[f,d]=i[o-1],[u,h]=i[o],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:r,r:a,line:n,edges:c,p:l[o-1],q:l[o]};c.push(v),s.push(v),r+=p}}return s}function Er(e,t){const s=[];for(const n of t){const i=n.dz*e.dx-n.dx*e.dz;if(Math.abs(i)<.86)continue;const a=e.x-n.x,l=e.z-n.z,c=(l*e.dx-a*e.dz)/i;if(c<-.001||c>n.len+.001)continue;const r=(l*n.dx-a*n.dz)/i,o=r*Math.abs(i),f=(e.length-r)*Math.abs(i);if(Math.min(o,f)<n.r*.48)continue;const d=n.start+Math.max(0,Math.min(c,n.len));if(s.some(m=>m.e.line===n.line&&Math.abs(m.at-d)<.01))continue;if(s.length>=4)return[];const u=n.r-.42,h=-Math.min(u,(i>0?o:f)-.12),p=Math.min(u,(i>0?f:o)-.12);p-h<2||s.push({e:n,at:d,s:r,lo:h,hi:p,skew:(n.dx*e.dx+n.dz*e.dz)/i})}return s.sort((n,i)=>n.s-i.s),s.some((n,i)=>i&&n.s-s[i-1].s<n.e.r+s[i-1].e.r-.1)?[]:s}function Rr(e,{e:t,at:s,lo:n,hi:i,skew:a},l,c,r){const o=Math.min(e.half,t.r*.88),f=e.kind===1?[[-o,-o+.14],[o-.14,o]]:e.kind===3?[[-o,-.16],[.16,o]]:[[-o,o]],d=e.kind===1?1:Math.max(3,Math.round((i-n)/.92)),u=(i-n)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const y=n+v*u+h,M=n+(v+1)*u-h,S=s+(y+M)*a*.5,w=e.kind===1?(M-y)*a*.5:0;for(const[j,b]of f){const x=S+j,k=S+b,F=x-Math.abs(w),A=k+Math.abs(w);if(m=Math.min(m,F),g=Math.max(g,A),F<0||A>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=A)break;if(D.start+D.len<=F)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=r)return;const C=(R,W)=>{const X=Math.min(1,Math.max(0,(R-D.start)/D.len)),Y=(D.p?.[0]??D.dz)*(1-X)+(D.q?.[0]??D.dz)*X,oe=(D.p?.[1]??-D.dx)*(1-X)+(D.q?.[1]??-D.dx)*X;return[D.x+D.dx*D.len*X+W*Y,.132,D.z+D.dz*D.len*X+W*oe]},N=[C(x+w,M),C(x-w,y),C(k-w,y),C(k+w,M)];if(![0,2].some(R=>N.every(W=>W[R]>(R===0?l:c)/2+.35)||N.every(W=>W[R]<-(R===0?l:c)/2-.35)))return;p.push(N)}}}return p.length?{pieces:p,start:m,end:g}:null}function Nr(e,t,s,n,i=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const l=Ir(e,t);if(!l.length)return[];const c=globalThis.window?.__neoMemTier?176:416,r=[],o=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Dr(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=l.length)<0||r.length>=c)break;if(!En([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],s/2+.35,n/2+.35))for(const h of Er(u,l)){const p=h.e.line,m=o.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Rr(u,h,s,n,c-r.length);!g||m.some(([v,y])=>v<g.end+.1&&y>g.start-.1)||(m.push([g.start-.1,g.end+.1]),o.set(p,m),a&&Fs(a,u,h),r.push(...g.pieces))}}for(const[u,h]of o)i.set(u,[...i.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return r}const Br=new ze(5398890),Lr=new ze(12502728),An=new ze(3752776),en=.12,Mt=.24,tn=.31;function Tr(e,t,s,n,i,a=Br){const l=[];for(const[u,h]of e){const p=l.at(-1);if(!p){l.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],l.push({x:u,z:h,along:p.along+v}))}if(l.length<2)return;const c=l.at(-1).along,r=Math.min(1.5,c/3),o=[],f=[],d=t+.45;for(let u=0;u<l.length;u++){const h=l[u],p=l[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),o.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}i.push({pts:o.concat(f.reverse()),H:Mt});for(let u=1;u<l.length;u++){const h=l[u-1],p=l[u],m=p.along-h.along,g=(y,M,S,w=0,j=0)=>{const b=(y-h.along)/m,x=Math.max(0,Math.min(1,y/r,(c-y)/r));return[h.x+(p.x-h.x)*b+M*(h.nx+(p.nx-h.nx)*b),S===0?0:en+(S-en)*x,h.z+(p.z-h.z)*b+M*(h.nz+(p.nz-h.nz)*b),M,y,w,j]},v=y=>n(g(y,-d,en),g(y,d,en),g(y,d,0),g(y,-d,0),An);u===1&&v(0),u===l.length-1&&v(c);for(const[y,M,S]of Jo(s,h.along,m)){let w=h.along+y*m;const j=h.along+M*m;for(const b of[r,c-r,j])if(!(b<=w||b>j)){n(g(w,t,Mt,t,S),g(w,-t,Mt,t,S),g(b,-t,Mt,t,S),g(b,t,Mt,t,S),a);for(const x of[-1,1]){const k=(F,A,D,C,N)=>n(g(w,F*x,A),g(b,F*x,A),g(b,D*x,C),g(w,D*x,C),N);k(t,Mt,t+.12,tn,An),k(t+.12,tn,d,tn,Lr),k(d,tn,d,0,An)}w=b}}}}const Ur=`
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
`;function Vr(){const e=new ht({side:Pt}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=n=>{t.value=+(n==="rain"),s.value=+(n==="snow")},e.onBeforeCompile=n=>{Object.assign(n.uniforms,{edgeRain:t,edgeSnow:s}),n.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Ur)},e}function Gr(e,t,s){if(!e.length)return null;const n=[],i=[];let a=0,l=0;function c(u,h,p){for(const m of[u,h,p])n.push(m[0],m[1],m[2]),i.push(m[3],m[4],m[5],m[6])}function r(u,h,p,m){c(u,h,p),c(p,m,u)}const o=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:v,dropB:y,side:M,normalA:S,normalB:w,bands:j,backLimit:b}of e){let me=function(z,T,K,B,O,J){const E=H=>[[-K,B],[-K,O],[K,O],[K,B]].map(([q,$])=>{const fe=te(H,q,$);return fe[6]=J,fe}),U=E(z),P=E(T);for(let H=0;H<4;H++){const q=(H+1)%4;r(U[H],U[q],P[q],P[H])}r(...U),r(...P.reverse())},ge=function(z){W?W!==2&&r(...z):(r(z[0],z[1],z[3],z[6]),c(z[1],z[2],z[3]),r(z[3],z[4],z[5],z[6]))};const[x,k]=t(u),[F,A]=t(h),D=Math.hypot(F-x,A-k),C=(F-x)/D,N=(A-k)/D,R=p*.5,W={walk:0,wall:1,fence:2,hedge:3}[m],X=z=>{if(!z)return[-N,C];const T=t(z);return[T[0]-o[0],T[1]-o[1]]},Y=X(S),oe=X(w),te=(z,T,K)=>{const B=z/D,O=Y[0]*(1-B)+oe[0]*B,J=Y[1]*(1-B)+oe[1]*B;return[x+C*z+O*T,K,k+N*z+J*T,z,W?K:T*M,R,W]};if(W?l+=D:a+=D,g){const z=m==="hedge",T=z?.41:m==="wall"?1.44:1.03;if(me(0,D,z?.33:.135,0,T,4),me(0,D,z?.37:.175,T,T+.085,6),!z){const K=Math.max(1,Math.round((D-.5)/4.2));for(let B=0;B<=K;B++){const O=.25+(D-.5)*B/K;if(B&&D<1.05)break;me(O-.206,O+.206,.206,0,T+.24,5),me(O-.245,O+.245,.245,T+.24,T+.34,6)}continue}}const xe=j?.length?Is(j,D):null,ve=z=>{const T=m==="hedge",K=m==="fence",B=Math.min(1,v?z:1,y?D-z:1);if(!W){const P=xe?.depth(z)??0,H=b??R,q=Math.min(B,1-P),$=.126+.144*q,fe=[te(z,(-R-.15)*M,.06),te(z,(-R-.15)*M,$-.022),te(z,(-R-.127)*M,$),te(z,(-R-.025)*M,$),te(z,-R*M,.126+.124*q),te(z,H*M,.126+.124*B),te(z,H*M,.06)];if(P)for(const Q of fe)Q[6]=-P;return fe}const O=T?.94+.055*Math.sin((x+k+z)*1.7):1.31,J=T?R*(.81+.07*Math.sin(x+3*z+k)):R;if(K)return[te(z,0,0),te(z,0,O)];const E=g?.495:0,U=g?.294:R;return[te(z,-U,E),te(z,-J,O),te(z,J,O),te(z,U,E)]},V=[0];if(m==="hedge")for(let z=1.6;z<D-.25;z+=1.6)V.push(z);if(!W){const z=Math.min(1,D/2);v&&V.push(z),y&&D-z>V.at(-1)&&V.push(D-z)}if(xe){V.push(...xe.rows),V.sort((z,T)=>z-T);for(let z=V.length-1;z>0;z--)V[z]-V[z-1]<.001&&V.splice(z,1)}V.push(D);let ce=ve(0);S||ge(ce);for(const z of V.slice(1)){const T=ve(z);for(let K=1;K<T.length;K++)r(ce[K-1],ce[K],T[K],T[K-1]);ce=T}w||ge(ce)}const f=new ct;f.setAttribute("position",new He(n,3)),f.setAttribute("edge",new He(i,4)),s?qn(f,s):f.computeVertexNormals();const d=new it(f,Vr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),d.receiveShadow=!0,d}const rt=.06,Eo={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Or={beach:rt+.001,estate:rt-.02,field:rt-.002,grass:rt,park:rt+.002,wood:rt+.004,water:rt+.006};function pn([e,t],s){let n=!1;for(let i=0,a=s.length-1;i<s.length;a=i++){const[l,c]=s[a],[r,o]=s[i];c>t!=o>t&&e<l+(r-l)*(t-c)/(o-c)&&(n=!n)}return n}function St([e,t],s,n,i=!0){for(let a=i?0:1,l=i?s.length-1:0;a<s.length;l=a++){const[c,r]=s[l],o=s[a][0]-c,f=s[a][1]-r,d=Math.max(0,Math.min(1,((e-c)*o+(t-r)*f)/(o*o+f*f||1)));if((e-c-o*d)**2+(t-r-f*d)**2<n*n)return!0}return!1}function Pn(e,{points:t,holes:s},n){return St(e,t,n)||pn(e,t)&&!s?.some(i=>i?.length>=3&&pn(e,i)&&!St(e,i,n))}function Fn(e,t,s,n,i,a){if(!s.length)return;const l=new ct;l.setAttribute("position",new He(s,3)),l.setAttribute("color",new He(n,3)),l.computeVertexNormals();const c=new Bo({vertexColors:!0,roughness:i,side:Pt}),r=new it(l,c);r.name=t,r.userData.siteBackdrop=r.userData.__noGtao=!0,r.receiveShadow=!0,e.add(r)}function Wr(e){const t=e.filter(i=>i.kind==="park"&&i.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(i=>qt(i,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const n=i=>Math.round(i*1e6)/1e6;try{return Vo.union(...s.map(i=>i.map(a=>a.map(([l,c])=>[n(l),n(c)])))).map(([i,...a])=>({kind:"park",points:i,holes:a}))}catch{return t}}function qr(e,t,s,n){const{rings:i}=e;if(!Zn(i[0],s,n,i.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,l=n/2+.4;try{return Vo.difference(i,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([r,...o])=>qt({points:r,holes:o},f=>f,2048)).filter(Boolean)}catch{return[]}}const lt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Xr(e,t){const s=e.points.map(c=>c[0]),n=e.points.map(c=>c[1]),i=Math.max(...s),a=Math.max(...n),l=[];for(let c=Math.floor(Math.min(...s)/9)*9;c<=i;c+=9)for(let r=Math.floor(Math.min(...n)/9)*9;r<=a;r+=9){const o=c*487+r,f=[c+lt(o)*4-2,r+lt(o+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?l.push({seed:o,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:o,p:f}}if(e.kind==="wood")yield*l.sort((c,r)=>lt(c.seed+31)-lt(r.seed+31));else if(e.kind==="estate"){for(const c of l)c.rank=Math.sqrt(c.d)+lt(c.seed+15)*83;yield*l.sort((c,r)=>c.rank-r.rank)}else yield*l.sort((c,r)=>c.d-r.d)}function Hr({data:e,edges:t=[],bearing:s=0,offset:n=[0,0],w:i,d:a,shore:l,level:c,continuous:r=!1}){const o=new _t;if(o.name="현장 수면·녹지",o.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return o;const f=V=>pt(V,s,n),d=[],u=[],h=[],p=[],m=[],g=[],v=[],y=[],M=[],S=[],w=s*Math.PI/180,j=Math.cos(w),b=Math.sin(w),x=[],k=(e.full?.land||e.land||[]).filter(V=>V.kind==="water"&&V.points?.length),F=Wr(e.land||[]).sort((V,ce)=>Le(V,n,!0)-Le(ce,n,!0)),A=(e.estates||[]).filter(V=>V.points.length<=512).sort((V,ce)=>Le(V,n,!0)-Le(ce,n,!0)).slice(0,20).map(V=>({...V,kind:"estate"}));for(const V of[...F,...(e.land||[]).filter(ce=>ce.kind!=="park"),...A]){if(l&&V.kind==="beach"||!Object.hasOwn(Eo,V.kind)||!V.points?.length)continue;const ce=qt(V,f,2048);if(!ce)continue;const ge=V.kind==="water"&&V.ocean===!0,z=qr(ce,ge?"ocean":V.kind,i,a);if(ge&&g.push(V),r&&V.kind==="wood"&&e.coverGrid?.some(O=>V.points.every(([J,E])=>J>=O.west-.01&&J<=O.east+.01&&E>=O.south-.01&&E<=O.north+.01))){z.length&&x.push(V);continue}if(!z.length)continue;const T=V.kind==="water",K=new ze(Eo[V.kind]),B=Or[V.kind];for(const{rings:O,faces:J}of z){const E=O.flat();for(const[U,P,H]of J)for(const q of[U,H,P]){const[$,fe]=E[q];if(ge){p.push($,B,fe),m.push(n[0]-j*$-b*fe,n[1]+b*$-j*fe);continue}if(V.kind==="beach"){u.push($,B,fe),h.push(K.r,K.g,K.b);continue}T||d.push(n[0]-j*$-b*fe,n[1]+b*$-j*fe,V.kind==="estate"?-1:V.kind==="field"?2:V.kind==="wood"?1:0),(T?M:v).push($,B,fe),(T?S:y).push(K.r,K.g,K.b)}}(V.kind==="wood"||V.kind==="park"||V.kind==="estate")&&x.push(V)}const D=()=>{Fn(o,"지도 녹지",v,y,.96);const V=o.getObjectByName("지도 녹지");return V&&V.geometry.setAttribute("cover",new He(d,3)),aa(o,V)};if(Fn(o,"지도 수면",M,S,.34),u.length){Fn(o,"지도 해변",u,h,1);const V=o.children.at(-1).material;V.onBeforeCompile=ce=>{ce.vertexShader=`varying vec2 sandPoint;
`+ce.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ce.fragmentShader=`varying vec2 sandPoint;
`+ce.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const V=new ct;V.setAttribute("position",new He(p,3)),V.setAttribute("uv",new He(m,2));const ce=new it(V,Za(o,g,l));ce.name="지도 바다 · 해안선",ce.userData.siteBackdrop=ce.userData.__noGtao=!0,o.add(ce)}if(!x.length)return D(),o;const C=new Set,N=Un(),R=Un(),W=e.full||e,X=t.map(V=>({points:[V.a,V.b],radius:V.width/2})),Y=(e.buildings||[]).filter(V=>V.residential&&V.sign&&V.height>=18),oe=[...W.buildings||[],...e.extra||[]],te=(W.land||[]).filter(V=>V.points?.length);let me=0,xe=x.filter(V=>V.kind==="wood").length;for(const V of x){const ce=V.kind==="estate",ge=V.kind==="park",z=ge?48:96;let T=z;if(V.kind==="wood"&&(T=C.size+Math.ceil((z-C.size)/xe),xe--),!(C.size>=T))for(const{p:K,seed:B}of Xr(V,n)){if(C.size>=T)break;const O=ge?1.68+lt(B+2)*1.2:ce?1.72+lt(B+2)*1.28:1.8+lt(B+2)*1.55;if(ce){if(me>=48)break;if(!Y.some(U=>{const P=Le(U,K,!0);return P>16&&P<361})||te.some(U=>Pn(K,U,O)))continue}if(C.has(B)||!pn(K,V.points)||St(K,V.points,O)||V.holes?.some(U=>pn(K,U)||St(K,U,O))||k.some(U=>Pn(K,U,O))||oe.some(U=>Pn(K,U,O))||X.some(U=>St(K,U.points,U.radius+(ce?O:.4),!1))||W.roads?.some(U=>St(K,U.points,O+(U.width||5)/2+.5,!1)))continue;const[J,E]=f(K);if(!(Math.abs(J)<i/2+O+1&&Math.abs(E)<a/2+O+1)){if(C.add(B),ce){me++;const[U,P]=K,H=(q,$)=>{const fe=U+$*O*Math.cos(q),Q=P+$*O*Math.sin(q),[_,L]=f([fe,Q]);v.push(_,rt-.008,L),y.push(.14,.21,.075),d.push(fe,Q,-2-$)};for(let q=0;q<10;q++)H(0,0),H((q+1)*Math.PI/5,1),H(q*Math.PI/5,1)}Vn(ge||r&&!ce?N:R,J,E,O,B,s*Math.PI/180,V.kind==="wood",c?.(J,E)??0)}}}const ve=D();return Gn(o,"공원 조경 · 위치 추정",N,ve),Gn(o,"수림 표현 · 위치 추정",R,ve),o}function Kr({data:e,bearing:t=180,offset:s=[0,0],w:n,d:i,terrain:a,connected:l=!1,wake:c}){const r=Si({terrain:a,data:e,bearing:t,offset:s,w:n,d:i,connected:l}),o=new _t;o.name="현장 주변 · 지도 윤곽",o.userData.siteBackdrop=!0,o.position.set(n/2,0,i/2),o.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>pt(E,t,s),p=fi(),m=[],g=kr(c);let v=!1,y=!1;const M=[];function S(){if(g.show(v),y)for(const E of M)E.visible=!1}const w=r?.connected?Ja(e,a):null,{visual:j,junctions:b}=Tn(e),x=new Map,k=Nr(j,h,n,i,b,x),F=Zo(j,h,n,i,s,x),A=Hr({data:j,edges:F,bearing:t,offset:s,w:n,d:i,shore:w,level:r,continuous:!!r?.connected});if(o.add(A),r)for(const E of A.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&qn(E.geometry,r);const D=new Map,C=[],N=new Map;function R(E){return D.has(E)||D.set(E,{pos:[],rgb:[],attr:[]}),D.get(E)}function W(E,U,P,H,q){for(const $ of[U,P,H])E.pos.push($[0],$[1],$[2]),E.attr.push($[3]||0,$[4]||0,$[5]||0,$[6]||0);for(let $=0;$<3;$++)E.rgb.push(q.r,q.g,q.b)}function X(E,U,P,H,q,$){W(E,U,P,H,$),W(E,H,q,U,$)}let Y=zr,oe=0,te=0,me=0,xe=0,ve=0;const V=e.extra?[...e.buildings,...e.extra]:e.buildings,ce=r?.connected?e.distantBuildings:null;let ge=0;for(let E=0;E<V.length+(ce?.length||0);E++){const U=E>=V.length,P=U?ce[E-V.length]:V[E],H=qt(P,h);if(!H)continue;const{rings:q,faces:$}=H;if(Zn(q[0],n,i,q.slice(1))){!U&&!P.size&&me++;continue}const fe=q[0].reduce(([je,Pe],[Te,Re])=>[je+Te,Pe+Re],[0,0]),Q=Math.min(U?650:400,Math.max(2,Number(P.height)||7)),_=R(U?"skyline":Math.round(Math.atan2(fe[0],fe[1])*12/Math.PI)),L=r?r(fe[0]/q[0].length,fe[1]/q[0].length):0,ee={mesh:{visible:!0},start:_.pos.length/3,rings:q,H:Q+L,base:L};(_.parts??=[]).push(ee),U||N.set(P,ee);const{kind:se,seed:Z,pitch:re,levels:ue,ux:le,uy:ie,shell:we,roof:pe,accent:ye,design:Se,hall:Ae}=ri(P.points,Q,P);ee.use=Sr(P,Q,{kind:se,levels:ue,hall:Ae});const Fe=new ze(we),Ie=new ze(pe),Ce=Fe.clone().multiplyScalar(.68),Ke=q.flat(),Ne=-le*d+ie*u,nt=-le*u-ie*d,Dt=je=>{const[Pe,Te]=Ke[je],Re=Pe-Ke[0][0],Oe=Te-Ke[0][1];return[Pe,Q,Te,(Re*Ne+Oe*nt)/(se===4?.72:3.6),(-Re*nt+Oe*Ne)/5,se===4?-2:-1,Z]};for(const[je,Pe,Te]of $)W(_,Dt(je),Dt(Te),Dt(Pe),Ie);const ot=!U&&P.residential&&Q>=18&&q.length===1&&Y>0&&Ar({ring:q[0],H:Q,U:Ne,V:nt,shell:Fe,roof:Ie,quad:(...je)=>X(_,...je),budget:Y});if(ot&&(Y-=ot.quads),!U)for(const je of q)m.push({pts:je,H:Q,owner:ee});const It=!U&&P.sign?oi(q[0],Ne,nt):null;for(const je of q)for(let Pe=0,Te=je.length-1;Pe<je.length;Te=Pe++){const[Re,Oe]=je[Te],[Be,We]=[je[Pe][0]-Re,je[Pe][1]-Oe],_e=Math.hypot(Be,We);if(_e<1e-6)continue;const Ye=Ae>0&&!U&&ue===1&&je===q[0]&&Be*Ne+We*nt<-.8*Ae,G=Ye?2*Math.floor(_e/re/2)+1:Math.max(1,Math.round(_e/re)),ne=Ye?6+Math.min(.86,4.2/(Q-.23)):se+.1+.8*((Z+(Pe+1)*.61803398875)%1),ae=(he,ke,be)=>[Re+he*Be,ke,Oe+he*We,he*G-(Ye?(G-1)/2:0),ke*ue/(U?Q:Q-.23),be,Z],Me=(he,ke,be,qe)=>X(_,ae(0,he,qe),ae(1,he,qe),ae(1,ke,qe),ae(0,ke,qe),be);if(!U&&(P.levels||P.sign&&Q>=18)&&je===q[0]){const he=new ze(ye??7049602),ke=new ze(10197902),be=dn(_e);if(be<16&&(!P.housingFloors||Math.abs(Be*Ne+We*nt)<_e*.4)){if(Me(0,3,ke,0),Me(3,Q-.23,Fe,0),It?.has(Pe)){const Ue=o.children.length;g.add(o,ee,P.sign,Re,Oe,Be,We,Q,Se),o.children.length>Ue&&M.push(o.children[Ue])}const Xe=(Ue,Ze)=>[Re+Ue*Be-We*.04/_e,Ze,Oe+Ue*We+Be*.04/_e],Ee=Se?.stripe??.24,Ve=Q*(Se?.rise??1)-.23,at=(Ue,Ze,Et,et,xt)=>X(_,Xe(Ue,Et),Xe(Ze,Et),Xe(Ze,et),Xe(Ue,et),xt);at(.025,Ee,3,Ve,he),Se&&(at(Ee+.01,Ee+.027,3,Q-.23,Ce),at(.86,.98,3,Math.min(.39*Q,15),he),.13*Q>3&&at(Ee+.027,.86,3,Math.min(.13*Q,5.5),ke))}else if(be<6)Me(0,Q-.23,Fe,_e>=2.1?ne:0);else{const Xe=Math.max(1,Math.round((_e+1e-9)/12)),Ee=(Ve,at,Ue,Ze)=>[Re+Ve*Be-Ue*We/_e,at,Oe+Ve*We+Ue*Be/_e,Ve*Xe*3,at*ue/(Q-.23),Ze,Z];for(let Ve=0;Ve<Xe;Ve++){const at=Ve/Xe,Ue=(Ve+1/3)/Xe,Ze=(Ve+1)/Xe,Et=(et,xt,eo,to,ha,Xt)=>X(_,Ee(et,eo,xt,Xt),Ee(to,eo,xt,Xt),Ee(to,Q-.23,xt,Xt),Ee(et,Q-.23,xt,Xt),ha);Et(at,0,0,Ue,he,ne),Et(Ue,.57,0,Ze,Fe,ne);for(const et of[Ue,Ze])X(_,Ee(et,0,0,0),Ee(et,0,.57,0),Ee(et,Q-.23,.57,0),Ee(et,Q-.23,0,0),Ce);X(_,Ee(Ue,Q-.23,0,0),Ee(Ze,Q-.23,0,0),Ee(Ze,Q-.23,.57,0),Ee(Ue,Q-.23,.57,0),Ie)}}}else{const he=P.residential&&Q>=18&&dn(_e)<=16&&Math.abs(Be*Ne+We*nt)<.2*_e;!U&&!he&&_e>2&&Q>=2.8&&Q<3.5&&ee.use!==rn.other&&(!Ae||ee.use===rn.house||ee.use===rn.shop)&&(ee.low??=[]).push(_.pos.length/3),Me(0,U?Q:Q-.23,Fe,!he&&_e>2&&(Q>=3.5||Ae>0&&!U)?ne:0)}U||(ot?Me(Q-.23,Q+ot.rise,Fe,0):Me(Q-.23,Q,Ce,0))}if(r){for(let je=ee.start*3+1;je<_.pos.length;je+=3)_.pos[je]+=L;for(const je of q)for(let Pe=0;Pe<je.length;Pe++){const[Te,Re]=je.at(Pe-1),[Oe,Be]=je[Pe],We=Math.ceil(Math.hypot(Oe-Te,Be-Re)/(U?16:6));let _e=Te,Ye=Re;for(let G=1;G<=We;G++){const ne=G/We,ae=Te+(Oe-Te)*ne,Me=Re+(Be-Re)*ne,he=zi(r,_e,Ye,ae,Me)-.2;he<L-.2&&X(_,[_e,he,Ye],[ae,he,Me],[ae,L,Me],[_e,L,Ye],Ce),_e=ae,Ye=Me}}}ee.end=_.pos.length/3,U?ge++:P.size?te++:oe++}const z=R("roads");for(const E of e.roads){if(E.bridge===!0)continue;const U=Math.max(.75,Math.min(20,E.width/2||2.5));let P;for(const H of E.points){const q=h(H);if(P&&En(P,q,n/2+U,i/2+U)){xe++;break}P=q}}for(const E of j.roads){const{paving:U,curb:P,margin:H}=p.startRoad(E,z.pos.length/3),q=E.points.map(h),$=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){q.some((_,L)=>L&&En(q[L-1],_,n/2+$,i/2+$))&&ve++,Tr(q,$,b.get(E),(..._)=>X(z,..._),m,U);continue}const fe=Qo(q,$+H);let Q=0;for(let _=1;_<q.length;_++){const[L,ee]=q[_-1],[se,Z]=q[_],re=se-L,ue=Z-ee,le=Math.hypot(re,ue);if(le<.01)continue;const ie=(pe,ye,Se,Ae=0,Fe=0)=>{const Ie=fe[_-1],Ce=fe[_],Ke=ue/le,Ne=-re/le;return[L+re*pe+ye*((Ie?.[0]??Ke)*(1-pe)+(Ce?.[0]??Ke)*pe),Se,ee+ue*pe+ye*((Ie?.[1]??Ne)*(1-pe)+(Ce?.[1]??Ne)*pe),ye,Q+le*pe,Ae,Fe]},we=E.roadClass==="path"?.106:.12;for(const[pe,ye,Se]of[[$+H,.087,P],[$,we,U]]){const Ae=pe===$?$:0;for(const[Fe,Ie,Ce]of Ae?Jo(b.get(E),Q,le):[[0,1,0]])X(z,ie(Fe,pe,ye,Ae,Ce),ie(Fe,-pe,ye,Ae,Ce),ie(Ie,-pe,ye,Ae,Ce),ie(Ie,pe,ye,Ae,Ce),Se);for(const Fe of _===1?[0,1]:[1]){if(fe[_-1+Fe])continue;const Ie=Ce=>[L+re*Fe+pe*Math.cos(Ce*Math.PI/6),ye-.009,ee+ue*Fe+pe*Math.sin(Ce*Math.PI/6)];for(let Ce=0;Ce<12;Ce++)W(z,ie(Fe,0,ye-.009),Ie(Ce),Ie(Ce+1),Se)}}Q+=le}}if(k.length){p.startRoad({surface:"asphalt"},z.pos.length/3);const E=new ze(15329503);for(const[U,P,H,q]of k)X(z,U,P,H,q,E)}for(const[E,U]of D){if(!U.pos.length)continue;const P=new ct;if(P.setAttribute("position",new He(U.pos,3)),P.setAttribute("color",new He(U.rgb,3)),P.computeVertexNormals(),P.setAttribute("street",new He(U.attr,4)),E!=="roads"){const q=new Uint8Array(U.pos.length/3);for(const $ of U.parts){q.fill($.use,$.start,$.end);for(const fe of $.low||[])q.fill($.use+10,fe,fe+6)}P.setAttribute("facadeUse",new Ro(q,1))}E==="roads"&&(p.bindRoads(P),r&&qn(P,r));const H=new it(P,E==="roads"?p.road:p.wall);H.userData.siteBackdrop=!0,H.userData.__noGtao=!0,H.receiveShadow=!0,o.add(H),U.mesh=H,E==="skyline"&&(H.name="원경 건물"),E!=="roads"&&C.push({mesh:H,parts:U.parts,far:E==="skyline",outside:!1})}const T=Gr(F,h,r);T&&o.add(T);const K=[[0,0],[-n/2,-i/2],[n/2,-i/2],[-n/2,i/2],[n/2,i/2]],B=tt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let O;const J=na(m,A.userData.treeShadows);if(J&&r){const E=J.mesh.geometry;J.mesh.geometry=Qn(E,r,!0),E.dispose()}return J&&o.add(J.mesh),{group:o,shore:w,count:oe,distantCount:ge,illustrated:te,omitted:me,cutRoads:xe,cutBridges:ve,walls:m,level:r,setAerial(E){p.setAerial(E),y=E===!0,S()},baseAt:(E,U,P)=>N.get(E)?.base??r?.(U,P)??0,displayed:E=>!!N.get(E)?.mesh?.visible,lighting(E){A.userData.applyWater?.(E),A.userData.applySeason?.(E),T?.material.userData.weather(E.weather),p.apply(E),v=E.night;const U=E.sun;J?.paint(E.weather,E.night,U?.dir?{dir:[-U.dir[0],U.dir[1],U.dir[2]]}:U,E.season)},update(E,U=!1){const P=n/2-E.position.x,H=E.position.z-i/2,q=E.position.y;if(!O||O.x!==P||O.z!==H||O.h!==q||O.walking!==U){O={x:P,h:q,z:H,walking:U};let $=!1;for(const fe of C)if(fe.far){const Q=Math.max(Math.hypot(P,H),Math.hypot(n,i)/2)>=B;(Q||fe.outside)&&_o(fe,K,P,q,H,U),fe.outside=Q}else _o(fe,K,P,q,H,U)&&($=!0);$&&J?.refresh()}S()},dispose(){o.removeFromParent(),J?.dispose(),A.removeFromParent();for(const E of A.children)E.geometry.dispose(),E.material.dispose();for(const E of o.children)E.geometry.dispose();T?.material.dispose(),g.dispose(),p.dispose(),w?.dispose()}}}function Yr(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,n=t.sun;if(s.alt!==n.alt||s.az!==n.az||!s.dir||!n.dir||s.dir.length!==n.dir.length||s.dir.some((a,l)=>a!==n.dir[l]))return!1;const i=Object.keys(e);return i.length===Object.keys(t).length&&i.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function rl(e,t,s,n){const{scene:i,camera:a,w:l,d:c}=e;let r,o,f,d,u,h;const p=i.children.find(C=>C.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=i.children.filter(C=>C.userData.yardStripe),v=new Set,y={value:null},M=[-.55,.64,.53],S=m?ur(e,p,n):null;let w=null,j=null;function b(){if(!(!o?.group.visible||!h))return p?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-c/2)}function x(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),r?.apply(null),d&&(d.visible=!1),o&&(o.group.visible=!1);for(const C of v)C.visible=!0;v.clear()}}function F(){if(f){if(o){o.group.visible=!0;for(const C of g)C.visible&&(v.add(C),C.visible=!1);o.update(a,!!(t.fp?.on||t.fp?.trans)),o.lighting(f)}if(d&&(d.visible=!0),r.apply({...f,mapped:!!o}),y.value=f.sun?.dir||M,o?.level&&!h&&(h=Ci(i,o.level,{...f,w:l,d:c,groundSun:y,grain:r.grain,shore:o.shore})),h){const C=o.level,N=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:c/2,radius:N,height(R,W){const X=l/2-R,Y=W-c/2,oe=N/Math.max(N,Math.hypot(X,Y));return C(X*oe,Y*oe)}}}u.apply(f),h?S?.show(f,o,C=>{const N={...f,sun:C};t.siteSun=C?.alt>0?C:null,s(t.siteSun?"현장":"기본"),o.lighting(N),r.relight(),y.value=C?.dir||M}):S?.dispose(),n()}}function A(C,N=!1){if(N&&Yr(f,C)||!C&&!f)return;if(k(),(!C?.data||f?.data!==C.data||f?.terrain!==C.terrain||f?.bearing!==C.bearing||f?.offset!==C.offset)&&(o?.dispose(),o=null),(!d||!C||f?.terrain!==C.terrain||f?.offset!==C.offset||f?.bearing!==C.bearing||f?.data!==C.data||f?.season!==C.season||f?.weather!==C.weather||f?.night!==C.night)&&(d?.dispose(),d=null),f=t.siteContext=C,!f){S?.dispose(),s("기본");return}try{r??=wr(e),u??=qa(e),C.data&&!o&&(o=Kr({...C,w:l,d:c,connected:m,wake:n}),i.add(o.group)),C.terrain&&!d&&(d=Qa({...C,w:l,d:c,waterOnly:!!o?.level?.connected,shore:o?.shore}),d&&i.add(d)),t.siteSun=C.sun?.alt>0?C.sun:null,s(t.siteSun?"현장":"기본"),F()}catch(W){throw k(),S?.dispose(),d?.dispose(),d=null,o?.dispose(),o=null,f=t.siteContext=null,s("기본"),W}}function D(){k(),S?.dispose(),d?.dispose(),d=null,r?.dispose(),o?.dispose(),u?.dispose(),u=null,o=null,r=null,f=null}return t.siteContext&&A(t.siteContext),{beforeFrame(C){return j=C,n(),()=>{j===C&&(j=null)}},apply:A,suspend:k,resume:F,dispose:D,active:()=>!!f,clearOrbit(){const C=b();C&&Number.isFinite(C.minimum)&&(a.position.y=Math.max(a.position.y,C.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(C,N)=>!!o?.group.visible&&ls(e,t,C,N,!!globalThis.__rot90),summary:()=>o?{buildings:o.count,...o.illustrated?{illustrated:o.illustrated}:{},omitted:o.omitted,cutRoads:o.cutRoads,...o.cutBridges?{cutBridges:o.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const C=j;if(C&&(j=null,C(),!f))return!1;if(o&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const N=w&&a.near===w.near?w.base:a.near,R=a.position.y-(b()?.ground??0),W=Math.max(N,Math.min(12,R/32));W!==a.near&&(a.near=W,a.updateProjectionMatrix(),w={base:N,near:W})}else x();return o?.update(a,!!(t.fp?.on||t.fp?.trans)),o&&ns(e.renderer.domElement,a,f.bearing),rs(e,f,o,t.fp?.on||t.fp?.trans),!!r.update()||!!C}}}const nn=(e,t,s)=>Math.max(t,Math.min(s,e));function $r({data:e,bearing:t=180,offset:s=[0,0]},n,i,a){const l=b=>pt(b,t,s),c=[];for(const b of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Xa(b,l);if(!x||Zn(x[0],n,i,x.slice(1)))continue;const k=Math.sqrt(Le(b,s,!0)),F=nn(b.height||5,2,400);let A=0,D=0;for(const C of x[0])A+=C[0],D+=C[1];c.push({distance:k,height:F,angle:Math.atan2(A,D)})}c.sort((b,x)=>b.distance-x.distance);const r=e.roads.map(b=>Math.sqrt(Le(b,s,!1))).sort((b,x)=>b-x),o=Math.max(n,i),f=c.slice(0,4),d=Math.max(0,...f.map(b=>b.height)),u=f[0]?.distance||0,h=r.length?Math.min(r[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,o*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let b=0;b<12;b++){const x=Math.PI-.58+b*Math.PI/6;let k=0;for(const F of f){const A=Math.cos(x-F.angle);k+=(A>.65?-3:-A)/(1+F.distance/50)}k>g&&(g=k,m=x)}const v=gn({data:e,bearing:t,offset:s},n,i).filter(b=>b.kind!=="road"&&b.distance<100),y=v.filter((b,x)=>v.findIndex(k=>k.name===b.name)===x).slice(0,3);let M=p;if(y.length){let b=0,x=0;for(const k of y){const F=k.height>20?1.85:1;b+=F*k.x/k.distance,x+=F*k.z/k.distance,M=Math.max(M,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(b,x)>.45&&(m=Math.atan2(-b,-x))}const S=y.length&&e.extra?.length?1.06:nn(.84+d*.002,.84,1.04),w=a>=1.8,j=Math.max(M*2/nn(a,.42,1.22),Math.hypot(n,i)*(w?1.85:1.55)/nn(a,.42,1));return{rx:S,ry:m,span:j,vx9:w?-.15:0,vy9:w?.087:0}}function ll(e,t,s,n,i){if(!e?.data)return!1;const{rx:a,ry:l,span:c,vx9:r,vy9:o}=$r(e,t,s,n.aspect),f={rx:a,ry:-l,zoom:.88,dk9:1,vx9:r,vy9:o};if(!i(f))return!1;const u=2*(Math.hypot(n.position.x-t/2,n.position.z-s/2)/Math.cos(a))*Math.tan(n.fov*Math.PI/360);return i({...f,dk9:Math.max(1.5,c/u)})}export{il as Controls,ll as moveOverview,rl as siteView};
