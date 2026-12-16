const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as ge,bT as sn,j as _,cD as no,cF as Gi,r as Wi,_ as qi}from"./index-BUZonSOx.js";import{V as Ve,I as oo,D as Xt,y as Ft,L as Pt,B as mt,F as Oe,ay as Ct,x as Ht,M as lt,f as je,az as di,m as Tn,t as yo,r as Wt,s as hi,R as ln,aA as pi,ah as Kt,b as rn,J as $t,X as io,aw as Xi,ao as Vt,ap as wo,aB as Hi,n as cn,k as Ki,aC as $i,S as fn,a9 as mi,W as Yi,ar as Fo,aD as Zi,aE as Po,C as Ji,aF as Qi,T as ea,a5 as gi,aG as ta,a2 as na,aH as oa}from"./vendor-three-BsLS6JRJ.js";import{n as Un,f as ia,s as Qt,l as _o,t as Mo,a as Gt,i as vi,b as aa}from"./siteSources-retry-CSirLuYp.js";import{bM as sa,bN as mn,bO as ra,bP as Vn,bQ as la,bR as ca,bS as xi,bT as bi,bU as fa,bV as ua,bW as da,bX as ha,bY as yi,bZ as Do,b_ as pa,b$ as Eo,c0 as ma,c1 as ga,c2 as va,c3 as xa,c4 as ba,c5 as ko,c6 as Ne,c7 as rt,c8 as At,c9 as ya,ca as Io,cb as ao,cc as So,cd as wa,ce as Ma}from"./usePreviewWarm-CezI08rx.js";import{l as On,a as ka,b as Sa,h as wi,s as za,c as ja,d as un,e as Ca,m as Aa,t as Fa}from"./siteEnvironment-retry-BffFXs84.js";import{b as Ro}from"./siteLocator-retry-DQY_2bhW.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./siteApartmentMatch-retry-DHb1FSSW.js";function Pa(e,t,a){const o=e*Math.PI/180,r=Math.sin(o),i=Math.cos(o);return Math.atan2(-r*t-i*a,i*t-r*a)*180/Math.PI}const _n=new WeakMap;function Mi(e,t){e.style.setProperty("--north",t+"deg")}function _a(e,t){const a=_n.get(e)||{};return a.node=t,_n.set(e,a),a.angle!=null&&Mi(t,a.angle),()=>{a.node===t&&(a.node=null)}}function Da(e,t,a){if(!e||!Number.isFinite(a))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,r=Math.round(Pa(a,o[0],o[2])*10)/10;let i=_n.get(e);i||_n.set(e,i={}),r!==i.angle&&(i.angle=r,i.node&&Mi(i.node,r))}const Cn=new WeakMap;function Ea(e,t){const a={host:t};return Cn.set(e,a),()=>{Cn.get(e)===a&&Cn.delete(e)}}function Ia(e,t,a,o){const r=new Set,i=[];for(const l of e){const{x:c,y:s,name:n,half:f}=l,d=n.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||c<f+5||c>t-f-5||s<32||s>a-6)&&!o.some(([u,h,p,m])=>c+f>u&&c-f<p&&s>h&&s-30<m)&&!i.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(s-u.y)<34)&&(i.push(l),r.add(d),i.length===5))break}return i}function Ra([e,t,a],[o,r,i],l){const c=o-e,s=i-a;if(r<.75*Math.hypot(c,s))return!0;for(const{pts:n,H:f,owner:d}of l){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,g]of n){const v=m-h,x=g-p,M=c*x-s*v;if(Math.abs(M)>1e-8){const S=((h-e)*x-(p-a)*v)/M;if(S>0&&S<1&&t+S*(r-t)<u){const y=((h-e)*s-(p-a)*c)/M;if(y>=0&&y<=1)return!0}}h=m,p=g}}return!1}function Na(e,t,a){const[o,r,i,l]=a?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,r-4,i+4,l+4]}function Ba({renderer:e,camera:t,w:a,d:o},r,i,l){const c=e.domElement,s=Cn.get(c);if(!s)return;const{host:n}=s;if(!i?.group.visible||l){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(s.signature===f&&s.layout===i&&s.width===c.width&&s.height===c.height)return;s.layout!==i&&(s.places=Un(r,a,o)),Object.assign(s,{layout:i,signature:f,width:c.width,height:c.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...n.children],x=new Ve(a/2,2,o/2).project(t),M=(x.x+1)*d/2,S=(1-x.y)*u/2,y=[[M-22/m,S-20/m,M+22/m,S+18/m]],j=n.parentElement.querySelector(".ns-stamp");j&&y.push([j.offsetLeft-6,j.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const w=y.map(C=>C.map(D=>D*m)),b=n.parentElement.parentElement;for(const C of b.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const D=C.getBoundingClientRect();D.width&&D.height&&w.push(Na(h,D,p))}const k=[a/2-t.position.x,t.position.y,t.position.z-o/2];for(const C of s.places){const D=i.baseAt?.(C.block,C.x,C.z)??0;if(C.kind==="road"&&Ra([C.x,D+1,C.z],k,i.walls)||C.block&&!i.displayed(C.block))continue;const z=v.find(T=>T.dataset.place===C.name);if(z)for(const[T,U]of[[C.x,C.z],...C.near?[C.near]:[]])for(const L of C.height>12?[C.height+1,C.height*.53,C.height*.23]:[C.height+(C.kind==="park"?4:1)]){const O=new Ve(a/2-T,L+D,o/2+U).project(t);if(O.z>1||O.z<-1)continue;const Y=(1+O.x)*d/2,Q=(1-O.y)*u/2;g.push({...C,node:z,x:Y*m,y:Q*m,half:z.offsetWidth*m/2})}}const F=Ia(g,d*m,u*m,w);for(const C of v){const D=F.find(z=>z.node===C);C.style.visibility=D?"visible":"hidden",D&&(C.style.transform="translate("+D.x/m+"px,"+D.y/m+"px) translate(-50%, -100%)")}}function Ta({camera:e,renderer:t,w:a,d:o,h:r,scene:i,canApproach:l},c,s,n,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=i.userData.__neoBounds?.topH||r||4,g=new Ve;let v=1/0,x=-1/0,M=1/0,S=-1/0;for(const w of[0,a])for(const b of[0,m])for(const k of[0,o]){if(g.set(w,b,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const F=d+h*(1+(f?g.y:g.x))/2,C=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,F),x=Math.max(x,F),M=Math.min(M,C),S=Math.max(S,C)}if(x-v>h*.46||S-M>p*.46)return!1;const y=(s-(v+x)/2)/Math.max(22,(x-v)*.55),j=(n-(M+S)/2)/Math.max(22,(S-M)*.55);return y*y+j*j<=1&&l?.(s,n)!==!1}function Ua(e,t,a){let o;const r=()=>{o=null};function i(n){if(r(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function l(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&r()}function c(n){l(n);const f=o;if(r(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&a(d)&&d.site.finishBuildingTap()}const s={pointerdown:i,pointermove:l,pointerup:c,pointercancel:r,wheel:r,blur:n=>{n.target===e&&r()},resize:r};for(const[n,f]of Object.entries(s))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{r();for(const[n,f]of Object.entries(s))e.removeEventListener(n,f,!0)}}const La={spring:"04",summer:"07",autumn:"10",winter:"01"},Va=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function Nt(e,t=Date.now()){const a=new Date(t+324e5).toISOString(),{pin:o,season:r,day:i,bearing:l,forecast:c}=e,s=r==="now"?a.slice(0,10):a.slice(0,5)+La[r]+"-15",n=i==="now"?a.slice(11,16):i,f=u=>sa({...o,date:s,time:u,bearing:l});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?Va(+s.slice(5,7)):r,weather:c?.weather||e.weather}}function Oa(e,t,a,o=globalThis){let r=!1,i,l,c;const s=()=>{r||(r=!0,i?.(),l!==void 0&&o.clearTimeout(l),t=a=i=l=c=null)},n=f=>{if(r)return;const d=a;s(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);c=f,f.detail.then(u=>{r||n({...c,...u,detail:null})}),i=d.beforeFrame(()=>n(c)),l=o.setTimeout(()=>n(c),100)}),s}const Ga={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Wa(e,t,a,o,r){const i=e[t-1],l=e[t];let c=i[0]+a*(l[0]-i[0]),s=i[1]+a*(l[1]-i[1]),n=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&n<o;f+=r){const[d,u]=e[f],h=Math.hypot(d-c,u-s);if(!h)continue;const p=Math.min(o-n,h);c+=(d-c)*p/h,s+=(u-s)*p/h,n+=p}return{x:c,y:s,length:n}}function qa({road:e,index:t,along:a,len:o},r){if(typeof r?.elevation!="function"||e.bridge)return;const i=p=>Wa(e.points,t,a/o,50,p),l=i(-1),c=i(1),s=l.length+c.length,n=c.x-l.x,f=c.y-l.y;if(s+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(n,f)<.9*s)return;const d=r.elevation(c.x,c.y)-r.elevation(l.x,l.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,s*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function Xa(e,t,a){const o=ia(e,t);if(!o)return"";const r=o.road,i=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",Ga[r.surface],r.lanes&&r.lanes+"차로",i,qa(o,a)].filter(Boolean).join(" · ")}const Ha={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Dn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Je=[0,0];function En(e,t){return _.jsxs(_.Fragment,{children:[e&&_.jsxs("span",{children:[_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&_.jsxs("span",{children:[_.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",_.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Ka({tiles:e,canvas:t}){const[a,o]=ge.useState(!1);return ge.useEffect(()=>{if(a)return;let r;const i=t.parentElement;function l(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function c(){clearTimeout(r),document.hidden||(r=setTimeout(()=>o(!0),5200))}c(),document.addEventListener("visibilitychange",c);const s=["pointerdown","wheel","click"];for(const n of s)i?.addEventListener(n,l,{capture:!0,passive:!0});return()=>{clearTimeout(r),document.removeEventListener("visibilitychange",c);for(const n of s)i?.removeEventListener(n,l,!0)}},[t,a]),_.jsxs("div",{className:"ns-attribution",children:[e&&_.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),_.jsx("a",{className:a?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function $a({shown:e,children:t,overlap:a,canvas:o}){const[r,i]=ge.useState(!1);ge.useEffect(()=>{const n=()=>i(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const l=ge.useRef(null);sn.useLayoutEffect(()=>{const n=l.current.closest(".ns-stamp"),f=n.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;n.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[o]),ge.useEffect(()=>{function n(f){const d=l.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),s=a?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return _.jsxs("div",{className:"ns-origin",children:[(r||e.data?.viaWorld||e.data?.parcels)&&_.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&_.jsx(Ka,{canvas:o,tiles:c},e.pin?.latitude+","+e.pin?.longitude),_.jsxs("details",{ref:l,className:a?"ns-attention":void 0,children:[_.jsx("summary",{"aria-label":s,title:s,children:"©"}),_.jsxs("div",{className:"ns-sources",children:[_.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Dn[e.forecast.weather]:Dn[e.weather]+" 예시"]}),t,_.jsx("strong",{children:"자료 출처"}),_.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official&&!e.data?.viaWorld||e.officialAddress)&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&_.jsxs("span",{children:[_.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",_.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",_.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&_.jsxs("span",{children:[_.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",_.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&_.jsxs(_.Fragment,{children:[" · ",_.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&_.jsx(yi,{}),e.osm&&!c&&_.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),En(c,e.forecast),e.terrain?.partial&&_.jsx("span",{children:"지형 일부 누락"}),e.terrain&&_.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function Ya({canvas:e,action:t,onPress:a}){const o=ge.useRef(null),[r,i]=ge.useState(null);return sn.useLayoutEffect(()=>{const l=e.closest(".quote-shell")||e.parentElement.parentElement,c=()=>i(l.querySelector(".ns-dial-slot"));c();const s=new MutationObserver(c);return s.observe(l,{subtree:!0,childList:!0}),()=>s.disconnect()},[e]),sn.useLayoutEffect(()=>r?_a(e,o.current):void 0,[e,r]),r&&no.createPortal(_.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:a,children:_.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,c)=>_.jsx("b",{style:{"--turn":c*90+"deg"},children:_.jsx("i",{children:l})},l)),_.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[_.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),_.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function Za({canvas:e,state:t,dimensions:a}){const o=ge.useRef(null);sn.useLayoutEffect(()=>Ea(e,o.current),[e,t,a]);const r=Un(t,...a);return _.jsx("div",{className:"ns-places",ref:o,children:r.filter((i,l)=>r.findIndex(c=>c.name===i.name)===l).map(i=>_.jsxs("span",{"data-place":i.name,"data-kind":i.kind,children:[i.name,i.range&&_.jsx("small",{children:i.range})]},i.name))})}function Ja({data:e,offset:t,setOffset:a,bearing:o,dimensions:r,addressPin:i}){const[l,c]=r,s=ge.useMemo(()=>xi(e,o,t,l,c),[e,o,t,l,c]),n=ge.useMemo(()=>bi(e,i,t),[e,i,t]),f=xa(e),d=e.roads.filter(x=>x.bridge),[u,h]=ge.useState(null),p=ba(e,o,t,l,c),m=x=>x.map(([M,S])=>M+","+-S).join(" "),g=ge.useRef(null),v=x=>{const M=new DOMPoint(x.clientX,x.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(M.x),-Math.round(M.y)];if(ko(e,S))return h(e);h(null),a(S)};return _.jsxs(_.Fragment,{children:[_.jsxs("div",{className:"ns-plan",children:[_.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:x,east:M,north:S,south:y},j)=>_.jsx("rect",{x,y:-S,width:M-x,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((x,M)=>_.jsx("path",{d:[x.points,...x.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:x.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+M)),e.roads.map((x,M)=>!x.bridge&&_.jsx("polyline",{points:m(x.points),strokeWidth:x.width,strokeLinecap:"round",fill:"none",stroke:"white"},M)),d.length>0&&_.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((x,M)=>_.jsx("polyline",{points:m(x.points),strokeWidth:x.width+1.8,stroke:Ro.edge},"edge"+M)),d.map((x,M)=>_.jsx("polyline",{"data-bridge":"",points:m(x.points),strokeWidth:x.width,stroke:Ro.deck},"deck"+M))]}),e.buildings.map((x,M)=>_.jsx("path",{d:[x.points,...x.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},M)),_.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[_.jsx("rect",{x:-l/2,y:-c/2,width:l,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),_.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),_.jsx("circle",{r:"2",fill:"white"})]}),_.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[_.jsx("text",{x:"110",y:"-69",children:"↑ N"}),_.jsx("text",{x:"-120",y:"70",children:"50 m"}),_.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),_.jsx("div",{className:"ns-credit",children:En(!0,!1)})]}),(s.building||s.road||s.bridge)&&_.jsxs("div",{className:"ns-notice",role:"status",children:[s.road?"도로와 겹칠 수 있습니다. ":"",s.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",s.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!s.building&&!s.road&&!s.bridge&&e.buildings.length>0&&_.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),_.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&_.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&_.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),_.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),_.jsxs("div",{className:"nr-row",children:[_.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),_.jsx("button",{type:"button",onClick:()=>{h(null),a(Je)},children:"중심 복원"})]})]})}function $l({onSiteRegion:e,commit:t,beginScene:a,records:o,setRecords:r,api:i,active:l,hidden:c,close:s,clearRef:n,onLight:f,photoMode:d}){const[u,h]=ge.useState(""),[p,m]=ge.useState([]),[g,v]=ge.useState(mn),x=!!g.city&&!u.trim(),M=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=ge.useRef(null);ge.useEffect(()=>()=>S.current?.abort(),[l,o]);const[y,j]=ge.useState(null),[w,b]=ge.useState(null),[k,F]=ge.useState(Je),[C,D]=ge.useState(null),z=ge.useMemo(()=>ra(w,k),[w,k]),[T,U]=ge.useState("now"),[L,O]=ge.useState("now"),[Y,Q]=ge.useState("clear"),[ce,he]=ge.useState(null),[be,ke]=ge.useState(!0),H=ge.useMemo(()=>Qt(z,k,ce),[z,k,ce]),oe=H??ce??180,ye=ge.useMemo(()=>Xa(z,k,y),[z,k,y]),[R,P]=ge.useState(null),[K,B]=ge.useState(""),[G,J]=ge.useState(""),[re,ie]=ge.useState(null),[N,te]=ge.useState(null),[E,q]=ge.useState(null),V=ge.useRef(null),se=ge.useRef(null),A=ge.useRef(null),[I,Z]=ge.useState(!1);sn.useImperativeHandle(t,()=>Ie);function ee(W,ne=N){const fe=W.read();W.overview(ne)&&(A.current||(A.current=fe),Z(!0))}function $(W){return!A.current||!W?.move(A.current)?!1:(A.current=null,Z(!1),!0)}ge.useEffect(()=>{if(!(!I||c||d||!N?.data))return Ua(window,()=>i.current?.review,$)},[i,I,c,d,N?.data]);const ae=()=>i.current?.review,xe=Vn.address||!!o,pe=()=>{S.current?.abort(),V.current?.abort(),V.current=null,J("")};function X(){$(ae()),pe(),te(null),q(null),ae()?.site.apply(null)}ge.useEffect(()=>{if(!N?.data)return;const W=i.current?.review?.element;if(!W)return;const ne=()=>{const fe=i.current?.review;fe?.element===W&&q(fe.site.summary())};return W.addEventListener("neo-site-layout",ne),ne(),()=>W.removeEventListener("neo-site-layout",ne)},[i,N?.data]),ge.useEffect(()=>{n.current=X}),ge.useEffect(()=>{d&&$(i.current?.review)},[i,d]),ge.useEffect(()=>()=>{n.current=null,V.current?.abort()},[n]);function le(W){Me(),h(W),S.current=pa(W,g,o,ne=>{!ne[0].exact&&(!ne[0].regional||ne[0].lot)&&m(ne)})}function Me(){X(),he(null),D(null),m([]),b(null),j(null),F(Je),P(null),B("")}function me(W){Me(),D(W),g.province||h(W.label||W.latitude.toFixed(6)+", "+W.longitude.toFixed(6))}async function ze(W,ne){pe();const fe=new AbortController;V.current=fe,J(W),B("");try{const de=await ne(fe.signal);fe.signal.aborted||de()}catch(de){fe.signal.aborted||B(de instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":de.message||"지금은 불러올 수 없습니다.")}finally{V.current===fe&&pe()}}async function Ie(W,ne,fe,de,ue,we){a?.();const ve={...W,bearing:Qt(W.data)??180,season:"now",day:"now",offset:Je,weather:"clear"},Fe=await la(ae,ue,Se=>Se.site.apply(Nt(ve)));if(ue.aborted||!Fe)return;const{pin:_e,regional:De}=ve;(ve.data?.extra?.length||ve.data?.places?.length&&Un(ve,...Fe.dimensions).some(Se=>Se.kind!=="road"&&Se.distance<100))&&ee(Fe,ve),we&&e?.(we),v(fe),he(null),F(Je),h(fe.province?de:ne||_e.latitude.toFixed(6)+", "+_e.longitude.toFixed(6)),D({..._e,addressPin:ve.addressPin,regional:De,osm:ve.osm,officialAddress:ve.officialAddress}),ke(!De),b(ve.data),j(ve.terrain),P(ve.forecast),te(ve),q(Fe.site.summary()),f(Fe.light()),B(De?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ve.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ve.data?!ve.detail&&!ve.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ae(){if(Me(),v(mn),h(""),!navigator.geolocation)return B("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");ze("위치 확인 중",async()=>{const W=await new Promise((de,ue)=>navigator.geolocation.getCurrentPosition(de,()=>ue(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),ne=Eo(W.coords.latitude+", "+W.coords.longitude);if(!ne)throw new Error("국내 위치만 지원합니다.");const fe=ma(ne,W.coords.accuracy);return()=>{fe.exact?(D(fe),h(ne.latitude+", "+ne.longitude)):m([fe]),B(fe.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ce(W){const ne=W||u;se.current?.querySelector('input[type="search"]')?.blur();const fe=!g.province&&Eo(ne,{allowCenter:!1});if(fe)return me(fe);Me(),ze("주소 찾는 중",async de=>{const ue=await ga(ne,de,o,g),[we]=ue;if(ue.length===1&&!we.confirmPlace&&!we.regional&&!we.missingRoads?.length&&(we.source!=="Esri_KR"||we.singleBuilding)){const ve=await On(we,de,T==="now"&&L==="now"&&Y==="clear",!0,!0);return()=>{D(we),b(ve.data),ke(!0),j(ve.terrain),P(ve.forecast),Ye({...ve,offset:Je,bearing:Qt(ve.data)??180,season:T,day:L,weather:Y})}}return()=>{m(ue),ue.length?ue[0].warning&&!(ue[0].lot&&ue[0].verifyOnMap)?B(ue[0].warning):ue[0].regional&&!x&&B("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):B("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Ge(W){ie(null),ze("현장 이동 중",async ne=>{const fe=await On(W,ne,T==="now"&&L==="now"&&Y==="clear",!0,!0);return()=>{D(W),ke(!0),F(Je),b(fe.data),j(fe.terrain),P(fe.forecast),v(mn),m([]),h(W.label||W.latitude.toFixed(6)+", "+W.longitude.toFixed(6)),Ye({...fe,offset:Je,bearing:ce??Qt(fe.data)??180,season:T,day:L,weather:Y})}})}function Ue(){ze("주변 지도 읽는 중",async W=>{const[ne,fe]=await Promise.allSettled([ka(C,W),Sa(C,{signal:W})]);if(ne.status==="rejected")throw ne.reason;const de=ne.value,ue=[];return va(de)?(fe.status==="rejected"&&ue.push("먼 지형은 불러오지 못했습니다."),()=>{b(de),j(fe.value||null),ke(!0),F(Je),k!==Je&&P(null),B(ue.join(" "))}):()=>B(de.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Ee=C&&ca(C,k);function $e(){X(),P(null),ze("예보 확인 중",async W=>{const ne=await _o(Ee,{signal:W,accepted:!0});return()=>{P(ne),O("now"),U("now")}})}ge.useEffect(()=>{l||pe()},[l]);function Re(){if(!C&&(u.trim()||g.province||p.length)){if(!p.length)return Ce();const ne=se.current?.querySelector(".ns-options");ne?.scrollIntoView({block:"nearest"}),ne?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!w&&!R&&!N)return ze("선택한 현장 불러오는 중",async ne=>{const fe=await On(C,ne,C.regional||T==="now"&&L==="now"&&Y==="clear",!1,!0);return()=>{b(fe.data),ke(!C.regional),j(fe.terrain),P(fe.forecast),Ye({...fe,osm:fe.osm||C.osm,offset:Je,bearing:Qt(fe.data,Je,ce)??ce??180,season:T,day:L,weather:Y})}});if(R&&R.expiresAt<=Date.now())return P(null),B("예보가 만료되었습니다. 다시 조회해 주세요.");const W={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:Do(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:Ee||{latitude:36.8,longitude:127},bearing:oe,season:T,day:L,weather:Y,data:be?z:null,terrain:be?y:null,offset:k,forecast:R};N?.detail&&W.data&&N.data===W.data&&N.offset===W.offset&&N.pin?.latitude===W.pin.latitude&&N.pin?.longitude===W.pin.longitude&&N.forecast===W.forecast&&N.terrain===W.terrain&&N.season===W.season&&N.day===W.day&&N.weather===W.weather&&(W.detail=N.detail),Ye(W)}function Ye(W){const ne=ae();if(!ne)return B("3D 화면을 준비 중입니다.");try{const fe=Nt(W);ne.site.apply(fe),W.data&&(!N?.data||I&&(W.data!==N.data||W.offset!==N.offset||W.bearing!==N.bearing))&&ee(ne,W),W.data||$(ne),te(W),q(ne.site.summary()),f(ne.light()),W.detail&&V.current&&(V.current=null,J("")),s()}catch{X(),B("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ge.useEffect(()=>{if(!N?.detail||l)return;let W=!1;const ne=Oa(N.detail,()=>i.current?.review?.site,({forecast:fe,terrain:de,data:ue=N.data,detail:we=null})=>{if(W||!i.current?.review)return;const ve={...N,detail:we,forecast:fe,terrain:de,data:ue};try{i.current.review.site.apply(Nt(ve),!0),ue!==N.data&&(b(ue),q(i.current.review.site.summary())),P(fe),j(de),te(ve),we||B(fe?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Fe={...N,detail:we};i.current.review.site.apply(Nt(Fe)),te(Fe),B(we?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{W=!0,ne()}},[i,N,l]),ge.useEffect(()=>{if(!N)return;const W=new AbortController;let ne=!1;async function fe(){if(!(document.hidden||ne||W.signal.aborted)){ne=!0;try{let ue=N;if(N.forecast)try{const we=await _o(N.pin,{signal:W.signal,accepted:!0});if(W.signal.aborted)return;(we.time!==N.forecast.time||we.expiresAt!==N.forecast.expiresAt)&&(ue={...N,forecast:we},te(ue),P(ve=>ve===N.forecast?we:ve))}catch{if(W.signal.aborted)return;if(P(null),N.data){const we={...N,forecast:null};i.current?.review?.site.apply(Nt(we)),te(we),B("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else $(i.current?.review),te(null),i.current?.review?.site.apply(null),B("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(ue.day==="now"||ue!==N)&&i.current?.review?.site.apply(Nt(ue),!0)}catch{$(i.current?.review),te(null),B("현장을 다시 적용해 주세요.")}finally{ne=!1}}}const de=setInterval(fe,6e4);return document.addEventListener("visibilitychange",fe),()=>{clearInterval(de),W.abort(),document.removeEventListener("visibilitychange",fe)}},[i,N]);const Xe=(W,ne,fe,de)=>_.jsx("div",{className:"ns-choices",role:"group","aria-label":W,children:Object.entries(ne).map(([ue,we])=>_.jsx("button",{type:"button","aria-pressed":String(fe)===ue,onClick:()=>de(ue),children:we},ue))}),[ct,We]=ae()?.dimensions||[],Qe=ge.useMemo(()=>N?.data?.full&&ct&&We?xi(N.data,N.bearing,N.offset,ct,We):null,[N,ct,We]),ft=E?.cutRoads||Qe?.road,gt=E?.omitted||Qe?.building,He=E?.cutBridges||Qe?.bridge,ut=He?ft?"도로·교량":"교량":"도로",Mt=ge.useMemo(()=>bi(N?.data,N?.addressPin,N?.offset),[N]),Yt=ae()?.bounds();return _.jsxs(_.Fragment,{children:[re&&N&&!c&&_.jsx(fa,{api:i,bearing:N.bearing,points:re,initialIndex:0,onPick:Ge,onClose:()=>ie(null)}),N?.data?.places?.length>0&&I&&!d&&!c&&Yt&&ae().element.parentElement&&no.createPortal(_.jsx(Za,{canvas:ae().element,state:N,dimensions:ae().dimensions}),ae().element.parentElement),N&&!c&&Yt&&ae().element.parentElement&&no.createPortal(_.jsxs("div",{className:"ns-stamp","data-bearing":N.bearing,"data-buildings":N.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Yt.width-24)+"px"},children:[N.data&&!d&&_.jsx(Ya,{canvas:ae().element,action:I?"내 건물 확대":"주변 조감도",onPress:()=>I?$(ae()):ee(ae())}),C&&!d&&!N.regional&&_.jsxs("button",{type:"button",className:"ns-move",disabled:!!G,onClick:()=>ie([{...N.pin,label:"현재 현장",addressPin:N.addressPin,osm:N.osm,officialAddress:N.officialAddress}]),children:[G||"위치 옮기기",Mt&&!G&&_.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),_.jsxs($a,{canvas:ae().element,shown:N,overlap:!!(ft||He||gt),children:[N.data?.missing||N.data?.truncated||!N.data&&N.emptyMap?_.jsx("span",{className:"ns-risk",children:N.emptyMap?"지도 자료 없음":N.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,ft||He||gt?_.jsx("span",{className:"ns-risk",children:ft||He?ut+" 겹침 가능 · "+(gt?"건물 겹침 가능":He?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Mt?_.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),ae().element.parentElement),l&&_.jsxs("div",{className:"ns-editor",ref:se,children:[_.jsxs("div",{className:"nr-row",children:[_.jsx("b",{children:"현장 위치"}),N?.data&&!d&&_.jsx("button",{type:"button",onClick:()=>{I?$(ae()):ee(ae()),s()},children:I?"내 건물 확대":"주변 조감도"}),_.jsx("button",{type:"button",onClick:Ae,children:"내 위치"})]}),_.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",_.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),_.jsx(ua,{region:g,onChange:W=>{Me(),v(W),h("")}}),_.jsxs("div",{className:"ns-search",children:[_.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:da(g),onKeyDown:W=>{W.key==="Enter"&&!W.nativeEvent.isComposing&&(u.trim()||x)&&!G&&(W.preventDefault(),Ce())},onChange:W=>le(W.target.value)}),_.jsx(Gi,{label:"주소",disabled:!!G,onText:le},JSON.stringify([g.province,g.city,g.town,G,u])),!M&&_.jsx("button",{type:"button",disabled:!u.trim()&&!x||!!G,onClick:()=>Ce(),children:x?"지도":xe?"검색":"위치 설정"})]}),p.length>0&&_.jsx(ha,{api:i,bearing:ce,openMap:x&&p[0]?.regional,points:p,onPick:me,onDirect:Ge,editor:!0,onAlternate:W=>{const ne=g.town&&(!/[읍면]$/.test(g.town)||g.village)?W.number:W.address;h(ne),Ce(ne)}}),(g.province||p[0]?.regional||C?.regional)&&_.jsx(yi,{}),p[0]?.source==="OpenStreetMap"&&En(!0,!1),_.jsxs("details",{children:[_.jsx("summary",{children:"주소로 위치 찾기"}),_.jsx("small",{children:Vn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),_.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),_.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),_.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:W=>{const ne=W.target.files[0];ne&&(Me(),r(null),ze("주소록 확인 중",async()=>{if(ne.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const fe=JSON.parse(await ne.text());if(!Array.isArray(fe)||!fe.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(fe),B("주소록 "+fe.length+"건을 열었습니다.")}}))}})]}),C&&_.jsxs(_.Fragment,{children:[_.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),_.jsxs("div",{className:"nr-grid two",children:[!C.regional&&_.jsx("button",{type:"button",disabled:!!G,onClick:Ue,children:"주변 지도 보기"}),Vn.weather&&_.jsx("button",{type:"button",disabled:!!G,onClick:$e,children:"현재 예보 조회"})]})]}),G&&_.jsx("div",{role:"status",children:G}),K&&_.jsx("div",{role:"status",className:"ns-notice",children:K}),w&&_.jsxs(_.Fragment,{children:[ct&&We?_.jsx(Ja,{addressPin:Do(C),data:z,offset:k,setOffset:W=>{pe(),P(null),F(W)},bearing:oe,dimensions:[ct,We]}):_.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&_.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",_.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),_.jsxs("label",{children:[_.jsx("input",{type:"checkbox",checked:be,onChange:W=>ke(W.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),_.jsxs("b",{children:["건물 정면",H!=null&&" · 도로 평행 "+Math.round(oe*10)%3600/10+"°"]}),_.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[H!=null&&_.jsx("button",{type:"button","aria-pressed":ce==null,onClick:()=>he(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((W,ne)=>_.jsx("button",{type:"button","aria-pressed":(H==null?oe:ce)===ne*90,onClick:()=>he(ne*90),children:W},W))]}),ye&&_.jsx("small",{className:"ns-street",children:ye}),w&&H==null&&_.jsxs("label",{children:["도로 방향 미확인 · ",oe,"° ",_.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:oe,onChange:W=>he(+W.target.value)})]}),_.jsx("b",{children:"계절과 시간"}),Xe("계절",{now:"현재",...Ha},T,W=>{U(W),P(null)}),Xe("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},L,O),_.jsx("b",{children:"날씨"}),Xe("날씨",Dn,R?"":Y,W=>{Q(W),P(null)}),R&&_.jsxs("div",{className:"ns-forecast",children:[_.jsxs("b",{children:[Dn[R.weather]," · ",R.temperature," °C · 풍속 ",R.wind," m/s"]}),_.jsxs("small",{children:[R.time.replace("T"," ")," 한국 시각부터 ",R.periodHours,"시간 예보 · 강수량 ",R.precipitation,"mm"]}),En(!1,!0)]}),_.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",be&&w?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),E&&N?.data===z&&be&&N.bearing===oe&&N.offset===k&&_.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",E.buildings,"개",E.illustrated?" · 대장 면적 기반 배치 추정 "+E.illustrated+"개":""," · 겹친 윤곽 ",E.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",E.cutRoads,"곳",E.cutBridges?" · 교량 "+E.cutBridges+"곳":""]}),_.jsxs("div",{className:"ns-actions",children:[_.jsx("button",{type:"button",onClick:()=>{Me(),v(mn),r(null),h(""),O("now"),U("now"),Q("clear"),f(ae()?.light()),s()},children:"기본 복원"}),_.jsx("button",{type:"button",disabled:!!G,onClick:Re,children:"3D에 적용"})]})]})]})}const en=(e,t)=>e[0]-t[0]||e[1]-t[1],kt=e=>e[0]+","+e[1],Qa=(e,t,a)=>{const o=t[0]-e[0],r=t[1]-e[1],i=a[0]-t[0],l=a[1]-t[1];return o*i+r*l>0&&Math.abs(o*l-r*i)<1e-7},es=Math.tan(Math.PI/8);function so(e,t,a){const o=t[0]-e[0],r=t[1]-e[1],i=a[0]-t[0],l=a[1]-t[1],c=o*i+r*l;return c>0&&Math.abs(o*l-r*i)<=c*es}const ts=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(a=>!!e[a]==!!t[a]);function ro(e){return ki(e)}const ns=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service","residential"]);function os(e,t){return!ns.has(e.roadClass)||!(e.width>=3&&e.width<=40)||e.bridge||e.tunnel||e.ramp||e.motorroad||e.oneway||e.paintFlow==="one-way"||e.sidewalk==="left"||e.sidewalk==="right"||e.sidewalkLeft!==e.sidewalkRight||e.walkWidthLeft!==e.walkWidthRight?!1:["name","surface","tracktype","lanes","paintFlow","oneway","sidewalk","sidewalkLeft","sidewalkRight","walkWidthLeft","walkWidthRight","highway","subclass"].every(a=>e[a]===t[a])}function is(e){if(e.roads.length<2)return e;const t=new Map;if(ki(e.roads,t),!t.size)return e;function a(r){const i=new Set,l=[];for(const c of r){const s=t.get(c);s?i.has(s)||(i.add(s),l.push(s)):l.push(c)}return l}const o={...e,roads:a(e.roads)};return e.full?.roads&&(o.full={...e.full,roads:a(e.full.roads)}),o}function ki(e,t){const a=[],o=new Map;for(const c of e){if(!c?.points?.length||!c.points.every(f=>Number.isFinite(f?.[0])&&Number.isFinite(f[1])))continue;const s=[];for(const f of c.points){const d=s.at(-1);(!d||en(d,f))&&s.push(f)}if(s.length<2)continue;const n={...c,points:s,sourceRoad:c};a.push(n);for(const f of[0,s.length-1]){const d=kt(s[f]);o.has(d)||o.set(d,[]),o.get(d).push({row:n,i:f})}}for(const{points:c}of a)for(let s=1;s<c.length-1;s++)o.delete(kt(c[s]));const r=new Map;for(const c of o.values()){if(c.length!==2)continue;const[s,n]=c;if(s.row===n.row||!ts(s.row,n.row)||t&&!os(s.row,n.row))continue;const f=({row:d,i:u})=>d.points[u?u-1:1];so(f(s),s.row.points[s.i],f(n))&&r.set(kt(s.row.points[s.i]),c)}const i=new Set,l=[];for(const c of a){if(i.has(c))continue;const s=r.has(kt(c.points[0]));if(s&&r.has(kt(c.points.at(-1)))||t&&!s&&!r.has(kt(c.points.at(-1))))continue;const n=[];let f=c,d=s;const u=[];for(;f&&!i.has(f);){i.add(f),n.push(f.sourceRoad);const p=d?f.points.slice().reverse():f.points;for(const g of p){const v=u.at(-1),x=u.at(-2);v&&!en(v,g)||(x&&Qa(x,v,g)&&Math.hypot(g[0]-x[0],g[1]-x[1])<2e3&&u.pop(),u.push(g))}const m=r.get(kt(p.at(-1)))?.find(g=>g.row!==f);f=m?.row,d=!!m?.i}en(u[0],u.at(-1))>0&&u.reverse();const h={...c.sourceRoad,points:u};if(t){if(n.length>1)for(const p of n)t.set(p,h)}else l.push(h)}if(!t){for(const c of a)i.has(c)||l.push(c.sourceRoad);return l.sort((c,s)=>en(c.points[0],s.points[0])||en(c.points.at(-1),s.points.at(-1))||c.width-s.width)}}function as(e){if(!e.some(r=>r[8]))return new oo;const t=new oo(1,1,1,4,1,4),a=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let r=0;r<a.count;r++){const i=a.getX(r),l=a.getZ(r),c=Math.max(Math.abs(i),Math.abs(l));if(!c)continue;const s=Math.hypot(i,l);a.setX(r,c*i/s),a.setZ(r,c*l/s),o.getY(r)||o.setXYZ(r,i/s,0,l/s)}return t.morphAttributes.position=[a],t.morphAttributes.normal=[o],t}function ss(e,t,{e:a,s:o}){const r=a.dx*t.dz-a.dz*t.dx,i=Math.min(t.half,a.r*.88)*Math.abs(r),l=e.get(a.line)||[];for(const c of[-1,1]){const s=o+c*a.r/r,n=Math.min(1.5,.38*a.r);s<-n||s>t.length+n||l.push({c:t,side:c,at:s,half:i})}l.length&&e.set(a.line,l)}function rs(e,t,a,o){if(!t?.length)return[];const{a:r,b:i,normalA:l,normalB:c,side:s,width:n}=e,f=[(r[1]-i[1])/o,(i[0]-r[0])/o],d=(M,S=f)=>M.map((y,j)=>y-s*(n/2+.15)*S[j]),u=d(r,l),h=d(i,c),[p,m]=a(u),[g,v]=a(h),x=[];for(const M of t){if(M.side!==s)continue;const{c:S,at:y,half:j}=M,w=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(w)<.76*Math.hypot(g-p,v-m)||Math.abs(w)<.01)continue;const b=((S.x-p)*S.dz-(S.z-m)*S.dx)/w,k=(p-S.x+(g-p)*b)*S.dx+(m-S.z+(v-m)*b)*S.dz;if(Math.abs(k-y)>1.6)continue;const F=b*o,C=j*o/Math.abs(w);if(F+C+1.2<0||F-C-1.2>o)continue;const D=u.map((z,T)=>z+(h[T]-z)*b);x.push({lo:F-C,hi:F+C,point:D})}return x}function ls(e,t,a){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:a.some(({lo:o,hi:r,point:i})=>t>o-1.2&&t<r+1.2&&Ne(e,i,!1)<2.25)}function cs(e,t){const a=[];for(const{lo:r,hi:i}of e)for(const l of[r-1.2,r,i,i+1.2])l>.001&&l<t-.001&&a.push(l);function o(r){let i=0;for(const{lo:l,hi:c}of e)i=Math.max(i,1-Math.max(l-r,r-c,0)/1.2);return i}return{rows:a,depth:o}}const Si=new Set(["primary","secondary","tertiary"]),zi=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),lo=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),on=e=>e!=null&&!["no","false","0"].includes(String(e));function fs(e){return e.frontage===!1?!1:(Si.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!on(e.bridge)&&!on(e.tunnel)&&!e.tracktype&&!on(e.ramp)&&!on(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||zi.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function co(e,t){const a=t>0?e.walkWidthLeft:e.walkWidthRight;return Number.isFinite(a)&&a>=.8&&a<=10?a:null}function Gn(e,t){const a=t>0?e.sidewalkLeft:e.sidewalkRight;return a!=null?a==="yes":e.sidewalk==null?co(e,t)!=null?!0:e.sidewalkLeft==null&&e.sidewalkRight==null&&co(e,-t)==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function us(e){const t=[];for(const a of e.slice(0,650)){const o=a?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(lo))continue;let r=0,i=0;for(const[l,c]of o)r+=l,i+=c;t.push([r/o.length,i/o.length])}return t}function ds({a:e,dx:t,dy:a,length:o},r){let i=0;for(const[l,c]of r){const s=l-e[0],n=c-e[1],f=s*t+n*a;if(f>=-30&&f<=o+30&&Math.abs(t*n-a*s)<=60&&++i>=3)return!0}return!1}function hs(e,t){const{line:a,a:o,dx:r,dy:i,length:l}=e;let c=0,s;for(const n of t){if(n.line===a||!(n.oneway||e.oneway)||Math.abs(n.dx*r+n.dy*i)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*r+d*i,h=u+n.length*(n.dx*r+n.dy*i),p=Math.max(0,Math.min(u,h)),m=Math.min(l,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*l,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const v=((p+m)*.5-u)/(h-u),x=r*d-i*f+v*n.length*(r*n.dy-i*n.dx),M=(a.width+n.line.width)*.5;if(Math.abs(x)<M*.55||Math.abs(x)>M+10)continue;const S=x>0?1:2;if(g){const y=s;if(s={q:n,side:S,span:m-p},!y||y.side!==S||y.q.line!==n.line||y.q.index+1!==n.index||y.q.dx*n.dx+y.q.dy*n.dy<1-1e-8||Math.abs(n.dx*r+n.dy*i)<1-1e-8||y.span+m-p<l-1e-8)continue}c|=S}return c}function ps(e,t,a){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+o),i=a*r;(o<.5?(Math.abs(a)+t.edge.width/2)*Math.abs(r):Math.abs(i))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*i,t.edge.a[1]+t.dy*i])}function ms(e){if(!Array.isArray(e?.roads))return[];const t=us(Array.isArray(e.buildings)?e.buildings:[]),a=[],o=[];let r=2048;const i=[],l=[];for(const s of e.roads.slice(0,650)){if(!s||!fs(s)||!Array.isArray(s.points))continue;const n=Gn(s,1),f=Gn(s,-1),d=n!==null||f!==null;(n||f?i:l).push({line:s,explicit:d})}for(const{line:s,explicit:n}of i.concat(l).slice(0,130)){const f=on(s.oneway)||s.paintFlow==="one-way";for(let d=1;d<s.points.length&&r>0&&a.length<768;d++,r--){const u=s.points[d-1],h=s.points[d];if(!lo(u)||!lo(h))continue;const p=h[0]-u[0],m=h[1]-u[1],g=Math.hypot(p,m);g>=.05&&a.push({line:s,explicit:n,oneway:f,index:d,a:u,b:h,dx:p/g,dy:m/g,length:g})}}a.sort((s,n)=>Number(n.explicit)-Number(s.explicit));const c=new Map;for(const s of a){const{line:n,a:f,b:d,dx:u,dy:h,explicit:p}=s,m=n.lanes>=4&&n.width>=10&&zi.has(n.surface);if(!p&&(!Si.has(n.roadClass)||n.width<5||!m&&!ds(s,t)))continue;const g=hs(s,a),v=n.width>=10||n.lanes>=4?2.4:2;for(const x of[1,-1]){if(g&(x>0?1:2)||Gn(n,x)===!1)continue;const M=co(n,x)??v,S=x*(n.width*.5+M*.5+.15),y=([b,k])=>[b-h*S,k+u*S],j={a:y(f),b:y(d),width:M,owner:n,side:x},w=c.get(x);if(w?.line===n&&ps(w,{...s,edge:j},S),c.set(x,{...s,edge:j}),o.push(j),o.length===384)return o}}return o}const No=e=>Number.isFinite(e)&&Math.abs(e)<=rt+.01,gs=e=>Array.isArray(e)&&e.length===2&&No(e[0])&&No(e[1]),zo=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(gs),Wn=e=>zo(e,3)&&Math.abs(Mo(e))>2,qn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],In=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),fo=(e,t,a)=>[e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a];function vs({latitude:e,longitude:t}={}){const a=[[0,-rt],[0,rt],[1,-rt],[1,rt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,r=2**14,i=2*Math.PI*6378137*Math.cos(o)/r,l=(t+180)*r/360,c=(1-Math.asinh(Math.tan(o))/Math.PI)*r/2;a.push([0,(Math.round(l)-l)*i],[1,(c-Math.round(c))*i])}return(o,r)=>a.some(([i,l])=>Math.abs(o[i]-l)<.05&&Math.abs(r[i]-l)<.05)}function An(e,t,a,o){const r=In(t,a);if(r<2)return!1;const i=(a[0]-t[0])/r,l=(a[1]-t[1])/r,c=d=>(d[0]-t[0])*i+(d[1]-t[1])*l,s=d=>(d[0]-t[0])*l-(d[1]-t[1])*i,n=c(e.a),f=c(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=r+1.5&&Math.abs(n-f)>=.96*In(e.a,e.b)&&Math.max(Math.abs(s(e.a)),Math.abs(s(e.b)))<=o}function xs(e,t,a,o){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let i=4e5;for(const l of t){if(!["wall","fence"].includes(l.kind))continue;const c=fo(l.a,l.b,.5);for(const s of a){const n=s.points;if(i-=n.length,i<0)return;if(s.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!o(u,p)&&An(l,u,p,8)}))continue;const f=Ne(s,c,!0);if(f<.25||f>64)continue;r.every(u=>!zo(u?.points,2)||(i-=u.points.length,i<0)?!1:Ne(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(l.residential=!0);break}}}function bs(e){const t=[],a=vs(e?.origin||{}),o=new Set;let r=1600;function i(n,f,d,u=!1,h){const p=In(n,f);if(p<.5||p>r||t.length>=160||a(n,f))return;const m=[n,f].map(g=>g.map(v=>Math.round(v*10)).join(",")).sort().join("/");o.has(m)||(o.add(m),r-=p,t.push({a:n.slice(),b:f.slice(),kind:d,...d==="wall"&&Number.isFinite(h)&&h>=.4&&h<=6?{height:h}:{},...u?{residential:!0}:{}}))}e:for(const n of qn(e?.barriers,160))if(!(!["wall","fence","hedge","block","retaining","guardrail"].includes(n?.kind)||!zo(n.points,2)))for(let f=1;f<n.points.length;f++){if(n.inferred){const d=n.points[f-1],u=n.points[f];if(a(d,u)||t.some(h=>An(h,d,u,1.6)||An({a:d,b:u},h.a,h.b,1.6)))continue}if(i(n.points[f-1],n.points[f],n.kind,!1,n.height),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const l=qn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!Wn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(Mo(n.points))>=240});if(!l.length)return t;if(!e.estates?.length)return xs(e,t,l,a),t;const c=t.filter(n=>["wall","fence"].includes(n.kind));let s=5e5;for(const n of qn(e.estates,20)){if(!Wn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(Wn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(s-=u,s>=0&&Ne(n,p,!0)===0);if(!l.some(p=>p.points.every(h))){if(s<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=In(m,g);if(a(m,g))continue;for(const b of c)!b.residential&&An(b,m,g,1.5)&&(b.residential=!0);if(v<6||t.length>=160||r<.5)continue;const x=(g[0]-m[0])/v,M=(g[1]-m[1])/v,S=b=>(b[0]-m[0])*x+(b[1]-m[1])*M,y=b=>Math.abs((b[0]-m[0])*M-(b[1]-m[1])*x)<1.5;if(t.some(b=>y(b.a)&&y(b.b)&&Math.min(S(b.a),S(b.b))<v&&Math.max(S(b.a),S(b.b))>0))continue;const j=Math.ceil(v/32),w=Math.min(3,v*.2)/v;for(let b=0;b<j&&(i(fo(m,g,b/j+w),fo(m,g,(b+1)/j-w),"hedge",!0),!(t.length>=160||r<.5));b++);}}return t}function ji(e,t,a,o,r=[0,0],i){const l=ms(e),c=bs(e),s=[];if(!l.length&&!c.length)return s;const n=(y,j)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(j/2+.15):0,f=l.reduce((y,j)=>Math.max(y,j.width*.5+.75,n(j.normalA,j.width),n(j.normalB,j.width)),2),d=new Map,u=y=>Math.floor(y/14),h=e.full||e;let p=42e3,m=12e5;function g(y,j,w=!1,b=!1){const k=y.points;if(!k?.length)return;let F=1/0,C=1/0,D=-1/0,z=-1/0;for(const[L,O]of k)F=Math.min(F,L),D=Math.max(D,L),C=Math.min(C,O),z=Math.max(z,O);const T=j+f,U={row:y,r:j,closed:w,gate:b,cost:k.length+(y.holes||[]).reduce((L,O)=>L+O.length,0)};for(let L=u(F-T);L<=u(D+T);L++)for(let O=u(C-T);O<=u(z+T);O++){if(--p<0)return;const Y=L*100+O;d.has(Y)||d.set(Y,[]),d.get(Y).push(U)}}for(const y of h.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of h.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of h.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Ne(y,r,!1)<(y.width/2)**2&&v.add(y);const x=(y,j,w,b,k)=>{const[F,C]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+j>rt||ko(e,y)||!v.has(w)&&Math.abs(F)<a/2+j+1&&Math.abs(C)<o/2+j+1)return!1;for(const{row:D,r:z,closed:T,gate:U,cost:L}of d.get(u(y[0])*100+u(y[1]))||[]){if(D===w||U&&w)continue;if((m-=L)<0||(U?(D.points[0][0]-y[0])**2+(D.points[0][1]-y[1])**2:Ne(D,y,T))<(z+j)**2&&!(k.length&&ls(D,b,k)))return!1}return!0};let M=9e3;function S(y){const{a:j,b:w,owner:b,kind:k="walk",residential:F,side:C,normalA:D,normalB:z}=y,T=y.width??(k==="hedge"?.76:F?.5:.24),U=w[0]-j[0],L=w[1]-j[1],O=Math.hypot(U,L);if(!(O>.05))return;const Y=Math.ceil(O/1.25),Q=R=>[j[0]+U*R/Y,j[1]+L*R/Y],ce=b?rs(y,i?.get(b),t,O):[],he=Math.hypot(T/2,O/(2*Y)),be=n(D,T),ke=n(z,T),H=be&&!x(j,be,b,0,ce),oe=ke&&!x(w,ke,b,O,ce);let ye=-1;for(let R=0;R<=Y;R++){if(--M<0||m<0||p<0||s.length>=420)return;if(R<Y&&!(R===0&&H)&&!(R===Y-1&&oe)&&x(Q(R+.5),he,b,(R+.5)*O/Y,ce))ye<0&&(ye=R);else if(ye>=0){if((R-ye)*O/Y>=Math.min(O,k==="walk"?1.6:.8)){const P={a:Q(ye),b:Q(R),kind:k,width:T,...y.height!=null?{height:y.height}:{},residential:F,side:C,dropA:ye>0,dropB:R<Y,normalA:ye===0?D:null,normalB:R===Y?z:null},K=ye*O/Y;if(ce.length&&(P.bands=ce.filter(B=>B.hi+1.2>K&&B.lo-1.2<R*O/Y).map(B=>({lo:B.lo-K,hi:B.hi-K}))),k==="walk"&&(P.normalA||P.normalB)){const B=re=>re?(U*re[0]+L*re[1])/O:0,G=C*(B(P.normalB)-B(P.normalA)),J=(R-ye)*O/Y;J+Math.min((-T/2-.15)*G,T/2*G)>.001?s.push(P):G<0&&P.dropA!==P.dropB&&!P.bands?.length&&(P.backLimit=(J-.02)/-G,s.push(P))}else s.push(P)}ye=-1}}}for(const y of l)S(y);for(const{a:y,b:j,width:w}of s)g({points:[y,j]},w/2);for(const y of c)S(y);return s}function Bo(e,t){const a=[],o=new Map;for(const i of e){const l=i.width/2;if(!(l>=1.5))continue;let c=0;for(let s=1;s<i.points.length;s++){const[n,f]=i.points[s-1],[d,u]=i.points[s],h=Math.hypot(d-n,u-f);h<.01||(a.push({line:i,x:n,z:f,u:d,v:u,start:c,length:h,r:l,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-l,right:Math.max(n,d)+l,low:Math.min(f,u)-l,high:Math.max(f,u)+l}),c+=h)}}function r(i,l,c,s,n){if(i.r<3)return;const f=o.get(i.line)||[],d=i.start+Math.max(0,Math.min(l,i.length)),u=(c.r+i.r*n+.55)/s,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(i.line)||[];g.push([p,m]),t.set(i.line,g)}if(u>18){let g=Math.max(-l,-u),v=Math.min(i.length-l,u);const x=i.dx*c.dx+i.dz*c.dz;if(Math.abs(x)>1e-8){const M=(i.x+l*i.dx-c.x)*c.dx+(i.z+l*i.dz-c.z)*c.dz,S=i.r*s+.55,y=(-S-M)/x,j=(c.length+S-M)/x,w=(-.55-M)*x,b=(c.length+.55-M)*x,k=(c.r+.55)*s;g=Math.max(g,Math.min(y,j),Math.min(w,b)-k),v=Math.min(v,Math.max(y,j),Math.max(w,b)+k)}v>g&&(p=Math.min(p,i.start+l+g),m=Math.max(m,i.start+l+v))}f.push([p,m]),o.set(i.line,f)}a.sort((i,l)=>i.left-l.left);for(let i=0;i<a.length;i++){const l=a[i];for(let c=i+1;c<a.length&&a[c].left<=l.right;c++){const s=a[c];if(l.line===s.line||l.high<s.low||l.low>s.high||l.r<3&&s.r<3||l.line.bridge===!0!=(s.line.bridge===!0))continue;const n=l.dx*s.dz-l.dz*s.dx,f=Math.abs(n);if(f<.2)continue;const d=s.x-l.x,u=s.z-l.z,h=(d*s.dz-u*s.dx)/n,p=(d*l.dz-u*l.dx)/n;if(h<-s.r||h>l.length+s.r||p<-l.r||p>s.length+l.r)continue;const m=Math.abs(l.dx*s.dx+l.dz*s.dz);r(l,h,s,f,m),r(s,p,l,f,m)}}for(const i of o.values())i.sort((l,c)=>l[0]-c[0]);return o}function Ci(e,t,a){if(!e)return[[0,1,1]];const o=[];let r=0;for(const[i,l]of e){if(i>=t+a)break;const c=Math.max(0,(i-t)/a),s=Math.min(1,(l-t)/a);s<=r||(c>r&&o.push([r,c,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=s:o.push([Math.max(r,c),s,0]),r=s)}return r<1&&o.push([r,1,1]),o}function Ai(e,t){const a=[];for(let o=1;o<e.length-1;o++){const[r,i]=e[o],l=e[o-1],c=e[o+1],s=r-l[0],n=i-l[1],f=c[0]-r,d=c[1]-i,u=Math.hypot(s,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(s*f+n*d)/(u*h);p<.5||t*Math.abs(s*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(a[o]=[(n/u+d/h)/p,-(s/u+f/h)/p])}return a}const ys=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function ws(e,t,a){const o=e.points;if(e.bridge||!ys.has(e.roadClass)||o.length<3||a.left<4)return e;const r=e.width,i=r/2;if(!(r>=3&&r<=40))return e;const l=[o[0]];let c=0;for(let s=1;s<o.length-1;s++){const n=o[s],[f,d]=n,u=f-o[s-1][0],h=d-o[s-1][1],p=o[s+1][0]-f,m=o[s+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);c+=g;const x=Math.atan2(u*m-h*p,u*p+h*m),M=Math.abs(x);if(M<.045||M>1.96||Math.min(g,v)<.85){l.push(n);continue}const S=Math.tan(M/2),y=Math.min(Math.max(13,r*3.1),.43*Math.min(g,v)/S,Math.min(3.4,r*.29)/(1-Math.cos(M/2))),j=y*S,w=Math.max(3,Math.ceil(M/.063));if(y<i+3.2||w>a.left||t?.some(([z,T])=>z<c+j&&T>c-j)){l.push(n);continue}const b=u/g,k=h/g,F=Math.sign(x),C=f-b*j,D=d-k*j;l.push([C,D]);for(let z=1;z<w;z++){const T=M*z/w,U=y*Math.sin(T),L=F*y*(1-Math.cos(T));l.push([C+b*U-k*L,D+k*U+b*L])}l.push([f+j*p/v,d+j*m/v]),a.left-=w}return l.push(o.at(-1)),l.length===o.length?e:{...e,points:l}}function uo(e){const t=is(e),a=new Map,o=Bo(t.roads,a),r={left:640},i=new Map,l=t.roads.map(s=>{const n=ws(s,a.get(s),r);return n!==s&&i.set(s,n),n});if(!i.size)return{visual:t,junctions:o};const c={...t,roads:l};return t.full&&(c.full={...t.full,roads:t.full.roads.map(s=>i.get(s)||s)}),{visual:c,junctions:Bo(l)}}const jt=1024,Xn=jt/2;let To;function Ms(){const e=new Uint8Array(jt*jt*4);let t=3417;const a=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let i=function(c,s,n,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),v=1/(n*n),x=1/(f*f);for(let M=Math.max(4,Math.floor(s)-g);M<=Math.min(Xn-5,s+g);M++){const S=M-s;for(let y=Math.max(4,Math.floor(c)-m);y<=Math.min(Xn-5,c+m);y++){const j=y-c,w=h*j+p*S,b=h*S-p*j;if(w*w*v+b*b*x>1)continue;const k=(r+M*jt+y)*4;u&&M>88?(e[k]=Math.min(255,u*(b>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},l=function(c,s,n,f,d,u){const h=Math.cos(n)*f,p=Math.sin(n)*f;if(i(c+h*.5,s+p*.5,f*.56,d,n,0),c+=h,s+=p,u>0){const m=(a()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const v=n+m+g*(.48+a()*.6),x=g===0?.75+a()*.12:.55+a()*.24;l(c-g*g*h*.19,s-g*g*p*.19,v,f*x,d*.7,u-1)}}if(u<=2){const m=91+a()*85+.04*s;for(let g=0;g<(u?9:19);g++){const v=a()*6.283,x=Math.sqrt(a())*(u?16:27),M=3+a()*5;i(c+Math.cos(v)*x,s+Math.sin(v)*x,M,M*(.32+.29*a()),v+a()*.8,m*(.6+a()*.76))}}};const r=Xn*((o&1)+(o>>1)*jt);l(256,6,1.57+(a()-.5)*.2,115,6,5);for(const c of[-1,1])l(256,56,1.57+c*(.64+.34*a()),85+a()*15,4,4)}return e}function Fi(){To??=Ms();const e=new Xt(To,jt,jt);return e.generateMipmaps=!0,e.minFilter=Ft,e.magFilter=Pt,e.needsUpdate=!0,e}const gn=new je(6640192),Uo=[6454582,8426309,5467701,6193214,3628611].map(e=>new je(e)),Hn=2*Math.PI,ho=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function po(e,t,a,o,r,i,l,c=0){const{pos:s,rgb:n,norm:f,uv:d,index:u}=e;let h=1021+((r+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*Uo.length),g=Uo[m],v=m===4&&p()>.32,x=o*(v?3.56:2.83+.85*p()),M=i+Hn*p();e.shadows.push({x:t,z:a,r:o,h:x,evergreen:v});function S(w,b,k,F,C,D,z,T,U,L,O){return s.push(t+w,c+b,a+k),f.push(F,C,D),n.push(z.r*T,z.g*T,z.b*T),d.push(U,L,O),s.length/3-1}function y(w){u.push(w,w+1,w+2,w+2,w+3,w)}const j=s.length/3;for(let w=0;w<6;w++){const b=M+w*Hn/6,k=Math.cos(b),F=Math.sin(b);S(.074*o*k,0,.074*o*F,k,0,F,gn,.58,w,0,-1),S(.022*o*k,x*.69,.022*o*F,k,0,F,gn,.93,w,x*.69,-1);const C=j+w*2,D=j+(w+1)%6*2;u.push(C,C+1,D,C+1,D+1,D)}for(let w=0;w<10;w++){const b=M+2.39996*w,k=Math.cos(b),F=Math.sin(b),C=w/9,D=x*(.245+.21*C),z=v?.72*(1-C)+.075:.72*(1-C)+.13*p(),T=o*Math.sqrt(1-z*z)*(v?.66:.92),U=x*(.7+.31*C+.19*(p()-.5)),L=o*z;if(w<5){const Q=s.length/3;for(let ce=0;ce<3;ce++){const he=b+Hn*ce/3,be=Math.cos(he),ke=Math.sin(he);S(o*.044*be,D,o*.044*ke,be,0,ke,gn,.74,ce,D,-1)}S(k*L*.74,D+(U-D)*.74,F*L*.74,k,0,F,gn,.78,1,U,-1),u.push(Q,Q+1,Q+3,Q+1,Q+2,Q+3,Q+2,Q,Q+3)}const O=Math.floor(p()*4),Y=(l?.79:1)*(.69+.41*p());y(s.length/3);for(const[Q,ce]of[[-1,0],[1,0],[1,1],[-1,1]]){const he=k*L*ce-F*T*Q,be=F*L*ce+k*T*Q,ke=(O%2+.5+.496*Q)*.5,H=(Math.floor(O/2)+.004+.992*ce)*.5;S(he,D+(U-D)*ce,be,k*.87-F*Q,-.19+ce,F*.87+k*Q,g,Y*(.27+.89*ce+.19*C),ke,H,v?1:0)}}}function mo(e,t,a,o){if(!a.pos.length)return;const r=new mt;for(const[s,n]of Object.entries({position:a.pos,normal:a.norm,color:a.rgb,spray:a.uv}))r.setAttribute(s,new Oe(n,3));r.setIndex(a.index);const i=new Ct({side:Ht,vertexColors:!0}),l=Fi();i.addEventListener("dispose",()=>l.dispose()),i.customProgramCacheKey=()=>"map-tree-sprays-v1",i.onBeforeCompile=s=>{s.uniforms.seasonTint={value:o},s.uniforms.sprays={value:l},s.uniforms.leafSeason=e.userData.leafSeason,s.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new lt(r,i);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...a.shadows),e.add(c)}const ks={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Ss=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(a=>[a,e]))),zs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function js(e){const t=e.roadClass==="track",a=zs.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[r,i]=ks[Ss.get(e.surface)||(o?"loose":"plain")],l=r>=3,c=e.lanes,s=!l&&!a&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new je(i);r===0&&!e.surface&&(t||a)&&f.setHex(t?9012346:9737101);const d=l||a||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new je(8948104);return{paving:f,curb:u,margin:d,info:[r,s,n,a?2:t?1:0]}}function Cs(){const e=[];return{startRoad(t,a){const o=js(t);return e.push({first:a,info:o.info}),o},bindRoads(t){const a=t.attributes.position.count,o=new Uint8Array(a*4);for(let r=0;r<e.length;r++){const{first:i,info:l}=e[r],c=e[r+1]?.first??a;for(let s=i;s<c;s++)o.set(l,s*4)}t.setAttribute("roadInfo",new di(o,4)),e.length=0}}}const As=`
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
`,Fs=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],Ps=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function _s(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const a=Fs.filter(n=>n[1].test(t));if(a.length!==1)return;const[o,,r,i,l,c,s]=a[0];return{id:o,shell:r,accent:i,roof:l,stripe:c,signHeight:s,rise:1,...Ps.get(t)}}function Rn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Ds(e,t,a){const o=new Map;for(let r=0,i=e.length-1;r<e.length;i=r++){const[l,c]=e[i],s=e[r][0]-l,n=e[r][1]-c,f=Math.hypot(s,n),d=Rn(f);if(d<6||d>=16||Math.abs(s*t+n*a)>=f*.4)continue;const u=Math.sign(s*a-n*t),h=u*((l+s*.5)*t+(c+n*.5)*a)+f*.35;(!o.has(u)||o.get(u).score<h)&&o.set(u,{score:h,i:r})}return new Set([...o.values()].map(r=>r.i))}const Es=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Is=[8424592,9606806,7572872,8750981,9605258],St=e=>e-Math.floor(e),Lo=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],go=1e-9,Pi=e=>e>=17-go;function Rs(e,t,a,o,r,i){if(a<3||t?.industrial===!1||a>=10&&!t?.industrial||!Pi(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let l=1/0,c=-1/0,s=1/0,n=-1/0;for(const[u,h]of e){const p=u*r+h*i,m=h*r-u*i;l=Math.min(l,p),c=Math.max(c,p),s=Math.min(s,m),n=Math.max(n,m)}const f=c-l,d=n-s;return d>=8-go&&o>=f*.85-go&&Math.abs(Mo(e))>=1.8*f*d?o:0}function Ns(e,t,a){let o=1/0,r=1/0,i=0,l=1,c=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[x,M]=e[g],S=x-e[v][0],y=M-e[v][1];o=Math.min(o,x),r=Math.min(r,M);const j=Math.hypot(S,y);if(!j||j<i)continue;const w=S<0||S===0&&y<0?-1:1,b=S*w/j,k=y*w/j;(j>i||b>l||b===l&&k>c)&&(i=j,l=b||0,c=k||0)}const s=St(Math.sin(Math.round(o*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),n=St(s*23.37),f=Rs(e,a,t,i,l,c),d=a?.residential?5:f?4:a?.floors?1:t<10&&Pi(i)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(St(s*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:Is[Math.floor(St(s*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*St(s*41)),m=a?.levels||a?.floors||a?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(a?.sign&&a.residential&&t>=18){let g=0;for(const y of a.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const v=_s(a.sign);if(v)return{kind:d,seed:St(g*.61803398875),pitch:3.8,levels:m,ux:l,uy:c,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[x,M,S]=Lo[g%Lo.length];return{kind:d,seed:St(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:x,accent:M,ux:l,uy:c}}return a?.levels?{kind:d,seed:s,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:l,uy:c}:{kind:d,seed:s,pitch:p,levels:m,roof:h,shell:Es[d-1][u],ux:l,uy:c,hall:f}}const Bs=`
  float siteGlass=0.;
  vec3 siteEmission=vec3(0.);
  // Existing street UVs still drive every opening. A byte above ten marks
  // only a short ground-floor wall, never a roof, parapet or gable panel.
  bool dressed=siteAerial>.5;
  float useId=mod(floor(siteUse+.5),10.);
  bool frontage=siteUse>19.5;
  bool lowFace=mod(siteUse,20.)>9.5;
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
    bool works=useId==4.,warehouse=useId==5.;
    if(useId>0.){
      factory=works||warehouse;
      home=apartment;
      tower=false;
      strip=retail&&frontage;
    }
    float shop=(retail&&frontage)?base:0.;
    bool doorway=shop>.5&&cell.x==0.;
    bool serviceDoor=kind==6.&&cell.x==1.&&base>.5;
    // siteLayout groups Korean apartment fronts into one recessed core
    // and two projecting bays. Keep piers and sash divisions aligned up
    // the stack; only interior fittings and occupancy vary by floor.
    float stack=hashSite(vec2(cell.x+face,siteUV.w*73.+2.));
    float bay=mod(cell.x,3.);
    float style=fract(siteUV.w*6.17+.2);
    float balcony=home?step(.5,bay):0.;
    float living=home?step(1.5,bay):0.;
    float stairStack=0.;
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
    if(!home&&!factory){
      float margin=house?.19:retail&&frontage?.045:.16;
      if(!frontage)margin+=.10;
      lo=vec2(margin,house?.27:.23);hi=vec2(1.-margin,.81);
    }
    if(factory){lo=vec2(.065,.68);hi=vec2(.935,.865);}
    if(shop>.5){
      lo=vec2(.035,doorway?.005:.065);hi=vec2(.965,.693);
      if(doorway){lo.x=.245;hi.x=.755;}
    }
    if(serviceDoor&&uv.y<.6){lo=vec2(.18,.008);hi=vec2(.52,fract(siteUV.z)*.52);}
    vec2 gap=min(uv-lo,hi-uv);
    vec2 mask=smoothstep(-aa,aa,gap);
    float opening=mask.x*mask.y;
    if(!frontage&&!home&&!house&&useId!=7.&&mod(cell.x,2.)>.5){opening=0.;mask.x=0.;}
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
      if(uv.y<top+.035){opening=0.;mask.x=0.;}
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
    float cut=.5;
    if(tower||factory||stairStack>.5)cut=.5;

    float sideLite=home?(.185+.045*style):.23;
    float pair=max(living,shop);
    if(doorway)pair=0.;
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
    if(shop>.5){
      panel=mix(panel,vec3(.026,.048,.061),.54*(1.-bars));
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
`,Ts=`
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
`;function Us(){const e={value:0},t={value:0},a={value:0},o={value:0},r=c=>{const s=new hi({vertexColors:!0,side:Ht,roughness:c?.98:.8});return s.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v4",s.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:a});const f=`varying vec3 sitePos; varying vec4 siteUV;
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
        `+(c?As:Bs)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Ts}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},s},i=r(!0),l=r(!1);return{road:i,wall:l,...Cs(),setAerial(c){o.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),a.value=+(c.weather==="snow")},dispose(){i.dispose(),l.dispose()}}}function _i(e,t=[]){if(!globalThis.document)return null;const a=globalThis.window?.__neoMemTier?512:1024,o=320,r=document.createElement("canvas");r.width=r.height=a;const i=r.getContext("2d");if(!i)return null;const l=new Tn(r),c=new yo({map:l,transparent:!0,depthWrite:!1,color:924456}),s=new lt(new Wt(o,o),c);s.position.y=.145,s.rotation.x=-Math.PI/2,s.renderOrder=4,s.userData.siteBackdrop=!0,s.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,x]=p?.dir||[.42,.76,-.35],M=-g/Math.max(v,.26),S=-x/Math.max(v,.26),y=[M.toFixed(2),S.toFixed(2),h,u,m].join("/");if(y!==n){n=y,i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,a,a),i.setTransform(a/o,0,0,a/o,a/2,a/2),i.fillStyle="white",i.globalAlpha=h?.06:u==="clear"?.35:.14,i.beginPath();for(const{pts:j,H:w,owner:b}of e){if(b?.mesh?.visible===!1)continue;const k=M*w,F=S*w;for(let C=0,D=j.length-1;C<j.length;D=C++){const[z,T]=j[D],[U,L]=j[C];(U-z)*F-(L-T)*k<=0||(i.moveTo(z,T),i.lineTo(U,L),i.lineTo(U+k,L+F),i.lineTo(z+k,T+F),i.closePath())}}i.fill();for(const{x:j,z:w,r:b,h:k,evergreen:F}of t){const C=M*k*.66,D=S*k*.66;if(!(Math.abs(j)>o/2+30||Math.abs(w)>o/2+30)){i.fillStyle="white",i.globalAlpha=.19,i.beginPath(),i.arc(j,w,.46*b,0,Math.PI*2),i.fill(),i.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!F?.3:1);for(let z=0;z<5;z++){const T=z*2.4+j,U=z?.43*b:0;i.beginPath(),i.arc(j+C*(.83+.09*z)+U*Math.cos(T),w+D*(.83+.09*z)+U*Math.sin(T),b*(z?.53:.74),0,Math.PI*2),i.fill()}}}i.lineJoin="round",i.strokeStyle="white";for(const{pts:j,owner:w}of e)if(w?.mesh?.visible!==!1){i.beginPath();for(const[b,k]of j)i.lineTo(b,k);i.closePath();for(const[b,k]of[[6,.065],[3,.105],[1,.22]])i.lineWidth=b,i.globalAlpha=k,i.stroke()}l.needsUpdate=!0}}return{mesh:s,paint:d,refresh(){f&&(n="",d(...f))},dispose(){s.geometry.dispose(),c.dispose(),l.dispose()}}}const nt=256;let Vo;function Ls(){const e=new Uint8Array(nt*nt*4);let t=2917;const a=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+a()*19,e[o+1]=a()*255,e[o+2]=90+a()*90,e[o+3]=255;for(let o=0;o<540;o++){const r=a()*nt,i=a()*nt,l=4+a()*9,c=115+a()*112,s=40+155*a();for(let n=Math.floor(i-l);n<=i+l;n++)for(let f=Math.floor(r-l);f<=r+l;f++){const d=(f-r)/l,u=(n-i)/l,h=d*d+u*u;if(h>.9+a()*.19)continue;const p=4*((n+nt)%nt*nt+(f+nt)%nt),m=c*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+a()*.25);e[p]=Math.min(255,m),e[p+2]=s}}return e}function Di(){Vo??=Ls();const e=new Xt(Vo,nt,nt);return e.wrapS=e.wrapT=ln,e.generateMipmaps=!0,e.minFilter=Ft,e.magFilter=Pt,e.needsUpdate=!0,e}const Oo={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function Ei(e,t){const a=new Ve(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:i,weather:l})=>{e.userData.leafSeason.value=i==="winter"?0:i==="spring"?.78:1,a.fromArray(Oo[i]||Oo.summer),l==="snow"?a.lerp(new Ve(1.6,1.3,1.55),.64):l==="rain"&&a.multiplyScalar(.83)},!t)return a;const o=Di(),r=t.material;return r.addEventListener("dispose",()=>o.dispose()),r.onBeforeCompile=i=>{i.uniforms.plants={value:o},i.uniforms.seasonTint={value:a},i.vertexShader=`attribute vec3 cover; varying vec3 enKind;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
enKind=cover;`),i.fragmentShader=`uniform sampler2D plants; uniform vec3 seasonTint; varying vec3 enKind;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
        diffuseColor.rgb*=tint*grain;`)},a}const Ii=1520,ot=1024,tn=ot/Ii,Kn=new WeakMap;function Vs(e){const t=new Uint8Array(ot*ot);let a=18e5;for(const{points:o,width:r}of e){const i=Math.min(18,Math.max(.65,r*tn*.5));for(let l=1;l<o.length;l++){let[c,s]=o[l-1],[n,f]=o[l];const d=Math.abs(n-c)<Math.abs(f-s);d&&([c,s]=[s,c],[n,f]=[f,n]),c>n&&([c,s,n,f]=[n,f,c,s]);const u=(n-c)*tn,h=(f-s)*tn;if(!(u>0))continue;const p=u*u+h*h;c=c*tn+(ot-1)/2,s=s*tn+(ot-1)/2;const m=Math.max(0,Math.ceil(c-i-1)),g=Math.min(ot-1,c+u+i+1);for(let v=m;v<=g;v++){const x=s+h*Math.min(1,Math.max(0,(v-c)/u)),M=(i+1)*1.415,S=Math.max(0,Math.ceil(x-M)),y=Math.min(ot-1,x+M);for(let j=S;j<=y;j++){if(--a<0)return null;const w=Math.max(0,Math.min(1,((v-c)*u+(j-s)*h)/p)),b=Math.sqrt((v-c-u*w)**2+(j-s-h*w)**2),k=d?v*ot+j:j*ot+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(i+.5-b))))}}}}return t}function Os(e){if(!e?.length)return null;Kn.has(e)||Kn.set(e,Vs(e));const t=Kn.get(e);if(!t)return null;const a=new Xt(t,ot,ot,pi);return a.generateMipmaps=!0,a.minFilter=Ft,a.magFilter=Pt,a.needsUpdate=!0,a}function Gs(e,{data:t,bearing:a=180,offset:o=[0,0]}){const r=e.attributes.position,i=new Uint8Array(r.count*3),l=a*Math.PI/180,c=Math.cos(l),s=Math.sin(l),n=t?.coverGrid;if(n)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),h=o[0]+d*c+u*s,p=o[1]-d*s+u*c;i[3*f]=Math.round(Gt(n,h,p)*255),i[3*f+1]=Math.round(Gt(n,h,p,"field")*255),i[3*f+2]=Math.round(Gt(n,h,p,"grass")*255)}e.setAttribute("siteCover",new Kt(i,3,!0))}function Ws(e){const t=e.attributes.position,a=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const r=t.count/o;for(let i=0;i<t.count;i++){const l=Math.floor(i/o),c=i%o,s=t.getZ(i),n=t.getX(i),f=t.getY(i);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),x=i+v*o,M=i+v;l+v>=0&&l+v<r&&(h=Math.max(h,(t.getZ(x)-s)/Math.abs(t.getX(x)-n))),c+v>=0&&c+v<o&&(p=Math.max(p,(t.getZ(M)-s)/Math.abs(t.getY(M)-f)))}d+=Math.min(1,h)+Math.min(1,p)}a[i]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Kt(a,1,!0))}const Go={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},Wo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},qs=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,Xs=`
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
    float street=texture2D(siteRoad,en/${Ii}.+.5).r;
    float tail=smoothstep(${rt-12}.,${rt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${za}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*ja).toFixed(3)};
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
`;function Hs(e,{w:t,d:a,grain:o,data:r,geometry:i,shore:l,weather:c="clear",season:s="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();Ws(i);const g=Os(r?.distantRoads),v=Di(),x=u*Math.PI/180,M=new Float32Array([Math.cos(x),Math.sin(x),...h]),S=k=>{const F=new je(k);return c==="snow"&&F.lerp(new je(14937070),.81),c==="rain"&&F.multiplyScalar(.62),n&&F.multiply(new je(3687519)),{value:F}},[y,j,w,b]=(Go[s]||Go.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,F){p.onBeforeCompile.call(this,k,F),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:l||null},siteSand:S(14929832),siteGrid:{value:M},siteFoliage:{value:v},siteNoise:{value:o},sitePad:{value:new rn(t/2,a/2)},siteSunDir:d||{value:new Ve(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:j,siteGrass:w,siteSoil:b,siteHaze:{value:new je(wi(c,n))},siteContrast:{value:n?.12:c==="clear"?1:.38},siteVisibility:{value:Wo[c]??Wo.clear}}),k.vertexShader=qs+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=Xs+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const qt=480,qo=32;function Ri(e,t){const a=[0];for(let o=t;o<e&&o<=qt;o+=t)a.push(o);for(let o=qt+qo;o<e&&o<=2080;o+=qo)a.push(o);return a.push(e),[...a.slice(1).reverse().map(o=>-o),...a]}function Xo(e,t,a,o){if(!e?.length)return null;const r=Ri(2112,o),i=r.length,l=new Uint8Array(i*i),c=s=>{let n=0,f=i-1;for(;f-n>1;){const d=n+f>>1;r[d]<=s?n=d:f=d}return n};for(const s of e){const n=Array.from({length:i},()=>[]);for(const f of[s.points,...s.holes||[]]){if(!f?.length)continue;let[d,u]=At(f.at(-1),a,t);for(const h of f){const[p,m]=At(h,a,t),g=Math.min(u,m),v=Math.max(u,m),x=M=>u===m?d:d+(p-d)*(M-u)/(m-u);for(let M=c(g),S=c(v);M<=S;M++){const y=r[M];g<=y&&y<v&&n[M].push(x(y));const j=u===m?d:x(Math.max(g,y)),w=u===m?p:x(Math.min(v,r[M+1]));if(Math.max(j,w)<r[0]||Math.min(j,w)>r.at(-1)||g>r.at(-1)||v<r[0])continue;const b=c(Math.min(j,w)),k=c(Math.max(j,w))+1;for(let F=b;F<=k;F++)l[M*i+F]=l[(M+1)*i+F]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=c(f[u-1]),p=c(f[u]);for(let m=h;m<=p;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(l[d*i+m]=1)}})}return(s,n)=>!!l[c(n)*i+c(s)]}function Ks(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),a=256;try{t.width=t.height=a;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,a,a);const r=o.getImageData(0,0,a,a).data;return(i,l)=>{const c=Math.floor((i-e.west)*a/(e.east-e.west)),s=Math.floor((e.north-l)*a/(e.north-e.south));if(c<0||c>=a||s<0||s>=a)return!1;const n=4*(c+s*a),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function $s(e,t){const a=new Map,o=l=>Math.floor(l/48);function r(l,c=0,s=!1){if(!l.points?.length)return;let n=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of l.points)n=Math.min(n,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=c+5,p={item:l,radius:c,road:s};for(let m=o(Math.max(n-h,e[0]-t));m<=o(Math.min(d+h,e[0]+t));m++)for(let g=o(Math.max(f-h,e[1]-t));g<=o(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;a.has(v)||a.set(v,[]),a.get(v).push(p)}}return{add:r,blocked:(l,c)=>a.get(o(l[0])*1e4+o(l[1]))?.some(({item:s,radius:n,road:f})=>Ne(s,l,!f)<(n+c+.65)**2)}}function vo(e,t=Xi){const a=new Ct({color:e,side:t});return a.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},a.customProgramCacheKey=()=>"horizon-vegetation-1",a}function Ys(e){const t=vo(16777215),a=t.onBeforeCompile,o=Fi();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=r=>{a(r),r.uniforms.crowns={value:o},e&&(r.uniforms.canopyRange={value:e},r.fragmentShader=`uniform float canopyRange;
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function Zs({data:e,terrain:t,level:a,bearing:o=180,offset:r=[0,0],w:i=0,d:l=0,atlas:c,renderer:s,season:n,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||s?.capabilities?.maxTextureSize<1024)return null;const u=d>0||s?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(R=>R.kind==="wood"&&R.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],x=a?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:M,blocked:S}=$s(r,x?1800:601);for(const R of v)M(R);for(const R of[...m,...e.distantBeach||[],...t?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&M(R,3);for(const R of p)M(R,(R.width||5)/2,!0);const y=R=>At(R,o,r),j=([R,P])=>Math.hypot(R-r[0],P-r[1]),w=(R,P,K=600)=>{if(j(R)<140+P||j(R)>K-P||ko(e,R)||S(R,P))return;const[B,G]=y(R);if(Math.abs(B)<i/2+P+15&&Math.abs(G)<l/2+P+15)return;const J=a?.(B,G)??0;if(Number.isFinite(J))return[B,J,G]},b=new $t,k=[],F=[],C=[],D=[],z=[];b.name="원경 · 수목과 전주 위치 추정",b.position.set(i/2,0,l/2),b.scale.x=-1,b.userData.siteBackdrop=!0;let T=419;const U=()=>(T=T*16807%2147483647)/2147483647,L=Ks(c?.far),O=n==="winter"?[6446930,5265740,5526856]:n==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],Y=u?245:680,Q=(R,P)=>Gt(e.coverGrid,R,P)>.52||L?.(R,P)||Math.max(Math.abs(R),Math.abs(P))<225&&g.some(K=>Ne(K,[R,P],!0)===0);function ce(R){if(z.length>=Y)return;const P=2.05+U()*1.9,K=w(R,P);if(!K||z.some(te=>(R[0]-te[0])**2+(R[1]-te[1])**2<9))return;z.push(R);const[B,G,J]=K,re=P*(2.3+U()*1.45),ie=U()*Math.PI*2,N=new je(O[Math.floor(U()*O.length)]).multiplyScalar(.8+U()*.34);k.push([B,G+re*.52,J,P*2,re,1,ie,N]),F.push([B,G+re*.17-.3,J,.2,re*.35+.6,.2,ie,5327169])}if(x&&(L||e.coverGrid?.length)){const R=u?72:144;for(let P=0;P<R;P++){const K=P*2*Math.PI/R,B=Math.cos(K),G=Math.sin(K);let J=-1/0,re;for(let N=210;N<1740;N+=u?80:48){const te=[r[0]+N*B,r[1]+N*G];if(!Q(...te))continue;const E=w(te,6,1800);if(!E)continue;const q=(E[1]+10)/N;q>J&&(J=q,re=te)}if(!re)continue;const ie=u?3:4;for(let N=0;N<ie;N++){const te=(N-(ie-1)/2)*8,E=U()*9-4.5,q=[re[0]-G*te+B*E,re[1]+B*te+G*E];if(!Q(...q))continue;const V=w(q,6,1800);if(!V)continue;const[se,A,I]=V,Z=11+U()*10,ee=new je(O[Math.floor(U()*O.length)]).multiplyScalar(.72+U()*.32);k.push([se,A+Z*.45,I,9+U()*3,Z,1,0,ee]),z.push(q)}}}const he=z.length;if(L||g.length||e.coverGrid?.length)for(let R=0;R<2300&&z.length<Y;R++){const P=R*2.39996323,K=145+450*U(),B=r[0]+K*Math.cos(P),G=r[1]+K*Math.sin(P);if(!Q(B,G))continue;const J=3+Math.floor(7*U());for(let re=0;re<J;re++){const ie=B+U()*34-17,N=G+U()*24-12;Q(ie,N)&&ce([ie,N])}}for(const R of ro(p)){if(D.length>=(u?28:70))break;const P=R.width||5;if(R.bridge||R.tunnel||["motorway","trunk","path"].includes(R.roadClass)||P<3||P>17||!R.points?.length)continue;let K=18+U()*16;for(let B=1;B<R.points.length;B++){const[G,J]=R.points[B-1],re=R.points[B][0]-G,ie=R.points[B][1]-J,N=Math.hypot(re,ie);if(N>0&&N<3e3){for(;K<N&&!(D.length>=(u?28:70));K+=37+U()*8){const te=P/2+2.35,E=[G+(K*re-te*ie)/N,J+(K*ie+te*re)/N],q=w(E,1.23);if(!q||D.some(ee=>Math.hypot(ee[0]-E[0],ee[1]-E[1])<28))continue;D.push(E);const[V,se,A]=q,I=10+U()*1.8,Z=Math.PI/2-Math.atan2(ie,re)-o*Math.PI/180;C.push([V,se+I*.5-.35,A,.34,I+.7,.34,Z,7960171]),F.push([V,se+I-.6,A,2.3,.22,.22,Z,5262920])}K-=N}}}function be(R,P){R.name=P,R.userData.siteBackdrop=R.userData.__noGtao=!0,R.onBeforeRender=(K,B,G)=>{R.geometry.setDrawRange(0,G.matrixWorld.elements[13]>=56?0:1/0)},b.add(R)}function ke(R,P,K,B=vo(16777215)){const G=new Vt(P,B,R.length),J=new wo,re=new je;R.forEach(([ie,N,te,E,q,V,se,A],I)=>{J.position.set(ie,N,te),J.scale.set(E,q,V),J.rotation.y=se,J.updateMatrix(),G.setMatrixAt(I,J.matrix),G.setColorAt(I,re.set(A))}),be(G,K)}const H={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&ke(k,new Wt,"원경 수관",Ys(x?H[f]??H.clear:0)),C.length&&ke(C,new io(.5,.5,1,16),"원경 전주 몸통"),F.length&&ke(F,new oo,"원경 줄기와 전주");const oe=new Set([...e.buildings||[],...e.extra||[],...a?.connected?e.distantBuildings||[]:[]]),ye=[];for(const R of v){if(ye.length>(u?3500:9600))break;if(oe.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(J=>j(J)<140||j(J)>600))continue;const P=un(R,y,96);if(!P)continue;const K=P.rings.flat(),B=K.map(([J,re])=>a?.(J,re)??0),G=B.reduce((J,re)=>J+re,0)/B.length+Number(R.height);if(!(!Number.isFinite(G)||Math.max(...B)>=G)){for(const J of P.faces)for(const re of J)ye.push(K[re][0],G,K[re][1]);for(const J of P.rings)for(let re=0;re<J.length;re++){const[ie,N]=J[re],[te,E]=J.at(re-1),q=Math.min(a?.(ie,N)??0,a?.(te,E)??0)-.5;ye.push(ie,q,N,ie,G,N,te,G,E,ie,q,N,te,G,E,te,q,E)}oe.add(R)}}if(ye.length){const R=new mt;R.setAttribute("position",new Oe(ye,3)),R.computeVertexNormals(),be(new lt(R,vo(10328718,Ht)),"원경 미표시 건물")}return b.children.length?(b.userData.detailCounts={trees:z.length,poles:D.length,ridgeTrees:he},{group:b,dispose(){b.removeFromParent();for(const R of b.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();b.clear()}}):null}function Js(e,t,a){const o=e.indexOf(0),r=t.indexOf(0),i=t.length;let l,c;const s={minimum:-1/0,ground:0};return(n,f)=>{if(n===l&&f===c||(l=n,c=f,s.minimum=-1/0,s.ground=0,o<0||r<0||!Number.isFinite(n)||!Number.isFinite(f)))return s;const d=n<0?-1:1,u=f<0?-1:1;let h=o-(n<0?1:0),p=r-(f<0?1:0),m=0;function g(v,x){s.minimum=Math.max(s.minimum,(x-.2)/v+1.7),v===1&&(s.ground=x)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<i;){const v=n===0?1/0:e[n>0?h+1:h]/n,x=f===0?1/0:t[f>0?p+1:p]/f,M=Math.min(v,x,1),S=e[h+1]-e[h],y=t[p+1]-t[p],j=h*i+p,w=a.getZ(j),b=a.getZ(j+i+1),k=n/S-f/y;if(k!==0){const z=(e[h]/S-t[p]/y)/k;z>m&&z<M&&g(z,w+(b-w)*(n*z-e[h])/S)}const F=(n*M-e[h])/S,C=(f*M-t[p])/y,D=a.getZ(j+(F>C?i:1));if(g(M,w*(1-Math.max(F,C))+D*Math.abs(F-C)+b*Math.min(F,C)),M===1)break;v<=x&&(h+=d),x<=v&&(p+=u),m=M}return s}}const Pe=16,nn=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function Qs({terrain:e,bearing:t=180,offset:a=[0,0],w:o,d:r,data:i,connected:l=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...a);if(!Number.isFinite(c))return null;const s=(i?.full?.land||i?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let j=1/0,w=1/0,b=-1/0,k=-1/0;for(const[F,C]of y.points)j=Math.min(j,F),b=Math.max(b,F),k=Math.max(k,C),w=Math.min(w,C);return{a:y,l:j-44,b:w-44,r:b+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=l?qt/Pe:16,h=2*u+1,p=new Float32Array(h*h),m=l?Xo(e.coast,a,t,Pe):null,g=l&&e.coast?.length?[...(i?.land||[]).filter(y=>y.kind==="beach"),...i?.distantBeach||[]]:null,v=Xo(g,a,t,Pe);let x=0;function M(y,j){const w=Math.hypot(y,j);if(w>=2064||m?.(y,j))return 0;const b=a[0]-y*f-j*d,k=a[1]+y*d-j*f,F=Math.max(Math.abs(y)-o/2,Math.abs(j)-r/2);let C=nn((F-Pe)/32);if(l&&(C*=nn((2064-w)/220)),v?.(y,j)&&(C*=.12),l||(C*=nn((243-w)/55)*nn((224-Math.max(Math.abs(b),Math.abs(k)))/45)),!C)return 0;for(const{a:L,l:O,b:Y,r:Q,t:ce}of s){if(b<O||b>Q||k<Y||k>ce)continue;const he=Math.sqrt(Ne(L,[b,k],!0));if(C=Math.min(C,nn((he-23)/21)),C===0)break}if(!C)return 0;const D=w>2e3?2e3/w:1,z=a[0]+(b-a[0])*D,T=a[1]+(k-a[1])*D,U=e.edgeWeight?.(z,T)??1;return U?((e.surfaceElevation??e.elevation)(z,T)-c)*U*C:0}for(let y=-u;y<=u;y++)for(let j=-u;j<=u;j++){const w=M(y*Pe,j*Pe);if(!Number.isFinite(w))return null;p[(y+u)*h+j+u]=w,x=Math.max(x,Math.abs(w))}if(!l&&x<.25)return null;function S(y,j){if(l&&Math.max(Math.abs(y),Math.abs(j))>=qt){const T=M(y,j);return Number.isFinite(T)?T:0}const w=y/Pe+u,b=j/Pe+u,k=Math.floor(w),F=Math.floor(b);if(k<0||k>=h-1||F<0||F>=h-1)return 0;const C=w-k,D=b-F,z=k*h+F;return(1-Math.max(C,D))*p[z]+Math.min(C,D)*p[z+h+1]+(C>D?(C-D)*p[z+h]:(D-C)*p[z+1])}return l&&(S.connected=!0),S}function er(e,t,a,o,r){let i=Math.min(e(t,a),e(o,r));e.connected&&Math.max(Math.abs(t),Math.abs(a),Math.abs(o),Math.abs(r))>=qt&&(i=Math.min(i,e((t+o)/2,(a+r)/2)));for(let l=0;l<3;l++){const c=l===0?t:l===1?a:t-a,s=l===0?o:l===1?r:o-r,n=Math.max(c,s);for(let f=(Math.floor(Math.min(c,s)/Pe)+1)*Pe;f<n;f+=Pe){const d=(f-c)/(s-c);i=Math.min(i,e(t+(o-t)*d,a+(r-a)*d))}}return i}function xo(e,t){if(!t)return;const a=Object.entries(e.attributes).filter(([s])=>s!=="normal"),o=a.map(()=>[]),r=e.attributes.position,i=s=>a.flatMap(([,n])=>Array.from(n.array.subarray(s*n.itemSize,(s+1)*n.itemSize))),l=s=>{let n=0;for(let f=0;f<a.length;f++){const d=a[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?s[n]+t(s[0],s[2]):s[n])}};function c(s,n){if(n===3){for(let x=2;x<s.length;x++)l(s[0]),l(s[x-1]),l(s[x]);return}const f=x=>n===0?x[0]:n===1?x[2]:x[0]-x[2];let d=1/0,u=-1/0;for(const x of s)d=Math.min(d,f(x)),u=Math.max(u,f(x));const h=Math.round((d+u)/(2*Pe))*Pe;if(h<=d+1e-5||h>=u-1e-5)return c(s,n+1);const p=[],m=[];let g=s.at(-1),v=f(g)-h;for(const x of s){const M=f(x)-h;if(v*M<0){const S=v/(v-M),y=g.map((j,w)=>j+(x[w]-j)*S);p.push(y),m.push(y)}M<=0&&p.push(x),M>=0&&m.push(x),g=x,v=M}p.length>=3&&c(p,n),m.length>=3&&c(m,n)}for(let s=0;s<r.count;s+=3)c([i(s),i(s+1),i(s+2)],0);a.forEach(([s,n],f)=>e.setAttribute(s,new Kt(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function tr(e){const t=e.attributes.position.array,a=e.index.array,o=new Float32Array(t.length);for(let i=0;i<a.length;i+=3){const l=3*a[i],c=3*a[i+1],s=3*a[i+2],n=t[s]-t[c],f=t[s+1]-t[c+1],d=t[s+2]-t[c+2],u=t[l]-t[c],h=t[l+1]-t[c+1],p=t[l+2]-t[c+2],m=f*p-d*h,g=d*u-n*p,v=n*h-f*u;for(let x=i;x<i+3;x++){const M=3*a[x];o[M]+=m,o[M+1]+=g,o[M+2]+=v}}for(let i=0;i<o.length;i+=3){const l=o[i],c=o[i+1],s=o[i+2],n=1/(Math.sqrt(l*l+c*c+s*s)||1);o[i]=l*n,o[i+1]=c*n,o[i+2]=s*n}const r=new Kt(o,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function jo(e,t,a=!1,o=!1){const{width:r,height:i}=e.parameters,l=t.connected?qt/Pe:16,c=v=>{if(t.connected)return Ri(o?Math.max(v/2,2112):v/2,Pe);const x=[-v/2];for(let M=-l;M<=l;M++)Math.abs(M*Pe)<v/2&&x.push(M*Pe);return x.push(v/2),x},s=c(r),n=c(i),f=[],d=[],u=[],h=n.length;function p(v,x){const M=a?v:-v,S=-x,y=f.length/3;return f.push(M,S,t(v,x)),d.push(M/r+.5,S/i+.5),y}for(const v of s)for(const x of n)p(v,x);function m(v,x,M){a?u.push(v,M,x):u.push(v,x,M)}for(let v=0;v<s.length-1;v++)for(let x=0;x<h-1;x++){const M=v*h+x,S=M+h,y=M+h+1,j=M+1,w=s[v],b=n[x],k=s[v+1],F=n[x+1];if(k-w===Pe&&F-b===Pe||Math.max(Math.abs(w),Math.abs(b),Math.abs(k),Math.abs(F))>l*Pe){m(M,S,y),m(M,y,j);continue}const C=Pe*(Math.floor(w/Pe)-Math.floor(b/Pe));if(w-F>=C||k-b<=C){m(M,S,y),m(M,y,j);continue}const D=[[M,w,b],[S,k,b],[y,k,F],[j,w,F]],z=[],T=[];for(let U=0;U<4;U++){const[L,O,Y]=D[U],[,Q,ce]=D[(U+1)%4],he=O-Y-C,be=Q-ce-C;if(he>=0&&z.push(L),he<=0&&T.push(L),he*be<0){const ke=p(O+(Q-O)*he/(he-be),Y+(ce-Y)*he/(he-be));z.push(ke),T.push(ke)}}for(const U of[z,T])for(let L=2;L<U.length;L++)m(U[0],U[L-1],U[L])}const g=new mt;return g.setAttribute("position",new Oe(f,3)),g.setAttribute("uv",new Oe(d,2)),g.setIndex(u),tr(g),g.parameters={...e.parameters},o&&!a&&(g.orbitSurface=Js(s,n,g.attributes.position)),g}function nr(e,t,a){if(!t)return;const o=new Map;function r(l){if(!l?.isMesh||l.geometry.type!=="PlaneGeometry"||l.rotation.x!==-Math.PI/2||!l.userData.reviewGround&&!l.material.isShadowMaterial&&l.name!=="site-weather-ground"&&!(l.userData.siteBackdrop&&l.position.y===.025))return;const c=l.geometry,s=jo(c,t,!1,!!l.userData.reviewGround);let n;t.connected&&l.userData.reviewGround&&a?.grain&&l.material?.isMeshBasicMaterial&&(Gs(s,a),n=Hs(l,{...a,geometry:s})),o.set(l,{original:c,placed:s,reset:n}),l.geometry=s}const i=l=>r(l.child);return e.traverse(r),e.addEventListener("childadded",i),()=>{e.removeEventListener("childadded",i);for(const[l,{original:c,placed:s,reset:n}]of o)n?.(),l.geometry===s&&(l.geometry=c),s.dispose();o.clear()}}function Ho(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,a=document.createElement("canvas");try{a.width=a.height=t;const o=a.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const r=o.getImageData(0,0,t,t).data;return(i,l)=>{const c=Math.floor(t*(i-e.west)/(e.east-e.west)),s=Math.floor(t*(e.north-l)/(e.north-e.south));if(!(c>=0&&s>=0&&c<t&&s<t))return null;const n=4*(c+s*t),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{a.width=a.height=0}}const Fn=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),$n=(e,t,a)=>[...new Set([...e||[],...t||[],...a||[]])].filter(Fn),Bt=135;function or({data:e,terrain:t,level:a,bearing:o=180,offset:r=[0,0],w:i,d:l,atlas:c,renderer:s,season:n,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(i>0&&l>0)||!r.every(Number.isFinite)||!Number.isFinite(o))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=Wi(p),g=s?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,x=v?38:90,M=v?6:12,S=v?28:64,y=A=>At(A,o,r),j=a||f?.level||(()=>0),w=e.full||e,b=(e.roads||[]).filter(Fn),{visual:k}=uo({...e,roads:b,full:e.full&&{...w,roads:w.roads||b}}),F=ji(k,y,i,l,r),C=$n(w.buildings,e.buildings,e.extra),D=$n(w.land,e.land,e.distantBeach),z=D.filter(A=>A.kind==="wood"),T=D.filter(A=>A.kind==="field"),U=[],L=[],O=[],Y=[],Q=[];function ce(A,I=0,Z=!0,ee=!1){let $=1/0,ae=-1/0,xe=1/0,pe=-1/0;for(const[Me,me]of A.points)$=Math.min($,Me),ae=Math.max(ae,Me),xe=Math.min(xe,me),pe=Math.max(pe,me);const[X,le]=r;X<$-Bt-I||X>ae+Bt+I||le<xe-Bt-I||le>pe+Bt+I||U.push({row:A,l:$-I,r:ae+I,b:xe-I,t:pe+I,pad:I,closed:Z,fence:ee})}for(const A of[...C,...(e.distantBuildings||[]).filter(Fn)])ce(A,.45);for(const A of[...D,...(t?.coast||[]).filter(Fn)])(!A.kind||A.ocean||["water","beach"].includes(A.kind))&&ce(A,1);for(const A of $n(w.roads,k.roads,e.distantRoads))ce(A,(A.width||5)/2+.45,!1);for(const A of F)ce({points:[A.a,A.b]},A.width/2+.22,!1,A.kind==="fence");for(const A of e.gates||[])ce({points:[A]},2.5,!1);for(const A of e.gaps||[])ce({points:[[A.west,A.north],[A.east,A.north],[A.east,A.south],[A.west,A.south]]});f?.group?.traverse?.(A=>{for(const I of A.userData.treeShadows||[])L.push(I)});function he(A,I,Z=!1){const[ee,$]=A,[ae,xe]=y(A);if(Math.hypot(ae,xe)+I>Bt||Math.max(Math.abs(ee),Math.abs($))+I>rt||Math.abs(ae)<i/2+15+I&&Math.abs(xe)<l/2+15+I)return;for(const X of U){if(ee+I<X.l||ee-I>X.r||$+I<X.b||$-I>X.t||Z&&X.fence)continue;if((X.row.points.length===1?(ee-X.row.points[0][0])**2+($-X.row.points[0][1])**2:Ne(X.row,A,X.closed))<=(X.pad+I)**2)return}if(L.some(X=>(X.x-ae)**2+(X.z-xe)**2<(X.r+I+.28)**2))return;const pe=j(ae,xe);if(Number.isFinite(pe)){for(const[X,le]of[[I,0],[0,I],[-I,0],[0,-I]]){const Me=j(ae+X,xe+le);if(!Number.isFinite(Me)||Math.abs(Me-pe)>I*.65+.1)return}return{x:ae,y:pe,z:xe,r:I}}}let be=0;for(const A of F){if(A.kind!=="fence"||be>=S)continue;const[I,Z]=A.a,ee=A.b[0]-I,$=A.b[1]-Z,ae=Math.hypot(ee,$),xe=Math.ceil(ae/2.5);for(let pe=0;pe<=xe&&be<S;pe++){const X=he([I+ee*pe/xe,Z+$*pe/xe],.12,!0);if(!X)continue;const{x:le,y:Me,z:me}=X;L.push(X),be++,Y.push([le,Me+.56,me,.105,1.62,.105,0,6909545],[le,Me+1.4,me,.14,.07,.14,0,9738644])}}const ke=(A,I)=>A[0]-I[0]||A[1]-I[1],H=ro(b);let oe=H;H.length===b.length?k.roads!==b&&(oe=ro(k.roads)):H.some(A=>A.points.length>2)&&(oe=uo({roads:H}).visual.roads);for(const A of oe){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!["minor","service","tertiary","secondary"].includes(A.roadClass)||!(A.width>=2&&A.width<=14)||O.length>=M)continue;let I=14,Z=0;const ee=A.points.reduce(($,ae,xe,pe)=>xe?$+Math.hypot(ae[0]-pe[xe-1][0],ae[1]-pe[xe-1][1]):0,0);for(let $=1;$<A.points.length&&O.length<M;$++){const[ae,xe]=A.points[$-1],pe=A.points[$][0]-ae,X=A.points[$][1]-xe,le=Math.hypot(pe,X);if(le>0&&le<2e3){for(;I<le&&O.length<M;I+=34)if(!(Z+I<4||ee-Z-I<4)&&!(I<4&&$>1&&!so(A.points[$-2],A.points[$-1],A.points[$]))&&!(le-I<4&&$+1<A.points.length&&!so(A.points[$-1],A.points[$],A.points[$+1])))for(const Me of[1,-1]){const me=Me*(A.width/2+(A.width<=6?2.1:4.6)),ze=he([ae+(I*pe-me*X)/le,xe+(I*X+me*pe)/le],1.24);if(!ze||O.some(Ee=>Math.hypot(Ee.x-ze.x,Ee.z-ze.z)<23))continue;const{x:Ie,y:Ae,z:Ce}=ze,Ge=8.65+.36*Math.sin(Ie+Ce),Ue=-Math.atan2(X,pe)-o*Math.PI/180+Math.PI/2;L.push(ze),O.push(ze),Y.push([Ie,Ae+Ge/2-.3,Ce,.21,Ge+.6,.21,0,10328462,!0],[Ie,Ae+Ge-.43,Ce,2.15,.13,.13,Ue,7169886]);for(const Ee of[-.91,-.49,.49,.91])Y.push([Ie+Math.cos(Ue)*Ee,Ae+Ge-.25,Ce-Math.sin(Ue)*Ee,.11,.24,.11,0,7831413]);break}Z+=le,I-=le}}}const ye=Ho(c?.near),R=Ho(c?.far),P=(A,I)=>ye?.(A,I)??R?.(A,I),K=(A,I)=>A.some(Z=>Ne(Z,I,!0)===0);let B=13791;const G=()=>(B=B*16807%2147483647)/2147483647;function J(A,I){if(!(Gt(e.coverGrid,...A,"field")>.4||T.some(Z=>Ne(Z,A,!0)<=I*I)))return he(A,I)}function re(A){L.push(A);const{x:I,y:Z,z:ee,r:$}=A;Q.push([I,Z-.15,ee,$,.48+$*(.55+.5*G()),$*(.72+.28*G()),G()*6.283,new je(.78+.42*G(),.8+.32*G(),.76+.38*G())])}const ie=[];for(const A of oe){if(A.bridge||A.tunnel||A.ramp||A.motorroad||!(A.width>=2&&A.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(A.roadClass))continue;const I=[];let Z=6;for(let ee=1;ee<A.points.length;ee++){const[$,ae]=A.points[ee-1],xe=A.points[ee][0]-$,pe=A.points[ee][1]-ae,X=Math.hypot(xe,pe);if(X>0&&X<2e3){for(;Z<X;Z+=11){const le=Z;for(const Me of[-1,1]){const me=Me*(A.width/2+3.1),ze=[$+(le*xe-me*pe)/X,ae+(le*pe+me*xe)/X],Ie=Math.hypot(ze[0]-r[0],ze[1]-r[1]);Ie<Bt&&I.push({p:ze,dist:Ie})}}Z-=X}}I.sort((ee,$)=>ee.dist-$.dist||ke(ee.p,$.p)),I.forEach((ee,$)=>ie.push({...ee,rank:$}))}for(const{p:A}of ie.sort((I,Z)=>I.rank-Z.rank||I.dist-Z.dist||ke(I.p,Z.p))){if(Q.length>=(v?16:32))break;if(K(T,A))continue;const I=J(A,1.32+G()*1.15);!I||Q.some(([Z,,ee])=>Math.hypot(I.x-Z,I.z-ee)<8)||re(I)}const N=Q.length;if(ye||R||z.length||e.coverGrid?.length)for(let A=0;A<(v?380:760)&&Q.length<x;A++){const I=A*2.399963,Z=16+116*Math.sqrt(G()),ee=r[0]+Z*Math.cos(I),$=r[1]+Z*Math.sin(I),ae=[ee,$];if(Gt(e.coverGrid,ee,$)<.55&&!K(z,ae)&&(!P(ee,$)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([pe,X])=>P(ee+pe,$+X)).length<3))continue;const xe=J(ae,1.25+2.42*G());xe&&re(xe)}if(!Q.length&&!Y.length)return null;const te=new $t,E=new wo,q=new je;te.name="근경 식생·도로변 시설",te.userData.siteBackdrop=!0,te.userData.counts={trees:Q.length,roadside:N,poles:O.length,posts:be},te.position.set(i/2,0,l/2),te.scale.x=-1;function V(A,I,Z,ee){const $=new Vt(I,Z,ee.length);$.name=A,$.receiveShadow=!0,$.userData.siteBackdrop=$.userData.__noGtao=!0,ee.forEach(([ae,xe,pe,X,le,Me,me,ze],Ie)=>{E.position.set(ae,xe,pe),E.scale.set(X,le,Me),E.rotation.y=me,E.updateMatrix(),$.setMatrixAt(Ie,E.matrix),$.setColorAt(Ie,q.set(ze))}),I.morphAttributes.position&&(ee.forEach((ae,xe)=>$.setMorphAt(xe,{morphTargetInfluences:[ae[8]?1:0]})),$.morphTexture.needsUpdate=!0),te.add($)}Y.length&&V("도로변 전주·울타리 기둥",as(Y),new Ct,Y);let se;if(Q.length){const A=Ei(te,null);te.userData.applySeason({season:n});const I=[];for(let Z=0;Z<2&&Z<Q.length;Z++){const ee=ho();po(ee,0,0,.68,Z?2:89,0,!1);for(let pe=0;pe<(Z?4:6);pe++){const X=pe*2.4+Z,le=.38+.13*Math.sin(5*pe+Z),Me=ee.pos.length;po(ee,0,0,le,21+pe*3,X,!1,1.04+.23*Math.cos(pe*3+Z));for(let me=Me;me<ee.pos.length;me+=3){const ze=Math.min(1,Math.max(0,(ee.pos[me+1]-1.1)*1.6))*(.97-le);ee.pos[me]+=ze*Math.cos(X),ee.pos[me+2]+=ze*Math.sin(X)}}let $=0;for(let pe=1;pe<ee.pos.length;pe+=3)$=Math.max($,ee.pos[pe]);const ae=Q.filter((pe,X)=>X%2===Z);for(const[pe,,X,le,Me]of ae)I.push({x:pe,z:X,r:le,h:$*Me});mo(te,"근경 수목",ee,A);const xe=te.children.at(-1);te.remove(xe),V(xe.name,xe.geometry,xe.material,ae)}if(delete te.userData.treeShadows,s?.domElement&&(se=_i([],I)),se){if(a){const Z=se.mesh.geometry;se.mesh.geometry=jo(Z,a,!0),Z.dispose()}se.mesh.name="근경 수목 그림자",se.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,n),te.add(se.mesh)}}return{group:te,dispose(){te.removeFromParent(),se&&(te.remove(se.mesh),se.dispose(),se=null);for(const A of te.children)A.dispose(),A.geometry.dispose(),A.material.dispose();te.clear()}}}const ir=["asphalt","concrete","soil","gravel","grass"];function ar(e,t,a){return t>e*.96&&t>a*1.095&&t>45?4:e>a*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function sr(e,t,a,o){return o<2048||a&&Math.min(e,t)<640?1024:2048}function rr(e){const t=document.createElement("canvas");t.width=t.height=32;const a=t.getContext("2d",{willReadFrequently:!0});a.drawImage(e.near.texture.image,0,0,32,32);const o=a.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let i=0;i<o.length;i+=4)r[ar(...o.subarray(i,i+3))]++;return t.width=t.height=0,lr(r)}function lr(e){const t=[1,2,3,4].sort((a,o)=>e[o]-e[a]);return[0,t[0],e[4]>0&&t[0]!==4?4:t[1]]}async function cr(e,t,a,o){const r="./ground-pbr/"+e+"/"+ir[t]+"-"+a+".webp",i=await fetch(r,{mode:"same-origin",credentials:"omit",signal:o});if(!i.ok)throw Error("material");const l=await createImageBitmap(await i.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||l.width!==e||l.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const s=c.getContext("2d",{willReadFrequently:!0});return s.drawImage(l,0,0),s.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{l.close()}}async function fr(e,t,a,o,r){const i=e*e*4,l=new Uint8Array(i*t.length);for(const[s,n]of t.entries())l.set(await cr(e,n,a,o),s*i);const c=new Hi(l,e,e,t.length);return c.wrapS=c.wrapT=ln,c.generateMipmaps=!0,c.minFilter=Ft,c.magFilter=Pt,c.anisotropy=r,a==="color"&&(c.colorSpace=cn),c.needsUpdate=!0,c}function ur(e,t,a,o){const r=e.domElement,i=new AbortController,{signal:l}=i,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ve},scanReady:{value:0},scanLight:{value:new Ve(...o.dir).normalize()}};let s=!1,n=!1;async function f(){const d=setTimeout(()=>i.abort(),14e3);try{const u=rr(t),h=e.capabilities.getMaxAnisotropy(),p=sr(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>fr(p,u,g,l,h)));if(n||l.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,r.dataset.groundDetail=String(p),a()}catch{n||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){s||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(s=!0,r.dataset.groundDetail="loading",f())},dispose(){n=!0,i.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),s&&delete r.dataset.groundDetail}}}const Ko=`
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
`;async function dr(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:a},o]=await Promise.all([qi(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const r=await o.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:i,width:l,height:c,type:s}=new a().parse(r);if(l!==1024||c!==512||i.length!==4*l*c)return null;const n=new Xt(i,l,c,Ki,s);return n.colorSpace=$i,n.wrapS=ln,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=Ft,n.magFilter=Pt,n.needsUpdate=!0,new fn({side:mi,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new je},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function $o(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function hr({skyScene:e,renderer:t,wake:a}){const o=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),r=t?.domElement;let i=0,l=null,c=null,s=null,n=null,f,d=!1;function u(){i++,l&&o.material===c&&(o.material=l),l=null}function h(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",h);function p(){if(!s){const v=n=new AbortController;f=setTimeout(()=>v.abort(),12e3),s=dr(v.signal).then(x=>x&&(d||v.signal.aborted)?(x.uniforms.skyHDR.value.dispose(),x.dispose(),null):c=x).catch(()=>null).finally(()=>clearTimeout(f))}return s}async function m(v,x=v){const M=l?.uniforms??o?.material?.uniforms,S=M?.night?.value||(M?.cover?.value??0)>.5;if(d||S||!o||r?.dataset?.aerial!=="active"||!$o(v,x))return u(),!1;const y=++i,j=o.material,w=c||await p();if(!w||d||y!==i||r.dataset.aerial!=="active"||o.material!==j||!$o(v,x))return!1;j!==w&&(l=j);const b=w.uniforms;return b.horizon.value.copy(l.uniforms?.horizon?.value??new je(12374749)),b.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),b.targetAlt.value=v.alt*Math.PI/180,o.material=w,a?.(),!0}function g(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=s=n=null)}return{show:m,pause:u,dispose:g}}const Yo=[60,80],Pn=`smoothstep(${Yo[0]}.,${Yo[1]}.,length(blendView))`,Yn=new WeakMap;function Ni(e){return Yn.has(e)||Yn.set(e,{value:0}),Yn.get(e)}function Zo(e,t=0){Ni(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function pr(e,t,a,o,r){const i=new Map;function l(s){const n=t?.__neoTexCache?.near,f=s?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!s.userData.siteBackdrop||i.has(s))return;const d=f.clone(),u=s.geometry.parameters,h=s.position,p=({position:m})=>new Ve((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:a==="rain"?7702166:a==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=Ni(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:p(r[0])},m.uniforms.yardFill={value:p(r[1])},m.uniforms.yardRatio={value:new rn(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${Pn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},s.material=d,i.set(s,()=>{s.material===d&&(s.material=f),d.dispose()})}for(const s of e.children)l(s);const c=s=>l(s.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const s of i.values())s();i.clear()}}const bo=Math.PI/180,mr=2*Math.PI*6378137,gr=Math.atan(Math.sinh(Math.PI))/bo,vr=19,xr=(e,t)=>(e%t+t)%t,pt=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function br(e,t){const a=2**t;return{n:a,step:e.metres/a,x:e.x*a,y:e.y*a}}function yr(e,t,a){const{c:o,s:r}=e;return[-t*o+a*r,-t*r-a*o]}function Bi(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function wr(e,t){return Bi(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Ti(e,t,[a,o,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[a,o],[a+r,o],[a+r,o+r],[a,o+r]]}}function Jo(e,t,a,o,r){const{x:i,y:l,n:c,step:s}=br(e,t),n=o/s,f=Math.floor(i-n),d=Math.ceil(i+n),u=Math.max(0,Math.floor(l-n)),h=Math.min(c,Math.ceil(l+n)),p=d-f,m=h-u;if(p<1||m<1||p>c||p*m>r)return null;const g=(M,S)=>yr(e,(M-i)*s,(l-S)*s),v=[];for(let M=u;M<h;M++)for(let S=f;S<d;S++){const y={z:t,x:xr(S,c),y:M},j=[g(S,M),g(S+1,M),g(S+1,M+1),g(S,M+1)];v.push(Ti({tile:y,col:S-f,row:M-u,inner:a,outer:o,corners:j},y,[0,0,1]))}const x={z:t,columns:p,rows:m,metresPerTile:s,west:(f-i)*s,north:(l-u)*s,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:x}}function Mr(e={}){const{origin:t,offset:a=[0,0],bearing:o=180,nearRadius:r=170,farRadius:i=920,farZoom:l=16,maxTiles:c=74}=e||{},{longitude:s,latitude:n}=t||{};if(!Array.isArray(a)||a.length!==2||![s,n,o,r,i,...a].every(Number.isFinite)||Math.abs(s)>180||Math.abs(n)>gr||!(r>0&&i>r)||![16,17].includes(l)||!Number.isSafeInteger(c)||c<0)return pt("invalid");const f=n*bo,d=o%360*bo,u=mr*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(s+180)/360+a[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-a[1]/u};if(Math.abs(a[0])>u/2||i>=u/2||h.y-i/u<0||h.y+i/u>1)return pt("extent");const p=Jo(h,vr,0,r,c);if(!p)return pt("budget");const m=p.cells;for(let g=l;g>=16;g--){const v=Jo(h,g,r,i,c-m.length);if(!v)continue;const x=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:r,farRadius:i,farZoom:g,near:m,far:x,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...x].map(M=>M.tile)}}return pt("budget")}function kr(e,t){if(e?.mode!=="aerial")return pt(e?.reason||"invalid");const a=t?.tiles;if(!Array.isArray(a)||a.length!==e.tiles.length)return pt("incomplete");const o=[...e.near,...e.far],r=[];for(let i=0;i<o.length;i++){const l=o[i],c=a[i];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return pt("missing");if(!Bi(l.tile,c.tile))return pt("mismatch");const s=wr(l.tile,c.source);if(!s)return pt("mismatch");r.push(Ti(l,c.source,s))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Sr(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function zr({z:e,x:t,y:a}){const o=Sr(e);if(![t,a].every(r=>Number.isInteger(r)&&r>=0&&r<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:a}}const Tt=({z:e,x:t,y:a})=>[e,a,t].join("/"),Qo=({z:e,x:t,y:a})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(a/2)});function Ln(e){try{e?.close()}catch{return!1}}async function jr(e,t,a,o){const r=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),i=r?.headers?.get("Content-Type")||"";if(o.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(i))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const l=await r.blob();if(o.aborted||!(l?.size>=4096))return null;const c=await a(l,{signal:o});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(Ln(c),null):c}function Cr(e,t,a){return new Promise(o=>{const r=new AbortController;let i=!1;function l(n){if(i){Ln(n);return}i=!0,clearTimeout(s),a.delete(c),o(n)}function c(){l(null),r.abort()}const s=setTimeout(c,t.timeoutMs);a.add(c),jr(e,t.fetchImpl,t.decode,r.signal).then(l,()=>l(null))})}function Ar(e,t,a){a.users++;const o=e.z!==t.z,r=a.image.width/(o?2:1),i=a.image.height/(o?2:1);let l=!1;return{tile:e,source:t,sw:r,sh:i,sx:o?e.x%2*r:0,sy:o?e.y%2*i:0,get bitmap(){return l?null:a.image},release(){l||(l=!0,--a.users===0&&(Ln(a.image),a.image=null))}}}function Fr({urlFor:e,fetchImpl:t,decode:a=i=>globalThis.createImageBitmap(i),timeoutMs:o=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const i={fetchImpl:t,decode:a,timeoutMs:o},l=new Set;let c=0;function s(){for(;c<r&&l.size;){const u=l.values().next().value;l.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function g(){l.delete(v),p(null)}function v(){h.delete(g),c++,u().then(p,m).finally(()=>{c--,s()})}l.add(v),h.add(g),s()})}async function f(u,{signal:h}={}){const p=Array.from(u,zr),m=new Set,g=new Map,v=()=>{for(const y of m)y();m.clear()};function x(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function M(y,j){if(!e||!t||h?.aborted)return null;let w;try{w=e({...y,path:Tt(y)})}catch{return null}if(!w)return null;for(let b=0;b<j&&!h?.aborted;b++){const k=await Cr(w,i,m);if(k)return{image:k,users:0}}return null}async function S(y,j){const w=[];for(const F of y){const C=Tt(F);g.has(C)||(g.set(C,null),w.push(F))}let b=0;async function k(){for(;b<w.length&&!h?.aborted;){const F=w[b++],C=await n(()=>M(F,j),m);g.set(Tt(F),C)}}await Promise.all(Array.from({length:Math.min(r,w.length)},k)),x()}x(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const y=p.filter(w=>w.z>0&&!g.get(Tt(w)));y.length&&await S(y.map(Qo),1),x();const j=p.map(w=>{const b=g.get(Tt(w))||!w.z?w:Qo(w),k=g.get(Tt(b));return k?Ar(w,b,k):null});return{tiles:j,release(){for(const w of j)w?.release()}}}finally{h?.removeEventListener("abort",v);for(const y of g.values())y&&!y.users&&Ln(y.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const Pr=Fr({urlFor:({path:e})=>ya({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),Ut=256;function vn(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function _r(e){const t=[];function a(){e?.removeEventListener("abort",a);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:a}}function ei(e,t,a,o,[r,i],l){const c=document.createElement("canvas");c.width=e.columns*Ut,c.height=e.rows*Ut;try{const s=c.getContext("2d");if(!s)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:x,sh:M}=a[o+u];s.drawImage(m,g,v,x,M,h*Ut,p*Ut,Ut,Ut)}if(s.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Tn(c);l.push(n),n.colorSpace=cn,n.flipY=!1;const f=e.west+r,d=e.north+i;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(s){throw c.width=c.height=0,s}}async function Dr({pin:e,offset:t=[0,0],bearing:a=180,signal:o}={}){if(vn(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Mr({origin:e,offset:t,bearing:a,nearRadius:110,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const i=[...t],{textures:l,dispose:c}=_r(o);let s,n=!1;try{s=await Pr.loadTiles(r.tiles,{signal:o}),vn(o);const f=kr(r,s);if(f.mode!=="aerial")return null;const d=ei(f.nearGrid,f.near,s.tiles,0,i,l),u=ei(f.farGrid,f.far,s.tiles,f.near.length,i,l);return vn(o),o?.addEventListener("abort",c,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(vn(o),f?.name==="AbortError")throw f;return null}finally{s?.release(),n||c()}}const ti=3;function Er({radius:e=50,w:t,d:a,offset:o=[0,0],bearing:r=180}){if(![e,t,a,r,...o].every(Number.isFinite)||o.length!==2||t<=0||a<=0||e<40||e>70)throw Error("invalid geometry");const i=r*Math.PI/180;return{radius:e,inner:e-ti,outer:e+ti,x:t/2,z:a/2,c:Math.cos(i),s:Math.sin(i),east:o[0],north:o[1]}}function Ir(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const a=!!(e.near||e.far),o=a?e.near:e,r=a?e.far:e;for(const i of[o,r]){const l=i?.texture?.image;if(!i?.texture?.isTexture||i.complete===!1||!Number.isInteger(l?.width)||!Number.isInteger(l?.height)||l.width<1||l.height<1||![i.east,i.north,i.west,i.south].every(Number.isFinite)||i.east<=i.west||i.north<=i.south)throw Error("unavailable grid")}if(o.west<r.west||o.east>r.east||o.north>r.north||o.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:r}}function Rr(e,{near:t,far:a}){const o=r=>new Fo(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new rn(e.x,e.z)},blendGrid:{value:new Fo(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(a)},blendRange:{value:new rn(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:a.texture}}}function xn(e,t,a){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+a)}function Nr(e,t,a){const o=e.clone(),r=!!a.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v5:"+t+r,o.onBeforeCompile=function(i,l){if(e.onBeforeCompile.call(this,i,l),Object.assign(i.uniforms,a),i.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+xn(i.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="road"){i.fragmentShader=`
    varying vec2 blendXY; varying vec3 blendView;
    uniform vec4 blendGrid;
    uniform vec2 blendRange,blendCentre;
    ${r?Ko:""}
   `+xn(i.fragmentShader,"#include <dithering_fragment>",`
    float siteFar=smoothstep(blendRange.x,blendRange.y,length(blendXY));
    float eyeFar=${Pn};
    float fade=min(siteFar,eyeFar);
    ${r?`
    if(scanReady>.5 && eyeFar<1. && halfWidth>0. && surface==0. && flags.w==0.){
      vec2 enBlend=mat2(blendGrid.x,-blendGrid.y,blendGrid.y,blendGrid.x)*blendXY+blendGrid.zw;
      vec3 finish=scanFinish(enBlend,vec3(0.),gl_FragColor.rgb,0.,1.);
      if(paint==0.)gl_FragColor.rgb=mix(gl_FragColor.rgb,finish,(1.-fade)*(1.-eyeFar));
    }`:""}
   `);return}if(t==="shadow"){i.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+xn(i.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${Pn});`);return}i.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${r?Ko:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+xn(i.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    {
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Cover and beach keep the wider radius.
     float eyeFar=${Pn};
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
     ${t==="ground"&&i.fragmentShader.includes("vSlope;")?`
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
      vec2 landMask=${t==="ground"&&i.fragmentShader.includes("vCover,vSlope")?"smoothstep(vec2(.28),vec2(.78),vCover.rg)":t==="cover"&&i.fragmentShader.includes("varying vec3 enKind;")?"vec2(float(enKind.z>.5&&enKind.z<1.5),float(enKind.z>1.5))":"vec2(0.)"};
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
  `)},o}function Br({ground:e,group:t,options:a,atlas:o,detail:r,verify:i}){const l=Er(a);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Ir(o,l),s={...Rr(l,c),...r?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of n)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=Nr(g,m,s);n.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;if(m.roadInfo)h(p,"road");else{if(m.edge)return;m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")}});for(const p of n)p.mesh.material=p.mat;if(typeof i!="function"||i()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),r.consider(g)}),{restore:u}}catch(p){throw u(),p}}function Tr(e,t,a){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const r=new Yi(2,2),i=e.getRenderTarget(),l=e.debug,c=l.onShaderError,s=l.checkShaderErrors;let n=!0;try{return l.onShaderError=()=>{n=!1},l.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,a),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(i),l.checkShaderErrors=s,l.onShaderError=c,r.dispose()}}function bn(e=180){const o=Math.PI/180,r=(135-e)*o,i=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(r)*i,Math.sin(46.2*o),-Math.cos(r)*i]}}function Ur(e){return(e.buildings||[]).filter(a=>Number(a.height)>=40).length>=3||!e.buildings?.length?40:50}const yn=new WeakMap;function Lr(e,t,a){let o=yn.get(e);if(o?.key!==t){o?.controller.abort();const i=new AbortController,l=setTimeout(()=>i.abort(),3e4),c=Dr({...a,signal:i.signal}).catch(()=>null).finally(()=>clearTimeout(l));o={key:t,controller:i,pending:c},yn.set(e,o)}const r=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==r||yn.get(e)!==o||(yn.delete(e),o.controller.abort())}}}function Vr({scene:e,skyScene:t,camera:a,renderer:o,w:r,d:i},l,c){const s=o.domElement;let n,f,d,u,h,p=0;function m(S){!s?.dataset||s.dataset.aerial===S||(s.dataset.aerial=S,s.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function v(){++p,Zo(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function x(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=n;n=null,S&&queueMicrotask(S.release)}function M(S,y,j){const{pin:w,offset:b=[0,0],bearing:k=180,data:F}=S;if(!y||!F||!w||S.regional||!Io(globalThis.location)){x();return}if(d===S){m("fallback");return}d=null;const C=[w.latitude,w.longitude,...b].join("/"),D=++p;C!==n?.key&&(g(),n=Lr(s,C,{pin:w,offset:b,bearing:k})),m("loading"),n.pending.then(z=>{if(D===p){try{if(!z||!Io(globalThis.location)){d=S,g(),m("fallback");return}const T={w:r,d:i,bearing:k,offset:b,radius:Ur(F)},U=!S.day||S.day==="now"?bn(k):S.sun;h??=ur(o,z,c,U?.dir?U:bn(k)),U?.dir&&h.uniforms.scanLight.value.set(...U.dir).normalize(),f={layer:Br({ground:l,group:y.group,options:T,atlas:z,detail:h,verify:()=>Tr(o,e,a)}),layout:y};try{const O=Zs({...S,w:r,d:i,level:y.level,atlas:z,renderer:o,sun:U});O&&(O.group.name="site-horizon-belt",e.add(O.group),f.horizon=O)}catch{f.horizon=null}try{f.nature=or({...S,w:r,d:i,level:y.level,atlas:z,renderer:o,sun:U,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0,z),Zo(e,T.radius),(!S.day||S.day==="now")&&j(bn(k)),m("active"),u??=hr({skyScene:t,renderer:o,wake:c}),u.show(bn(k),S).catch(()=>u?.pause())}catch{const T=!!f;x(),d=S,T&&j(S.sun),m("fallback")}c()}})}return{pause:v,show:M,dispose:x}}const an={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},ni={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Or(e,t){const a=new AbortController,{signal:o}=a,r={url:e,texture:null,dispose(){a.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:o}).then(async i=>{if(!i.ok||o.aborted)return;const l=await i.blob();if(o.aborted)return;const c=await createImageBitmap(l,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){c.close();return}const s=new ea(c);s.flipY=!1,s.colorSpace=cn,s.wrapS=ln,s.needsUpdate=!0,r.texture=s}).catch(()=>{}),r}const Zn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Gr(e){return()=>(e=e*16807%2147483647)/2147483647}function Wr(e){const t=Uint8Array.from({length:16384},()=>e()*256),a=new Xt(t,128,128,pi);return a.wrapS=a.wrapT=ln,a.generateMipmaps=!0,a.magFilter=Pt,a.minFilter=Ft,a.needsUpdate=!0,a}const Ui=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function qr({profile:e,weather:t,night:a,season:o,mapped:r,grain:i,haze:l,horizon:c,lightDir:s,join:n}){return new fn({side:mi,depthWrite:!1,toneMapped:!1,uniforms:{grain:i,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:l,horizon:{value:c},night:{value:a},cover:{value:e.clouds},lightDir:{value:s},sky:{value:a?new je(529970):new je(o.sky).lerp(l.value,e.clouds*.83)},autumn:{value:o===an.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ui}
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
      }`})}function Xr(e,t,a,o){const r=e.material,i=e.material=r.clone();return i.blending=Ji,i.blendSrcAlpha=Qi,i.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",i.onBeforeCompile=function(l,c){r.onBeforeCompile.call(this,l,c),l.uniforms.siteJoin=t,l.uniforms.siteGrain=a,l.uniforms.siteSnow={value:o},l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=i.map,e.material=r,i.dispose()}}function Hr({w:e,d:t,h:a,size:o,weather:r,night:i,grain:l,haze:c,time:s}){const n=new lt(new Wt(o*14,o*14),new fn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:l,haze:c,time:s,height:{value:a},size:{value:o},halfSize:{value:new rn(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:i}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Ui}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Kr({size:e,w:t,d:a,h:o,weather:r,random:i,time:l,renderer:c,night:s}){const n=r==="snow",f=n?1:2,d=(c?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=i()-.5,u[v+1]=i(),u[v+2]=i()-.5,n||u.copyWithin(v+3,v,v+3)}const h=new mt;h.setAttribute("position",new Kt(u,3));const p=new fn({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:l,snow:{value:n},night:{value:s},size:{value:e},room:{value:new Ve(t/2+.35,o+.45,a/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new ta(h,p):new na(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,a/2),m.renderOrder=6,m.frustumCulled=!1,m}function $r(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const r=Math.pow(e(),.83)*45,i=e()*2*Math.PI,l=Math.round(48+r*Math.cos(i)),c=Math.round(48+r*Math.sin(i)),s=72+e()*127+c*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([s,s,s,255],((c+n)*96+l+f)*4)}const a=new Xt(t,96,96);return a.generateMipmaps=!0,a.magFilter=Pt,a.minFilter=Ft,a.needsUpdate=!0,a}function Yr({group:e,w:t,d:a,size:o,season:r,random:i,weather:l},c,s){const n=gi.clamp(o*.5,10,19)+6.5,f=r===an.winter;for(const d of[-1,0,1]){const u=new $t;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?a/2:a+n),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const h=(d?a:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new Vt(new io(.64,1,1,6),new Ct({color:6508610}),p*9),g=new Vt(new io(1,1,.085,16),new Ct({color:l==="snow"?14213869:6577746}),p),v=new Vt(new Wt,new Ct({map:s,alphaTest:.43,side:Ht}),p*99),x=new Vt(new Wt(5,5),new fn({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);x.renderOrder=2,u.add(m,g,v,x);const M=new wo,S=new Ve(0,1,0),y=new je,j=(w,b,k,F)=>{const C=k.clone().sub(b);M.position.lerpVectors(b,k,.5),M.scale.set(F,C.length(),F),M.quaternion.setFromUnitVectors(S,C.normalize()),M.updateMatrix(),m.setMatrixAt(w,M.matrix)};for(let w=0;w<p;w++){const b=h*((w+.38+i()*.24)/p-.5),k=i()*3.1,F=3.9+i()*2.7,C=new Ve(b,0,k),D=r.leaves[(w+d+1)%r.leaves.length];M.position.set(b,.043,k),M.rotation.set(0,0,0),M.scale.set(.76,1,.76),M.updateMatrix(),g.setMatrixAt(w,M.matrix),M.position.y=.055,M.rotation.x=-Math.PI/2,M.scale.set(1,1,1),M.updateMatrix(),x.setMatrixAt(w,M.matrix),j(9*w,C,new Ve(b,F*.93,k),F*.018);for(let z=0;z<9;z++){const T=z*2.4+b,U=.45+z*.062,L=F*(f?(1-U)*.29:(1-U)*.41),O=new Ve(b+L*Math.cos(T),F*U,k+L*Math.sin(T));z<8&&j(9*w+z+1,new Ve(b,F*(U-.21),k),O,F*.006);for(let Y=0;Y<11;Y++){M.position.copy(O),M.position.x+=(i()-.5)*1.5,M.position.z+=(i()-.5)*1.5,M.position.y+=i()*.55,M.rotation.set((i()-.5)*2,Y*1.76,i()-.5);const Q=F*(.19+i()*.13)*(f?1.3-U*.84:1);M.scale.set(Q,Q*(f?.75:1),1),M.updateMatrix();const ce=w*99+z*11+Y;v.setMatrixAt(ce,M.matrix),y.setHex(D).multiplyScalar(.69+i()*.46+U*.31),l==="snow"&&y.lerp(new je(15134450),Y%3===0?.47:.12),v.setColorAt(ce,y)}}}}}function Zr({scene:e,skyScene:t,camera:a,renderer:o,w:r,d:i,h:l,sun:c,sunRoof:s}){const n=e.userData.__neoBounds?.topH||l||4,f=Math.max(r,i,n,8),d=t?.children.find(w=>w.isMesh&&w.geometry.type==="SphereGeometry"),u=e.children.find(w=>w.userData.reviewGround),h=u?.material,p=e.children.find(w=>w.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,x=null;function M(){x?.dispose(),x=null}function S(){if(!g)return;const{group:w,sky:b,original:k,lights:F,grain:C,foliage:D}=g;e.remove(w),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:z,color:T,intensity:U}of F)z.color.copy(T),z.intensity=U;w.traverse(z=>{z.isInstancedMesh&&z.dispose(),z.material?.dispose(),z.geometry?.dispose()}),b?.dispose(),C.value.dispose(),D?.dispose(),g=null}function y(w){if(!g)return!1;const{animated:b,original:k,sky:F,sides:C}=g,D=x?.texture,z=D&&F&&!F.uniforms.strip.value;if(F&&(F.uniforms.photo.value=D||k.sky.map,F.uniforms.withPhoto.value=!!k.sky.map,F.uniforms.strip.value=!!D),a){const T=a.position,U=T.x-r/2,L=T.z-i/2,O=Math.hypot(U,T.y-n*.4,L);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(T.y)/(f*5.75))),o&&g.darkMap){const Y=gi.smoothstep(O/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,O-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:Q}of C)Y.visible=T.y>n+9||(Q?Q*U:L)<Math.hypot(U,L)*.25}if(b){const T=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(w)?w:(T-v)/1e3)),v=T}return b||!!z}function j(w){if(S(),!w){x&&queueMicrotask(()=>{g||M()});return}const{weather:b="clear",night:k=!1,mapped:F=!1}=w,C=Object.hasOwn(Zn,b)?Zn[b]:Zn.clear,D=Object.hasOwn(an,w.season)?an[w.season]:an.summer,z=Gr(32873),T=(b==="rain"||b==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,U={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:o?.toneMappingExposure},L=[c,s].filter(Boolean).map(B=>({light:B,color:B.color.clone(),intensity:B.intensity})),O=c?c.position.clone().sub(c.target.position).normalize():new Ve(.5,.8,-.3).normalize(),Y=new $t,Q=[];Y.name="site-atmosphere";const ce={value:Wr(z)},he={value:new je(wi(b,k))},be=he.value.clone();if(!F&&b!=="fog"){const B=k?b==="snow"?6385798:2635592:b==="rain"?5002847:b==="snow"?14017002:9145999;be.lerp(new je(B),.89)}const ke={value:0};!F&&b!=="fog"&&d&&h?.isMeshBasicMaterial&&a&&(U.resetPaving=Xr(u,ke,ce,b==="snow"));const H={size:f,w:r,d:i,h:n,season:D,profile:C,weather:b,night:k,mapped:F,group:Y,renderer:o,random:z,time:m,grain:ce,haze:he,horizon:be,lightDir:O,join:ke},oe=d?qr(H):null,ye=oe&&!k&&!F&&b!=="fog"&&b!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(ni,w.season)?ni[w.season]:null;(x?.url||null)!==ye&&(M(),ye&&(x=Or(ye,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const R=F||ye?null:$r(z),P=w.data?.distantBuildings?.length?b==="clear"?91:104:42;g={original:U,group:Y,sky:oe,mapped:F,darkMap:k&&F,grain:ce,foliage:R,lights:L,sides:Q,join:ke,range:C.range,animated:T,minSpan:b==="fog"?10:F?P:17},d&&(d.material=oe),e.fog=new Zi(be,0,f*C.range),o&&(o.toneMappingExposure=U.exposure*(k?.205:b==="rain"?.73:1)),g.relight=()=>{c&&O.copy(c.position).sub(c.target.position).normalize();for(const{light:B}of L)B.intensity*=k?.52:C.sunlight,B.color.lerp(new je(k?9418736:D.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new je(k?11780828:b==="rain"?7702166:b==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:C.sunlight),R&&Yr(H,Q,R);const K=[];if(k){const B=Math.max(9,Math.min(35,f*.86)),G=new Po(16766639,B*B*3.42,B*3.6,2);G.position.set(r*.72,n*1.45,-B);const J=new Po(9812976,B*B*1.9,B*3.6,2);J.position.set(-B*1.1,n*1.55,i*.91),F&&(G.position.set(r*.76+B*.25,n*1.6,-B*.8),J.position.set(-B*.76,n*1.68,i+B*.63),G.intensity*=1.58,J.intensity*=2.12),K.push(G,J),Y.add(G,J)}F&&(U.resetPaving=pr(e,o,b,k,K)),(b==="rain"||b==="snow")&&Y.add(Hr(H)),(b==="rain"||b==="snow")&&Y.add(Kr(H)),Y.traverse(B=>{B.userData.siteBackdrop=!0,B.userData.__noGtao=!0}),e.add(Y),v=performance.now(),y(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:j,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),M()}}}function Jr(e,t){let a=1/0,o;for(let r=0;r<e.length;r++){const i=e.at(r-1),l=e[r],c=l[0]-i[0],s=l[1]-i[1],n=Math.hypot(c,s);if(n<3)continue;const f=-s/n,d=c/n,u=(i[0]+l[0])/2,h=(i[1]+l[1])/2,p=m=>{m<a&&(a=m,o={a:i,b:l,i:r,x:u,z:h,nx:f,nz:d,width:n})};p(200-Math.min(n,100));for(const[m,g,v,x,M]of t){if(Math.abs(u-m)>80+Math.abs(v)||Math.abs(h-g)>80+Math.abs(x))continue;const S=Math.min(1,Math.max(0,((u-m)*v+(h-g)*x)*M)),y=m+S*v-u,j=g+S*x-h,w=Math.hypot(y,j),b=(f*y+d*j)/w;w<70&&b>.45&&p(w+14*(1-b)-Math.min(20,n)*.28)}}return o}function Qr(e,t){const a=[];for(const o of e){if(o.tunnel||o.bridge||o.roadClass==="path")continue;const r=o.points.map(t);for(let i=1;i<r.length;i++){const[l,c]=r[i-1],s=r[i][0]-l,n=r[i][1]-c,f=s*s+n*n;if(f>.01&&a.push([l,c,s,n,1/f]),a.length>=1200)return a}}return a}const qe=[255,255,255],wn=[32,34,39],oi=[102,46,145],el=[155,203,58],zt=[11,66,130],ht=[255,194,23],tl=[0,109,86],Jn=[203,39,47],nl=[["convenience",/^(?:CU(?![A-Za-z])|씨유)/i,qe,oi,1.05,[[0,.16,oi],[.84,.16,el]],"center"],["convenience",/^(?:GS\s*25|지에스\s*(?:25|이십오))/i,[0,129,194],qe,1.02,[[0,.1,zt],[.87,.13,[0,197,204]]],"left"],["convenience",/^(?:7[ -]?ELEVEN|세븐일레븐)/i,qe,[0,101,73],1.1,[[.07,.26,[239,122,32]],[.37,.26,tl],[.67,.26,Jn]],"plate"],["convenience",/^(?:emart\s*24|이마트\s*24)/i,wn,ht,1,[[.89,.11,ht]],"left"],["convenience",/^(?:MINI\s*STOP|미니스톱)/i,ht,zt,1.08,[[0,.15,zt],[.85,.15,zt]],"center"],["convenience",/^(?:Story\s*Way|스토리웨이)/i,Jn,qe,.96,[],"center"],["cafe",/^(?:메가(?:엠지씨|MGC)?커피|MEGA\s*(?:MGC\s*)?COFFEE)/i,ht,qe,1.1,[],"center"],["cafe",/^(?:이디야(?:커피)?|EDIYA(?: COFFEE)?)/i,zt,qe,1,[],"center"],["cafe",/^(?:컴포즈커피|COMPOSE COFFEE)/i,wn,ht,1,[[.86,.14,ht]],"center"],["cafe",/^(?:스타벅스|STARBUCKS(?: COFFEE)?)/i,[226,209,176],[0,94,69],1.1,[],"center"],["cafe",/^(?:투썸플레이스|A TWOSOME PLACE)/i,[55,55,56],qe,1,[[.88,.12,Jn]],"center"],["restaurant",/^(?:bhc(?:치킨)?|비에이치씨(?:치킨)?)/i,wn,ht,1,[],"left"],["restaurant",/^(?:교촌치킨|KYOCHON(?: CHICKEN)?)/i,wn,qe,1.08,[[.93,.07,ht]],"center"],["restaurant",/^(?:BB\s*·?\s*Q(?:치킨)?|비비큐(?:치킨)?)/i,[45,38,31],[239,195,104],1,[],"center"],["bank",/^우리은행/,[0,138,205],qe,1.15,[],"left"],["bank",/^(?:KB\s*)?국민은행/i,[87,81,76],qe,1.12,[[0,.12,ht]],"left"],["bank",/^신한은행/,[18,75,173],qe,1.15,[],"left"],["bank",/^(?:KEB\s*)?하나은행/i,[0,124,117],qe,1.12,[],"left"],["bank",/^(?:NH\s*)?농협은행/i,[0,128,84],qe,1.12,[],"left"],["pharmacy",/^(?:온누리약국|온누리.*약국)/,qe,zt,1,[[0,.085,zt]],"center"]],ii=e=>"rgb("+e.join(",")+")";function ol(e,t){for(const[a,o,r,i,l,c,s]of nl){if(t!==a&&!(t==="store"&&a==="convenience"))continue;const n=o.exec(e);if(!n)continue;const f=e.slice(n[0].length).trim();if(!(f&&!/(?:점|지사|지행|지부|지점|본부|센터|출장소|영업부|영업소|[)）])$/.test(f)))return{title:n[0],branch:f,board:r,letter:i,height:l,stripes:c,layout:s}}}function il(e,t,a,o){const{title:r,branch:i,board:l,letter:c,stripes:s,layout:n}=t,f=(m,g,v,x,M)=>{e.fillStyle=ii(m),e.fillRect(g,v,x,M)};f(l,0,0,a,o);for(const[m,g,v]of s)f(v,0,o*m,a,o*g);const d=n==="left",u=n==="plate",h=i?.54:u?.79:.84,p=d?a*.08:i?a*.36:a*.5;u&&f(qe,.08*a,0,.84*a,o),e.textAlign=d?"left":"center",e.font="bold "+.68*o+"px sans-serif",e.fillStyle=ii(c),e.fillText(r,p,o*.51,a*h),i&&(e.font="bold "+.34*o+"px sans-serif",e.textAlign="right",e.fillText(i,a*.89,o*.54,a*.245))}function ai(e){return/pharmacy|약국/.test(e)?"#3a1716":/bank|은행/.test(e)?"#2c313c":/hospital|clinic|doctors|dentist|병원|의원/.test(e)?"#173326":/convenience|supermarket|편의점|마트/.test(e)?"#4a5162":/cafe|restaurant|카페|음식/.test(e)?"#3a2614":"#1c2028"}function al({a:e,b:t,nx:a,nz:o,height:r,levels:i,base:l=0,owner:c,shops:s,project:n},f){const d=Math.hypot(t[0]-e[0],t[1]-e[1]),u=r/i;if(!Number.isInteger(i)||i<1||!Number.isFinite(u)||u<1.8||!(d>=1))return;const h=new Map;for(const p of s){const{name:m,kind:g,floor:v=1}=p;if(!Number.isInteger(v)||v<1||v>i||typeof m!="string"||!m.trim())continue;h.has(v)||h.set(v,new Map);let x=1/0;if(n&&p.point?.every(Number.isFinite)){const[M,S]=n(p.point);x=(M-e[0])*o-(S-e[1])*a}h.get(v).set(m,{name:m,kind:g,along:x})}for(const[p,m]of h){const g=p>1,v=.86*d/m.size;let x=0;const M=[...m.values()];n&&M.sort((S,y)=>S.along-y.along||S.name.localeCompare(y.name,"ko"));for(const{name:S,kind:y}of M){const j=g?null:ol(S,y),w=g?Math.min(.95,.32*u):Math.max(.8,Math.min(1.2,j?.height??.28*u)),b=l+(g?(p-.46)*u:Math.min(u-.19-w/2,.81*u)),k=.07+.86*(x+++.5)/m.size;f.push({profile:j,owner:c,name:S,kind:y,glass:g,nx:a,nz:o,y:b,h:w,w:v*.96,x:e[0]+(t[0]-e[0])*k+a*.065,z:e[1]+(t[1]-e[1])*k+o*.065})}}}function sl(e,{profile:t,name:a,kind:o,glass:r,w:i,h:l},c,s,n,f){if(e.save(),e.translate(c,s),e.scale(n/i,f/l),t){il(e,t,i,l),e.restore();return}const d=!r&&/pharmacy|약국/.test(o)&&i>2*l?l:0;r||(e.fillStyle=ai(o),e.fillRect(0,0,i,l),e.fillStyle="#ffffff25",e.fillRect(0,0,i,.06*l),d&&(e.fillStyle="#f6f5f2",e.fillRect(0,0,d,l),e.font="bold "+.75*l+"px sans-serif",e.fillStyle=ai(o),e.fillText("약",d/2,l/2)));const u=(i-d)*.89,h=(i+d)/2;e.font="bold "+.68*l+"px sans-serif",e.fillStyle="#ffffff",r&&(e.lineWidth=l*.075,e.strokeStyle="#14171d",e.lineJoin="round",e.strokeText(a,h,l/2,u)),e.fillText(a,h,l/2,u),e.restore()}const Mn=()=>{};function rl(e,t){if(!globalThis.document||!t?.length)return Mn;const a=[];for(const M of t)M.shops?.length&&al(M,a);if(!a.length)return Mn;const o=document.createElement("canvas"),r=Math.ceil(Math.sqrt(a.length/6)),i=Math.ceil(a.length/r),l=Math.min(768,Math.floor(2048/r)),c=Math.min(128,Math.floor(2048/i));if(c<10)return Mn;o.width=r*l,o.height=i*c;const s=o.getContext("2d");if(!s)return Mn;s.textAlign="center",s.textBaseline="middle";const n=[],f=[],d=[];a.forEach((M,S)=>{const{x:y,y:j,z:w,nx:b,nz:k,w:F,h:C}=M,D=S%r*l+3,z=Math.floor(S/r)*c+3;sl(s,M,D,z,l-6,c-6);for(const[U,L]of[[0,0],[1,0],[1,1],[0,1]]){const O=(U-.5)*F;n.push(y+k*O,j+(L-.5)*C,w-b*O),f.push((D+(e.scale.x<0?1-U:U)*(l-6))/o.width,1-(z+(1-L)*(c-6))/o.height)}const T=S*4;d.push(T,T+1,T+2,T,T+2,T+3)});const u=new mt;u.setAttribute("position",new Oe(n,3)),u.setAttribute("uv",new Oe(f,2)),u.setIndex(d);const h=new Tn(o);h.colorSpace=cn,h.anisotropy=4;const p=new yo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),m=new lt(u,p);m.name="지도 상호 · 간판과 유리 글자",m.userData.siteBackdrop=m.userData.__noGtao=!0,e.add(m);let g=!1;function v(){if(g)return;let M=0;const S=u.index;for(let y=0;y<a.length;y++)a[y].owner?.mesh?.visible!==!1&&(S.array.set(d.slice(y*6,y*6+6),M),M+=6);S.needsUpdate=!0,u.setDrawRange(0,M),m.visible=M>0}v();function x(){g||(g=!0,e.remove(m),u.dispose(),p.dispose(),h.dispose())}return x.sync=v,x}function ll(e,t,a){if(e.length!==4||![3,4,5].includes(t))return null;const o=(l,c)=>Math.hypot(l[0]-c[0],l[1]-c[1]),r=e.map((l,c)=>o(l,e[(c+1)%4]));if(Math.min(...r)<3)return null;for(let l=0;l<4;l++){const[c,s]=e[l],n=e[(l+1)%4],f=e[(l+3)%4];if(Math.abs((n[0]-c)*(f[0]-c)+(n[1]-s)*(f[1]-s))>.08*r[l]*r[(l+3)%4])return null}const i=r[0]<r[1]?0:1;return{i,rise:Math.min(t===3?1.65:2.8,a*.28,r[i]*(t===3?.21:.075))}}function si(e,t,a){let o=!1;for(let r=0,i=e.length-1;r<e.length;i=r++){const[l,c]=e[r],[s,n]=e[i];c>a!=n>a&&t<(s-l)*(a-c)/(n-c)+l&&(o=!o)}return o}function cl({points:e,holes:t=[]},a){let o=1/0,r=-1/0,i=1/0,l=-1/0;for(const[d,u]of e)o=Math.min(o,d),r=Math.max(r,d),i=Math.min(i,u),l=Math.max(l,u);let c=0,s=0,n=0,f=0;for(let d=1;d<8;d++)for(let u=1;u<8;u++){const h=o+(r-o)*d/8,p=i+(l-i)*u/8;if(!si(e,h,p)||t.some(M=>si(M,h,p)))continue;const m=a(h,p);if(!m)continue;const[g,v,x]=m;Math.max(g,v,x)<38||v>g*1.2&&v>x*1.2||(s+=g,n+=v,f+=x,c++)}return c<5?null:new je().setRGB(s/(255*c),n/(255*c),f/(255*c),"srgb")}function ri({texture:e,west:t,east:a,north:o,south:r}){const i=document.createElement("canvas");i.width=i.height=512;const l=i.getContext("2d",{willReadFrequently:!0});l.drawImage(e.image,0,0,512,512);const c=l.getImageData(0,0,512,512).data;return i.width=i.height=0,(s,n)=>{const f=Math.floor((s-t)*512/(a-t)),d=Math.floor((o-n)*512/(o-r)),u=(f+d*512)*4;return f>=0&&f<512&&d>=0&&d<512&&c[u+3]===255?c.subarray(u,u+3):null}}function fl(e,t){let a;if(t)try{const o=ri(t.near),r=ri(t.far);a=(i,l)=>o(i,l)??r(i,l)}catch{return}for(const o of e){if(o.far)continue;const r=o.mesh.geometry.attributes.color;for(const i of o.parts){if(!i.roof)continue;const{block:l,end:c,original:s}=i.roof,n=a&&cl(l,a),f=n?s.clone().lerp(n,.87):s;for(let d=i.start;d<c;d++)r.setXYZ(d,f.r,f.g,f.b)}r.needsUpdate=!0}}function ul(e,t,a,o,r,i,l){const c=r-a,s=l-o;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=c*p-s*h;if(Math.abs(m)>1e-8){const g=((n-a)*p-(f-o)*h)/m;if(g>0&&g<1&&1.2+g*(i-1.2)<t+.25){const v=((n-a)*s-(f-o)*c)/m;if(v>=0&&v<=1)return!0}}n=d,f=u}return!1}function li({mesh:e,parts:t},a,o,r,i,l){let c=!1,s=0;for(const u of t){const h=l||!a.some(([p,m])=>u.rings.some(g=>ul(g,u.H,p,m,o,r,i)));h&&s++,u.mesh.visible!==h&&(u.mesh.visible=h,c=!0)}if(!c)return!1;if(e.visible=s>0,!s)return!0;const n=e.geometry;if(s===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new Kt(h,1).setUsage(oa))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const ci=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function dl(e){const t=new Map,a=[];function o(r,i,l){const c=r,s=i==="ipark2021";if(t.has(c))return t.get(c);const n=document.createElement("canvas"),f=i==="raemian2021"?384:128;n.width=s?f:512,n.height=s?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),s&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const h=new Tn(n);h.colorSpace=cn,h.anisotropy=4;const p=new yo({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,p),ci.has(i)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=i==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,x=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-x/2,v,x),s){const M=l?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>M,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+M)},p.needsUpdate=!0}p.userData.mark=i,h.needsUpdate=!0,e?.()},m.src=ci.get(i),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(r,i,l,c,s,n,f,d,u){if(!globalThis.document||!l)return;const h=Math.hypot(n,f);if(Rn(h)<6)return;const p=u?.mark,m=o(l,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,x=d*(u?.signHeight??.78),M=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-x-.55)*2/g);if(M<=0)return;const S=new lt(new Wt(M,M*g),m);S.name="단지 외벽 · "+l,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+n*v-f*.07/h,x+(i.base||0),s+f*v+n*.07/h),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,a.push({owner:i,mesh:S}),r.add(S)},show(r){for(const{mesh:i,owner:l}of a)i.visible=l.mesh.visible;for(const i of t.values())i.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const st=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6,civic:7});function hl(e,t,{kind:a,levels:o,hall:r}){const i=st,l=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return i.apartment;if(e.industrial===!0)return l==="warehouse"?i.warehouse:l==="factory"?i.factory:r>=32&&o===1?i.warehouse:i.factory;if(["school","university","civic","government","public"].includes(l))return i.civic;if(l==="apartments")return i.apartment;if(l==="house"||l==="detached"||l==="terrace")return i.house;if(l==="retail"||l==="supermarket"||l==="commercial")return i.shop;if(e.residential)return o>=5||t>=16?i.apartment:i.house;if(e.industrial!==!1){if(l==="warehouse")return i.warehouse;if(l==="factory"||l==="industrial")return i.factory;if(r>0&&o===1)return r>=32?i.warehouse:i.factory}return!e.size&&t>=6&&t<=20&&o>=2&&o<=5&&a!==5?i.shop:i.other}const pl=900,kn=.72,fi=12;function ml(e){const t=e.length,a=e.map(([c,s],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-c,d-s);return{x:c,z:s,l:u,dx:(f-c)/u,dz:(d-s)/u}});let o=1/0,r=1;const i=[];for(let c=0;c<t;c++){const s=a.at(c-1),n=a[c],f=1+s.dx*n.dx+s.dz*n.dz;if(f<.22)return null;const d=(s.dz+n.dz)/f,u=-(s.dx+n.dx)/f;r=Math.max(r,Math.hypot(d,u)),i.push([d,u]);for(const h of a){if(h===s||h===n)continue;const p=n.x-h.x,m=n.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));o=Math.min(o,Math.hypot(p-g*h.dx,m-g*h.dz))}}const l=Math.min(.26,.41*o/r);return l>=.075?{edges:a,inner:i.map(([c,s],n)=>[a[n].x+l*c,a[n].z+l*s])}:null}function gl(e){const t=e.reduce((l,c)=>l+c.x,0)/e.length,a=e.reduce((l,c)=>l+c.z,0)/e.length;let o=null,r=-1/0;function i(l,c){let s=!1,n=1/0;for(const d of e){const u=l-d.x,h=c-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<h*d.dx/d.dz&&(s=!s)}const f=Math.min(n,6)-.06*Math.hypot(l-t,c-a);s&&n>4.16&&f>r+1e-6&&(r=f,o=[l,c])}i(t,a);for(const l of e)l.l>7&&i(l.x+l.dx*l.l/2+l.dz*4.6,l.z+l.dz*l.l/2-l.dx*4.6);return o}function vl({ring:e,H:t,U:a,V:o,shell:r,roof:i,quad:l,budget:c}){const s=e.length,n=2*s;if(s>36||n>c)return null;const f=ml(e);if(!f)return null;const{inner:d,edges:u}=f,h=i.clone().multiplyScalar(.52),p=r.clone().multiplyScalar(1.09),m=([b,k])=>{const F=b-e[0][0],C=k-e[0][1];return[b,t+kn,k,(F*a+C*o)/4,(-F*o+C*a)/4,-1]},g=([b,k],F)=>[b,t+F,k];for(let b=0,k=s-1;b<s;k=b++)l(m(e[k]),m(e[b]),m(d[b]),m(d[k]),p),l(g(d[b],0),g(d[k],0),g(d[k],kn),g(d[b],kn),h);const v={rise:kn,quads:n};if(t<24||c-n<fi)return v;const x=gl(u);if(!x)return v;const M=(b,k,F,C=!1)=>[x[0]+b*a-k*o,t+F,x[1]+b*o+k*a,b/3,k/3,C?-1:0],S=(b,k,F=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,D])=>M(C*(2.45+k),D*(1.65+k),b,F)),y=S(.035,0),j=S(1.93,0),w=S(2.12,.09);l(...S(.035,.29),h);for(let b=0,k=3;b<4;k=b++)l(y[k],y[b],j[b],j[k],r),l(j[k],j[b],w[b],w[k],h);l(...S(2.12,.09,!0),p);for(const b of[-1.68,1.68])l(M(-1.5,b,.93),M(-.1,b,.93),M(-.1,b,1.52),M(-1.5,b,1.52),h);return v.quads+=fi,v}const xl=new Set(["primary","secondary","tertiary"]),bl=new Set(["minor","residential","unclassified","service"]),Li=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Nn=e=>!!e&&e!=="no"&&e!=="0",Vi=e=>Nn(e.bridge)||Nn(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function yl(e){const t=xl.has(e.roadClass);return(t||bl.has(e.roadClass))&&!Nn(e.ramp)&&!Nn(e.motorroad)&&!Vi(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function wl(e,t){const a=e?.points;if(![1,2,3].includes(e?.kind)||Vi(e)||!Array.isArray(a)||a.length<2||a.length>48||!a.every(Li))return;const o=a.map(t),[r,i]=o[0],[l,c]=o.at(-1),s=Math.hypot(l-r,c-i);if(!Number.isFinite(s)||s<2||s>74)return;const n=(l-r)/s,f=(c-i)/s;let d=0;for(const[u,h]of o){const p=(u-r)*n+(h-i)*f;if(p<d-.06||Math.abs((u-r)*f-(h-i)*n)>.62)return;d=p}return{x:r,z:i,dx:n,dz:f,length:s,kind:e.kind,half:e.kind===3?2.5:1.7}}function Ml(e,t){const a=[];for(const o of e.roads){if(!o||!yl(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(a.length+o.points.length>6144)return[];if(!o.points.every(Li))continue;const r=o.points.map(t),i=o.width/2,l=Ai(r,i+.45),c=[];let s=0;for(let n=1;n<r.length;n++){const[f,d]=r[n-1],[u,h]=r[n],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:s,r:i,line:o,edges:c,p:l[n-1],q:l[n]};c.push(v),a.push(v),s+=p}}return a}function kl(e,t){const a=[];for(const o of t){const r=o.dz*e.dx-o.dx*e.dz;if(Math.abs(r)<.86)continue;const i=e.x-o.x,l=e.z-o.z,c=(l*e.dx-i*e.dz)/r;if(c<-.001||c>o.len+.001)continue;const s=(l*o.dx-i*o.dz)/r,n=s*Math.abs(r),f=(e.length-s)*Math.abs(r);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(c,o.len));if(a.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(a.length>=4)return[];const u=o.r-.42,h=-Math.min(u,(r>0?n:f)-.12),p=Math.min(u,(r>0?f:n)-.12);p-h<2||a.push({e:o,at:d,s,lo:h,hi:p,skew:(o.dx*e.dx+o.dz*e.dz)/r})}return a.sort((o,r)=>o.s-r.s),a.some((o,r)=>r&&o.s-a[r-1].s<o.e.r+a[r-1].e.r-.1)?[]:a}function Sl(e,{e:t,at:a,lo:o,hi:r,skew:i},l,c,s){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((r-o)/.92)),u=(r-o)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const x=o+v*u+h,M=o+(v+1)*u-h,S=a+(x+M)*i*.5,y=e.kind===1?(M-x)*i*.5:0;for(const[j,w]of f){const b=S+j,k=S+w,F=b-Math.abs(y),C=k+Math.abs(y);if(m=Math.min(m,F),g=Math.max(g,C),F<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const D of t.edges){if(D.start>=C)break;if(D.start+D.len<=F)continue;if(D.dx*t.dx+D.dz*t.dz<.955||p.length>=s)return;const z=(U,L)=>{const O=Math.min(1,Math.max(0,(U-D.start)/D.len)),Y=(D.p?.[0]??D.dz)*(1-O)+(D.q?.[0]??D.dz)*O,Q=(D.p?.[1]??-D.dx)*(1-O)+(D.q?.[1]??-D.dx)*O;return[D.x+D.dx*D.len*O+L*Y,.132,D.z+D.dz*D.len*O+L*Q]},T=[z(b+y,M),z(b-y,x),z(k-y,x),z(k+y,M)];if(![0,2].some(U=>T.every(L=>L[U]>(U===0?l:c)/2+.35)||T.every(L=>L[U]<-(U===0?l:c)/2-.35)))return;p.push(T)}}}return p.length?{pieces:p,start:m,end:g}:null}function zl(e,t,a,o,r=new Map,i){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const l=Ml(e,t);if(!l.length)return[];const c=globalThis.window?.__neoMemTier?176:416,s=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>wl(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=l.length)<0||s.length>=c)break;if(!ao([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],a/2+.35,o/2+.35))for(const h of kl(u,l)){const p=h.e.line,m=n.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Sl(u,h,a,o,c-s.length);!g||m.some(([v,x])=>v<g.end+.1&&x>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(p,m),i&&ss(i,u,h),s.push(...g.pieces))}}for(const[u,h]of n)r.set(u,[...r.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return s}const jl=new je(5398890),Cl=new je(12502728),Qn=new je(3752776),Sn=.12,Lt=.24,zn=.31;function Al(e,t,a,o,r,i=jl){const l=[];for(const[u,h]of e){const p=l.at(-1);if(!p){l.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],l.push({x:u,z:h,along:p.along+v}))}if(l.length<2)return;const c=l.at(-1).along,s=Math.min(1.5,c/3),n=[],f=[],d=t+.45;for(let u=0;u<l.length;u++){const h=l[u],p=l[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}r.push({pts:n.concat(f.reverse()),H:Lt});for(let u=1;u<l.length;u++){const h=l[u-1],p=l[u],m=p.along-h.along,g=(x,M,S,y=0,j=0)=>{const w=(x-h.along)/m,b=Math.max(0,Math.min(1,x/s,(c-x)/s));return[h.x+(p.x-h.x)*w+M*(h.nx+(p.nx-h.nx)*w),S===0?0:Sn+(S-Sn)*b,h.z+(p.z-h.z)*w+M*(h.nz+(p.nz-h.nz)*w),M,x,y,j]},v=x=>o(g(x,-d,Sn),g(x,d,Sn),g(x,d,0),g(x,-d,0),Qn);u===1&&v(0),u===l.length-1&&v(c);for(const[x,M,S]of Ci(a,h.along,m)){let y=h.along+x*m;const j=h.along+M*m;for(const w of[s,c-s,j])if(!(w<=y||w>j)){o(g(y,t,Lt,t,S),g(y,-t,Lt,t,S),g(w,-t,Lt,t,S),g(w,t,Lt,t,S),i);for(const b of[-1,1]){const k=(F,C,D,z,T)=>o(g(y,F*b,C),g(w,F*b,C),g(w,D*b,z),g(y,D*b,z),T);k(t,Lt,t+.12,zn,Qn),k(t+.12,zn,d,zn,Cl),k(d,zn,d,0,Qn)}y=w}}}}const Fl=`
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
`;function Pl(){const e=new Ct({side:Ht}),t={value:0},a={value:0};return e.customProgramCacheKey=()=>"site-street-edge-5",e.userData.weather=o=>{t.value=+(o==="rain"),a.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:a}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Fl)},e}function _l(e,t,a){if(!e.length)return null;const o=[],r=[];let i=0,l=0;function c(u,h,p){for(const m of[u,h,p])o.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function s(u,h,p,m){c(u,h,p),c(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,height:g,residential:v,dropA:x,dropB:M,side:S,normalA:y,normalB:j,bands:w,backLimit:b}of e){let be=function(P,K,B,G,J,re){const ie=E=>[[-B,G],[-B,J],[B,J],[B,G]].map(([q,V])=>{const se=he(E,q,V);return se[6]=re,se}),N=ie(P),te=ie(K);for(let E=0;E<4;E++){const q=(E+1)%4;s(N[E],N[q],te[q],te[E])}s(...N),s(...te.reverse())},R=function(P){O?O!==2&&s(...P):(s(P[0],P[1],P[3],P[6]),c(P[1],P[2],P[3]),s(P[3],P[4],P[5],P[6]))};const[k,F]=t(u),[C,D]=t(h),z=Math.hypot(C-k,D-F),T=(C-k)/z,U=(D-F)/z,L=p*.5,O={walk:0,wall:1,fence:2,hedge:3,block:4,retaining:4,guardrail:7}[m],Y=P=>{if(!P)return[-U,T];const K=t(P);return[K[0]-n[0],K[1]-n[1]]},Q=Y(y),ce=Y(j),he=(P,K,B)=>{const G=P/z,J=Q[0]*(1-G)+ce[0]*G,re=Q[1]*(1-G)+ce[1]*G;return[k+T*P+J*K,B,F+U*P+re*K,P,O?B:K*S,L,O]};if(O?l+=z:i+=z,m==="guardrail"){be(0,z,.06,.45,.77,7);for(let P=.15;P<z;P+=3)be(P-.065,P+.065,.055,0,.83,7);continue}if(m==="block"||m==="retaining"){const P=m==="block"?1.18:1.8;be(0,z,.105,0,P,4),be(0,z,.12,P,P+.06,6);continue}if(v){const P=m==="hedge",K=g!=null?g-.085:P?1.1:m==="wall"?1.44:1.03;if(be(0,z,P?.23:.135,0,K,4),be(0,z,P?.27:.175,K,K+.085,6),g==null&&z>=.5){const B=Math.max(1,Math.round((z-.5)/4.2));for(let G=0;G<=B;G++){const J=.25+(z-.5)*G/B;if(G&&z<1.05)break;be(J-.206,J+.206,.206,0,K+.24,5),be(J-.245,J+.245,.245,K+.24,K+.34,6)}}if(!P)continue}const ke=w?.length?cs(w,z):null,H=P=>{const K=m==="hedge",B=m==="fence",G=Math.min(1,x?P:1,M?z-P:1);if(!O){const te=ke?.depth(P)??0,E=b??L,q=Math.min(G,1-te),V=.126+.144*q,se=[he(P,(-L-.15)*S,.06),he(P,(-L-.15)*S,V-.022),he(P,(-L-.127)*S,V),he(P,(-L-.025)*S,V),he(P,-L*S,.126+.124*q),he(P,E*S,.126+.124*G),he(P,E*S,.06)];if(te)for(const A of se)A[6]=-te;return se}const J=K?(v?1.49:.94)+.055*Math.sin((k+F+P)*1.7):g??1.31,re=K?(v?.22:L)*(.81+.07*Math.sin(k+3*P+F)):L;if(B)return[he(P,0,0),he(P,0,J)];const ie=v?1.185:0,N=v?.2:L;return[he(P,-N,ie),he(P,-re,J),he(P,re,J),he(P,N,ie)]},oe=[0];if(m==="hedge")for(let P=1.6;P<z-.25;P+=1.6)oe.push(P);if(!O){const P=Math.min(1,z/2);x&&oe.push(P),M&&z-P>oe.at(-1)&&oe.push(z-P)}if(ke){oe.push(...ke.rows),oe.sort((P,K)=>P-K);for(let P=oe.length-1;P>0;P--)oe[P]-oe[P-1]<.001&&oe.splice(P,1)}oe.push(z);let ye=H(0);y||R(ye);for(const P of oe.slice(1)){const K=H(P);for(let B=1;B<K.length;B++)s(ye[B-1],ye[B],K[B],K[B-1]);ye=K}j||R(ye)}const f=new mt;f.setAttribute("position",new Oe(o,3)),f.setAttribute("edge",new Oe(r,4)),a?xo(f,a):f.computeVertexNormals();const d=new lt(f,Pl());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:i,boundaryMetres:l}),d.receiveShadow=!0,d}const yt=.06,ui={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Dl={beach:yt+.001,estate:yt-.02,field:yt-.002,grass:yt,park:yt+.002,wood:yt+.004,water:yt+.006};function Bn([e,t],a){let o=!1;for(let r=0,i=a.length-1;r<a.length;i=r++){const[l,c]=a[i],[s,n]=a[r];c>t!=n>t&&e<l+(s-l)*(t-c)/(n-c)&&(o=!o)}return o}function Ot([e,t],a,o,r=!0){for(let i=r?0:1,l=r?a.length-1:0;i<a.length;l=i++){const[c,s]=a[l],n=a[i][0]-c,f=a[i][1]-s,d=Math.max(0,Math.min(1,((e-c)*n+(t-s)*f)/(n*n+f*f||1)));if((e-c-n*d)**2+(t-s-f*d)**2<o*o)return!0}return!1}function eo(e,{points:t,holes:a},o){return Ot(e,t,o)||Bn(e,t)&&!a?.some(r=>r?.length>=3&&Bn(e,r)&&!Ot(e,r,o))}function to(e,t,a,o,r,i){if(!a.length)return;const l=new mt;l.setAttribute("position",new Oe(a,3)),l.setAttribute("color",new Oe(o,3)),l.computeVertexNormals();const c=new hi({vertexColors:!0,roughness:r,side:Ht}),s=new lt(l,c);s.name=t,s.userData.siteBackdrop=s.userData.__noGtao=!0,s.receiveShadow=!0,e.add(s)}function El(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const a=t.map(r=>un(r,i=>i,2048)?.rings).filter(Boolean);if(a.length<2||a.flat(2).length>4096)return t;const o=r=>Math.round(r*1e6)/1e6;try{return vi.union(...a.map(r=>r.map(i=>i.map(([l,c])=>[o(l),o(c)])))).map(([r,...i])=>({kind:"park",points:r,holes:i}))}catch{return t}}function Il(e,t,a,o){const{rings:r}=e;if(!So(r[0],a,o,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const i=a/2+.4,l=o/2+.4;try{return vi.difference(r,[[[-i,-l],[i,-l],[i,l],[-i,l]]]).map(([s,...n])=>un({points:s,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const wt=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Rl(e,t){const a=e.points.map(c=>c[0]),o=e.points.map(c=>c[1]),r=Math.max(...a),i=Math.max(...o),l=[];for(let c=Math.floor(Math.min(...a)/9)*9;c<=r;c+=9)for(let s=Math.floor(Math.min(...o)/9)*9;s<=i;s+=9){const n=c*487+s,f=[c+wt(n)*4-2,s+wt(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?l.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*l.sort((c,s)=>wt(c.seed+31)-wt(s.seed+31));else if(e.kind==="estate"){for(const c of l)c.rank=Math.sqrt(c.d)+wt(c.seed+15)*83;yield*l.sort((c,s)=>c.rank-s.rank)}else yield*l.sort((c,s)=>c.d-s.d)}function Nl({data:e,edges:t=[],bearing:a=0,offset:o=[0,0],w:r,d:i,shore:l,level:c,continuous:s=!1}){const n=new $t;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=H=>At(H,a,o),d=[],u=[],h=[],p=[],m=[],g=[],v=[],x=[],M=[],S=[],y=a*Math.PI/180,j=Math.cos(y),w=Math.sin(y),b=[],k=(e.full?.land||e.land||[]).filter(H=>H.kind==="water"&&H.points?.length),F=El(e.land||[]).sort((H,oe)=>Ne(H,o,!0)-Ne(oe,o,!0)),C=(e.estates||[]).filter(H=>H.points.length<=512).sort((H,oe)=>Ne(H,o,!0)-Ne(oe,o,!0)).slice(0,20).map(H=>({...H,kind:"estate"}));for(const H of[...F,...(e.land||[]).filter(oe=>oe.kind!=="park"),...C]){if(l&&H.kind==="beach"||!Object.hasOwn(ui,H.kind)||!H.points?.length)continue;const oe=un(H,f,2048);if(!oe)continue;const ye=H.kind==="water"&&H.ocean===!0,R=Il(oe,ye?"ocean":H.kind,r,i);if(ye&&g.push(H),s&&H.kind==="wood"&&e.coverGrid?.some(G=>H.points.every(([J,re])=>J>=G.west-.01&&J<=G.east+.01&&re>=G.south-.01&&re<=G.north+.01))){R.length&&b.push(H);continue}if(!R.length)continue;const P=H.kind==="water",K=new je(ui[H.kind]),B=Dl[H.kind];for(const{rings:G,faces:J}of R){const re=G.flat();for(const[ie,N,te]of J)for(const E of[ie,te,N]){const[q,V]=re[E];if(ye){p.push(q,B,V),m.push(o[0]-j*q-w*V,o[1]+w*q-j*V);continue}if(H.kind==="beach"){u.push(q,B,V),h.push(K.r,K.g,K.b);continue}P||d.push(o[0]-j*q-w*V,o[1]+w*q-j*V,H.kind==="estate"?-1:H.kind==="field"?2:H.kind==="wood"?1:0),(P?M:v).push(q,B,V),(P?S:x).push(K.r,K.g,K.b)}}(H.kind==="wood"||H.kind==="park"||H.kind==="estate")&&b.push(H)}const D=()=>{to(n,"지도 녹지",v,x,.96);const H=n.getObjectByName("지도 녹지");return H&&H.geometry.setAttribute("cover",new Oe(d,3)),Ei(n,H)};if(to(n,"지도 수면",M,S,.34),u.length){to(n,"지도 해변",u,h,1);const H=n.children.at(-1).material;H.onBeforeCompile=oe=>{oe.vertexShader=`varying vec2 sandPoint;
`+oe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),oe.fragmentShader=`varying vec2 sandPoint;
`+oe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const H=new mt;H.setAttribute("position",new Oe(p,3)),H.setAttribute("uv",new Oe(m,2));const oe=new lt(H,Ca(n,g,l));oe.name="지도 바다 · 해안선",oe.userData.siteBackdrop=oe.userData.__noGtao=!0,n.add(oe)}if(!b.length)return D(),n;const z=new Set,T=ho(),U=ho(),L=e.full||e,O=t.map(H=>({points:[H.a,H.b],radius:H.width/2})),Y=(e.buildings||[]).filter(H=>H.residential&&H.sign&&H.height>=18),Q=[...L.buildings||[],...e.extra||[]],ce=(L.land||[]).filter(H=>H.points?.length);let he=0,be=b.filter(H=>H.kind==="wood").length;for(const H of b){const oe=H.kind==="estate",ye=H.kind==="park",R=ye?48:96;let P=R;if(H.kind==="wood"&&(P=z.size+Math.ceil((R-z.size)/be),be--),!(z.size>=P))for(const{p:K,seed:B}of Rl(H,o)){if(z.size>=P)break;const G=ye?1.68+wt(B+2)*1.2:oe?1.72+wt(B+2)*1.28:1.8+wt(B+2)*1.55;if(oe){if(he>=48)break;if(!Y.some(ie=>{const N=Ne(ie,K,!0);return N>16&&N<361})||ce.some(ie=>eo(K,ie,G)))continue}if(z.has(B)||!Bn(K,H.points)||Ot(K,H.points,G)||H.holes?.some(ie=>Bn(K,ie)||Ot(K,ie,G))||k.some(ie=>eo(K,ie,G))||Q.some(ie=>eo(K,ie,G))||O.some(ie=>Ot(K,ie.points,ie.radius+(oe?G:.4),!1))||L.roads?.some(ie=>Ot(K,ie.points,G+(ie.width||5)/2+.5,!1)))continue;const[J,re]=f(K);if(!(Math.abs(J)<r/2+G+1&&Math.abs(re)<i/2+G+1)){if(z.add(B),oe){he++;const[ie,N]=K,te=(E,q)=>{const V=ie+q*G*Math.cos(E),se=N+q*G*Math.sin(E),[A,I]=f([V,se]);v.push(A,yt-.008,I),x.push(.14,.21,.075),d.push(V,se,-2-q)};for(let E=0;E<10;E++)te(0,0),te((E+1)*Math.PI/5,1),te(E*Math.PI/5,1)}po(ye||s&&!oe?T:U,J,re,G,B,a*Math.PI/180,H.kind==="wood",c?.(J,re)??0)}}}const ke=D();return mo(n,"공원 조경 · 위치 추정",T,ke),mo(n,"수림 표현 · 위치 추정",U,ke),n}function Bl({data:e,bearing:t=180,offset:a=[0,0],w:o,d:r,terrain:i,connected:l=!1,wake:c}){const s=Qs({terrain:i,data:e,bearing:t,offset:a,w:o,d:r,connected:l}),n=new $t;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,r/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>At(E,t,a),p=Us(),m=[],g=dl(c);let v=!1,x=!1;const M=[];function S(){if(g.show(v),x)for(const E of M)E.visible=!1}const y=s?.connected?Aa(e,i):null,{visual:j,junctions:w}=uo(e),b=new Map,k=zl(j,h,o,r,w,b),F=ji(j,h,o,r,a,b),C=Nl({data:j,edges:F,bearing:t,offset:a,w:o,d:r,shore:y,level:s,continuous:!!s?.connected});if(n.add(C),s)for(const E of C.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&xo(E.geometry,s);const D=new Map,z=[],T=new Map;function U(E){return D.has(E)||D.set(E,{pos:[],rgb:[],attr:[]}),D.get(E)}function L(E,q,V,se,A){for(const I of[q,V,se])E.pos.push(I[0],I[1],I[2]),E.attr.push(I[3]||0,I[4]||0,I[5]||0,I[6]||0);for(let I=0;I<3;I++)E.rgb.push(A.r,A.g,A.b)}function O(E,q,V,se,A,I){L(E,q,V,se,I),L(E,se,A,q,I)}let Y=pl,Q=0,ce=0,he=0,be=0,ke=0;const H=e.extra?[...e.buildings,...e.extra]:e.buildings,oe=aa(H,e.shops),ye=Qr(e.roads||[],h),R=[],P=s?.connected?e.distantBuildings:null;let K=0;for(let E=0;E<H.length+(P?.length||0);E++){const q=E>=H.length,V=q?P[E-H.length]:H[E],se=un(V,h);if(!se)continue;const{rings:A,faces:I}=se;if(So(A[0],o,r,A.slice(1))){!q&&!V.size&&he++;continue}const Z=A[0].reduce(([de,ue],[we,ve])=>[de+we,ue+ve],[0,0]),ee=oe.get(V),$=ee?.length&&!V.residential&&!V.industrial,ae=V.estimated&&!V.explicitHeight&&!V.registryHeight&&V.floors&&V.height===V.floors*3,xe=V.building==="house"?2.8:$||V.building==="retail"?3.5:3,X=V.industrial&&V.floors===1&&V.estimated&&!V.registryHeight&&!V.explicitHeight?Math.max(6,V.height):ae?xe*V.floors:Math.min(q?650:400,Math.max(2,Number(V.height)||7)),le=U(q?"skyline":Math.round(Math.atan2(Z[0],Z[1])*12/Math.PI)),Me=s?s(Z[0]/A[0].length,Z[1]/A[0].length):0,me={mesh:{visible:!0},start:le.pos.length/3,rings:A,H:X+Me,base:Me};(le.parts??=[]).push(me),q||T.set(V,me);const{kind:ze,seed:Ie,pitch:Ae,levels:Ce,ux:Ge,uy:Ue,shell:Ee,roof:$e,accent:Re,design:Ye,hall:Xe}=Ns(V.points,X,V);me.use=$?st.shop:hl(V,X,{kind:ze,levels:Ce,hall:Xe});const ct=q?null:Jr(A[0],ye);ee&&ct&&!V.industrial&&!V.residential&&R.push({...ct,project:h,base:Me,height:X-.23,levels:Ce,shops:ee,owner:me});const We=new je(Ee),Qe=new je($e),ft=We.clone().multiplyScalar(.68),gt=A.flat(),He=-Ge*d+Ue*u,ut=-Ge*u-Ue*d,Mt=de=>{const[ue,we]=gt[de],ve=ue-gt[0][0],Fe=we-gt[0][1];return[ue,X,we,(ve*He+Fe*ut)/(ze===4?.72:3.6),(-ve*ut+Fe*He)/5,ze===4?-2:-1,Ie]},Yt=V.estimated!==!1,W=(V.industrial||V.building||s?.connected&&Xe>0)&&!q&&!V.size&&!V.registryHeight&&!V.explicitHeight&&Yt&&A.length===1&&Ce<=2&&ll(gt,me.use,X);if(W){const[de,ue,we,ve]=[0,1,2,3].map(Le=>Mt((Le+W.i)%4)),Fe=(Le,vt)=>Le.map((_t,Ze)=>Ze===1?X+W.rise:(_t+vt[Ze])/2),_e=Fe(de,ue),De=Fe(we,ve);O(le,de,_e,De,ve,Qe),O(le,_e,ue,we,De,Qe),me.H+=W.rise,me.roof={block:V,end:le.pos.length/3,original:Qe};const Se=Le=>Le.slice(0,3);L(le,Se(de),Se(ue),Se(_e),We),L(le,Se(we),Se(ve),Se(De),We)}else{for(const[de,ue,we]of I)L(le,Mt(de),Mt(we),Mt(ue),Qe);!q&&!V.size&&(me.roof={block:V,end:le.pos.length/3,original:Qe})}const ne=!q&&V.residential&&X>=18&&A.length===1&&Y>0&&vl({ring:A[0],H:X,U:He,V:ut,shell:We,roof:Qe,quad:(...de)=>O(le,...de),budget:Y});if(ne&&(Y-=ne.quads),!q)for(const de of A)m.push({pts:de,H:X,owner:me});const fe=!q&&V.sign?Ds(A[0],He,ut):null;for(const de of A)for(let ue=0,we=de.length-1;ue<de.length;we=ue++){const[ve,Fe]=de[we],[_e,De]=[de[ue][0]-ve,de[ue][1]-Fe],Se=Math.hypot(_e,De);if(Se<1e-6)continue;const Le=de===A[0]&&ue===ct?.i,vt=me.use===st.factory||me.use===st.warehouse,_t=ye.length||!Xe?Le:de===A[0]&&_e*He+De*ut<-.8*Xe,Ze=vt&&_t&&!q&&Ce===1&&Se>=6&&X>=3&&(Xe>0||V.industrial===!0&&X>=4),xt=vt?4.6:me.use===st.shop?3.3:3.55,Dt=q?Math.max(1,Math.round(Se/Ae)):Ze?Math.max(Se>=6?3:1,2*Math.floor(Se/xt/2)+1):me.use===st.house?Le?Math.min(4,Math.max(2,Math.round(Se/3.5))):Math.max(1,Math.min(2,Math.floor(Se/6))):Math.max(1,Math.round(Se/(Le?xt:xt*1.4))),dn=Ze?6+Math.min(.86,4.2/(X-.23)):ze+.1+.8*((Ie+(ue+1)*.61803398875)%1),hn=(Ke,bt,It)=>[ve+Ke*_e,bt,Fe+Ke*De,Ke*Dt-(Ze||Le&&me.use===st.shop?Math.floor(Dt/2):0),bt*Ce/(q?X:X-.23),It,Ie],Et=(Ke,bt,It,Zt)=>O(le,hn(0,Ke,Zt),hn(1,Ke,Zt),hn(1,bt,Zt),hn(0,bt,Zt),It);if(!q&&(V.levels||V.sign&&X>=18)&&de===A[0]){const Ke=new je(Re??7049602),bt=new je(10197902),It=Rn(Se);if(It<16&&(!V.housingFloors||Math.abs(_e*He+De*ut)<Se*.4)){if(Et(0,3,bt,0),Et(3,X-.23,We,0),fe?.has(ue)){const Te=n.children.length;g.add(n,me,V.sign,ve,Fe,_e,De,X,Ye),n.children.length>Te&&M.push(n.children[Te])}const it=(Te,tt)=>[ve+Te*_e-De*.04/Se,tt,Fe+Te*De+_e*.04/Se],Be=Ye?.stripe??.24,et=X*(Ye?.rise??1)-.23,dt=(Te,tt,Jt,at,Rt)=>O(le,it(Te,Jt),it(tt,Jt),it(tt,at),it(Te,at),Rt);dt(.025,Be,3,et,Ke),Ye&&(dt(Be+.01,Be+.027,3,X-.23,ft),dt(.86,.98,3,Math.min(.39*X,15),Ke),.13*X>3&&dt(Be+.027,.86,3,Math.min(.13*X,5.5),bt))}else if(It<6)Et(0,X-.23,We,Se>=2.1?dn:0);else{const it=Math.max(1,Math.round((Se+1e-9)/12)),Be=(et,dt,Te,tt)=>[ve+et*_e-Te*De/Se,dt,Fe+et*De+Te*_e/Se,et*it*3,dt*Ce/(X-.23),tt,Ie];for(let et=0;et<it;et++){const dt=et/it,Te=(et+1/3)/it,tt=(et+1)/it,Jt=(at,Rt,Co,Ao,Oi,pn)=>O(le,Be(at,Co,Rt,pn),Be(Ao,Co,Rt,pn),Be(Ao,X-.23,Rt,pn),Be(at,X-.23,Rt,pn),Oi);Jt(dt,0,0,Te,Ke,dn),Jt(Te,.57,0,tt,We,dn);for(const at of[Te,tt])O(le,Be(at,0,0,0),Be(at,0,.57,0),Be(at,X-.23,.57,0),Be(at,X-.23,0,0),ft);O(le,Be(Te,X-.23,0,0),Be(tt,X-.23,0,0),Be(tt,X-.23,.57,0),Be(Te,X-.23,.57,0),Qe)}}}else{const Ke=V.residential&&X>=18&&Rn(Se)<=16&&Math.abs(_e*He+De*ut)<.2*Se;!q&&!Ke&&Se>2&&X>=2.8&&X<3.5&&me.use!==st.other&&(!Xe||me.use===st.house||me.use===st.shop)&&(me.low??=[]).push(le.pos.length/3),(Le||Ze)&&(me.front??=[]).push(le.pos.length/3),Et(0,q?X:X-.23,We,!Ke&&Se>2&&(X>=3.5||Xe>0&&!q)?dn:0)}q||(ne?Et(X-.23,X+ne.rise,We,0):Et(X-.23,X,ft,0))}if(s){for(let de=me.start*3+1;de<le.pos.length;de+=3)le.pos[de]+=Me;for(const de of A)for(let ue=0;ue<de.length;ue++){const[we,ve]=de.at(ue-1),[Fe,_e]=de[ue],De=Math.ceil(Math.hypot(Fe-we,_e-ve)/(q?16:6));let Se=we,Le=ve;for(let vt=1;vt<=De;vt++){const _t=vt/De,Ze=we+(Fe-we)*_t,xt=ve+(_e-ve)*_t,Dt=er(s,Se,Le,Ze,xt)-.2;Dt<Me-.2&&O(le,[Se,Dt,Le],[Ze,Dt,xt],[Ze,Me,xt],[Se,Me,Le],ft),Se=Ze,Le=xt}}}me.end=le.pos.length/3,q?K++:V.size?ce++:Q++}const B=U("roads");for(const E of e.roads){if(E.bridge===!0)continue;const q=Math.max(.75,Math.min(20,E.width/2||2.5));let V;for(const se of E.points){const A=h(se);if(V&&ao(V,A,o/2+q,r/2+q)){be++;break}V=A}}for(const E of j.roads){const{paving:q,curb:V,margin:se}=p.startRoad(E,B.pos.length/3),A=E.points.map(h),I=Math.max(.75,Math.min(20,E.width/2||2.5));if(E.bridge===!0){A.some(($,ae)=>ae&&ao(A[ae-1],$,o/2+I,r/2+I))&&ke++,Al(A,I,w.get(E),(...$)=>O(B,...$),m,q);continue}const Z=Ai(A,I+se);let ee=0;for(let $=1;$<A.length;$++){const[ae,xe]=A[$-1],[pe,X]=A[$],le=pe-ae,Me=X-xe,me=Math.hypot(le,Me);if(me<.01)continue;const ze=(Ae,Ce,Ge,Ue=0,Ee=0)=>{const $e=Z[$-1],Re=Z[$],Ye=Me/me,Xe=-le/me;return[ae+le*Ae+Ce*(($e?.[0]??Ye)*(1-Ae)+(Re?.[0]??Ye)*Ae),Ge,xe+Me*Ae+Ce*(($e?.[1]??Xe)*(1-Ae)+(Re?.[1]??Xe)*Ae),Ce,ee+me*Ae,Ue,Ee]},Ie=E.roadClass==="path"?.106:.12;for(const[Ae,Ce,Ge]of[[I+se,.087,V],[I,Ie,q]]){const Ue=Ae===I?I:0;for(const[Ee,$e,Re]of Ue?Ci(w.get(E),ee,me):[[0,1,0]])O(B,ze(Ee,Ae,Ce,Ue,Re),ze(Ee,-Ae,Ce,Ue,Re),ze($e,-Ae,Ce,Ue,Re),ze($e,Ae,Ce,Ue,Re),Ge);for(const Ee of $===1?[0,1]:[1]){if(Z[$-1+Ee])continue;const $e=Re=>[ae+le*Ee+Ae*Math.cos(Re*Math.PI/6),Ce-.009,xe+Me*Ee+Ae*Math.sin(Re*Math.PI/6)];for(let Re=0;Re<12;Re++)L(B,ze(Ee,0,Ce-.009),$e(Re),$e(Re+1),Ge)}}ee+=me}}if(k.length){p.startRoad({surface:"asphalt"},B.pos.length/3);const E=new je(15329503);for(const[q,V,se,A]of k)O(B,q,V,se,A,E)}for(const[E,q]of D){if(!q.pos.length)continue;const V=new mt;if(V.setAttribute("position",new Oe(q.pos,3)),V.setAttribute("color",new Oe(q.rgb,3)),V.computeVertexNormals(),V.setAttribute("street",new Oe(q.attr,4)),E!=="roads"){const A=new Uint8Array(q.pos.length/3);for(const I of q.parts){A.fill(I.use,I.start,I.end);for(const Z of I.low||[])A.fill(I.use+10,Z,Z+6);for(const Z of I.front||[])A.fill(A[Z]+20,Z,Z+6)}V.setAttribute("facadeUse",new di(A,1))}E==="roads"&&(p.bindRoads(V),s&&xo(V,s));const se=new lt(V,E==="roads"?p.road:p.wall);se.userData.siteBackdrop=!0,se.userData.__noGtao=!0,se.receiveShadow=!0,n.add(se),q.mesh=se,E==="skyline"&&(se.name="원경 건물"),E!=="roads"&&z.push({mesh:se,parts:q.parts,far:E==="skyline",outside:!1})}const G=_l(F,h,s);G&&n.add(G);const J=[[0,0],[-o/2,-r/2],[o/2,-r/2],[-o/2,r/2],[o/2,r/2]],re=rt-Math.max(Math.abs(a[0]),Math.abs(a[1]));let ie;const N=_i(m,C.userData.treeShadows);if(N&&s){const E=N.mesh.geometry;N.mesh.geometry=jo(E,s,!0),E.dispose()}N&&n.add(N.mesh);const te=rl(n,R);return{group:n,shore:y,count:Q,distantCount:K,illustrated:ce,omitted:he,cutRoads:be,cutBridges:ke,walls:m,level:s,setAerial(E,q){fl(z,E?q:null),p.setAerial(E),x=E===!0,S()},baseAt:(E,q,V)=>T.get(E)?.base??s?.(q,V)??0,displayed:E=>!!T.get(E)?.mesh?.visible,lighting(E){C.userData.applyWater?.(E),C.userData.applySeason?.(E),G?.material.userData.weather(E.weather),p.apply(E),v=E.night;const q=E.sun;N?.paint(E.weather,E.night,q?.dir?{dir:[-q.dir[0],q.dir[1],q.dir[2]]}:q,E.season)},update(E,q=!1){const V=o/2-E.position.x,se=E.position.z-r/2,A=E.position.y;if(!ie||ie.x!==V||ie.z!==se||ie.h!==A||ie.walking!==q){ie={x:V,h:A,z:se,walking:q};let I=!1;for(const Z of z)if(Z.far){const ee=Math.max(Math.hypot(V,se),Math.hypot(o,r)/2)>=re;(ee||Z.outside)&&li(Z,J,V,A,se,q),Z.outside=ee}else li(Z,J,V,A,se,q)&&(I=!0);I&&(te.sync?.(),N?.refresh())}S()},dispose(){n.removeFromParent(),N?.dispose(),C.removeFromParent();for(const E of C.children)E.geometry.dispose(),E.material.dispose();te();for(const E of n.children)E.geometry.dispose();G?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function Tl(e,t){if(!e?.sun||!t?.sun)return!1;const a=e.sun,o=t.sun;if(a.alt!==o.alt||a.az!==o.az||!a.dir||!o.dir||a.dir.length!==o.dir.length||a.dir.some((i,l)=>i!==o.dir[l]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(i=>i==="sun"||Object.hasOwn(t,i)&&Object.is(e[i],t[i]))}function Yl(e,t,a,o){const{scene:r,camera:i,w:l,d:c}=e;let s,n,f,d,u,h;const p=r.children.find(z=>z.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=r.children.filter(z=>z.userData.yardStripe),v=new Set,x={value:null},M=[-.55,.64,.53],S=m?Vr(e,p,o):null;let y=null,j=null;function w(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(l/2-i.position.x,i.position.z-c/2)}function b(){y&&i.near===y.near&&(i.near=y.base,i.updateProjectionMatrix()),y=null}function k(){if(b(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),s?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const z of v)z.visible=!0;v.clear()}}function F(){if(f){if(n){n.group.visible=!0;for(const z of g)z.visible&&(v.add(z),z.visible=!1);n.update(i,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}if(d&&(d.visible=!0),s.apply({...f,mapped:!!n}),x.value=f.sun?.dir||M,n?.level&&!h&&(h=nr(r,n.level,{...f,w:l,d:c,groundSun:x,grain:s.grain,shore:n.shore})),h){const z=n.level,T=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:l/2,cz:c/2,radius:T,height(U,L){const O=l/2-U,Y=L-c/2,Q=T/Math.max(T,Math.hypot(O,Y));return z(O*Q,Y*Q)}}}u.apply(f),h?S?.show(f,n,z=>{const T={...f,sun:z};t.siteSun=z?.alt>0?z:null,a(t.siteSun?"현장":"기본"),n.lighting(T),s.relight(),x.value=z?.dir||M}):S?.dispose(),o()}}function C(z,T=!1){if(T&&Tl(f,z)||!z&&!f)return;if(k(),(!z?.data||f?.data!==z.data||f?.terrain!==z.terrain||f?.bearing!==z.bearing||f?.offset!==z.offset)&&(n?.dispose(),n=null),(!d||!z||f?.terrain!==z.terrain||f?.offset!==z.offset||f?.bearing!==z.bearing||f?.data!==z.data||f?.season!==z.season||f?.weather!==z.weather||f?.night!==z.night)&&(d?.dispose(),d=null),f=t.siteContext=z,!f){S?.dispose(),a("기본");return}try{s??=Zr(e),u??=wa(e),z.data&&!n&&(n=Bl({...z,w:l,d:c,connected:m,wake:o}),r.add(n.group)),z.terrain&&!d&&(d=Fa({...z,w:l,d:c,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&r.add(d)),t.siteSun=z.sun?.alt>0?z.sun:null,a(t.siteSun?"현장":"기본"),F()}catch(L){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,a("기본"),L}}function D(){k(),S?.dispose(),d?.dispose(),d=null,s?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,s=null,f=null}return t.siteContext&&C(t.siteContext),{beforeFrame(z){return j=z,o(),()=>{j===z&&(j=null)}},apply:C,suspend:k,resume:F,dispose:D,active:()=>!!f,clearOrbit(){const z=w();z&&Number.isFinite(z.minimum)&&(i.position.y=Math.max(i.position.y,z.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(z,T)=>!!n?.group.visible&&Ta(e,t,z,T,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const z=j;if(z&&(j=null,z(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&i.position.y>40){const T=y&&i.near===y.near?y.base:i.near,U=i.position.y-(w()?.ground??0),L=Math.max(T,Math.min(12,U/32));L!==i.near&&(i.near=L,i.updateProjectionMatrix(),y={base:T,near:L})}else b();return n?.update(i,!!(t.fp?.on||t.fp?.trans)),n&&Da(e.renderer.domElement,i,f.bearing),Ba(e,f,n,t.fp?.on||t.fp?.trans),!!s.update()||!!z}}}const jn=(e,t,a)=>Math.max(t,Math.min(a,e));function Ul({data:e,bearing:t=180,offset:a=[0,0]},o,r,i){const l=w=>At(w,t,a),c=[];for(const w of e.extra?[...e.buildings,...e.extra]:e.buildings){const b=Ma(w,l);if(!b||So(b[0],o,r,b.slice(1)))continue;const k=Math.sqrt(Ne(w,a,!0)),F=jn(w.height||5,2,400);let C=0,D=0;for(const z of b[0])C+=z[0],D+=z[1];c.push({distance:k,height:F,angle:Math.atan2(C,D)})}c.sort((w,b)=>w.distance-b.distance);const s=e.roads.map(w=>Math.sqrt(Ne(w,a,!1))).sort((w,b)=>w-b),n=Math.max(o,r),f=c.slice(0,4),d=Math.max(0,...f.map(w=>w.height)),u=f[0]?.distance||0,h=s.length?Math.min(s[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let w=0;w<12;w++){const b=Math.PI-.58+w*Math.PI/6;let k=0;for(const F of f){const C=Math.cos(b-F.angle);k+=(C>.65?-3:-C)/(1+F.distance/50)}k>g&&(g=k,m=b)}const v=Un({data:e,bearing:t,offset:a},o,r).filter(w=>w.kind!=="road"&&w.distance<100),x=v.filter((w,b)=>v.findIndex(k=>k.name===w.name)===b).slice(0,3);let M=p;if(x.length){let w=0,b=0;for(const k of x){const F=k.height>20?1.85:1;w+=F*k.x/k.distance,b+=F*k.z/k.distance,M=Math.max(M,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(w,b)>.45&&(m=Math.atan2(-w,-b))}const S=x.length&&e.extra?.length?1.06:jn(.84+d*.002,.84,1.04),y=i>=1.8,j=Math.max(M*2/jn(i,.42,1.22),Math.hypot(o,r)*(y?1.85:1.55)/jn(i,.42,1));return{rx:S,ry:m,span:j,vx9:y?-.15:0,vy9:y?.087:0}}function Zl(e,t,a,o,r){if(!e?.data)return!1;const{rx:i,ry:l,span:c,vx9:s,vy9:n}=Ul(e,t,a,o.aspect),f={rx:i,ry:-l,zoom:.88,dk9:1,vx9:s,vy9:n};if(!r(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-a/2)/Math.cos(i))*Math.tan(o.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,c/u)})}export{$l as Controls,Zl as moveOverview,Yl as siteView};
