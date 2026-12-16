const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as he,bT as Ot,j as D,cD as Rn,cF as ya,r as wa,_ as Ma}from"./index-DX2cknGx.js";import{V as Oe,I as Bn,D as Dt,y as xt,L as vt,B as ft,F as qe,ay as mt,x as It,M as st,f as ze,az as Go,m as Jn,t as Oo,r as Ft,s as Wo,R as qt,aA as qo,ah as Et,b as Wt,J as Rt,X as Nn,aw as ka,ao as Ct,ap as Qn,aB as Sa,n as vn,k as za,aC as ja,S as Xt,a9 as Xo,W as Ca,ar as ro,aD as Aa,aE as lo,C as Pa,aF as Fa,T as _a,a5 as Ho,aG as Da,a2 as Ia,aH as Ea}from"./vendor-three-BsLS6JRJ.js";import{n as bn,f as Ra,s as Nt,l as co,t as eo,a as Pt,i as Ko}from"./siteSources-retry-BaLbgXKA.js";import{bM as Ba,bN as $t,bO as Na,bP as wn,bQ as Ua,bR as La,bS as $o,bT as Yo,bU as Ta,bV as Va,bW as Ga,bX as Oa,bY as Zo,bZ as fo,b_ as Wa,b$ as uo,c0 as qa,c1 as Xa,c2 as Ha,c3 as Ka,c4 as $a,c5 as to,c6 as Ue,c7 as tt,c8 as gt,c9 as Ya,ca as ho,cb as Un,cc as no,cd as Za,ce as Ja}from"./usePreviewWarm-BWlCoOB8.js";import{l as Mn,a as Qa,b as ei,h as Jo,s as ti,c as ni,d as Ht,e as oi,m as ai,t as ii}from"./siteEnvironment-retry-DfWF2sIy.js";import{b as po}from"./siteLocator-retry-BY2NN9rQ.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-BgzIqCUP.js";function si(e,t,i){const o=e*Math.PI/180,r=Math.sin(o),a=Math.cos(o);return Math.atan2(-r*t-a*i,a*t-r*i)*180/Math.PI}const un=new WeakMap;function Qo(e,t){e.style.setProperty("--north",t+"deg")}function ri(e,t){const i=un.get(e)||{};return i.node=t,un.set(e,i),i.angle!=null&&Qo(t,i.angle),()=>{i.node===t&&(i.node=null)}}function li(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,r=Math.round(si(i,o[0],o[2])*10)/10;let a=un.get(e);a||un.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&Qo(a.node,r))}const sn=new WeakMap;function ci(e,t){const i={host:t};return sn.set(e,i),()=>{sn.get(e)===i&&sn.delete(e)}}function fi(e,t,i,o){const r=new Set,a=[];for(const l of e){const{x:c,y:s,name:n,half:f}=l,d=n.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||c<f+5||c>t-f-5||s<32||s>i-6)&&!o.some(([u,h,p,m])=>c+f>u&&c-f<p&&s>h&&s-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(s-u.y)<34)&&(a.push(l),r.add(d),a.length===5))break}return a}function ui([e,t,i],[o,r,a],l){const c=o-e,s=a-i;if(r<.75*Math.hypot(c,s))return!0;for(const{pts:n,H:f,owner:d}of l){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,g]of n){const x=m-h,b=g-p,M=c*b-s*x;if(Math.abs(M)>1e-8){const S=((h-e)*b-(p-i)*x)/M;if(S>0&&S<1&&t+S*(r-t)<u){const w=((h-e)*s-(p-i)*c)/M;if(w>=0&&w<=1)return!0}}h=m,p=g}}return!1}function di(e,t,i){const[o,r,a,l]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,r-4,a+4,l+4]}function hi({renderer:e,camera:t,w:i,d:o},r,a,l){const c=e.domElement,s=sn.get(c);if(!s)return;const{host:n}=s;if(!a?.group.visible||l){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(s.signature===f&&s.layout===a&&s.width===c.width&&s.height===c.height)return;s.layout!==a&&(s.places=bn(r,i,o)),Object.assign(s,{layout:a,signature:f,width:c.width,height:c.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],x=[...n.children],b=new Oe(i/2,2,o/2).project(t),M=(b.x+1)*d/2,S=(1-b.y)*u/2,w=[[M-22/m,S-20/m,M+22/m,S+18/m]],j=n.parentElement.querySelector(".ns-stamp");j&&w.push([j.offsetLeft-6,j.offsetTop-5,d,u]),w.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const y=w.map(C=>C.map(I=>I*m)),v=n.parentElement.parentElement;for(const C of v.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const I=C.getBoundingClientRect();I.width&&I.height&&y.push(di(h,I,p))}const k=[i/2-t.position.x,t.position.y,t.position.z-o/2];for(const C of s.places){const I=a.baseAt?.(C.block,C.x,C.z)??0;if(C.kind==="road"&&ui([C.x,I+1,C.z],k,a.walls)||C.block&&!a.displayed(C.block))continue;const z=x.find(U=>U.dataset.place===C.name);if(z)for(const[U,V]of[[C.x,C.z],...C.near?[C.near]:[]])for(const G of C.height>12?[C.height+1,C.height*.53,C.height*.23]:[C.height+(C.kind==="park"?4:1)]){const W=new Oe(i/2-U,G+I,o/2+V).project(t);if(W.z>1||W.z<-1)continue;const $=(1+W.x)*d/2,ne=(1-W.y)*u/2;g.push({...C,node:z,x:$*m,y:ne*m,half:z.offsetWidth*m/2})}}const P=fi(g,d*m,u*m,y);for(const C of x){const I=P.find(z=>z.node===C);C.style.visibility=I?"visible":"hidden",I&&(C.style.transform="translate("+I.x/m+"px,"+I.y/m+"px) translate(-50%, -100%)")}}function pi({camera:e,renderer:t,w:i,d:o,h:r,scene:a,canApproach:l},c,s,n,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||r||4,g=new Oe;let x=1/0,b=-1/0,M=1/0,S=-1/0;for(const y of[0,i])for(const v of[0,m])for(const k of[0,o]){if(g.set(y,v,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const P=d+h*(1+(f?g.y:g.x))/2,C=u+p*(1+(f?g.x:-g.y))/2;x=Math.min(x,P),b=Math.max(b,P),M=Math.min(M,C),S=Math.max(S,C)}if(b-x>h*.46||S-M>p*.46)return!1;const w=(s-(x+b)/2)/Math.max(22,(b-x)*.55),j=(n-(M+S)/2)/Math.max(22,(S-M)*.55);return w*w+j*j<=1&&l?.(s,n)!==!1}function mi(e,t,i){let o;const r=()=>{o=null};function a(n){if(r(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&r()}function c(n){l(n);const f=o;if(r(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&i(d)&&d.site.finishBuildingTap()}const s={pointerdown:a,pointermove:l,pointerup:c,pointercancel:r,wheel:r,blur:n=>{n.target===e&&r()},resize:r};for(const[n,f]of Object.entries(s))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{r();for(const[n,f]of Object.entries(s))e.removeEventListener(n,f,!0)}}const gi={spring:"04",summer:"07",autumn:"10",winter:"01"},xi=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Mt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:o,season:r,day:a,bearing:l,forecast:c}=e,s=r==="now"?i.slice(0,10):i.slice(0,5)+gi[r]+"-15",n=a==="now"?i.slice(11,16):a,f=u=>Ba({...o,date:s,time:u,bearing:l});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?xi(+s.slice(5,7)):r,weather:c?.weather||e.weather}}function vi(e,t,i,o=globalThis){let r=!1,a,l,c;const s=()=>{r||(r=!0,a?.(),l!==void 0&&o.clearTimeout(l),t=i=a=l=c=null)},n=f=>{if(r)return;const d=i;s(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);c=f,f.detail.then(u=>{r||n({...c,...u,detail:null})}),a=d.beforeFrame(()=>n(c)),l=o.setTimeout(()=>n(c),100)}),s}const bi={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function yi(e,t,i,o,r){const a=e[t-1],l=e[t];let c=a[0]+i*(l[0]-a[0]),s=a[1]+i*(l[1]-a[1]),n=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&n<o;f+=r){const[d,u]=e[f],h=Math.hypot(d-c,u-s);if(!h)continue;const p=Math.min(o-n,h);c+=(d-c)*p/h,s+=(u-s)*p/h,n+=p}return{x:c,y:s,length:n}}function wi({road:e,index:t,along:i,len:o},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=p=>yi(e.points,t,i/o,50,p),l=a(-1),c=a(1),s=l.length+c.length,n=c.x-l.x,f=c.y-l.y;if(s+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(n,f)<.9*s)return;const d=r.elevation(c.x,c.y)-r.elevation(l.x,l.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,s*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function Mi(e,t,i){const o=Ra(e,t);if(!o)return"";const r=o.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",bi[r.surface],r.lanes&&r.lanes+"차로",a,wi(o,i)].filter(Boolean).join(" · ")}const ki={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},dn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},He=[0,0];function hn(e,t){return D.jsxs(D.Fragment,{children:[e&&D.jsxs("span",{children:[D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&D.jsxs("span",{children:[D.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",D.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Si({tiles:e,canvas:t}){const[i,o]=he.useState(!1);return he.useEffect(()=>{if(i)return;let r;const a=t.parentElement;function l(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function c(){clearTimeout(r),document.hidden||(r=setTimeout(()=>o(!0),5200))}c(),document.addEventListener("visibilitychange",c);const s=["pointerdown","wheel","click"];for(const n of s)a?.addEventListener(n,l,{capture:!0,passive:!0});return()=>{clearTimeout(r),document.removeEventListener("visibilitychange",c);for(const n of s)a?.removeEventListener(n,l,!0)}},[t,i]),D.jsxs("div",{className:"ns-attribution",children:[e&&D.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),D.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function zi({shown:e,children:t,overlap:i,canvas:o}){const[r,a]=he.useState(!1);he.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=he.useRef(null);Ot.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),f=n.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const x=(m.bottom-g+8)*f.offsetHeight/m.height;n.style.setProperty("--credit-bottom",Math.max(8,x)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[o]),he.useEffect(()=>{function n(f){const d=l.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),s=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return D.jsxs("div",{className:"ns-origin",children:[(r||e.data?.viaWorld||e.data?.parcels)&&D.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&D.jsx(Si,{canvas:o,tiles:c},e.pin?.latitude+","+e.pin?.longitude),D.jsxs("details",{ref:l,className:i?"ns-attention":void 0,children:[D.jsx("summary",{"aria-label":s,title:s,children:"©"}),D.jsxs("div",{className:"ns-sources",children:[D.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+dn[e.forecast.weather]:dn[e.weather]+" 예시"]}),t,D.jsx("strong",{children:"자료 출처"}),D.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",D.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",D.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&D.jsxs("span",{children:[D.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",D.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&D.jsx(Zo,{}),e.osm&&!c&&D.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),hn(c,e.forecast),e.terrain?.partial&&D.jsx("span",{children:"지형 일부 누락"}),e.terrain&&D.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function ji({canvas:e,action:t,onPress:i}){const o=he.useRef(null),[r,a]=he.useState(null);return Ot.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>a(l.querySelector(".ns-dial-slot"));c();const s=new MutationObserver(c);return s.observe(l,{subtree:!0,childList:!0}),()=>s.disconnect()},[e]),Ot.useLayoutEffect(()=>r?ri(e,o.current):void 0,[e,r]),r&&Rn.createPortal(D.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:i,children:D.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,c)=>D.jsx("b",{style:{"--turn":c*90+"deg"},children:D.jsx("i",{children:l})},l)),D.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[D.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),D.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function Ci({canvas:e,state:t,dimensions:i}){const o=he.useRef(null);Ot.useLayoutEffect(()=>ci(e,o.current),[e,t,i]);const r=bn(t,...i);return D.jsx("div",{className:"ns-places",ref:o,children:r.filter((a,l)=>r.findIndex(c=>c.name===a.name)===l).map(a=>D.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&D.jsx("small",{children:a.range})]},a.name))})}function Ai({data:e,offset:t,setOffset:i,bearing:o,dimensions:r,addressPin:a}){const[l,c]=r,s=he.useMemo(()=>$o(e,o,t,l,c),[e,o,t,l,c]),n=he.useMemo(()=>Yo(e,a,t),[e,a,t]),f=Ka(e),d=e.roads.filter(b=>b.bridge),[u,h]=he.useState(null),p=$a(e,o,t,l,c),m=b=>b.map(([M,S])=>M+","+-S).join(" "),g=he.useRef(null),x=b=>{const M=new DOMPoint(b.clientX,b.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(M.x),-Math.round(M.y)];if(to(e,S))return h(e);h(null),i(S)};return D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"ns-plan",children:[D.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:x,children:[e.gaps?.map(({west:b,east:M,north:S,south:w},j)=>D.jsx("rect",{x:b,y:-S,width:M-b,height:S-w,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((b,M)=>D.jsx("path",{d:[b.points,...b.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:b.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+M)),e.roads.map((b,M)=>!b.bridge&&D.jsx("polyline",{points:m(b.points),strokeWidth:b.width,strokeLinecap:"round",fill:"none",stroke:"white"},M)),d.length>0&&D.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((b,M)=>D.jsx("polyline",{points:m(b.points),strokeWidth:b.width+1.8,stroke:po.edge},"edge"+M)),d.map((b,M)=>D.jsx("polyline",{"data-bridge":"",points:m(b.points),strokeWidth:b.width,stroke:po.deck},"deck"+M))]}),e.buildings.map((b,M)=>D.jsx("path",{d:[b.points,...b.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},M)),D.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[D.jsx("rect",{x:-l/2,y:-c/2,width:l,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),D.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),D.jsx("circle",{r:"2",fill:"white"})]}),D.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[D.jsx("text",{x:"110",y:"-69",children:"↑ N"}),D.jsx("text",{x:"-120",y:"70",children:"50 m"}),D.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),D.jsx("div",{className:"ns-credit",children:hn(!0,!1)})]}),(s.building||s.road||s.bridge)&&D.jsxs("div",{className:"ns-notice",role:"status",children:[s.road?"도로와 겹칠 수 있습니다. ":"",s.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",s.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!s.building&&!s.road&&!s.bridge&&e.buildings.length>0&&D.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),D.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&D.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&D.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),D.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),D.jsxs("div",{className:"nr-row",children:[D.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),D.jsx("button",{type:"button",onClick:()=>{h(null),i(He)},children:"중심 복원"})]})]})}function ml({onSiteRegion:e,commit:t,beginScene:i,records:o,setRecords:r,api:a,active:l,hidden:c,close:s,clearRef:n,onLight:f,photoMode:d}){const[u,h]=he.useState(""),[p,m]=he.useState([]),[g,x]=he.useState($t),b=!!g.city&&!u.trim(),M=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=he.useRef(null);he.useEffect(()=>()=>S.current?.abort(),[l,o]);const[w,j]=he.useState(null),[y,v]=he.useState(null),[k,P]=he.useState(He),[C,I]=he.useState(null),z=he.useMemo(()=>Na(y,k),[y,k]),[U,V]=he.useState("now"),[G,W]=he.useState("now"),[$,ne]=he.useState("clear"),[ce,ue]=he.useState(null),[me,be]=he.useState(!0),X=he.useMemo(()=>Nt(z,k,ce),[z,k,ce]),ie=X??ce??180,ge=he.useMemo(()=>Mi(z,k,w),[z,k,w]),[R,_]=he.useState(null),[K,N]=he.useState(""),[O,Y]=he.useState(""),[E,L]=he.useState(null),[A,H]=he.useState(null),[q,J]=he.useState(null),fe=he.useRef(null),Z=he.useRef(null),F=he.useRef(null),[T,te]=he.useState(!1);Ot.useImperativeHandle(t,()=>Ae);function oe(B,ee=A){const ae=B.read();B.overview(ee)&&(F.current||(F.current=ae),te(!0))}function Q(B){return!F.current||!B?.move(F.current)?!1:(F.current=null,te(!1),!0)}he.useEffect(()=>{if(!(!T||c||d||!A?.data))return mi(window,()=>a.current?.review,Q)},[a,T,c,d,A?.data]);const re=()=>a.current?.review,de=wn.address||!!o,le=()=>{S.current?.abort(),fe.current?.abort(),fe.current=null,Y("")};function se(){Q(re()),le(),H(null),J(null),re()?.site.apply(null)}he.useEffect(()=>{if(!A?.data)return;const B=a.current?.review?.element;if(!B)return;const ee=()=>{const ae=a.current?.review;ae?.element===B&&J(ae.site.summary())};return B.addEventListener("neo-site-layout",ee),ee(),()=>B.removeEventListener("neo-site-layout",ee)},[a,A?.data]),he.useEffect(()=>{n.current=se}),he.useEffect(()=>{d&&Q(a.current?.review)},[a,d]),he.useEffect(()=>()=>{n.current=null,fe.current?.abort()},[n]);function Me(B){xe(),h(B),S.current=Wa(B,g,o,ee=>{!ee[0].exact&&(!ee[0].regional||ee[0].lot)&&m(ee)})}function xe(){se(),ue(null),I(null),m([]),v(null),j(null),P(He),_(null),N("")}function we(B){xe(),I(B),g.province||h(B.label||B.latitude.toFixed(6)+", "+B.longitude.toFixed(6))}async function ke(B,ee){le();const ae=new AbortController;fe.current=ae,Y(B),N("");try{const je=await ee(ae.signal);ae.signal.aborted||je()}catch(je){ae.signal.aborted||N(je instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":je.message||"지금은 불러올 수 없습니다.")}finally{fe.current===ae&&le()}}async function Ae(B,ee,ae,je,ve,ye){i?.();const pe={...B,bearing:Nt(B.data)??180,season:"now",day:"now",offset:He,weather:"clear"},Le=await Ua(re,ve,We=>We.site.apply(Mt(pe)));if(ve.aborted||!Le)return;const{pin:Qe,regional:ot}=pe;(pe.data?.extra?.length||pe.data?.places?.length&&bn(pe,...Le.dimensions).some(We=>We.kind!=="road"&&We.distance<100))&&oe(Le,pe),ye&&e?.(ye),x(ae),ue(null),P(He),h(ae.province?je:ee||Qe.latitude.toFixed(6)+", "+Qe.longitude.toFixed(6)),I({...Qe,addressPin:pe.addressPin,regional:ot,osm:pe.osm,officialAddress:pe.officialAddress}),be(!ot),v(pe.data),j(pe.terrain),_(pe.forecast),H(pe),J(Le.site.summary()),f(Le.light()),N(ot?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":pe.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":pe.data?!pe.detail&&!pe.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function _e(){if(xe(),x($t),h(""),!navigator.geolocation)return N("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");ke("위치 확인 중",async()=>{const B=await new Promise((je,ve)=>navigator.geolocation.getCurrentPosition(je,()=>ve(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ee=uo(B.coords.latitude+", "+B.coords.longitude);if(!ee)throw new Error("국내 위치만 지원합니다.");const ae=qa(ee,B.coords.accuracy);return()=>{ae.exact?(I(ae),h(ee.latitude+", "+ee.longitude)):m([ae]),N(ae.label+" · 지도에서 위치를 확인해 주세요.")}})}function Fe(B){const ee=B||u;Z.current?.querySelector('input[type="search"]')?.blur();const ae=!g.province&&uo(ee,{allowCenter:!1});if(ae)return we(ae);xe(),ke("주소 찾는 중",async je=>{const ve=await Xa(ee,je,o,g),[ye]=ve;if(ve.length===1&&!ye.confirmPlace&&!ye.regional&&!ye.missingRoads?.length&&(ye.source!=="Esri_KR"||ye.singleBuilding)){const pe=await Mn(ye,je,U==="now"&&G==="now"&&$==="clear",!0,!0);return()=>{I(ye),v(pe.data),be(!0),j(pe.terrain),_(pe.forecast),yt({...pe,offset:He,bearing:Nt(pe.data)??180,season:U,day:G,weather:$})}}return()=>{m(ve),ve.length?ve[0].warning&&!(ve[0].lot&&ve[0].verifyOnMap)?N(ve[0].warning):ve[0].regional&&!b&&N("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):N("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Ce(B){L(null),ke("현장 이동 중",async ee=>{const ae=await Mn(B,ee,U==="now"&&G==="now"&&$==="clear",!0,!0);return()=>{I(B),be(!0),P(He),v(ae.data),j(ae.terrain),_(ae.forecast),x($t),m([]),h(B.label||B.latitude.toFixed(6)+", "+B.longitude.toFixed(6)),yt({...ae,offset:He,bearing:ce??Nt(ae.data)??180,season:U,day:G,weather:$})}})}function Xe(){ke("주변 지도 읽는 중",async B=>{const[ee,ae]=await Promise.allSettled([Qa(C,B),ei(C,{signal:B})]);if(ee.status==="rejected")throw ee.reason;const je=ee.value,ve=[];return Ha(je)?(ae.status==="rejected"&&ve.push("먼 지형은 불러오지 못했습니다."),()=>{v(je),j(ae.value||null),be(!0),P(He),k!==He&&_(null),N(ve.join(" "))}):()=>N(je.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Ne=C&&La(C,k);function nt(){se(),_(null),ke("예보 확인 중",async B=>{const ee=await co(Ne,{signal:B,accepted:!0});return()=>{_(ee),W("now"),V("now")}})}he.useEffect(()=>{l||le()},[l]);function bt(){if(!C&&(u.trim()||g.province||p.length)){if(!p.length)return Fe();const ee=Z.current?.querySelector(".ns-options");ee?.scrollIntoView({block:"nearest"}),ee?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!y&&!R&&!A)return ke("선택한 현장 불러오는 중",async ee=>{const ae=await Mn(C,ee,C.regional||U==="now"&&G==="now"&&$==="clear",!1,!0);return()=>{v(ae.data),be(!C.regional),j(ae.terrain),_(ae.forecast),yt({...ae,osm:ae.osm||C.osm,offset:He,bearing:Nt(ae.data,He,ce)??ce??180,season:U,day:G,weather:$})}});if(R&&R.expiresAt<=Date.now())return _(null),N("예보가 만료되었습니다. 다시 조회해 주세요.");const B={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:fo(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:Ne||{latitude:36.8,longitude:127},bearing:ie,season:U,day:G,weather:$,data:me?z:null,terrain:me?w:null,offset:k,forecast:R};A?.detail&&B.data&&A.data===B.data&&A.offset===B.offset&&A.pin?.latitude===B.pin.latitude&&A.pin?.longitude===B.pin.longitude&&A.forecast===B.forecast&&A.terrain===B.terrain&&A.season===B.season&&A.day===B.day&&A.weather===B.weather&&(B.detail=A.detail),yt(B)}function yt(B){const ee=re();if(!ee)return N("3D 화면을 준비 중입니다.");try{const ae=Mt(B);ee.site.apply(ae),B.data&&(!A?.data||T&&(B.data!==A.data||B.offset!==A.offset||B.bearing!==A.bearing))&&oe(ee,B),B.data||Q(ee),H(B),J(ee.site.summary()),f(ee.light()),B.detail&&fe.current&&(fe.current=null,Y("")),s()}catch{se(),N("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}he.useEffect(()=>{if(!A?.detail||l)return;let B=!1;const ee=vi(A.detail,()=>a.current?.review?.site,({forecast:ae,terrain:je,data:ve=A.data,detail:ye=null})=>{if(B||!a.current?.review)return;const pe={...A,detail:ye,forecast:ae,terrain:je,data:ve};try{a.current.review.site.apply(Mt(pe),!0),ve!==A.data&&(v(ve),J(a.current.review.site.summary())),_(ae),j(je),H(pe),ye||N(ae?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Le={...A,detail:ye};a.current.review.site.apply(Mt(Le)),H(Le),N(ye?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{B=!0,ee()}},[a,A,l]),he.useEffect(()=>{if(!A)return;const B=new AbortController;let ee=!1;async function ae(){if(!(document.hidden||ee||B.signal.aborted)){ee=!0;try{let ve=A;if(A.forecast)try{const ye=await co(A.pin,{signal:B.signal,accepted:!0});if(B.signal.aborted)return;(ye.time!==A.forecast.time||ye.expiresAt!==A.forecast.expiresAt)&&(ve={...A,forecast:ye},H(ve),_(pe=>pe===A.forecast?ye:pe))}catch{if(B.signal.aborted)return;if(_(null),A.data){const ye={...A,forecast:null};a.current?.review?.site.apply(Mt(ye)),H(ye),N("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Q(a.current?.review),H(null),a.current?.review?.site.apply(null),N("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(ve.day==="now"||ve!==A)&&a.current?.review?.site.apply(Mt(ve),!0)}catch{Q(a.current?.review),H(null),N("현장을 다시 적용해 주세요.")}finally{ee=!1}}}const je=setInterval(ae,6e4);return document.addEventListener("visibilitychange",ae),()=>{clearInterval(je),B.abort(),document.removeEventListener("visibilitychange",ae)}},[a,A]);const rt=(B,ee,ae,je)=>D.jsx("div",{className:"ns-choices",role:"group","aria-label":B,children:Object.entries(ee).map(([ve,ye])=>D.jsx("button",{type:"button","aria-pressed":String(ae)===ve,onClick:()=>je(ve),children:ye},ve))}),[Je,ut]=re()?.dimensions||[],Se=he.useMemo(()=>A?.data?.full&&Je&&ut?$o(A.data,A.bearing,A.offset,Je,ut):null,[A,Je,ut]),Pe=q?.cutRoads||Se?.road,Ee=q?.omitted||Se?.building,De=q?.cutBridges||Se?.bridge,Ge=De?Pe?"도로·교량":"교량":"도로",Be=he.useMemo(()=>Yo(A?.data,A?.addressPin,A?.offset),[A]),Re=re()?.bounds();return D.jsxs(D.Fragment,{children:[E&&A&&!c&&D.jsx(Ta,{api:a,bearing:A.bearing,points:E,initialIndex:0,onPick:Ce,onClose:()=>L(null)}),A?.data?.places?.length>0&&T&&!d&&!c&&Re&&re().element.parentElement&&Rn.createPortal(D.jsx(Ci,{canvas:re().element,state:A,dimensions:re().dimensions}),re().element.parentElement),A&&!c&&Re&&re().element.parentElement&&Rn.createPortal(D.jsxs("div",{className:"ns-stamp","data-bearing":A.bearing,"data-buildings":A.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Re.width-24)+"px"},children:[A.data&&!d&&D.jsx(ji,{canvas:re().element,action:T?"내 건물 확대":"주변 조감도",onPress:()=>T?Q(re()):oe(re())}),C&&!d&&!A.regional&&D.jsxs("button",{type:"button",className:"ns-move",disabled:!!O,onClick:()=>L([{...A.pin,label:"현재 현장",addressPin:A.addressPin,osm:A.osm,officialAddress:A.officialAddress}]),children:[O||"위치 옮기기",Be&&!O&&D.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),D.jsxs(zi,{canvas:re().element,shown:A,overlap:!!(Pe||De||Ee),children:[A.data?.missing||A.data?.truncated||!A.data&&A.emptyMap?D.jsx("span",{className:"ns-risk",children:A.emptyMap?"지도 자료 없음":A.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Pe||De||Ee?D.jsx("span",{className:"ns-risk",children:Pe||De?Ge+" 겹침 가능 · "+(Ee?"건물 겹침 가능":De?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Be?D.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),re().element.parentElement),l&&D.jsxs("div",{className:"ns-editor",ref:Z,children:[D.jsxs("div",{className:"nr-row",children:[D.jsx("b",{children:"현장 위치"}),A?.data&&!d&&D.jsx("button",{type:"button",onClick:()=>{T?Q(re()):oe(re()),s()},children:T?"내 건물 확대":"주변 조감도"}),D.jsx("button",{type:"button",onClick:_e,children:"내 위치"})]}),D.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",D.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),D.jsx(Va,{region:g,onChange:B=>{xe(),x(B),h("")}}),D.jsxs("div",{className:"ns-search",children:[D.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Ga(g),onKeyDown:B=>{B.key==="Enter"&&!B.nativeEvent.isComposing&&(u.trim()||b)&&!O&&(B.preventDefault(),Fe())},onChange:B=>Me(B.target.value)}),D.jsx(ya,{label:"주소",disabled:!!O,onText:Me},JSON.stringify([g.province,g.city,g.town,O,u])),!M&&D.jsx("button",{type:"button",disabled:!u.trim()&&!b||!!O,onClick:()=>Fe(),children:b?"지도":de?"검색":"위치 설정"})]}),p.length>0&&D.jsx(Oa,{api:a,bearing:ce,openMap:b&&p[0]?.regional,points:p,onPick:we,onDirect:Ce,editor:!0,onAlternate:B=>{const ee=g.town&&(!/[읍면]$/.test(g.town)||g.village)?B.number:B.address;h(ee),Fe(ee)}}),(g.province||p[0]?.regional||C?.regional)&&D.jsx(Zo,{}),p[0]?.source==="OpenStreetMap"&&hn(!0,!1),D.jsxs("details",{children:[D.jsx("summary",{children:"주소로 위치 찾기"}),D.jsx("small",{children:wn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),D.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),D.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),D.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:B=>{const ee=B.target.files[0];ee&&(xe(),r(null),ke("주소록 확인 중",async()=>{if(ee.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ae=JSON.parse(await ee.text());if(!Array.isArray(ae)||!ae.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(ae),N("주소록 "+ae.length+"건을 열었습니다.")}}))}})]}),C&&D.jsxs(D.Fragment,{children:[D.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),D.jsxs("div",{className:"nr-grid two",children:[!C.regional&&D.jsx("button",{type:"button",disabled:!!O,onClick:Xe,children:"주변 지도 보기"}),wn.weather&&D.jsx("button",{type:"button",disabled:!!O,onClick:nt,children:"현재 예보 조회"})]})]}),O&&D.jsx("div",{role:"status",children:O}),K&&D.jsx("div",{role:"status",className:"ns-notice",children:K}),y&&D.jsxs(D.Fragment,{children:[Je&&ut?D.jsx(Ai,{addressPin:fo(C),data:z,offset:k,setOffset:B=>{le(),_(null),P(B)},bearing:ie,dimensions:[Je,ut]}):D.jsx("small",{children:"건물 규격을 확인 중입니다."}),w&&D.jsxs("small",{children:["약 ",Math.round(w.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:w.source})," · ",w.accessedAt.slice(0,10)]}),D.jsxs("label",{children:[D.jsx("input",{type:"checkbox",checked:me,onChange:B=>be(B.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),D.jsxs("b",{children:["건물 정면",X!=null&&" · 도로 평행 "+Math.round(ie*10)%3600/10+"°"]}),D.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[X!=null&&D.jsx("button",{type:"button","aria-pressed":ce==null,onClick:()=>ue(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((B,ee)=>D.jsx("button",{type:"button","aria-pressed":(X==null?ie:ce)===ee*90,onClick:()=>ue(ee*90),children:B},B))]}),ge&&D.jsx("small",{className:"ns-street",children:ge}),y&&X==null&&D.jsxs("label",{children:["도로 방향 미확인 · ",ie,"° ",D.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:ie,onChange:B=>ue(+B.target.value)})]}),D.jsx("b",{children:"계절과 시간"}),rt("계절",{now:"현재",...ki},U,B=>{V(B),_(null)}),rt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},G,W),D.jsx("b",{children:"날씨"}),rt("날씨",dn,R?"":$,B=>{ne(B),_(null)}),R&&D.jsxs("div",{className:"ns-forecast",children:[D.jsxs("b",{children:[dn[R.weather]," · ",R.temperature," °C · 풍속 ",R.wind," m/s"]}),D.jsxs("small",{children:[R.time.replace("T"," ")," 한국 시각부터 ",R.periodHours,"시간 예보 · 강수량 ",R.precipitation,"mm"]}),hn(!1,!0)]}),D.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",me&&y?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),q&&A?.data===z&&me&&A.bearing===ie&&A.offset===k&&D.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",q.buildings,"개",q.illustrated?" · 대장 면적 기반 배치 추정 "+q.illustrated+"개":""," · 겹친 윤곽 ",q.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",q.cutRoads,"곳",q.cutBridges?" · 교량 "+q.cutBridges+"곳":""]}),D.jsxs("div",{className:"ns-actions",children:[D.jsx("button",{type:"button",onClick:()=>{xe(),x($t),r(null),h(""),W("now"),V("now"),ne("clear"),f(re()?.light()),s()},children:"기본 복원"}),D.jsx("button",{type:"button",disabled:!!O,onClick:bt,children:"3D에 적용"})]})]})]})}const Ut=(e,t)=>e[0]-t[0]||e[1]-t[1],dt=e=>e[0]+","+e[1],Pi=(e,t,i)=>{const o=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],l=i[1]-t[1];return o*a+r*l>0&&Math.abs(o*l-r*a)<1e-7},Fi=Math.tan(Math.PI/8);function Ln(e,t,i){const o=t[0]-e[0],r=t[1]-e[1],a=i[0]-t[0],l=i[1]-t[1],c=o*a+r*l;return c>0&&Math.abs(o*l-r*a)<=c*Fi}const _i=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(i=>!!e[i]==!!t[i]);function Tn(e){return ea(e)}const Di=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function Ii(e,t){return!Di.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(i=>e[i]===t[i])}function Ei(e){if(e.roads.length<2)return e;const t=new Map;if(ea(e.roads,t),!t.size)return e;function i(r){const a=new Set,l=[];for(const c of r){const s=t.get(c);s?a.has(s)||(a.add(s),l.push(s)):l.push(c)}return l}const o={...e,roads:i(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:i(e.full.roads)}),o}function ea(e,t){const i=[],o=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const s=[];for(const f of c.points){const d=s.at(-1);(!d||Ut(d,f))&&s.push(f)}if(s.length<2)continue;const n={...c,points:s,sourceRoad:c};i.push(n);for(const f of[0,s.length-1]){const d=dt(s[f]);o.has(d)||o.set(d,[]),o.get(d).push({row:n,i:f})}}for(const{points:c}of i)for(let s=1;s<c.length-1;s++)o.delete(dt(c[s]));const r=new Map;for(const c of o.values()){if(c.length!==2)continue;const[s,n]=c;if(s.row===n.row||!_i(s.row,n.row)||t&&!Ii(s.row,n.row))continue;const f=({row:d,i:u})=>d.points[u?u-1:1];Ln(f(s),s.row.points[s.i],f(n))&&r.set(dt(s.row.points[s.i]),c)}const a=new Set,l=[];for(const c of i){if(a.has(c))continue;const s=r.has(dt(c.points[0]));if(s&&r.has(dt(c.points.at(-1)))||t&&!s&&!r.has(dt(c.points.at(-1))))continue;const n=[];let f=c,d=s;const u=[];for(;f&&!a.has(f);){a.add(f),n.push(f.sourceRoad);const p=d?f.points.slice().reverse():f.points;for(const g of p){const x=u.at(-1),b=u.at(-2);x&&!Ut(x,g)||(b&&Pi(b,x,g)&&Math.hypot(g[0]-b[0],g[1]-b[1])<2e3&&u.pop(),u.push(g))}const m=r.get(dt(p.at(-1)))?.find(g=>g.row!==f);f=m?.row,d=!!m?.i}Ut(u[0],u.at(-1))>0&&u.reverse();const h={...c.sourceRoad,points:u};if(t){if(n.length>1)for(const p of n)t.set(p,h)}else l.push(h)}if(!t){for(const c of i)a.has(c)||l.push(c.sourceRoad);return l.sort((c,s)=>Ut(c.points[0],s.points[0])||Ut(c.points.at(-1),s.points.at(-1))||c.width-s.width)}}function Ri(e){if(!e.some(r=>r[8]))return new Bn;const t=new Bn(1,1,1,4,1,4),i=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let r=0;r<i.count;r++){const a=i.getX(r),l=i.getZ(r),c=Math.max(Math.abs(a),Math.abs(l));if(!c)continue;const s=Math.hypot(a,l);i.setX(r,c*a/s),i.setZ(r,c*l/s),o.getY(r)||o.setXYZ(r,a/s,0,l/s)}return t.morphAttributes.position=[i],t.morphAttributes.normal=[o],t}function Bi(e,t,{e:i,s:o}){const r=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(r),l=e.get(i.line)||[];for(const c of[-1,1]){const s=o+c*i.r/r,n=Math.min(1.5,.38*i.r);s<-n||s>t.length+n||l.push({c:t,side:c,at:s,half:a})}l.length&&e.set(i.line,l)}function Ni(e,t,i,o){if(!t?.length)return[];const{a:r,b:a,normalA:l,normalB:c,side:s,width:n}=e,f=[(r[1]-a[1])/o,(a[0]-r[0])/o],d=(M,S=f)=>M.map((w,j)=>w-s*(n/2+.15)*S[j]),u=d(r,l),h=d(a,c),[p,m]=i(u),[g,x]=i(h),b=[];for(const M of t){if(M.side!==s)continue;const{c:S,at:w,half:j}=M,y=(g-p)*S.dz-(x-m)*S.dx;if(Math.abs(y)<.76*Math.hypot(g-p,x-m)||Math.abs(y)<.01)continue;const v=((S.x-p)*S.dz-(S.z-m)*S.dx)/y,k=(p-S.x+(g-p)*v)*S.dx+(m-S.z+(x-m)*v)*S.dz;if(Math.abs(k-w)>1.6)continue;const P=v*o,C=j*o/Math.abs(y);if(P+C+1.2<0||P-C-1.2>o)continue;const I=u.map((z,U)=>z+(h[U]-z)*v);b.push({lo:P-C,hi:P+C,point:I})}return b}function Ui(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:o,hi:r,point:a})=>t>o-1.2&&t<r+1.2&&Ue(e,a,!1)<2.25)}function Li(e,t){const i=[];for(const{lo:r,hi:a}of e)for(const l of[r-1.2,r,a,a+1.2])l>.001&&l<t-.001&&i.push(l);function o(r){let a=0;for(const{lo:l,hi:c}of e)a=Math.max(a,1-Math.max(l-r,r-c,0)/1.2);return a}return{rows:i,depth:o}}const ta=new Set(["primary","secondary","tertiary"]),na=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Vn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Vt=e=>e!=null&&!["no","false","0"].includes(String(e));function Ti(e){return e.frontage===!1?!1:(ta.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Vt(e.bridge)&&!Vt(e.tunnel)&&!e.tracktype&&!Vt(e.ramp)&&!Vt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||na.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Gn(e,t){const i=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(i)&&i>=.8&&i<=10?i:null}function kn(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?Gn(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&Gn(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Vi(e){const t=[];for(const i of e.slice(0,650)){const o=i?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(Vn))continue;let r=0,a=0;for(const[l,c]of o)r+=l,a+=c;t.push([r/o.length,a/o.length])}return t}function Gi({a:e,dx:t,dy:i,length:o},r){let a=0;for(const[l,c]of r){const s=l-e[0],n=c-e[1],f=s*t+n*i;if(f>=-30&&f<=o+30&&Math.abs(t*n-i*s)<=60&&++a>=3)return!0}return!1}function Oi(e,t){const{line:i,a:o,dx:r,dy:a,length:l}=e;let c=0,s;for(const n of t){if(n.line===i||!(n.oneway||e.oneway)||Math.abs(n.dx*r+n.dy*a)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*r+d*a,h=u+n.length*(n.dx*r+n.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(l,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const x=((p+m)*.5-u)/(h-u),b=r*d-a*f+x*n.length*(r*n.dy-a*n.dx),M=(i.width+n.line.width)*.5;if(Math.abs(b)<M*.55||Math.abs(b)>M+10)continue;const S=b>0?1:2;if(g){const w=s;if(s={q:n,side:S,span:m-p},!w||w.side!==S||w.q.line!==n.line||w.q.index+1!==n.index||w.q.dx*n.dx+w.q.dy*n.dy<1-1e-8||Math.abs(n.dx*r+n.dy*a)<1-1e-8||w.span+m-p<l-1e-8)continue}c|=S}return c}function Wi(e,t,i){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=i*r;(o<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function qi(e){if(!Array.isArray(e?.roads))return[];const t=Vi(Array.isArray(e.buildings)?e.buildings:[]),i=[],o=[];let r=2048;const a=[],l=[];for(const s of e.roads.slice(0,650)){if(!s||!Ti(s)||!Array.isArray(s.points))continue;const n=kn(s,1),f=kn(s,-1),d=n!==null||f!==null;(n||f?a:l).push({line:s,explicit:d})}for(const{line:s,explicit:n}of a.concat(l).slice(0,130)){const f=Vt(s.oneway)||s.paintFlow==="one-way";for(let d=1;d<s.points.length&&r>0&&i.length<768;d++,r--){const u=s.points[d-1],h=s.points[d];if(!Vn(u)||!Vn(h))continue;const p=h[0]-u[0],m=h[1]-u[1],g=Math.hypot(p,m);g>=.05&&i.push({line:s,explicit:n,oneway:f,index:d,a:u,b:h,dx:p/g,dy:m/g,length:g})}}i.sort((s,n)=>Number(n.explicit)-Number(s.explicit));const c=new Map;for(const s of i){const{line:n,a:f,b:d,dx:u,dy:h,explicit:p}=s,m=n.lanes>=4&&n.width>=10&&na.has(n.surface);if(!p&&(!ta.has(n.roadClass)||n.width<5||!m&&!Gi(s,t)))continue;const g=Oi(s,i),x=n.width>=10||n.lanes>=4?2.4:2;for(const b of[1,-1]){if(g&(b>0?1:2)||kn(n,b)===!1)continue;const M=Gn(n,b)??x,S=b*(n.width*.5+M*.5+.15),w=([v,k])=>[v-h*S,k+u*S],j={a:w(f),b:w(d),width:M,owner:n,side:b},y=c.get(b);if(y?.line===n&&Wi(y,{...s,edge:j},S),c.set(b,{...s,edge:j}),o.push(j),o.length===384)return o}}return o}const mo=e=>Number.isFinite(e)&&Math.abs(e)<=tt+.01,Xi=e=>Array.isArray(e)&&e.length===2&&mo(e[0])&&mo(e[1]),oo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Xi),Sn=e=>oo(e,3)&&Math.abs(eo(e))>2,zn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],pn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),On=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function Hi({latitude:e,longitude:t}={}){const i=[[0,-tt],[0,tt],[1,-tt],[1,tt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(o)/r,l=(t+180)*r/360,c=(1-Math.asinh(Math.tan(o))/Math.PI)*r/2;i.push([0,(Math.round(l)-l)*a],[1,(c-Math.round(c))*a])}return(o,r)=>i.some(([a,l])=>Math.abs(o[a]-l)<.05&&Math.abs(r[a]-l)<.05)}function rn(e,t,i,o){const r=pn(t,i);if(r<2)return!1;const a=(i[0]-t[0])/r,l=(i[1]-t[1])/r,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*l,s=d=>(d[0]-t[0])*l-(d[1]-t[1])*a,n=c(e.a),f=c(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=r+1.5&&Math.abs(n-f)>=.96*pn(e.a,e.b)&&Math.max(Math.abs(s(e.a)),Math.abs(s(e.b)))<=o}function Ki(e,t,i,o){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const c=On(l.a,l.b,.5);for(const s of i){const n=s.points;if(a-=n.length,a<0)return;if(s.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!o(u,p)&&rn(l,u,p,8)}))continue;const f=Ue(s,c,!0);if(f<.25||f>64)continue;r.every(u=>!oo(u?.points,2)||(a-=u.points.length,a<0)?!1:Ue(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function $i(e){const t=[],i=Hi(e?.origin||{}),o=new Set;let r=1600;function a(n,f,d,u=!1,h){const p=pn(n,f);if(p<.5||p>r||t.length>=160||i(n,f))return;const m=[n,f].map(g=>g.map(x=>Math.round(x*10)).join(",")).sort().join("/");o.has(m)||(o.add(m),r-=p,t.push({a:n.slice(),b:f.slice(),kind:d,...d==="wall"&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u?{residential:!0}:{}}))}e:for(const n of zn(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!oo(n.points,2)))for(let f=1;f<n.points.length;f++){if(n.inferred){const d=n.points[f-1],u=n.points[f];if(i(d,u)||t.some(h=>rn(h,d,u,1.6)||rn({a:d,b:u},h.a,h.b,1.6)))continue}if(a(n.points[f-1],n.points[f],n.kind,!1,n.height),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=zn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!Sn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(eo(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return Ki(e,t,l,i),t;const c=t.filter(n=>["wall","fence"].includes(n.kind));let s=5e5;for(const n of zn(e.estates,20)){if(!Sn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(Sn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(s-=u,s>=0&&Ue(n,p,!0)===0);if(!l.some(p=>p.points.every(h))){if(s<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],x=pn(m,g);if(i(m,g))continue;for(const v of c)!v.residential&&rn(v,m,g,1.5)&&(v.residential=!0);if(x<6||t.length>=160||r<.5)continue;const b=(g[0]-m[0])/x,M=(g[1]-m[1])/x,S=v=>(v[0]-m[0])*b+(v[1]-m[1])*M,w=v=>Math.abs((v[0]-m[0])*M-(v[1]-m[1])*b)<1.5;if(t.some(v=>w(v.a)&&w(v.b)&&Math.min(S(v.a),S(v.b))<x&&Math.max(S(v.a),S(v.b))>0))continue;const j=Math.ceil(x/32),y=Math.min(3,x*.2)/x;for(let v=0;v<j&&(a(On(m,g,v/j+y),On(m,g,(v+1)/j-y),"hedge",!0),!(t.length>=160||r<.5));v++);}}return t}function oa(e,t,i,o,r=[0,0],a){const l=qi(e),c=$i(e),s=[];if(!l.length&&!c.length)return s;const n=(w,j)=>w&&w[0]*w[0]+w[1]*w[1]>4/3?Math.hypot(...w)*(j/2+.15):0,f=l.reduce((w,j)=>Math.max(w,j.width*.5+.75,n(j.normalA,j.width),n(j.normalB,j.width)),2),d=new Map,u=w=>Math.floor(w/14),h=e.full||e;let p=42e3,m=12e5;function g(w,j,y=!1,v=!1){const k=w.points;if(!k?.length)return;let P=1/0,C=1/0,I=-1/0,z=-1/0;for(const[G,W]of k)P=Math.min(P,G),I=Math.max(I,G),C=Math.min(C,W),z=Math.max(z,W);const U=j+f,V={row:w,r:j,closed:y,gate:v,cost:k.length+(w.holes||[]).reduce((G,W)=>G+W.length,0)};for(let G=u(P-U);G<=u(I+U);G++)for(let W=u(C-U);W<=u(z+U);W++){if(--p<0)return;const $=G*100+W;d.has($)||d.set($,[]),d.get($).push(V)}}for(const w of h.roads||[])w.bridge||g(w,Math.min(20,w.width/2||2.5)+.33);for(const w of h.buildings||[])g(w,.32,!0);for(const w of e.extra||[])g(w,.32,!0);for(const w of h.land||[])["water","beach"].includes(w.kind)&&g(w,.3,!0);for(const w of e.gates||[])g({points:[w]},2.5,!1,!0);const x=new Set;for(const w of e.roads||[])!w.bridge&&Ue(w,r,!1)<(w.width/2)**2&&x.add(w);const b=(w,j,y,v,k)=>{const[P,C]=t(w);if(Math.max(Math.abs(w[0]),Math.abs(w[1]))+j>tt||to(e,w)||!x.has(y)&&Math.abs(P)<i/2+j+1&&Math.abs(C)<o/2+j+1)return!1;for(const{row:I,r:z,closed:U,gate:V,cost:G}of d.get(u(w[0])*100+u(w[1]))||[]){if(I===y||V&&y)continue;if((m-=G)<0||(V?(I.points[0][0]-w[0])**2+(I.points[0][1]-w[1])**2:Ue(I,w,U))<(z+j)**2&&!(k.length&&Ui(I,v,k)))return!1}return!0};let M=9e3;function S(w){const{a:j,b:y,owner:v,kind:k="walk",residential:P,side:C,normalA:I,normalB:z}=w,U=w.width??(k==="hedge"?.76:P?.5:.24),V=y[0]-j[0],G=y[1]-j[1],W=Math.hypot(V,G);if(!(W>.05))return;const $=Math.ceil(W/1.25),ne=R=>[j[0]+V*R/$,j[1]+G*R/$],ce=v?Ni(w,a?.get(v),t,W):[],ue=Math.hypot(U/2,W/(2*$)),me=n(I,U),be=n(z,U),X=me&&!b(j,me,v,0,ce),ie=be&&!b(y,be,v,W,ce);let ge=-1;for(let R=0;R<=$;R++){if(--M<0||m<0||p<0||s.length>=420)return;if(R<$&&!(R===0&&X)&&!(R===$-1&&ie)&&b(ne(R+.5),ue,v,(R+.5)*W/$,ce))ge<0&&(ge=R);else if(ge>=0){if((R-ge)*W/$>=Math.min(W,k==="walk"?1.6:.8)){const _={a:ne(ge),b:ne(R),kind:k,width:U,...w.height!=null?{height:w.height}:{},residential:P,side:C,dropA:ge>0,dropB:R<$,normalA:ge===0?I:null,normalB:R===$?z:null},K=ge*W/$;if(ce.length&&(_.bands=ce.filter(N=>N.hi+1.2>K&&N.lo-1.2<R*W/$).map(N=>({lo:N.lo-K,hi:N.hi-K}))),k==="walk"&&(_.normalA||_.normalB)){const N=E=>E?(V*E[0]+G*E[1])/W:0,O=C*(N(_.normalB)-N(_.normalA)),Y=(R-ge)*W/$;Y+Math.min((-U/2-.15)*O,U/2*O)>.001?s.push(_):O<0&&_.dropA!==_.dropB&&!_.bands?.length&&(_.backLimit=(Y-.02)/-O,s.push(_))}else s.push(_)}ge=-1}}}for(const w of l)S(w);for(const{a:w,b:j,width:y}of s)g({points:[w,j]},y/2);for(const w of c)S(w);return s}function go(e,t){const i=[],o=new Map;for(const a of e){const l=a.width/2;if(!(l>=1.5))continue;let c=0;for(let s=1;s<a.points.length;s++){const[n,f]=a.points[s-1],[d,u]=a.points[s],h=Math.hypot(d-n,u-f);h<.01||(i.push({line:a,x:n,z:f,u:d,v:u,start:c,length:h,r:l,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-l,right:Math.max(n,d)+l,low:Math.min(f,u)-l,high:Math.max(f,u)+l}),c+=h)}}function r(a,l,c,s,n){if(a.r<3)return;const f=o.get(a.line)||[],d=a.start+Math.max(0,Math.min(l,a.length)),u=(c.r+a.r*n+.55)/s,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-l,-u),x=Math.min(a.length-l,u);const b=a.dx*c.dx+a.dz*c.dz;if(Math.abs(b)>1e-8){const M=(a.x+l*a.dx-c.x)*c.dx+(a.z+l*a.dz-c.z)*c.dz,S=a.r*s+.55,w=(-S-M)/b,j=(c.length+S-M)/b,y=(-.55-M)*b,v=(c.length+.55-M)*b,k=(c.r+.55)*s;g=Math.max(g,Math.min(w,j),Math.min(y,v)-k),x=Math.min(x,Math.max(w,j),Math.max(y,v)+k)}x>g&&(p=Math.min(p,a.start+l+g),m=Math.max(m,a.start+l+x))}f.push([p,m]),o.set(a.line,f)}i.sort((a,l)=>a.left-l.left);for(let a=0;a<i.length;a++){const l=i[a];for(let c=a+1;c<i.length&&i[c].left<=l.right;c++){const s=i[c];if(l.line===s.line||l.high<s.low||l.low>s.high||l.r<3&&s.r<3||l.line.bridge===!0!=(s.line.bridge===!0))continue;const n=l.dx*s.dz-l.dz*s.dx,f=Math.abs(n);if(f<.2)continue;const d=s.x-l.x,u=s.z-l.z,h=(d*s.dz-u*s.dx)/n,p=(d*l.dz-u*l.dx)/n;if(h<-s.r||h>l.length+s.r||p<-l.r||p>s.length+l.r)continue;const m=Math.abs(l.dx*s.dx+l.dz*s.dz);r(l,h,s,f,m),r(s,p,l,f,m)}}for(const a of o.values())a.sort((l,c)=>l[0]-c[0]);return o}function aa(e,t,i){if(!e)return[[0,1,1]];const o=[];let r=0;for(const[a,l]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),s=Math.min(1,(l-t)/i);s<=r||(c>r&&o.push([r,c,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=s:o.push([Math.max(r,c),s,0]),r=s)}return r<1&&o.push([r,1,1]),o}function ia(e,t){const i=[];for(let o=1;o<e.length-1;o++){const[r,a]=e[o],l=e[o-1],c=e[o+1],s=r-l[0],n=a-l[1],f=c[0]-r,d=c[1]-a,u=Math.hypot(s,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(s*f+n*d)/(u*h);p<.5||t*Math.abs(s*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(i[o]=[(n/u+d/h)/p,-(s/u+f/h)/p])}return i}const Yi=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Zi(e,t,i){const o=e.points;if(e.bridge||!Yi.has(e.roadClass)||o.length<3||i.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const l=[o[0]];let c=0;for(let s=1;s<o.length-1;s++){const n=o[s],[f,d]=n,u=f-o[s-1][0],h=d-o[s-1][1],p=o[s+1][0]-f,m=o[s+1][1]-d,g=Math.hypot(u,h),x=Math.hypot(p,m);c+=g;const b=Math.atan2(u*m-h*p,u*p+h*m),M=Math.abs(b);if(M<.045||M>1.96||Math.min(g,x)<.85){l.push(n);continue}const S=Math.tan(M/2),w=Math.min(Math.max(13,r*3.1),.43*Math.min(g,x)/S,Math.min(3.4,r*.29)/(1-Math.cos(M/2))),j=w*S,y=Math.max(3,Math.ceil(M/.063));if(w<a+3.2||y>i.left||t?.some(([z,U])=>z<c+j&&U>c-j)){l.push(n);continue}const v=u/g,k=h/g,P=Math.sign(b),C=f-v*j,I=d-k*j;l.push([C,I]);for(let z=1;z<y;z++){const U=M*z/y,V=w*Math.sin(U),G=P*w*(1-Math.cos(U));l.push([C+v*V-k*G,I+k*V+v*G])}l.push([f+j*p/x,d+j*m/x]),i.left-=y}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function Wn(e){const t=Ei(e),i=new Map,o=go(t.roads,i),r={left:640},a=new Map,l=t.roads.map(s=>{const n=Zi(s,i.get(s),r);return n!==s&&a.set(s,n),n});if(!a.size)return{visual:t,junctions:o};const c={...t,roads:l};return t.full&&(c.full={...t.full,roads:t.full.roads.map(s=>a.get(s)||s)}),{visual:c,junctions:go(l)}}const pt=1024,jn=pt/2;let xo;function Ji(){const e=new Uint8Array(pt*pt*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let a=function(c,s,n,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),x=1/(n*n),b=1/(f*f);for(let M=Math.max(4,Math.floor(s)-g);M<=Math.min(jn-5,s+g);M++){const S=M-s;for(let w=Math.max(4,Math.floor(c)-m);w<=Math.min(jn-5,c+m);w++){const j=w-c,y=h*j+p*S,v=h*S-p*j;if(y*y*x+v*v*b>1)continue;const k=(r+M*pt+w)*4;u&&M>88?(e[k]=Math.min(255,u*(v>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},l=function(c,s,n,f,d,u){const h=Math.cos(n)*f,p=Math.sin(n)*f;if(a(c+h*.5,s+p*.5,f*.56,d,n,0),c+=h,s+=p,u>0){const m=(i()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const x=n+m+g*(.48+i()*.6),b=g===0?.75+i()*.12:.55+i()*.24;l(c-g*g*h*.19,s-g*g*p*.19,x,f*b,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*s;for(let g=0;g<(u?9:19);g++){const x=i()*6.283,b=Math.sqrt(i())*(u?16:27),M=3+i()*5;a(c+Math.cos(x)*b,s+Math.sin(x)*b,M,M*(.32+.29*i()),x+i()*.8,m*(.6+i()*.76))}}};const r=jn*((o&1)+(o>>1)*pt);l(256,6,1.57+(i()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*i()),85+i()*15,4,4)}return e}function sa(){xo??=Ji();const e=new Dt(xo,pt,pt);return e.generateMipmaps=!0,e.minFilter=xt,e.magFilter=vt,e.needsUpdate=!0,e}const Yt=new ze(6640192),vo=[6454582,8426309,5467701,6193214,3628611].map(e=>new ze(e)),Cn=2*Math.PI,qn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Xn(e,t,i,o,r,a,l,c=0){const{pos:s,rgb:n,norm:f,uv:d,index:u}=e;let h=1021+((r+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*vo.length),g=vo[m],x=m===4&&p()>.32,b=o*(x?3.56:2.83+.85*p()),M=a+Cn*p();e.shadows.push({x:t,z:i,r:o,h:b,evergreen:x});function S(y,v,k,P,C,I,z,U,V,G,W){return s.push(t+y,c+v,i+k),f.push(P,C,I),n.push(z.r*U,z.g*U,z.b*U),d.push(V,G,W),s.length/3-1}function w(y){u.push(y,y+1,y+2,y+2,y+3,y)}const j=s.length/3;for(let y=0;y<6;y++){const v=M+y*Cn/6,k=Math.cos(v),P=Math.sin(v);S(.074*o*k,0,.074*o*P,k,0,P,Yt,.58,y,0,-1),S(.022*o*k,b*.69,.022*o*P,k,0,P,Yt,.93,y,b*.69,-1);const C=j+y*2,I=j+(y+1)%6*2;u.push(C,C+1,I,C+1,I+1,I)}for(let y=0;y<10;y++){const v=M+2.39996*y,k=Math.cos(v),P=Math.sin(v),C=y/9,I=b*(.245+.21*C),z=x?.72*(1-C)+.075:.72*(1-C)+.13*p(),U=o*Math.sqrt(1-z*z)*(x?.66:.92),V=b*(.7+.31*C+.19*(p()-.5)),G=o*z;if(y<5){const ne=s.length/3;for(let ce=0;ce<3;ce++){const ue=v+Cn*ce/3,me=Math.cos(ue),be=Math.sin(ue);S(o*.044*me,I,o*.044*be,me,0,be,Yt,.74,ce,I,-1)}S(k*G*.74,I+(V-I)*.74,P*G*.74,k,0,P,Yt,.78,1,V,-1),u.push(ne,ne+1,ne+3,ne+1,ne+2,ne+3,ne+2,ne,ne+3)}const W=Math.floor(p()*4),$=(l?.79:1)*(.69+.41*p());w(s.length/3);for(const[ne,ce]of[[-1,0],[1,0],[1,1],[-1,1]]){const ue=k*G*ce-P*U*ne,me=P*G*ce+k*U*ne,be=(W%2+.5+.496*ne)*.5,X=(Math.floor(W/2)+.004+.992*ce)*.5;S(ue,I+(V-I)*ce,me,k*.87-P*ne,-.19+ce,P*.87+k*ne,g,$*(.27+.89*ce+.19*C),be,X,x?1:0)}}}function Hn(e,t,i,o){if(!i.pos.length)return;const r=new ft;for(const[s,n]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))r.setAttribute(s,new qe(n,3));r.setIndex(i.index);const a=new mt({side:It,vertexColors:!0}),l=sa();a.addEventListener("dispose",()=>l.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=s=>{s.uniforms.seasonTint={value:o},s.uniforms.sprays={value:l},s.uniforms.leafSeason=e.userData.leafSeason,s.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new st(r,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}const Qi={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},es=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),ts=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function ns(e){const t=e.roadClass==="track",i=ts.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[r,a]=Qi[es.get(e.surface)||(o?"loose":"plain")],l=r>=3,c=e.lanes,s=!l&&!i&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new ze(a);r===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=l||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new ze(8948104);return{paving:f,curb:u,margin:d,info:[r,s,n,i?2:t?1:0]}}function os(){const e=[];return{startRoad(t,i){const o=ns(t);return e.push({first:i,info:o.info}),o},bindRoads(t){const i=t.attributes.position.count,o=new Uint8Array(i*4);for(let r=0;r<e.length;r++){const{first:a,info:l}=e[r],c=e[r+1]?.first??i;for(let s=a;s<c;s++)o.set(l,s*4)}t.setAttribute("roadInfo",new Go(o,4)),e.length=0}}}const as=`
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
`,is=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],ss=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function rs(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=is.filter(n=>n[1].test(t));if(i.length!==1)return;const[o,,r,a,l,c,s]=i[0];return{id:o,shell:r,accent:a,roof:l,stripe:c,signHeight:s,rise:1,...ss.get(t)}}function mn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ls(e,t,i){const o=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[l,c]=e[a],s=e[r][0]-l,n=e[r][1]-c,f=Math.hypot(s,n),d=mn(f);if(d<6||d>=16||Math.abs(s*t+n*i)>=f*.4)continue;const u=Math.sign(s*i-n*t),h=u*((l+s*.5)*t+(c+n*.5)*i)+f*.35;(!o.has(u)||o.get(u).score<h)&&o.set(u,{score:h,i:r})}return new Set([...o.values()].map(r=>r.i))}const cs=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],fs=[8424592,9606806,7572872,8750981,9605258],ht=e=>e-Math.floor(e),bo=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Kn=1e-9,ra=e=>e>=17-Kn;function us(e,t,i,o,r,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!ra(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,c=-1/0,s=1/0,n=-1/0;for(const[u,h]of e){const p=u*r+h*a,m=h*r-u*a;l=Math.min(l,p),c=Math.max(c,p),s=Math.min(s,m),n=Math.max(n,m)}const f=c-l,d=n-s;return d>=8-Kn&&o>=f*.85-Kn&&Math.abs(eo(e))>=1.8*f*d?o:0}function ds(e,t,i){let o=1/0,r=1/0,a=0,l=1,c=0;for(let g=0,x=e.length-1;g<e.length;x=g++){const[b,M]=e[g],S=b-e[x][0],w=M-e[x][1];o=Math.min(o,b),r=Math.min(r,M);const j=Math.hypot(S,w);if(!j||j<a)continue;const y=S<0||S===0&&w<0?-1:1,v=S*y/j,k=w*y/j;(j>a||v>l||v===l&&k>c)&&(a=j,l=v||0,c=k||0)}const s=ht(Math.sin(Math.round(o*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),n=ht(s*23.37),f=us(e,i,t,a,l,c),d=i?.residential?5:f?4:i?.floors?1:t<10&&ra(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(ht(s*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:fs[Math.floor(ht(s*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*ht(s*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const w of i.sign)g=Math.imul(g,31)+w.charCodeAt(0)>>>0;const x=rs(i.sign);if(x)return{kind:d,seed:ht(g*.61803398875),pitch:3.8,levels:m,ux:l,uy:c,design:x,shell:x.shell,accent:x.accent,roof:x.roof};const[b,M,S]=bo[g%bo.length];return{kind:d,seed:ht(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:b,accent:M,ux:l,uy:c}}return i?.levels?{kind:d,seed:s,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:l,uy:c}:{kind:d,seed:s,pitch:p,levels:m,roof:h,shell:cs[d-1][u],ux:l,uy:c,hall:f}}const hs=`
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
`,ps=`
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
`;function ms(){const e={value:0},t={value:0},i={value:0},o={value:0},r=c=>{const s=new Wo({vertexColors:!0,side:It,roughness:c?.98:.8});return s.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",s.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?as:hs)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${ps}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},s},a=r(!0),l=r(!1);return{road:a,wall:l,...os(),setAerial(c){o.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),l.dispose()}}}function la(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,o=320,r=document.createElement("canvas");r.width=r.height=i;const a=r.getContext("2d");if(!a)return null;const l=new Jn(r),c=new Oo({map:l,transparent:!0,depthWrite:!1,color:924456}),s=new st(new Ft(o,o),c);s.position.y=.145,s.rotation.x=-Math.PI/2,s.renderOrder=4,s.userData.siteBackdrop=!0,s.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,x,b]=p?.dir||[.42,.76,-.35],M=-g/Math.max(x,.26),S=-b/Math.max(x,.26),w=[M.toFixed(2),S.toFixed(2),h,u,m].join("/");if(w!==n){n=w,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/o,0,0,i/o,i/2,i/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:j,H:y,owner:v}of e){if(v?.mesh?.visible===!1)continue;const k=M*y,P=S*y;for(let C=0,I=j.length-1;C<j.length;I=C++){const[z,U]=j[I],[V,G]=j[C];(V-z)*P-(G-U)*k<=0||(a.moveTo(z,U),a.lineTo(V,G),a.lineTo(V+k,G+P),a.lineTo(z+k,U+P),a.closePath())}}a.fill();for(const{x:j,z:y,r:v,h:k,evergreen:P}of t){const C=M*k*.66,I=S*k*.66;if(!(Math.abs(j)>o/2+30||Math.abs(y)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(j,y,.46*v,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!P?.3:1);for(let z=0;z<5;z++){const U=z*2.4+j,V=z?.43*v:0;a.beginPath(),a.arc(j+C*(.83+.09*z)+V*Math.cos(U),y+I*(.83+.09*z)+V*Math.sin(U),v*(z?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:j,owner:y}of e)if(y?.mesh?.visible!==!1){a.beginPath();for(const[v,k]of j)a.lineTo(v,k);a.closePath();for(const[v,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=v,a.globalAlpha=k,a.stroke()}l.needsUpdate=!0}}return{mesh:s,paint:d,refresh(){f&&(n="",d(...f))},dispose(){s.geometry.dispose(),c.dispose(),l.dispose()}}}const Ye=256;let yo;function gs(){const e=new Uint8Array(Ye*Ye*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+i()*19,e[o+1]=i()*255,e[o+2]=90+i()*90,e[o+3]=255;for(let o=0;o<540;o++){const r=i()*Ye,a=i()*Ye,l=4+i()*9,c=115+i()*112,s=40+155*i();for(let n=Math.floor(a-l);n<=a+l;n++)for(let f=Math.floor(r-l);f<=r+l;f++){const d=(f-r)/l,u=(n-a)/l,h=d*d+u*u;if(h>.9+i()*.19)continue;const p=4*((n+Ye)%Ye*Ye+(f+Ye)%Ye),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+i()*.25);e[p]=Math.min(255,m),e[p+2]=s}}return e}function ca(){yo??=gs();const e=new Dt(yo,Ye,Ye);return e.wrapS=e.wrapT=qt,e.generateMipmaps=!0,e.minFilter=xt,e.magFilter=vt,e.needsUpdate=!0,e}const wo={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function fa(e,t){const i=new Oe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:l})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(wo[a]||wo.summer),l==="snow"?i.lerp(new Oe(1.6,1.3,1.55),.64):l==="rain"&&i.multiplyScalar(.83)},!t)return i;const o=ca(),r=t.material;return r.addEventListener("dispose",()=>o.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},i}const ua=1520,Ze=1024,Lt=Ze/ua,An=new WeakMap;function xs(e){const t=new Uint8Array(Ze*Ze);let i=18e5;for(const{points:o,width:r}of e){const a=Math.min(18,Math.max(.65,r*Lt*.5));for(let l=1;l<o.length;l++){let[c,s]=o[l-1],[n,f]=o[l];const d=Math.abs(n-c)<Math.abs(f-s);d&&([c,s]=[s,c],[n,f]=[f,n]),c>n&&([c,s,n,f]=[n,f,c,s]);const u=(n-c)*Lt,h=(f-s)*Lt;if(!(u>0))continue;const p=u*u+h*h;c=c*Lt+(Ze-1)/2,s=s*Lt+(Ze-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(Ze-1,c+u+a+1);for(let x=m;x<=g;x++){const b=s+h*Math.min(1,Math.max(0,(x-c)/u)),M=(a+1)*1.415,S=Math.max(0,Math.ceil(b-M)),w=Math.min(Ze-1,b+M);for(let j=S;j<=w;j++){if(--i<0)return null;const y=Math.max(0,Math.min(1,((x-c)*u+(j-s)*h)/p)),v=Math.sqrt((x-c-u*y)**2+(j-s-h*y)**2),k=d?x*Ze+j:j*Ze+x;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-v))))}}}}return t}function vs(e){if(!e?.length)return null;An.has(e)||An.set(e,xs(e));const t=An.get(e);if(!t)return null;const i=new Dt(t,Ze,Ze,qo);return i.generateMipmaps=!0,i.minFilter=xt,i.magFilter=vt,i.needsUpdate=!0,i}function bs(e,{data:t,bearing:i=180,offset:o=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),l=i*Math.PI/180,c=Math.cos(l),s=Math.sin(l),n=t?.coverGrid;if(n)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),h=o[0]+d*c+u*s,p=o[1]-d*s+u*c;a[3*f]=Math.round(Pt(n,h,p)*255),a[3*f+1]=Math.round(Pt(n,h,p,"field")*255),a[3*f+2]=Math.round(Pt(n,h,p,"grass")*255)}e.setAttribute("siteCover",new Et(a,3,!0))}function ys(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const r=t.count/o;for(let a=0;a<t.count;a++){const l=Math.floor(a/o),c=a%o,s=t.getZ(a),n=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const x=u*(m===0?1:m===1?3:8),b=a+x*o,M=a+x;l+x>=0&&l+x<r&&(h=Math.max(h,(t.getZ(b)-s)/Math.abs(t.getX(b)-n))),c+x>=0&&c+x<o&&(p=Math.max(p,(t.getZ(M)-s)/Math.abs(t.getY(M)-f)))}d+=Math.min(1,h)+Math.min(1,p)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Et(i,1,!0))}const Mo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},ko={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},ws=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Ms=`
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
    float street=texture2D(siteRoad,en/${ua}.+.5).r;
    float tail=smoothstep(${tt-12}.,${tt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${ti}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*ni).toFixed(3)};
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
`;function ks(e,{w:t,d:i,grain:o,data:r,geometry:a,shore:l,weather:c="clear",season:s="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();ys(a);const g=vs(r?.distantRoads),x=ca(),b=u*Math.PI/180,M=new Float32Array([Math.cos(b),Math.sin(b),...h]),S=k=>{const P=new ze(k);return c==="snow"&&P.lerp(new ze(14937070),.81),c==="rain"&&P.multiplyScalar(.62),n&&P.multiply(new ze(3687519)),{value:P}},[w,j,y,v]=(Mo[s]||Mo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,P){p.onBeforeCompile.call(this,k,P),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:l||null},siteSand:S(14929832),siteGrid:{value:M},siteFoliage:{value:x},siteNoise:{value:o},sitePad:{value:new Wt(t/2,i/2)},siteSunDir:d||{value:new Oe(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:w,siteField:j,siteGrass:y,siteSoil:v,siteHaze:{value:new ze(Jo(c,n))},siteContrast:{value:n?.12:c==="clear"?1:.38},siteVisibility:{value:ko[c]??ko.clear}}),k.vertexShader=ws+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Ms+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),x.dispose(),m.dispose()}}const _t=480,So=32;function da(e,t){const i=[0];for(let o=t;o<e&&o<=_t;o+=t)i.push(o);for(let o=_t+So;o<e&&o<=2080;o+=So)i.push(o);return i.push(e),[...i.slice(1).reverse().map(o=>-o),...i]}function zo(e,t,i,o){if(!e?.length)return null;const r=da(2112,o),a=r.length,l=new Uint8Array(a*a),c=s=>{let n=0,f=a-1;for(;f-n>1;){const d=n+f>>1;r[d]<=s?n=d:f=d}return n};for(const s of e){const n=Array.from({length:a},()=>[]);for(const f of[s.points,...s.holes||[]]){if(!f?.length)continue;let[d,u]=gt(f.at(-1),i,t);for(const h of f){const[p,m]=gt(h,i,t),g=Math.min(u,m),x=Math.max(u,m),b=M=>u===m?d:d+(p-d)*(M-u)/(m-u);for(let M=c(g),S=c(x);M<=S;M++){const w=r[M];g<=w&&w<x&&n[M].push(b(w));const j=u===m?d:b(Math.max(g,w)),y=u===m?p:b(Math.min(x,r[M+1]));if(Math.max(j,y)<r[0]||Math.min(j,y)>r.at(-1)||g>r.at(-1)||x<r[0])continue;const v=c(Math.min(j,y)),k=c(Math.max(j,y))+1;for(let P=v;P<=k;P++)l[M*a+P]=l[(M+1)*a+P]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(l[d*a+m]=1)}})}return(s,n)=>!!l[c(n)*a+c(s)]}function Ss(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,i,i);const r=o.getImageData(0,0,i,i).data;return(a,l)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),s=Math.floor((e.north-l)*i/(e.north-e.south));if(c<0||c>=i||s<0||s>=i)return!1;const n=4*(c+s*i),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function zs(e,t){const i=new Map,o=l=>Math.floor(l/48);function r(l,c=0,s=!1){if(!l.points?.length)return;let n=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of l.points)n=Math.min(n,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:l,radius:c,road:s};for(let m=o(Math.max(n-h,e[0]-t));m<=o(Math.min(d+h,e[0]+t));m++)for(let g=o(Math.max(f-h,e[1]-t));g<=o(Math.min(u+h,e[1]+t));g++){const x=m*1e4+g;i.has(x)||i.set(x,[]),i.get(x).push(p)}}return{add:r,blocked:(l,c)=>i.get(o(l[0])*1e4+o(l[1]))?.some(({item:s,radius:n,road:f})=>Ue(s,l,!f)<(n+c+.65)**2)}}function $n(e,t=ka){const i=new mt({color:e,side:t});return i.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},i.customProgramCacheKey=()=>"horizon-vegetation-1",i}function js(e){const t=$n(16777215),i=t.onBeforeCompile,o=sa();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=r=>{i(r),r.uniforms.crowns={value:o},e&&(r.uniforms.canopyRange={value:e},r.fragmentShader=`uniform float canopyRange;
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function Cs({data:e,terrain:t,level:i,bearing:o=180,offset:r=[0,0],w:a=0,d:l=0,atlas:c,renderer:s,season:n,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||s?.capabilities?.maxTextureSize<1024)return null;const u=d>0||s?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(R=>R.kind==="wood"&&R.points?.length),x=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],b=i?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:M,blocked:S}=zs(r,b?1800:601);for(const R of x)M(R);for(const R of[...m,...e.distantBeach||[],...t?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&M(R,3);for(const R of p)M(R,(R.width||5)/2,!0);const w=R=>gt(R,o,r),j=([R,_])=>Math.hypot(R-r[0],_-r[1]),y=(R,_,K=600)=>{if(j(R)<140+_||j(R)>K-_||to(e,R)||S(R,_))return;const[N,O]=w(R);if(Math.abs(N)<a/2+_+15&&Math.abs(O)<l/2+_+15)return;const Y=i?.(N,O)??0;if(Number.isFinite(Y))return[N,Y,O]},v=new Rt,k=[],P=[],C=[],I=[],z=[];v.name="원경 · 수목과 전주 위치 추정",v.position.set(a/2,0,l/2),v.scale.x=-1,v.userData.siteBackdrop=!0;let U=419;const V=()=>(U=U*16807%2147483647)/2147483647,G=Ss(c?.far),W=n==="winter"?[6446930,5265740,5526856]:n==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],$=u?245:680,ne=(R,_)=>Pt(e.coverGrid,R,_)>.52||G?.(R,_)||Math.max(Math.abs(R),Math.abs(_))<225&&g.some(K=>Ue(K,[R,_],!0)===0);function ce(R){if(z.length>=$)return;const _=2.05+V()*1.9,K=y(R,_);if(!K||z.some(H=>(R[0]-H[0])**2+(R[1]-H[1])**2<9))return;z.push(R);const[N,O,Y]=K,E=_*(2.3+V()*1.45),L=V()*Math.PI*2,A=new ze(W[Math.floor(V()*W.length)]).multiplyScalar(.8+V()*.34);k.push([N,O+E*.52,Y,_*2,E,1,L,A]),P.push([N,O+E*.17-.3,Y,.2,E*.35+.6,.2,L,5327169])}if(b&&(G||e.coverGrid?.length)){const R=u?72:144;for(let _=0;_<R;_++){const K=_*2*Math.PI/R,N=Math.cos(K),O=Math.sin(K);let Y=-1/0,E;for(let A=210;A<1740;A+=u?80:48){const H=[r[0]+A*N,r[1]+A*O];if(!ne(...H))continue;const q=y(H,6,1800);if(!q)continue;const J=(q[1]+10)/A;J>Y&&(Y=J,E=H)}if(!E)continue;const L=u?3:4;for(let A=0;A<L;A++){const H=(A-(L-1)/2)*8,q=V()*9-4.5,J=[E[0]-O*H+N*q,E[1]+N*H+O*q];if(!ne(...J))continue;const fe=y(J,6,1800);if(!fe)continue;const[Z,F,T]=fe,te=11+V()*10,oe=new ze(W[Math.floor(V()*W.length)]).multiplyScalar(.72+V()*.32);k.push([Z,F+te*.45,T,9+V()*3,te,1,0,oe]),z.push(J)}}}const ue=z.length;if(G||g.length||e.coverGrid?.length)for(let R=0;R<2300&&z.length<$;R++){const _=R*2.39996323,K=145+450*V(),N=r[0]+K*Math.cos(_),O=r[1]+K*Math.sin(_);if(!ne(N,O))continue;const Y=3+Math.floor(7*V());for(let E=0;E<Y;E++){const L=N+V()*34-17,A=O+V()*24-12;ne(L,A)&&ce([L,A])}}for(const R of Tn(p)){if(I.length>=(u?28:70))break;const _=R.width||5;if(R.bridge||R.tunnel||["motorway","trunk","path"].includes(R.roadClass)||_<3||_>17||!R.points?.length)continue;let K=18+V()*16;for(let N=1;N<R.points.length;N++){const[O,Y]=R.points[N-1],E=R.points[N][0]-O,L=R.points[N][1]-Y,A=Math.hypot(E,L);if(A>0&&A<3e3){for(;K<A&&!(I.length>=(u?28:70));K+=37+V()*8){const H=_/2+2.35,q=[O+(K*E-H*L)/A,Y+(K*L+H*E)/A],J=y(q,1.23);if(!J||I.some(oe=>Math.hypot(oe[0]-q[0],oe[1]-q[1])<28))continue;I.push(q);const[fe,Z,F]=J,T=10+V()*1.8,te=Math.PI/2-Math.atan2(L,E)-o*Math.PI/180;C.push([fe,Z+T*.5-.35,F,.34,T+.7,.34,te,7960171]),P.push([fe,Z+T-.6,F,2.3,.22,.22,te,5262920])}K-=A}}}function me(R,_){R.name=_,R.userData.siteBackdrop=R.userData.__noGtao=!0,R.onBeforeRender=(K,N,O)=>{R.geometry.setDrawRange(0,O.matrixWorld.elements[13]>=56?0:1/0)},v.add(R)}function be(R,_,K,N=$n(16777215)){const O=new Ct(_,N,R.length),Y=new Qn,E=new ze;R.forEach(([L,A,H,q,J,fe,Z,F],T)=>{Y.position.set(L,A,H),Y.scale.set(q,J,fe),Y.rotation.y=Z,Y.updateMatrix(),O.setMatrixAt(T,Y.matrix),O.setColorAt(T,E.set(F))}),me(O,K)}const X={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&be(k,new Ft,"원경 수관",js(b?X[f]??X.clear:0)),C.length&&be(C,new Nn(.5,.5,1,16),"원경 전주 몸통"),P.length&&be(P,new Bn,"원경 줄기와 전주");const ie=new Set([...e.buildings||[],...e.extra||[],...i?.connected?e.distantBuildings||[]:[]]),ge=[];for(const R of x){if(ge.length>(u?3500:9600))break;if(ie.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(Y=>j(Y)<140||j(Y)>600))continue;const _=Ht(R,w,96);if(!_)continue;const K=_.rings.flat(),N=K.map(([Y,E])=>i?.(Y,E)??0),O=N.reduce((Y,E)=>Y+E,0)/N.length+Number(R.height);if(!(!Number.isFinite(O)||Math.max(...N)>=O)){for(const Y of _.faces)for(const E of Y)ge.push(K[E][0],O,K[E][1]);for(const Y of _.rings)for(let E=0;E<Y.length;E++){const[L,A]=Y[E],[H,q]=Y.at(E-1),J=Math.min(i?.(L,A)??0,i?.(H,q)??0)-.5;ge.push(L,J,A,L,O,A,H,O,q,L,J,A,H,O,q,H,J,q)}ie.add(R)}}if(ge.length){const R=new ft;R.setAttribute("position",new qe(ge,3)),R.computeVertexNormals(),me(new st(R,$n(10328718,It)),"원경 미표시 건물")}return v.children.length?(v.userData.detailCounts={trees:z.length,poles:I.length,ridgeTrees:ue},{group:v,dispose(){v.removeFromParent();for(const R of v.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();v.clear()}}):null}function As(e,t,i){const o=e.indexOf(0),r=t.indexOf(0),a=t.length;let l,c;const s={minimum:-1/0,ground:0};return(n,f)=>{if(n===l&&f===c||(l=n,c=f,s.minimum=-1/0,s.ground=0,o<0||r<0||!Number.isFinite(n)||!Number.isFinite(f)))return s;const d=n<0?-1:1,u=f<0?-1:1;let h=o-(n<0?1:0),p=r-(f<0?1:0),m=0;function g(x,b){s.minimum=Math.max(s.minimum,(b-.2)/x+1.7),x===1&&(s.ground=b)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const x=n===0?1/0:e[n>0?h+1:h]/n,b=f===0?1/0:t[f>0?p+1:p]/f,M=Math.min(x,b,1),S=e[h+1]-e[h],w=t[p+1]-t[p],j=h*a+p,y=i.getZ(j),v=i.getZ(j+a+1),k=n/S-f/w;if(k!==0){const z=(e[h]/S-t[p]/w)/k;z>m&&z<M&&g(z,y+(v-y)*(n*z-e[h])/S)}const P=(n*M-e[h])/S,C=(f*M-t[p])/w,I=i.getZ(j+(P>C?a:1));if(g(M,y*(1-Math.max(P,C))+I*Math.abs(P-C)+v*Math.min(P,C)),M===1)break;x<=b&&(h+=d),b<=x&&(p+=u),m=M}return s}}const Ie=16,Tt=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Ps({terrain:e,bearing:t=180,offset:i=[0,0],w:o,d:r,data:a,connected:l=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const s=(a?.full?.land||a?.land||[]).filter(w=>w.kind==="water"&&w.points?.length>2).map(w=>{let j=1/0,y=1/0,v=-1/0,k=-1/0;for(const[P,C]of w.points)j=Math.min(j,P),v=Math.max(v,P),k=Math.max(k,C),y=Math.min(y,C);return{a:w,l:j-44,b:y-44,r:v+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=l?_t/Ie:16,h=2*u+1,p=new Float32Array(h*h),m=l?zo(e.coast,i,t,Ie):null,g=l&&e.coast?.length?[...(a?.land||[]).filter(w=>w.kind==="beach"),...a?.distantBeach||[]]:null,x=zo(g,i,t,Ie);let b=0;function M(w,j){const y=Math.hypot(w,j);if(y>=2064||m?.(w,j))return 0;const v=i[0]-w*f-j*d,k=i[1]+w*d-j*f,P=Math.max(Math.abs(w)-o/2,Math.abs(j)-r/2);let C=Tt((P-Ie)/32);if(l&&(C*=Tt((2064-y)/220)),x?.(w,j)&&(C*=.12),l||(C*=Tt((243-y)/55)*Tt((224-Math.max(Math.abs(v),Math.abs(k)))/45)),!C)return 0;for(const{a:G,l:W,b:$,r:ne,t:ce}of s){if(v<W||v>ne||k<$||k>ce)continue;const ue=Math.sqrt(Ue(G,[v,k],!0));if(C=Math.min(C,Tt((ue-23)/21)),C===0)break}if(!C)return 0;const I=y>2e3?2e3/y:1,z=i[0]+(v-i[0])*I,U=i[1]+(k-i[1])*I,V=e.edgeWeight?.(z,U)??1;return V?((e.surfaceElevation??e.elevation)(z,U)-c)*V*C:0}for(let w=-u;w<=u;w++)for(let j=-u;j<=u;j++){const y=M(w*Ie,j*Ie);if(!Number.isFinite(y))return null;p[(w+u)*h+j+u]=y,b=Math.max(b,Math.abs(y))}if(!l&&b<.25)return null;function S(w,j){if(l&&Math.max(Math.abs(w),Math.abs(j))>=_t){const U=M(w,j);return Number.isFinite(U)?U:0}const y=w/Ie+u,v=j/Ie+u,k=Math.floor(y),P=Math.floor(v);if(k<0||k>=h-1||P<0||P>=h-1)return 0;const C=y-k,I=v-P,z=k*h+P;return(1-Math.max(C,I))*p[z]+Math.min(C,I)*p[z+h+1]+(C>I?(C-I)*p[z+h]:(I-C)*p[z+1])}return l&&(S.connected=!0),S}function Fs(e,t,i,o,r){let a=Math.min(e(t,i),e(o,r));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(o),Math.abs(r))>=_t&&(a=Math.min(a,e((t+o)/2,(i+r)/2)));for(let l=0;l<3;l++){const c=l===0?t:l===1?i:t-i,s=l===0?o:l===1?r:o-r,n=Math.max(c,s);for(let f=(Math.floor(Math.min(c,s)/Ie)+1)*Ie;f<n;f+=Ie){const d=(f-c)/(s-c);a=Math.min(a,e(t+(o-t)*d,i+(r-i)*d))}}return a}function Yn(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([s])=>s!=="normal"),o=i.map(()=>[]),r=e.attributes.position,a=s=>i.flatMap(([,n])=>Array.from(n.array.subarray(s*n.itemSize,(s+1)*n.itemSize))),l=s=>{let n=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?s[n]+t(s[0],s[2]):s[n])}};function c(s,n){if(n===3){for(let b=2;b<s.length;b++)l(s[0]),l(s[b-1]),l(s[b]);return}const f=b=>n===0?b[0]:n===1?b[2]:b[0]-b[2];let d=1/0,u=-1/0;for(const b of s)d=Math.min(d,f(b)),u=Math.max(u,f(b));const h=Math.round((d+u)/(2*Ie))*Ie;if(h<=d+1e-5||h>=u-1e-5)return c(s,n+1);const p=[],m=[];let g=s.at(-1),x=f(g)-h;for(const b of s){const M=f(b)-h;if(x*M<0){const S=x/(x-M),w=g.map((j,y)=>j+(b[y]-j)*S);p.push(w),m.push(w)}M<=0&&p.push(b),M>=0&&m.push(b),g=b,x=M}p.length>=3&&c(p,n),m.length>=3&&c(m,n)}for(let s=0;s<r.count;s+=3)c([a(s),a(s+1),a(s+2)],0);i.forEach(([s,n],f)=>e.setAttribute(s,new Et(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function _s(e){const t=e.attributes.position.array,i=e.index.array,o=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const l=3*i[a],c=3*i[a+1],s=3*i[a+2],n=t[s]-t[c],f=t[s+1]-t[c+1],d=t[s+2]-t[c+2],u=t[l]-t[c],h=t[l+1]-t[c+1],p=t[l+2]-t[c+2],m=f*p-d*h,g=d*u-n*p,x=n*h-f*u;for(let b=a;b<a+3;b++){const M=3*i[b];o[M]+=m,o[M+1]+=g,o[M+2]+=x}}for(let a=0;a<o.length;a+=3){const l=o[a],c=o[a+1],s=o[a+2],n=1/(Math.sqrt(l*l+c*c+s*s)||1);o[a]=l*n,o[a+1]=c*n,o[a+2]=s*n}const r=new Et(o,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function ao(e,t,i=!1,o=!1){const{width:r,height:a}=e.parameters,l=t.connected?_t/Ie:16,c=x=>{if(t.connected)return da(o?Math.max(x/2,2112):x/2,Ie);const b=[-x/2];for(let M=-l;M<=l;M++)Math.abs(M*Ie)<x/2&&b.push(M*Ie);return b.push(x/2),b},s=c(r),n=c(a),f=[],d=[],u=[],h=n.length;function p(x,b){const M=i?x:-x,S=-b,w=f.length/3;return f.push(M,S,t(x,b)),d.push(M/r+.5,S/a+.5),w}for(const x of s)for(const b of n)p(x,b);function m(x,b,M){i?u.push(x,M,b):u.push(x,b,M)}for(let x=0;x<s.length-1;x++)for(let b=0;b<h-1;b++){const M=x*h+b,S=M+h,w=M+h+1,j=M+1,y=s[x],v=n[b],k=s[x+1],P=n[b+1];if(k-y===Ie&&P-v===Ie||Math.max(Math.abs(y),Math.abs(v),Math.abs(k),Math.abs(P))>l*Ie){m(M,S,w),m(M,w,j);continue}const C=Ie*(Math.floor(y/Ie)-Math.floor(v/Ie));if(y-P>=C||k-v<=C){m(M,S,w),m(M,w,j);continue}const I=[[M,y,v],[S,k,v],[w,k,P],[j,y,P]],z=[],U=[];for(let V=0;V<4;V++){const[G,W,$]=I[V],[,ne,ce]=I[(V+1)%4],ue=W-$-C,me=ne-ce-C;if(ue>=0&&z.push(G),ue<=0&&U.push(G),ue*me<0){const be=p(W+(ne-W)*ue/(ue-me),$+(ce-$)*ue/(ue-me));z.push(be),U.push(be)}}for(const V of[z,U])for(let G=2;G<V.length;G++)m(V[0],V[G-1],V[G])}const g=new ft;return g.setAttribute("position",new qe(f,3)),g.setAttribute("uv",new qe(d,2)),g.setIndex(u),_s(g),g.parameters={...e.parameters},o&&!i&&(g.orbitSurface=As(s,n,g.attributes.position)),g}function Ds(e,t,i){if(!t)return;const o=new Map;function r(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const c=l.geometry,s=ao(c,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&i?.grain&&l.material?.isMeshBasicMaterial&&(bs(s,i),n=ks(l,{...i,geometry:s})),o.set(l,{original:c,placed:s,reset:n}),l.geometry=s}const a=l=>r(l.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[l,{original:c,placed:s,reset:n}]of o)n?.(),l.geometry===s&&(l.geometry=c),s.dispose();o.clear()}}function jo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,i=document.createElement("canvas");try{i.width=i.height=t;const o=i.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const r=o.getImageData(0,0,t,t).data;return(a,l)=>{const c=Math.floor(t*(a-e.west)/(e.east-e.west)),s=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(c>=0&&s>=0&&c<t&&s<t))return null;const n=4*(c+s*t),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{i.width=i.height=0}}const ln=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),Pn=(e,t,i)=>[...new Set([...e||[],...t||[],...i||[]])].filter(ln),kt=135;function Is({data:e,terrain:t,level:i,bearing:o=180,offset:r=[0,0],w:a,d:l,atlas:c,renderer:s,season:n,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&l>0)||!r.every(Number.isFinite)||!Number.isFinite(o))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=wa(p),g=s?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const x=m===2||g<2048,b=x?38:90,M=x?6:12,S=x?28:64,w=F=>gt(F,o,r),j=i||f?.level||(()=>0),y=e.full||e,v=(e.roads||[]).filter(ln),{visual:k}=Wn({...e,roads:v,full:e.full&&{...y,roads:y.roads||v}}),P=oa(k,w,a,l,r),C=Pn(y.buildings,e.buildings,e.extra),I=Pn(y.land,e.land,e.distantBeach),z=I.filter(F=>F.kind==="wood"),U=I.filter(F=>F.kind==="field"),V=[],G=[],W=[],$=[],ne=[];function ce(F,T=0,te=!0,oe=!1){let Q=1/0,re=-1/0,de=1/0,le=-1/0;for(const[xe,we]of F.points)Q=Math.min(Q,xe),re=Math.max(re,xe),de=Math.min(de,we),le=Math.max(le,we);const[se,Me]=r;se<Q-kt-T||se>re+kt+T||Me<de-kt-T||Me>le+kt+T||V.push({row:F,l:Q-T,r:re+T,b:de-T,t:le+T,pad:T,closed:te,fence:oe})}for(const F of[...C,...(e.distantBuildings||[]).filter(ln)])ce(F,.45);for(const F of[...I,...(t?.coast||[]).filter(ln)])(!F.kind||F.ocean||["water","beach"].includes(F.kind))&&ce(F,1);for(const F of Pn(y.roads,k.roads,e.distantRoads))ce(F,(F.width||5)/2+.45,!1);for(const F of P)ce({points:[F.a,F.b]},F.width/2+.22,!1,F.kind==="fence");for(const F of e.gates||[])ce({points:[F]},2.5,!1);for(const F of e.gaps||[])ce({points:[[F.west,F.north],[F.east,F.north],[F.east,F.south],[F.west,F.south]]});f?.group?.traverse?.(F=>{for(const T of F.userData.treeShadows||[])G.push(T)});function ue(F,T,te=!1){const[oe,Q]=F,[re,de]=w(F);if(Math.hypot(re,de)+T>kt||Math.max(Math.abs(oe),Math.abs(Q))+T>tt||Math.abs(re)<a/2+15+T&&Math.abs(de)<l/2+15+T)return;for(const se of V){if(oe+T<se.l||oe-T>se.r||Q+T<se.b||Q-T>se.t||te&&se.fence)continue;if((se.row.points.length===1?(oe-se.row.points[0][0])**2+(Q-se.row.points[0][1])**2:Ue(se.row,F,se.closed))<=(se.pad+T)**2)return}if(G.some(se=>(se.x-re)**2+(se.z-de)**2<(se.r+T+.28)**2))return;const le=j(re,de);if(Number.isFinite(le)){for(const[se,Me]of[[T,0],[0,T],[-T,0],[0,-T]]){const xe=j(re+se,de+Me);if(!Number.isFinite(xe)||Math.abs(xe-le)>T*.65+.1)return}return{x:re,y:le,z:de,r:T}}}let me=0;for(const F of P){if(F.kind!=="fence"||me>=S)continue;const[T,te]=F.a,oe=F.b[0]-T,Q=F.b[1]-te,re=Math.hypot(oe,Q),de=Math.ceil(re/2.5);for(let le=0;le<=de&&me<S;le++){const se=ue([T+oe*le/de,te+Q*le/de],.12,!0);if(!se)continue;const{x:Me,y:xe,z:we}=se;G.push(se),me++,$.push([Me,xe+.56,we,.105,1.62,.105,0,6909545],[Me,xe+1.4,we,.14,.07,.14,0,9738644])}}const be=(F,T)=>F[0]-T[0]||F[1]-T[1],X=Tn(v);let ie=X;X.length===v.length?k.roads!==v&&(ie=Tn(k.roads)):X.some(F=>F.points.length>2)&&(ie=Wn({roads:X}).visual.roads);for(const F of ie){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!["minor","service","tertiary","secondary"].includes(F.roadClass)||!(F.width>=2&&F.width<=14)||W.length>=M)continue;let T=14,te=0;const oe=F.points.reduce((Q,re,de,le)=>de?Q+Math.hypot(re[0]-le[de-1][0],re[1]-le[de-1][1]):0,0);for(let Q=1;Q<F.points.length&&W.length<M;Q++){const[re,de]=F.points[Q-1],le=F.points[Q][0]-re,se=F.points[Q][1]-de,Me=Math.hypot(le,se);if(Me>0&&Me<2e3){for(;T<Me&&W.length<M;T+=34)if(!(te+T<4||oe-te-T<4)&&!(T<4&&Q>1&&!Ln(F.points[Q-2],F.points[Q-1],F.points[Q]))&&!(Me-T<4&&Q+1<F.points.length&&!Ln(F.points[Q-1],F.points[Q],F.points[Q+1])))for(const xe of[1,-1]){const we=xe*(F.width/2+(F.width<=6?2.1:4.6)),ke=ue([re+(T*le-we*se)/Me,de+(T*se+we*le)/Me],1.24);if(!ke||W.some(Ne=>Math.hypot(Ne.x-ke.x,Ne.z-ke.z)<23))continue;const{x:Ae,y:_e,z:Fe}=ke,Ce=8.65+.36*Math.sin(Ae+Fe),Xe=-Math.atan2(se,le)-o*Math.PI/180+Math.PI/2;G.push(ke),W.push(ke),$.push([Ae,_e+Ce/2-.3,Fe,.21,Ce+.6,.21,0,10328462,!0],[Ae,_e+Ce-.43,Fe,2.15,.13,.13,Xe,7169886]);for(const Ne of[-.91,-.49,.49,.91])$.push([Ae+Math.cos(Xe)*Ne,_e+Ce-.25,Fe-Math.sin(Xe)*Ne,.11,.24,.11,0,7831413]);break}te+=Me,T-=Me}}}const ge=jo(c?.near),R=jo(c?.far),_=(F,T)=>ge?.(F,T)??R?.(F,T),K=(F,T)=>F.some(te=>Ue(te,T,!0)===0);let N=13791;const O=()=>(N=N*16807%2147483647)/2147483647;function Y(F,T){if(!(Pt(e.coverGrid,...F,"field")>.4||U.some(te=>Ue(te,F,!0)<=T*T)))return ue(F,T)}function E(F){G.push(F);const{x:T,y:te,z:oe,r:Q}=F;ne.push([T,te-.15,oe,Q,.48+Q*(.55+.5*O()),Q*(.72+.28*O()),O()*6.283,new ze(.78+.42*O(),.8+.32*O(),.76+.38*O())])}const L=[];for(const F of ie){if(F.bridge||F.tunnel||F.ramp||F.motorroad||!(F.width>=2&&F.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(F.roadClass))continue;const T=[];let te=6;for(let oe=1;oe<F.points.length;oe++){const[Q,re]=F.points[oe-1],de=F.points[oe][0]-Q,le=F.points[oe][1]-re,se=Math.hypot(de,le);if(se>0&&se<2e3){for(;te<se;te+=11){const Me=te;for(const xe of[-1,1]){const we=xe*(F.width/2+3.1),ke=[Q+(Me*de-we*le)/se,re+(Me*le+we*de)/se],Ae=Math.hypot(ke[0]-r[0],ke[1]-r[1]);Ae<kt&&T.push({p:ke,dist:Ae})}}te-=se}}T.sort((oe,Q)=>oe.dist-Q.dist||be(oe.p,Q.p)),T.forEach((oe,Q)=>L.push({...oe,rank:Q}))}for(const{p:F}of L.sort((T,te)=>T.rank-te.rank||T.dist-te.dist||be(T.p,te.p))){if(ne.length>=(x?16:32))break;if(K(U,F))continue;const T=Y(F,1.32+O()*1.15);!T||ne.some(([te,,oe])=>Math.hypot(T.x-te,T.z-oe)<8)||E(T)}const A=ne.length;if(ge||R||z.length||e.coverGrid?.length)for(let F=0;F<(x?380:760)&&ne.length<b;F++){const T=F*2.399963,te=16+116*Math.sqrt(O()),oe=r[0]+te*Math.cos(T),Q=r[1]+te*Math.sin(T),re=[oe,Q];if(Pt(e.coverGrid,oe,Q)<.55&&!K(z,re)&&(!_(oe,Q)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([le,se])=>_(oe+le,Q+se)).length<3))continue;const de=Y(re,1.25+2.42*O());de&&E(de)}if(!ne.length&&!$.length)return null;const H=new Rt,q=new Qn,J=new ze;H.name="근경 식생·도로변 시설",H.userData.siteBackdrop=!0,H.userData.counts={trees:ne.length,roadside:A,poles:W.length,posts:me},H.position.set(a/2,0,l/2),H.scale.x=-1;function fe(F,T,te,oe){const Q=new Ct(T,te,oe.length);Q.name=F,Q.receiveShadow=!0,Q.userData.siteBackdrop=Q.userData.__noGtao=!0,oe.forEach(([re,de,le,se,Me,xe,we,ke],Ae)=>{q.position.set(re,de,le),q.scale.set(se,Me,xe),q.rotation.y=we,q.updateMatrix(),Q.setMatrixAt(Ae,q.matrix),Q.setColorAt(Ae,J.set(ke))}),T.morphAttributes.position&&(oe.forEach((re,de)=>Q.setMorphAt(de,{morphTargetInfluences:[re[8]?1:0]})),Q.morphTexture.needsUpdate=!0),H.add(Q)}$.length&&fe("도로변 전주·울타리 기둥",Ri($),new mt,$);let Z;if(ne.length){const F=fa(H,null);H.userData.applySeason({season:n});const T=[];for(let te=0;te<2&&te<ne.length;te++){const oe=qn();Xn(oe,0,0,.68,te?2:89,0,!1);for(let le=0;le<(te?4:6);le++){const se=le*2.4+te,Me=.38+.13*Math.sin(5*le+te),xe=oe.pos.length;Xn(oe,0,0,Me,21+le*3,se,!1,1.04+.23*Math.cos(le*3+te));for(let we=xe;we<oe.pos.length;we+=3){const ke=Math.min(1,Math.max(0,(oe.pos[we+1]-1.1)*1.6))*(.97-Me);oe.pos[we]+=ke*Math.cos(se),oe.pos[we+2]+=ke*Math.sin(se)}}let Q=0;for(let le=1;le<oe.pos.length;le+=3)Q=Math.max(Q,oe.pos[le]);const re=ne.filter((le,se)=>se%2===te);for(const[le,,se,Me,xe]of re)T.push({x:le,z:se,r:Me,h:Q*xe});Hn(H,"근경 수목",oe,F);const de=H.children.at(-1);H.remove(de),fe(de.name,de.geometry,de.material,re)}if(delete H.userData.treeShadows,s?.domElement&&(Z=la([],T)),Z){if(i){const te=Z.mesh.geometry;Z.mesh.geometry=ao(te,i,!0),te.dispose()}Z.mesh.name="근경 수목 그림자",Z.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,n),H.add(Z.mesh)}}return{group:H,dispose(){H.removeFromParent(),Z&&(H.remove(Z.mesh),Z.dispose(),Z=null);for(const F of H.children)F.dispose(),F.geometry.dispose(),F.material.dispose();H.clear()}}}const Es=["asphalt","concrete","soil","gravel","grass"];function Rs(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function Bs(e,t,i,o){return o<2048||i&&Math.min(e,t)<640?1024:2048}function Ns(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const o=i.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let a=0;a<o.length;a+=4)r[Rs(...o.subarray(a,a+3))]++;return t.width=t.height=0,Us(r)}function Us(e){const t=[1,2,3,4].sort((i,o)=>e[o]-e[i]);return[0,t[0],e[4]>0&&t[0]!==4?4:t[1]]}async function Ls(e,t,i,o){const r="./ground-pbr/"+e+"/"+Es[t]+"-"+i+".webp",a=await fetch(r,{mode:"same-origin",credentials:"omit",signal:o});if(!a.ok)throw Error("material");const l=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||l.width!==e||l.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const s=c.getContext("2d",{willReadFrequently:!0});return s.drawImage(l,0,0),s.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{l.close()}}async function Ts(e,t,i,o,r){const a=e*e*4,l=new Uint8Array(a*t.length);for(const[s,n]of t.entries())l.set(await Ls(e,n,i,o),s*a);const c=new Sa(l,e,e,t.length);return c.wrapS=c.wrapT=qt,c.generateMipmaps=!0,c.minFilter=xt,c.magFilter=vt,c.anisotropy=r,i==="color"&&(c.colorSpace=vn),c.needsUpdate=!0,c}function Vs(e,t,i,o){const r=e.domElement,a=new AbortController,{signal:l}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Oe},scanReady:{value:0},scanLight:{value:new Oe(...o.dir).normalize()}};let s=!1,n=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=Ns(t),h=e.capabilities.getMaxAnisotropy(),p=Bs(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>Ts(p,u,g,l,h)));if(n||l.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,r.dataset.groundDetail=String(p),i()}catch{n||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){s||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(s=!0,r.dataset.groundDetail="loading",f())},dispose(){n=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),s&&delete r.dataset.groundDetail}}}const Co=`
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
`;async function Gs(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},o]=await Promise.all([Ma(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const r=await o.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:l,height:c,type:s}=new i().parse(r);if(l!==1024||c!==512||a.length!==4*l*c)return null;const n=new Dt(a,l,c,za,s);return n.colorSpace=ja,n.wrapS=qt,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=xt,n.magFilter=vt,n.needsUpdate=!0,new Xt({side:Xo,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new ze},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Ao(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Os({skyScene:e,renderer:t,wake:i}){const o=e?.children.find(x=>x.isMesh&&x.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,l=null,c=null,s=null,n=null,f,d=!1;function u(){a++,l&&o.material===c&&(o.material=l),l=null}function h(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",h);function p(){if(!s){const x=n=new AbortController;f=setTimeout(()=>x.abort(),12e3),s=Gs(x.signal).then(b=>b&&(d||x.signal.aborted)?(b.uniforms.skyHDR.value.dispose(),b.dispose(),null):c=b).catch(()=>null).finally(()=>clearTimeout(f))}return s}async function m(x,b=x){const M=l?.uniforms??o?.material?.uniforms,S=M?.night?.value||(M?.cover?.value??0)>.5;if(d||S||!o||r?.dataset?.aerial!=="active"||!Ao(x,b))return u(),!1;const w=++a,j=o.material,y=c||await p();if(!y||d||w!==a||r.dataset.aerial!=="active"||o.material!==j||!Ao(x,b))return!1;j!==y&&(l=j);const v=y.uniforms;return v.horizon.value.copy(l.uniforms?.horizon?.value??new ze(12374749)),v.yaw.value=609.5/1024-Math.atan2(x.dir[2],x.dir[0])/(2*Math.PI),v.targetAlt.value=x.alt*Math.PI/180,o.material=y,i?.(),!0}function g(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=s=n=null)}return{show:m,pause:u,dispose:g}}const Po=[60,80],cn=`smoothstep(${Po[0]}.,${Po[1]}.,length(blendView))`,Fn=new WeakMap;function ha(e){return Fn.has(e)||Fn.set(e,{value:0}),Fn.get(e)}function Fo(e,t=0){ha(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ws(e,t,i,o,r){const a=new Map;function l(s){const n=t?.__neoTexCache?.near,f=s?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!s.userData.siteBackdrop||a.has(s))return;const d=f.clone(),u=s.geometry.parameters,h=s.position,p=({position:m})=>new Oe((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=ha(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:p(r[0])},m.uniforms.yardFill={value:p(r[1])},m.uniforms.yardRatio={value:new Wt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${cn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},s.material=d,a.set(s,()=>{s.material===d&&(s.material=f),d.dispose()})}for(const s of e.children)l(s);const c=s=>l(s.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const s of a.values())s();a.clear()}}const Zn=Math.PI/180,qs=2*Math.PI*6378137,Xs=Math.atan(Math.sinh(Math.PI))/Zn,Hs=19,Ks=(e,t)=>(e%t+t)%t,it=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function $s(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Ys(e,t,i){const{c:o,s:r}=e;return[-t*o+i*r,-t*r-i*o]}function pa(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Zs(e,t){return pa(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ma(e,t,[i,o,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,o],[i+r,o],[i+r,o+r],[i,o+r]]}}function _o(e,t,i,o,r){const{x:a,y:l,n:c,step:s}=$s(e,t),n=o/s,f=Math.floor(a-n),d=Math.ceil(a+n),u=Math.max(0,Math.floor(l-n)),h=Math.min(c,Math.ceil(l+n)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>r)return null;const g=(M,S)=>Ys(e,(M-a)*s,(l-S)*s),x=[];for(let M=u;M<h;M++)for(let S=f;S<d;S++){const w={z:t,x:Ks(S,c),y:M},j=[g(S,M),g(S+1,M),g(S+1,M+1),g(S,M+1)];x.push(ma({tile:w,col:S-f,row:M-u,inner:i,outer:o,corners:j},w,[0,0,1]))}const b={z:t,columns:p,rows:m,metresPerTile:s,west:(f-a)*s,north:(l-u)*s,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:x,bounds:b}}function Js(e={}){const{origin:t,offset:i=[0,0],bearing:o=180,nearRadius:r=170,farRadius:a=920,farZoom:l=16,maxTiles:c=74}=e||{},{longitude:s,latitude:n}=t||{};if(!Array.isArray(i)||i.length!==2||![s,n,o,r,a,...i].every(Number.isFinite)||Math.abs(s)>180||Math.abs(n)>Xs||!(r>0&&a>r)||![16,17].includes(l)||!Number.isSafeInteger(c)||c<0)return it("invalid");const f=n*Zn,d=o%360*Zn,u=qs*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(s+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return it("extent");const p=_o(h,Hs,0,r,c);if(!p)return it("budget");const m=p.cells;for(let g=l;g>=16;g--){const x=_o(h,g,r,a,c-m.length);if(!x)continue;const b=x.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:r,farRadius:a,farZoom:g,near:m,far:b,nearGrid:p.bounds,farGrid:x.bounds,tiles:[...m,...b].map(M=>M.tile)}}return it("budget")}function Qs(e,t){if(e?.mode!=="aerial")return it(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return it("incomplete");const o=[...e.near,...e.far],r=[];for(let a=0;a<o.length;a++){const l=o[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return it("missing");if(!pa(l.tile,c.tile))return it("mismatch");const s=Zs(l.tile,c.source);if(!s)return it("mismatch");r.push(ma(l,c.source,s))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function er(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function tr({z:e,x:t,y:i}){const o=er(e);if(![t,i].every(r=>Number.isInteger(r)&&r>=0&&r<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const St=({z:e,x:t,y:i})=>[e,i,t].join("/"),Do=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function yn(e){try{e?.close()}catch{return!1}}async function nr(e,t,i,o){const r=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(o.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await r.blob();if(o.aborted||!(l?.size>=4096))return null;const c=await i(l,{signal:o});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(yn(c),null):c}function or(e,t,i){return new Promise(o=>{const r=new AbortController;let a=!1;function l(n){if(a){yn(n);return}a=!0,clearTimeout(s),i.delete(c),o(n)}function c(){l(null),r.abort()}const s=setTimeout(c,t.timeoutMs);i.add(c),nr(e,t.fetchImpl,t.decode,r.signal).then(l,()=>l(null))})}function ar(e,t,i){i.users++;const o=e.z!==t.z,r=i.image.width/(o?2:1),a=i.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:r,sh:a,sx:o?e.x%2*r:0,sy:o?e.y%2*a:0,get bitmap(){return l?null:i.image},release(){l||(l=!0,--i.users===0&&(yn(i.image),i.image=null))}}}function ir({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:o},l=new Set;let c=0;function s(){for(;c<r&&l.size;){const u=l.values().next().value;l.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function g(){l.delete(x),p(null)}function x(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,s()})}l.add(x),h.add(g),s()})}async function f(u,{signal:h}={}){const p=Array.from(u,tr),m=new Set,g=new Map,x=()=>{for(const w of m)w();m.clear()};function b(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(w,j){if(!e||!t||h?.aborted)return null;let y;try{y=e({...w,path:St(w)})}catch{return null}if(!y)return null;for(let v=0;v<j&&!h?.aborted;v++){const k=await or(y,a,m);if(k)return{image:k,users:0}}return null}async function S(w,j){const y=[];for(const P of w){const C=St(P);g.has(C)||(g.set(C,null),y.push(P))}let v=0;async function k(){for(;v<y.length&&!h?.aborted;){const P=y[v++],C=await n(()=>M(P,j),m);g.set(St(P),C)}}await Promise.all(Array.from({length:Math.min(r,y.length)},k)),b()}b(),h?.addEventListener("abort",x,{once:!0});try{await S(p,2);const w=p.filter(y=>y.z>0&&!g.get(St(y)));w.length&&await S(w.map(Do),1),b();const j=p.map(y=>{const v=g.get(St(y))||!y.z?y:Do(y),k=g.get(St(v));return k?ar(y,v,k):null});return{tiles:j,release(){for(const y of j)y?.release()}}}finally{h?.removeEventListener("abort",x);for(const w of g.values())w&&!w.users&&yn(w.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const sr=ir({urlFor:({path:e})=>Ya({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),zt=256;function Zt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function rr(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:i}}function Io(e,t,i,o,[r,a],l){const c=document.createElement("canvas");c.width=e.columns*zt,c.height=e.rows*zt;try{const s=c.getContext("2d");if(!s)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:x,sw:b,sh:M}=i[o+u];s.drawImage(m,g,x,b,M,h*zt,p*zt,zt,zt)}if(s.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Jn(c);l.push(n),n.colorSpace=vn,n.flipY=!1;const f=e.west+r,d=e.north+a;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(s){throw c.width=c.height=0,s}}async function lr({pin:e,offset:t=[0,0],bearing:i=180,signal:o}={}){if(Zt(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Js({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:l,dispose:c}=rr(o);let s,n=!1;try{s=await sr.loadTiles(r.tiles,{signal:o}),Zt(o);const f=Qs(r,s);if(f.mode!=="aerial")return null;const d=Io(f.nearGrid,f.near,s.tiles,0,a,l),u=Io(f.farGrid,f.far,s.tiles,f.near.length,a,l);return Zt(o),o?.addEventListener("abort",c,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Zt(o),f?.name==="AbortError")throw f;return null}finally{s?.release(),n||c()}}const Eo=3;function cr({radius:e=50,w:t,d:i,offset:o=[0,0],bearing:r=180}){if(![e,t,i,r,...o].every(Number.isFinite)||o.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-Eo,outer:e+Eo,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function fr(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),o=i?e.near:e,r=i?e.far:e;for(const a of[o,r]){const l=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<r.west||o.east>r.east||o.north>r.north||o.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:r}}function ur(e,{near:t,far:i}){const o=r=>new ro(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Wt(e.x,e.z)},blendGrid:{value:new ro(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(i)},blendRange:{value:new Wt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function Jt(e,t,i){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function dr(e,t,i){const o=e.clone(),r=!!i.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v5:"+t+r,o.onBeforeCompile=function(a,l){if(e.onBeforeCompile.call(this,a,l),Object.assign(a.uniforms,i),a.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+Jt(a.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"){a.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${r?Co:""}
   `+Jt(a.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${cn};
    float fade=min(siteFar,eyeFar);
    ${r?`
    if(scanReady>.5 && eyeFar<1. && halfWidth>0. && surface==0. && flags.w==0.){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=scanFinish(enBlend,vec3(0.),gl_FragColor.rgb,0.,1.);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){a.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+Jt(a.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${cn});`);return}a.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${r?Co:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+Jt(a.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${cn};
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
     ${r?`
     if(scanReady>.5 && eyeFar<1.){
      // 4-8 m low-pass colour, never a stretched photograph underfoot.
      vec3 tint=mix(textureLod(blendFar,uvF,1.6).rgb,textureLod(blendNear,uvN,4.6).rgb,detailBlend);
      vec3 srgb=linearToOutputTexel(vec4(tint,1.)).rgb*255.;
      float kind=srgb.g>srgb.r*.96&&srgb.g>srgb.b*1.095&&srgb.g>45.?4.:
        srgb.r>srgb.b*1.17&&srgb.r>srgb.g*1.025?2.:srgb.g<91.?0.:srgb.g>135.?1.:3.;
      float padDistance=length(max(abs(blendXY)-blendCentre,vec2(0.)));
      // Respect mapped field furrows and forest canopy before using colour.
      // On unmapped ground only a small apron is known, not the whole lot.
      vec2 landMask=${t==="ground"&&a.fragmentShader.includes("vCover,vSlope")?"smoothstep(vec2(.28),vec2(.78),vCover.rg)":t==="cover"&&a.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
      float forest=landMask.x,field=landMask.y;
      float apron=${t==="ground"?"1.-smoothstep(1.2,3.8,padDistance)":"0."};
      if(field>.5)kind=2.;
      if(forest>.5)kind=4.;
      if(apron>.0&&kind!=2.){
        kind=1.;
        tint=mix(tint,vec3(.335,.316,.28),apron);
      }
      vec3 finish=scanFinish(enBlend,tint,gl_FragColor.rgb,kind,0.);
      finish=mix(finish,gl_FragColor.rgb,max(forest*.88,field*.78)*(1.-apron));
      float influence=${t==="ground"?"smoothstep(.12,.30,padDistance)":t==="beach"?"0.":"1."};
      gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,influence*(1.-smoothstep(60.,80.,length(blendView))*(1.-siteFar)));
     }`:""}
     if(fBlend>0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,linearToOutputTexel(sampleBlend).rgb,fBlend);
    }
  `)},o}function hr({ground:e,group:t,options:i,atlas:o,detail:r,verify:a}){const l=cr(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=fr(o,l),s={...ur(l,c),...r?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of n)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const x=dr(g,m,s);n.push({mesh:p,material:g,mat:x})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)h(p,"road");else{if(m.edge)return;m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")}});for(const p of n)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,m,g,...x){f?.call(this,p,m,g,...x),r.consider(g)}),{restore:u}}catch(p){throw u(),p}}function pr(e,t,i){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const r=new Ca(2,2),a=e.getRenderTarget(),l=e.debug,c=l.onShaderError,s=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,i),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),l.checkShaderErrors=s,l.onShaderError=c,r.dispose()}}function Qt(e=180){const o=Math.PI/180,r=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*o),-Math.cos(r)*a]}}function mr(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const en=new WeakMap;function gr(e,t,i){let o=en.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,l=setTimeout(()=>a.abort(),3e4),c=lr({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:a,pending:c},en.set(e,o)}const r=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==r||en.get(e)!==o||(en.delete(e),o.controller.abort())}}}function xr({scene:e,skyScene:t,camera:i,renderer:o,w:r,d:a},l,c){const s=o.domElement;let n,f,d,u,h,p=0;function m(S){!s?.dataset||s.dataset.aerial===S||(s.dataset.aerial=S,s.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function x(){++p,Fo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function b(){x(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=n;n=null,S&&queueMicrotask(S.release)}function M(S,w,j){const{pin:y,offset:v=[0,0],bearing:k=180,data:P}=S;if(!w||!P||!y||S.regional||!ho(globalThis.location)){b();return}if(d===S){m("fallback");return}d=null;const C=[y.latitude,y.longitude,...v].join("/"),I=++p;C!==n?.key&&(g(),n=gr(s,C,{pin:y,offset:v,bearing:k})),m("loading"),n.pending.then(z=>{if(I===p){try{if(!z||!ho(globalThis.location)){d=S,g(),m("fallback");return}const U={w:r,d:a,bearing:k,offset:v,radius:mr(P)},V=!S.day||S.day==="now"?Qt(k):S.sun;h??=Vs(o,z,c,V?.dir?V:Qt(k)),V?.dir&&h.uniforms.scanLight.value.set(...V.dir).normalize(),f={layer:hr({ground:l,group:w.group,options:U,atlas:z,detail:h,verify:()=>pr(o,e,i)}),layout:w};try{const W=Cs({...S,w:r,d:a,level:w.level,atlas:z,renderer:o,sun:V});W&&(W.group.name="site-horizon-belt",e.add(W.group),f.horizon=W)}catch{f.horizon=null}try{f.nature=Is({...S,w:r,d:a,level:w.level,atlas:z,renderer:o,sun:V,layout:w}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}w.setAerial(!0,z),Fo(e,U.radius),(!S.day||S.day==="now")&&j(Qt(k)),m("active"),u??=Os({skyScene:t,renderer:o,wake:c}),u.show(Qt(k),S).catch(()=>u?.pause())}catch{const U=!!f;b(),d=S,U&&j(S.sun),m("fallback")}c()}})}return{pause:x,show:M,dispose:b}}const Gt={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Ro={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function vr(e,t){const i=new AbortController,{signal:o}=i,r={url:e,texture:null,dispose(){i.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const l=await a.blob();if(o.aborted)return;const c=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){c.close();return}const s=new _a(c);s.flipY=!1,s.colorSpace=vn,s.wrapS=qt,s.needsUpdate=!0,r.texture=s}).catch(()=>{}),r}const _n={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function br(e){return()=>(e=e*16807%2147483647)/2147483647}function yr(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new Dt(t,128,128,qo);return i.wrapS=i.wrapT=qt,i.generateMipmaps=!0,i.magFilter=vt,i.minFilter=xt,i.needsUpdate=!0,i}const ga=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function wr({profile:e,weather:t,night:i,season:o,mapped:r,grain:a,haze:l,horizon:c,lightDir:s,join:n}){return new Xt({side:Xo,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:s},sky:{value:i?new ze(529970):new ze(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===Gt.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ga}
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
      }`})}function Mr(e,t,i,o){const r=e.material,a=e.material=r.clone();return a.blending=Pa,a.blendSrcAlpha=Fa,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(l,c){r.onBeforeCompile.call(this,l,c),l.uniforms.siteJoin=t,l.uniforms.siteGrain=i,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function kr({w:e,d:t,h:i,size:o,weather:r,night:a,grain:l,haze:c,time:s}){const n=new st(new Ft(o*14,o*14),new Xt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:c,time:s,height:{value:i},size:{value:o},halfSize:{value:new Wt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${ga}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Sr({size:e,w:t,d:i,h:o,weather:r,random:a,time:l,renderer:c,night:s}){const n=r==="snow",f=n?1:2,d=(c?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const x=g*f*3;u[x]=a()-.5,u[x+1]=a(),u[x+2]=a()-.5,n||u.copyWithin(x+3,x,x+3)}const h=new ft;h.setAttribute("position",new Et(u,3));const p=new Xt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:s},size:{value:e},room:{value:new Oe(t/2+.35,o+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new Da(h,p):new Ia(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function zr(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,l=Math.round(48+r*Math.cos(a)),c=Math.round(48+r*Math.sin(a)),s=72+e()*127+c*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([s,s,s,255],((c+n)*96+l+f)*4)}const i=new Dt(t,96,96);return i.generateMipmaps=!0,i.magFilter=vt,i.minFilter=xt,i.needsUpdate=!0,i}function jr({group:e,w:t,d:i,size:o,season:r,random:a,weather:l},c,s){const n=Ho.clamp(o*.5,10,19)+6.5,f=r===Gt.winter;for(const d of[-1,0,1]){const u=new Rt;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?i/2:i+n),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?i:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new Ct(new Nn(.64,1,1,6),new mt({color:6508610}),p*9),g=new Ct(new Nn(1,1,.085,16),new mt({color:l==="snow"?14213869:6577746}),p),x=new Ct(new Ft,new mt({map:s,alphaTest:.43,side:It}),p*99),b=new Ct(new Ft(5,5),new Xt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);b.renderOrder=2,u.add(m,g,x,b);const M=new Qn,S=new Oe(0,1,0),w=new ze,j=(y,v,k,P)=>{const C=k.clone().sub(v);M.position.lerpVectors(v,k,.5),M.scale.set(P,C.length(),P),M.quaternion.setFromUnitVectors(S,C.normalize()),M.updateMatrix(),m.setMatrixAt(y,M.matrix)};for(let y=0;y<p;y++){const v=h*((y+.38+a()*.24)/p-.5),k=a()*3.1,P=3.9+a()*2.7,C=new Oe(v,0,k),I=r.leaves[(y+d+1)%r.leaves.length];M.position.set(v,.043,k),M.rotation.set(0,0,0),M.scale.set(.76,1,.76),M.updateMatrix(),g.setMatrixAt(y,M.matrix),M.position.y=.055,M.rotation.x=-Math.PI/2,M.scale.set(1,1,1),M.updateMatrix(),b.setMatrixAt(y,M.matrix),j(9*y,C,new Oe(v,P*.93,k),P*.018);for(let z=0;z<9;z++){const U=z*2.4+v,V=.45+z*.062,G=P*(f?(1-V)*.29:(1-V)*.41),W=new Oe(v+G*Math.cos(U),P*V,k+G*Math.sin(U));z<8&&j(9*y+z+1,new Oe(v,P*(V-.21),k),W,P*.006);for(let $=0;$<11;$++){M.position.copy(W),M.position.x+=(a()-.5)*1.5,M.position.z+=(a()-.5)*1.5,M.position.y+=a()*.55,M.rotation.set((a()-.5)*2,$*1.76,a()-.5);const ne=P*(.19+a()*.13)*(f?1.3-V*.84:1);M.scale.set(ne,ne*(f?.75:1),1),M.updateMatrix();const ce=y*99+z*11+$;x.setMatrixAt(ce,M.matrix),w.setHex(I).multiplyScalar(.69+a()*.46+V*.31),l==="snow"&&w.lerp(new ze(15134450),$%3===0?.47:.12),x.setColorAt(ce,w)}}}}}function Cr({scene:e,skyScene:t,camera:i,renderer:o,w:r,d:a,h:l,sun:c,sunRoof:s}){const n=e.userData.__neoBounds?.topH||l||4,f=Math.max(r,a,n,8),d=t?.children.find(y=>y.isMesh&&y.geometry.type==="SphereGeometry"),u=e.children.find(y=>y.userData.reviewGround),h=u?.material,p=e.children.find(y=>y.material?.isShadowMaterial)?.material,m={value:0};let g=null,x=0,b=null;function M(){b?.dispose(),b=null}function S(){if(!g)return;const{group:y,sky:v,original:k,lights:P,grain:C,foliage:I}=g;e.remove(y),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:z,color:U,intensity:V}of P)z.color.copy(U),z.intensity=V;y.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.material?.dispose(),z.geometry?.dispose()}),v?.dispose(),C.value.dispose(),I?.dispose(),g=null}function w(y){if(!g)return!1;const{animated:v,original:k,sky:P,sides:C}=g,I=b?.texture,z=I&&P&&!P.uniforms.strip.value;if(P&&(P.uniforms.photo.value=I||k.sky.map,P.uniforms.withPhoto.value=!!k.sky.map,P.uniforms.strip.value=!!I),i){const U=i.position,V=U.x-r/2,G=U.z-a/2,W=Math.hypot(V,U.y-n*.4,G);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(U.y)/(f*5.75))),o&&g.darkMap){const $=Ho.smoothstep(W/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*$)}e.fog.near=Math.max(f*.06,W-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:$,side:ne}of C)$.visible=U.y>n+9||(ne?ne*V:G)<Math.hypot(V,G)*.25}if(v){const U=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(y)?y:(U-x)/1e3)),x=U}return v||!!z}function j(y){if(S(),!y){b&&queueMicrotask(()=>{g||M()});return}const{weather:v="clear",night:k=!1,mapped:P=!1}=y,C=Object.hasOwn(_n,v)?_n[v]:_n.clear,I=Object.hasOwn(Gt,y.season)?Gt[y.season]:Gt.summer,z=br(32873),U=(v==="rain"||v==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,V={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:o?.toneMappingExposure},G=[c,s].filter(Boolean).map(N=>({light:N,color:N.color.clone(),intensity:N.intensity})),W=c?c.position.clone().sub(c.target.position).normalize():new Oe(.5,.8,-.3).normalize(),$=new Rt,ne=[];$.name="site-atmosphere";const ce={value:yr(z)},ue={value:new ze(Jo(v,k))},me=ue.value.clone();if(!P&&v!=="fog"){const N=k?v==="snow"?6385798:2635592:v==="rain"?5002847:v==="snow"?14017002:9145999;me.lerp(new ze(N),.89)}const be={value:0};!P&&v!=="fog"&&d&&h?.isMeshBasicMaterial&&i&&(V.resetPaving=Mr(u,be,ce,v==="snow"));const X={size:f,w:r,d:a,h:n,season:I,profile:C,weather:v,night:k,mapped:P,group:$,renderer:o,random:z,time:m,grain:ce,haze:ue,horizon:me,lightDir:W,join:be},ie=d?wr(X):null,ge=ie&&!k&&!P&&v!=="fog"&&v!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Ro,y.season)?Ro[y.season]:null;(b?.url||null)!==ge&&(M(),ge&&(b=vr(ge,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const R=P||ge?null:zr(z),_=y.data?.distantBuildings?.length?v==="clear"?91:104:42;g={original:V,group:$,sky:ie,mapped:P,darkMap:k&&P,grain:ce,foliage:R,lights:G,sides:ne,join:be,range:C.range,animated:U,minSpan:v==="fog"?10:P?_:17},d&&(d.material=ie),e.fog=new Aa(me,0,f*C.range),o&&(o.toneMappingExposure=V.exposure*(k?.205:v==="rain"?.73:1)),g.relight=()=>{c&&W.copy(c.position).sub(c.target.position).normalize();for(const{light:N}of G)N.intensity*=k?.52:C.sunlight,N.color.lerp(new ze(k?9418736:I.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new ze(k?11780828:v==="rain"?7702166:v==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:C.sunlight),R&&jr(X,ne,R);const K=[];if(k){const N=Math.max(9,Math.min(35,f*.86)),O=new lo(16766639,N*N*3.42,N*3.6,2);O.position.set(r*.72,n*1.45,-N);const Y=new lo(9812976,N*N*1.9,N*3.6,2);Y.position.set(-N*1.1,n*1.55,a*.91),P&&(O.position.set(r*.76+N*.25,n*1.6,-N*.8),Y.position.set(-N*.76,n*1.68,a+N*.63),O.intensity*=1.58,Y.intensity*=2.12),K.push(O,Y),$.add(O,Y)}P&&(V.resetPaving=Ws(e,o,v,k,K)),(v==="rain"||v==="snow")&&$.add(kr(X)),(v==="rain"||v==="snow")&&$.add(Sr(X)),$.traverse(N=>{N.userData.siteBackdrop=!0,N.userData.__noGtao=!0}),e.add($),x=performance.now(),w(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:j,update:w,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),M()}}}function Ar(e,t,i){if(e.length!==4||![3,4,5].includes(t))return null;const o=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]),r=e.map((l,c)=>o(l,e[(c+1)%4]));if(Math.min(...r)<3)return null;for(let l=0;l<4;l++){const[c,s]=e[l],n=e[(l+1)%4],f=e[(l+3)%4];if(Math.abs((n[0]-c)*(f[0]-c)+(n[1]-s)*(f[1]-s))>.08*r[l]*r[(l+3)%4])return null}const a=r[0]<r[1]?0:1;return{i:a,rise:Math.min(t===3?1.65:2.8,i*.28,r[a]*(t===3?.21:.075))}}function Bo(e,t,i){let o=!1;for(let r=0,a=e.length-1;r<e.length;a=r++){const[l,c]=e[r],[s,n]=e[a];c>i!=n>i&&t<(s-l)*(i-c)/(n-c)+l&&(o=!o)}return o}function Pr({points:e,holes:t=[]},i){let o=1/0,r=-1/0,a=1/0,l=-1/0;for(const[d,u]of e)o=Math.min(o,d),r=Math.max(r,d),a=Math.min(a,u),l=Math.max(l,u);let c=0,s=0,n=0,f=0;for(let d=1;d<8;d++)for(let u=1;u<8;u++){const h=o+(r-o)*d/8,p=a+(l-a)*u/8;if(!Bo(e,h,p)||t.some(M=>Bo(M,h,p)))continue;const m=i(h,p);if(!m)continue;const[g,x,b]=m;Math.max(g,x,b)<38||x>g*1.2&&x>b*1.2||(s+=g,n+=x,f+=b,c++)}return c<5?null:new ze().setRGB(s/(255*c),n/(255*c),f/(255*c),"srgb")}function No({texture:e,west:t,east:i,north:o,south:r}){const a=document.createElement("canvas");a.width=a.height=512;const l=a.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const c=l.getImageData(0,0,512,512).data;return a.width=a.height=0,(s,n)=>{const f=Math.floor((s-t)*512/(i-t)),d=Math.floor((o-n)*512/(o-r)),u=(f+d*512)*4;return f>=0&&f<512&&d>=0&&d<512&&c[u+3]===255?c.subarray(u,u+3):null}}function Fr(e,t){let i;if(t)try{const o=No(t.near),r=No(t.far);i=(a,l)=>o(a,l)??r(a,l)}catch{return}for(const o of e){if(o.far)continue;const r=o.mesh.geometry.attributes.color;for(const a of o.parts){if(!a.roof)continue;const{block:l,end:c,original:s}=a.roof,n=i&&Pr(l,i),f=n?s.clone().lerp(n,.87):s;for(let d=a.start;d<c;d++)r.setXYZ(d,f.r,f.g,f.b)}r.needsUpdate=!0}}function _r(e,t,i,o,r,a,l){const c=r-i,s=l-o;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=c*p-s*h;if(Math.abs(m)>1e-8){const g=((n-i)*p-(f-o)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const x=((n-i)*s-(f-o)*c)/m;if(x>=0&&x<=1)return!0}}n=d,f=u}return!1}function Uo({mesh:e,parts:t},i,o,r,a,l){let c=!1,s=0;for(const u of t){const h=l||!i.some(([p,m])=>u.rings.some(g=>_r(g,u.H,p,m,o,r,a)));h&&s++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=s>0,!s)return!0;const n=e.geometry;if(s===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new Et(h,1).setUsage(Ea))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const Lo=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Dr(e){const t=new Map,i=[];function o(r,a,l){const c=r,s=a==="ipark2021";if(t.has(c))return t.get(c);const n=document.createElement("canvas"),f=a==="raemian2021"?384:128;n.width=s?f:512,n.height=s?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),s&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const h=new Jn(n);h.colorSpace=vn,h.anisotropy=4;const p=new Oo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),Lo.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,x=m.naturalWidth*g,b=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-x/2,-b/2,x,b),s){const M=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>M,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+M)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=Lo.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(r,a,l,c,s,n,f,d,u){if(!globalThis.document||!l)return;const h=Math.hypot(n,f);if(mn(h)<6)return;const p=u?.mark,m=o(l,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,x=.5+(u?.stripe??.24)*.5,b=d*(u?.signHeight??.78),M=Math.min(h*(2-2*x-.09),g===4?2.3:p?7.6:9.6,(d-b-.55)*2/g);if(M<=0)return;const S=new st(new Ft(M,M*g),m);S.name="단지 외벽 · "+l,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+n*x-f*.07/h,b+(a.base||0),s+f*x+n*.07/h),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,i.push({owner:a,mesh:S}),r.add(S)},show(r){for(const{mesh:a,owner:l}of i)a.visible=l.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const fn=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function Ir(e,t,{kind:i,levels:o,hall:r}){const a=fn,l=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return l==="warehouse"?a.warehouse:l==="factory"?a.factory:r>=32&&o===1?a.warehouse:a.factory;if(l==="apartments")return a.apartment;if(l==="house"||l==="detached"||l==="terrace")return a.house;if(l==="retail"||l==="supermarket"||l==="commercial")return a.shop;if(e.residential)return o>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(l==="warehouse")return a.warehouse;if(l==="factory"||l==="industrial")return a.factory;if(r>0&&o===1)return r>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&o>=2&&o<=5&&i!==5?a.shop:a.other}const Er=900,tn=.72,To=12;function Rr(e){const t=e.length,i=e.map(([c,s],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-c,d-s);return{x:c,z:s,l:u,dx:(f-c)/u,dz:(d-s)/u}});let o=1/0,r=1;const a=[];for(let c=0;c<t;c++){const s=i.at(c-1),n=i[c],f=1+s.dx*n.dx+s.dz*n.dz;if(f<.22)return null;const d=(s.dz+n.dz)/f,u=-(s.dx+n.dx)/f;r=Math.max(r,Math.hypot(d,u)),a.push([d,u]);for(const h of i){if(h===s||h===n)continue;const p=n.x-h.x,m=n.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));o=Math.min(o,Math.hypot(p-g*h.dx,m-g*h.dz))}}const l=Math.min(.26,.41*o/r);return l>=.075?{edges:i,inner:a.map(([c,s],n)=>[i[n].x+l*c,i[n].z+l*s])}:null}function Br(e){const t=e.reduce((l,c)=>l+c.x,0)/e.length,i=e.reduce((l,c)=>l+c.z,0)/e.length;let o=null,r=-1/0;function a(l,c){let s=!1,n=1/0;for(const d of e){const u=l-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(s=!s)}const f=Math.min(n,6)-.06*Math.hypot(l-t,c-i);s&&n>4.16&&f>r+1e-6&&(r=f,o=[l,c])}a(t,i);for(const l of e)l.l>7&&a(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function Nr({ring:e,H:t,U:i,V:o,shell:r,roof:a,quad:l,budget:c}){const s=e.length,n=2*s;if(s>36||n>c)return null;const f=Rr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=r.clone().multiplyScalar(1.09),m=([v,k])=>{const P=v-e[0][0],C=k-e[0][1];return[v,t+tn,k,(P*i+C*o)/4,(-P*o+C*i)/4,-1]},g=([v,k],P)=>[v,t+P,k];for(let v=0,k=s-1;v<s;k=v++)l(m(e[k]),m(e[v]),m(d[v]),m(d[k]),p),l(g(d[v],0),g(d[k],0),g(d[k],tn),g(d[v],tn),h);const x={rise:tn,quads:n};if(t<24||c-n<To)return x;const b=Br(u);if(!b)return x;const M=(v,k,P,C=!1)=>[b[0]+v*i-k*o,t+P,b[1]+v*o+k*i,v/3,k/3,C?-1:0],S=(v,k,P=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,I])=>M(C*(2.45+k),I*(1.65+k),v,P)),w=S(.035,0),j=S(1.93,0),y=S(2.12,.09);l(...S(.035,.29),h);for(let v=0,k=3;v<4;k=v++)l(w[k],w[v],j[v],j[k],r),l(j[k],j[v],y[v],y[k],h);l(...S(2.12,.09,!0),p);for(const v of[-1.68,1.68])l(M(-1.5,v,.93),M(-.1,v,.93),M(-.1,v,1.52),M(-1.5,v,1.52),h);return x.quads+=To,x}const Ur=new Set(["primary","secondary","tertiary"]),Lr=new Set(["minor","residential","unclassified","service"]),xa=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),gn=e=>!!e&&e!=="no"&&e!=="0",va=e=>gn(e.bridge)||gn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Tr(e){const t=Ur.has(e.roadClass);return(t||Lr.has(e.roadClass))&&!gn(e.ramp)&&!gn(e.motorroad)&&!va(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Vr(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||va(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(xa))return;const o=i.map(t),[r,a]=o[0],[l,c]=o.at(-1),s=Math.hypot(l-r,c-a);if(!Number.isFinite(s)||s<2||s>74)return;const n=(l-r)/s,f=(c-a)/s;let d=0;for(const[u,h]of o){const p=(u-r)*n+(h-a)*f;if(p<d-.06||Math.abs((u-r)*f-(h-a)*n)>.62)return;d=p}return{x:r,z:a,dx:n,dz:f,length:s,kind:e.kind,half:e.kind===3?2.5:1.7}}function Gr(e,t){const i=[];for(const o of e.roads){if(!o||!Tr(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(i.length+o.points.length>6144)return[];if(!o.points.every(xa))continue;const r=o.points.map(t),a=o.width/2,l=ia(r,a+.45),c=[];let s=0;for(let n=1;n<r.length;n++){const[f,d]=r[n-1],[u,h]=r[n],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,x={x:f,z:d,dx:m,dz:g,len:p,start:s,r:a,line:o,edges:c,p:l[n-1],q:l[n]};c.push(x),i.push(x),s+=p}}return i}function Or(e,t){const i=[];for(const o of t){const r=o.dz*e.dx-o.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-o.x,l=e.z-o.z,c=(l*e.dx-a*e.dz)/r;if(c<-.001||c>o.len+.001)continue;const s=(l*o.dx-a*o.dz)/r,n=s*Math.abs(r),f=(e.length-s)*Math.abs(r);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(c,o.len));if(i.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=o.r-.42,h=-Math.min(u,(r>0?n:f)-.12),p=Math.min(u,(r>0?f:n)-.12);p-h<2||i.push({e:o,at:d,s,lo:h,hi:p,skew:(o.dx*e.dx+o.dz*e.dz)/r})}return i.sort((o,r)=>o.s-r.s),i.some((o,r)=>r&&o.s-i[r-1].s<o.e.r+i[r-1].e.r-.1)?[]:i}function Wr(e,{e:t,at:i,lo:o,hi:r,skew:a},l,c,s){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((r-o)/.92)),u=(r-o)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let x=0;x<d;x++){const b=o+x*u+h,M=o+(x+1)*u-h,S=i+(b+M)*a*.5,w=e.kind===1?(M-b)*a*.5:0;for(const[j,y]of f){const v=S+j,k=S+y,P=v-Math.abs(w),C=k+Math.abs(w);if(m=Math.min(m,P),g=Math.max(g,C),P<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const I of t.edges){if(I.start>=C)break;if(I.start+I.len<=P)continue;if(I.dx*t.dx+I.dz*t.dz<.955||p.length>=s)return;const z=(V,G)=>{const W=Math.min(1,Math.max(0,(V-I.start)/I.len)),$=(I.p?.[0]??I.dz)*(1-W)+(I.q?.[0]??I.dz)*W,ne=(I.p?.[1]??-I.dx)*(1-W)+(I.q?.[1]??-I.dx)*W;return[I.x+I.dx*I.len*W+G*$,.132,I.z+I.dz*I.len*W+G*ne]},U=[z(v+w,M),z(v-w,b),z(k-w,b),z(k+w,M)];if(![0,2].some(V=>U.every(G=>G[V]>(V===0?l:c)/2+.35)||U.every(G=>G[V]<-(V===0?l:c)/2-.35)))return;p.push(U)}}}return p.length?{pieces:p,start:m,end:g}:null}function qr(e,t,i,o,r=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const l=Gr(e,t);if(!l.length)return[];const c=globalThis.window?.__neoMemTier?176:416,s=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Vr(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=l.length)<0||s.length>=c)break;if(!Un([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,o/2+.35))for(const h of Or(u,l)){const p=h.e.line,m=n.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Wr(u,h,i,o,c-s.length);!g||m.some(([x,b])=>x<g.end+.1&&b>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(p,m),a&&Bi(a,u,h),s.push(...g.pieces))}}for(const[u,h]of n)r.set(u,[...r.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return s}const Xr=new ze(5398890),Hr=new ze(12502728),Dn=new ze(3752776),nn=.12,jt=.24,on=.31;function Kr(e,t,i,o,r,a=Xr){const l=[];for(const[u,h]of e){const p=l.at(-1);if(!p){l.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,x=Math.hypot(m,g);x<.01||(p.n=[g/x,-m/x],l.push({x:u,z:h,along:p.along+x}))}if(l.length<2)return;const c=l.at(-1).along,s=Math.min(1.5,c/3),n=[],f=[],d=t+.45;for(let u=0;u<l.length;u++){const h=l[u],p=l[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}r.push({pts:n.concat(f.reverse()),H:jt});for(let u=1;u<l.length;u++){const h=l[u-1],p=l[u],m=p.along-h.along,g=(b,M,S,w=0,j=0)=>{const y=(b-h.along)/m,v=Math.max(0,Math.min(1,b/s,(c-b)/s));return[h.x+(p.x-h.x)*y+M*(h.nx+(p.nx-h.nx)*y),S===0?0:nn+(S-nn)*v,h.z+(p.z-h.z)*y+M*(h.nz+(p.nz-h.nz)*y),M,b,w,j]},x=b=>o(g(b,-d,nn),g(b,d,nn),g(b,d,0),g(b,-d,0),Dn);u===1&&x(0),u===l.length-1&&x(c);for(const[b,M,S]of aa(i,h.along,m)){let w=h.along+b*m;const j=h.along+M*m;for(const y of[s,c-s,j])if(!(y<=w||y>j)){o(g(w,t,jt,t,S),g(w,-t,jt,t,S),g(y,-t,jt,t,S),g(y,t,jt,t,S),a);for(const v of[-1,1]){const k=(P,C,I,z,U)=>o(g(w,P*v,C),g(y,P*v,C),g(y,I*v,z),g(w,I*v,z),U);k(t,jt,t+.12,on,Dn),k(t+.12,on,d,on,Hr),k(d,on,d,0,Dn)}w=y}}}}const $r=`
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
    float post=abs(fract(uv.x/2.+.5)-.5);
    float picket=abs(fract(uv.x/.13+.5)-.5);
    if(v>.24&&v<1.24&&post>.025&&abs(v-.38)>.026&&picket>.09&&pixel<.14)discard;
    tone=v<.24?vec3(.31,.31,.29):vec3(.065,.086,.089);
    if(v>.24)tone=mix(tone,vec3(.145,.17,.154),1.-closeUp);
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
`;function Yr(){const e=new mt({side:It}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-5",e.userData.weather=o=>{t.value=+(o==="rain"),i.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:i}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+$r)},e}function Zr(e,t,i){if(!e.length)return null;const o=[],r=[];let a=0,l=0;function c(u,h,p){for(const m of[u,h,p])o.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function s(u,h,p,m){c(u,h,p),c(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,height:g,residential:x,dropA:b,dropB:M,side:S,normalA:w,normalB:j,bands:y,backLimit:v}of e){let me=function(_,K,N,O,Y,E){const L=q=>[[-N,O],[-N,Y],[N,Y],[N,O]].map(([J,fe])=>{const Z=ue(q,J,fe);return Z[6]=E,Z}),A=L(_),H=L(K);for(let q=0;q<4;q++){const J=(q+1)%4;s(A[q],A[J],H[J],H[q])}s(...A),s(...H.reverse())},R=function(_){W?W!==2&&s(..._):(s(_[0],_[1],_[3],_[6]),c(_[1],_[2],_[3]),s(_[3],_[4],_[5],_[6]))};const[k,P]=t(u),[C,I]=t(h),z=Math.hypot(C-k,I-P),U=(C-k)/z,V=(I-P)/z,G=p*.5,W={walk:0,wall:1,fence:2,hedge:3,block:4,retaining:4,guardrail:7}[m],$=_=>{if(!_)return[-V,U];const K=t(_);return[K[0]-n[0],K[1]-n[1]]},ne=$(w),ce=$(j),ue=(_,K,N)=>{const O=_/z,Y=ne[0]*(1-O)+ce[0]*O,E=ne[1]*(1-O)+ce[1]*O;return[k+U*_+Y*K,N,P+V*_+E*K,_,W?N:K*S,G,W]};if(W?l+=z:a+=z,m==="guardrail"){me(0,z,.06,.45,.77,7);for(let _=.15;_<z;_+=3)me(_-.065,_+.065,.055,0,.83,7);continue}if(m==="block"||m==="retaining"){const _=m==="block"?1.18:1.8;me(0,z,.105,0,_,4),me(0,z,.12,_,_+.06,6);continue}if(x){const _=m==="hedge",K=g!=null?g-.085:_?1.1:m==="wall"?1.44:1.03;if(me(0,z,_?.23:.135,0,K,4),me(0,z,_?.27:.175,K,K+.085,6),g==null&&z>=.5){const N=Math.max(1,Math.round((z-.5)/4.2));for(let O=0;O<=N;O++){const Y=.25+(z-.5)*O/N;if(O&&z<1.05)break;me(Y-.206,Y+.206,.206,0,K+.24,5),me(Y-.245,Y+.245,.245,K+.24,K+.34,6)}}if(!_)continue}const be=y?.length?Li(y,z):null,X=_=>{const K=m==="hedge",N=m==="fence",O=Math.min(1,b?_:1,M?z-_:1);if(!W){const H=be?.depth(_)??0,q=v??G,J=Math.min(O,1-H),fe=.126+.144*J,Z=[ue(_,(-G-.15)*S,.06),ue(_,(-G-.15)*S,fe-.022),ue(_,(-G-.127)*S,fe),ue(_,(-G-.025)*S,fe),ue(_,-G*S,.126+.124*J),ue(_,q*S,.126+.124*O),ue(_,q*S,.06)];if(H)for(const F of Z)F[6]=-H;return Z}const Y=K?(x?1.49:.94)+.055*Math.sin((k+P+_)*1.7):g??1.31,E=K?(x?.22:G)*(.81+.07*Math.sin(k+3*_+P)):G;if(N)return[ue(_,0,0),ue(_,0,Y)];const L=x?1.185:0,A=x?.2:G;return[ue(_,-A,L),ue(_,-E,Y),ue(_,E,Y),ue(_,A,L)]},ie=[0];if(m==="hedge")for(let _=1.6;_<z-.25;_+=1.6)ie.push(_);if(!W){const _=Math.min(1,z/2);b&&ie.push(_),M&&z-_>ie.at(-1)&&ie.push(z-_)}if(be){ie.push(...be.rows),ie.sort((_,K)=>_-K);for(let _=ie.length-1;_>0;_--)ie[_]-ie[_-1]<.001&&ie.splice(_,1)}ie.push(z);let ge=X(0);w||R(ge);for(const _ of ie.slice(1)){const K=X(_);for(let N=1;N<K.length;N++)s(ge[N-1],ge[N],K[N],K[N-1]);ge=K}j||R(ge)}const f=new ft;f.setAttribute("position",new qe(o,3)),f.setAttribute("edge",new qe(r,4)),i?Yn(f,i):f.computeVertexNormals();const d=new st(f,Yr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:l}),d.receiveShadow=!0,d}const lt=.06,Vo={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Jr={beach:lt+.001,estate:lt-.02,field:lt-.002,grass:lt,park:lt+.002,wood:lt+.004,water:lt+.006};function xn([e,t],i){let o=!1;for(let r=0,a=i.length-1;r<i.length;a=r++){const[l,c]=i[a],[s,n]=i[r];c>t!=n>t&&e<l+(s-l)*(t-c)/(n-c)&&(o=!o)}return o}function At([e,t],i,o,r=!0){for(let a=r?0:1,l=r?i.length-1:0;a<i.length;l=a++){const[c,s]=i[l],n=i[a][0]-c,f=i[a][1]-s,d=Math.max(0,Math.min(1,((e-c)*n+(t-s)*f)/(n*n+f*f||1)));if((e-c-n*d)**2+(t-s-f*d)**2<o*o)return!0}return!1}function In(e,{points:t,holes:i},o){return At(e,t,o)||xn(e,t)&&!i?.some(r=>r?.length>=3&&xn(e,r)&&!At(e,r,o))}function En(e,t,i,o,r,a){if(!i.length)return;const l=new ft;l.setAttribute("position",new qe(i,3)),l.setAttribute("color",new qe(o,3)),l.computeVertexNormals();const c=new Wo({vertexColors:!0,roughness:r,side:It}),s=new st(l,c);s.name=t,s.userData.siteBackdrop=s.userData.__noGtao=!0,s.receiveShadow=!0,e.add(s)}function Qr(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(r=>Ht(r,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const o=r=>Math.round(r*1e6)/1e6;try{return Ko.union(...i.map(r=>r.map(a=>a.map(([l,c])=>[o(l),o(c)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function el(e,t,i,o){const{rings:r}=e;if(!no(r[0],i,o,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,l=o/2+.4;try{return Ko.difference(r,[[[-a,-l],[a,-l],[a,l],[-a,l]]]).map(([s,...n])=>Ht({points:s,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const ct=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*tl(e,t){const i=e.points.map(c=>c[0]),o=e.points.map(c=>c[1]),r=Math.max(...i),a=Math.max(...o),l=[];for(let c=Math.floor(Math.min(...i)/9)*9;c<=r;c+=9)for(let s=Math.floor(Math.min(...o)/9)*9;s<=a;s+=9){const n=c*487+s,f=[c+ct(n)*4-2,s+ct(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?l.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*l.sort((c,s)=>ct(c.seed+31)-ct(s.seed+31));else if(e.kind==="estate"){for(const c of l)c.rank=Math.sqrt(c.d)+ct(c.seed+15)*83;yield*l.sort((c,s)=>c.rank-s.rank)}else yield*l.sort((c,s)=>c.d-s.d)}function nl({data:e,edges:t=[],bearing:i=0,offset:o=[0,0],w:r,d:a,shore:l,level:c,continuous:s=!1}){const n=new Rt;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=X=>gt(X,i,o),d=[],u=[],h=[],p=[],m=[],g=[],x=[],b=[],M=[],S=[],w=i*Math.PI/180,j=Math.cos(w),y=Math.sin(w),v=[],k=(e.full?.land||e.land||[]).filter(X=>X.kind==="water"&&X.points?.length),P=Qr(e.land||[]).sort((X,ie)=>Ue(X,o,!0)-Ue(ie,o,!0)),C=(e.estates||[]).filter(X=>X.points.length<=512).sort((X,ie)=>Ue(X,o,!0)-Ue(ie,o,!0)).slice(0,20).map(X=>({...X,kind:"estate"}));for(const X of[...P,...(e.land||[]).filter(ie=>ie.kind!=="park"),...C]){if(l&&X.kind==="beach"||!Object.hasOwn(Vo,X.kind)||!X.points?.length)continue;const ie=Ht(X,f,2048);if(!ie)continue;const ge=X.kind==="water"&&X.ocean===!0,R=el(ie,ge?"ocean":X.kind,r,a);if(ge&&g.push(X),s&&X.kind==="wood"&&e.coverGrid?.some(O=>X.points.every(([Y,E])=>Y>=O.west-.01&&Y<=O.east+.01&&E>=O.south-.01&&E<=O.north+.01))){R.length&&v.push(X);continue}if(!R.length)continue;const _=X.kind==="water",K=new ze(Vo[X.kind]),N=Jr[X.kind];for(const{rings:O,faces:Y}of R){const E=O.flat();for(const[L,A,H]of Y)for(const q of[L,H,A]){const[J,fe]=E[q];if(ge){p.push(J,N,fe),m.push(o[0]-j*J-y*fe,o[1]+y*J-j*fe);continue}if(X.kind==="beach"){u.push(J,N,fe),h.push(K.r,K.g,K.b);continue}_||d.push(o[0]-j*J-y*fe,o[1]+y*J-j*fe,X.kind==="estate"?-1:X.kind==="field"?2:X.kind==="wood"?1:0),(_?M:x).push(J,N,fe),(_?S:b).push(K.r,K.g,K.b)}}(X.kind==="wood"||X.kind==="park"||X.kind==="estate")&&v.push(X)}const I=()=>{En(n,"지도 녹지",x,b,.96);const X=n.getObjectByName("지도 녹지");return X&&X.geometry.setAttribute("cover",new qe(d,3)),fa(n,X)};if(En(n,"지도 수면",M,S,.34),u.length){En(n,"지도 해변",u,h,1);const X=n.children.at(-1).material;X.onBeforeCompile=ie=>{ie.vertexShader=`varying vec2 sandPoint;
`+ie.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),ie.fragmentShader=`varying vec2 sandPoint;
`+ie.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const X=new ft;X.setAttribute("position",new qe(p,3)),X.setAttribute("uv",new qe(m,2));const ie=new st(X,oi(n,g,l));ie.name="지도 바다 · 해안선",ie.userData.siteBackdrop=ie.userData.__noGtao=!0,n.add(ie)}if(!v.length)return I(),n;const z=new Set,U=qn(),V=qn(),G=e.full||e,W=t.map(X=>({points:[X.a,X.b],radius:X.width/2})),$=(e.buildings||[]).filter(X=>X.residential&&X.sign&&X.height>=18),ne=[...G.buildings||[],...e.extra||[]],ce=(G.land||[]).filter(X=>X.points?.length);let ue=0,me=v.filter(X=>X.kind==="wood").length;for(const X of v){const ie=X.kind==="estate",ge=X.kind==="park",R=ge?48:96;let _=R;if(X.kind==="wood"&&(_=z.size+Math.ceil((R-z.size)/me),me--),!(z.size>=_))for(const{p:K,seed:N}of tl(X,o)){if(z.size>=_)break;const O=ge?1.68+ct(N+2)*1.2:ie?1.72+ct(N+2)*1.28:1.8+ct(N+2)*1.55;if(ie){if(ue>=48)break;if(!$.some(L=>{const A=Ue(L,K,!0);return A>16&&A<361})||ce.some(L=>In(K,L,O)))continue}if(z.has(N)||!xn(K,X.points)||At(K,X.points,O)||X.holes?.some(L=>xn(K,L)||At(K,L,O))||k.some(L=>In(K,L,O))||ne.some(L=>In(K,L,O))||W.some(L=>At(K,L.points,L.radius+(ie?O:.4),!1))||G.roads?.some(L=>At(K,L.points,O+(L.width||5)/2+.5,!1)))continue;const[Y,E]=f(K);if(!(Math.abs(Y)<r/2+O+1&&Math.abs(E)<a/2+O+1)){if(z.add(N),ie){ue++;const[L,A]=K,H=(q,J)=>{const fe=L+J*O*Math.cos(q),Z=A+J*O*Math.sin(q),[F,T]=f([fe,Z]);x.push(F,lt-.008,T),b.push(.14,.21,.075),d.push(fe,Z,-2-J)};for(let q=0;q<10;q++)H(0,0),H((q+1)*Math.PI/5,1),H(q*Math.PI/5,1)}Xn(ge||s&&!ie?U:V,Y,E,O,N,i*Math.PI/180,X.kind==="wood",c?.(Y,E)??0)}}}const be=I();return Hn(n,"공원 조경 · 위치 추정",U,be),Hn(n,"수림 표현 · 위치 추정",V,be),n}function ol({data:e,bearing:t=180,offset:i=[0,0],w:o,d:r,terrain:a,connected:l=!1,wake:c}){const s=Ps({terrain:a,data:e,bearing:t,offset:i,w:o,d:r,connected:l}),n=new Rt;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,r/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>gt(E,t,i),p=ms(),m=[],g=Dr(c);let x=!1,b=!1;const M=[];function S(){if(g.show(x),b)for(const E of M)E.visible=!1}const w=s?.connected?ai(e,a):null,{visual:j,junctions:y}=Wn(e),v=new Map,k=qr(j,h,o,r,y,v),P=oa(j,h,o,r,i,v),C=nl({data:j,edges:P,bearing:t,offset:i,w:o,d:r,shore:w,level:s,continuous:!!s?.connected});if(n.add(C),s)for(const E of C.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&Yn(E.geometry,s);const I=new Map,z=[],U=new Map;function V(E){return I.has(E)||I.set(E,{pos:[],rgb:[],attr:[]}),I.get(E)}function G(E,L,A,H,q){for(const J of[L,A,H])E.pos.push(J[0],J[1],J[2]),E.attr.push(J[3]||0,J[4]||0,J[5]||0,J[6]||0);for(let J=0;J<3;J++)E.rgb.push(q.r,q.g,q.b)}function W(E,L,A,H,q,J){G(E,L,A,H,J),G(E,H,q,L,J)}let $=Er,ne=0,ce=0,ue=0,me=0,be=0;const X=e.extra?[...e.buildings,...e.extra]:e.buildings,ie=s?.connected?e.distantBuildings:null;let ge=0;for(let E=0;E<X.length+(ie?.length||0);E++){const L=E>=X.length,A=L?ie[E-X.length]:X[E],H=Ht(A,h);if(!H)continue;const{rings:q,faces:J}=H;if(no(q[0],o,r,q.slice(1))){!L&&!A.size&&ue++;continue}const fe=q[0].reduce(([Se,Pe],[Ee,De])=>[Se+Ee,Pe+De],[0,0]),Z=Math.min(L?650:400,Math.max(2,Number(A.height)||7)),F=V(L?"skyline":Math.round(Math.atan2(fe[0],fe[1])*12/Math.PI)),T=s?s(fe[0]/q[0].length,fe[1]/q[0].length):0,te={mesh:{visible:!0},start:F.pos.length/3,rings:q,H:Z+T,base:T};(F.parts??=[]).push(te),L||U.set(A,te);const{kind:oe,seed:Q,pitch:re,levels:de,ux:le,uy:se,shell:Me,roof:xe,accent:we,design:ke,hall:Ae}=ds(A.points,Z,A);te.use=Ir(A,Z,{kind:oe,levels:de,hall:Ae});const _e=new ze(Me),Fe=new ze(xe),Ce=_e.clone().multiplyScalar(.68),Xe=q.flat(),Ne=-le*d+se*u,nt=-le*u-se*d,bt=Se=>{const[Pe,Ee]=Xe[Se],De=Pe-Xe[0][0],Ge=Ee-Xe[0][1];return[Pe,Z,Ee,(De*Ne+Ge*nt)/(oe===4?.72:3.6),(-De*nt+Ge*Ne)/5,oe===4?-2:-1,Q]},yt=A.estimated!==!1,rt=(A.industrial||A.building||s?.connected&&Ae>0)&&!L&&!A.size&&!A.registryHeight&&!A.explicitHeight&&yt&&q.length===1&&de<=2&&Ar(Xe,te.use,Z);if(rt){const[Se,Pe,Ee,De]=[0,1,2,3].map(ee=>bt((ee+rt.i)%4)),Ge=(ee,ae)=>ee.map((je,ve)=>ve===1?Z+rt.rise:(je+ae[ve])/2),Be=Ge(Se,Pe),Re=Ge(Ee,De);W(F,Se,Be,Re,De,Fe),W(F,Be,Pe,Ee,Re,Fe),te.H+=rt.rise,te.roof={block:A,end:F.pos.length/3,original:Fe};const B=ee=>ee.slice(0,3);G(F,B(Se),B(Pe),B(Be),_e),G(F,B(Ee),B(De),B(Re),_e)}else{for(const[Se,Pe,Ee]of J)G(F,bt(Se),bt(Ee),bt(Pe),Fe);!L&&!A.size&&(te.roof={block:A,end:F.pos.length/3,original:Fe})}const Je=!L&&A.residential&&Z>=18&&q.length===1&&$>0&&Nr({ring:q[0],H:Z,U:Ne,V:nt,shell:_e,roof:Fe,quad:(...Se)=>W(F,...Se),budget:$});if(Je&&($-=Je.quads),!L)for(const Se of q)m.push({pts:Se,H:Z,owner:te});const ut=!L&&A.sign?ls(q[0],Ne,nt):null;for(const Se of q)for(let Pe=0,Ee=Se.length-1;Pe<Se.length;Ee=Pe++){const[De,Ge]=Se[Ee],[Be,Re]=[Se[Pe][0]-De,Se[Pe][1]-Ge],B=Math.hypot(Be,Re);if(B<1e-6)continue;const ee=Ae>0&&!L&&de===1&&Se===q[0]&&Be*Ne+Re*nt<-.8*Ae,ae=ee?2*Math.floor(B/re/2)+1:Math.max(1,Math.round(B/re)),je=ee?6+Math.min(.86,4.2/(Z-.23)):oe+.1+.8*((Q+(Pe+1)*.61803398875)%1),ve=(pe,Le,Qe)=>[De+pe*Be,Le,Ge+pe*Re,pe*ae-(ee?(ae-1)/2:0),Le*de/(L?Z:Z-.23),Qe,Q],ye=(pe,Le,Qe,ot)=>W(F,ve(0,pe,ot),ve(1,pe,ot),ve(1,Le,ot),ve(0,Le,ot),Qe);if(!L&&(A.levels||A.sign&&Z>=18)&&Se===q[0]){const pe=new ze(we??7049602),Le=new ze(10197902),Qe=mn(B);if(Qe<16&&(!A.housingFloors||Math.abs(Be*Ne+Re*nt)<B*.4)){if(ye(0,3,Le,0),ye(3,Z-.23,_e,0),ut?.has(Pe)){const Ve=n.children.length;g.add(n,te,A.sign,De,Ge,Be,Re,Z,ke),n.children.length>Ve&&M.push(n.children[Ve])}const We=(Ve,$e)=>[De+Ve*Be-Re*.04/B,$e,Ge+Ve*Re+Be*.04/B],Te=ke?.stripe??.24,Ke=Z*(ke?.rise??1)-.23,at=(Ve,$e,Bt,et,wt)=>W(F,We(Ve,Bt),We($e,Bt),We($e,et),We(Ve,et),wt);at(.025,Te,3,Ke,pe),ke&&(at(Te+.01,Te+.027,3,Z-.23,Ce),at(.86,.98,3,Math.min(.39*Z,15),pe),.13*Z>3&&at(Te+.027,.86,3,Math.min(.13*Z,5.5),Le))}else if(Qe<6)ye(0,Z-.23,_e,B>=2.1?je:0);else{const We=Math.max(1,Math.round((B+1e-9)/12)),Te=(Ke,at,Ve,$e)=>[De+Ke*Be-Ve*Re/B,at,Ge+Ke*Re+Ve*Be/B,Ke*We*3,at*de/(Z-.23),$e,Q];for(let Ke=0;Ke<We;Ke++){const at=Ke/We,Ve=(Ke+1/3)/We,$e=(Ke+1)/We,Bt=(et,wt,io,so,ba,Kt)=>W(F,Te(et,io,wt,Kt),Te(so,io,wt,Kt),Te(so,Z-.23,wt,Kt),Te(et,Z-.23,wt,Kt),ba);Bt(at,0,0,Ve,pe,je),Bt(Ve,.57,0,$e,_e,je);for(const et of[Ve,$e])W(F,Te(et,0,0,0),Te(et,0,.57,0),Te(et,Z-.23,.57,0),Te(et,Z-.23,0,0),Ce);W(F,Te(Ve,Z-.23,0,0),Te($e,Z-.23,0,0),Te($e,Z-.23,.57,0),Te(Ve,Z-.23,.57,0),Fe)}}}else{const pe=A.residential&&Z>=18&&mn(B)<=16&&Math.abs(Be*Ne+Re*nt)<.2*B;!L&&!pe&&B>2&&Z>=2.8&&Z<3.5&&te.use!==fn.other&&(!Ae||te.use===fn.house||te.use===fn.shop)&&(te.low??=[]).push(F.pos.length/3),ye(0,L?Z:Z-.23,_e,!pe&&B>2&&(Z>=3.5||Ae>0&&!L)?je:0)}L||(Je?ye(Z-.23,Z+Je.rise,_e,0):ye(Z-.23,Z,Ce,0))}if(s){for(let Se=te.start*3+1;Se<F.pos.length;Se+=3)F.pos[Se]+=T;for(const Se of q)for(let Pe=0;Pe<Se.length;Pe++){const[Ee,De]=Se.at(Pe-1),[Ge,Be]=Se[Pe],Re=Math.ceil(Math.hypot(Ge-Ee,Be-De)/(L?16:6));let B=Ee,ee=De;for(let ae=1;ae<=Re;ae++){const je=ae/Re,ve=Ee+(Ge-Ee)*je,ye=De+(Be-De)*je,pe=Fs(s,B,ee,ve,ye)-.2;pe<T-.2&&W(F,[B,pe,ee],[ve,pe,ye],[ve,T,ye],[B,T,ee],Ce),B=ve,ee=ye}}}te.end=F.pos.length/3,L?ge++:A.size?ce++:ne++}const R=V("roads");for(const E of e.roads){if(E.bridge===!0)continue;const L=Math.max(.75,Math.min(20,E.width/2||2.5));let A;for(const H of E.points){const q=h(H);if(A&&Un(A,q,o/2+L,r/2+L)){me++;break}A=q}}for(const E of j.roads){const{paving:L,curb:A,margin:H}=p.startRoad(E,R.pos.length/3),q=E.points.map(h),J=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){q.some((F,T)=>T&&Un(q[T-1],F,o/2+J,r/2+J))&&be++,Kr(q,J,y.get(E),(...F)=>W(R,...F),m,L);continue}const fe=ia(q,J+H);let Z=0;for(let F=1;F<q.length;F++){const[T,te]=q[F-1],[oe,Q]=q[F],re=oe-T,de=Q-te,le=Math.hypot(re,de);if(le<.01)continue;const se=(xe,we,ke,Ae=0,_e=0)=>{const Fe=fe[F-1],Ce=fe[F],Xe=de/le,Ne=-re/le;return[T+re*xe+we*((Fe?.[0]??Xe)*(1-xe)+(Ce?.[0]??Xe)*xe),ke,te+de*xe+we*((Fe?.[1]??Ne)*(1-xe)+(Ce?.[1]??Ne)*xe),we,Z+le*xe,Ae,_e]},Me=E.roadClass==="path"?.106:.12;for(const[xe,we,ke]of[[J+H,.087,A],[J,Me,L]]){const Ae=xe===J?J:0;for(const[_e,Fe,Ce]of Ae?aa(y.get(E),Z,le):[[0,1,0]])W(R,se(_e,xe,we,Ae,Ce),se(_e,-xe,we,Ae,Ce),se(Fe,-xe,we,Ae,Ce),se(Fe,xe,we,Ae,Ce),ke);for(const _e of F===1?[0,1]:[1]){if(fe[F-1+_e])continue;const Fe=Ce=>[T+re*_e+xe*Math.cos(Ce*Math.PI/6),we-.009,te+de*_e+xe*Math.sin(Ce*Math.PI/6)];for(let Ce=0;Ce<12;Ce++)G(R,se(_e,0,we-.009),Fe(Ce),Fe(Ce+1),ke)}}Z+=le}}if(k.length){p.startRoad({surface:"asphalt"},R.pos.length/3);const E=new ze(15329503);for(const[L,A,H,q]of k)W(R,L,A,H,q,E)}for(const[E,L]of I){if(!L.pos.length)continue;const A=new ft;if(A.setAttribute("position",new qe(L.pos,3)),A.setAttribute("color",new qe(L.rgb,3)),A.computeVertexNormals(),A.setAttribute("street",new qe(L.attr,4)),E!=="roads"){const q=new Uint8Array(L.pos.length/3);for(const J of L.parts){q.fill(J.use,J.start,J.end);for(const fe of J.low||[])q.fill(J.use+10,fe,fe+6)}A.setAttribute("facadeUse",new Go(q,1))}E==="roads"&&(p.bindRoads(A),s&&Yn(A,s));const H=new st(A,E==="roads"?p.road:p.wall);H.userData.siteBackdrop=!0,H.userData.__noGtao=!0,H.receiveShadow=!0,n.add(H),L.mesh=H,E==="skyline"&&(H.name="원경 건물"),E!=="roads"&&z.push({mesh:H,parts:L.parts,far:E==="skyline",outside:!1})}const _=Zr(P,h,s);_&&n.add(_);const K=[[0,0],[-o/2,-r/2],[o/2,-r/2],[-o/2,r/2],[o/2,r/2]],N=tt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let O;const Y=la(m,C.userData.treeShadows);if(Y&&s){const E=Y.mesh.geometry;Y.mesh.geometry=ao(E,s,!0),E.dispose()}return Y&&n.add(Y.mesh),{group:n,shore:w,count:ne,distantCount:ge,illustrated:ce,omitted:ue,cutRoads:me,cutBridges:be,walls:m,level:s,setAerial(E,L){Fr(z,E?L:null),p.setAerial(E),b=E===!0,S()},baseAt:(E,L,A)=>U.get(E)?.base??s?.(L,A)??0,displayed:E=>!!U.get(E)?.mesh?.visible,lighting(E){C.userData.applyWater?.(E),C.userData.applySeason?.(E),_?.material.userData.weather(E.weather),p.apply(E),x=E.night;const L=E.sun;Y?.paint(E.weather,E.night,L?.dir?{dir:[-L.dir[0],L.dir[1],L.dir[2]]}:L,E.season)},update(E,L=!1){const A=o/2-E.position.x,H=E.position.z-r/2,q=E.position.y;if(!O||O.x!==A||O.z!==H||O.h!==q||O.walking!==L){O={x:A,h:q,z:H,walking:L};let J=!1;for(const fe of z)if(fe.far){const Z=Math.max(Math.hypot(A,H),Math.hypot(o,r)/2)>=N;(Z||fe.outside)&&Uo(fe,K,A,q,H,L),fe.outside=Z}else Uo(fe,K,A,q,H,L)&&(J=!0);J&&Y?.refresh()}S()},dispose(){n.removeFromParent(),Y?.dispose(),C.removeFromParent();for(const E of C.children)E.geometry.dispose(),E.material.dispose();for(const E of n.children)E.geometry.dispose();_?.material.dispose(),g.dispose(),p.dispose(),w?.dispose()}}}function al(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,o=t.sun;if(i.alt!==o.alt||i.az!==o.az||!i.dir||!o.dir||i.dir.length!==o.dir.length||i.dir.some((a,l)=>a!==o.dir[l]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function gl(e,t,i,o){const{scene:r,camera:a,w:l,d:c}=e;let s,n,f,d,u,h;const p=r.children.find(z=>z.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=r.children.filter(z=>z.userData.yardStripe),x=new Set,b={value:null},M=[-.55,.64,.53],S=m?xr(e,p,o):null;let w=null,j=null;function y(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(l/2-a.position.x,a.position.z-c/2)}function v(){w&&a.near===w.near&&(a.near=w.base,a.updateProjectionMatrix()),w=null}function k(){if(v(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),s?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const z of x)z.visible=!0;x.clear()}}function P(){if(f){if(n){n.group.visible=!0;for(const z of g)z.visible&&(x.add(z),z.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}if(d&&(d.visible=!0),s.apply({...f,mapped:!!n}),b.value=f.sun?.dir||M,n?.level&&!h&&(h=Ds(r,n.level,{...f,w:l,d:c,groundSun:b,grain:s.grain,shore:n.shore})),h){const z=n.level,U=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:c/2,radius:U,height(V,G){const W=l/2-V,$=G-c/2,ne=U/Math.max(U,Math.hypot(W,$));return z(W*ne,$*ne)}}}u.apply(f),h?S?.show(f,n,z=>{const U={...f,sun:z};t.siteSun=z?.alt>0?z:null,i(t.siteSun?"현장":"기본"),n.lighting(U),s.relight(),b.value=z?.dir||M}):S?.dispose(),o()}}function C(z,U=!1){if(U&&al(f,z)||!z&&!f)return;if(k(),(!z?.data||f?.data!==z.data||f?.terrain!==z.terrain||f?.bearing!==z.bearing||f?.offset!==z.offset)&&(n?.dispose(),n=null),(!d||!z||f?.terrain!==z.terrain||f?.offset!==z.offset||f?.bearing!==z.bearing||f?.data!==z.data||f?.season!==z.season||f?.weather!==z.weather||f?.night!==z.night)&&(d?.dispose(),d=null),f=t.siteContext=z,!f){S?.dispose(),i("기본");return}try{s??=Cr(e),u??=Za(e),z.data&&!n&&(n=ol({...z,w:l,d:c,connected:m,wake:o}),r.add(n.group)),z.terrain&&!d&&(d=ii({...z,w:l,d:c,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&r.add(d)),t.siteSun=z.sun?.alt>0?z.sun:null,i(t.siteSun?"현장":"기본"),P()}catch(G){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,i("기본"),G}}function I(){k(),S?.dispose(),d?.dispose(),d=null,s?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,s=null,f=null}return t.siteContext&&C(t.siteContext),{beforeFrame(z){return j=z,o(),()=>{j===z&&(j=null)}},apply:C,suspend:k,resume:P,dispose:I,active:()=>!!f,clearOrbit(){const z=y();z&&Number.isFinite(z.minimum)&&(a.position.y=Math.max(a.position.y,z.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(z,U)=>!!n?.group.visible&&pi(e,t,z,U,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const z=j;if(z&&(j=null,z(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const U=w&&a.near===w.near?w.base:a.near,V=a.position.y-(y()?.ground??0),G=Math.max(U,Math.min(12,V/32));G!==a.near&&(a.near=G,a.updateProjectionMatrix(),w={base:U,near:G})}else v();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&li(e.renderer.domElement,a,f.bearing),hi(e,f,n,t.fp?.on||t.fp?.trans),!!s.update()||!!z}}}const an=(e,t,i)=>Math.max(t,Math.min(i,e));function il({data:e,bearing:t=180,offset:i=[0,0]},o,r,a){const l=y=>gt(y,t,i),c=[];for(const y of e.extra?[...e.buildings,...e.extra]:e.buildings){const v=Ja(y,l);if(!v||no(v[0],o,r,v.slice(1)))continue;const k=Math.sqrt(Ue(y,i,!0)),P=an(y.height||5,2,400);let C=0,I=0;for(const z of v[0])C+=z[0],I+=z[1];c.push({distance:k,height:P,angle:Math.atan2(C,I)})}c.sort((y,v)=>y.distance-v.distance);const s=e.roads.map(y=>Math.sqrt(Ue(y,i,!1))).sort((y,v)=>y-v),n=Math.max(o,r),f=c.slice(0,4),d=Math.max(0,...f.map(y=>y.height)),u=f[0]?.distance||0,h=s.length?Math.min(s[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let y=0;y<12;y++){const v=Math.PI-.58+y*Math.PI/6;let k=0;for(const P of f){const C=Math.cos(v-P.angle);k+=(C>.65?-3:-C)/(1+P.distance/50)}k>g&&(g=k,m=v)}const x=bn({data:e,bearing:t,offset:i},o,r).filter(y=>y.kind!=="road"&&y.distance<100),b=x.filter((y,v)=>x.findIndex(k=>k.name===y.name)===v).slice(0,3);let M=p;if(b.length){let y=0,v=0;for(const k of b){const P=k.height>20?1.85:1;y+=P*k.x/k.distance,v+=P*k.z/k.distance,M=Math.max(M,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(y,v)>.45&&(m=Math.atan2(-y,-v))}const S=b.length&&e.extra?.length?1.06:an(.84+d*.002,.84,1.04),w=a>=1.8,j=Math.max(M*2/an(a,.42,1.22),Math.hypot(o,r)*(w?1.85:1.55)/an(a,.42,1));return{rx:S,ry:m,span:j,vx9:w?-.15:0,vy9:w?.087:0}}function xl(e,t,i,o,r){if(!e?.data)return!1;const{rx:a,ry:l,span:c,vx9:s,vy9:n}=il(e,t,i,o.aspect),f={rx:a,ry:-l,zoom:.88,dk9:1,vx9:s,vy9:n};if(!r(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-i/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,c/u)})}export{ml as Controls,xl as moveOverview,gl as siteView};
