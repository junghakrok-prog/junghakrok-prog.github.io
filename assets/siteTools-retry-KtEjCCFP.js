const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as ve,bT as mn,j as B,cD as vo,cF as xa,r as va,_ as ba}from"./index-CoT51Jd3.js";import{V as Ye,I as bo,D as Qt,y as Tt,L as Lt,B as kt,F as Ze,ay as Ut,x as en,M as gt,f as Fe,az as Ds,m as qn,t as To,r as Zt,s as Es,R as xn,aA as Us,ah as tn,b as gn,J as nn,X as yo,aw as ya,ao as $t,ap as Lo,aB as wa,n as vn,k as Ma,aC as ka,S as bn,a9 as Bs,W as Sa,ar as Xo,aD as za,aE as Ko,C as Ca,aF as Aa,T as ja,a5 as Rs,aG as Pa,a2 as Fa,aH as _a}from"./vendor-three-BsLS6JRJ.js";import{n as Xn,f as Ia,s as ln,l as $o,t as yn,a as Bt,i as Ts,b as Da}from"./siteSources-retry-DaBzn2GP.js";import{bL as Ea,bM as zn,bN as Ua,bO as eo,bP as Ba,bQ as Ra,bR as Ls,bS as Ns,bT as Yo,bU as Ta,bV as La,bW as Na,bX as Va,bY as Vs,bZ as Zo,b_ as Ga,b$ as Jo,c0 as Oa,c1 as Wa,c2 as Ha,c3 as qa,c4 as Xa,c5 as No,c6 as Ve,c7 as mt,c8 as Rt,c9 as Ka,ca as Qo,cb as Ln,cc as Vo,cd as $a,ce as Ya,cf as Za}from"./usePreviewWarm-BGjfet6T.js";import{l as to,a as Ja,b as Qa,h as Gs,s as ei,c as ti,d as wn,e as ni,m as oi,t as si}from"./siteEnvironment-retry-CHqAj3RX.js";import{b as es}from"./siteLocator-retry-pQOpy_G8.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-BEkiUoFU.js";function ai(e,t,a){const s=e*Math.PI/180,r=Math.sin(s),o=Math.cos(s);return Math.atan2(-r*t-o*a,o*t-r*a)*180/Math.PI}const Nn=new WeakMap;function Os(e,t){e.style.setProperty("--north",t+"deg")}function ii(e,t){const a=Nn.get(e)||{};return a.node=t,Nn.set(e,a),a.angle!=null&&Os(t,a.angle),()=>{a.node===t&&(a.node=null)}}function ri(e,t,a){if(!e||!Number.isFinite(a))return;t.updateMatrixWorld();const s=t.matrixWorld.elements,r=Math.round(ai(a,s[0],s[2])*10)/10;let o=Nn.get(e);o||Nn.set(e,o={}),r!==o.angle&&(o.angle=r,o.node&&Os(o.node,r))}const Bn=new WeakMap;function li(e,t){const a={host:t};return Bn.set(e,a),()=>{Bn.get(e)===a&&Bn.delete(e)}}function ci(e,t,a,s){const r=new Set,o=[];for(const l of e){const{x:c,y:i,name:n,half:f}=l,d=n.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||c<f+5||c>t-f-5||i<32||i>a-6)&&!s.some(([u,h,p,m])=>c+f>u&&c-f<p&&i>h&&i-30<m)&&!o.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(i-u.y)<34)&&(o.push(l),r.add(d),o.length===5))break}return o}function fi([e,t,a],[s,r,o],l){const c=s-e,i=o-a;if(r<.75*Math.hypot(c,i))return!0;for(const{pts:n,H:f,owner:d}of l){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,v]of n){const y=m-h,x=v-p,b=c*x-i*y;if(Math.abs(b)>1e-8){const w=((h-e)*x-(p-a)*y)/b;if(w>0&&w<1&&t+w*(r-t)<u){const g=((h-e)*i-(p-a)*c)/b;if(g>=0&&g<=1)return!0}}h=m,p=v}}return!1}function ui(e,t,a){const[s,r,o,l]=a?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[s-4,r-4,o+4,l+4]}function di({renderer:e,camera:t,w:a,d:s},r,o,l){const c=e.domElement,i=Bn.get(c);if(!i)return;const{host:n}=i;if(!o?.group.visible||l){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(i.signature===f&&i.layout===o&&i.width===c.width&&i.height===c.height)return;i.layout!==o&&(i.places=Xn(r,a,s)),Object.assign(i,{layout:o,signature:f,width:c.width,height:c.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,v=[],y=[...n.children],x=new Ye(a/2,2,s/2).project(t),b=(x.x+1)*d/2,w=(1-x.y)*u/2,g=[[b-22/m,w-20/m,b+22/m,w+18/m]],S=n.parentElement.querySelector(".ns-stamp");S&&g.push([S.offsetLeft-6,S.offsetTop-5,d,u]),g.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const k=g.map(C=>C.map(_=>_*m)),M=n.parentElement.parentElement;for(const C of M.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const _=C.getBoundingClientRect();_.width&&_.height&&k.push(ui(h,_,p))}const z=[a/2-t.position.x,t.position.y,t.position.z-s/2];for(const C of i.places){const _=o.baseAt?.(C.block,C.x,C.z)??0;if(C.kind==="road"&&fi([C.x,_+1,C.z],z,o.walls)||C.block&&!o.displayed(C.block))continue;const j=y.find(P=>P.dataset.place===C.name);if(j)for(const[P,N]of[[C.x,C.z],...C.near?[C.near]:[]])for(const O of C.height>12?[C.height+1,C.height*.53,C.height*.23]:[C.height+(C.kind==="park"?4:1)]){const L=new Ye(a/2-P,O+_,s/2+N).project(t);if(L.z>1||L.z<-1)continue;const X=(1+L.x)*d/2,he=(1-L.y)*u/2;v.push({...C,node:j,x:X*m,y:he*m,half:j.offsetWidth*m/2})}}const A=ci(v,d*m,u*m,k);for(const C of y){const _=A.find(j=>j.node===C);C.style.visibility=_?"visible":"hidden",_&&(C.style.transform="translate("+_.x/m+"px,"+_.y/m+"px) translate(-50%, -100%)")}}function hi({camera:e,renderer:t,w:a,d:s,h:r,scene:o,canApproach:l},c,i,n,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=o.userData.__neoBounds?.topH||r||4,v=new Ye;let y=1/0,x=-1/0,b=1/0,w=-1/0;for(const k of[0,a])for(const M of[0,m])for(const z of[0,s]){if(v.set(k,M,z).project(e),!(v.z>=-1&&v.z<=1))return!1;const A=d+h*(1+(f?v.y:v.x))/2,C=u+p*(1+(f?v.x:-v.y))/2;y=Math.min(y,A),x=Math.max(x,A),b=Math.min(b,C),w=Math.max(w,C)}if(x-y>h*.46||w-b>p*.46)return!1;const g=(i-(y+x)/2)/Math.max(22,(x-y)*.55),S=(n-(b+w)/2)/Math.max(22,(w-b)*.55);return g*g+S*S<=1&&l?.(i,n)!==!1}function pi(e,t,a){let s;const r=()=>{s=null};function o(n){if(r(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(s={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){s&&(s.id!==n.pointerId||Math.hypot(n.clientX-s.x,n.clientY-s.y)>4)&&r()}function c(n){l(n);const f=s;if(r(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&a(d)&&d.site.finishBuildingTap()}const i={pointerdown:o,pointermove:l,pointerup:c,pointercancel:r,wheel:r,blur:n=>{n.target===e&&r()},resize:r};for(const[n,f]of Object.entries(i))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{r();for(const[n,f]of Object.entries(i))e.removeEventListener(n,f,!0)}}const mi={spring:"04",summer:"07",autumn:"10",winter:"01"},gi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Wt(e,t=Date.now()){const a=new Date(t+324e5).toISOString(),{pin:s,season:r,day:o,bearing:l,forecast:c}=e,i=r==="now"?a.slice(0,10):a.slice(0,5)+mi[r]+"-15",n=o==="now"?a.slice(11,16):o,f=u=>Ea({...s,date:i,time:u,bearing:l});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?gi(+i.slice(5,7)):r,weather:c?.weather||e.weather}}function xi(e,t,a,s=globalThis){let r=!1,o,l,c;const i=()=>{r||(r=!0,o?.(),l!==void 0&&s.clearTimeout(l),t=a=o=l=c=null)},n=f=>{if(r)return;const d=a;i(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||s.document?.hidden)return n(f);c=f,f.detail.then(u=>{r||n({...c,...u,detail:null})}),o=d.beforeFrame(()=>n(c)),l=s.setTimeout(()=>n(c),100)}),i}const vi={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function bi(e,t,a,s,r){const o=e[t-1],l=e[t];let c=o[0]+a*(l[0]-o[0]),i=o[1]+a*(l[1]-o[1]),n=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&n<s;f+=r){const[d,u]=e[f],h=Math.hypot(d-c,u-i);if(!h)continue;const p=Math.min(s-n,h);c+=(d-c)*p/h,i+=(u-i)*p/h,n+=p}return{x:c,y:i,length:n}}function yi({road:e,index:t,along:a,len:s},r){if(typeof r?.elevation!="function"||e.bridge)return;const o=p=>bi(e.points,t,a/s,50,p),l=o(-1),c=o(1),i=l.length+c.length,n=c.x-l.x,f=c.y-l.y;if(i+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(n,f)<.9*i)return;const d=r.elevation(c.x,c.y)-r.elevation(l.x,l.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,i*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function wi(e,t,a){const s=Ia(e,t);if(!s)return"";const r=s.road,o=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",vi[r.surface],r.lanes&&r.lanes+"차로",o,yi(s,a)].filter(Boolean).join(" · ")}const Mi={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Vn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},ot=[0,0];function Gn(e,t){return B.jsxs(B.Fragment,{children:[e&&B.jsxs("span",{children:[B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&B.jsxs("span",{children:[B.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",B.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ki({shown:e,children:t,overlap:a,canvas:s}){const[r,o]=ve.useState(!1);ve.useEffect(()=>{const n=()=>o(s?.dataset.aerial==="active");return n(),s?.addEventListener("neo-aerial",n),()=>s?.removeEventListener("neo-aerial",n)},[s]);const l=ve.useRef(null);mn.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),f=n.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),v=u.getBoundingClientRect().top;if(!m.height)return;const y=(m.bottom-v+8)*f.offsetHeight/m.height;n.style.setProperty("--credit-bottom",Math.max(8,y)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[s]),ve.useEffect(()=>{const n=l.current;let f;const d=()=>{clearTimeout(f),n.open&&(f=setTimeout(()=>{n.open=!1},6e3))};return n.addEventListener("toggle",d),()=>{clearTimeout(f),n.removeEventListener("toggle",d)}},[]),ve.useEffect(()=>{function n(f){const d=l.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),i=a?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return B.jsx("div",{className:"ns-origin",children:B.jsxs("details",{ref:l,className:a?"ns-attention":void 0,children:[B.jsx("summary",{"aria-label":i,title:i,children:"ⓘ"}),B.jsxs("div",{className:"ns-sources",children:[(r||e.data?.viaWorld||e.data?.parcels)&&B.jsx("span",{children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),B.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Vn[e.forecast.weather]:Vn[e.weather]+" 예시"]}),t,B.jsx("strong",{children:"자료 출처"}),B.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&B.jsxs("span",{children:[B.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",B.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",B.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&B.jsxs("span",{children:[B.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",B.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&B.jsxs(B.Fragment,{children:[" · ",B.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&B.jsx(Vs,{}),e.osm&&!c&&B.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Gn(c,e.forecast),e.terrain?.partial&&B.jsx("span",{children:"지형 일부 누락"}),e.terrain&&B.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})})}function Si({canvas:e,action:t,onPress:a}){const s=ve.useRef(null),[r,o]=ve.useState(null);return mn.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>o(l.querySelector(".ns-dial-slot"));c();const i=new MutationObserver(c);return i.observe(l,{subtree:!0,childList:!0}),()=>i.disconnect()},[e]),mn.useLayoutEffect(()=>r?ii(e,s.current):void 0,[e,r]),r&&vo.createPortal(B.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:s,onPointerDown:l=>l.stopPropagation(),onClick:a,children:B.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,c)=>B.jsx("b",{style:{"--turn":c*90+"deg"},children:B.jsx("i",{children:l})},l)),B.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[B.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),B.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function zi({canvas:e,state:t,dimensions:a}){const s=ve.useRef(null);mn.useLayoutEffect(()=>li(e,s.current),[e,t,a]);const r=Xn(t,...a);return B.jsx("div",{className:"ns-places",ref:s,children:r.filter((o,l)=>r.findIndex(c=>c.name===o.name)===l).map(o=>B.jsxs("span",{"data-place":o.name,"data-kind":o.kind,children:[o.name,o.range&&B.jsx("small",{children:o.range})]},o.name))})}function Ci({data:e,offset:t,setOffset:a,bearing:s,dimensions:r,addressPin:o}){const[l,c]=r,i=ve.useMemo(()=>Ls(e,s,t,l,c),[e,s,t,l,c]),n=ve.useMemo(()=>Ns(e,o,t),[e,o,t]),f=qa(e),d=e.roads.filter(x=>x.bridge),[u,h]=ve.useState(null),p=Xa(e,s,t,l,c),m=x=>x.map(([b,w])=>b+","+-w).join(" "),v=ve.useRef(null),y=x=>{const b=new DOMPoint(x.clientX,x.clientY).matrixTransform(v.current.getScreenCTM().inverse()),w=[Math.round(b.x),-Math.round(b.y)];if(No(e,w))return h(e);h(null),a(w)};return B.jsxs(B.Fragment,{children:[B.jsxs("div",{className:"ns-plan",children:[B.jsxs("svg",{ref:v,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:y,children:[e.gaps?.map(({west:x,east:b,north:w,south:g},S)=>B.jsx("rect",{x,y:-w,width:b-x,height:w-g,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+S)),e.land?.map((x,b)=>B.jsx("path",{d:[x.points,...x.holes||[]].map(w=>"M"+m(w)+"Z").join(" "),fillRule:"evenodd",fill:x.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+b)),e.roads.map((x,b)=>!x.bridge&&B.jsx("polyline",{points:m(x.points),strokeWidth:x.width,strokeLinecap:"round",fill:"none",stroke:"white"},b)),d.length>0&&B.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((x,b)=>B.jsx("polyline",{points:m(x.points),strokeWidth:x.width+1.8,stroke:es.edge},"edge"+b)),d.map((x,b)=>B.jsx("polyline",{"data-bridge":"",points:m(x.points),strokeWidth:x.width,stroke:es.deck},"deck"+b))]}),e.buildings.map((x,b)=>B.jsx("path",{d:[x.points,...x.holes||[]].map(w=>"M"+m(w)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},b)),B.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+s+")",children:[B.jsx("rect",{x:-l/2,y:-c/2,width:l,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),B.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),B.jsx("circle",{r:"2",fill:"white"})]}),B.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[B.jsx("text",{x:"110",y:"-69",children:"↑ N"}),B.jsx("text",{x:"-120",y:"70",children:"50 m"}),B.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),B.jsx("div",{className:"ns-credit",children:Gn(!0,!1)})]}),(i.building||i.road||i.bridge)&&B.jsxs("div",{className:"ns-notice",role:"status",children:[i.road?"도로와 겹칠 수 있습니다. ":"",i.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",i.large?"큰 기존 건물 위에 놓였어요. 기존 건물은 그대로 보여 드려요. ":i.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!i.building&&!i.road&&!i.bridge&&e.buildings.length>0&&B.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),B.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&B.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&B.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),B.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),B.jsxs("div",{className:"nr-row",children:[B.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),B.jsx("button",{type:"button",onClick:()=>{h(null),a(ot)},children:"중심 복원"})]})]})}function ef({onSiteRegion:e,commit:t,beginScene:a,records:s,setRecords:r,api:o,active:l,hidden:c,close:i,clearRef:n,onLight:f,photoMode:d}){const[u,h]=ve.useState(""),[p,m]=ve.useState([]),[v,y]=ve.useState(zn),x=!!v.city&&!u.trim(),b=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),w=ve.useRef(null);ve.useEffect(()=>()=>w.current?.abort(),[l,s]);const[g,S]=ve.useState(null),[k,M]=ve.useState(null),[z,A]=ve.useState(ot),[C,_]=ve.useState(null),j=ve.useMemo(()=>Ua(k,z),[k,z]),[P,N]=ve.useState("now"),[O,L]=ve.useState("now"),[X,he]=ve.useState("clear"),[le,ie]=ve.useState(null),[Q,ne]=ve.useState(!0),ye=ve.useMemo(()=>ln(j,z,le),[j,z,le]),Me=ye??le??180,Ce=ve.useMemo(()=>wi(j,z,g),[j,z,g]),[T,te]=ve.useState(null),[je,I]=ve.useState(""),[J,se]=ve.useState(""),[be,we]=ve.useState(null),[K,me]=ve.useState(null),[U,D]=ve.useState(null),V=ve.useRef(null),E=ve.useRef(null),Y=ve.useRef(null),[R,Z]=ve.useState(!1);mn.useImperativeHandle(t,()=>ge);function ce(q,re=K){const fe=q.read();q.overview(re)&&(Y.current||(Y.current=fe),Z(!0))}function xe(q){return!Y.current||!q?.move(Y.current)?!1:(Y.current=null,Z(!1),!0)}ve.useEffect(()=>{if(!(!R||c||d||!K?.data))return pi(window,()=>o.current?.review,xe)},[o,R,c,d,K?.data]);const oe=()=>o.current?.review,F=eo.address||!!s,G=()=>{w.current?.abort(),V.current?.abort(),V.current=null,se("")};function ae(){xe(oe()),G(),me(null),D(null),oe()?.site.apply(null)}ve.useEffect(()=>{if(!K?.data)return;const q=o.current?.review?.element;if(!q)return;const re=()=>{const fe=o.current?.review;fe?.element===q&&D(fe.site.summary())};return q.addEventListener("neo-site-layout",re),re(),()=>q.removeEventListener("neo-site-layout",re)},[o,K?.data]),ve.useEffect(()=>{n.current=ae}),ve.useEffect(()=>{d&&xe(o.current?.review)},[o,d]),ve.useEffect(()=>()=>{n.current=null,V.current?.abort()},[n]);function W(q){H(),h(q),w.current=Ga(q,v,s,re=>{!re[0].exact&&(!re[0].regional||re[0].lot)&&m(re)})}function H(){ae(),ie(null),_(null),m([]),M(null),S(null),A(ot),te(null),I("")}function ee(q){H(),_(q),v.province||h(q.label||q.latitude.toFixed(6)+", "+q.longitude.toFixed(6))}async function $(q,re){G();const fe=new AbortController;V.current=fe,se(q),I("");try{const Te=await re(fe.signal);fe.signal.aborted||Te()}catch(Te){fe.signal.aborted||I(Te instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Te.message||"지금은 불러올 수 없습니다.")}finally{V.current===fe&&G()}}async function ge(q,re,fe,Te,ze,Ee){a?.();const _e={...q,bearing:ln(q.data)??180,season:"now",day:"now",offset:ot,weather:"clear"},dt=await Ba(oe,ze,xt=>xt.site.apply(Wt(_e)));if(ze.aborted||!dt)return;const{pin:sn,regional:St}=_e;(_e.data?.extra?.length||_e.data?.places?.length&&Xn(_e,...dt.dimensions).some(xt=>xt.kind!=="road"&&xt.distance<100))&&ce(dt,_e),Ee&&e?.(Ee),y(fe),ie(null),A(ot),h(fe.province?Te:re||sn.latitude.toFixed(6)+", "+sn.longitude.toFixed(6)),_({...sn,addressPin:_e.addressPin,regional:St,osm:_e.osm,officialAddress:_e.officialAddress}),ne(!St),M(_e.data),S(_e.terrain),te(_e.forecast),me(_e),D(dt.site.summary()),f(dt.light()),I(St?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":_e.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":_e.data?!_e.detail&&!_e.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function ke(){if(H(),y(zn),h(""),!navigator.geolocation)return I("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");$("위치 확인 중",async()=>{const q=await new Promise((Te,ze)=>navigator.geolocation.getCurrentPosition(Te,()=>ze(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),re=Jo(q.coords.latitude+", "+q.coords.longitude);if(!re)throw new Error("국내 위치만 지원합니다.");const fe=Oa(re,q.coords.accuracy);return()=>{fe.exact?(_(fe),h(re.latitude+", "+re.longitude)):m([fe]),I(fe.label+" · 지도에서 위치를 확인해 주세요.")}})}function de(q){const re=q||u;E.current?.querySelector('input[type="search"]')?.blur();const fe=!v.province&&Jo(re,{allowCenter:!1});if(fe)return ee(fe);H(),$("주소 찾는 중",async Te=>{const ze=await Wa(re,Te,s,v),[Ee]=ze;if(ze.length===1&&!Ee.confirmPlace&&!Ee.regional&&!Ee.missingRoads?.length&&(Ee.source!=="Esri_KR"||Ee.singleBuilding)){const _e=await to(Ee,Te,P==="now"&&O==="now"&&X==="clear",!0,!0);return()=>{_(Ee),M(_e.data),ne(!0),S(_e.terrain),te(_e.forecast),Ae({..._e,offset:ot,bearing:ln(_e.data)??180,season:P,day:O,weather:X})}}return()=>{m(ze),ze.length?ze[0].warning&&!(ze[0].lot&&ze[0].verifyOnMap)?I(ze[0].warning):ze[0].regional&&!x&&I("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):I("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function pe(q){we(null),$("현장 이동 중",async re=>{const fe=await to(q,re,P==="now"&&O==="now"&&X==="clear",!0,!0);return()=>{_(q),ne(!0),A(ot),M(fe.data),S(fe.terrain),te(fe.forecast),y(zn),m([]),h(q.label||q.latitude.toFixed(6)+", "+q.longitude.toFixed(6)),Ae({...fe,offset:ot,bearing:le??ln(fe.data)??180,season:P,day:O,weather:X})}})}function Se(){$("주변 지도 읽는 중",async q=>{const[re,fe]=await Promise.allSettled([Ja(C,q),Qa(C,{signal:q})]);if(re.status==="rejected")throw re.reason;const Te=re.value,ze=[];return Ha(Te)?(fe.status==="rejected"&&ze.push("먼 지형은 불러오지 못했습니다."),()=>{M(Te),S(fe.value||null),ne(!0),A(ot),z!==ot&&te(null),I(ze.join(" "))}):()=>I(Te.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const ue=C&&Ra(C,z);function De(){ae(),te(null),$("예보 확인 중",async q=>{const re=await $o(ue,{signal:q,accepted:!0});return()=>{te(re),L("now"),N("now")}})}ve.useEffect(()=>{l||G()},[l]);function Be(){if(!C&&(u.trim()||v.province||p.length)){if(!p.length)return de();const re=E.current?.querySelector(".ns-options");re?.scrollIntoView({block:"nearest"}),re?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!k&&!T&&!K)return $("선택한 현장 불러오는 중",async re=>{const fe=await to(C,re,C.regional||P==="now"&&O==="now"&&X==="clear",!1,!0);return()=>{M(fe.data),ne(!C.regional),S(fe.terrain),te(fe.forecast),Ae({...fe,osm:fe.osm||C.osm,offset:ot,bearing:ln(fe.data,ot,le)??le??180,season:P,day:O,weather:X})}});if(T&&T.expiresAt<=Date.now())return te(null),I("예보가 만료되었습니다. 다시 조회해 주세요.");const q={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:Zo(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:ue||{latitude:36.8,longitude:127},bearing:Me,season:P,day:O,weather:X,data:Q?j:null,terrain:Q?g:null,offset:z,forecast:T};K?.detail&&q.data&&K.data===q.data&&K.offset===q.offset&&K.pin?.latitude===q.pin.latitude&&K.pin?.longitude===q.pin.longitude&&K.forecast===q.forecast&&K.terrain===q.terrain&&K.season===q.season&&K.day===q.day&&K.weather===q.weather&&(q.detail=K.detail),Ae(q)}function Ae(q){const re=oe();if(!re)return I("3D 화면을 준비 중입니다.");try{const fe=Wt(q);re.site.apply(fe),q.data&&(!K?.data||R&&(q.data!==K.data||q.offset!==K.offset||q.bearing!==K.bearing))&&ce(re,q),q.data||xe(re),me(q),D(re.site.summary()),f(re.light()),q.detail&&V.current&&(V.current=null,se("")),i()}catch{ae(),I("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ve.useEffect(()=>{if(!K?.detail||l)return;let q=!1;const re=xi(K.detail,()=>o.current?.review?.site,({forecast:fe,terrain:Te,data:ze=K.data,detail:Ee=null})=>{if(q||!o.current?.review)return;const _e={...K,detail:Ee,forecast:fe,terrain:Te,data:ze};try{o.current.review.site.apply(Wt(_e),!0),ze!==K.data&&(M(ze),D(o.current.review.site.summary())),te(fe),S(Te),me(_e),Ee||I(fe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const dt={...K,detail:Ee};o.current.review.site.apply(Wt(dt)),me(dt),I(Ee?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{q=!0,re()}},[o,K,l]),ve.useEffect(()=>{if(!K)return;const q=new AbortController;let re=!1;async function fe(){if(!(document.hidden||re||q.signal.aborted)){re=!0;try{let ze=K;if(K.forecast)try{const Ee=await $o(K.pin,{signal:q.signal,accepted:!0});if(q.signal.aborted)return;(Ee.time!==K.forecast.time||Ee.expiresAt!==K.forecast.expiresAt)&&(ze={...K,forecast:Ee},me(ze),te(_e=>_e===K.forecast?Ee:_e))}catch{if(q.signal.aborted)return;if(te(null),K.data){const Ee={...K,forecast:null};o.current?.review?.site.apply(Wt(Ee)),me(Ee),I("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else xe(o.current?.review),me(null),o.current?.review?.site.apply(null),I("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(ze.day==="now"||ze!==K)&&o.current?.review?.site.apply(Wt(ze),!0)}catch{xe(o.current?.review),me(null),I("현장을 다시 적용해 주세요.")}finally{re=!1}}}const Te=setInterval(fe,6e4);return document.addEventListener("visibilitychange",fe),()=>{clearInterval(Te),q.abort(),document.removeEventListener("visibilitychange",fe)}},[o,K]);const Ke=(q,re,fe,Te)=>B.jsx("div",{className:"ns-choices",role:"group","aria-label":q,children:Object.entries(re).map(([ze,Ee])=>B.jsx("button",{type:"button","aria-pressed":String(fe)===ze,onClick:()=>Te(ze),children:Ee},ze))}),[Oe,et]=oe()?.dimensions||[],on=ve.useMemo(()=>K?.data?.full&&Oe&&et?Ls(K.data,K.bearing,K.offset,Oe,et):null,[K,Oe,et]),ut=U?.cutRoads||on?.road,at=U?.omitted||on?.building,Pt=U?.cutBridges||on?.bridge,Zn=Pt?ut?"도로·교량":"교량":"도로",Jn=ve.useMemo(()=>Ns(K?.data,K?.addressPin,K?.offset),[K]),Ft=oe()?.bounds(),nt=!!(K&&C&&!d&&!K.regional&&!c&&!J);return ve.useEffect(()=>(Yo(nt?()=>we([{...K.pin,label:"현재 현장",addressPin:K.addressPin,osm:K.osm,officialAddress:K.officialAddress}]):null),()=>Yo(null)),[nt,K]),B.jsxs(B.Fragment,{children:[be&&K&&!c&&B.jsx(Ta,{api:o,bearing:K.bearing,points:be,initialIndex:0,onPick:pe,onClose:()=>we(null)}),K?.data?.places?.length>0&&R&&!d&&!c&&Ft&&oe().element.parentElement&&vo.createPortal(B.jsx(zi,{canvas:oe().element,state:K,dimensions:oe().dimensions}),oe().element.parentElement),K&&!c&&Ft&&oe().element.parentElement&&vo.createPortal(B.jsxs("div",{className:"ns-stamp","data-bearing":K.bearing,"data-buildings":K.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Ft.width-24)+"px"},children:[K.data&&!d&&B.jsx(Si,{canvas:oe().element,action:R?"내 건물 확대":"주변 조감도",onPress:()=>R?xe(oe()):ce(oe())}),B.jsxs(ki,{canvas:oe().element,shown:K,overlap:!!(ut||Pt||at),children:[K.data?.missing||K.data?.truncated||!K.data&&K.emptyMap?B.jsx("span",{className:"ns-risk",children:K.emptyMap?"지도 자료 없음":K.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,ut||Pt||at?B.jsx("span",{className:"ns-risk",children:ut||Pt?Zn+" 겹침 가능 · "+(at?"건물 겹침 가능":Pt?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Jn?B.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),oe().element.parentElement),l&&B.jsxs("div",{className:"ns-editor",ref:E,children:[B.jsxs("div",{className:"nr-row",children:[B.jsx("b",{children:"현장 위치"}),K?.data&&!d&&B.jsx("button",{type:"button",onClick:()=>{R?xe(oe()):ce(oe()),i()},children:R?"내 건물 확대":"주변 조감도"}),B.jsx("button",{type:"button",onClick:ke,children:"내 위치"})]}),B.jsx(La,{region:v,onChange:q=>{H(),y(q),h("")}}),B.jsxs("div",{className:"ns-search",children:[B.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Na(v),onKeyDown:q=>{q.key==="Enter"&&!q.nativeEvent.isComposing&&(u.trim()||x)&&!J&&(q.preventDefault(),de())},onChange:q=>W(q.target.value)}),B.jsx(xa,{label:"주소",disabled:!!J,onText:W},JSON.stringify([v.province,v.city,v.town,J,u])),!b&&B.jsx("button",{type:"button",disabled:!u.trim()&&!x||!!J,onClick:()=>de(),children:x?"지도":F?"검색":"위치 설정"})]}),p.length>0&&B.jsx(Va,{api:o,bearing:le,openMap:x&&p[0]?.regional,points:p,onPick:ee,onDirect:pe,editor:!0,onAlternate:q=>{const re=v.town&&(!/[읍면]$/.test(v.town)||v.village)?q.number:q.address;h(re),de(re)}}),(v.province||p[0]?.regional||C?.regional)&&B.jsx(Vs,{}),p[0]?.source==="OpenStreetMap"&&Gn(!0,!1),B.jsxs("details",{children:[B.jsx("summary",{children:"주소로 위치 찾기"}),B.jsx("small",{children:eo.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),B.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),B.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),B.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:q=>{const re=q.target.files[0];re&&(H(),r(null),$("주소록 확인 중",async()=>{if(re.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const fe=JSON.parse(await re.text());if(!Array.isArray(fe)||!fe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(fe),I("주소록 "+fe.length+"건을 열었습니다.")}}))}})]}),C&&B.jsxs(B.Fragment,{children:[B.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),B.jsxs("div",{className:"nr-grid two",children:[!C.regional&&B.jsx("button",{type:"button",disabled:!!J,onClick:Se,children:"주변 지도 보기"}),eo.weather&&B.jsx("button",{type:"button",disabled:!!J,onClick:De,children:"현재 예보 조회"})]})]}),J&&B.jsx("div",{role:"status",children:J}),je&&B.jsx("div",{role:"status",className:"ns-notice",children:je}),k&&B.jsxs(B.Fragment,{children:[Oe&&et?B.jsx(Ci,{addressPin:Zo(C),data:j,offset:z,setOffset:q=>{G(),te(null),A(q)},bearing:Me,dimensions:[Oe,et]}):B.jsx("small",{children:"건물 규격을 확인 중입니다."}),g&&B.jsxs("small",{children:["약 ",Math.round(g.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",B.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:g.source})," · ",g.accessedAt.slice(0,10)]}),B.jsxs("label",{children:[B.jsx("input",{type:"checkbox",checked:Q,onChange:q=>ne(q.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),B.jsxs("b",{children:["건물 정면",ye!=null&&" · 도로 평행 "+Math.round(Me*10)%3600/10+"°"]}),B.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[ye!=null&&B.jsx("button",{type:"button","aria-pressed":le==null,onClick:()=>ie(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((q,re)=>B.jsx("button",{type:"button","aria-pressed":(ye==null?Me:le)===re*90,onClick:()=>ie(re*90),children:q},q))]}),Ce&&B.jsx("small",{className:"ns-street",children:Ce}),k&&ye==null&&B.jsxs("label",{children:["도로 방향 미확인 · ",Me,"° ",B.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:Me,onChange:q=>ie(+q.target.value)})]}),B.jsx("b",{children:"계절과 시간"}),Ke("계절",{now:"현재",...Mi},P,q=>{N(q),te(null)}),Ke("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,L),B.jsx("b",{children:"날씨"}),Ke("날씨",Vn,T?"":X,q=>{he(q),te(null)}),T&&B.jsxs("div",{className:"ns-forecast",children:[B.jsxs("b",{children:[Vn[T.weather]," · ",T.temperature," °C · 풍속 ",T.wind," m/s"]}),B.jsxs("small",{children:[T.time.replace("T"," ")," 한국 시각부터 ",T.periodHours,"시간 예보 · 강수량 ",T.precipitation,"mm"]}),Gn(!1,!0)]}),B.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",Q&&k?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),U&&K?.data===j&&Q&&K.bearing===Me&&K.offset===z&&B.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",U.buildings,"개",U.illustrated?" · 대장 면적 기반 배치 추정 "+U.illustrated+"개":""," · 겹친 윤곽 ",U.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",U.cutRoads,"곳",U.cutBridges?" · 교량 "+U.cutBridges+"곳":""]}),B.jsxs("div",{className:"ns-actions",children:[B.jsx("button",{type:"button",onClick:()=>{H(),y(zn),r(null),h(""),L("now"),N("now"),he("clear"),f(oe()?.light()),i()},children:"기본 복원"}),B.jsx("button",{type:"button",disabled:!!J,onClick:Be,children:"3D에 적용"})]})]})]})}const cn=(e,t)=>e[0]-t[0]||e[1]-t[1],It=e=>e[0]+","+e[1],Ai=(e,t,a)=>{const s=t[0]-e[0],r=t[1]-e[1],o=a[0]-t[0],l=a[1]-t[1];return s*o+r*l>0&&Math.abs(s*l-r*o)<1e-7},ji=Math.tan(Math.PI/8);function wo(e,t,a){const s=t[0]-e[0],r=t[1]-e[1],o=a[0]-t[0],l=a[1]-t[1],c=s*o+r*l;return c>0&&Math.abs(s*l-r*o)<=c*ji}const Pi=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(a=>!!e[a]==!!t[a]);function Mo(e){return Ws(e)}const Fi=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function _i(e,t){return!Fi.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(a=>e[a]===t[a])}function Ii(e){if(e.roads.length<2)return e;const t=new Map;if(Ws(e.roads,t),!t.size)return e;function a(r){const o=new Set,l=[];for(const c of r){const i=t.get(c);i?o.has(i)||(o.add(i),l.push(i)):l.push(c)}return l}const s={...e,roads:a(e.roads)};return e.full?.roads&&(s.full={...e.full,roads:a(e.full.roads)}),s}function Ws(e,t){const a=[],s=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const i=[];for(const f of c.points){const d=i.at(-1);(!d||cn(d,f))&&i.push(f)}if(i.length<2)continue;const n={...c,points:i,sourceRoad:c};a.push(n);for(const f of[0,i.length-1]){const d=It(i[f]);s.has(d)||s.set(d,[]),s.get(d).push({row:n,i:f})}}for(const{points:c}of a)for(let i=1;i<c.length-1;i++)s.delete(It(c[i]));const r=new Map;for(const c of s.values()){if(c.length!==2)continue;const[i,n]=c;if(i.row===n.row||!Pi(i.row,n.row)||t&&!_i(i.row,n.row))continue;const f=({row:d,i:u})=>d.points[u?u-1:1];wo(f(i),i.row.points[i.i],f(n))&&r.set(It(i.row.points[i.i]),c)}const o=new Set,l=[];for(const c of a){if(o.has(c))continue;const i=r.has(It(c.points[0]));if(i&&r.has(It(c.points.at(-1)))||t&&!i&&!r.has(It(c.points.at(-1))))continue;const n=[];let f=c,d=i;const u=[];for(;f&&!o.has(f);){o.add(f),n.push(f.sourceRoad);const p=d?f.points.slice().reverse():f.points;for(const v of p){const y=u.at(-1),x=u.at(-2);y&&!cn(y,v)||(x&&Ai(x,y,v)&&Math.hypot(v[0]-x[0],v[1]-x[1])<2e3&&u.pop(),u.push(v))}const m=r.get(It(p.at(-1)))?.find(v=>v.row!==f);f=m?.row,d=!!m?.i}cn(u[0],u.at(-1))>0&&u.reverse();const h={...c.sourceRoad,points:u};if(t){if(n.length>1)for(const p of n)t.set(p,h)}else l.push(h)}if(!t){for(const c of a)o.has(c)||l.push(c.sourceRoad);return l.sort((c,i)=>cn(c.points[0],i.points[0])||cn(c.points.at(-1),i.points.at(-1))||c.width-i.width)}}function Di(e){if(!e.some(r=>r[8]))return new bo;const t=new bo(1,1,1,4,1,4),a=t.attributes.position.clone(),s=t.attributes.normal.clone();for(let r=0;r<a.count;r++){const o=a.getX(r),l=a.getZ(r),c=Math.max(Math.abs(o),Math.abs(l));if(!c)continue;const i=Math.hypot(o,l);a.setX(r,c*o/i),a.setZ(r,c*l/i),s.getY(r)||s.setXYZ(r,o/i,0,l/i)}return t.morphAttributes.position=[a],t.morphAttributes.normal=[s],t}function Hs(e,t,{e:a,s}){const r=a.dx*t.dz-a.dz*t.dx,o=Math.min(t.half,a.r*.88)*Math.abs(r),l=e.get(a.line)||[];for(const c of[-1,1]){const i=s+c*a.r/r,n=Math.min(1.5,.38*a.r);i<-n||i>t.length+n||l.push({c:t,side:c,at:i,half:o})}l.length&&e.set(a.line,l)}function Ei(e,t,a,s){if(!t?.length)return[];const{a:r,b:o,normalA:l,normalB:c,side:i,width:n}=e,f=[(r[1]-o[1])/s,(o[0]-r[0])/s],d=(b,w=f)=>b.map((g,S)=>g-i*(n/2+.15)*w[S]),u=d(r,l),h=d(o,c),[p,m]=a(u),[v,y]=a(h),x=[];for(const b of t){if(b.side!==i)continue;const{c:w,at:g,half:S}=b,k=(v-p)*w.dz-(y-m)*w.dx;if(Math.abs(k)<.76*Math.hypot(v-p,y-m)||Math.abs(k)<.01)continue;const M=((w.x-p)*w.dz-(w.z-m)*w.dx)/k,z=(p-w.x+(v-p)*M)*w.dx+(m-w.z+(y-m)*M)*w.dz;if(Math.abs(z-g)>1.6)continue;const A=M*s,C=S*s/Math.abs(k);if(A+C+1.2<0||A-C-1.2>s)continue;const _=u.map((j,P)=>j+(h[P]-j)*M);x.push({lo:A-C,hi:A+C,point:_})}return x}function Ui(e,t,a){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:a.some(({lo:s,hi:r,point:o})=>t>s-1.2&&t<r+1.2&&Ve(e,o,!1)<2.25)}function Bi(e,t){const a=[];for(const{lo:r,hi:o}of e)for(const l of[r-1.2,r,o,o+1.2])l>.001&&l<t-.001&&a.push(l);function s(r){let o=0;for(const{lo:l,hi:c}of e)o=Math.max(o,1-Math.max(l-r,r-c,0)/1.2);return o}return{rows:a,depth:s}}const qs=new Set(["primary","secondary","tertiary"]),Xs=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),ko=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),dn=e=>e!=null&&!["no","false","0"].includes(String(e));function Ri(e){return e.frontage===!1?!1:(qs.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!dn(e.bridge)&&!dn(e.tunnel)&&!e.tracktype&&!dn(e.ramp)&&!dn(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Xs.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function So(e,t){const a=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(a)&&a>=.8&&a<=10?a:null}function no(e,t){const a=t>0?e.sidewalkLeft:e.sidewalkRight;return a!=null?a==="yes":e.sidewalk==null?So(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&So(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Ti(e){const t=[];for(const a of e.slice(0,650)){const s=a?.points;if(!Array.isArray(s)||s.length<3||s.length>128||!s.every(ko))continue;let r=0,o=0;for(const[l,c]of s)r+=l,o+=c;t.push([r/s.length,o/s.length])}return t}function Li({a:e,dx:t,dy:a,length:s},r){let o=0;for(const[l,c]of r){const i=l-e[0],n=c-e[1],f=i*t+n*a;if(f>=-30&&f<=s+30&&Math.abs(t*n-a*i)<=60&&++o>=3)return!0}return!1}function Ni(e,t){const{line:a,a:s,dx:r,dy:o,length:l}=e;let c=0,i;for(const n of t){if(n.line===a||!(n.oneway||e.oneway)||Math.abs(n.dx*r+n.dy*o)<.94)continue;const f=n.a[0]-s[0],d=n.a[1]-s[1],u=f*r+d*o,h=u+n.length*(n.dx*r+n.dy*o),p=Math.max(0,Math.min(u,h)),m=Math.min(l,Math.max(u,h));if(m<=p)continue;const v=m-p<Math.min(4,.6*l,.6*n.length);if(v&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const y=((p+m)*.5-u)/(h-u),x=r*d-o*f+y*n.length*(r*n.dy-o*n.dx),b=(a.width+n.line.width)*.5;if(Math.abs(x)<b*.55||Math.abs(x)>b+10)continue;const w=x>0?1:2;if(v){const g=i;if(i={q:n,side:w,span:m-p},!g||g.side!==w||g.q.line!==n.line||g.q.index+1!==n.index||g.q.dx*n.dx+g.q.dy*n.dy<1-1e-8||Math.abs(n.dx*r+n.dy*o)<1-1e-8||g.span+m-p<l-1e-8)continue}c|=w}return c}function Vi(e,t,a){if(!e||e.index+1!==t.index)return;const s=e.dx*t.dx+e.dy*t.dy;if(s<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+s),o=a*r;(s<.5?(Math.abs(a)+t.edge.width/2)*Math.abs(r):Math.abs(o))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+s),(e.dx+t.dx)/(1+s)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*o,t.edge.a[1]+t.dy*o])}function Gi(e){if(!Array.isArray(e?.roads))return[];const t=Ti(Array.isArray(e.buildings)?e.buildings:[]),a=[],s=[];let r=2048;const o=[],l=[];for(const i of e.roads.slice(0,650)){if(!i||!Ri(i)||!Array.isArray(i.points))continue;const n=no(i,1),f=no(i,-1),d=n!==null||f!==null;(n||f?o:l).push({line:i,explicit:d})}for(const{line:i,explicit:n}of o.concat(l).slice(0,130)){const f=dn(i.oneway)||i.paintFlow==="one-way";for(let d=1;d<i.points.length&&r>0&&a.length<768;d++,r--){const u=i.points[d-1],h=i.points[d];if(!ko(u)||!ko(h))continue;const p=h[0]-u[0],m=h[1]-u[1],v=Math.hypot(p,m);v>=.05&&a.push({line:i,explicit:n,oneway:f,index:d,a:u,b:h,dx:p/v,dy:m/v,length:v})}}a.sort((i,n)=>Number(n.explicit)-Number(i.explicit));const c=new Map;for(const i of a){const{line:n,a:f,b:d,dx:u,dy:h,explicit:p}=i,m=n.lanes>=4&&n.width>=10&&Xs.has(n.surface);if(!p&&(!qs.has(n.roadClass)||n.width<5||!m&&!Li(i,t)))continue;const v=Ni(i,a),y=n.width>=10||n.lanes>=4?2.4:2;for(const x of[1,-1]){if(v&(x>0?1:2)||no(n,x)===!1)continue;const b=So(n,x)??y,w=x*(n.width*.5+b*.5+.15),g=([M,z])=>[M-h*w,z+u*w],S={a:g(f),b:g(d),width:b,owner:n,side:x},k=c.get(x);if(k?.line===n&&Vi(k,{...i,edge:S},w),c.set(x,{...i,edge:S}),s.push(S),s.length===384)return s}}return s}const ts=e=>Number.isFinite(e)&&Math.abs(e)<=mt+.01,Oi=e=>Array.isArray(e)&&e.length===2&&ts(e[0])&&ts(e[1]),Go=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Oi),oo=e=>Go(e,3)&&Math.abs(yn(e))>2,so=(e,t)=>Array.isArray(e)?e.slice(0,t):[],On=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),zo=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a];function Wi({latitude:e,longitude:t}={}){const a=[[0,-mt],[0,mt],[1,-mt],[1,mt]];if(Number.isFinite(e)&&Number.isFinite(t)){const s=e*Math.PI/180,r=2**14,o=2*Math.PI*6378137*Math.cos(s)/r,l=(t+180)*r/360,c=(1-Math.asinh(Math.tan(s))/Math.PI)*r/2;a.push([0,(Math.round(l)-l)*o],[1,(c-Math.round(c))*o])}return(s,r)=>a.some(([o,l])=>Math.abs(s[o]-l)<.05&&Math.abs(r[o]-l)<.05)}function Rn(e,t,a,s){const r=On(t,a);if(r<2)return!1;const o=(a[0]-t[0])/r,l=(a[1]-t[1])/r,c=d=>(d[0]-t[0])*o+(d[1]-t[1])*l,i=d=>(d[0]-t[0])*l-(d[1]-t[1])*o,n=c(e.a),f=c(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=r+1.5&&Math.abs(n-f)>=.96*On(e.a,e.b)&&Math.max(Math.abs(i(e.a)),Math.abs(i(e.b)))<=s}function Hi(e,t,a,s){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let o=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const c=zo(l.a,l.b,.5);for(const i of a){const n=i.points;if(o-=n.length,o<0)return;if(i.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!s(u,p)&&Rn(l,u,p,8)}))continue;const f=Ve(i,c,!0);if(f<.25||f>64)continue;r.every(u=>!Go(u?.points,2)||(o-=u.points.length,o<0)?!1:Ve(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function qi(e){const t=[],a=Wi(e?.origin||{}),s=new Set;let r=1600;function o(n,f,d,u=!1,h,p=!1){const m=On(n,f);if(m<.5||m>r||t.length>=160||a(n,f))return;const v=[n,f].map(y=>y.map(x=>Math.round(x*10)).join(",")).sort().join("/");s.has(v)||(s.add(v),r-=m,t.push({a:n.slice(),b:f.slice(),kind:d,...["wall","fence","block","retaining"].includes(d)&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...d==="fence"&&p?{agri:!0}:{},...u?{residential:!0}:{}}))}e:for(const n of so(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!Go(n.points,2)))for(let f=1;f<n.points.length;f++){if(n.inferred){const d=n.points[f-1],u=n.points[f];if(a(d,u)||t.some(h=>Rn(h,d,u,1.6)||Rn({a:d,b:u},h.a,h.b,1.6)))continue}if(o(n.points[f-1],n.points[f],n.kind,!1,n.height,n.agri),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=so(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!oo(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(yn(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Hi(e,t,l,a),t;const c=t.filter(n=>["wall","fence"].includes(n.kind));let i=5e5;for(const n of so(e.estates,20)){if(!oo(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(oo))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(i-=u,i>=0&&Ve(n,p,!0)===0);if(!l.some(p=>p.points.every(h))){if(i<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],v=f[(p+1)%f.length],y=On(m,v);if(a(m,v))continue;for(const M of c)!M.residential&&Rn(M,m,v,1.5)&&(M.residential=!0);if(y<6||t.length>=160||r<.5)continue;const x=(v[0]-m[0])/y,b=(v[1]-m[1])/y,w=M=>(M[0]-m[0])*x+(M[1]-m[1])*b,g=M=>Math.abs((M[0]-m[0])*b-(M[1]-m[1])*x)<1.5;if(t.some(M=>g(M.a)&&g(M.b)&&Math.min(w(M.a),w(M.b))<y&&Math.max(w(M.a),w(M.b))>0))continue;const S=Math.ceil(y/32),k=Math.min(3,y*.2)/y;for(let M=0;M<S&&(o(zo(m,v,M/S+k),zo(m,v,(M+1)/S-k),"hedge",!0),!(t.length>=160||r<.5));M++);}}return t}function Ks(e,t,a,s,r=[0,0],o){const l=Gi(e),c=qi(e),i=[];if(!l.length&&!c.length)return i;const n=(g,S)=>g&&g[0]*g[0]+g[1]*g[1]>4/3?Math.hypot(...g)*(S/2+.15):0,f=l.reduce((g,S)=>Math.max(g,S.width*.5+.75,n(S.normalA,S.width),n(S.normalB,S.width)),2),d=new Map,u=g=>Math.floor(g/14),h=e.full||e;let p=42e3,m=12e5;function v(g,S,k=!1,M=!1){const z=g.points;if(!z?.length)return;let A=1/0,C=1/0,_=-1/0,j=-1/0;for(const[O,L]of z)A=Math.min(A,O),_=Math.max(_,O),C=Math.min(C,L),j=Math.max(j,L);const P=S+f,N={row:g,r:S,closed:k,gate:M,cost:z.length+(g.holes||[]).reduce((O,L)=>O+L.length,0)};for(let O=u(A-P);O<=u(_+P);O++)for(let L=u(C-P);L<=u(j+P);L++){if(--p<0)return;const X=O*100+L;d.has(X)||d.set(X,[]),d.get(X).push(N)}}for(const g of h.roads||[])g.bridge||v(g,Math.min(20,g.width/2||2.5)+.33);for(const g of h.buildings||[])v(g,.32,!0);for(const g of e.extra||[])v(g,.32,!0);for(const g of h.land||[])["water","beach"].includes(g.kind)&&v(g,.3,!0);for(const g of e.gates||[])v({points:[g]},2.5,!1,!0);const y=new Set;for(const g of e.roads||[])!g.bridge&&Ve(g,r,!1)<(g.width/2)**2&&y.add(g);const x=(g,S,k,M,z)=>{const[A,C]=t(g);if(Math.max(Math.abs(g[0]),Math.abs(g[1]))+S>mt||No(e,g)||!y.has(k)&&Math.abs(A)<a/2+S+1&&Math.abs(C)<s/2+S+1)return!1;for(const{row:_,r:j,closed:P,gate:N,cost:O}of d.get(u(g[0])*100+u(g[1]))||[]){if(_===k||N&&k)continue;if((m-=O)<0||(N?(_.points[0][0]-g[0])**2+(_.points[0][1]-g[1])**2:Ve(_,g,P))<(j+S)**2&&!(z.length&&Ui(_,M,z)))return!1}return!0};let b=9e3;function w(g){const{a:S,b:k,owner:M,kind:z="walk",residential:A,side:C,normalA:_,normalB:j}=g,P=g.width??(z==="hedge"?.76:A?.5:.24),N=k[0]-S[0],O=k[1]-S[1],L=Math.hypot(N,O);if(!(L>.05))return;const X=Math.ceil(L/1.25),he=T=>[S[0]+N*T/X,S[1]+O*T/X],le=M?Ei(g,o?.get(M),t,L):[],ie=Math.hypot(P/2,L/(2*X)),Q=n(_,P),ne=n(j,P),ye=Q&&!x(S,Q,M,0,le),Me=ne&&!x(k,ne,M,L,le);let Ce=-1;for(let T=0;T<=X;T++){if(--b<0||m<0||p<0||i.length>=420)return;if(T<X&&!(T===0&&ye)&&!(T===X-1&&Me)&&x(he(T+.5),ie,M,(T+.5)*L/X,le))Ce<0&&(Ce=T);else if(Ce>=0){if((T-Ce)*L/X>=Math.min(L,z==="walk"?1.6:.8)){const te={a:he(Ce),b:he(T),kind:z,width:P,...g.height!=null?{height:g.height}:{},...g.agri?{agri:!0}:{},residential:A,side:C,dropA:Ce>0,dropB:T<X,normalA:Ce===0?_:null,normalB:T===X?j:null},je=Ce*L/X;if(le.length&&(te.bands=le.filter(I=>I.hi+1.2>je&&I.lo-1.2<T*L/X).map(I=>({lo:I.lo-je,hi:I.hi-je}))),z==="walk"&&(te.normalA||te.normalB)){const I=be=>be?(N*be[0]+O*be[1])/L:0,J=C*(I(te.normalB)-I(te.normalA)),se=(T-Ce)*L/X;se+Math.min((-P/2-.15)*J,P/2*J)>.001?i.push(te):J<0&&te.dropA!==te.dropB&&!te.bands?.length&&(te.backLimit=(se-.02)/-J,i.push(te))}else i.push(te)}Ce=-1}}}for(const g of l)w(g);for(const{a:g,b:S,width:k}of i)v({points:[g,S]},k/2);for(const g of c)w(g);return i}const ao=e=>Number.isInteger(e?.lanes)&&e.lanes>=2?2.4:2.75;function ns(e,t){const a=[],s=new Map;for(const o of e){const l=o.width/2;if(!(l>=1.25))continue;let c=0;for(let i=1;i<o.points.length;i++){const[n,f]=o.points[i-1],[d,u]=o.points[i],h=Math.hypot(d-n,u-f);h<.01||(a.push({line:o,x:n,z:f,u:d,v:u,start:c,length:h,r:l,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-l,right:Math.max(n,d)+l,low:Math.min(f,u)-l,high:Math.max(f,u)+l}),c+=h)}}function r(o,l,c,i,n){const f=o.r>=ao(o.line);if(!f&&!(t&&o.r>=1.5))return;const d=o.start+Math.max(0,Math.min(l,o.length)),u=(c.r+o.r*n+.55)/i,h=Math.min(18,u);let p=d-h,m=d+h;if(t&&o.r>=1.5){const y=t.get(o.line)||[];y.push([p,m]),t.set(o.line,y)}if(!f)return;const v=s.get(o.line)||[];if(u>18){let y=Math.max(-l,-u),x=Math.min(o.length-l,u);const b=o.dx*c.dx+o.dz*c.dz;if(Math.abs(b)>1e-8){const w=(o.x+l*o.dx-c.x)*c.dx+(o.z+l*o.dz-c.z)*c.dz,g=o.r*i+.55,S=(-g-w)/b,k=(c.length+g-w)/b,M=(-.55-w)*b,z=(c.length+.55-w)*b,A=(c.r+.55)*i;y=Math.max(y,Math.min(S,k),Math.min(M,z)-A),x=Math.min(x,Math.max(S,k),Math.max(M,z)+A)}x>y&&(p=Math.min(p,o.start+l+y),m=Math.max(m,o.start+l+x))}v.push([p,m]),s.set(o.line,v)}a.sort((o,l)=>o.left-l.left);for(let o=0;o<a.length;o++){const l=a[o];for(let c=o+1;c<a.length&&a[c].left<=l.right;c++){const i=a[c];if(l.line===i.line||l.high<i.low||l.low>i.high||l.r<ao(l.line)&&i.r<ao(i.line)&&!t||l.line.bridge===!0!=(i.line.bridge===!0))continue;const n=l.dx*i.dz-l.dz*i.dx,f=Math.abs(n);if(f<.14)continue;const d=i.x-l.x,u=i.z-l.z,h=(d*i.dz-u*i.dx)/n,p=(d*l.dz-u*l.dx)/n,m=i.r+(l.line.roadClass&&i.line.roadClass?1.2:0),v=l.r+(l.line.roadClass&&i.line.roadClass?1.2:0);if(h<-m||h>l.length+m||p<-v||p>i.length+v)continue;const y=Math.abs(l.dx*i.dx+l.dz*i.dz);r(l,h,i,f,y),r(i,p,l,f,y)}}for(const o of s.values())o.sort((l,c)=>l[0]-c[0]);return s}const Co=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),Xi=new Set(["gravel","fine_gravel","pebblestone","earth","ground","dirt","mud","sand","clay","grass","grass_paver","compacted","unpaved","woodchips"]);function Ki(e,t){if(!Array.isArray(e)||e.length<2)return e;const a=[];for(const o of e){const l=(o?.width||0)/2;if(!(!o||o.bridge===!0||Co.has(o.roadClass)||!(l>=1.25)||!Array.isArray(o.points)||o.points.length<2))for(let c=1;c<o.points.length;c++){const[i,n]=o.points[c-1],[f,d]=o.points[c],u=Math.hypot(f-i,d-n);u<.05||a.push({line:o,x:i,y:n,dx:(f-i)/u,dy:(d-n)/u,len:u,r:l})}}if(!a.length)return e;let s=!1;const r=e.map(o=>{const l=o?.points,c=(o?.width||0)/2;if(!o?.roadClass||o.bridge===!0||Co.has(o.roadClass)||!(c>=1.25)||!Array.isArray(l)||l.length<2)return o;let i=null;for(const f of[0,l.length-1]){const d=l[f],u=l[f===0?1:f-1],h=d[0]-u[0],p=d[1]-u[1],m=Math.hypot(h,p);if(m<.05)continue;const v=h/m,y=p/m;let x=!1,b=null,w=1/0;for(const g of a){if(g.line===o)continue;const S=Math.max(0,Math.min(g.len,(d[0]-g.x)*g.dx+(d[1]-g.y)*g.dy)),k=g.x+g.dx*S,M=g.y+g.dy*S,z=Math.hypot(k-d[0],M-d[1]);if(z<=.05){x=!0;break}if(z>g.r+1.8)continue;const A=v*g.dy-y*g.dx;if(Math.abs(A)<.24)continue;const _=g.x-d[0],j=g.y-d[1],P=(_*g.dy-j*g.dx)/A,N=(_*y-j*v)/A,O=g.r+Math.max(2.4,c*.8);if(P<=0||P>O||N<-.8||N>g.len+.8)continue;const L=Math.max(0,Math.min(g.len,N)),X=P+Math.abs(N-L);X<w&&(w=X,b=[g.x+g.dx*L,g.y+g.dy*L])}!x&&b&&(i??=l.map(g=>[g[0],g[1]]),i[f]=b)}if(!i)return o;s=!0;const n={...o,points:i};return t?.set(o,n),n});return s?r:e}function $i(e,t){if(!Array.isArray(e)||e.length<2)return[];const a=[];for(const o of e){const l=(o?.width||0)/2;if(!o?.roadClass||o.bridge===!0||Co.has(o.roadClass)||Xi.has(o.surface)||/^grade[2-5]$/.test(o.tracktype)||!(l>=1.5)||!Array.isArray(o.points)||o.points.length<2)continue;const c=o.points.map(t);for(let i=1;i<c.length;i++){const[n,f]=c[i-1],[d,u]=c[i],h=Math.hypot(d-n,u-f);h>=1.2&&a.push({line:o,x:n,z:f,u:d,v:u,len:h,r:l,dx:(d-n)/h,dz:(u-f)/h})}}if(a.length<2)return[];const s=[],r=new Set;for(let o=0;o<a.length&&s.length<72;o++){const l=a[o];for(let c=o+1;c<a.length&&s.length<72;c++){const i=a[c];if(l.line===i.line)continue;const n=l.dx*i.dz-l.dz*i.dx;if(Math.abs(n)<.32)continue;const d=i.x-l.x,u=i.z-l.z,h=(d*i.dz-u*i.dx)/n,p=(d*l.dz-u*l.dx)/n;if(h<-i.r*.6||h>l.len+i.r*.6||p<-l.r*.6||p>i.len+l.r*.6)continue;const m=l.x+l.dx*Math.max(0,Math.min(l.len,h)),v=l.z+l.dz*Math.max(0,Math.min(l.len,h)),y=[];if(h>1.4&&y.push({line:l.line,dx:-l.dx,dz:-l.dz,r:l.r,avail:h}),l.len-h>1.4&&y.push({line:l.line,dx:l.dx,dz:l.dz,r:l.r,avail:l.len-h}),p>1.4&&y.push({line:i.line,dx:-i.dx,dz:-i.dz,r:i.r,avail:p}),i.len-p>1.4&&y.push({line:i.line,dx:i.dx,dz:i.dz,r:i.r,avail:i.len-p}),!(y.length<2)){for(const x of y)x.ang=Math.atan2(x.dz,x.dx);y.sort((x,b)=>x.ang-b.ang);for(let x=0;x<y.length&&s.length<72;x++){const b=y[x],w=y[(x+1)%y.length];if(b.line===w.line)continue;let g=w.ang-b.ang;if(g<=0&&(g+=Math.PI*2),g<.48||g>2.62)continue;const S=Math.round(m*2)+":"+Math.round(v*2)+":"+Math.round(b.ang*20)+":"+Math.round(w.ang*20);if(r.has(S))continue;const k=Math.sin(g),M=Math.cos(g),z=(w.r+b.r*M)/k,A=(b.r+w.r*M)/k,C=Math.min(4.6,Math.max(1.8,Math.min(b.r,w.r)*.9)),_=C/Math.tan(g/2);if(z+_>b.avail+1.2||A+_>w.avail+1.2)continue;r.add(S);const j=[-b.dz,b.dx],P=m+b.dx*z+j[0]*b.r,N=v+b.dz*z+j[1]*b.r,O=P+b.dx*_,L=N+b.dz*_,X=P+w.dx*_,he=N+w.dz*_,le=O+j[0]*C,ie=L+j[1]*C,Q=Math.atan2(L-ie,O-le);let ne=Math.atan2(he-ie,X-le)-Q;for(;ne>Math.PI;)ne-=Math.PI*2;for(;ne<-Math.PI;)ne+=Math.PI*2;const ye=4,Me=[];for(let I=0;I<=ye;I++){const J=Q+ne*I/ye;Me.push([le+Math.cos(J)*C,ie+Math.sin(J)*C])}const Ce=P+(m-P)*.12,T=N+(v-N)*.12,te=b.r<=w.r?b.line:w.line,je=[];for(let I=0;I<ye;I++)je.push([[Ce,.1192,T],[Me[I][0],.1192,Me[I][1]],[Me[I+1][0],.1192,Me[I+1][1]]]);s.push({line:te,tris:je})}}}}return s}function $s(e,t,a){if(!e)return[[0,1,1]];const s=[];let r=0;for(const[o,l]of e){if(o>=t+a)break;const c=Math.max(0,(o-t)/a),i=Math.min(1,(l-t)/a);i<=r||(c>r&&s.push([r,c,1]),s.at(-1)?.[2]===0?s.at(-1)[1]=i:s.push([Math.max(r,c),i,0]),r=i)}return r<1&&s.push([r,1,1]),s}function Ys(e,t){const a=[];for(let s=1;s<e.length-1;s++){const[r,o]=e[s],l=e[s-1],c=e[s+1],i=r-l[0],n=o-l[1],f=c[0]-r,d=c[1]-o,u=Math.hypot(i,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(i*f+n*d)/(u*h);p<.5||t*Math.abs(i*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(a[s]=[(n/u+d/h)/p,-(i/u+f/h)/p])}return a}const Yi=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Zi(e,t,a){const s=e.points;if(e.bridge||!Yi.has(e.roadClass)||s.length<3||a.left<4)return e;const r=e.width,o=r/2;if(!(r>=3&&r<=40))return e;const l=[s[0]];let c=0;for(let i=1;i<s.length-1;i++){const n=s[i],[f,d]=n,u=f-s[i-1][0],h=d-s[i-1][1],p=s[i+1][0]-f,m=s[i+1][1]-d,v=Math.hypot(u,h),y=Math.hypot(p,m);c+=v;const x=Math.atan2(u*m-h*p,u*p+h*m),b=Math.abs(x);if(b<.045||b>1.96||Math.min(v,y)<.85){l.push(n);continue}const w=Math.tan(b/2),g=Math.min(Math.max(13,r*3.1),.43*Math.min(v,y)/w,Math.min(3.4,r*.29)/(1-Math.cos(b/2))),S=g*w,k=Math.max(3,Math.ceil(b/.063));if(g<o+3.2||k>a.left||t?.some(([j,P])=>j<c+S&&P>c-S)){l.push(n);continue}const M=u/v,z=h/v,A=Math.sign(x),C=f-M*S,_=d-z*S;l.push([C,_]);for(let j=1;j<k;j++){const P=b*j/k,N=g*Math.sin(P),O=A*g*(1-Math.cos(P));l.push([C+M*N-z*O,_+z*N+M*O])}l.push([f+S*p/y,d+S*m/y]),a.left-=k}return l.push(s.at(-1)),l.length===s.length?e:{...e,points:l}}function Ao(e){const t=Ii(e),a=new Map,s=Ki(t.roads,a),r=s===t.roads?t:{...t,roads:s},o=new Map,l=ns(r.roads,o),c={left:640},i=r.roads.map((f,d)=>{const u=Zi(f,o.get(f),c);return u!==f&&a.set(t.roads[d],u),u});if(!a.size)return{visual:t,junctions:l};const n={...t,roads:i};return t.full&&(n.full={...t.full,roads:t.full.roads.map(f=>a.get(f)||f)}),{visual:n,junctions:ns(i)}}const Et=1024,io=Et/2;let os;function Ji(){const e=new Uint8Array(Et*Et*4);let t=3417;const a=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<4;s++){let l=function(n,f,d,u,h,p){const m=Math.cos(h),v=Math.sin(h),y=Math.ceil(Math.abs(m*d)+Math.abs(v*u)),x=Math.ceil(Math.abs(v*d)+Math.abs(m*u)),b=1/(d*d),w=1/(u*u);for(let g=Math.max(4,Math.floor(f)-x);g<=Math.min(io-5,f+x);g++){const S=g-f;for(let k=Math.max(4,Math.floor(n)-y);k<=Math.min(io-5,n+y);k++){const M=k-n,z=m*M+v*S,A=m*S-v*M;if(z*z*b+A*A*w>1)continue;const C=(o+g*Et+k)*4;p&&g>(r?54:88)?(e[C]=Math.min(225,Math.max(e[C],p*(A>0?1.04:.84))),e[C+2]=255):p||(e[C+1]=255),e[C+3]=255}}},c=function(n,f,d,u,h,p){const m=Math.cos(d)*u,v=Math.sin(d)*u;if(l(n+m*.5,f+v*.5,u*.56,h,d,0),n+=m,f+=v,p>0){const y=(a()-.5)*.52+(Math.PI/2-d)*.28;for(let x=-1;x<=1;x++){const b=d+y+x*(.48+a()*.6),w=x===0?.75+a()*.12:.55+a()*.24;c(n-x*x*m*.19,f-x*x*v*.19,b,u*w,h*.7,p-1)}}if(p<=2){const y=76+a()*66+.035*f;for(let x=0;x<(p?9:19);x++){const b=a()*6.283,w=Math.sqrt(a())*(p?16:27),g=3.2+a()*4.8;l(n+Math.cos(b)*w,f+Math.sin(b)*w,g,g*(.34+.28*a()),b+a()*.8,y*(.58+a()*.58))}}},i=function(n,f,d,u,h,p){const m=Math.cos(d)*u,v=Math.sin(d)*u;l(n+m*.5,f+v*.5,u*.55,h,d,0);const y=n+m,x=f+v;if(p>0){const b=p>=3?3:2;for(let w=0;w<b;w++){const g=(w+.35)/b,S=n+m*g,k=f+v*g;for(const M of[-1,1]){const z=d+M*(.72+.28*a())+(a()-.5)*.18;i(S,k,z,u*(.54-.12*g)*(1+.18*a()),h*.66,p-1)}}i(y,x,d+(a()-.5)*.16,u*(.64+.1*a()),h*.72,p-1)}if(p<=2){const b=68+a()*58+.032*x,w=p?14:26;for(let g=0;g<w;g++){const S=d+(a()-.5)*2.35,k=Math.sqrt(a())*(p?14:23),M=5.5+a()*6.5;l(y+Math.cos(S)*k,x+Math.sin(S)*k,M,M*(.14+.09*a()),S,b*(.54+a()*.54))}}};const r=s>=2,o=io*((s&1)+(s>>1)*Et);if(r){i(256,10,1.57+(a()-.5)*.08,132,6.5,4);for(const n of[-1,1])i(256,52,1.57+n*(.78+.22*a()),92+a()*16,4.2,3)}else{c(256,6,1.57+(a()-.5)*.2,115,6,5);for(const n of[-1,1])c(256,56,1.57+n*(.64+.34*a()),85+a()*15,4,4)}}return e}function Zs(){os??=Ji();const e=new Qt(os,Et,Et);return e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=Lt,e.needsUpdate=!0,e}const Qi=new Fe(7231815),er=new Fe(7886916),tr=[4877107,5798203,4152878,5337399].map(e=>new Fe(e)),nr=[3694395,4549955,3167542].map(e=>new Fe(e)),ro=2*Math.PI,jo=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Po(e,t,a,s,r,o,l,c=0,i=null){const{pos:n,rgb:f,norm:d,uv:u,index:h}=e;let p=1021+((r+187009)%174659+174659)%174659;const m=()=>(p=p*16807%2147483647)/2147483647;m(),m(),m();const v=i===!0||m()<(l?.46:.24)&&i!==!1,y=v?nr:tr,x=y[Math.floor(m()*y.length)],b=v?er:Qi,w=s*(v?3.35+.75*m():2.78+.82*m()),g=o+ro*m();e.shadows.push({x:t,z:a,r:s,h:w,evergreen:v});function S(A,C,_,j,P,N,O,L,X,he,le){return n.push(t+A,c+C,a+_),d.push(j,P,N),f.push(O.r*L,O.g*L,O.b*L),u.push(X,he,le),n.length/3-1}function k(A){h.push(A,A+1,A+2,A+2,A+3,A)}const M=n.length/3,z=v?w*.82:w*.68;for(let A=0;A<6;A++){const C=g+A*ro/6,_=Math.cos(C),j=Math.sin(C);S(.072*s*_,0,.072*s*j,_,0,j,b,.52,A,0,-1),S((v?.018:.022)*s*_,z,(v?.018:.022)*s*j,_,0,j,b,.82,A,z,-1);const P=M+A*2,N=M+(A+1)%6*2;h.push(P,P+1,N,P+1,N+1,N)}for(let A=0;A<10;A++){const C=g+2.39996*A,_=Math.cos(C),j=Math.sin(C),P=A/9,N=v?w*(.18+.54*P):w*(.245+.21*P),O=v?.76*(1-.74*P)+.05:.72*(1-P)+.13*m(),L=s*Math.sqrt(Math.max(.04,1-O*O))*(v?.62*(1-.42*P):.92),X=v?Math.min(w*1.02,N+w*(.28-.08*P)+.06*w*(m()-.5)):w*(.7+.31*P+.19*(m()-.5)),he=s*O;if(A<5){const Q=n.length/3;for(let ne=0;ne<3;ne++){const ye=C+ro*ne/3,Me=Math.cos(ye),Ce=Math.sin(ye);S(s*.042*Me,N,s*.042*Ce,Me,0,Ce,b,.66,ne,N,-1)}S(_*he*.72,N+(X-N)*.72,j*he*.72,_,0,j,b,.72,1,X,-1),h.push(Q,Q+1,Q+3,Q+1,Q+2,Q+3,Q+2,Q,Q+3)}const le=(v?2:0)+Math.floor(m()*2),ie=(l?.78:.86)*(.72+.28*m());k(n.length/3);for(const[Q,ne]of[[-1,0],[1,0],[1,1],[-1,1]]){const ye=v&&ne>0?.52:1,Me=_*he*ne-j*L*Q*ye,Ce=j*he*ne+_*L*Q*ye,T=(le%2+.5+.496*Q)*.5,te=(Math.floor(le/2)+.004+.992*ne)*.5,je=Math.min(.92,ie*(.34+.48*ne+.12*P));S(Me,N+(X-N)*ne,Ce,_*.82-j*Q,-.12+.78*ne,j*.82+_*Q,x,je,T,te,v?1:0)}}}function Fo(e,t,a,s){if(!a.pos.length)return;const r=new kt;for(const[i,n]of Object.entries({position:a.pos,normal:a.norm,color:a.rgb,spray:a.uv}))r.setAttribute(i,new Ze(n,3));r.setIndex(a.index);const o=new Ut({side:en,vertexColors:!0}),l=Zs();o.addEventListener("dispose",()=>l.dispose()),o.customProgramCacheKey=()=>"map-tree-sprays-v2",o.onBeforeCompile=i=>{i.uniforms.seasonTint={value:s},i.uniforms.sprays={value:l},i.uniforms.leafSeason=e.userData.leafSeason,i.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
        diffuseColor.rgb*=1.+.20*grain*(1.-smoothstep(.025,.15,fwidth(at.x)));
      }else{
        float retain=sprig.z>.5?1.:leafSeason;
        float leaf=coverage.b*retain;
        float serrate=.065*sin(at.x*113.+at.y*89.)*smoothstep(2.5,18.,pixel);
        float threshold=mix(.44,.30,smoothstep(2.,26.,pixel))+serrate;
        if(max(leaf,coverage.g)<threshold)discard;
        vec3 hue=mix(seasonTint,vec3(.92,1.06,.93),sprig.z*.88);
        float lit=clamp(coverage.r/max(.18,coverage.b),0.,1.);
        vec3 foliage=diffuseColor.rgb*hue*(mix(.44,.55,sprig.z)+mix(.54,.45,sprig.z)*lit);
        vec3 innerShadow=sprig.z>.5?vec3(.11,.21,.12):vec3(.165,.13,.10);
        diffuseColor.rgb=mix(innerShadow,foliage,smoothstep(.14,.48,leaf));
      }`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
      if(sprig.z>-.5)normal*=faceDirection;`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
      if(sprig.z>-.5){
        reflectedLight.indirectDiffuse*=.72;
        reflectedLight.directDiffuse*=.82;
      }`).replace("#include <fog_fragment>",`
      #ifdef USE_FOG
        float treeMist=1.-exp(-max(vFogDepth-140.,0.)/3100.);
        gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,treeMist);
      #endif`)};const c=new gt(r,o);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...a.shadows),e.add(c)}const or={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},sr=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(a=>[a,e]))),ar=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]),ir=new Set(["motorway","trunk","primary","secondary","tertiary"]),rr=new Set(["driveway","parking_aisle","alley"]);function Js(e={}){const t=e.roadClass,a=t==="track",s=ar.has(t),r=a&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[o,l]=or[sr.get(e.surface)||(r?"loose":"plain")],c=o>=3||/^grade[2-5]$/.test(e.tracktype),i=Number.isInteger(e.lanes)&&e.lanes>0&&e.lanes<=12?e.lanes:0,n=ir.has(t),f=e.oneway===!1,d=e.oneway===!0||!f&&(e.paintFlow==="one-way"||t==="motorway"||e.ramp===!0),u=Number(e.width)||0,h=t==="living_street"||e.highway==="living_street"||e.subclass==="living_street"||rr.has(e.service),p=o===1&&!(i>=2||n&&u>=5.5)||o===2&&i<2,m=!!e.tracktype&&!n&&i<2,v=t==="service"&&i<2;let y=0;!c&&!s&&!a&&!h&&!p&&!m&&!v&&i!==1&&(i>=2?y=!n&&!d&&u>0&&u<4.5?0:i:(e.lanes==null||e.lanes===0)&&(u>=5.5||n&&!(u>0&&u<4.8))&&(e.estimated===!1?y=d?Math.min(8,Math.max(2,Math.round(u/3.5))):u<12.5?2:Math.min(12,Math.max(4,Math.round(u/3.5/2)*2)):y=2));const x=y?d?2:1:0;return{surface:o,base:l,natural:c,track:a,walk:s,lanes:y,flow:x,centerline:y>=2&&x===1,edgeLine:y>=2&&(u>=5||n)}}function lr(e){const{surface:t,base:a,natural:s,track:r,walk:o,lanes:l,flow:c}=Js(e),i=new Fe(a);t===0&&!e.surface&&(r||o)&&i.setHex(r?9012346:9737101);const n=s||o||r?.12:.45,f=n<.45?i.clone().multiplyScalar(.69):new Fe(8948104);return{paving:i,curb:f,margin:n,info:[t,l,c,o?2:r?1:0]}}function cr(){const e=[];return{startRoad(t,a){const s=lr(t);return e.push({first:a,info:s.info}),s},bindRoads(t){const a=t.attributes.position.count,s=new Uint8Array(a*4);for(let r=0;r<e.length;r++){const{first:o,info:l}=e[r],c=e[r+1]?.first??a;for(let i=o;i<c;i++)s.set(l,i*4)}t.setAttribute("roadInfo",new Ds(s,4)),e.length=0}}}const fr=`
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
`,ur=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],dr=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function hr(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const a=ur.filter(n=>n[1].test(t));if(a.length!==1)return;const[s,,r,o,l,c,i]=a[0];return{id:s,shell:r,accent:o,roof:l,stripe:c,signHeight:i,rise:1,...dr.get(t)}}function Wn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function pr(e,t,a){const s=new Map;for(let r=0,o=e.length-1;r<e.length;o=r++){const[l,c]=e[o],i=e[r][0]-l,n=e[r][1]-c,f=Math.hypot(i,n),d=Wn(f);if(d<6||d>=16||Math.abs(i*t+n*a)>=f*.4)continue;const u=Math.sign(i*a-n*t),h=u*((l+i*.5)*t+(c+n*.5)*a)+f*.35;(!s.has(u)||s.get(u).score<h)&&s.set(u,{score:h,i:r})}return new Set([...s.values()].map(r=>r.i))}const Pe=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7,school:8,religious:9,greenhouse:10,barn:11}),mr=new Set(["school","university","kindergarten","college"]),gr=new Set(["civic","government","public","hospital","train_station"]),xr=new Set(["religious","church","chapel","cathedral","temple","mosque","shrine"]),Qs=new Set(["greenhouse","glasshouse"]),ea=new Set(["barn","cowshed","stable","sty","chicken_coop","farm_auxiliary","livestock"]),ta=new Set(["house","detached","terrace","farm","bungalow","semidetached_house"]),na=new Set(["retail","supermarket","commercial","office","hotel"]),_o=new Set(["factory","industrial","manufacture"]),Io=new Set(["warehouse","hangar","shed"]);function vr(e){if(!Array.isArray(e)||e.length<3)return{area:0,span:0};let t=0;for(let a=0,s=e.length-1;a<e.length;s=a++)t=Math.max(t,Math.hypot(e[a][0]-e[s][0],e[a][1]-e[s][1]));return{area:Math.abs(yn(e))/2,span:t}}function br(e){if(!e)return null;const t=e.extra?[...e.buildings||[],...e.extra]:e.buildings||[];if(!t.length)return null;const a=e.industrialZones||[];let s=0,r=0,o=0,l=0,c=e.shops?.length||0,i=0,n=0;for(const u of t){if(u?.size)continue;const h=u?.building,{area:p,span:m}=vr(u?.points),v=Number(u?.height)||0,y=Number(u?.floors||u?.levels||u?.housingFloors)||0,x=a.length>0&&Array.isArray(u?.points)&&u.points.length>0&&a.some(b=>Ve(b,u.points[0],!0)===0);(v>=16||y>=5)&&i++,u?.industrial===!0||_o.has(h)||Io.has(h)||!u?.residential&&(x||!h&&y<=3&&(!v||v<=15)&&(m>=20&&p>=240||(y===1||!y&&v>0&&v<=9.5)&&m>=18&&p>=200))&&u?.industrial!==!1?(s++,r+=p,n+=p):Qs.has(h)||ea.has(h)?(o++,n+=p):ta.has(h)||u?.residential&&y>0&&y<=3?(l++,n+=p):na.has(h)?(c++,n+=p):(u?.residential||h==="apartments")&&(n+=p)}const d=(e.land||[]).some(u=>u?.kind==="field"||u?.kind==="wood")||e.forestLots?.length>0;return a.length>0&&s>=1||s>=3&&(s>=(l+c)*.35||r>=n*.4)||s>=2&&r>=1400&&c<=3&&i<=2?"industrial":(o>=1||d||t.length>=2&&t.length<30&&l>=1)&&i<=2&&c<4?"rural":t.length>=3||c>0||i>0?"urban":null}function yr(e,t,{kind:a,levels:s,hall:r,district:o,area:l=0,span:c=0,inIndustrialZone:i=!1}={}){const n=Pe,f=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return n.apartment;if(Qs.has(f))return n.greenhouse;if(ea.has(f))return n.barn;if(xr.has(f))return n.religious;if(mr.has(f))return n.school;if(gr.has(f))return n.civic;if(e.industrial===!0)return Io.has(f)?n.warehouse:_o.has(f)?n.factory:r>=32&&s===1?n.warehouse:n.factory;if(f==="apartments")return n.apartment;if(ta.has(f))return n.house;if(f==="office"||f==="hotel")return s<=4?n.shop:n.other;if(na.has(f))return n.shop;if(f==="other"||["office","religion","auto","other"].includes(e.useGroup))return n.other;if(e.residential)return s>=5||t>=16?n.apartment:n.house;if(e.industrial!==!1){if(Io.has(f))return n.warehouse;if(_o.has(f))return n.factory;if(r>0&&s===1)return r>=32?n.warehouse:n.factory}return e.size?n.other:(i||o==="industrial")&&s<=4&&t<=18&&e.industrial!==!1?(c>=30||l>=420)&&s===1?n.warehouse:n.factory:o==="rural"?s===1&&c>=17&&l>=150&&e.industrial!==!1?n.warehouse:s<=2&&t<=9?n.house:s<=4?n.shop:n.other:o==="urban"?s<=8&&t<=30?n.shop:n.other:t>=6&&t<=20&&s>=2&&s<=5&&a!==5?n.shop:n.other}const wr=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Mr=[8424592,9606806,7572872,8750981,9605258],st=e=>e-Math.floor(e),ss=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],as=[11779783,14209472,5600922,10661817,6587043],kr=[4023178,5858672,8359062,4287326],Sr=[9656905,8281418,10252884],zr=[14275267,13353131,13816524],Cr=[4936024,8277308,4152954,7107191],Ar=[12696496,11183257,7764865,9335139,11906721],jr=[7830913,8685704,7173241],Pr=[13813942,13221545,10841435],Fr=[6187891,7886410],_r=[9195843,8214346,12170151],Ir=[4935767,7030846],Dr=[13025975,11647681,10331821],Er=[4023174,4287317,8014911];function Ur(e,t,a,s,r=!1){if(r)return{shell:a,roof:s};const o=c=>c[Math.min(c.length-1,Math.floor(st(t*17.31)*c.length))],l=c=>c[Math.min(c.length-1,Math.floor(st(t*11.73)*c.length))];if(e===Pe.factory||e===Pe.warehouse){const c=e===Pe.warehouse?Math.floor(st(t*13.7)*4):Math.floor(st(t*17.31)*as.length);return{shell:as[c],roof:l(kr)}}if(e===Pe.house){const c=st(t*3.7)<.52;return{shell:o(c?Sr:zr),roof:l(Cr)}}return e===Pe.shop?{shell:o(Ar),roof:l(jr)}:e===Pe.school?{shell:o(Pr),roof:l(Fr)}:e===Pe.religious?{shell:o(_r),roof:l(Ir)}:e===Pe.greenhouse?{shell:13293272,roof:12372686}:e===Pe.barn?{shell:o(Dr),roof:l(Er)}:e===Pe.civic?{shell:o([12894391,11843772,12365730]),roof:l([7239808,8159877])}:{shell:a,roof:s}}const Do=1e-9,oa=e=>e>=17-Do;function Br(e,t,a,s,r,o){if(a<3||t?.industrial===!1||a>=10&&!t?.industrial||!oa(s)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,c=-1/0,i=1/0,n=-1/0;for(const[u,h]of e){const p=u*r+h*o,m=h*r-u*o;l=Math.min(l,p),c=Math.max(c,p),i=Math.min(i,m),n=Math.max(n,m)}const f=c-l,d=n-i;return d>=8-Do&&s>=f*.85-Do&&Math.abs(yn(e))>=1.8*f*d?s:0}function Rr(e,t,a){let s=1/0,r=1/0,o=0,l=1,c=0;for(let v=0,y=e.length-1;v<e.length;y=v++){const[x,b]=e[v],w=x-e[y][0],g=b-e[y][1];s=Math.min(s,x),r=Math.min(r,b);const S=Math.hypot(w,g);if(!S||S<o)continue;const k=w<0||w===0&&g<0?-1:1,M=w*k/S,z=g*k/S;(S>o||M>l||M===l&&z>c)&&(o=S,l=M||0,c=z||0)}const i=st(Math.sin(Math.round(s*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),n=st(i*23.37),f=Br(e,a,t,o,l,c),d=a?.residential?5:f?4:a?.floors?1:t<10&&oa(o)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(st(i*13.51)*5),h=d===4||a?.industrial===!0?[6585223,9017241,8161685][u%3]:Mr[Math.floor(st(i*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*st(i*41)),m=a?.levels||a?.floors||a?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(a?.sign&&a.residential&&t>=18){let v=0;for(const g of a.sign)v=Math.imul(v,31)+g.charCodeAt(0)>>>0;const y=hr(a.sign);if(y)return{kind:d,seed:st(v*.61803398875),pitch:3.8,levels:m,ux:l,uy:c,design:y,shell:y.shell,accent:y.accent,roof:y.roof};const[x,b,w]=ss[v%ss.length];return{kind:d,seed:st(v*.61803398875),pitch:3.8,levels:m,roof:w,shell:x,accent:b,ux:l,uy:c}}return a?.levels?{kind:d,seed:i,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:l,uy:c}:{kind:d,seed:i,pitch:p,levels:m,roof:h,shell:wr[d-1][u],ux:l,uy:c,hall:f}}const Tr=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  bool dressed=siteAerial>.5;
  float useId=mod(floor(siteUse+.5),20.);
  bool frontage=siteUse>39.5;
  bool lowFace=mod(siteUse,40.)>19.5;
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
    bool greenhouse=useId==10.,barn=useId==11.;
    if(useId>0.){
      factory=works||warehouse;
      home=apartment;
      tower=otherUse&&cell.y>=4.;
      strip=retail&&frontage;
    }
    float shop=(retail&&frontage)?base:0.;
    bool doorway=shop>.5&&cell.x==0.;
    bool serviceDoor=kind==6.&&cell.x==1.&&base>.5;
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
    if(serviceDoor&&uv.y<.6){lo=vec2(.18,.008);hi=vec2(.52,fract(siteUV.z)*.52);}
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
    if(!frontage&&!home&&!school&&!civic&&!greenhouse&&!barn&&mod(cell.x,2.)>.5){
      if(!house||mod(cell.x,3.)>.5){opening=0.;mask.x=0.;}
    }
    if(warehouse&&!frontage&&mod(cell.x,2.)>.5){opening=0.;mask.x=0.;}
    vec2 edge=min(uv,1.-uv);
    float rib=lineSite(fract(uv.x*10.)-.5,.048,clamp(aa.x*10.,.02,.42));
    float seam=max(lineSite(edge.x,.004,aa.x),lineSite(edge.y,.009,aa.y));
    float wear=noiseSite(vec2(siteUV.x*4.,siteUV.y*.56)+face);
    float band=1.-smoothstep(.02,.09,edge.y);
    float shade=(.90+.15*wear)*(1.-.065*band-.13*seam*detail);

    // Exterior surface material rules (active in both base and aerial-blended modes).
    bool brickHouse=house&&fract(siteUV.w*3.7)<.52;
    vec3 mineral=mix(vec3(.155,.19,.22),vec3(.28,.30,.315),style);
    float plinth=base*(1.-smoothstep(.085-aa.y,.112+aa.y,uv.y));
    float ledge=lineSite(uv.y-.111,.008,aa.y)*base*detail;

    if(factory){
      // Sandwich panel wall: silver-grey, ivory, or industrial blue with vertical V-ribs & 1 m joints.
      float pSel=fract(siteUV.w*17.31);
      vec3 panelTint=pSel<.35?mix(vec3(.43,.48,.53),vec3(.35,.40,.46),style):
        pSel<.68?mix(vec3(.60,.56,.47),vec3(.52,.48,.40),style):
        mix(vec3(.14,.26,.40),vec3(.19,.32,.46),style);
      if(warehouse&&pSel>=.84)panelTint=mix(vec3(.45,.49,.53),vec3(.56,.53,.46),style);
      // Classic Korean two-tone factory facade: ivory/silver lower wall + blue upper band on ~55% of halls.
      float upperTwoTone=smoothstep(.61-aa.y,.63+aa.y,uv.y)*step(.45,fract(siteUV.w*11.3))*step(pSel,.68);
      panelTint=mix(panelTint,vec3(.14,.25,.39),upperTwoTone*.82);
      diffuseColor.rgb=mix(diffuseColor.rgb,panelTint,dressed?.84:.64);
      float panelMod=abs(fract(siteUV.x*4.+.5)-.5);
      float joint=lineSite(panelMod,.024,min(.45,aa.x*4.));
      float capBand=smoothstep(.865-aa.y,.88+aa.y,uv.y)*(1.-smoothstep(.965-aa.y,.98+aa.y,uv.y));
      vec3 capTint=pSel<.68?vec3(.13,.24,.38):mineral;
      diffuseColor.rgb=mix(diffuseColor.rgb,capTint,capBand*.84);
      shade*=(1.-.26*rib*detail)*(1.-.28*joint*detail)*(.78+.22*smoothstep(.07,.10,uv.y));
    }else if(house){
      if(brickHouse){
        vec3 brickCol=mix(vec3(.33,.145,.105),vec3(.26,.165,.115),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,brickCol,dressed?.76:.52);
        float rowIdx=floor(siteUV.y*13.);
        float hMortar=lineSite(abs(fract(siteUV.y*13.)-.5),.045,min(.45,13.*aa.y));
        float vMortar=lineSite(abs(fract(siteUV.x*8.+.5*mod(rowIdx,2.))-.5),.038,min(.45,8.*aa.x));
        float mortar=max(hMortar,vMortar*.85)*detail;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.52,.49,.45),mortar*.42);
        shade*=1.-.09*hMortar*detail-.22*smoothstep(.82,.99,uv.y);
      }else{
        vec3 stuccoCol=mix(vec3(.58,.54,.47),vec3(.49,.45,.39),style);
        diffuseColor.rgb=mix(diffuseColor.rgb,stuccoCol,dressed?.74:.48);
        shade*=1.-.22*smoothstep(.82,.99,uv.y);
      }
    }else if(retail){
      vec3 retailWall=mix(vec3(.46,.44,.40),vec3(.27,.29,.32),step(.58,style));
      diffuseColor.rgb=mix(diffuseColor.rgb,retailWall,dressed?.68:.42);
      float spandrel=lineSite(uv.y-.92,.022,aa.y)*detail;
      shade*=1.-.16*spandrel;
    }else if(school){
      // Korean school: brick skirt/piers with warm cream upper facade and crisp floor bands.
      vec3 cream=mix(vec3(.57,.52,.44),vec3(.50,.46,.39),style);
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
      vec3 upperPanel=mix(vec3(.48,.50,.52),vec3(.20,.31,.42),step(.62,style));
      diffuseColor.rgb=mix(upperPanel,conc,wallLow);
      shade*=1.-.16*rib*detail*(1.-wallLow);
      plinth=0.;
    }else if(apartment){
      float pierSide=1.-smoothstep(.038,.09+aa.x,edge.x);
      float course=1.-smoothstep(.025,.078+aa.y,edge.y);
      diffuseColor.rgb=mix(diffuseColor.rgb,mineral,.28*(1.-balcony)+.26*pierSide*detail);
      shade*=1.+.20*course-.19*lineSite(uv.y-.938,.025,aa.y)*detail;
    }else if(dressed){
      vec3 neutralWall=mix(vec3(.42,.43,.42),vec3(.53,.52,.49),style);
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
      float halfW=.465;
      float jamb=lineSite(edgeX-halfW,.019,aa.x);
      float rail=lineSite(uv.y-top,.024,aa.y);
      float slat=lineSite(fract(uv.y*20./max(.15,top))-.5,.075,clamp(aa.y*20./max(.15,top),.01,.45));
      float fine=1.-smoothstep(.009,.042,pixel.y/max(.15,top));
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
      if(uv.y<top+.035){opening=0.;mask.x=0.;}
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
      vec3 tarpCol=fract(siteUV.w*7.1)<.55?vec3(.10,.22,.38):vec3(.36,.38,.39);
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
    if(serviceDoor&&uv.y<.6){
      float latch=lineSite(sashX-.82,.052,aa.x)*lineSite(uv.y-.18,.012,aa.y);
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
  }else{
    diffuseColor.rgb*=.78+.38*mottling;
    if(siteUV.z<-.9){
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
        float hoop=lineSite(abs(fract(siteUV.x*2.4+.5)-.5),.03,clamp(aa.x*2.4,.01,.42));
        diffuseColor.rgb*=1.-.14*hoop*(1.-smoothstep(.12,.45,aa.x));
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
`,Lr=`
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
`;function Nr(){const e={value:0},t={value:0},a={value:0},s={value:0},r=c=>{const i=new Es({vertexColors:!0,side:en,roughness:c?.98:.8});return i.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",i.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:a});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?fr:Tr)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=s,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Lr}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},i},o=r(!0),l=r(!1);return{road:o,wall:l,...cr(),setAerial(c){s.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),a.value=+(c.weather==="snow")},dispose(){o.dispose(),l.dispose()}}}function sa(e,t=[]){if(!globalThis.document)return null;const a=globalThis.window?.__neoMemTier?512:1024,s=320,r=document.createElement("canvas");r.width=r.height=a;const o=r.getContext("2d");if(!o)return null;const l=new qn(r),c=new To({map:l,transparent:!0,depthWrite:!1,color:924456}),i=new gt(new Zt(s,s),c);i.position.y=.145,i.rotation.x=-Math.PI/2,i.renderOrder=4,i.userData.siteBackdrop=!0,i.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[v,y,x]=p?.dir||[.42,.76,-.35],b=-v/Math.max(y,.26),w=-x/Math.max(y,.26),g=[b.toFixed(2),w.toFixed(2),h,u,m].join("/");if(g!==n){n=g,o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,a,a),o.setTransform(a/s,0,0,a/s,a/2,a/2),o.fillStyle="white",o.globalAlpha=h?.06:u==="clear"?.35:.14,o.beginPath();for(const{pts:S,H:k,owner:M}of e){if(M?.mesh?.visible===!1)continue;const z=b*k,A=w*k;for(let C=0,_=S.length-1;C<S.length;_=C++){const[j,P]=S[_],[N,O]=S[C];(N-j)*A-(O-P)*z<=0||(o.moveTo(j,P),o.lineTo(N,O),o.lineTo(N+z,O+A),o.lineTo(j+z,P+A),o.closePath())}}o.fill();for(const{x:S,z:k,r:M,h:z,evergreen:A}of t){const C=b*z*.66,_=w*z*.66;if(!(Math.abs(S)>s/2+30||Math.abs(k)>s/2+30)){o.fillStyle="white",o.globalAlpha=.19,o.beginPath(),o.arc(S,k,.46*M,0,Math.PI*2),o.fill(),o.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!A?.3:1);for(let j=0;j<5;j++){const P=j*2.4+S,N=j?.43*M:0;o.beginPath(),o.arc(S+C*(.83+.09*j)+N*Math.cos(P),k+_*(.83+.09*j)+N*Math.sin(P),M*(j?.53:.74),0,Math.PI*2),o.fill()}}}o.lineJoin="round",o.strokeStyle="white";for(const{pts:S,owner:k}of e)if(k?.mesh?.visible!==!1){o.beginPath();for(const[M,z]of S)o.lineTo(M,z);o.closePath();for(const[M,z]of[[6,.065],[3,.105],[1,.22]])o.lineWidth=M,o.globalAlpha=z,o.stroke()}l.needsUpdate=!0}}return{mesh:i,paint:d,refresh(){f&&(n="",d(...f))},dispose(){i.geometry.dispose(),c.dispose(),l.dispose()}}}const ct=256;let is;function Vr(){const e=new Uint8Array(ct*ct*4);let t=2917;const a=()=>(t=t*16807%2147483647)/2147483647;for(let s=0;s<e.length;s+=4)e[s]=48+a()*19,e[s+1]=a()*255,e[s+2]=90+a()*90,e[s+3]=255;for(let s=0;s<540;s++){const r=a()*ct,o=a()*ct,l=4+a()*9,c=115+a()*112,i=40+155*a();for(let n=Math.floor(o-l);n<=o+l;n++)for(let f=Math.floor(r-l);f<=r+l;f++){const d=(f-r)/l,u=(n-o)/l,h=d*d+u*u;if(h>.9+a()*.19)continue;const p=4*((n+ct)%ct*ct+(f+ct)%ct),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+a()*.25);e[p]=Math.min(255,m),e[p+2]=i}}return e}function aa(){is??=Vr();const e=new Qt(is,ct,ct);return e.wrapS=e.wrapT=xn,e.generateMipmaps=!0,e.minFilter=Tt,e.magFilter=Lt,e.needsUpdate=!0,e}const rs={spring:[.98,1.03,.86],summer:[.88,.97,.86],autumn:[1.26,.82,.54],winter:[.94,.79,.75]};function ia(e,t){const a=new Ye(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:o,weather:l})=>{e.userData.leafSeason.value=o==="winter"?0:o==="spring"?.78:1,a.fromArray(rs[o]||rs.summer),l==="snow"?a.lerp(new Ye(1.16,1.18,1.22),.42):l==="rain"&&a.multiplyScalar(.83)},!t)return a;const s=aa(),r=t.material;return r.addEventListener("dispose",()=>s.dispose()),r.onBeforeCompile=o=>{o.uniforms.plants={value:s},o.uniforms.seasonTint={value:a},o.vertexShader=`attribute vec3 cover; varying vec3 enKind;
`+o.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover;`),o.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind;
`+o.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb*=tint*grain;`)},a}const ra=1520,ft=1024,fn=ft/ra,lo=new WeakMap;function Gr(e){const t=new Uint8Array(ft*ft);let a=18e5;for(const{points:s,width:r}of e){const o=Math.min(18,Math.max(.65,r*fn*.5));for(let l=1;l<s.length;l++){let[c,i]=s[l-1],[n,f]=s[l];const d=Math.abs(n-c)<Math.abs(f-i);d&&([c,i]=[i,c],[n,f]=[f,n]),c>n&&([c,i,n,f]=[n,f,c,i]);const u=(n-c)*fn,h=(f-i)*fn;if(!(u>0))continue;const p=u*u+h*h;c=c*fn+(ft-1)/2,i=i*fn+(ft-1)/2;const m=Math.max(0,Math.ceil(c-o-1)),v=Math.min(ft-1,c+u+o+1);for(let y=m;y<=v;y++){const x=i+h*Math.min(1,Math.max(0,(y-c)/u)),b=(o+1)*1.415,w=Math.max(0,Math.ceil(x-b)),g=Math.min(ft-1,x+b);for(let S=w;S<=g;S++){if(--a<0)return null;const k=Math.max(0,Math.min(1,((y-c)*u+(S-i)*h)/p)),M=Math.sqrt((y-c-u*k)**2+(S-i-h*k)**2),z=d?y*ft+S:S*ft+y;t[z]=Math.max(t[z],Math.min(255,Math.round(255*(o+.5-M))))}}}}return t}function Or(e){if(!e?.length)return null;lo.has(e)||lo.set(e,Gr(e));const t=lo.get(e);if(!t)return null;const a=new Qt(t,ft,ft,Us);return a.generateMipmaps=!0,a.minFilter=Tt,a.magFilter=Lt,a.needsUpdate=!0,a}function Wr(e,{data:t,bearing:a=180,offset:s=[0,0]}){const r=e.attributes.position,o=new Uint8Array(r.count*3),l=a*Math.PI/180,c=Math.cos(l),i=Math.sin(l),n=t?.coverGrid;if(n)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),h=s[0]+d*c+u*i,p=s[1]-d*i+u*c;o[3*f]=Math.round(Bt(n,h,p)*255),o[3*f+1]=Math.round(Bt(n,h,p,"field")*255),o[3*f+2]=Math.round(Bt(n,h,p,"grass")*255)}e.setAttribute("siteCover",new tn(o,3,!0))}function Hr(e){const t=e.attributes.position,a=new Uint8Array(t.count).fill(255);let s=1;for(;s<t.count&&t.getX(s)===t.getX(0);)s++;if(s>2&&t.count%s===0){const r=t.count/s;for(let o=0;o<t.count;o++){const l=Math.floor(o/s),c=o%s,i=t.getZ(o),n=t.getX(o),f=t.getY(o);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const y=u*(m===0?1:m===1?3:8),x=o+y*s,b=o+y;l+y>=0&&l+y<r&&(h=Math.max(h,(t.getZ(x)-i)/Math.abs(t.getX(x)-n))),c+y>=0&&c+y<s&&(p=Math.max(p,(t.getZ(b)-i)/Math.abs(t.getY(b)-f)))}d+=Math.min(1,h)+Math.min(1,p)}a[o]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new tn(a,1,!0))}const ls={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},cs={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},qr=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Xr=`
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
    float street=texture2D(siteRoad,en/${ra}.+.5).r;
    float tail=smoothstep(${mt-12}.,${mt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${ei}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*ti).toFixed(3)};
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
`;function Kr(e,{w:t,d:a,grain:s,data:r,geometry:o,shore:l,weather:c="clear",season:i="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();Hr(o);const v=Or(r?.distantRoads),y=aa(),x=u*Math.PI/180,b=new Float32Array([Math.cos(x),Math.sin(x),...h]),w=z=>{const A=new Fe(z);return c==="snow"&&A.lerp(new Fe(14937070),.81),c==="rain"&&A.multiplyScalar(.62),n&&A.multiply(new Fe(3687519)),{value:A}},[g,S,k,M]=(ls[i]||ls.summer).map(w);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(z,A){p.onBeforeCompile.call(this,z,A),Object.assign(z.uniforms,{siteRoad:{value:v},sitePaving:w(7567226),siteShore:{value:l||null},siteSand:w(14929832),siteGrid:{value:b},siteFoliage:{value:y},siteNoise:{value:s},sitePad:{value:new gn(t/2,a/2)},siteSunDir:d||{value:new Ye(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:g,siteField:S,siteGrass:k,siteSoil:M,siteHaze:{value:new Fe(Gs(c,n))},siteContrast:{value:n?.12:c==="clear"?1:.38},siteVisibility:{value:cs[c]??cs.clear}}),z.vertexShader=qr+z.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),z.fragmentShader=Xr+z.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),v?.dispose(),y.dispose(),m.dispose()}}const Jt=480,fs=32;function la(e,t){const a=[0];for(let s=t;s<e&&s<=Jt;s+=t)a.push(s);for(let s=Jt+fs;s<e&&s<=2080;s+=fs)a.push(s);return a.push(e),[...a.slice(1).reverse().map(s=>-s),...a]}function us(e,t,a,s){if(!e?.length)return null;const r=la(2112,s),o=r.length,l=new Uint8Array(o*o),c=i=>{let n=0,f=o-1;for(;f-n>1;){const d=n+f>>1;r[d]<=i?n=d:f=d}return n};for(const i of e){const n=Array.from({length:o},()=>[]);for(const f of[i.points,...i.holes||[]]){if(!f?.length)continue;let[d,u]=Rt(f.at(-1),a,t);for(const h of f){const[p,m]=Rt(h,a,t),v=Math.min(u,m),y=Math.max(u,m),x=b=>u===m?d:d+(p-d)*(b-u)/(m-u);for(let b=c(v),w=c(y);b<=w;b++){const g=r[b];v<=g&&g<y&&n[b].push(x(g));const S=u===m?d:x(Math.max(v,g)),k=u===m?p:x(Math.min(y,r[b+1]));if(Math.max(S,k)<r[0]||Math.min(S,k)>r.at(-1)||v>r.at(-1)||y<r[0])continue;const M=c(Math.min(S,k)),z=c(Math.max(S,k))+1;for(let A=M;A<=z;A++)l[b*o+A]=l[(b+1)*o+A]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(l[d*o+m]=1)}})}return(i,n)=>!!l[c(n)*o+c(i)]}function $r(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),a=256;try{t.width=t.height=a;const s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(e.texture.image,0,0,a,a);const r=s.getImageData(0,0,a,a).data;return(o,l,c=!1)=>{const i=Math.floor((o-e.west)*a/(e.east-e.west)),n=Math.floor((e.north-l)*a/(e.north-e.south));if(i<0||i>=a||n<0||n>=a)return!1;const f=4*(i+n*a),d=r[f],u=r[f+1],h=r[f+2];return r[f+3]<=200?!1:u>32&&u<154&&u>d*1.01&&u>h*1.15&&u-h>11?!0:c&&u>20&&u<106&&d<118&&u>=d*.87&&u>h*1.04&&u-h>4}}catch{return null}finally{t.width=t.height=0}}function Yr(e,t){const a=new Map,s=l=>Math.floor(l/48);function r(l,c=0,i=!1){if(!l.points?.length)return;let n=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,v]of l.points)n=Math.min(n,m),d=Math.max(d,m),f=Math.min(f,v),u=Math.max(u,v);const h=c+5,p={item:l,radius:c,road:i};for(let m=s(Math.max(n-h,e[0]-t));m<=s(Math.min(d+h,e[0]+t));m++)for(let v=s(Math.max(f-h,e[1]-t));v<=s(Math.min(u+h,e[1]+t));v++){const y=m*1e4+v;a.has(y)||a.set(y,[]),a.get(y).push(p)}}return{add:r,blocked:(l,c)=>a.get(s(l[0])*1e4+s(l[1]))?.some(({item:i,radius:n,road:f})=>Ve(i,l,!f)<(n+c+.65)**2)}}function Eo(e,t=ya){const a=new Ut({color:e,side:t});return a.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},a.customProgramCacheKey=()=>"horizon-vegetation-1",a}function Zr(e){const t=Eo(16777215),a=t.onBeforeCompile,s=Zs();return t.addEventListener("dispose",()=>s.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-v2":"horizon-crowns-v3",t.onBeforeCompile=r=>{a(r),r.uniforms.crowns={value:s},r.uniforms.canopyRange={value:e||3200},e&&(r.fragmentShader=r.fragmentShader.replace("smoothstep(480.,665.,metres)","smoothstep(1780.,2050.,metres)")),r.fragmentShader=`uniform float canopyRange;
`+r.fragmentShader.replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,1.-exp(-1.15*max(0.,metres-140.)/canopyRange));
        #endif`),r.vertexShader=`varying vec4 crownUV;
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
      bool conifer=crownUV.w>.5;
      float edge=abs(local.x-.5)*2.;
      float bend=sin(local.y*9.+crownUV.z*4.+crownUV.w*1.7);
      local.x+=.032*bend*local.y;
      local.y+=edge*(.030*sin(14.*local.x+crownUV.w*3.)-(conifer?.04:.11)*smoothstep(.42,.85,local.y));
      local=clamp(local,0.,1.);
      vec2 tileBase=vec2(crownUV.z,crownUV.w);
      vec2 tileAlt=vec2(1.-crownUV.z,crownUV.w);
      vec2 uv1=.5*(tileBase+.016+.968*local);
      vec2 uv2=.5*(tileAlt+clamp(vec2(1.04-local.x,local.y*1.08-.01),.016,.984));
      vec3 mainLeaf=texture2D(crowns,uv1).rgb;
      vec3 backLeaf=texture2D(crowns,uv2).rgb;
      float leaves=max(mainLeaf.b,backLeaf.b*.48);
      float stem=max(mainLeaf.g,backLeaf.g*.72);
      float footprint=max(1.,length(fwidth(uv1))*1024.);
      float cone=conifer?mix(.96,.24,pow(local.y,1.12))+.07*sin(local.y*22.+crownUV.z*3.):.92;
      float serrate=.06*sin(local.x*37.+local.y*29.+crownUV.z*5.);
      float outline=(1.-smoothstep(cone*.74,cone,edge-serrate))*(1.-smoothstep(.95,1.,crownUV.y));
      if(outline*max(leaves,stem)<mix(.50,.33,smoothstep(1.,32.,footprint)))discard;
      float light=clamp((mainLeaf.r+.52*backLeaf.r)/max(.18,mainLeaf.b+.52*backLeaf.b),0.,1.);
      vec3 tint=diffuseColor.rgb*(.46+.52*light)*(.58+.42*local.y);
      diffuseColor.rgb=mix(vec3(.11,.09,.068),tint,smoothstep(.14,.48,leaves));
      `).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
        normal=normalize(mat3(viewMatrix)*vec3((crownUV.x-.5)*1.25,.38+.56*crownUV.y,.58));`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=.68;
        reflectedLight.directDiffuse*=.80;`)},t}function Jr({data:e,terrain:t,level:a,bearing:s=180,offset:r=[0,0],w:o=0,d:l=0,atlas:c,renderer:i,season:n,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||i?.capabilities?.maxTextureSize<1024)return null;const u=d>0||i?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=(e.forestLots||[]).filter(U=>U?.points?.length),v=h.land||e.land||[],y=[...v.filter(U=>U.kind==="wood"&&U.points?.length),...m],x=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],b=!!(a?.connected&&typeof t?.elevation=="function"),w=b&&x.length>0||m.length>0,{add:g,blocked:S}=Yr(r,b?1800:601);for(const U of x)g(U);for(const U of[...v,...e.distantBeach||[],...t?.coast||[]])(!U.kind||U.kind==="water"||U.kind==="beach"||U.ocean)&&g(U,3);for(const U of p)g(U,(U.width||5)/2,!0);const k=U=>Rt(U,s,r),M=([U,D])=>Math.hypot(U-r[0],D-r[1]),z=(U,D,V=600)=>{if(M(U)<140+D||M(U)>V-D||No(e,U)||S(U,D))return;const[E,Y]=k(U);if(Math.abs(E)<o/2+D+15&&Math.abs(Y)<l/2+D+15)return;const R=a?.(E,Y)??0;if(Number.isFinite(R))return[E,R,Y]},A=new nn,C=[],_=[],j=[],P=[],N=[];A.name="원경 · 수목과 전주 위치 추정",A.position.set(o/2,0,l/2),A.scale.x=-1,A.userData.siteBackdrop=!0;let O=419;const L=()=>(O=O*16807%2147483647)/2147483647,X=$r(c?.far),he=n==="winter"?[6840916,5726544,6249549]:n==="autumn"?[8547659,7041611,5597519,7824457]:[5204042,6386761,4612429,5598535],le=[3826754,4550988,3365435,4880208],ie=()=>{const U=Math.floor(C.length/2)%2===1,D=U?le:he;return{isConifer:U,color:new Fe(D[Math.floor(L()*D.length)]).multiplyScalar(.82+L()*.2)}},Q=u?w?880:245:w?3e3:680,ne=c?.far,ye=(U,D)=>!!(ne&&U>=ne.west&&U<=ne.east&&D>=ne.south&&D<=ne.north),Me=(U,D)=>{if(!a)return 0;const[V,E]=k([U,D]),Y=a(V+12,E),R=a(V-12,E),Z=a(V,E+12),ce=a(V,E-12);return[Y,R,Z,ce].every(Number.isFinite)?Math.hypot(Y-R,Z-ce)/24:0},Ce=(U,D)=>{if(!a)return 0;const[V,E]=k([U,D]),Y=a(V,E);return Number.isFinite(Y)?Y:0},T=(U,D)=>{const V=Me(U,D)>=.12;return!!(Bt(e.coverGrid,U,D)>.5||X?.(U,D,V)||Math.max(Math.abs(U),Math.abs(D))<620&&y.some(E=>Ve(E,[U,D],!0)===0)||w&&!ye(U,D)&&V&&Ce(U,D)>12&&Bt(e.coverGrid,U,D,"field")<.3)},te=w?24:9;function je(U,D=600){if(N.length>=Q)return;const V=D>600&&M(U)>480,E=(V?2.75:2.15)+L()*(V?2.45:2.1),Y=z(U,E,D);if(!Y||N.some(ae=>(U[0]-ae[0])**2+(U[1]-ae[1])**2<(D>600?te:9)))return;N.push(U);const{isConifer:R,color:Z}=ie(),[ce,xe,oe]=Y,F=E*(R?2.8+L()*1.35:2.3+L()*1.35),G=L()*Math.PI*2;C.push([ce,xe+F*.5,oe,E*(R?1.82:2.12),F,1,G,Z]),D<=600&&_.push([ce,xe+F*.17-.3,oe,.2,F*.35+.6,.2,G,4932411])}if(b&&(X||e.coverGrid?.length||m.length)){const U=u?84:160;for(let D=0;D<U;D++){const V=D*2*Math.PI/U,E=Math.cos(V),Y=Math.sin(V);let R=-1/0,Z;const ce=[];for(let oe=180;oe<1740;oe+=u?60:32){const F=[r[0]+oe*E,r[1]+oe*Y];if(!T(...F))continue;const G=z(F,6,1800);if(!G)continue;const ae=(G[1]+10)/oe;ae>R&&(R=ae,Z=F),w&&oe<1580&&G[1]>8&&ce.length<11&&Me(...F)>=.105&&ce.push(F)}const xe=Z?[Z,...ce]:ce;for(const oe of xe){const F=oe===Z?u?3:4:u?1:2;for(let G=0;G<F&&N.length<Q;G++){const ae=(G-(F-1)/2)*8,W=L()*10-5,H=[oe[0]-Y*ae+E*W,oe[1]+E*ae+Y*W];if(!T(...H))continue;const ee=z(H,6,1800);if(!ee)continue;const{isConifer:$,color:ge}=ie(),[ke,de,pe]=ee,Se=11.5+L()*10;C.push([ke,de+Se*.45,pe,($?7.8:9.4)+L()*2.8,Se,1,0,ge]),N.push(H)}}}}const I=N.length,J=w?3800:2300;if(X||y.length||e.coverGrid?.length)for(let U=0;U<J&&N.length<Q;U++){const D=U*2.39996323,V=145+450*L(),E=r[0]+V*Math.cos(D),Y=r[1]+V*Math.sin(D);if(!T(E,Y))continue;const R=3+Math.floor((w?9:7)*L());for(let Z=0;Z<R;Z++){const ce=E+L()*34-17,xe=Y+L()*24-12;T(ce,xe)&&je([ce,xe])}}if(w)for(let U=0;U<5400&&N.length<Q;U++){const D=(U+317)*2.39996323,V=220+1360*Math.sqrt(L()),E=r[0]+V*Math.cos(D),Y=r[1]+V*Math.sin(D);if(Me(E,Y)<.1||Ce(E,Y)<=8||!T(E,Y))continue;const R=2+Math.floor(4*L());for(let Z=0;Z<R&&N.length<Q;Z++){const ce=E+L()*36-18,xe=Y+L()*36-18;Me(ce,xe)>=.095&&T(ce,xe)&&je([ce,xe],1650)}}for(const U of Mo(p)){if(P.length>=(u?28:70))break;const D=U.width||5;if(U.bridge||U.tunnel||["motorway","trunk","path"].includes(U.roadClass)||D<3||D>17||!U.points?.length)continue;let V=18+L()*16;for(let E=1;E<U.points.length;E++){const[Y,R]=U.points[E-1],Z=U.points[E][0]-Y,ce=U.points[E][1]-R,xe=Math.hypot(Z,ce);if(xe>0&&xe<3e3){for(;V<xe&&!(P.length>=(u?28:70));V+=37+L()*8){const oe=D/2+2.35,F=[Y+(V*Z-oe*ce)/xe,R+(V*ce+oe*Z)/xe],G=z(F,1.23);if(!G||P.some(ge=>Math.hypot(ge[0]-F[0],ge[1]-F[1])<28))continue;P.push(F);const[ae,W,H]=G,ee=10+L()*1.8,$=Math.PI/2-Math.atan2(ce,Z)-s*Math.PI/180;j.push([ae,W+ee*.5-.35,H,.34,ee+.7,.34,$,7960171]),_.push([ae,W+ee-.6,H,2.3,.22,.22,$,5262920])}V-=xe}}}function se(U,D){U.name=D,U.userData.siteBackdrop=U.userData.__noGtao=!0,U.onBeforeRender=(V,E,Y)=>{U.geometry.setDrawRange(0,Y.matrixWorld.elements[13]>=56?0:1/0)},A.add(U)}function be(U,D,V,E=Eo(16777215)){const Y=new $t(D,E,U.length),R=new Lo,Z=new Fe;U.forEach(([ce,xe,oe,F,G,ae,W,H],ee)=>{R.position.set(ce,xe,oe),R.scale.set(F,G,ae),R.rotation.y=W,R.updateMatrix(),Y.setMatrixAt(ee,R.matrix),Y.setColorAt(ee,Z.set(H))}),se(Y,V)}const we={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};C.length&&be(C,new Zt,"원경 수관",Zr(b?we[f]??we.clear:0)),j.length&&be(j,new yo(.5,.5,1,16),"원경 전주 몸통"),_.length&&be(_,new bo,"원경 줄기와 전주");const K=new Set([...e.buildings||[],...e.extra||[],...a?.connected?e.distantBuildings||[]:[]]),me=[];for(const U of x){if(me.length>(u?3500:9600))break;if(K.has(U)||!(U.height>0&&U.height<=650)||!U.points?.length||U.points.some(R=>M(R)<140||M(R)>600))continue;const D=wn(U,k,96);if(!D)continue;const V=D.rings.flat(),E=V.map(([R,Z])=>a?.(R,Z)??0),Y=E.reduce((R,Z)=>R+Z,0)/E.length+Number(U.height);if(!(!Number.isFinite(Y)||Math.max(...E)>=Y)){for(const R of D.faces)for(const Z of R)me.push(V[Z][0],Y,V[Z][1]);for(const R of D.rings)for(let Z=0;Z<R.length;Z++){const[ce,xe]=R[Z],[oe,F]=R.at(Z-1),G=Math.min(a?.(ce,xe)??0,a?.(oe,F)??0)-.5;me.push(ce,G,xe,ce,Y,xe,oe,Y,F,ce,G,xe,oe,Y,F,oe,G,F)}K.add(U)}}if(me.length){const U=new kt;U.setAttribute("position",new Ze(me,3)),U.computeVertexNormals(),se(new gt(U,Eo(10328718,en)),"원경 미표시 건물")}return A.children.length?(A.userData.detailCounts={trees:N.length,poles:P.length,ridgeTrees:I},{group:A,dispose(){A.removeFromParent();for(const U of A.children)U.dispose?.(),U.geometry.dispose(),U.material.dispose();A.clear()}}):null}function Qr(e,t,a){const s=e.indexOf(0),r=t.indexOf(0),o=t.length;let l,c;const i={minimum:-1/0,ground:0};return(n,f)=>{if(n===l&&f===c||(l=n,c=f,i.minimum=-1/0,i.ground=0,s<0||r<0||!Number.isFinite(n)||!Number.isFinite(f)))return i;const d=n<0?-1:1,u=f<0?-1:1;let h=s-(n<0?1:0),p=r-(f<0?1:0),m=0;function v(y,x){i.minimum=Math.max(i.minimum,(x-.2)/y+1.7),y===1&&(i.ground=x)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<o;){const y=n===0?1/0:e[n>0?h+1:h]/n,x=f===0?1/0:t[f>0?p+1:p]/f,b=Math.min(y,x,1),w=e[h+1]-e[h],g=t[p+1]-t[p],S=h*o+p,k=a.getZ(S),M=a.getZ(S+o+1),z=n/w-f/g;if(z!==0){const j=(e[h]/w-t[p]/g)/z;j>m&&j<b&&v(j,k+(M-k)*(n*j-e[h])/w)}const A=(n*b-e[h])/w,C=(f*b-t[p])/g,_=a.getZ(S+(A>C?o:1));if(v(b,k*(1-Math.max(A,C))+_*Math.abs(A-C)+M*Math.min(A,C)),b===1)break;y<=x&&(h+=d),x<=y&&(p+=u),m=b}return i}}const Le=16,un=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function el({terrain:e,bearing:t=180,offset:a=[0,0],w:s,d:r,data:o,connected:l=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...a);if(!Number.isFinite(c))return null;const i=(o?.full?.land||o?.land||[]).filter(g=>g.kind==="water"&&g.points?.length>2).map(g=>{let S=1/0,k=1/0,M=-1/0,z=-1/0;for(const[A,C]of g.points)S=Math.min(S,A),M=Math.max(M,A),z=Math.max(z,C),k=Math.min(k,C);return{a:g,l:S-44,b:k-44,r:M+44,t:z+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=l?Jt/Le:16,h=2*u+1,p=new Float32Array(h*h),m=l?us(e.coast,a,t,Le):null,v=l&&e.coast?.length?[...(o?.land||[]).filter(g=>g.kind==="beach"),...o?.distantBeach||[]]:null,y=us(v,a,t,Le);let x=0;function b(g,S){const k=Math.hypot(g,S);if(k>=2064||m?.(g,S))return 0;const M=a[0]-g*f-S*d,z=a[1]+g*d-S*f,A=Math.max(Math.abs(g)-s/2,Math.abs(S)-r/2);let C=un((A-Le)/32);if(l&&(C*=un((2064-k)/220)),y?.(g,S)&&(C*=.12),l||(C*=un((243-k)/55)*un((224-Math.max(Math.abs(M),Math.abs(z)))/45)),!C)return 0;for(const{a:O,l:L,b:X,r:he,t:le}of i){if(M<L||M>he||z<X||z>le)continue;const ie=Math.sqrt(Ve(O,[M,z],!0));if(C=Math.min(C,un((ie-23)/21)),C===0)break}if(!C)return 0;const _=k>2e3?2e3/k:1,j=a[0]+(M-a[0])*_,P=a[1]+(z-a[1])*_,N=e.edgeWeight?.(j,P)??1;return N?((e.surfaceElevation??e.elevation)(j,P)-c)*N*C:0}for(let g=-u;g<=u;g++)for(let S=-u;S<=u;S++){const k=b(g*Le,S*Le);if(!Number.isFinite(k))return null;p[(g+u)*h+S+u]=k,x=Math.max(x,Math.abs(k))}if(!l&&x<.25)return null;function w(g,S){if(l&&Math.max(Math.abs(g),Math.abs(S))>=Jt){const P=b(g,S);return Number.isFinite(P)?P:0}const k=g/Le+u,M=S/Le+u,z=Math.floor(k),A=Math.floor(M);if(z<0||z>=h-1||A<0||A>=h-1)return 0;const C=k-z,_=M-A,j=z*h+A;return(1-Math.max(C,_))*p[j]+Math.min(C,_)*p[j+h+1]+(C>_?(C-_)*p[j+h]:(_-C)*p[j+1])}return l&&(w.connected=!0),w}function tl(e,t,a,s,r){let o=Math.min(e(t,a),e(s,r));e.connected&&Math.max(Math.abs(t),Math.abs(a),Math.abs(s),Math.abs(r))>=Jt&&(o=Math.min(o,e((t+s)/2,(a+r)/2)));for(let l=0;l<3;l++){const c=l===0?t:l===1?a:t-a,i=l===0?s:l===1?r:s-r,n=Math.max(c,i);for(let f=(Math.floor(Math.min(c,i)/Le)+1)*Le;f<n;f+=Le){const d=(f-c)/(i-c);o=Math.min(o,e(t+(s-t)*d,a+(r-a)*d))}}return o}function Uo(e,t){if(!t)return;const a=Object.entries(e.attributes).filter(([i])=>i!=="normal"),s=a.map(()=>[]),r=e.attributes.position,o=i=>a.flatMap(([,n])=>Array.from(n.array.subarray(i*n.itemSize,(i+1)*n.itemSize))),l=i=>{let n=0;for(let f=0;f<a.length;f++){const d=a[f][1].itemSize;for(let u=0;u<d;u++,n++)s[f].push(n===1?i[n]+t(i[0],i[2]):i[n])}};function c(i,n){if(n===3){for(let x=2;x<i.length;x++)l(i[0]),l(i[x-1]),l(i[x]);return}const f=x=>n===0?x[0]:n===1?x[2]:x[0]-x[2];let d=1/0,u=-1/0;for(const x of i)d=Math.min(d,f(x)),u=Math.max(u,f(x));const h=Math.round((d+u)/(2*Le))*Le;if(h<=d+1e-5||h>=u-1e-5)return c(i,n+1);const p=[],m=[];let v=i.at(-1),y=f(v)-h;for(const x of i){const b=f(x)-h;if(y*b<0){const w=y/(y-b),g=v.map((S,k)=>S+(x[k]-S)*w);p.push(g),m.push(g)}b<=0&&p.push(x),b>=0&&m.push(x),v=x,y=b}p.length>=3&&c(p,n),m.length>=3&&c(m,n)}for(let i=0;i<r.count;i+=3)c([o(i),o(i+1),o(i+2)],0);a.forEach(([i,n],f)=>e.setAttribute(i,new tn(new n.array.constructor(s[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function nl(e){const t=e.attributes.position.array,a=e.index.array,s=new Float32Array(t.length);for(let o=0;o<a.length;o+=3){const l=3*a[o],c=3*a[o+1],i=3*a[o+2],n=t[i]-t[c],f=t[i+1]-t[c+1],d=t[i+2]-t[c+2],u=t[l]-t[c],h=t[l+1]-t[c+1],p=t[l+2]-t[c+2],m=f*p-d*h,v=d*u-n*p,y=n*h-f*u;for(let x=o;x<o+3;x++){const b=3*a[x];s[b]+=m,s[b+1]+=v,s[b+2]+=y}}for(let o=0;o<s.length;o+=3){const l=s[o],c=s[o+1],i=s[o+2],n=1/(Math.sqrt(l*l+c*c+i*i)||1);s[o]=l*n,s[o+1]=c*n,s[o+2]=i*n}const r=new tn(s,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function Oo(e,t,a=!1,s=!1){const{width:r,height:o}=e.parameters,l=t.connected?Jt/Le:16,c=y=>{if(t.connected)return la(s?Math.max(y/2,2112):y/2,Le);const x=[-y/2];for(let b=-l;b<=l;b++)Math.abs(b*Le)<y/2&&x.push(b*Le);return x.push(y/2),x},i=c(r),n=c(o),f=[],d=[],u=[],h=n.length;function p(y,x){const b=a?y:-y,w=-x,g=f.length/3;return f.push(b,w,t(y,x)),d.push(b/r+.5,w/o+.5),g}for(const y of i)for(const x of n)p(y,x);function m(y,x,b){a?u.push(y,b,x):u.push(y,x,b)}for(let y=0;y<i.length-1;y++)for(let x=0;x<h-1;x++){const b=y*h+x,w=b+h,g=b+h+1,S=b+1,k=i[y],M=n[x],z=i[y+1],A=n[x+1];if(z-k===Le&&A-M===Le||Math.max(Math.abs(k),Math.abs(M),Math.abs(z),Math.abs(A))>l*Le){m(b,w,g),m(b,g,S);continue}const C=Le*(Math.floor(k/Le)-Math.floor(M/Le));if(k-A>=C||z-M<=C){m(b,w,g),m(b,g,S);continue}const _=[[b,k,M],[w,z,M],[g,z,A],[S,k,A]],j=[],P=[];for(let N=0;N<4;N++){const[O,L,X]=_[N],[,he,le]=_[(N+1)%4],ie=L-X-C,Q=he-le-C;if(ie>=0&&j.push(O),ie<=0&&P.push(O),ie*Q<0){const ne=p(L+(he-L)*ie/(ie-Q),X+(le-X)*ie/(ie-Q));j.push(ne),P.push(ne)}}for(const N of[j,P])for(let O=2;O<N.length;O++)m(N[0],N[O-1],N[O])}const v=new kt;return v.setAttribute("position",new Ze(f,3)),v.setAttribute("uv",new Ze(d,2)),v.setIndex(u),nl(v),v.parameters={...e.parameters},s&&!a&&(v.orbitSurface=Qr(i,n,v.attributes.position)),v}function ol(e,t,a){if(!t)return;const s=new Map;function r(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const c=l.geometry,i=Oo(c,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&a?.grain&&l.material?.isMeshBasicMaterial&&(Wr(i,a),n=Kr(l,{...a,geometry:i})),s.set(l,{original:c,placed:i,reset:n}),l.geometry=i}const o=l=>r(l.child);return e.traverse(r),e.addEventListener("childadded",o),()=>{e.removeEventListener("childadded",o);for(const[l,{original:c,placed:i,reset:n}]of s)n?.(),l.geometry===i&&(l.geometry=c),i.dispose();s.clear()}}function ds(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,a=document.createElement("canvas");try{a.width=a.height=t;const s=a.getContext("2d",{willReadFrequently:!0});s.drawImage(e.texture.image,0,0,t,t);const r=s.getImageData(0,0,t,t).data;return(o,l,c=!1)=>{const i=Math.floor(t*(o-e.west)/(e.east-e.west)),n=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(i>=0&&n>=0&&i<t&&n<t))return null;const f=4*(i+n*t),d=r[f],u=r[f+1],h=r[f+2];return r[f+3]<=200?!1:u>32&&u<152&&u>d*1.03&&u>h*1.16&&u-h>12?!0:c&&u>20&&u<105&&d<118&&u>=d*.88&&u>h*1.05&&u-h>4}}catch{return null}finally{a.width=a.height=0}}const hn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),co=(e,t,a)=>[...new Set([...e||[],...t||[],...a||[]])].filter(hn),Ht=135;function sl({data:e,terrain:t,level:a,bearing:s=180,offset:r=[0,0],w:o,d:l,atlas:c,renderer:i,season:n,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(o>0&&l>0)||!r.every(Number.isFinite)||!Number.isFinite(s))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=va(p),v=i?.capabilities?.maxTextureSize??4096;if(m<2||v<1024)return null;const y=m===2||v<2048,x=y?6:12,b=y?28:64,w=F=>Rt(F,s,r),g=a||f?.level||(()=>0),S=e.full||e,k=(e.roads||[]).filter(hn),{visual:M}=Ao({...e,roads:k,full:e.full&&{...S,roads:S.roads||k}}),z=Ks(M,w,o,l,r),A=co(S.buildings,e.buildings,e.extra),C=co(S.land,e.land,e.distantBeach),_=(e.forestLots||[]).filter(hn),j=[...C.filter(F=>F.kind==="wood"),..._],P=C.filter(F=>F.kind==="field"),N=(F,G)=>{if(!a&&!f?.level)return 0;const ae=g(F+4,G),W=g(F-4,G),H=g(F,G+4),ee=g(F,G-4);return[ae,W,H,ee].every(Number.isFinite)?Math.hypot(ae-W,H-ee)/8:0};let O=_.length>0;if(!O&&(a||f?.level))for(let F=0;F<16;F++){const G=F*Math.PI/8;if(N(85*Math.cos(G),85*Math.sin(G))>=.14){O=!0;break}}const L=y?O?108:38:O||j.length?320:180,X=[],he=[],le=[],ie=[],Q=[];function ne(F,G=0,ae=!0,W=!1){let H=1/0,ee=-1/0,$=1/0,ge=-1/0;for(const[pe,Se]of F.points)H=Math.min(H,pe),ee=Math.max(ee,pe),$=Math.min($,Se),ge=Math.max(ge,Se);const[ke,de]=r;ke<H-Ht-G||ke>ee+Ht+G||de<$-Ht-G||de>ge+Ht+G||X.push({row:F,l:H-G,r:ee+G,b:$-G,t:ge+G,pad:G,closed:ae,fence:W})}for(const F of[...A,...(e.distantBuildings||[]).filter(hn)])ne(F,.45);for(const F of[...C,...(t?.coast||[]).filter(hn)])(!F.kind||F.ocean||["water","beach"].includes(F.kind))&&ne(F,1);for(const F of co(S.roads,M.roads,e.distantRoads))ne(F,(F.width||5)/2+.45,!1);for(const F of z)ne({points:[F.a,F.b]},F.width/2+.22,!1,F.kind==="fence");for(const F of e.gates||[])ne({points:[F]},2.5,!1);for(const F of e.gaps||[])ne({points:[[F.west,F.north],[F.east,F.north],[F.east,F.south],[F.west,F.south]]});f?.group?.traverse?.(F=>{for(const G of F.userData.treeShadows||[])he.push(G)});function ye(F,G,ae=!1,W=!1){const[H,ee]=F,[$,ge]=w(F);if(Math.hypot($,ge)+G>Ht||Math.max(Math.abs(H),Math.abs(ee))+G>mt||Math.abs($)<o/2+15+G&&Math.abs(ge)<l/2+15+G)return;for(const ue of X){if(H+G<ue.l||H-G>ue.r||ee+G<ue.b||ee-G>ue.t||ae&&ue.fence)continue;if((ue.row.points.length===1?(H-ue.row.points[0][0])**2+(ee-ue.row.points[0][1])**2:Ve(ue.row,F,ue.closed))<=(ue.pad+G)**2)return}const ke=W?.68:1;if(he.some(ue=>(ue.x-$)**2+(ue.z-ge)**2<((ue.r+G)*ke+(W?0:.28))**2))return;const de=g($,ge);if(!Number.isFinite(de))return;const pe=W?1.35:.65,Se=W?.35:.1;for(const[ue,De]of[[G,0],[0,G],[-G,0],[0,-G]]){const Be=g($+ue,ge+De);if(!Number.isFinite(Be)||Math.abs(Be-de)>G*pe+Se)return}return{x:$,y:de,z:ge,r:G}}let Me=0;const Ce=z.filter(F=>F.kind==="fence").sort((F,G)=>{const ae=((F.a[0]+F.b[0])*.5-r[0])**2+((F.a[1]+F.b[1])*.5-r[1])**2,W=((G.a[0]+G.b[0])*.5-r[0])**2+((G.a[1]+G.b[1])*.5-r[1])**2;return ae-W}),T=y?2.4:2;for(const F of Ce){if(Me>=b)break;const[G,ae]=F.a,W=F.b[0]-G,H=F.b[1]-ae,ee=Math.hypot(W,H),$=Math.max(1,Math.ceil(ee/T)),ge=F.height??1.4,ke=F.agri?.075:.095,de=F.agri?4020292:5988711,pe=F.agri?6060131:9212568;for(let Se=0;Se<=$&&Me<b;Se++){const ue=ye([G+W*Se/$,ae+H*Se/$],.12,!0);if(!ue)continue;const{x:De,y:Be,z:Ae}=ue;he.push(ue),Me++,ie.push([De,Be+ge*.5-.11,Ae,ke,ge+.22,ke,0,de],[De,Be+ge+.02,Ae,ke*1.34,.06,ke*1.34,0,pe])}}const te=(F,G)=>F[0]-G[0]||F[1]-G[1],je=Mo(k);let I=je;je.length===k.length?M.roads!==k&&(I=Mo(M.roads)):je.some(F=>F.points.length>2)&&(I=Ao({roads:je}).visual.roads);for(const F of I){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!["minor","service","tertiary","secondary"].includes(F.roadClass)||!(F.width>=2&&F.width<=14)||le.length>=x)continue;let G=14,ae=0;const W=F.points.reduce((H,ee,$,ge)=>$?H+Math.hypot(ee[0]-ge[$-1][0],ee[1]-ge[$-1][1]):0,0);for(let H=1;H<F.points.length&&le.length<x;H++){const[ee,$]=F.points[H-1],ge=F.points[H][0]-ee,ke=F.points[H][1]-$,de=Math.hypot(ge,ke);if(de>0&&de<2e3){for(;G<de&&le.length<x;G+=34)if(!(ae+G<4||W-ae-G<4)&&!(G<4&&H>1&&!wo(F.points[H-2],F.points[H-1],F.points[H]))&&!(de-G<4&&H+1<F.points.length&&!wo(F.points[H-1],F.points[H],F.points[H+1])))for(const pe of[1,-1]){const Se=pe*(F.width/2+(F.width<=6?2.1:4.6)),ue=ye([ee+(G*ge-Se*ke)/de,$+(G*ke+Se*ge)/de],1.24);if(!ue||le.some(et=>Math.hypot(et.x-ue.x,et.z-ue.z)<23))continue;const{x:De,y:Be,z:Ae}=ue,Ke=8.65+.36*Math.sin(De+Ae),Oe=-Math.atan2(ke,ge)-s*Math.PI/180+Math.PI/2;he.push(ue),le.push(ue),ie.push([De,Be+Ke/2-.3,Ae,.21,Ke+.6,.21,0,10328462,!0],[De,Be+Ke-.43,Ae,2.15,.13,.13,Oe,7169886]);for(const et of[-.91,-.49,.49,.91])ie.push([De+Math.cos(Oe)*et,Be+Ke-.25,Ae-Math.sin(Oe)*et,.11,.24,.11,0,7831413]);break}ae+=de,G-=de}}}const J=ds(c?.near),se=ds(c?.far),be=(F,G,ae=!1)=>J?.(F,G,ae)??se?.(F,G,ae),we=(F,G)=>F.some(ae=>Ve(ae,G,!0)===0);let K=13791;const me=()=>(K=K*16807%2147483647)/2147483647;function U(F,G,ae=!1){if(!(Bt(e.coverGrid,...F,"field")>.4||P.some(W=>Ve(W,F,!0)<=G*G)))return ye(F,G,!1,ae)}function D(F,G=!1){he.push(F);const{x:ae,y:W,z:H,r:ee}=F,$=G?.58+ee*(.64+.46*me()):.48+ee*(.55+.5*me()),ge=G?ee*(.76+.22*me()):ee*(.72+.28*me());Q.push([ae,W-.15,H,ee,$,ge,me()*6.283,new Fe(.72+.24*me(),.75+.22*me(),.7+.22*me()),G?1:0])}const V=[];for(const F of I){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!(F.width>=2&&F.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(F.roadClass))continue;const G=[];let ae=6;for(let W=1;W<F.points.length;W++){const[H,ee]=F.points[W-1],$=F.points[W][0]-H,ge=F.points[W][1]-ee,ke=Math.hypot($,ge);if(ke>0&&ke<2e3){for(;ae<ke;ae+=11){const de=ae;for(const pe of[-1,1]){const Se=pe*(F.width/2+3.1),ue=[H+(de*$-Se*ge)/ke,ee+(de*ge+Se*$)/ke],De=Math.hypot(ue[0]-r[0],ue[1]-r[1]);De<Ht&&G.push({p:ue,dist:De})}}ae-=ke}}G.sort((W,H)=>W.dist-H.dist||te(W.p,H.p)),G.forEach((W,H)=>V.push({...W,rank:H}))}for(const{p:F}of V.sort((G,ae)=>G.rank-ae.rank||G.dist-ae.dist||te(G.p,ae.p))){if(Q.length>=(y?16:32))break;if(we(P,F))continue;const G=U(F,1.32+me()*1.15);!G||Q.some(([ae,,W])=>Math.hypot(G.x-ae,G.z-W)<8)||D(G,Q.length%4===1)}const E=Q.length,Y=y?O?920:380:O||j.length?2600:1100;if(J||se||j.length||e.coverGrid?.length||O)for(let F=0;F<Y&&Q.length<L;F++){const G=F*2.399963,ae=16+116*Math.sqrt(me()),W=r[0]+ae*Math.cos(G),H=r[1]+ae*Math.sin(G),ee=[W,H],[$,ge]=w(ee),ke=N($,ge)>=.15,de=Bt(e.coverGrid,W,H)>=.52||we(j,ee);if(!de){if(ke&&!J&&!se){if(A.some(Se=>Ve(Se,ee,!0)<225))continue}else if(!be(W,H,ke)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([Se,ue])=>be(W+Se,H+ue,ke)).length<(ke?2:3))continue}const pe=U(ee,1.25+2.35*me(),de||ke);pe&&D(pe,me()<(ke||we(_,ee)?.54:.44))}if(!Q.length&&!ie.length)return null;const R=new nn,Z=new Lo,ce=new Fe;R.name="근경 식생·도로변 시설",R.userData.siteBackdrop=!0,R.userData.counts={trees:Q.length,roadside:E,poles:le.length,posts:Me},R.position.set(o/2,0,l/2),R.scale.x=-1;function xe(F,G,ae,W){const H=new $t(G,ae,W.length);H.name=F,H.receiveShadow=!0,H.userData.siteBackdrop=H.userData.__noGtao=!0,W.forEach(([ee,$,ge,ke,de,pe,Se,ue],De)=>{Z.position.set(ee,$,ge),Z.scale.set(ke,de,pe),Z.rotation.y=Se,Z.updateMatrix(),H.setMatrixAt(De,Z.matrix),H.setColorAt(De,ce.set(ue))}),G.morphAttributes.position&&(W.forEach((ee,$)=>H.setMorphAt($,{morphTargetInfluences:[ee[8]?1:0]})),H.morphTexture.needsUpdate=!0),R.add(H)}ie.length&&xe("도로변 전주·울타리 기둥",Di(ie),new Ut,ie);let oe;if(Q.length){const F=ia(R,null);R.userData.applySeason({season:n});const G=[],ae=[Q.filter(W=>!W[8]),Q.filter(W=>W[8]===1)];(!ae[0].length||!ae[1].length)&&(ae[0]=Q.filter((W,H)=>H%2===0),ae[1]=Q.filter((W,H)=>H%2===1));for(let W=0;W<2&&W<Q.length;W++){const H=ae[W];if(!H.length)continue;const ee=W===1,$=jo();Po($,0,0,ee?.76:.68,ee?47:89,0,!0,0,ee);const ge=ee?5:6;for(let pe=0;pe<ge;pe++){const Se=pe*2.4+W,ue=ee?.48-.055*pe:.38+.13*Math.sin(5*pe+W),De=ee?.42+.34*pe:1.04+.23*Math.cos(pe*3+W),Be=$.pos.length;Po($,0,0,ue,21+pe*3,Se,!0,De,ee);for(let Ae=Be;Ae<$.pos.length;Ae+=3){const Ke=ee?Math.max(0,.84-ue-.08*pe):.97-ue,Oe=Math.min(1,Math.max(0,($.pos[Ae+1]-De)*1.5))*Ke;$.pos[Ae]+=Oe*Math.cos(Se),$.pos[Ae+2]+=Oe*Math.sin(Se)}}let ke=0;for(let pe=1;pe<$.pos.length;pe+=3)ke=Math.max(ke,$.pos[pe]);for(const pe of H)G.push({x:pe[0],z:pe[2],r:pe[3],h:ke*pe[4],evergreen:ee});Fo(R,"근경 수목",$,F);const de=R.children.at(-1);R.remove(de),xe(de.name,de.geometry,de.material,H)}if(delete R.userData.treeShadows,i?.domElement&&(oe=sa([],G)),oe){if(a){const W=oe.mesh.geometry;oe.mesh.geometry=Oo(W,a,!0),W.dispose()}oe.mesh.name="근경 수목 그림자",oe.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,n),R.add(oe.mesh)}}return{group:R,dispose(){R.removeFromParent(),oe&&(R.remove(oe.mesh),oe.dispose(),oe=null);for(const F of R.children)F.dispose(),F.geometry.dispose(),F.material.dispose();R.clear()}}}const al=["asphalt","concrete","soil","gravel","grass"];function il(e,t,a){return t>e*.96&&t>a*1.095&&t>45?4:e>a*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function rl(e,t,a,s){return s<2048||a&&Math.min(e,t)<640?1024:2048}function ll(e){const t=document.createElement("canvas");t.width=t.height=32;const a=t.getContext("2d",{willReadFrequently:!0});a.drawImage(e.near.texture.image,0,0,32,32);const s=a.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let o=0;o<s.length;o+=4)r[il(...s.subarray(o,o+3))]++;return t.width=t.height=0,cl(r)}function cl(e){const t=[1,2,3,4].sort((a,s)=>e[s]-e[a]);return[0,t[0],e[4]>0&&t[0]!==4?4:t[1]]}async function fl(e,t,a,s){const r="./ground-pbr/"+e+"/"+al[t]+"-"+a+".webp",o=await fetch(r,{mode:"same-origin",credentials:"omit",signal:s});if(!o.ok)throw Error("material");const l=await createImageBitmap(await o.blob(),{colorSpaceConversion:"none"});try{if(s.aborted||l.width!==e||l.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const i=c.getContext("2d",{willReadFrequently:!0});return i.drawImage(l,0,0),i.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{l.close()}}async function ul(e,t,a,s,r){const o=e*e*4,l=new Uint8Array(o*t.length);for(const[i,n]of t.entries())l.set(await fl(e,n,a,s),i*o);const c=new wa(l,e,e,t.length);return c.wrapS=c.wrapT=xn,c.generateMipmaps=!0,c.minFilter=Tt,c.magFilter=Lt,c.anisotropy=r,a==="color"&&(c.colorSpace=vn),c.needsUpdate=!0,c}function dl(e,t,a,s){const r=e.domElement,o=new AbortController,{signal:l}=o,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ye},scanReady:{value:0},scanLight:{value:new Ye(...s.dir).normalize()}};let i=!1,n=!1;async function f(){const d=setTimeout(()=>o.abort(),14e3);try{const u=ll(t),h=e.capabilities.getMaxAnisotropy(),p=rl(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(v=>ul(p,u,v,l,h)));if(n||l.aborted||m.some(v=>v.status==="rejected")){for(const v of m)v.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,r.dataset.groundDetail=String(p),a()}catch{n||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){i||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(i=!0,r.dataset.groundDetail="loading",f())},dispose(){n=!0,o.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),i&&delete r.dataset.groundDetail}}}const hs=`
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
   // Compress the grain across open ground without shrinking blades
   // to subpixel size. Preserve the gradients on both sides of a patch.
   p*=1.28;
   dx*=1.28;
   dy*=1.28;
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
  if(kind==4.){
   // Do not leak the streaked base colour of a road into a grass verge.
   albedo=mix(medium,albedo,.62);
   detail=mix(detail,vec3(dot(detail,vec3(.25,.6,.15))),.58);
  }
  float light=.44+.73*ndl;
  vec3 result=linearToOutputTexel(vec4(albedo*detail*light+spec,1.)).rgb;
  if(road>.5){
   float keepPaint=smoothstep(.51,.77,max(base.g,base.r));
   return mix(base*clamp(sqrt(detail)*(.42+.58*light),.51,1.55),base,keepPaint);
  }
  return result;
 }
`;async function hl(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:a},s]=await Promise.all([ba(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!s.ok||e.aborted)return null;const r=await s.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:o,width:l,height:c,type:i}=new a().parse(r);if(l!==1024||c!==512||o.length!==4*l*c)return null;const n=new Qt(o,l,c,Ma,i);return n.colorSpace=ka,n.wrapS=xn,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Tt,n.magFilter=Lt,n.needsUpdate=!0,new bn({side:Bs,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new Fe},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function ps(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function pl({skyScene:e,renderer:t,wake:a}){const s=e?.children.find(y=>y.isMesh&&y.geometry?.type==="SphereGeometry"),r=t?.domElement;let o=0,l=null,c=null,i=null,n=null,f,d=!1;function u(){o++,l&&s.material===c&&(s.material=l),l=null}function h(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",h);function p(){if(!i){const y=n=new AbortController;f=setTimeout(()=>y.abort(),12e3),i=hl(y.signal).then(x=>x&&(d||y.signal.aborted)?(x.uniforms.skyHDR.value.dispose(),x.dispose(),null):c=x).catch(()=>null).finally(()=>clearTimeout(f))}return i}async function m(y,x=y){const b=l?.uniforms??s?.material?.uniforms,w=b?.night?.value||(b?.cover?.value??0)>.5;if(d||w||!s||r?.dataset?.aerial!=="active"||!ps(y,x))return u(),!1;const g=++o,S=s.material,k=c||await p();if(!k||d||g!==o||r.dataset.aerial!=="active"||s.material!==S||!ps(y,x))return!1;S!==k&&(l=S);const M=k.uniforms;return M.horizon.value.copy(l.uniforms?.horizon?.value??new Fe(12374749)),M.yaw.value=609.5/1024-Math.atan2(y.dir[2],y.dir[0])/(2*Math.PI),M.targetAlt.value=y.alt*Math.PI/180,s.material=k,a?.(),!0}function v(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=i=n=null)}return{show:m,pause:u,dispose:v}}const ms=[60,80],Tn=`smoothstep(${ms[0]}.,${ms[1]}.,length(blendView))`,fo=new WeakMap;function ca(e){return fo.has(e)||fo.set(e,{value:0}),fo.get(e)}function gs(e,t=0){ca(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function ml(e,t,a,s,r){const o=new Map;function l(i){const n=t?.__neoTexCache?.near,f=i?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!i.userData.siteBackdrop||o.has(i))return;const d=f.clone(),u=i.geometry.parameters,h=i.position,p=({position:m})=>new Ye((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(s?11780828:a==="rain"?7702166:a==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(s),d.onBeforeCompile=function(m,v){f.onBeforeCompile.call(this,m,v),m.uniforms.yardAerialRadius=ca(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),s&&(m.uniforms.yardKey={value:p(r[0])},m.uniforms.yardFill={value:p(r[1])},m.uniforms.yardRatio={value:new gn(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform float yardAerialRadius;
        varying vec3 blendView;
        ${s?`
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
        ${s?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},i.material=d,o.set(i,()=>{i.material===d&&(i.material=f),d.dispose()})}for(const i of e.children)l(i);const c=i=>l(i.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const i of o.values())i();o.clear()}}const Bo=Math.PI/180,gl=2*Math.PI*6378137,xl=Math.atan(Math.sinh(Math.PI))/Bo,vl=19,bl=(e,t)=>(e%t+t)%t,wt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function yl(e,t){const a=2**t;return{n:a,step:e.metres/a,x:e.x*a,y:e.y*a}}function wl(e,t,a){const{c:s,s:r}=e;return[-t*s+a*r,-t*r-a*s]}function fa(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Ml(e,t){return fa(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ua(e,t,[a,s,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[a,s],[a+r,s],[a+r,s+r],[a,s+r]]}}function xs(e,t,a,s,r){const{x:o,y:l,n:c,step:i}=yl(e,t),n=s/i,f=Math.floor(o-n),d=Math.ceil(o+n),u=Math.max(0,Math.floor(l-n)),h=Math.min(c,Math.ceil(l+n)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>r)return null;const v=(b,w)=>wl(e,(b-o)*i,(l-w)*i),y=[];for(let b=u;b<h;b++)for(let w=f;w<d;w++){const g={z:t,x:bl(w,c),y:b},S=[v(w,b),v(w+1,b),v(w+1,b+1),v(w,b+1)];y.push(ua({tile:g,col:w-f,row:b-u,inner:a,outer:s,corners:S},g,[0,0,1]))}const x={z:t,columns:p,rows:m,metresPerTile:i,west:(f-o)*i,north:(l-u)*i,corners:[v(f,u),v(d,u),v(d,h),v(f,h)]};return{cells:y,bounds:x}}function kl(e={}){const{origin:t,offset:a=[0,0],bearing:s=180,nearRadius:r=170,farRadius:o=920,farZoom:l=16,maxTiles:c=74}=e||{},{longitude:i,latitude:n}=t||{};if(!Array.isArray(a)||a.length!==2||![i,n,s,r,o,...a].every(Number.isFinite)||Math.abs(i)>180||Math.abs(n)>xl||!(r>0&&o>r)||![16,17].includes(l)||!Number.isSafeInteger(c)||c<0)return wt("invalid");const f=n*Bo,d=s%360*Bo,u=gl*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(i+180)/360+a[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-a[1]/u};if(Math.abs(a[0])>u/2||o>=u/2||h.y-o/u<0||h.y+o/u>1)return wt("extent");const p=xs(h,vl,0,r,c);if(!p)return wt("budget");const m=p.cells;for(let v=l;v>=16;v--){const y=xs(h,v,r,o,c-m.length);if(!y)continue;const x=y.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:r,farRadius:o,farZoom:v,near:m,far:x,nearGrid:p.bounds,farGrid:y.bounds,tiles:[...m,...x].map(b=>b.tile)}}return wt("budget")}function Sl(e,t){if(e?.mode!=="aerial")return wt(e?.reason||"invalid");const a=t?.tiles;if(!Array.isArray(a)||a.length!==e.tiles.length)return wt("incomplete");const s=[...e.near,...e.far],r=[];for(let o=0;o<s.length;o++){const l=s[o],c=a[o];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return wt("missing");if(!fa(l.tile,c.tile))return wt("mismatch");const i=Ml(l.tile,c.source);if(!i)return wt("mismatch");r.push(ua(l,c.source,i))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function zl(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Cl({z:e,x:t,y:a}){const s=zl(e);if(![t,a].every(r=>Number.isInteger(r)&&r>=0&&r<s))throw new RangeError("Invalid tile");return{z:e,x:t,y:a}}const qt=({z:e,x:t,y:a})=>[e,a,t].join("/"),vs=({z:e,x:t,y:a})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(a/2)});function Kn(e){try{e?.close()}catch{return!1}}async function Al(e,t,a,s){const r=await t(e,{method:"GET",cache:"no-store",signal:s,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),o=r?.headers?.get("Content-Type")||"";if(s.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(o))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await r.blob();if(s.aborted||!(l?.size>=1024))return null;const c=await a(l,{signal:s});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(Kn(c),null):c}function jl(e,t,a){return new Promise(s=>{const r=new AbortController;let o=!1;function l(n){if(o){Kn(n);return}o=!0,clearTimeout(i),a.delete(c),s(n)}function c(){l(null),r.abort()}const i=setTimeout(c,t.timeoutMs);a.add(c),Al(e,t.fetchImpl,t.decode,r.signal).then(l,()=>l(null))})}function Pl(e,t,a){a.users++;const s=e.z!==t.z,r=a.image.width/(s?2:1),o=a.image.height/(s?2:1);let l=!1;return{tile:e,source:t,sw:r,sh:o,sx:s?e.x%2*r:0,sy:s?e.y%2*o:0,get bitmap(){return l?null:a.image},release(){l||(l=!0,--a.users===0&&(Kn(a.image),a.image=null))}}}function Fl({urlFor:e,fetchImpl:t,decode:a=o=>globalThis.createImageBitmap(o),timeoutMs:s=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(s)||s<=0)throw new RangeError("Invalid tile loader limits");const o={fetchImpl:t,decode:a,timeoutMs:s},l=new Set;let c=0;function i(){for(;c<r&&l.size;){const u=l.values().next().value;l.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function v(){l.delete(y),p(null)}function y(){h.delete(v),c++,u().then(p,m).finally(()=>{c--,i()})}l.add(y),h.add(v),i()})}async function f(u,{signal:h}={}){const p=Array.from(u,Cl),m=new Set,v=new Map,y=()=>{for(const g of m)g();m.clear()};function x(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function b(g,S){if(!e||!t||h?.aborted)return null;let k;try{k=e({...g,path:qt(g)})}catch{return null}if(!k)return null;for(let M=0;M<S&&!h?.aborted;M++){const z=await jl(k,o,m);if(z)return{image:z,users:0}}return null}async function w(g,S){const k=[];for(const A of g){const C=qt(A);v.has(C)||(v.set(C,null),k.push(A))}let M=0;async function z(){for(;M<k.length&&!h?.aborted;){const A=k[M++],C=await n(()=>b(A,S),m);v.set(qt(A),C)}}await Promise.all(Array.from({length:Math.min(r,k.length)},z)),x()}x(),h?.addEventListener("abort",y,{once:!0});try{await w(p,3);const g=p.filter(k=>k.z>0&&!v.get(qt(k)));g.length&&await w(g.map(vs),1),x();const S=p.map(k=>{const M=v.get(qt(k))||!k.z?k:vs(k),z=v.get(qt(M));return z?Pl(k,M,z):null});return{tiles:S,release(){for(const k of S)k?.release()}}}finally{h?.removeEventListener("abort",y);for(const g of v.values())g&&!g.users&&Kn(g.image);v.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const _l=Fl({urlFor:({path:e})=>Ka({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Xt=256;function Cn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Il(e){const t=[];function a(){e?.removeEventListener("abort",a);for(const s of t.splice(0))s.dispose(),s.image.width=s.image.height=0}return{textures:t,dispose:a}}function Dl(e,t,a,s=.35){const r=new Uint8ClampedArray(e),o=t*4,l=1+4*s;for(let c=1;c<a-1;c++)for(let i=1;i<t-1;i++){const n=c*o+i*4;for(let f=0;f<3;f++){const d=n+f;e[d]=l*r[d]-s*(r[d-4]+r[d+4]+r[d-o]+r[d+o])}}return e}function bs(e,t,a,s,[r,o],l,c=!1){const i=document.createElement("canvas");i.width=e.columns*Xt,i.height=e.rows*Xt;try{const n=i.getContext("2d");if(!n)throw new Error("No aerial canvas");for(let h=0;h<t.length;h++){const{col:p,row:m}=t[h],{bitmap:v,sx:y,sy:x,sw:b,sh:w}=a[s+h];n.drawImage(v,y,x,b,w,p*Xt,m*Xt,Xt,Xt)}if(c){const h=n.getImageData(0,0,i.width,i.height);Dl(h.data,i.width,i.height),n.putImageData(h,0,0)}if(n.isContextLost?.())throw new Error("Aerial canvas lost");const f=new qn(i);l.push(f),f.colorSpace=vn,f.flipY=!1;const d=e.west+r,u=e.north+o;return{texture:f,west:d,north:u,east:d+e.columns*e.metresPerTile,south:u-e.rows*e.metresPerTile}}catch(n){throw i.width=i.height=0,n}}async function El({pin:e,offset:t=[0,0],bearing:a=180,signal:s}={}){if(Cn(s),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=kl({origin:e,offset:t,bearing:a,nearRadius:150,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const o=[...t],{textures:l,dispose:c}=Il(s);let i,n=!1;try{i=await _l.loadTiles(r.tiles,{signal:s}),Cn(s);const f=Sl(r,i);if(f.mode!=="aerial")return null;const d=bs(f.nearGrid,f.near,i.tiles,0,o,l,!0),u=bs(f.farGrid,f.far,i.tiles,f.near.length,o,l);return Cn(s),s?.addEventListener("abort",c,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Cn(s),f?.name==="AbortError")throw f;return null}finally{i?.release(),n||c()}}const ys=3;function Ul({radius:e=50,w:t,d:a,offset:s=[0,0],bearing:r=180}){if(![e,t,a,r,...s].every(Number.isFinite)||s.length!==2||t<=0||a<=0||e<40||e>70)throw Error("invalid geometry");const o=r*Math.PI/180;return{radius:e,inner:e-ys,outer:e+ys,x:t/2,z:a/2,c:Math.cos(o),s:Math.sin(o),east:s[0],north:s[1]}}function Bl(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const a=!!(e.near||e.far),s=a?e.near:e,r=a?e.far:e;for(const o of[s,r]){const l=o?.texture?.image;if(!o?.texture?.isTexture||o.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![o.east,o.north,o.west,o.south].every(Number.isFinite)||o.east<=o.west||o.north<=o.south)throw Error("unavailable grid")}if(s.west<r.west||s.east>r.east||s.north>r.north||s.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:s,far:r}}function Rl(e,{near:t,far:a}){const s=r=>new Xo(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new gn(e.x,e.z)},blendGrid:{value:new Xo(e.c,e.s,e.east,e.north)},blendNearBounds:{value:s(t)},blendFarBounds:{value:s(a)},blendRange:{value:new gn(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:a.texture}}}function An(e,t,a){const s=e.indexOf(t);if(s<0||e.indexOf(t,s+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+a)}function Tl(e,t,a){const s=e.clone(),r=!!a.scanReady&&["road","ground","cover"].includes(t);return s.userData={...e.userData},s.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v8:"+t+r,s.onBeforeCompile=function(o,l){if(e.onBeforeCompile.call(this,o,l),Object.assign(o.uniforms,a),o.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+An(o.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"){o.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${r?hs:""}
   `+An(o.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Tn};
    float fade=min(siteFar,eyeFar);
    ${r?`
    if(scanReady>.5 && eyeFar<1. && halfWidth>0. && surface==0. && flags.w==0.){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=scanFinish(enBlend,vec3(0.),gl_FragColor.rgb,0.,1.);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){o.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+An(o.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Tn});`);return}o.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${r?hs:""}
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
  `+An(o.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Tn};
     // 항공사진은 가까운 곳에서도 그대로 보인다(사장님 2026-12-17 「푸르딩딩하게 뭉개진거」).
     // 예전엔 카메라 60~80m 안에서 사진을 끄고 7m 크기로 흐린 색(밉 4.6)만 써서 큰 네모 모자이크가 났다.
     // 사진을 끄는 곳은 우리 건물 바닥 둘레 2.5m 뿐이다. 지도 녹지·주차장 면(cover)도 같다.
     float siteFar=${t==="ground"||t==="cover"?"smoothstep(.5,2.5,length(max(abs(blendXY)-blendCentre,vec2(0.))))":"smoothstep(blendRange.x,blendRange.y,length(blendXY))"};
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
     ${t==="ground"&&o.fragmentShader.includes("vSlope;")?`
      float rise=abs(cameraPosition.y)/max(1.,length(blendView));
      // A gentle rise already fills a large angle when the observer is
      // on the ground. Blend back to the terrain shader on such slopes.
      float steep=1.-smoothstep(.965,.9995,normalize(vSlope).y);
      fBlend*=1.-steep*(1.-smoothstep(.12,.4,rise));
     `:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
     ${r?`
     if(scanReady>.5 && eyeFar<1. && fBlend>0.){
      // 실물 질감(돌·흙·풀결)은 사진 위에 얇게만 — 색은 사진 그 자리 값, 재질 고르기만 1m 정도로 부드럽게.
      vec3 photo=sampleBlend.rgb;
      vec3 srgb=linearToOutputTexel(vec4(mix(textureLod(blendFar,uvF,1.).rgb,textureLod(blendNear,uvN,2.).rgb,detailBlend),1.)).rgb*255.;
      float kind=srgb.g>srgb.r*.96&&srgb.g>srgb.b*1.095&&srgb.g>45.?4.:
        srgb.r>srgb.b*1.17&&srgb.r>srgb.g*1.025?2.:srgb.g<91.?0.:srgb.g>135.?1.:3.;
      vec2 landMask=${t==="ground"&&o.fragmentShader.includes("vCover,vSlope")?"smoothstep(vec2(.28),vec2(.78),vCover.rg)":t==="cover"&&o.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      if(landMask.y>.5)kind=2.;
      if(landMask.x>.5)kind=4.;
      vec3 finish=scanFinish(enBlend,photo,gl_FragColor.rgb,kind,0.);
      // 질감은 밝기 결만 ±12% 안에서 얹는다 — 색을 섞지 않아 사진 색·무늬가 그대로다
      // (사장님 2026-12-18 「아직도 뭉개진거 많네」: 예전엔 질감 색을 25%까지 섞어 사진이 흐린 막을 쓴 것처럼 보였다).
      const vec3 luma=vec3(.2126,.7152,.0722);
      float grain=clamp(dot(finish,luma)/max(.004,dot(gl_FragColor.rgb,luma)),.88,1.12);
      float thin=(1.-eyeFar)*(1.-max(landMask.x*.6,landMask.y*.5));
      gl_FragColor.rgb*=mix(1.,grain,thin*fBlend);
     }`:""}
    }
  `)},s}function Ll({ground:e,group:t,options:a,atlas:s,detail:r,verify:o}){const l=Ul(a);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Bl(s,l),i={...Rl(l,c),...r?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:v}of n)p.material===v&&(p===e&&(m.map=v.map),p.material=m),v.dispose()}}function h(p,m){const{material:v}=p;if(Array.isArray(v)||p.isInstancedMesh)throw Error("unsupported surface");const y=Tl(v,m,i);n.push({mesh:p,material:v,mat:y})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)h(p,"road");else{if(m.edge)return;m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")}});for(const p of n)p.mesh.material=p.mat;if(typeof o!="function"||o()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,m,v,...y){f?.call(this,p,m,v,...y),r.consider(v)}),{restore:u}}catch(p){throw u(),p}}function Nl(e,t,a){const s=e.getContext();if(s.isContextLost())return!1;for(let f=0;;f++){const d=s.getError();if(d===s.NO_ERROR)break;if(f>=4||d!==s.INVALID_ENUM&&d!==s.INVALID_VALUE&&d!==s.INVALID_OPERATION)return!1}if(s.isContextLost())return!1;const r=new Sa(2,2),o=e.getRenderTarget(),l=e.debug,c=l.onShaderError,i=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,a),n&&!s.isContextLost()&&s.getError()===s.NO_ERROR}finally{e.setRenderTarget(o),l.checkShaderErrors=i,l.onShaderError=c,r.dispose()}}function jn(e=180){const s=Math.PI/180,r=(135-e)*s,o=Math.cos(46.2*s);return{alt:46.2,az:135,dir:[Math.sin(r)*o,Math.sin(46.2*s),-Math.cos(r)*o]}}function Vl(e){return(e.buildings||[]).filter(a=>Number(a.height)>=40).length>=3||!e.buildings?.length?40:50}const Pn=new WeakMap;function Gl(e,t,a){let s=Pn.get(e);if(s?.key!==t){s?.controller.abort();const o=new AbortController,l=setTimeout(()=>o.abort(),3e4),c=El({...a,signal:o.signal}).catch(()=>null).finally(()=>clearTimeout(l));s={key:t,controller:o,pending:c},Pn.set(e,s)}const r=s.owner={};return{key:t,pending:s.pending,release(){s.owner!==r||Pn.get(e)!==s||(Pn.delete(e),s.controller.abort())}}}function Ol({scene:e,skyScene:t,camera:a,renderer:s,w:r,d:o},l,c){const i=s.domElement;let n,f,d,u,h,p=0;function m(w){!i?.dataset||i.dataset.aerial===w||(i.dataset.aerial=w,i.dispatchEvent(new Event("neo-aerial")))}function v(){h?.dispose(),h=null,n?.release(),n=null}function y(){++p,gs(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function x(){y(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const w=n;n=null,w&&queueMicrotask(w.release)}function b(w,g,S){const{pin:k,offset:M=[0,0],bearing:z=180,data:A}=w;if(!g||!A||!k||w.regional||!Qo(globalThis.location)){x();return}if(d===w){m("fallback");return}d=null;const C=[k.latitude,k.longitude,...M].join("/"),_=++p;C!==n?.key&&(v(),n=Gl(i,C,{pin:k,offset:M,bearing:z})),m("loading"),n.pending.then(j=>{if(_===p){try{if(!j||!Qo(globalThis.location)){d=w,v(),m("fallback");return}const P=s.capabilities.getMaxAnisotropy?.()||1;for(const X of[j.near?.texture,j.far?.texture])X&&X.anisotropy!==P&&(X.anisotropy=P,X.needsUpdate=!0);const N={w:r,d:o,bearing:z,offset:M,radius:Vl(A)},O=!w.day||w.day==="now"?jn(z):w.sun;h??=dl(s,j,c,O?.dir?O:jn(z)),O?.dir&&h.uniforms.scanLight.value.set(...O.dir).normalize(),f={layer:Ll({ground:l,group:g.group,options:N,atlas:j,detail:h,verify:()=>Nl(s,e,a)}),layout:g};try{const X=Jr({...w,w:r,d:o,level:g.level,atlas:j,renderer:s,sun:O});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}try{f.nature=sl({...w,w:r,d:o,level:g.level,atlas:j,renderer:s,sun:O,layout:g}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}g.setAerial(!0,j),gs(e,N.radius),(!w.day||w.day==="now")&&S(jn(z)),m("active"),u??=pl({skyScene:t,renderer:s,wake:c}),u.show(jn(z),w).catch(()=>u?.pause())}catch{const P=!!f;x(),d=w,P&&S(w.sun),m("fallback")}c()}})}return{pause:y,show:b,dispose:x}}const pn={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ws={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Wl(e,t){const a=new AbortController,{signal:s}=a,r={url:e,texture:null,dispose(){a.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:s}).then(async o=>{if(!o.ok||s.aborted)return;const l=await o.blob();if(s.aborted)return;const c=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(s.aborted){c.close();return}const i=new ja(c);i.flipY=!1,i.colorSpace=vn,i.wrapS=xn,i.needsUpdate=!0,r.texture=i}).catch(()=>{}),r}const uo={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Hl(e){return()=>(e=e*16807%2147483647)/2147483647}function ql(e){const t=Uint8Array.from({length:16384},()=>e()*256),a=new Qt(t,128,128,Us);return a.wrapS=a.wrapT=xn,a.generateMipmaps=!0,a.magFilter=Lt,a.minFilter=Tt,a.needsUpdate=!0,a}const da=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Xl({profile:e,weather:t,night:a,season:s,mapped:r,grain:o,haze:l,horizon:c,lightDir:i,join:n}){return new bn({side:Bs,depthWrite:!1,toneMapped:!1,uniforms:{grain:o,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:c},night:{value:a},cover:{value:e.clouds},lightDir:{value:i},sky:{value:a?new Fe(529970):new Fe(s.sky).lerp(l.value,e.clouds*.83)},autumn:{value:s===pn.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${da}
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
      }`})}function Kl(e,t,a,s){const r=e.material,o=e.material=r.clone();return o.blending=Ca,o.blendSrcAlpha=Aa,o.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",o.onBeforeCompile=function(l,c){r.onBeforeCompile.call(this,l,c),l.uniforms.siteJoin=t,l.uniforms.siteGrain=a,l.uniforms.siteSnow={value:s},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=o.map,e.material=r,o.dispose()}}function $l({w:e,d:t,h:a,size:s,weather:r,night:o,grain:l,haze:c,time:i}){const n=new gt(new Zt(s*14,s*14),new bn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:c,time:i,height:{value:a},size:{value:s},halfSize:{value:new gn(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:o}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${da}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Yl({size:e,w:t,d:a,h:s,weather:r,random:o,time:l,renderer:c,night:i}){const n=r==="snow",f=n?1:2,d=(c?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let v=0;v<d;v++){const y=v*f*3;u[y]=o()-.5,u[y+1]=o(),u[y+2]=o()-.5,n||u.copyWithin(y+3,y,y+3)}const h=new kt;h.setAttribute("position",new tn(u,3));const p=new bn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:i},size:{value:e},room:{value:new Ye(t/2+.35,s+.45,a/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new Pa(h,p):new Fa(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,a/2),m.renderOrder=6,m.frustumCulled=!1,m}function Zl(e){const t=new Uint8Array(36864);for(let s=0;s<1040;s++){const r=Math.pow(e(),.83)*45,o=e()*2*Math.PI,l=Math.round(48+r*Math.cos(o)),c=Math.round(48+r*Math.sin(o)),i=72+e()*127+c*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([i,i,i,255],((c+n)*96+l+f)*4)}const a=new Qt(t,96,96);return a.generateMipmaps=!0,a.magFilter=Lt,a.minFilter=Tt,a.needsUpdate=!0,a}function Jl({group:e,w:t,d:a,size:s,season:r,random:o,weather:l},c,i){const n=Rs.clamp(s*.5,10,19)+6.5,f=r===pn.winter;for(const d of[-1,0,1]){const u=new nn;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?a/2:a+n),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?a:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new $t(new yo(.64,1,1,6),new Ut({color:6508610}),p*9),v=new $t(new yo(1,1,.085,16),new Ut({color:l==="snow"?14213869:6577746}),p),y=new $t(new Zt,new Ut({map:i,alphaTest:.43,side:en}),p*99),x=new $t(new Zt(5,5),new bn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);x.renderOrder=2,u.add(m,v,y,x);const b=new Lo,w=new Ye(0,1,0),g=new Fe,S=(k,M,z,A)=>{const C=z.clone().sub(M);b.position.lerpVectors(M,z,.5),b.scale.set(A,C.length(),A),b.quaternion.setFromUnitVectors(w,C.normalize()),b.updateMatrix(),m.setMatrixAt(k,b.matrix)};for(let k=0;k<p;k++){const M=h*((k+.38+o()*.24)/p-.5),z=o()*3.1,A=3.9+o()*2.7,C=new Ye(M,0,z),_=r.leaves[(k+d+1)%r.leaves.length];b.position.set(M,.043,z),b.rotation.set(0,0,0),b.scale.set(.76,1,.76),b.updateMatrix(),v.setMatrixAt(k,b.matrix),b.position.y=.055,b.rotation.x=-Math.PI/2,b.scale.set(1,1,1),b.updateMatrix(),x.setMatrixAt(k,b.matrix),S(9*k,C,new Ye(M,A*.93,z),A*.018);for(let j=0;j<9;j++){const P=j*2.4+M,N=.45+j*.062,O=A*(f?(1-N)*.29:(1-N)*.41),L=new Ye(M+O*Math.cos(P),A*N,z+O*Math.sin(P));j<8&&S(9*k+j+1,new Ye(M,A*(N-.21),z),L,A*.006);for(let X=0;X<11;X++){b.position.copy(L),b.position.x+=(o()-.5)*1.5,b.position.z+=(o()-.5)*1.5,b.position.y+=o()*.55,b.rotation.set((o()-.5)*2,X*1.76,o()-.5);const he=A*(.19+o()*.13)*(f?1.3-N*.84:1);b.scale.set(he,he*(f?.75:1),1),b.updateMatrix();const le=k*99+j*11+X;y.setMatrixAt(le,b.matrix),g.setHex(_).multiplyScalar(.69+o()*.46+N*.31),l==="snow"&&g.lerp(new Fe(15134450),X%3===0?.47:.12),y.setColorAt(le,g)}}}}}function Ql({scene:e,skyScene:t,camera:a,renderer:s,w:r,d:o,h:l,sun:c,sunRoof:i}){const n=e.userData.__neoBounds?.topH||l||4,f=Math.max(r,o,n,8),d=t?.children.find(k=>k.isMesh&&k.geometry.type==="SphereGeometry"),u=e.children.find(k=>k.userData.reviewGround),h=u?.material,p=e.children.find(k=>k.material?.isShadowMaterial)?.material,m={value:0};let v=null,y=0,x=null;function b(){x?.dispose(),x=null}function w(){if(!v)return;const{group:k,sky:M,original:z,lights:A,grain:C,foliage:_}=v;e.remove(k),e.fog=z.fog,z.resetPaving?.(),d&&(d.material=z.sky),h&&h.color.copy(z.ground),p&&(p.opacity=z.shadow),s&&(s.toneMappingExposure=z.exposure,s.shadowMap&&(s.shadowMap.needsUpdate=!0));for(const{light:j,color:P,intensity:N}of A)j.color.copy(P),j.intensity=N;k.traverse(j=>{j.isInstancedMesh&&j.dispose(),j.material?.dispose(),j.geometry?.dispose()}),M?.dispose(),C.value.dispose(),_?.dispose(),v=null}function g(k){if(!v)return!1;const{animated:M,original:z,sky:A,sides:C}=v,_=x?.texture,j=_&&A&&!A.uniforms.strip.value;if(A&&(A.uniforms.photo.value=_||z.sky.map,A.uniforms.withPhoto.value=!!z.sky.map,A.uniforms.strip.value=!!_),a){const P=a.position,N=P.x-r/2,O=P.z-o/2,L=Math.hypot(N,P.y-n*.4,O);if(z.resetPaving&&!v.mapped&&(v.join.value=Math.min(.087,Math.abs(P.y)/(f*5.75))),s&&v.darkMap){const X=Rs.smoothstep(L/f,3,13);s.toneMappingExposure=z.exposure*(.235+.067*X)}e.fog.near=Math.max(f*.06,L-f*.89),e.fog.far=e.fog.near+v.range*Math.max(f,v.minSpan);for(const{line:X,side:he}of C)X.visible=P.y>n+9||(he?he*N:O)<Math.hypot(N,O)*.25}if(M){const P=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(k)?k:(P-y)/1e3)),y=P}return M||!!j}function S(k){if(w(),!k){x&&queueMicrotask(()=>{v||b()});return}const{weather:M="clear",night:z=!1,mapped:A=!1}=k,C=Object.hasOwn(uo,M)?uo[M]:uo.clear,_=Object.hasOwn(pn,k.season)?pn[k.season]:pn.summer,j=Hl(32873),P=(M==="rain"||M==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,N={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:s?.toneMappingExposure},O=[c,i].filter(Boolean).map(I=>({light:I,color:I.color.clone(),intensity:I.intensity})),L=c?c.position.clone().sub(c.target.position).normalize():new Ye(.5,.8,-.3).normalize(),X=new nn,he=[];X.name="site-atmosphere";const le={value:ql(j)},ie={value:new Fe(Gs(M,z))},Q=ie.value.clone();if(!A&&M!=="fog"){const I=z?M==="snow"?6385798:2635592:M==="rain"?5002847:M==="snow"?14017002:9145999;Q.lerp(new Fe(I),.89)}const ne={value:0};!A&&M!=="fog"&&d&&h?.isMeshBasicMaterial&&a&&(N.resetPaving=Kl(u,ne,le,M==="snow"));const ye={size:f,w:r,d:o,h:n,season:_,profile:C,weather:M,night:z,mapped:A,group:X,renderer:s,random:j,time:m,grain:le,haze:ie,horizon:Q,lightDir:L,join:ne},Me=d?Xl(ye):null,Ce=Me&&!z&&!A&&M!=="fog"&&M!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ws,k.season)?ws[k.season]:null;(x?.url||null)!==Ce&&(b(),Ce&&(x=Wl(Ce,globalThis.__neoLowMem||s?.capabilities?.maxTextureSize<2048)));const T=A||Ce?null:Zl(j),te=k.data?.distantBuildings?.length?M==="clear"?91:104:42;v={original:N,group:X,sky:Me,mapped:A,darkMap:z&&A,grain:le,foliage:T,lights:O,sides:he,join:ne,range:C.range,animated:P,minSpan:M==="fog"?10:A?te:17},d&&(d.material=Me),e.fog=new za(Q,0,f*C.range),s&&(s.toneMappingExposure=N.exposure*(z?.205:M==="rain"?.73:1)),v.relight=()=>{c&&L.copy(c.position).sub(c.target.position).normalize();for(const{light:I}of O)I.intensity*=z?.52:C.sunlight,I.color.lerp(new Fe(z?9418736:_.sun),z?1:.55)},v.relight(),h&&u.material.color.multiply(new Fe(z?11780828:M==="rain"?7702166:M==="cloudy"?14936303:16777215)),p&&(p.opacity*=z?.44:C.sunlight),T&&Jl(ye,he,T);const je=[];if(z){const I=Math.max(9,Math.min(35,f*.86)),J=new Ko(16766639,I*I*3.42,I*3.6,2);J.position.set(r*.72,n*1.45,-I);const se=new Ko(9812976,I*I*1.9,I*3.6,2);se.position.set(-I*1.1,n*1.55,o*.91),A&&(J.position.set(r*.76+I*.25,n*1.6,-I*.8),se.position.set(-I*.76,n*1.68,o+I*.63),J.intensity*=1.58,se.intensity*=2.12),je.push(J,se),X.add(J,se)}A&&(N.resetPaving=ml(e,s,M,z,je)),(M==="rain"||M==="snow")&&X.add($l(ye)),(M==="rain"||M==="snow")&&X.add(Yl(ye)),X.traverse(I=>{I.userData.siteBackdrop=!0,I.userData.__noGtao=!0}),e.add(X),y=performance.now(),g(0),s?.shadowMap&&(s.shadowMap.needsUpdate=!0)}return{apply:S,update:g,relight:()=>v?.relight(),get grain(){return v?.grain.value},dispose(){w(),b()}}}function ec(e,t){let a=1/0,s;for(let r=0;r<e.length;r++){const o=e.at(r-1),l=e[r],c=l[0]-o[0],i=l[1]-o[1],n=Math.hypot(c,i);if(n<3)continue;const f=-i/n,d=c/n,u=(o[0]+l[0])/2,h=(o[1]+l[1])/2,p=m=>{m<a&&(a=m,s={a:o,b:l,i:r,x:u,z:h,nx:f,nz:d,width:n})};p(200-Math.min(n,100));for(const[m,v,y,x,b]of t){if(Math.abs(u-m)>80+Math.abs(y)||Math.abs(h-v)>80+Math.abs(x))continue;const w=Math.min(1,Math.max(0,((u-m)*y+(h-v)*x)*b)),g=m+w*y-u,S=v+w*x-h,k=Math.hypot(g,S),M=(f*g+d*S)/k;k<70&&M>.45&&p(k+14*(1-M)-Math.min(20,n)*.28)}}return s}function tc(e,t){const a=[];for(const s of e){if(s.tunnel||s.bridge||s.roadClass==="path")continue;const r=s.points.map(t);for(let o=1;o<r.length;o++){const[l,c]=r[o-1],i=r[o][0]-l,n=r[o][1]-c,f=i*i+n*n;if(f>.01&&a.push([l,c,i,n,1/f]),a.length>=1200)return a}}return a}const Je=[255,255,255],Fn=[32,34,39],Ms=[102,46,145],nc=[155,203,58],Dt=[11,66,130],yt=[255,194,23],oc=[0,109,86],ho=[203,39,47],sc=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,Je,Ms,1.05,[[0,.16,Ms],[.84,.16,nc]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],Je,1.02,[[0,.1,Dt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,Je,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,oc],[.67,.26,ho]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,Fn,yt,1,[[.89,.11,yt]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,yt,Dt,1.08,[[0,.15,Dt],[.85,.15,Dt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,ho,Je,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,yt,Je,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,Dt,Je,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,Fn,yt,1,[[.86,.14,yt]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],Je,1,[[.88,.12,ho]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,Fn,yt,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,Fn,Je,1.08,[[.93,.07,yt]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],Je,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],Je,1.12,[[0,.12,yt]],"left"],["bank",/^신한은행/,[18,75,173],Je,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],Je,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],Je,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,Je,Dt,1,[[0,.085,Dt]],"center"]],ks=e=>"rgb("+e.join(",")+")";function ac(e,t){for(const[a,s,r,o,l,c,i]of sc){if(t!==a&&!(t==="store"&&a==="convenience"))continue;const n=s.exec(e);if(!n)continue;const f=e.slice(n[0].length).trim();if(!(f&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(f)))return{title:n[0],branch:f,board:r,letter:o,height:l,stripes:c,layout:i}}}function ic(e,t,a,s){const{title:r,branch:o,board:l,letter:c,stripes:i,layout:n}=t,f=(m,v,y,x,b)=>{e.fillStyle=ks(m),e.fillRect(v,y,x,b)};f(l,0,0,a,s);for(const[m,v,y]of i)f(y,0,s*m,a,s*v);const d=n==="left",u=n==="plate",h=o?.54:u?.79:.84,p=d?a*.08:o?a*.36:a*.5;u&&f(Je,.08*a,0,.84*a,s),e.textAlign=d?"left":"center",e.font="bold "+.68*s+"px sans-serif",e.fillStyle=ks(c),e.fillText(r,p,s*.51,a*h),o&&(e.font="bold "+.34*s+"px sans-serif",e.textAlign="right",e.fillText(o,a*.89,s*.54,a*.245))}function Ss(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function rc({a:e,b:t,nx:a,nz:s,height:r,levels:o,base:l=0,owner:c,shops:i,project:n},f){const d=Math.hypot(t[0]-e[0],t[1]-e[1]),u=r/o;if(!Number.isInteger(o)||o<1||!Number.isFinite(u)||u<1.8||!(d>=1))return;const h=new Map;for(const p of i){const{name:m,kind:v,floor:y=1}=p;if(!Number.isInteger(y)||y<1||y>o||typeof m!="string"||!m.trim())continue;h.has(y)||h.set(y,new Map);let x=1/0;if(n&&p.point?.every(Number.isFinite)){const[b,w]=n(p.point);x=(b-e[0])*s-(w-e[1])*a}h.get(y).set(m,{name:m,kind:v,along:x})}for(const[p,m]of h){const v=p>1,y=.86*d/m.size;let x=0;const b=[...m.values()];n&&b.sort((w,g)=>w.along-g.along||w.name.localeCompare(g.name,"ko"));for(const{name:w,kind:g}of b){const S=v?null:ac(w,g),k=v?Math.min(.95,.32*u):Math.max(.8,Math.min(1.2,S?.height??.28*u)),M=l+(v?(p-.46)*u:Math.min(u-.19-k/2,.81*u)),z=.07+.86*(x+++.5)/m.size;f.push({profile:S,owner:c,name:w,kind:g,glass:v,nx:a,nz:s,y:M,h:k,w:y*.96,x:e[0]+(t[0]-e[0])*z+a*.065,z:e[1]+(t[1]-e[1])*z+s*.065})}}}function lc(e,{profile:t,name:a,kind:s,glass:r,w:o,h:l},c,i,n,f){if(e.save(),e.translate(c,i),e.scale(n/o,f/l),t){ic(e,t,o,l),e.restore();return}const d=!r&&/pharmacy|약국/.test(s)&&o>2*l?l:0;r||(e.fillStyle=Ss(s),e.fillRect(0,0,o,l),e.fillStyle="#ffffff25",e.fillRect(0,0,o,.06*l),d&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,d,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=Ss(s),e.fillText("약",d/2,l/2)));const u=(o-d)*.89,h=(o+d)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(a,h,l/2,u)),e.fillText(a,h,l/2,u),e.restore()}const _n=()=>{};function cc(e,t){if(!globalThis.document||!t?.length)return _n;const a=[];for(const b of t)b.shops?.length&&rc(b,a);if(!a.length)return _n;const s=document.createElement("canvas"),r=Math.ceil(Math.sqrt(a.length/6)),o=Math.ceil(a.length/r),l=Math.min(768,Math.floor(2048/r)),c=Math.min(128,Math.floor(2048/o));if(c<10)return _n;s.width=r*l,s.height=o*c;const i=s.getContext("2d");if(!i)return _n;i.textAlign="center",i.textBaseline="middle";const n=[],f=[],d=[];a.forEach((b,w)=>{const{x:g,y:S,z:k,nx:M,nz:z,w:A,h:C}=b,_=w%r*l+3,j=Math.floor(w/r)*c+3;lc(i,b,_,j,l-6,c-6);for(const[N,O]of[[0,0],[1,0],[1,1],[0,1]]){const L=(N-.5)*A;n.push(g+z*L,S+(O-.5)*C,k-M*L),f.push((_+(e.scale.x<0?1-N:N)*(l-6))/s.width,1-(j+(1-O)*(c-6))/s.height)}const P=w*4;d.push(P,P+1,P+2,P,P+2,P+3)});const u=new kt;u.setAttribute("position",new Ze(n,3)),u.setAttribute("uv",new Ze(f,2)),u.setIndex(d);const h=new qn(s);h.colorSpace=vn,h.anisotropy=4;const p=new To({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new gt(u,p);m.name="지도 상호 · 간판과 유리 글자",m.userData.siteBackdrop=m.userData.__noGtao=!0,e.add(m);let v=!1;function y(){if(v)return;let b=0;const w=u.index;for(let g=0;g<a.length;g++)a[g].owner?.mesh?.visible!==!1&&(w.array.set(d.slice(g*6,g*6+6),b),b+=6);w.needsUpdate=!0,u.setDrawRange(0,b),m.visible=b>0}y();function x(){v||(v=!0,e.remove(m),u.dispose(),p.dispose(),h.dispose())}return x.sync=y,x}function fc(e,t,a){if(e.length!==4||![3,4,5,9,10,11].includes(t))return null;const s=(i,n)=>Math.hypot(i[0]-n[0],i[1]-n[1]),r=e.map((i,n)=>s(i,e[(n+1)%4]));if(Math.min(...r)<3)return null;for(let i=0;i<4;i++){const[n,f]=e[i],d=e[(i+1)%4],u=e[(i+3)%4];if(Math.abs((d[0]-n)*(u[0]-n)+(d[1]-f)*(u[1]-f))>.08*r[i]*r[(i+3)%4])return null}const o=r[0]<r[1]?0:1,l=t===3?1.65:t===9?2.5:t===10?1.35:t===11?2.25:2.8,c=t===3?.21:t===9?.24:t===10?.15:t===11?.14:.075;return{i:o,rise:Math.min(l,a*(t>=9?.3:.28),r[o]*c)}}function zs(e,t,a){let s=!1;for(let r=0,o=e.length-1;r<e.length;o=r++){const[l,c]=e[r],[i,n]=e[o];c>a!=n>a&&t<(i-l)*(a-c)/(n-c)+l&&(s=!s)}return s}function uc({points:e,holes:t=[]},a){let s=1/0,r=-1/0,o=1/0,l=-1/0;for(const[w,g]of e)s=Math.min(s,w),r=Math.max(r,w),o=Math.min(o,g),l=Math.max(l,g);let c=0,i=0,n=0,f=0,d=0,u=0,h=0,p=0,m=0,v=0,y=0,x=0,b;for(let w=1;w<8;w++)for(let g=1;g<8;g++){const S=s+(r-s)*w/8,k=o+(l-o)*g/8;if(!zs(e,S,k)||t.some(j=>zs(j,S,k)))continue;d++;const M=w>=3&&w<=5&&g>=3&&g<=5;M&&u++;const z=a(S,k);if(!z)continue;const[A,C,_]=z;if(!(Math.max(A,C,_)<38)){if(C>A*1.2&&C>_*1.2){M&&h++,p++,m+=A,v+=C,y+=_,x+=A*A+C*C+_*_,ArrayBuffer.isView(z)&&(b??=new Map,b.has(z.buffer)||b.set(z.buffer,new Set),b.get(z.buffer).add(z.byteOffset));continue}i+=A,n+=C,f+=_,c++}}if(p>=16&&p>=.82*d&&u>=4&&h>=.75*u&&(!b||[...b.values()].some(w=>w.size>=12))){const w=m/p,g=v/p,S=y/p;if(x/p-w*w-g*g-S*S<=432)return new Fe().setRGB(w/255,g/255,S/255,"srgb")}return c<5?null:new Fe().setRGB(i/(255*c),n/(255*c),f/(255*c),"srgb")}function Cs(e){if(!e)return null;try{return dc(e)}catch{return null}}function dc({texture:e,west:t,east:a,north:s,south:r}){const o=document.createElement("canvas");o.width=o.height=512;const l=o.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const c=l.getImageData(0,0,512,512).data;return o.width=o.height=0,(i,n)=>{const f=Math.floor((i-t)*512/(a-t)),d=Math.floor((s-n)*512/(s-r)),u=(f+d*512)*4;return f>=0&&f<512&&d>=0&&d<512&&c[u+3]===255?c.subarray(u,u+3):null}}function hc(e,t){let a;if(t){const s=Cs(t.near),r=Cs(t.far);(s||r)&&(a=(o,l)=>s?.(o,l)??r?.(o,l))}for(const s of e){if(s.far)continue;const r=s.mesh.geometry.attributes.color;for(const o of s.parts){if(!o.roof)continue;const{block:l,end:c,original:i}=o.roof,n=a&&uc(l,a),f=n?i.clone().lerp(n,.87):i;for(let d=o.start;d<c;d++)r.setXYZ(d,f.r,f.g,f.b)}r.needsUpdate=!0}}function pc(e,t,a,s,r,o,l){const c=r-a,i=l-s;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=c*p-i*h;if(Math.abs(m)>1e-8){const v=((n-a)*p-(f-s)*h)/m;if(v>0&&v<1&&1.2+v*(o-1.2)<t+.25){const y=((n-a)*i-(f-s)*c)/m;if(y>=0&&y<=1)return!0}}n=d,f=u}return!1}function As({mesh:e,parts:t},a,s,r,o,l){let c=!1,i=0;for(const u of t){const h=l||!a.some(([p,m])=>u.rings.some(v=>pc(v,u.H,p,m,s,r,o)));h&&i++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=i>0,!i)return!0;const n=e.geometry;if(i===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new tn(h,1).setUsage(_a))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const js=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function mc(e){const t=new Map,a=[];function s(r,o,l){const c=r,i=o==="ipark2021";if(t.has(c))return t.get(c);const n=document.createElement("canvas"),f=o==="raemian2021"?384:128;n.width=i?f:512,n.height=i?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),i&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const h=new qn(n);h.colorSpace=vn,h.anisotropy=4;const p=new To({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),js.has(o)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const v=o==="ipark2021"?500/m.naturalWidth:1.14,y=m.naturalWidth*v,x=m.naturalHeight*v;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-y/2,-x/2,y,x),i){const b=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>b,p.onBeforeCompile=w=>{w.fragmentShader=w.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+b)},p.needsUpdate=!0}p.userData.mark=o,h.needsUpdate=!0,e?.()},m.src=js.get(o),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(r,o,l,c,i,n,f,d,u){if(!globalThis.document||!l)return;const h=Math.hypot(n,f);if(Wn(h)<6)return;const p=u?.mark,m=s(l,p,u?.inverse);if(!m)return;const v=p==="ipark2021"?4:p==="raemian2021"?.75:.25,y=.5+(u?.stripe??.24)*.5,x=d*(u?.signHeight??.78),b=Math.min(h*(2-2*y-.09),v===4?2.3:p?7.6:9.6,(d-x-.55)*2/v);if(b<=0)return;const w=new gt(new Zt(b,b*v),m);w.name="단지 외벽 · "+l,w.userData.siteBackdrop=w.userData.__noGtao=!0,w.position.set(c+n*y-f*.07/h,x+(o.base||0),i+f*y+n*.07/h),w.rotation.y=-Math.atan2(f,n),w.scale.x=-1,a.push({owner:o,mesh:w}),r.add(w)},show(r){for(const{mesh:o,owner:l}of a)o.visible=l.mesh.visible;for(const o of t.values())o.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const gc=900,In=.72,Ps=12;function xc(e){const t=e.length,a=e.map(([c,i],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-c,d-i);return{x:c,z:i,l:u,dx:(f-c)/u,dz:(d-i)/u}});let s=1/0,r=1;const o=[];for(let c=0;c<t;c++){const i=a.at(c-1),n=a[c],f=1+i.dx*n.dx+i.dz*n.dz;if(f<.22)return null;const d=(i.dz+n.dz)/f,u=-(i.dx+n.dx)/f;r=Math.max(r,Math.hypot(d,u)),o.push([d,u]);for(const h of a){if(h===i||h===n)continue;const p=n.x-h.x,m=n.z-h.z,v=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));s=Math.min(s,Math.hypot(p-v*h.dx,m-v*h.dz))}}const l=Math.min(.26,.41*s/r);return l>=.075?{edges:a,inner:o.map(([c,i],n)=>[a[n].x+l*c,a[n].z+l*i])}:null}function vc(e){const t=e.reduce((l,c)=>l+c.x,0)/e.length,a=e.reduce((l,c)=>l+c.z,0)/e.length;let s=null,r=-1/0;function o(l,c){let i=!1,n=1/0;for(const d of e){const u=l-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(i=!i)}const f=Math.min(n,6)-.06*Math.hypot(l-t,c-a);i&&n>4.16&&f>r+1e-6&&(r=f,s=[l,c])}o(t,a);for(const l of e)l.l>7&&o(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return s}function bc({ring:e,H:t,U:a,V:s,shell:r,roof:o,quad:l,budget:c}){const i=e.length,n=2*i;if(i>36||n>c)return null;const f=xc(e);if(!f)return null;const{inner:d,edges:u}=f,h=o.clone().multiplyScalar(.52),p=r.clone().multiplyScalar(1.09),m=([M,z])=>{const A=M-e[0][0],C=z-e[0][1];return[M,t+In,z,(A*a+C*s)/4,(-A*s+C*a)/4,-1]},v=([M,z],A)=>[M,t+A,z];for(let M=0,z=i-1;M<i;z=M++)l(m(e[z]),m(e[M]),m(d[M]),m(d[z]),p),l(v(d[M],0),v(d[z],0),v(d[z],In),v(d[M],In),h);const y={rise:In,quads:n};if(t<24||c-n<Ps)return y;const x=vc(u);if(!x)return y;const b=(M,z,A,C=!1)=>[x[0]+M*a-z*s,t+A,x[1]+M*s+z*a,M/3,z/3,C?-1:0],w=(M,z,A=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,_])=>b(C*(2.45+z),_*(1.65+z),M,A)),g=w(.035,0),S=w(1.93,0),k=w(2.12,.09);l(...w(.035,.29),h);for(let M=0,z=3;M<4;z=M++)l(g[z],g[M],S[M],S[z],r),l(S[z],S[M],k[M],k[z],h);l(...w(2.12,.09,!0),p);for(const M of[-1.68,1.68])l(b(-1.5,M,.93),b(-.1,M,.93),b(-.1,M,1.52),b(-1.5,M,1.52),h);return y.quads+=Ps,y}const ha=new Set(["trunk","primary","secondary","tertiary"]),yc=new Set(["minor","residential","unclassified","service"]),wc=new Set(["minor","residential","unclassified"]),Mc=new Set(["trunk","primary","secondary","tertiary","minor","residential","unclassified","service","track"]),kc=new Set(["school","university","college","kindergarten","civic","government","public"]),Sc=/(?:학교|초등|중학|고등|유치원|어린이집|면사무소|읍사무소|행정복지|주민센터|군청|시청|마을회관|경로당|보건)/,$n=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Mt=e=>!!e&&e!=="no"&&e!=="0",Yn=e=>Mt(e.bridge)||Mt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function zc(e){const t=ha.has(e.roadClass)&&e.roadClass!=="trunk"||e.roadClass==="trunk"&&!Mt(e.motorroad);return(t||yc.has(e.roadClass))&&!Mt(e.ramp)&&!Mt(e.motorroad)&&!Yn(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Fs(e){return!e?.roadClass||Mt(e.ramp)||Mt(e.motorroad)||Yn(e)||!(Number.isFinite(e.width)&&e.width>=5.5&&e.width<=40)||!ha.has(e.roadClass)&&!wc.has(e.roadClass)?!1:Js(e).centerline}function Cc(e){return Mc.has(e?.roadClass)&&!Mt(e.ramp)&&!Mt(e.motorroad)&&!Yn(e)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40}function Ac(e,t){const a=e?.points;if(![1,2,3].includes(e?.kind)||Yn(e)||!Array.isArray(a)||a.length<2||a.length>48||!a.every($n))return;const s=a.map(t),[r,o]=s[0],[l,c]=s.at(-1),i=Math.hypot(l-r,c-o);if(!Number.isFinite(i)||i<2||i>74)return;const n=(l-r)/i,f=(c-o)/i;let d=0;for(const[u,h]of s){const p=(u-r)*n+(h-o)*f;if(p<d-.06||Math.abs((u-r)*f-(h-o)*n)>.62)return;d=p}return{x:r,z:o,dx:n,dz:f,length:i,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ro(e,t,a=zc){const s=[];for(const r of e.roads){if(!r||!a(r)||!Array.isArray(r.points)||r.points.length<2)continue;if(s.length+r.points.length>6144)return[];if(!r.points.every($n))continue;const o=r.points.map(t),l=r.width/2,c=Ys(o,l+.45),i=[];let n=0;for(let f=1;f<o.length;f++){const[d,u]=o[f-1],[h,p]=o[f],m=Math.hypot(h-d,p-u);if(!Number.isFinite(m)||m<.01)continue;const v=(h-d)/m,y=(p-u)/m,x={x:d,z:u,dx:v,dz:y,len:m,start:n,r:l,line:r,edges:i,p:c[f-1],q:c[f]};i.push(x),s.push(x),n+=m}}return s}function jc(e,t){const a=[];for(const s of t){const r=s.dz*e.dx-s.dx*e.dz;if(Math.abs(r)<.86)continue;const o=e.x-s.x,l=e.z-s.z,c=(l*e.dx-o*e.dz)/r;if(c<-.001||c>s.len+.001)continue;const i=(l*s.dx-o*s.dz)/r,n=i*Math.abs(r),f=(e.length-i)*Math.abs(r);if(Math.min(n,f)<s.r*.48)continue;const d=s.start+Math.max(0,Math.min(c,s.len));if(a.some(m=>m.e.line===s.line&&Math.abs(m.at-d)<.01))continue;if(a.length>=4)return[];const u=s.r-.42,h=-Math.min(u,(r>0?n:f)-.12),p=Math.min(u,(r>0?f:n)-.12);p-h<2||a.push({e:s,at:d,s:i,lo:h,hi:p,skew:(s.dx*e.dx+s.dz*e.dz)/r})}return a.sort((s,r)=>s.s-r.s),a.some((s,r)=>r&&s.s-a[r-1].s<s.e.r+a[r-1].e.r-.1)?[]:a}function pa(e,{e:t,at:a,lo:s,hi:r,skew:o},l,c,i){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((r-s)/.92)),u=(r-s)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,v=-1/0;for(let y=0;y<d;y++){const x=s+y*u+h,b=s+(y+1)*u-h,w=a+(x+b)*o*.5,g=e.kind===1?(b-x)*o*.5:0;for(const[S,k]of f){const M=w+S,z=w+k,A=M-Math.abs(g),C=z+Math.abs(g);if(m=Math.min(m,A),v=Math.max(v,C),A<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const _ of t.edges){if(_.start>=C)break;if(_.start+_.len<=A)continue;if(_.dx*t.dx+_.dz*t.dz<.955||p.length>=i)return;const j=(N,O)=>{const L=Math.min(1,Math.max(0,(N-_.start)/_.len)),X=(_.p?.[0]??_.dz)*(1-L)+(_.q?.[0]??_.dz)*L,he=(_.p?.[1]??-_.dx)*(1-L)+(_.q?.[1]??-_.dx)*L;return[_.x+_.dx*_.len*L+O*X,.132,_.z+_.dz*_.len*L+O*he]},P=[j(M+g,b),j(M-g,x),j(z-g,x),j(z+g,b)];if(![0,2].some(N=>P.every(O=>O[N]>(N===0?l:c)/2+.35)||P.every(O=>O[N]<-(N===0?l:c)/2-.35)))return;p.push(P)}}}return p.length?{pieces:p,start:m,end:v}:null}function po(e,t,a){const s=Math.max(0,Math.min(e.len,(t-e.x)*e.dx+(a-e.z)*e.dz));return(e.x+e.dx*s-t)**2+(e.z+e.dz*s-a)**2}function _s(e,t){if(!Array.isArray(e)||e.length<3||!e.every($n))return null;let a=0,s=0;for(const r of e){const[o,l]=t(r);a+=o,s+=l}return[a/e.length,s/e.length]}function Pc(e,t,a,s,r,o,l,c,i){const n=Ro(e,t,Fs);if(!n.length||l.length>=c)return;const f=Ro(e,t,Cc),d=new Map;for(const x of n)d.has(x.line)||d.set(x.line,{line:x.line,edges:x.edges,total:x.edges.at(-1).start+x.edges.at(-1).len});const u=[...d.values()];function h(x,b,w){if(l.length>=c||b<2.4||b>x.total-2.4)return!1;const g=r.get(x.line)||[];if(g.some(([ie,Q])=>b>ie-w&&b<Q+w))return!1;const S=x.edges.find(ie=>b>=ie.start&&b<=ie.start+ie.len);if(!S||S.r<2.75)return!1;const k=b-S.start,M=S.x+S.dx*k,z=S.z+S.dz*k;if(i.some(ie=>{const Q=Math.hypot(ie[0]-M,ie[1]-z),ne=ie.length>=4?Math.abs(ie[2]*S.dx+ie[3]*S.dz)>.7:!0;return Q<(ne?10.5:4.8)}))return!1;const A=-S.dz,C=S.dx,_=S.r+1.2,j=M-A*_,P=z-C*_,N=M+A*_,O=z+C*_;if(Ln([j,P],[N,O],a/2+.45,s/2+.45))return!1;for(const ie of f){if(ie.line===x.line)continue;const Q=(ie.r+1.05)**2;if(po(ie,M,z)<Q||po(ie,M-A*(S.r*.7),z-C*(S.r*.7))<Q||po(ie,M+A*(S.r*.7),z+C*(S.r*.7))<Q)return!1}const L={x:j,z:P,dx:A,dz:C,length:_*2,kind:2,half:1.65},X=S.r-.42;if(X*2<2)return!1;const he={e:S,at:b,s:_,lo:-X,hi:X,skew:0},le=pa(L,he,a,s,c-l.length);return!le||g.some(([ie,Q])=>ie<le.end+.1&&Q>le.start-.1)?!1:(g.push([le.start-.1,le.end+.1]),r.set(x.line,g),i.push([M,z,S.dx,S.dz]),o&&Hs(o,L,he),l.push(...le.pieces),!0)}function p(x,b,w){let g=1/0,S=0;for(const k of x.edges){const M=Math.max(0,Math.min(k.len,(b-k.x)*k.dx+(w-k.z)*k.dz)),z=(k.x+k.dx*M-b)**2+(k.z+k.dz*M-w)**2;z<g&&(g=z,S=k.start+M)}return{dist:Math.sqrt(g),station:S}}const m=[];for(const x of[...e.buildings||[],...e.extra||[]]){if(!kc.has(x?.building))continue;const b=_s(x.points,t);b&&m.push(b)}for(const x of e.places||[])$n(x?.point)&&(x.kind==="civic"||Sc.test(String(x.name||"")))&&m.push(t(x.point));m.sort((x,b)=>x[0]*x[0]+x[1]*x[1]-b[0]*b[0]-b[1]*b[1]);for(const[x,b]of m){if(l.length>=c)break;let w=null,g=null;for(const S of u){const k=p(S,x,b);k.dist<=48&&(!g||k.dist<g.dist)&&(w=S,g=k)}if(w){for(const S of[0,-5.5,5.5,-11,11])if(h(w,g.station+S,26))break}}const v=[];for(const x of u)for(const b of x.edges)for(const w of f){if(w.line===x.line||!Fs(w.line))continue;const g=b.dx*w.dz-b.dz*w.dx,S=Math.abs(g);if(S<.34)continue;const k=w.x-b.x,M=w.z-b.z,z=(k*w.dz-M*w.dx)/g,A=(k*b.dz-M*b.dx)/g;if(z<-w.r*.85||z>b.len+w.r*.85||A<-b.r*.85||A>w.len+b.r*.85)continue;const C=b.start+Math.max(0,Math.min(b.len,z)),_=b.x+b.dx*Math.max(0,Math.min(b.len,z)),j=b.z+b.dz*Math.max(0,Math.min(b.len,z));if(v.some(L=>L.chain===x&&Math.abs(L.at-C)<22))continue;const P=Math.abs(b.dx*w.dx+b.dz*w.dz),N=(w.r+b.r*P)/S+3.4,O=b.r>=4.25&&w.r>=3.75&&C>N+8&&x.total-C>N+8&&A>b.r+8&&w.len-A>b.r+8;v.push({chain:x,at:C,ix:_,iz:j,setback:N,fourWay:O,d2:_*_+j*j})}v.sort((x,b)=>x.d2-b.d2);for(const x of v){if(l.length>=c)break;const b=[x.at-x.setback,x.at+x.setback].map(g=>{const S=x.chain.edges.find(z=>g>=z.start&&g<=z.start+z.len),k=S?S.x+S.dx*(g-S.start):x.ix,M=S?S.z+S.dz*(g-S.start):x.iz;return{st:g,d2:k*k+M*M}}).sort((g,S)=>g.d2-S.d2);let w=0;for(const{st:g}of b)if(h(x.chain,g,24)&&(w++,!x.fourWay||w>=2))break}const y=[];for(const x of e.buildings||[]){if(!x||x.industrial)continue;const b=_s(x.points,t);b&&u.some(w=>p(w,b[0],b[1]).dist<=45)&&y.push(b)}if(y.length>=5){const x=new Uint8Array(y.length),b=[];for(let w=0;w<y.length;w++){if(x[w])continue;const g=[y[w]];x[w]=1;for(let S=w+1;S<y.length;S++)!x[S]&&Math.hypot(y[S][0]-y[w][0],y[S][1]-y[w][1])<=38&&(x[S]=1,g.push(y[S]));if(g.length>=5){const S=g.reduce((M,z)=>M+z[0],0)/g.length,k=g.reduce((M,z)=>M+z[1],0)/g.length;b.push([S,k])}}b.sort((w,g)=>w[0]*w[0]+w[1]*w[1]-g[0]*g[0]-g[1]*g[1]);for(const[w,g]of b){if(l.length>=c)break;let S=null,k=null;for(const M of u){const z=p(M,w,g);z.dist<=45&&(!k||z.dist<k.dist)&&(S=M,k=z)}if(S){for(const M of[0,-6,6,-12,12])if(h(S,k.station+M,38))break}}}}function Fc(e,t,a,s,r=new Map,o){if(!e?.roads?.length)return[];const l=globalThis.window?.__neoMemTier?176:416,c=[],i=new Map,n=[];if(Array.isArray(e.crossings)&&e.crossings.length){const f=Ro(e,t);if(f.length){let d=18e4;const u=e.crossings.slice(0,192).map(h=>Ac(h,t)).filter(Boolean);u.sort((h,p)=>p.kind-h.kind||h.x*h.x+h.z*h.z-p.x*p.x-p.z*p.z);for(const h of u){if((d-=f.length)<0||c.length>=l)break;if(!Ln([h.x,h.z],[h.x+h.dx*h.length,h.z+h.dz*h.length],a/2+.35,s/2+.35))for(const p of jc(h,f)){const m=p.e.line,v=i.get(m)||[];if((d-=p.e.edges.length*(h.kind===1?2:Math.ceil(p.e.r*2.3)*(h.kind===3?2:1)))<0)break;const y=pa(h,p,a,s,l-c.length);if(!y||v.some(([b,w])=>b<y.end+.1&&w>y.start-.1))continue;v.push([y.start-.1,y.end+.1]),i.set(m,v);const x=p.at-p.e.start;n.push([p.e.x+p.e.dx*x,p.e.z+p.e.dz*x,p.e.dx,p.e.dz]),o&&Hs(o,h,p),c.push(...y.pieces)}}}}Pc(e,t,a,s,i,o,c,l,n);for(const[f,d]of i)r.set(f,[...r.get(f)||[],...d].sort((u,h)=>u[0]-h[0]));return c}const _c=new Fe(5398890),Ic=new Fe(12502728),mo=new Fe(3752776),Dn=.12,Kt=.24,En=.31;function Dc(e,t,a,s,r,o=_c){const l=[];for(const[u,h]of e){const p=l.at(-1);if(!p){l.push({x:u,z:h,along:0});continue}const m=u-p.x,v=h-p.z,y=Math.hypot(m,v);y<.01||(p.n=[v/y,-m/y],l.push({x:u,z:h,along:p.along+y}))}if(l.length<2)return;const c=l.at(-1).along,i=Math.min(1.5,c/3),n=[],f=[],d=t+.45;for(let u=0;u<l.length;u++){const h=l[u],p=l[u-1]?.n||h.n,m=h.n||p,v=p[0]*m[0]+p[1]*m[1];h.nx=v<-.5?m[0]:(p[0]+m[0])/(1+v),h.nz=v<-.5?m[1]:(p[1]+m[1])/(1+v),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}r.push({pts:n.concat(f.reverse()),H:Kt});for(let u=1;u<l.length;u++){const h=l[u-1],p=l[u],m=p.along-h.along,v=(x,b,w,g=0,S=0)=>{const k=(x-h.along)/m,M=Math.max(0,Math.min(1,x/i,(c-x)/i));return[h.x+(p.x-h.x)*k+b*(h.nx+(p.nx-h.nx)*k),w===0?0:Dn+(w-Dn)*M,h.z+(p.z-h.z)*k+b*(h.nz+(p.nz-h.nz)*k),b,x,g,S]},y=x=>s(v(x,-d,Dn),v(x,d,Dn),v(x,d,0),v(x,-d,0),mo);u===1&&y(0),u===l.length-1&&y(c);for(const[x,b,w]of $s(a,h.along,m)){let g=h.along+x*m;const S=h.along+b*m;for(const k of[i,c-i,S])if(!(k<=g||k>S)){s(v(g,t,Kt,t,w),v(g,-t,Kt,t,w),v(k,-t,Kt,t,w),v(k,t,Kt,t,w),o);for(const M of[-1,1]){const z=(A,C,_,j,P)=>s(v(g,A*M,C),v(k,A*M,C),v(k,_*M,j),v(g,_*M,j),P);z(t,Kt,t+.12,En,mo),z(t+.12,En,d,En,Ic),z(d,En,d,0,mo)}g=k}}}}const Ec=`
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
      if(v>curbH&&v<topH-.03&&post>.018&&rail>.02&&meshCell.x>.11&&meshCell.y>.055&&pixel<.09)discard;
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
`;function Uc(){const e=new Ut({side:en}),t={value:0},a={value:0};return e.customProgramCacheKey=()=>"site-street-edge-6",e.userData.weather=s=>{t.value=+(s==="rain"),a.value=+(s==="snow")},e.onBeforeCompile=s=>{Object.assign(s.uniforms,{edgeRain:t,edgeSnow:a}),s.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
`+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
edgeUV=edge;edgePos=position;`),s.fragmentShader=`
      varying vec4 edgeUV; varying vec3 edgePos;
      uniform float edgeRain,edgeSnow;
      float edgeHash(vec2 a){
        vec3 p=fract(a.xyx*.1031);
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
    `+s.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
`+Ec)},e}function Bc(e,t,a){if(!e.length)return null;const s=[],r=[];let o=0,l=0;function c(u,h,p){for(const m of[u,h,p])s.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function i(u,h,p,m){c(u,h,p),c(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,height:v,agri:y,residential:x,dropA:b,dropB:w,side:g,normalA:S,normalB:k,bands:M,backLimit:z}of e){let ye=function(I,J,se,be,we,K){const me=V=>[[-se,be],[-se,we],[se,we],[se,be]].map(([E,Y])=>{const R=ne(V,E,Y);return R[6]=K,R}),U=me(I),D=me(J);for(let V=0;V<4;V++){const E=(V+1)%4;i(U[V],U[E],D[E],D[V])}i(...U),i(...D.reverse())},je=function(I){X?X!==2&&i(...I):(i(I[0],I[1],I[3],I[6]),c(I[1],I[2],I[3]),i(I[3],I[4],I[5],I[6]))};const[A,C]=t(u),[_,j]=t(h),P=Math.hypot(_-A,j-C),N=(_-A)/P,O=(j-C)/P,L=p*.5,X={walk:0,wall:1,fence:2,hedge:3,block:4,retaining:4,guardrail:7}[m],he=X===2?y?-(v??1.5):v??1.31:L,le=I=>{if(!I)return[-O,N];const J=t(I);return[J[0]-n[0],J[1]-n[1]]},ie=le(S),Q=le(k),ne=(I,J,se)=>{const be=I/P,we=ie[0]*(1-be)+Q[0]*be,K=ie[1]*(1-be)+Q[1]*be;return[A+N*I+we*J,se,C+O*I+K*J,I,X?se:J*g,he,X]};if(X?l+=P:o+=P,m==="guardrail"){ye(0,P,.06,.45,.77,7);for(let I=.15;I<P;I+=3)ye(I-.065,I+.065,.055,0,.83,7);continue}if(m==="block"||m==="retaining"){const I=v??(m==="block"?1.18:1.8);if(ye(0,P,.105,0,I,4),ye(0,P,.125,I,I+.06,6),m==="block"&&I>=1.3&&P>=2.4){const J=Math.max(1,Math.round(P/3.2));for(let se=0;se<=J;se++){const be=.18+(P-.36)*se/J;ye(be-.16,be+.16,.16,0,I+.12,5),ye(be-.19,be+.19,.19,I+.12,I+.18,6)}}continue}if(x){const I=m==="hedge",J=v!=null?v-.085:I?1.1:m==="wall"?1.44:1.03;if(ye(0,P,I?.23:.135,0,J,4),ye(0,P,I?.27:.175,J,J+.085,6),v==null&&P>=.5){const se=Math.max(1,Math.round((P-.5)/4.2));for(let be=0;be<=se;be++){const we=.25+(P-.5)*be/se;if(be&&P<1.05)break;ye(we-.206,we+.206,.206,0,J+.24,5),ye(we-.245,we+.245,.245,J+.24,J+.34,6)}}if(!I)continue}const Me=M?.length?Bi(M,P):null,Ce=I=>{const J=m==="hedge",se=m==="fence",be=Math.min(1,b?I:1,w?P-I:1);if(!X){const D=Me?.depth(I)??0,V=z??L,E=Math.min(be,1-D),Y=.126+.144*E,R=[ne(I,(-L-.15)*g,.06),ne(I,(-L-.15)*g,Y-.022),ne(I,(-L-.127)*g,Y),ne(I,(-L-.025)*g,Y),ne(I,-L*g,.126+.124*E),ne(I,V*g,.126+.124*be),ne(I,V*g,.06)];if(D)for(const Z of R)Z[6]=-D;return R}const we=J?(x?1.49:.94)+.055*Math.sin((A+C+I)*1.7):v??1.31,K=J?(x?.22:L)*(.81+.07*Math.sin(A+3*I+C)):L;if(se)return[ne(I,0,0),ne(I,0,we)];const me=x?1.185:0,U=x?.2:L;return[ne(I,-U,me),ne(I,-K,we),ne(I,K,we),ne(I,U,me)]},T=[0];if(m==="hedge")for(let I=1.6;I<P-.25;I+=1.6)T.push(I);if(!X){const I=Math.min(1,P/2);b&&T.push(I),w&&P-I>T.at(-1)&&T.push(P-I)}if(Me){T.push(...Me.rows),T.sort((I,J)=>I-J);for(let I=T.length-1;I>0;I--)T[I]-T[I-1]<.001&&T.splice(I,1)}T.push(P);let te=Ce(0);S||je(te);for(const I of T.slice(1)){const J=Ce(I);for(let se=1;se<J.length;se++)i(te[se-1],te[se],J[se],J[se-1]);te=J}k||je(te)}const f=new kt;f.setAttribute("position",new Ze(s,3)),f.setAttribute("edge",new Ze(r,4)),a?Uo(f,a):f.computeVertexNormals();const d=new gt(f,Uc());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:o,boundaryMetres:l}),d.receiveShadow=!0,d}const At=.06,Is={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Rc={beach:At+.001,estate:At-.02,field:At-.002,grass:At,park:At+.002,wood:At+.004,water:At+.006};function Hn([e,t],a){let s=!1;for(let r=0,o=a.length-1;r<a.length;o=r++){const[l,c]=a[o],[i,n]=a[r];c>t!=n>t&&e<l+(i-l)*(t-c)/(n-c)&&(s=!s)}return s}function Yt([e,t],a,s,r=!0){for(let o=r?0:1,l=r?a.length-1:0;o<a.length;l=o++){const[c,i]=a[l],n=a[o][0]-c,f=a[o][1]-i,d=Math.max(0,Math.min(1,((e-c)*n+(t-i)*f)/(n*n+f*f||1)));if((e-c-n*d)**2+(t-i-f*d)**2<s*s)return!0}return!1}function go(e,{points:t,holes:a},s){return Yt(e,t,s)||Hn(e,t)&&!a?.some(r=>r?.length>=3&&Hn(e,r)&&!Yt(e,r,s))}function xo(e,t,a,s,r,o){if(!a.length)return;const l=new kt;l.setAttribute("position",new Ze(a,3)),l.setAttribute("color",new Ze(s,3)),l.computeVertexNormals();const c=new Es({vertexColors:!0,roughness:r,side:en}),i=new gt(l,c);i.name=t,i.userData.siteBackdrop=i.userData.__noGtao=!0,i.receiveShadow=!0,e.add(i)}function Tc(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const a=t.map(r=>wn(r,o=>o,2048)?.rings).filter(Boolean);if(a.length<2||a.flat(2).length>4096)return t;const s=r=>Math.round(r*1e6)/1e6;try{return Ts.union(...a.map(r=>r.map(o=>o.map(([l,c])=>[s(l),s(c)])))).map(([r,...o])=>({kind:"park",points:r,holes:o}))}catch{return t}}function Lc(e,t,a,s){const{rings:r}=e;if(!Vo(r[0],a,s,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const o=a/2+.4,l=s/2+.4;try{return Ts.difference(r,[[[-o,-l],[o,-l],[o,l],[-o,l]]]).map(([i,...n])=>wn({points:i,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const jt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Nc(e,t,a=!1){const s=e.points.map(f=>f[0]),r=e.points.map(f=>f[1]),o=a&&e.kind==="wood"?6.5:9,l=o*.22,c=Math.max(...s),i=Math.max(...r),n=[];for(let f=Math.floor(Math.min(...s)/o)*o;f<=c;f+=o)for(let d=Math.floor(Math.min(...r)/o)*o;d<=i;d+=o){const u=Math.round(f*487+d),h=[f+jt(u)*2*l-l,d+jt(u+1)*2*l-l];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?n.push({seed:u,p:h,d:(h[0]-t[0])**2+(h[1]-t[1])**2}):yield{seed:u,p:h}}if(e.kind==="wood")yield*n.sort((f,d)=>jt(f.seed+31)-jt(d.seed+31));else if(e.kind==="estate"){for(const f of n)f.rank=Math.sqrt(f.d)+jt(f.seed+15)*83;yield*n.sort((f,d)=>f.rank-d.rank)}else yield*n.sort((f,d)=>f.d-d.d)}function Vc({data:e,edges:t=[],bearing:a=0,offset:s=[0,0],w:r,d:o,shore:l,level:c,continuous:i=!1}){const n=new nn;n.name="현장 수면·녹지",n.userData.siteBackdrop=!0;const f=(e.forestLots||[]).filter(T=>T?.points?.length);if(!e?.land?.length&&!e?.estates?.length&&!f.length)return n;const d=T=>Rt(T,a,s),u=[],h=[],p=[],m=[],v=[],y=[],x=[],b=[],w=[],g=[],S=a*Math.PI/180,k=Math.cos(S),M=Math.sin(S),z=[],A=(e.full?.land||e.land||[]).filter(T=>T.kind==="water"&&T.points?.length),C=Tc(e.land||[]).sort((T,te)=>Ve(T,s,!0)-Ve(te,s,!0)),_=(e.estates||[]).filter(T=>T.points.length<=512).sort((T,te)=>Ve(T,s,!0)-Ve(te,s,!0)).slice(0,20).map(T=>({...T,kind:"estate"}));for(const T of[...C,...(e.land||[]).filter(te=>te.kind!=="park"),..._]){if(l&&T.kind==="beach"||!Object.hasOwn(Is,T.kind)||!T.points?.length)continue;const te=wn(T,d,2048);if(!te)continue;const je=T.kind==="water"&&T.ocean===!0,I=Lc(te,je?"ocean":T.kind,r,o);if(je&&y.push(T),i&&T.kind==="wood"&&e.coverGrid?.some(we=>T.points.every(([K,me])=>K>=we.west-.01&&K<=we.east+.01&&me>=we.south-.01&&me<=we.north+.01))){I.length&&z.push(T);continue}if(!I.length)continue;const J=T.kind==="water",se=new Fe(Is[T.kind]),be=Rc[T.kind];for(const{rings:we,faces:K}of I){const me=we.flat();for(const[U,D,V]of K)for(const E of[U,V,D]){const[Y,R]=me[E];if(je){m.push(Y,be,R),v.push(s[0]-k*Y-M*R,s[1]+M*Y-k*R);continue}if(T.kind==="beach"){h.push(Y,be,R),p.push(se.r,se.g,se.b);continue}J||u.push(s[0]-k*Y-M*R,s[1]+M*Y-k*R,T.kind==="estate"?-1:T.kind==="field"?2:T.kind==="wood"?1:0),(J?w:x).push(Y,be,R),(J?g:b).push(se.r,se.g,se.b)}}(T.kind==="wood"||T.kind==="park"||T.kind==="estate")&&z.push(T)}for(const T of f)z.push(T);const j=()=>{xo(n,"지도 녹지",x,b,.96);const T=n.getObjectByName("지도 녹지");return T&&T.geometry.setAttribute("cover",new Ze(u,3)),ia(n,T)};if(xo(n,"지도 수면",w,g,.34),h.length){xo(n,"지도 해변",h,p,1);const T=n.children.at(-1).material;T.onBeforeCompile=te=>{te.vertexShader=`varying vec2 sandPoint;
`+te.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),te.fragmentShader=`varying vec2 sandPoint;
`+te.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(m.length){const T=new kt;T.setAttribute("position",new Ze(m,3)),T.setAttribute("uv",new Ze(v,2));const te=new gt(T,ni(n,y,l));te.name="지도 바다 · 해안선",te.userData.siteBackdrop=te.userData.__noGtao=!0,n.add(te)}if(!z.length)return j(),n;const P=new Set,N=jo(),O=jo(),L=e.full||e,X=t.map(T=>({points:[T.a,T.b],radius:T.width/2})),he=(e.buildings||[]).filter(T=>T.residential&&T.sign&&T.height>=18),le=[...L.buildings||[],...e.extra||[]],ie=(L.land||[]).filter(T=>T.points?.length);let Q=0;const ne=!!(i||f.length),ye=ne?220:96;let Me=z.filter(T=>T.kind==="wood").length;for(const T of z){const te=T.kind==="estate",je=T.kind==="park",I=je?48:te?96:ye;let J=I;if(T.kind==="wood"&&(J=P.size+Math.ceil((I-P.size)/Math.max(1,Me)),Me--),!(P.size>=J))for(const{p:se,seed:be}of Nc(T,s,ne)){if(P.size>=J)break;const we=je?1.68+jt(be+2)*1.2:te?1.72+jt(be+2)*1.28:1.8+jt(be+2)*1.55;if(te){if(Q>=48)break;if(!he.some(U=>{const D=Ve(U,se,!0);return D>16&&D<361})||ie.some(U=>go(se,U,we)))continue}if(P.has(be)||!Hn(se,T.points)||Yt(se,T.points,we)||T.holes?.some(U=>Hn(se,U)||Yt(se,U,we))||A.some(U=>go(se,U,we))||le.some(U=>go(se,U,we))||X.some(U=>Yt(se,U.points,U.radius+(te?we:.4),!1))||L.roads?.some(U=>Yt(se,U.points,we+(U.width||5)/2+.5,!1)))continue;const[K,me]=d(se);if(!(Math.abs(K)<r/2+we+1&&Math.abs(me)<o/2+we+1)){if(P.add(be),te){Q++;const[U,D]=se,V=(E,Y)=>{const R=U+Y*we*Math.cos(E),Z=D+Y*we*Math.sin(E),[ce,xe]=d([R,Z]);x.push(ce,At-.008,xe),b.push(.14,.21,.075),u.push(R,Z,-2-Y)};for(let E=0;E<10;E++)V(0,0),V((E+1)*Math.PI/5,1),V(E*Math.PI/5,1)}Po(je||i&&!te?N:O,K,me,we,be,a*Math.PI/180,T.kind==="wood",c?.(K,me)??0)}}}const Ce=j();return Fo(n,"공원 조경 · 위치 추정",N,Ce),Fo(n,"수림 표현 · 위치 추정",O,Ce),n}function Gc({data:e,bearing:t=180,offset:a=[0,0],w:s,d:r,terrain:o,connected:l=!1,wake:c}){const i=el({terrain:o,data:e,bearing:t,offset:a,w:s,d:r,connected:l}),n=new nn;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(s/2,0,r/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=D=>Rt(D,t,a),p=Nr(),m=[],v=mc(c);let y=!1,x=!1;const b=[];function w(){if(v.show(y),x)for(const D of b)D.visible=!1}const g=i?.connected?oi(e,o):null,{visual:S,junctions:k}=Ao(e),M=new Map,z=Fc(S,h,s,r,k,M),A=Ks(S,h,s,r,a,M),C=Vc({data:S,edges:A,bearing:t,offset:a,w:s,d:r,shore:g,level:i,continuous:!!i?.connected});if(n.add(C),i)for(const D of C.children)(D.name==="지도 녹지"||D.name==="지도 해변")&&Uo(D.geometry,i);const _=new Map,j=[],P=new Map;function N(D){return _.has(D)||_.set(D,{pos:[],rgb:[],attr:[]}),_.get(D)}function O(D,V,E,Y,R){for(const Z of[V,E,Y])D.pos.push(Z[0],Z[1],Z[2]),D.attr.push(Z[3]||0,Z[4]||0,Z[5]||0,Z[6]||0);for(let Z=0;Z<3;Z++)D.rgb.push(R.r,R.g,R.b)}function L(D,V,E,Y,R,Z){O(D,V,E,Y,Z),O(D,Y,R,V,Z)}let X=gc,he=0,le=0,ie=0,Q=0,ne=0;const ye=e.extra?[...e.buildings,...e.extra]:e.buildings,Me=br(e),Ce=Da(ye,e.shops),T=tc(e.roads||[],h),te=[],je=i?.connected?e.distantBuildings:null;let I=0;for(let D=0;D<ye.length+(je?.length||0);D++){const V=D>=ye.length,E=V?je[D-ye.length]:ye[D],Y=wn(E,h);if(!Y)continue;const{rings:R,faces:Z}=Y;if(Vo(R[0],s,r,R.slice(1))&&(V||E.size||!$a(R,s,r))){!V&&!E.size&&ie++;continue}const ce=R[0].reduce(([Ie,Re],[Ge,Ne])=>[Ie+Ge,Re+Ne],[0,0]),xe=Ce.get(E),oe=xe?.length&&!E.residential&&!E.industrial,F=E.estimated&&!E.explicitHeight&&!E.registryHeight&&E.floors&&E.height===E.floors*3,G=E.building==="house"?2.8:E.building==="greenhouse"?3.1:E.building==="barn"?3.8:E.building==="religious"?4.2:E.building==="school"?3.6:oe||E.building==="retail"?3.5:3,W=E.industrial&&E.floors===1&&E.estimated&&!E.registryHeight&&!E.explicitHeight?Math.max(6,E.height):F?G*E.floors:Math.min(V?650:400,Math.max(2,Number(E.height)||7)),H=N(V?"skyline":Math.round(Math.atan2(ce[0],ce[1])*12/Math.PI)),ee=i?i(ce[0]/R[0].length,ce[1]/R[0].length):0,$={mesh:{visible:!0},start:H.pos.length/3,rings:R,H:W+ee,base:ee};(H.parts??=[]).push($),V||P.set(E,$);const ge=R[0],ke=ge.reduce((Ie,Re,Ge)=>{const Ne=ge[(Ge+1)%ge.length];return Math.max(Ie,Math.hypot(Re[0]-Ne[0],Re[1]-Ne[1]))},0),de=Math.abs(yn(R[0]))/2,pe=!!(e?.industrialZones?.length&&E.points?.length&&e.industrialZones.some(Ie=>Ve(Ie,E.points[0],!0)===0)),{kind:Se,seed:ue,pitch:De,levels:Be,ux:Ae,uy:Ke,shell:Oe,roof:et,accent:on,design:ut,hall:at}=Rr(E.points,W,E);$.use=oe?Pe.shop:yr(E,W,{kind:Se,levels:Be,hall:at,district:Me,area:de,span:ke,inIndustrialZone:pe});const Pt=!!ut||!!E.levels||!!E.sign&&E.residential===!0&&W>=18,{shell:Zn,roof:Jn}=Ur($.use,ue,Oe,et,Pt),Ft=V?null:ec(R[0],T);xe&&Ft&&!E.industrial&&!E.residential&&te.push({...Ft,project:h,base:ee,height:W-.23,levels:Be,shops:xe,owner:$});const nt=new Fe(Zn),q=new Fe(Jn),re=nt.clone().multiplyScalar(.68),fe=R.flat(),Te=Se===4||$.use===Pe.factory||$.use===Pe.warehouse||$.use===Pe.barn,ze=-Ae*d+Ke*u,Ee=-Ae*u-Ke*d,_e=Ie=>{const[Re,Ge]=fe[Ie],Ne=Re-fe[0][0],Qe=Ge-fe[0][1];return[Re,W,Ge,(Ne*ze+Qe*Ee)/(Te?.72:3.6),(-Ne*Ee+Qe*ze)/5,Te?-2:-1,ue]},dt=E.estimated!==!1,sn=[Pe.house,Pe.factory,Pe.warehouse,Pe.religious,Pe.greenhouse,Pe.barn].includes($.use),St=E.roof!=="flat"&&(E.industrial||E.building||i?.connected&&(at>0||sn))&&!V&&!E.size&&!E.registryHeight&&!E.explicitHeight&&dt&&R.length===1&&(Be<=2||$.use===Pe.religious&&Be<=3)&&fc(fe,$.use,W);if(St){const[Ie,Re,Ge,Ne]=[0,1,2,3].map($e=>_e(($e+St.i)%4)),Qe=($e,zt)=>$e.map((Nt,vt)=>vt===1?W+St.rise:(Nt+zt[vt])/2),We=Qe(Ie,Re),He=Qe(Ge,Ne);L(H,Ie,We,He,Ne,q),L(H,We,Re,Ge,He,q),$.H+=St.rise,$.roof={block:E,end:H.pos.length/3,original:q};const Ue=$e=>$e.slice(0,3);O(H,Ue(Ie),Ue(Re),Ue(We),nt),O(H,Ue(Ge),Ue(Ne),Ue(He),nt)}else{for(const[Ie,Re,Ge]of Z)O(H,_e(Ie),_e(Ge),_e(Re),q);!V&&!E.size&&($.roof={block:E,end:H.pos.length/3,original:q})}const xt=!V&&E.residential&&W>=18&&R.length===1&&X>0&&bc({ring:R[0],H:W,U:ze,V:Ee,shell:nt,roof:q,quad:(...Ie)=>L(H,...Ie),budget:X});if(xt&&(X-=xt.quads),!V)for(const Ie of R)m.push({pts:Ie,H:W,owner:$});const ma=!V&&E.sign?pr(R[0],ze,Ee):null;for(const Ie of R)for(let Re=0,Ge=Ie.length-1;Re<Ie.length;Ge=Re++){const[Ne,Qe]=Ie[Ge],[We,He]=[Ie[Re][0]-Ne,Ie[Re][1]-Qe],Ue=Math.hypot(We,He);if(Ue<1e-6)continue;const $e=Ie===R[0]&&Re===Ft?.i,zt=$.use===Pe.factory||$.use===Pe.warehouse||$.use===Pe.barn,Nt=T.length||!at?$e:Ie===R[0]&&We*ze+He*Ee<-.8*at,vt=(E.industrial===!0||["factory","warehouse","barn"].includes(E.building)||(pe||Me==="industrial")&&!E.residential&&Ue>=9)&&!E.holes?.length,_t=(W-.23)/Math.max(1,Be),Ct=zt&&Nt&&!V&&Ue>=6&&W>=3&&(Be===1&&at>0||vt&&Be<=2&&_t>=2.7),Qn=zt?4.6:$.use===Pe.greenhouse?3.2:$.use===Pe.shop?3.3:$.use===Pe.religious?3.8:3.55,Wo=V?Math.max(1,Math.round(Ue/De)):Ct?Math.max(Ue>=6?3:1,2*Math.floor(Ue/Qn/2)+1):$.use===Pe.house?$e?Math.min(4,Math.max(1,Math.round(Ue/4.2))):Math.max(1,Math.min(2,Math.floor(Ue/6.5))):Math.max(1,Math.round(Ue/($e?Qn:Qn*1.4))),Mn=Ct?6+Math.min(.86,4.2/_t):Se+.1+.8*((ue+(Re+1)*.61803398875)%1),kn=(tt,it,Gt)=>[Ne+tt*We,it,Qe+tt*He,tt*Wo-(Ct||$e&&$.use===Pe.shop?Math.floor(Wo/2):0),it*Be/(V?W:W-.23),Gt,ue],Vt=(tt,it,Gt,an)=>L(H,kn(0,tt,an),kn(1,tt,an),kn(1,it,an),kn(0,it,an),Gt);if(!V&&(E.levels||E.sign&&W>=18)&&Ie===R[0]){const tt=new Fe(on??7049602),it=new Fe(10197902),Gt=Wn(Ue);if(Gt<16&&(!E.housingFloors||Math.abs(We*ze+He*Ee)<Ue*.4)){if(Vt(0,3,it,0),Vt(3,W-.23,nt,0),ma?.has(Re)){const Xe=n.children.length;v.add(n,$,E.sign,Ne,Qe,We,He,W,ut),n.children.length>Xe&&b.push(n.children[Xe])}const ht=(Xe,lt)=>[Ne+Xe*We-He*.04/Ue,lt,Qe+Xe*He+We*.04/Ue],qe=ut?.stripe??.24,rt=W*(ut?.rise??1)-.23,bt=(Xe,lt,rn,pt,Ot)=>L(H,ht(Xe,rn),ht(lt,rn),ht(lt,pt),ht(Xe,pt),Ot);bt(.025,qe,3,rt,tt),ut&&(bt(qe+.01,qe+.027,3,W-.23,re),bt(.86,.98,3,Math.min(.39*W,15),tt),.13*W>3&&bt(qe+.027,.86,3,Math.min(.13*W,5.5),it))}else if(Gt<6)Vt(0,W-.23,nt,Ue>=2.1?Mn:0);else{const ht=Math.max(1,Math.round((Ue+1e-9)/12)),qe=(rt,bt,Xe,lt)=>[Ne+rt*We-Xe*He/Ue,bt,Qe+rt*He+Xe*We/Ue,rt*ht*3,bt*Be/(W-.23),lt,ue];for(let rt=0;rt<ht;rt++){const bt=rt/ht,Xe=(rt+1/3)/ht,lt=(rt+1)/ht,rn=(pt,Ot,Ho,qo,ga,Sn)=>L(H,qe(pt,Ho,Ot,Sn),qe(qo,Ho,Ot,Sn),qe(qo,W-.23,Ot,Sn),qe(pt,W-.23,Ot,Sn),ga);rn(bt,0,0,Xe,tt,Mn),rn(Xe,.57,0,lt,nt,Mn);for(const pt of[Xe,lt])L(H,qe(pt,0,0,0),qe(pt,0,.57,0),qe(pt,W-.23,.57,0),qe(pt,W-.23,0,0),re);L(H,qe(Xe,W-.23,0,0),qe(lt,W-.23,0,0),qe(lt,W-.23,.57,0),qe(Xe,W-.23,.57,0),q)}}}else{const tt=E.residential&&W>=18&&Wn(Ue)<=16&&Math.abs(We*ze+He*Ee)<.2*Ue,it=!V&&!tt&&Ue>2&&W>=2.6&&W<3.5&&$.use!==Pe.other&&(!at||$.use===Pe.house||$.use===Pe.shop||$.use===Pe.greenhouse||$.use===Pe.barn);it&&($.low??=[]).push(H.pos.length/3),($e||Ct)&&($.front??=[]).push(H.pos.length/3),Vt(0,V?W:W-.23,nt,!tt&&Ue>2&&(W>=3.5||(at>0||it)&&!V)?Mn:0)}V||(xt?Vt(W-.23,W+xt.rise,nt,0):Vt(W-.23,W,re,0))}if(i){for(let Ie=$.start*3+1;Ie<H.pos.length;Ie+=3)H.pos[Ie]+=ee;for(const Ie of R)for(let Re=0;Re<Ie.length;Re++){const[Ge,Ne]=Ie.at(Re-1),[Qe,We]=Ie[Re],He=Math.ceil(Math.hypot(Qe-Ge,We-Ne)/(V?16:6));let Ue=Ge,$e=Ne;for(let zt=1;zt<=He;zt++){const Nt=zt/He,vt=Ge+(Qe-Ge)*Nt,_t=Ne+(We-Ne)*Nt,Ct=tl(i,Ue,$e,vt,_t)-.2;Ct<ee-.2&&L(H,[Ue,Ct,$e],[vt,Ct,_t],[vt,ee,_t],[Ue,ee,$e],re),Ue=vt,$e=_t}}}$.end=H.pos.length/3,V?I++:E.size?le++:he++}const J=N("roads");for(const D of e.roads){if(D.bridge===!0)continue;const V=Math.max(.75,Math.min(20,D.width/2||2.5));let E;for(const Y of D.points){const R=h(Y);if(E&&Ln(E,R,s/2+V,r/2+V)){Q++;break}E=R}}for(const D of S.roads){const{paving:V,curb:E,margin:Y}=p.startRoad(D,J.pos.length/3),R=D.points.map(h),Z=Math.max(.75,Math.min(20,D.width/2||2.5));if(D.bridge===!0){R.some((oe,F)=>F&&Ln(R[F-1],oe,s/2+Z,r/2+Z))&&ne++,Dc(R,Z,k.get(D),(...oe)=>L(J,...oe),m,V);continue}const ce=Ys(R,Z+Y);let xe=0;for(let oe=1;oe<R.length;oe++){const[F,G]=R[oe-1],[ae,W]=R[oe],H=ae-F,ee=W-G,$=Math.hypot(H,ee);if($<.01)continue;const ge=(de,pe,Se,ue=0,De=0)=>{const Be=ce[oe-1],Ae=ce[oe],Ke=ee/$,Oe=-H/$;return[F+H*de+pe*((Be?.[0]??Ke)*(1-de)+(Ae?.[0]??Ke)*de),Se,G+ee*de+pe*((Be?.[1]??Oe)*(1-de)+(Ae?.[1]??Oe)*de),pe,xe+$*de,ue,De]},ke=D.roadClass==="path"?.106:.12;for(const[de,pe,Se]of[[Z+Y,.087,E],[Z,ke,V]]){const ue=de===Z?Z:0;for(const[De,Be,Ae]of ue?$s(k.get(D),xe,$):[[0,1,0]])L(J,ge(De,de,pe,ue,Ae),ge(De,-de,pe,ue,Ae),ge(Be,-de,pe,ue,Ae),ge(Be,de,pe,ue,Ae),Se);for(const De of oe===1?[0,1]:[1]){if(ce[oe-1+De])continue;const Be=Ae=>[F+H*De+de*Math.cos(Ae*Math.PI/6),pe-.009,G+ee*De+de*Math.sin(Ae*Math.PI/6)];for(let Ae=0;Ae<12;Ae++)O(J,ge(De,0,pe-.009),Be(Ae),Be(Ae+1),Se)}}xe+=$}}for(const{line:D,tris:V}of $i(S.roads,h)){const{paving:E}=p.startRoad({...D,lanes:1,width:3},J.pos.length/3);for(const[Y,R,Z]of V)O(J,Y,R,Z,E)}if(z.length){p.startRoad({surface:"asphalt"},J.pos.length/3);const D=new Fe(15329503);for(const[V,E,Y,R]of z)L(J,V,E,Y,R,D)}for(const[D,V]of _){if(!V.pos.length)continue;const E=new kt;if(E.setAttribute("position",new Ze(V.pos,3)),E.setAttribute("color",new Ze(V.rgb,3)),E.computeVertexNormals(),E.setAttribute("street",new Ze(V.attr,4)),D!=="roads"){const R=new Uint8Array(V.pos.length/3);for(const Z of V.parts){R.fill(Z.use,Z.start,Z.end);for(const ce of Z.low||[])R.fill(Z.use+20,ce,ce+6);for(const ce of Z.front||[])R.fill(R[ce]+40,ce,ce+6)}E.setAttribute("facadeUse",new Ds(R,1))}D==="roads"&&(p.bindRoads(E),i&&Uo(E,i));const Y=new gt(E,D==="roads"?p.road:p.wall);Y.userData.siteBackdrop=!0,Y.userData.__noGtao=!0,Y.receiveShadow=!0,n.add(Y),V.mesh=Y,D==="skyline"&&(Y.name="원경 건물"),D!=="roads"&&j.push({mesh:Y,parts:V.parts,far:D==="skyline",outside:!1})}const se=Bc(A,h,i);se&&n.add(se);const be=[[0,0],[-s/2,-r/2],[s/2,-r/2],[-s/2,r/2],[s/2,r/2]],we=mt-Math.max(Math.abs(a[0]),Math.abs(a[1]));let K;const me=sa(m,C.userData.treeShadows);if(me&&i){const D=me.mesh.geometry;me.mesh.geometry=Oo(D,i,!0),D.dispose()}me&&n.add(me.mesh);const U=cc(n,te);return{group:n,shore:g,count:he,distantCount:I,illustrated:le,omitted:ie,cutRoads:Q,cutBridges:ne,walls:m,level:i,setAerial(D,V){hc(j,D?V:null),p.setAerial(D),x=D===!0,w()},baseAt:(D,V,E)=>P.get(D)?.base??i?.(V,E)??0,displayed:D=>!!P.get(D)?.mesh?.visible,lighting(D){C.userData.applyWater?.(D),C.userData.applySeason?.(D),se?.material.userData.weather(D.weather),p.apply(D),y=D.night;const V=D.sun;me?.paint(D.weather,D.night,V?.dir?{dir:[-V.dir[0],V.dir[1],V.dir[2]]}:V,D.season)},update(D,V=!1){const E=s/2-D.position.x,Y=D.position.z-r/2,R=D.position.y;if(!K||K.x!==E||K.z!==Y||K.h!==R||K.walking!==V){K={x:E,h:R,z:Y,walking:V};let Z=!1;for(const ce of j)if(ce.far){const xe=Math.max(Math.hypot(E,Y),Math.hypot(s,r)/2)>=we;(xe||ce.outside)&&As(ce,be,E,R,Y,V),ce.outside=xe}else As(ce,be,E,R,Y,V)&&(Z=!0);Z&&(U.sync?.(),me?.refresh())}w()},dispose(){n.removeFromParent(),me?.dispose(),C.removeFromParent();for(const D of C.children)D.geometry.dispose(),D.material.dispose();U();for(const D of n.children)D.geometry.dispose();se?.material.dispose(),v.dispose(),p.dispose(),g?.dispose()}}}function Oc(e,t){if(!e?.sun||!t?.sun)return!1;const a=e.sun,s=t.sun;if(a.alt!==s.alt||a.az!==s.az||!a.dir||!s.dir||a.dir.length!==s.dir.length||a.dir.some((o,l)=>o!==s.dir[l]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(o=>o==="sun"||Object.hasOwn(t,o)&&Object.is(e[o],t[o]))}function tf(e,t,a,s){const{scene:r,camera:o,w:l,d:c}=e;let i,n,f,d,u,h;const p=r.children.find(j=>j.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,v=r.children.filter(j=>j.userData.yardStripe),y=new Set,x={value:null},b=[-.55,.64,.53],w=m?Ol(e,p,s):null;let g=null,S=null;function k(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(l/2-o.position.x,o.position.z-c/2)}function M(){g&&o.near===g.near&&(o.near=g.base,o.updateProjectionMatrix()),g=null}function z(){if(M(),!!f){w?.pause(),t.walkSurface=null,t.siteSolids=null,h?.(),h=null,u?.apply(null),i?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const j of y)j.visible=!0;y.clear()}}function A(){if(f){if(n){n.group.visible=!0;for(const P of v)P.visible&&(y.add(P),P.visible=!1);n.update(o,!!(t.fp?.on||t.fp?.trans)),n.lighting(f);const j=new Map;for(const{pts:P,owner:N}of n.walls||[])j.has(N)||j.set(N,[]),j.get(N).push(P.map(([O,L])=>[l/2-O,c/2+L]));t.siteSolids=[...j.values()]}if(d&&(d.visible=!0),i.apply({...f,mapped:!!n}),x.value=f.sun?.dir||b,n?.level&&!h&&(h=ol(r,n.level,{...f,w:l,d:c,groundSun:x,grain:i.grain,shore:n.shore})),h){const j=n.level,P=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:c/2,radius:P,height(N,O){const L=l/2-N,X=O-c/2,he=P/Math.max(P,Math.hypot(L,X));return j(L*he,X*he)}}}u.apply(f),h?w?.show(f,n,j=>{const P={...f,sun:j};t.siteSun=j?.alt>0?j:null,a(t.siteSun?"현장":"기본"),n.lighting(P),i.relight(),x.value=j?.dir||b}):w?.dispose(),s()}}function C(j,P=!1){if(P&&Oc(f,j)||!j&&!f)return;if(z(),(!j?.data||f?.data!==j.data||f?.terrain!==j.terrain||f?.bearing!==j.bearing||f?.offset!==j.offset)&&(n?.dispose(),n=null),(!d||!j||f?.terrain!==j.terrain||f?.offset!==j.offset||f?.bearing!==j.bearing||f?.data!==j.data||f?.season!==j.season||f?.weather!==j.weather||f?.night!==j.night)&&(d?.dispose(),d=null),f=t.siteContext=j,!f){w?.dispose(),a("기본");return}try{i??=Ql(e),u??=Ya(e),j.data&&!n&&(n=Gc({...j,w:l,d:c,connected:m,wake:s}),r.add(n.group)),j.terrain&&!d&&(d=si({...j,w:l,d:c,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&r.add(d)),t.siteSun=j.sun?.alt>0?j.sun:null,a(t.siteSun?"현장":"기본"),A()}catch(O){throw z(),w?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,a("기본"),O}}function _(){z(),w?.dispose(),d?.dispose(),d=null,i?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,i=null,f=null}return t.siteContext&&C(t.siteContext),{beforeFrame(j){return S=j,s(),()=>{S===j&&(S=null)}},apply:C,suspend:z,resume:A,dispose:_,active:()=>!!f,clearOrbit(){const j=k();j&&Number.isFinite(j.minimum)&&(o.position.y=Math.max(o.position.y,j.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(j,P)=>!!n?.group.visible&&hi(e,t,j,P,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const j=S;if(j&&(S=null,j(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&o.position.y>40){const P=g&&o.near===g.near?g.base:o.near,N=o.position.y-(k()?.ground??0),O=Math.max(P,Math.min(12,N/32));O!==o.near&&(o.near=O,o.updateProjectionMatrix(),g={base:P,near:O})}else M();return n?.update(o,!!(t.fp?.on||t.fp?.trans)),n&&ri(e.renderer.domElement,o,f.bearing),di(e,f,n,t.fp?.on||t.fp?.trans),!!i.update()||!!j}}}const Un=(e,t,a)=>Math.max(t,Math.min(a,e));function Wc({data:e,bearing:t=180,offset:a=[0,0]},s,r,o){const l=k=>Rt(k,t,a),c=[];for(const k of e.extra?[...e.buildings,...e.extra]:e.buildings){const M=Za(k,l);if(!M||Vo(M[0],s,r,M.slice(1)))continue;const z=Math.sqrt(Ve(k,a,!0)),A=Un(k.height||5,2,400);let C=0,_=0;for(const j of M[0])C+=j[0],_+=j[1];c.push({distance:z,height:A,angle:Math.atan2(C,_)})}c.sort((k,M)=>k.distance-M.distance);const i=e.roads.map(k=>Math.sqrt(Ve(k,a,!1))).sort((k,M)=>k-M),n=Math.max(s,r),f=c.slice(0,4),d=Math.max(0,...f.map(k=>k.height)),u=f[0]?.distance||0,h=i.length?Math.min(i[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,v=-1/0;for(let k=0;k<12;k++){const M=Math.PI-.58+k*Math.PI/6;let z=0;for(const A of f){const C=Math.cos(M-A.angle);z+=(C>.65?-3:-C)/(1+A.distance/50)}z>v&&(v=z,m=M)}const y=Xn({data:e,bearing:t,offset:a},s,r).filter(k=>k.kind!=="road"&&k.distance<100),x=y.filter((k,M)=>y.findIndex(z=>z.name===k.name)===M).slice(0,3);let b=p;if(x.length){let k=0,M=0;for(const z of x){const A=z.height>20?1.85:1;k+=A*z.x/z.distance,M+=A*z.z/z.distance,b=Math.max(b,Math.min(105,z.distance+12+z.height*.25))}Math.hypot(k,M)>.45&&(m=Math.atan2(-k,-M))}const w=x.length&&e.extra?.length?1.06:Un(.84+d*.002,.84,1.04),g=o>=1.8,S=Math.max(b*2/Un(o,.42,1.22),Math.hypot(s,r)*(g?1.85:1.55)/Un(o,.42,1));return{rx:w,ry:m,span:S,vx9:g?-.15:0,vy9:g?.087:0}}function nf(e,t,a,s,r){if(!e?.data)return!1;const{rx:o,ry:l,span:c,vx9:i,vy9:n}=Wc(e,t,a,s.aspect),f={rx:o,ry:-l,zoom:.88,dk9:1,vx9:i,vy9:n};if(!r(f))return!1;const u=2*(Math.hypot(s.position.x-t/2,s.position.z-a/2)/Math.cos(o))*Math.tan(s.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,c/u)})}export{ef as Controls,nf as moveOverview,tf as siteView};
