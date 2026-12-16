const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-4uC01bfv.js","./vendor-three-BsLS6JRJ.js"])))=>i.map(i=>d[i]);
import{d as ue,bT as Vt,j as D,cD as Fn,r as da,_ as ha}from"./index-BXpW8aSw.js";import{V as Oe,I as _n,D as Ft,y as gt,L as xt,B as ft,F as He,ay as pt,x as _t,M as it,f as ke,az as Eo,m as Hn,t as Ro,r as Ct,s as No,R as Ot,aA as Bo,ah as Dt,b as Gt,J as It,X as Dn,aw as pa,ao as zt,ap as Kn,aB as ma,n as hn,k as ga,aC as xa,S as Wt,a9 as Uo,W as va,ar as no,aD as ba,aE as oo,C as ya,aF as wa,T as Ma,a5 as To,aG as ka,a2 as Sa,aH as za}from"./vendor-three-BsLS6JRJ.js";import{n as pn,f as ja,s as Rt,l as ao,t as $n,a as At,i as Lo}from"./siteSources-retry-BLC4AD4I.js";import{bH as Aa,bI as Ht,bJ as Ca,bK as gn,bL as Pa,bM as Fa,bN as Vo,bO as Go,bP as _a,bQ as Da,bR as Ia,bS as Ea,bT as Oo,bU as so,bV as io,bW as Ra,bX as Na,bY as Ba,bZ as Ua,b_ as Yn,b$ as Te,c0 as nt,c1 as mt,c2 as In,c3 as Zn,c4 as Ta,c5 as La}from"./usePreviewWarm-CuxWSXi-.js";import{l as xn,a as Va,b as Ga,h as Wo,s as Oa,c as Wa,d as qt,e as qa,m as Xa,t as Ha}from"./siteEnvironment-retry-BUCfwZ55.js";import{b as ro}from"./siteLocator-retry-ppXZ9VZj.js";import{s as Ka,l as $a}from"./siteLookup-retry-CTp-joek.js";import{a as Ya,b as lo}from"./siteAerialConfig-D-pW6g7V.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-DrxjXXvj.js";import"./siteLots-retry-9JKp1bqE.js";function Za(e,t,s){const o=e*Math.PI/180,r=Math.sin(o),a=Math.cos(o);return Math.atan2(-r*t-a*s,a*t-r*s)*180/Math.PI}const sn=new WeakMap;function qo(e,t){e.style.setProperty("--north",t+"deg")}function Ja(e,t){const s=sn.get(e)||{};return s.node=t,sn.set(e,s),s.angle!=null&&qo(t,s.angle),()=>{s.node===t&&(s.node=null)}}function Qa(e,t,s){if(!e||!Number.isFinite(s))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,r=Math.round(Za(s,o[0],o[2])*10)/10;let a=sn.get(e);a||sn.set(e,a={}),r!==a.angle&&(a.angle=r,a.node&&qo(a.node,r))}const nn=new WeakMap;function es(e,t){const s={host:t};return nn.set(e,s),()=>{nn.get(e)===s&&nn.delete(e)}}function ts(e,t,s,o){const r=new Set,a=[];for(const i of e){const{x:l,y:c,name:n,half:f}=i,d=n.replace(/\s+/gu,"").toLowerCase();if(!(r.has(d)||l<f+5||l>t-f-5||c<32||c>s-6)&&!o.some(([u,h,p,m])=>l+f>u&&l-f<p&&c>h&&c-30<m)&&!a.some(u=>Math.abs(l-u.x)<f+u.half+6&&Math.abs(c-u.y)<34)&&(a.push(i),r.add(d),a.length===5))break}return a}function ns([e,t,s],[o,r,a],i){const l=o-e,c=a-s;if(r<.75*Math.hypot(l,c))return!0;for(const{pts:n,H:f,owner:d}of i){const u=d?.H??f;if(u<=Math.min(t,r)||!d?.mesh?.visible)continue;let[h,p]=n.at(-1);for(const[m,g]of n){const v=m-h,M=g-p,w=l*M-c*v;if(Math.abs(w)>1e-8){const S=((h-e)*M-(p-s)*v)/w;if(S>0&&S<1&&t+S*(r-t)<u){const y=((h-e)*c-(p-s)*l)/w;if(y>=0&&y<=1)return!0}}h=m,p=g}}return!1}function os(e,t,s){const[o,r,a,i]=s?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,r-4,a+4,i+4]}function as({renderer:e,camera:t,w:s,d:o},r,a,i){const l=e.domElement,c=nn.get(l);if(!c)return;const{host:n}=c;if(!a?.group.visible||i){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(c.signature===f&&c.layout===a&&c.width===l.width&&c.height===l.height)return;c.layout!==a&&(c.places=pn(r,s,o)),Object.assign(c,{layout:a,signature:f,width:l.width,height:l.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const h=n.getBoundingClientRect(),p=globalThis.__rot90,m=h[p?"height":"width"]/d||1,g=[],v=[...n.children],M=new Oe(s/2,2,o/2).project(t),w=(M.x+1)*d/2,S=(1-M.y)*u/2,y=[[w-22/m,S-20/m,w+22/m,S+18/m]],j=n.parentElement.querySelector(".ns-stamp");j&&y.push([j.offsetLeft-6,j.offsetTop-5,d,u]),y.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const b=y.map(C=>C.map(_=>_*m)),x=n.parentElement.parentElement;for(const C of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const _=C.getBoundingClientRect();_.width&&_.height&&b.push(os(h,_,p))}const k=[s/2-t.position.x,t.position.y,t.position.z-o/2];for(const C of c.places){const _=a.baseAt?.(C.block,C.x,C.z)??0;if(C.kind==="road"&&ns([C.x,_+1,C.z],k,a.walls)||C.block&&!a.displayed(C.block))continue;const A=v.find(N=>N.dataset.place===C.name);if(A)for(const[N,R]of[[C.x,C.z],...C.near?[C.near]:[]])for(const O of C.height>12?[C.height+1,C.height*.53,C.height*.23]:[C.height+(C.kind==="park"?4:1)]){const q=new Oe(s/2-N,O+_,o/2+R).project(t);if(q.z>1||q.z<-1)continue;const Y=(1+q.x)*d/2,oe=(1-q.y)*u/2;g.push({...C,node:A,x:Y*m,y:oe*m,half:A.offsetWidth*m/2})}}const P=ts(g,d*m,u*m,b);for(const C of v){const _=P.find(A=>A.node===C);C.style.visibility=_?"visible":"hidden",_&&(C.style.transform="translate("+_.x/m+"px,"+_.y/m+"px) translate(-50%, -100%)")}}function ss({camera:e,renderer:t,w:s,d:o,h:r,scene:a,canApproach:i},l,c,n,f){if(l.fp?.on||l.fp?.trans||l.pending||l.pendingArm||l.dir==="dragOpen"||l.dir==="pinch"||l.dir==="armedPlace"||l.dir==="scroll"||l.dir==="tapOnly")return!1;const{left:d,top:u,width:h,height:p}=t.domElement.getBoundingClientRect();if(!(h>0&&p>0))return!1;const m=a.userData.__neoBounds?.topH||r||4,g=new Oe;let v=1/0,M=-1/0,w=1/0,S=-1/0;for(const b of[0,s])for(const x of[0,m])for(const k of[0,o]){if(g.set(b,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const P=d+h*(1+(f?g.y:g.x))/2,C=u+p*(1+(f?g.x:-g.y))/2;v=Math.min(v,P),M=Math.max(M,P),w=Math.min(w,C),S=Math.max(S,C)}if(M-v>h*.46||S-w>p*.46)return!1;const y=(c-(v+M)/2)/Math.max(22,(M-v)*.55),j=(n-(w+S)/2)/Math.max(22,(S-w)*.55);return y*y+j*j<=1&&i?.(c,n)!==!1}function is(e,t,s){let o;const r=()=>{o=null};function a(n){if(r(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function i(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&r()}function l(n){i(n);const f=o;if(r(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&s(d)&&d.site.finishBuildingTap()}const c={pointerdown:a,pointermove:i,pointerup:l,pointercancel:r,wheel:r,blur:n=>{n.target===e&&r()},resize:r};for(const[n,f]of Object.entries(c))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{r();for(const[n,f]of Object.entries(c))e.removeEventListener(n,f,!0)}}const rs={spring:"04",summer:"07",autumn:"10",winter:"01"},ls=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function bt(e,t=Date.now()){const s=new Date(t+324e5).toISOString(),{pin:o,season:r,day:a,bearing:i,forecast:l}=e,c=r==="now"?s.slice(0,10):s.slice(0,5)+rs[r]+"-15",n=a==="now"?s.slice(11,16):a,f=u=>Aa({...o,date:c,time:u,bearing:i});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:r==="now"?ls(+c.slice(5,7)):r,weather:l?.weather||e.weather}}function cs(e,t,s,o=globalThis){let r=!1,a,i,l;const c=()=>{r||(r=!0,a?.(),i!==void 0&&o.clearTimeout(i),t=s=a=i=l=null)},n=f=>{if(r)return;const d=s;c(),d(f)};return e.then(f=>{if(r)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);l=f,f.detail.then(u=>{r||n({...l,...u,detail:null})}),a=d.beforeFrame(()=>n(l)),i=o.setTimeout(()=>n(l),100)}),c}const fs={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function us(e,t,s,o,r){const a=e[t-1],i=e[t];let l=a[0]+s*(i[0]-a[0]),c=a[1]+s*(i[1]-a[1]),n=0;for(let f=r>0?t:t-1;f>=0&&f<e.length&&n<o;f+=r){const[d,u]=e[f],h=Math.hypot(d-l,u-c);if(!h)continue;const p=Math.min(o-n,h);l+=(d-l)*p/h,c+=(u-c)*p/h,n+=p}return{x:l,y:c,length:n}}function ds({road:e,index:t,along:s,len:o},r){if(typeof r?.elevation!="function"||e.bridge)return;const a=p=>us(e.points,t,s/o,50,p),i=a(-1),l=a(1),c=i.length+l.length,n=l.x-i.x,f=l.y-i.y;if(c+1e-9<Math.max(50,(r.resolution||30)*1.6)||Math.hypot(n,f)<.9*c)return;const d=r.elevation(l.x,l.y)-r.elevation(i.x,i.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,c*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function hs(e,t,s){const o=ja(e,t);if(!o)return"";const r=o.road,a=r.width>0?"폭 "+(r.estimated?"약 ":"")+Math.round(r.width*10)/10+"m":"";return["인접 도로",fs[r.surface],r.lanes&&r.lanes+"차로",a,ds(o,s)].filter(Boolean).join(" · ")}const ps={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},rn={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},$e=[0,0];function ln(e,t){return D.jsxs(D.Fragment,{children:[e&&D.jsxs("span",{children:[D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&D.jsxs("span",{children:[D.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",D.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function ms({tiles:e,canvas:t}){const[s,o]=ue.useState(!1);return ue.useEffect(()=>{if(s)return;let r;const a=t.parentElement;function i(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function l(){clearTimeout(r),document.hidden||(r=setTimeout(()=>o(!0),5200))}l(),document.addEventListener("visibilitychange",l);const c=["pointerdown","wheel","click"];for(const n of c)a?.addEventListener(n,i,{capture:!0,passive:!0});return()=>{clearTimeout(r),document.removeEventListener("visibilitychange",l);for(const n of c)a?.removeEventListener(n,i,!0)}},[t,s]),D.jsxs("div",{className:"ns-attribution",children:[e&&D.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),D.jsx("a",{className:s?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function gs({shown:e,children:t,overlap:s,canvas:o}){const[r,a]=ue.useState(!1);ue.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const i=ue.useRef(null);Vt.useLayoutEffect(()=>{const n=i.current.closest(".ns-stamp"),f=n.parentElement,u=(f.closest(".quote-shell")||f.parentElement).querySelector(".neo-scene-dock");if(!u)return;const h=()=>{const m=f.getBoundingClientRect(),g=u.getBoundingClientRect().top;if(!m.height)return;const v=(m.bottom-g+8)*f.offsetHeight/m.height;n.style.setProperty("--credit-bottom",Math.max(8,v)+"px")},p=new ResizeObserver(h);return p.observe(f),p.observe(u),h(),()=>p.disconnect()},[o]),ue.useEffect(()=>{function n(f){const d=i.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const l=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),c=s?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return D.jsxs("div",{className:"ns-origin",children:[r&&D.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(l||e.osm)&&D.jsx(ms,{canvas:o,tiles:l},e.pin?.latitude+","+e.pin?.longitude),D.jsxs("details",{ref:i,className:s?"ns-attention":void 0,children:[D.jsx("summary",{"aria-label":c,title:c,children:"©"}),D.jsxs("div",{className:"ns-sources",children:[D.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+rn[e.forecast.weather]:rn[e.weather]+" 예시"]}),t,D.jsx("strong",{children:"자료 출처"}),D.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&D.jsxs("span",{children:[D.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",D.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",D.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&D.jsxs("span",{children:[D.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",D.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&D.jsxs(D.Fragment,{children:[" · ",D.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&D.jsx(Oo,{}),e.osm&&!l&&D.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),ln(l,e.forecast),e.terrain?.partial&&D.jsx("span",{children:"지형 일부 누락"}),e.terrain&&D.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function xs({canvas:e,action:t,onPress:s}){const o=ue.useRef(null),[r,a]=ue.useState(null);return Vt.useLayoutEffect(()=>{const i=e.closest(".quote-shell")||e.parentElement.parentElement,l=()=>a(i.querySelector(".ns-dial-slot"));l();const c=new MutationObserver(l);return c.observe(i,{subtree:!0,childList:!0}),()=>c.disconnect()},[e]),Vt.useLayoutEffect(()=>r?Ja(e,o.current):void 0,[e,r]),r&&Fn.createPortal(D.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:i=>i.stopPropagation(),onClick:s,children:D.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((i,l)=>D.jsx("b",{style:{"--turn":l*90+"deg"},children:D.jsx("i",{children:i})},i)),D.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[D.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),D.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})}),r)}function vs({canvas:e,state:t,dimensions:s}){const o=ue.useRef(null);Vt.useLayoutEffect(()=>es(e,o.current),[e,t,s]);const r=pn(t,...s);return D.jsx("div",{className:"ns-places",ref:o,children:r.filter((a,i)=>r.findIndex(l=>l.name===a.name)===i).map(a=>D.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&D.jsx("small",{children:a.range})]},a.name))})}function bs({data:e,offset:t,setOffset:s,bearing:o,dimensions:r,addressPin:a}){const[i,l]=r,c=ue.useMemo(()=>Vo(e,o,t,i,l),[e,o,t,i,l]),n=ue.useMemo(()=>Go(e,a,t),[e,a,t]),f=Ba(e),d=e.roads.filter(M=>M.bridge),[u,h]=ue.useState(null),p=Ua(e,o,t,i,l),m=M=>M.map(([w,S])=>w+","+-S).join(" "),g=ue.useRef(null),v=M=>{const w=new DOMPoint(M.clientX,M.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(w.x),-Math.round(w.y)];if(Yn(e,S))return h(e);h(null),s(S)};return D.jsxs(D.Fragment,{children:[D.jsxs("div",{className:"ns-plan",children:[D.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:v,children:[e.gaps?.map(({west:M,east:w,north:S,south:y},j)=>D.jsx("rect",{x:M,y:-S,width:w-M,height:S-y,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+j)),e.land?.map((M,w)=>D.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:M.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+w)),e.roads.map((M,w)=>!M.bridge&&D.jsx("polyline",{points:m(M.points),strokeWidth:M.width,strokeLinecap:"round",fill:"none",stroke:"white"},w)),d.length>0&&D.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((M,w)=>D.jsx("polyline",{points:m(M.points),strokeWidth:M.width+1.8,stroke:ro.edge},"edge"+w)),d.map((M,w)=>D.jsx("polyline",{"data-bridge":"",points:m(M.points),strokeWidth:M.width,stroke:ro.deck},"deck"+w))]}),e.buildings.map((M,w)=>D.jsx("path",{d:[M.points,...M.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},w)),D.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[D.jsx("rect",{x:-i/2,y:-l/2,width:i,height:l,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),D.jsx("path",{d:"M0 "+(-l/2-8)+"l5 7h-10Z",fill:"#b45309"}),D.jsx("circle",{r:"2",fill:"white"})]}),D.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[D.jsx("text",{x:"110",y:"-69",children:"↑ N"}),D.jsx("text",{x:"-120",y:"70",children:"50 m"}),D.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),D.jsx("div",{className:"ns-credit",children:ln(!0,!1)})]}),(c.building||c.road||c.bridge)&&D.jsxs("div",{className:"ns-notice",role:"status",children:[c.road?"도로와 겹칠 수 있습니다. ":"",c.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",c.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!c.building&&!c.road&&!c.bridge&&e.buildings.length>0&&D.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),D.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&D.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",p?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&D.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),D.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),D.jsxs("div",{className:"nr-row",children:[D.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),D.jsx("button",{type:"button",onClick:()=>{h(null),s($e)},children:"중심 복원"})]})]})}function sl({onSiteRegion:e,commit:t,beginScene:s,records:o,setRecords:r,api:a,active:i,hidden:l,close:c,clearRef:n,onLight:f,photoMode:d}){const[u,h]=ue.useState(""),[p,m]=ue.useState([]),[g,v]=ue.useState(Ht),M=!!g.city&&!u.trim(),w=p.length>0&&!p[0].regional&&(p[0].verifyOnMap||p[0].lot),S=ue.useRef(null);ue.useEffect(()=>()=>S.current?.abort(),[i,o]);const[y,j]=ue.useState(null),[b,x]=ue.useState(null),[k,P]=ue.useState($e),[C,_]=ue.useState(null),A=ue.useMemo(()=>Ca(b,k),[b,k]),[N,R]=ue.useState("now"),[O,q]=ue.useState("now"),[Y,oe]=ue.useState("clear"),[ne,ge]=ue.useState(null),[ve,we]=ue.useState(!0),V=ue.useMemo(()=>Rt(A,k,ne),[A,k,ne]),fe=V??ne??180,xe=ue.useMemo(()=>hs(A,k,y),[A,k,y]),[z,T]=ue.useState(null),[K,B]=ue.useState(""),[W,Q]=ue.useState(""),[E,U]=ue.useState(null),[F,X]=ue.useState(null),[H,J]=ue.useState(null),re=ue.useRef(null),ee=ue.useRef(null),I=ue.useRef(null),[L,$]=ue.useState(!1);Vt.useImperativeHandle(t,()=>be);function te(G,se=F){const ae=G.read();G.overview(se)&&(I.current||(I.current=ae),$(!0))}function Z(G){return!I.current||!G?.move(I.current)?!1:(I.current=null,$(!1),!0)}ue.useEffect(()=>{if(!(!L||l||d||!F?.data))return is(window,()=>a.current?.review,Z)},[a,L,l,d,F?.data]);const le=()=>a.current?.review,de=gn.address||!!o,ce=()=>{S.current?.abort(),re.current?.abort(),re.current=null,Q("")};function ie(){Z(le()),ce(),X(null),J(null),le()?.site.apply(null)}ue.useEffect(()=>{if(!F?.data)return;const G=a.current?.review?.element;if(!G)return;const se=()=>{const ae=a.current?.review;ae?.element===G&&J(ae.site.summary())};return G.addEventListener("neo-site-layout",se),se(),()=>G.removeEventListener("neo-site-layout",se)},[a,F?.data]),ue.useEffect(()=>{n.current=ie}),ue.useEffect(()=>{d&&Z(a.current?.review)},[a,d]),ue.useEffect(()=>()=>{n.current=null,re.current?.abort()},[n]);function he(){ie(),ge(null),_(null),m([]),x(null),j(null),P($e),T(null),B("")}function Ae(G){he(),_(G),g.province||h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6))}async function Se(G,se){ce();const ae=new AbortController;re.current=ae,Q(G),B("");try{const Me=await se(ae.signal);ae.signal.aborted||Me()}catch(Me){ae.signal.aborted||B(Me instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":Me.message||"지금은 불러올 수 없습니다.")}finally{re.current===ae&&ce()}}async function be(G,se,ae,Me,pe,me){s?.();const ye={...G,bearing:Rt(G.data)??180,season:"now",day:"now",offset:$e,weather:"clear"},qe=await Pa(le,pe,De=>De.site.apply(bt(ye)));if(pe.aborted||!qe)return;const{pin:ot,regional:Xe}=ye;(ye.data?.extra?.length||ye.data?.places?.length&&pn(ye,...qe.dimensions).some(De=>De.kind!=="road"&&De.distance<100))&&te(qe,ye),me&&e?.(me),v(ae),ge(null),P($e),h(ae.province?Me:se||ot.latitude.toFixed(6)+", "+ot.longitude.toFixed(6)),_({...ot,addressPin:ye.addressPin,regional:Xe,osm:ye.osm,officialAddress:ye.officialAddress}),we(!Xe),x(ye.data),j(ye.terrain),T(ye.forecast),X(ye),J(qe.site.summary()),f(qe.light()),B(Xe?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":ye.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":ye.data?!ye.detail&&!ye.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ce(){if(he(),v(Ht),h(""),!navigator.geolocation)return B("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");Se("위치 확인 중",async()=>{const G=await new Promise((Me,pe)=>navigator.geolocation.getCurrentPosition(Me,()=>pe(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),se=io(G.coords.latitude+", "+G.coords.longitude);if(!se)throw new Error("국내 위치만 지원합니다.");const ae=Ra(se,G.coords.accuracy);return()=>{ae.exact?(_(ae),h(se.latitude+", "+se.longitude)):m([ae]),B(ae.label+" · 지도에서 위치를 확인해 주세요.")}})}function Ie(G){const se=G||u;ee.current?.querySelector('input[type="search"]')?.blur();const ae=!g.province&&io(se,{allowCenter:!1});if(ae)return Ae(ae);he(),Se("주소 찾는 중",async Me=>{const pe=await $a(se,Me,o,g),[me]=pe;if(pe.length===1&&!me.confirmPlace&&!me.regional&&!me.missingRoads?.length&&(me.source!=="Esri_KR"||me.singleBuilding)){const ye=await xn(me,Me,N==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{_(me),x(ye.data),we(!0),j(ye.terrain),T(ye.forecast),Ye({...ye,offset:$e,bearing:Rt(ye.data)??180,season:N,day:O,weather:Y})}}return()=>{m(pe),pe.length?pe[0].warning&&!(pe[0].lot&&pe[0].verifyOnMap)?B(pe[0].warning):pe[0].regional&&!M&&B("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):B("이 주소를 못 찾았어요. 건물명·도로명으로 다시 찾거나 지역을 골라 지도를 열어 주세요.")}})}function Re(G){U(null),Se("현장 이동 중",async se=>{const ae=await xn(G,se,N==="now"&&O==="now"&&Y==="clear",!0,!0);return()=>{_(G),we(!0),P($e),x(ae.data),j(ae.terrain),T(ae.forecast),v(Ht),m([]),h(G.label||G.latitude.toFixed(6)+", "+G.longitude.toFixed(6)),Ye({...ae,offset:$e,bearing:ne??Rt(ae.data)??180,season:N,day:O,weather:Y})}})}function Ee(){Se("주변 지도 읽는 중",async G=>{const[se,ae]=await Promise.allSettled([Va(C,G),Ga(C,{signal:G})]);if(se.status==="rejected")throw se.reason;const Me=se.value,pe=[];return Na(Me)?(ae.status==="rejected"&&pe.push("먼 지형은 불러오지 못했습니다."),()=>{x(Me),j(ae.value||null),we(!0),P($e),k!==$e&&T(null),B(pe.join(" "))}):()=>B(Me.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const Ne=C&&Fa(C,k);function ze(){ie(),T(null),Se("예보 확인 중",async G=>{const se=await ao(Ne,{signal:G,accepted:!0});return()=>{T(se),q("now"),R("now")}})}ue.useEffect(()=>{i||ce()},[i]);function Ke(){if(!C&&(u.trim()||g.province||p.length)){if(!p.length)return Ie();const se=ee.current?.querySelector(".ns-options");se?.scrollIntoView({block:"nearest"}),se?.querySelector("button")?.focus({preventScroll:!0});return}if(C&&!b&&!z&&!F)return Se("선택한 현장 불러오는 중",async se=>{const ae=await xn(C,se,C.regional||N==="now"&&O==="now"&&Y==="clear",!1,!0);return()=>{x(ae.data),we(!C.regional),j(ae.terrain),T(ae.forecast),Ye({...ae,osm:ae.osm||C.osm,offset:$e,bearing:Rt(ae.data,$e,ne)??ne??180,season:N,day:O,weather:Y})}});if(z&&z.expiresAt<=Date.now())return T(null),B("예보가 만료되었습니다. 다시 조회해 주세요.");const G={officialAddress:C?.officialAddress||C?.source==="Esri_KR",addressPin:so(C),regional:!!C?.regional,osm:C?.osm||C?.source==="OpenStreetMap",pin:Ne||{latitude:36.8,longitude:127},bearing:fe,season:N,day:O,weather:Y,data:ve?A:null,terrain:ve?y:null,offset:k,forecast:z};F?.detail&&G.data&&F.data===G.data&&F.offset===G.offset&&F.pin?.latitude===G.pin.latitude&&F.pin?.longitude===G.pin.longitude&&F.forecast===G.forecast&&F.terrain===G.terrain&&F.season===G.season&&F.day===G.day&&F.weather===G.weather&&(G.detail=F.detail),Ye(G)}function Ye(G){const se=le();if(!se)return B("3D 화면을 준비 중입니다.");try{const ae=bt(G);se.site.apply(ae),G.data&&(!F?.data||L&&(G.data!==F.data||G.offset!==F.offset||G.bearing!==F.bearing))&&te(se,G),G.data||Z(se),X(G),J(se.site.summary()),f(se.light()),G.detail&&re.current&&(re.current=null,Q("")),c()}catch{ie(),B("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}ue.useEffect(()=>{if(!F?.detail||i)return;let G=!1;const se=cs(F.detail,()=>a.current?.review?.site,({forecast:ae,terrain:Me,data:pe=F.data,detail:me=null})=>{if(G||!a.current?.review)return;const ye={...F,detail:me,forecast:ae,terrain:Me,data:pe};try{a.current.review.site.apply(bt(ye),!0),pe!==F.data&&(x(pe),J(a.current.review.site.summary())),T(ae),j(Me),X(ye),me||B(ae?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const qe={...F,detail:me};a.current.review.site.apply(bt(qe)),X(qe),B(me?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{G=!0,se()}},[a,F,i]),ue.useEffect(()=>{if(!F)return;const G=new AbortController;let se=!1;async function ae(){if(!(document.hidden||se||G.signal.aborted)){se=!0;try{let pe=F;if(F.forecast)try{const me=await ao(F.pin,{signal:G.signal,accepted:!0});if(G.signal.aborted)return;(me.time!==F.forecast.time||me.expiresAt!==F.forecast.expiresAt)&&(pe={...F,forecast:me},X(pe),T(ye=>ye===F.forecast?me:ye))}catch{if(G.signal.aborted)return;if(T(null),F.data){const me={...F,forecast:null};a.current?.review?.site.apply(bt(me)),X(me),B("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Z(a.current?.review),X(null),a.current?.review?.site.apply(null),B("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(pe.day==="now"||pe!==F)&&a.current?.review?.site.apply(bt(pe),!0)}catch{Z(a.current?.review),X(null),B("현장을 다시 적용해 주세요.")}finally{se=!1}}}const Me=setInterval(ae,6e4);return document.addEventListener("visibilitychange",ae),()=>{clearInterval(Me),G.abort(),document.removeEventListener("visibilitychange",ae)}},[a,F]);const rt=(G,se,ae,Me)=>D.jsx("div",{className:"ns-choices",role:"group","aria-label":G,children:Object.entries(se).map(([pe,me])=>D.jsx("button",{type:"button","aria-pressed":String(ae)===pe,onClick:()=>Me(pe),children:me},pe))}),[ut,je]=le()?.dimensions||[],_e=ue.useMemo(()=>F?.data?.full&&ut&&je?Vo(F.data,F.bearing,F.offset,ut,je):null,[F,ut,je]),Be=H?.cutRoads||_e?.road,Ue=H?.omitted||_e?.building,Le=H?.cutBridges||_e?.bridge,We=Le?Be?"도로·교량":"교량":"도로",Ge=ue.useMemo(()=>Go(F?.data,F?.addressPin,F?.offset),[F]),Pe=le()?.bounds();return D.jsxs(D.Fragment,{children:[E&&F&&!l&&D.jsx(_a,{api:a,bearing:F.bearing,points:E,initialIndex:0,onPick:Re,onClose:()=>U(null)}),F?.data?.places?.length>0&&L&&!d&&!l&&Pe&&le().element.parentElement&&Fn.createPortal(D.jsx(vs,{canvas:le().element,state:F,dimensions:le().dimensions}),le().element.parentElement),F&&!l&&Pe&&le().element.parentElement&&Fn.createPortal(D.jsxs("div",{className:"ns-stamp","data-bearing":F.bearing,"data-buildings":F.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,Pe.width-24)+"px"},children:[F.data&&!d&&D.jsx(xs,{canvas:le().element,action:L?"내 건물 확대":"주변 조감도",onPress:()=>L?Z(le()):te(le())}),C&&!d&&!F.regional&&D.jsxs("button",{type:"button",className:"ns-move",disabled:!!W,onClick:()=>U([{...F.pin,label:"현재 현장",addressPin:F.addressPin,osm:F.osm,officialAddress:F.officialAddress}]),children:[W||"위치 옮기기",Ge&&!W&&D.jsx("span",{children:"위치가 다르면 눌러 주세요"})]}),D.jsxs(gs,{canvas:le().element,shown:F,overlap:!!(Be||Le||Ue),children:[F.data?.missing||F.data?.truncated||!F.data&&F.emptyMap?D.jsx("span",{className:"ns-risk",children:F.emptyMap?"지도 자료 없음":F.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,Be||Le||Ue?D.jsx("span",{className:"ns-risk",children:Be||Le?We+" 겹침 가능 · "+(Ue?"건물 겹침 가능":Le?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ge?D.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),le().element.parentElement),i&&D.jsxs("div",{className:"ns-editor",ref:ee,children:[D.jsxs("div",{className:"nr-row",children:[D.jsx("b",{children:"현장 위치"}),F?.data&&!d&&D.jsx("button",{type:"button",onClick:()=>{L?Z(le()):te(le()),c()},children:L?"내 건물 확대":"주변 조감도"}),D.jsx("button",{type:"button",onClick:Ce,children:"내 위치"})]}),D.jsxs("small",{children:["한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송",D.jsx("br",{}),"주소 검색 시 브이월드(국토교통부)에 검색어 전송"]}),D.jsx(Da,{region:g,onChange:G=>{he(),v(G),h("")}}),D.jsxs("div",{className:"ns-search",children:[D.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:Ia(g),onKeyDown:G=>{G.key==="Enter"&&!G.nativeEvent.isComposing&&(u.trim()||M)&&!W&&(G.preventDefault(),Ie())},onChange:G=>{he();const se=G.target.value;h(se),S.current=Ka(se,g,o,ae=>{!ae[0].exact&&(!ae[0].regional||ae[0].lot)&&m(ae)})}}),!w&&D.jsx("button",{type:"button",disabled:!u.trim()&&!M||!!W,onClick:()=>Ie(),children:M?"지도":de?"검색":"위치 설정"})]}),p.length>0&&D.jsx(Ea,{api:a,bearing:ne,openMap:M&&p[0]?.regional,points:p,onPick:Ae,onDirect:Re,editor:!0,onAlternate:G=>{const se=g.town&&(!/[읍면]$/.test(g.town)||g.village)?G.number:G.address;h(se),Ie(se)}}),(g.province||p[0]?.regional||C?.regional)&&D.jsx(Oo,{}),p[0]?.source==="OpenStreetMap"&&ln(!0,!1),D.jsxs("details",{children:[D.jsx("summary",{children:"주소로 위치 찾기"}),D.jsx("small",{children:gn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),D.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),D.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),D.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:G=>{const se=G.target.files[0];se&&(he(),r(null),Se("주소록 확인 중",async()=>{if(se.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const ae=JSON.parse(await se.text());if(!Array.isArray(ae)||!ae.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{r(ae),B("주소록 "+ae.length+"건을 열었습니다.")}}))}})]}),C&&D.jsxs(D.Fragment,{children:[D.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),D.jsxs("div",{className:"nr-grid two",children:[!C.regional&&D.jsx("button",{type:"button",disabled:!!W,onClick:Ee,children:"주변 지도 보기"}),gn.weather&&D.jsx("button",{type:"button",disabled:!!W,onClick:ze,children:"현재 예보 조회"})]})]}),W&&D.jsx("div",{role:"status",children:W}),K&&D.jsx("div",{role:"status",className:"ns-notice",children:K}),b&&D.jsxs(D.Fragment,{children:[ut&&je?D.jsx(bs,{addressPin:so(C),data:A,offset:k,setOffset:G=>{ce(),T(null),P(G)},bearing:fe,dimensions:[ut,je]}):D.jsx("small",{children:"건물 규격을 확인 중입니다."}),y&&D.jsxs("small",{children:["약 ",Math.round(y.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",D.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:y.source})," · ",y.accessedAt.slice(0,10)]}),D.jsxs("label",{children:[D.jsx("input",{type:"checkbox",checked:ve,onChange:G=>we(G.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),D.jsxs("b",{children:["건물 정면",V!=null&&" · 도로 평행 "+Math.round(fe*10)%3600/10+"°"]}),D.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[V!=null&&D.jsx("button",{type:"button","aria-pressed":ne==null,onClick:()=>ge(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((G,se)=>D.jsx("button",{type:"button","aria-pressed":(V==null?fe:ne)===se*90,onClick:()=>ge(se*90),children:G},G))]}),xe&&D.jsx("small",{className:"ns-street",children:xe}),b&&V==null&&D.jsxs("label",{children:["도로 방향 미확인 · ",fe,"° ",D.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:fe,onChange:G=>ge(+G.target.value)})]}),D.jsx("b",{children:"계절과 시간"}),rt("계절",{now:"현재",...ps},N,G=>{R(G),T(null)}),rt("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},O,q),D.jsx("b",{children:"날씨"}),rt("날씨",rn,z?"":Y,G=>{oe(G),T(null)}),z&&D.jsxs("div",{className:"ns-forecast",children:[D.jsxs("b",{children:[rn[z.weather]," · ",z.temperature," °C · 풍속 ",z.wind," m/s"]}),D.jsxs("small",{children:[z.time.replace("T"," ")," 한국 시각부터 ",z.periodHours,"시간 예보 · 강수량 ",z.precipitation,"mm"]}),ln(!1,!0)]}),D.jsxs("small",{children:["한국 시각 기준 · ",C?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",ve&&b?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),H&&F?.data===A&&ve&&F.bearing===fe&&F.offset===k&&D.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",H.buildings,"개",H.illustrated?" · 대장 면적 기반 배치 추정 "+H.illustrated+"개":""," · 겹친 윤곽 ",H.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",H.cutRoads,"곳",H.cutBridges?" · 교량 "+H.cutBridges+"곳":""]}),D.jsxs("div",{className:"ns-actions",children:[D.jsx("button",{type:"button",onClick:()=>{he(),v(Ht),r(null),h(""),q("now"),R("now"),oe("clear"),f(le()?.light()),c()},children:"기본 복원"}),D.jsx("button",{type:"button",disabled:!!W,onClick:Ke,children:"3D에 적용"})]})]})]})}const Nt=(e,t)=>e[0]-t[0]||e[1]-t[1],yt=e=>e[0]+","+e[1],ys=(e,t,s)=>{const o=t[0]-e[0],r=t[1]-e[1],a=s[0]-t[0],i=s[1]-t[1];return o*a+r*i>0&&Math.abs(o*i-r*a)<1e-7},ws=Math.tan(Math.PI/8);function En(e,t,s){const o=t[0]-e[0],r=t[1]-e[1],a=s[0]-t[0],i=s[1]-t[1],l=o*a+r*i;return l>0&&Math.abs(o*i-r*a)<=l*ws}const Ms=(e,t)=>e.width===t.width&&e.roadClass===t.roadClass&&e.layer===t.layer&&e.level===t.level&&(!e.name||!t.name||e.name===t.name)&&["bridge","tunnel","ramp","motorroad"].every(s=>!!e[s]==!!t[s]);function Rn(e){const t=[],s=new Map;for(const i of e){if(!i?.points?.length||!i.points.every(n=>Number.isFinite(n?.[0])&&Number.isFinite(n[1])))continue;const l=[];for(const n of i.points){const f=l.at(-1);(!f||Nt(f,n))&&l.push(n)}if(l.length<2)continue;const c={...i,points:l};t.push(c);for(const n of[0,l.length-1]){const f=yt(l[n]);s.has(f)||s.set(f,[]),s.get(f).push({row:c,i:n})}}for(const{points:i}of t)for(let l=1;l<i.length-1;l++)s.delete(yt(i[l]));const o=new Map;for(const i of s.values()){if(i.length!==2)continue;const[l,c]=i;if(l.row===c.row||!Ms(l.row,c.row))continue;const n=({row:f,i:d})=>f.points[d?d-1:1];En(n(l),l.row.points[l.i],n(c))&&o.set(yt(l.row.points[l.i]),i)}const r=new Set,a=[];for(const i of t){if(r.has(i))continue;const l=o.has(yt(i.points[0]));if(l&&o.has(yt(i.points.at(-1))))continue;let c=i,n=l;const f=[];for(;c&&!r.has(c);){r.add(c);const d=n?c.points.slice().reverse():c.points;for(const h of d){const p=f.at(-1),m=f.at(-2);p&&!Nt(p,h)||(m&&ys(m,p,h)&&Math.hypot(h[0]-m[0],h[1]-m[1])<2e3&&f.pop(),f.push(h))}const u=o.get(yt(d.at(-1)))?.find(h=>h.row!==c);c=u?.row,n=!!u?.i}Nt(f[0],f.at(-1))>0&&f.reverse(),a.push({...i,points:f})}for(const i of t)r.has(i)||a.push(i);return a.sort((i,l)=>Nt(i.points[0],l.points[0])||Nt(i.points.at(-1),l.points.at(-1))||i.width-l.width)}function ks(e){if(!e.some(r=>r[8]))return new _n;const t=new _n(1,1,1,4,1,4),s=t.attributes.position.clone(),o=t.attributes.normal.clone();for(let r=0;r<s.count;r++){const a=s.getX(r),i=s.getZ(r),l=Math.max(Math.abs(a),Math.abs(i));if(!l)continue;const c=Math.hypot(a,i);s.setX(r,l*a/c),s.setZ(r,l*i/c),o.getY(r)||o.setXYZ(r,a/c,0,i/c)}return t.morphAttributes.position=[s],t.morphAttributes.normal=[o],t}function Ss(e,t,{e:s,s:o}){const r=s.dx*t.dz-s.dz*t.dx,a=Math.min(t.half,s.r*.88)*Math.abs(r),i=e.get(s.line)||[];for(const l of[-1,1]){const c=o+l*s.r/r,n=Math.min(1.5,.38*s.r);c<-n||c>t.length+n||i.push({c:t,side:l,at:c,half:a})}i.length&&e.set(s.line,i)}function zs(e,t,s,o){if(!t?.length)return[];const{a:r,b:a,normalA:i,normalB:l,side:c,width:n}=e,f=[(r[1]-a[1])/o,(a[0]-r[0])/o],d=(w,S=f)=>w.map((y,j)=>y-c*(n/2+.15)*S[j]),u=d(r,i),h=d(a,l),[p,m]=s(u),[g,v]=s(h),M=[];for(const w of t){if(w.side!==c)continue;const{c:S,at:y,half:j}=w,b=(g-p)*S.dz-(v-m)*S.dx;if(Math.abs(b)<.76*Math.hypot(g-p,v-m)||Math.abs(b)<.01)continue;const x=((S.x-p)*S.dz-(S.z-m)*S.dx)/b,k=(p-S.x+(g-p)*x)*S.dx+(m-S.z+(v-m)*x)*S.dz;if(Math.abs(k-y)>1.6)continue;const P=x*o,C=j*o/Math.abs(b);if(P+C+1.2<0||P-C-1.2>o)continue;const _=u.map((A,N)=>A+(h[N]-A)*x);M.push({lo:P-C,hi:P+C,point:_})}return M}function js(e,t,s){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:s.some(({lo:o,hi:r,point:a})=>t>o-1.2&&t<r+1.2&&Te(e,a,!1)<2.25)}function As(e,t){const s=[];for(const{lo:r,hi:a}of e)for(const i of[r-1.2,r,a,a+1.2])i>.001&&i<t-.001&&s.push(i);function o(r){let a=0;for(const{lo:i,hi:l}of e)a=Math.max(a,1-Math.max(i-r,r-l,0)/1.2);return a}return{rows:s,depth:o}}const Xo=new Set(["primary","secondary","tertiary"]),Ho=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),Nn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),Tt=e=>e!=null&&!["no","false","0"].includes(String(e));function Cs(e){return e.frontage===!1?!1:(Xo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!Tt(e.bridge)&&!Tt(e.tunnel)&&!e.tracktype&&!Tt(e.ramp)&&!Tt(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||Ho.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function Ps(e,t){const s=t>0?e.sidewalkLeft:e.sidewalkRight;return s!=null?s==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function Fs(e){const t=[];for(const s of e.slice(0,650)){const o=s?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(Nn))continue;let r=0,a=0;for(const[i,l]of o)r+=i,a+=l;t.push([r/o.length,a/o.length])}return t}function _s({a:e,dx:t,dy:s,length:o},r){let a=0;for(const[i,l]of r){const c=i-e[0],n=l-e[1],f=c*t+n*s;if(f>=-30&&f<=o+30&&Math.abs(t*n-s*c)<=60&&++a>=3)return!0}return!1}function Ds(e,t){const{line:s,a:o,dx:r,dy:a,length:i}=e;let l=0,c;for(const n of t){if(n.line===s||!(n.oneway||e.oneway)||Math.abs(n.dx*r+n.dy*a)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*r+d*a,h=u+n.length*(n.dx*r+n.dy*a),p=Math.max(0,Math.min(u,h)),m=Math.min(i,Math.max(u,h));if(m<=p)continue;const g=m-p<Math.min(4,.6*i,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const v=((p+m)*.5-u)/(h-u),M=r*d-a*f+v*n.length*(r*n.dy-a*n.dx),w=(s.width+n.line.width)*.5;if(Math.abs(M)<w*.55||Math.abs(M)>w+10)continue;const S=M>0?1:2;if(g){const y=c;if(c={q:n,side:S,span:m-p},!y||y.side!==S||y.q.line!==n.line||y.q.index+1!==n.index||y.q.dx*n.dx+y.q.dy*n.dy<1-1e-8||Math.abs(n.dx*r+n.dy*a)<1-1e-8||y.span+m-p<i-1e-8)continue}l|=S}return l}function Is(e,t,s){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const r=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=s*r;(o<.5?(Math.abs(s)+t.edge.width/2)*Math.abs(r):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function Es(e){if(!Array.isArray(e?.roads))return[];const t=Fs(Array.isArray(e.buildings)?e.buildings:[]),s=[],o=[];let r=2048;for(const i of e.roads.slice(0,130)){if(!i||!Cs(i)||!Array.isArray(i.points))continue;const l=i.sidewalk!=null||i.sidewalkLeft!=null||i.sidewalkRight!=null,c=Tt(i.oneway)||i.paintFlow==="one-way";for(let n=1;n<i.points.length&&r>0&&s.length<768;n++,r--){const f=i.points[n-1],d=i.points[n];if(!Nn(f)||!Nn(d))continue;const u=d[0]-f[0],h=d[1]-f[1],p=Math.hypot(u,h);p>=.05&&s.push({line:i,explicit:l,oneway:c,index:n,a:f,b:d,dx:u/p,dy:h/p,length:p})}}s.sort((i,l)=>Number(l.explicit)-Number(i.explicit));const a=new Map;for(const i of s){const{line:l,a:c,b:n,dx:f,dy:d,explicit:u}=i,h=l.lanes>=4&&l.width>=10&&Ho.has(l.surface);if(!u&&(!Xo.has(l.roadClass)||l.width<5||!h&&!_s(i,t)))continue;const p=Ds(i,s),m=l.width>=10||l.lanes>=4?2.4:2;for(const g of[1,-1]){if(p&(g>0?1:2)||Ps(l,g)===!1)continue;const v=g>0?l.walkWidthLeft:l.walkWidthRight,M=Number.isFinite(v)&&v>=.8&&v<=10?v:m,w=g*(l.width*.5+M*.5+.15),S=([b,x])=>[b-d*w,x+f*w],y={a:S(c),b:S(n),width:M,owner:l,side:g},j=a.get(g);if(j?.line===l&&Is(j,{...i,edge:y},w),a.set(g,{...i,edge:y}),o.push(y),o.length===384)return o}}return o}const co=e=>Number.isFinite(e)&&Math.abs(e)<=nt+.01,Rs=e=>Array.isArray(e)&&e.length===2&&co(e[0])&&co(e[1]),Jn=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(Rs),vn=e=>Jn(e,3)&&Math.abs($n(e))>2,bn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],cn=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),Bn=(e,t,s)=>[e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s];function Ns({latitude:e,longitude:t}={}){const s=[[0,-nt],[0,nt],[1,-nt],[1,nt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,r=2**14,a=2*Math.PI*6378137*Math.cos(o)/r,i=(t+180)*r/360,l=(1-Math.asinh(Math.tan(o))/Math.PI)*r/2;s.push([0,(Math.round(i)-i)*a],[1,(l-Math.round(l))*a])}return(o,r)=>s.some(([a,i])=>Math.abs(o[a]-i)<.05&&Math.abs(r[a]-i)<.05)}function Ko(e,t,s,o){const r=cn(t,s);if(r<2)return!1;const a=(s[0]-t[0])/r,i=(s[1]-t[1])/r,l=d=>(d[0]-t[0])*a+(d[1]-t[1])*i,c=d=>(d[0]-t[0])*i-(d[1]-t[1])*a,n=l(e.a),f=l(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=r+1.5&&Math.abs(n-f)>=.96*cn(e.a,e.b)&&Math.max(Math.abs(c(e.a)),Math.abs(c(e.b)))<=o}function Bs(e,t,s,o){const r=e.full?.roads||e.roads;if(!Array.isArray(r)||r.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const i of t){if(i.kind==="hedge")continue;const l=Bn(i.a,i.b,.5);for(const c of s){const n=c.points;if(a-=n.length,a<0)return;if(c.holes?.length||!n.some((u,h)=>{const p=n[(h+1)%n.length];return!o(u,p)&&Ko(i,u,p,8)}))continue;const f=Te(c,l,!0);if(f<.25||f>64)continue;r.every(u=>!Jn(u?.points,2)||(a-=u.points.length,a<0)?!1:Te(u,l,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(i.residential=!0);break}}}function Us(e){const t=[],s=Ns(e?.origin||{}),o=new Set;let r=1600;function a(n,f,d,u=!1){const h=cn(n,f);if(h<.5||h>r||t.length>=160||s(n,f))return;const p=[n,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");o.has(p)||(o.add(p),r-=h,t.push({a:n.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const n of bn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(n?.kind)||!Jn(n.points,2))){for(let f=1;f<n.points.length;f++)if(a(n.points[f-1],n.points[f],n.kind),t.length>=160||r<.5)break e}if(!e?.estates?.length&&!t.length)return t;const i=bn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!vn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs($n(n.points))>=240});if(!i.length)return t;if(!e.estates?.length)return Bs(e,t,i,s),t;const l=t.filter(n=>n.kind!=="hedge");let c=5e5;for(const n of bn(e.estates,20)){if(!vn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(vn))continue;const u=d.reduce((p,m)=>p+m.length,f.length),h=p=>(c-=u,c>=0&&Te(n,p,!0)===0);if(!i.some(p=>p.points.every(h))){if(c<0)break;continue}for(let p=0;p<f.length;p++){const m=f[p],g=f[(p+1)%f.length],v=cn(m,g);if(s(m,g))continue;for(const x of l)!x.residential&&Ko(x,m,g,1.5)&&(x.residential=!0);if(v<6||t.length>=160||r<.5)continue;const M=(g[0]-m[0])/v,w=(g[1]-m[1])/v,S=x=>(x[0]-m[0])*M+(x[1]-m[1])*w,y=x=>Math.abs((x[0]-m[0])*w-(x[1]-m[1])*M)<1.5;if(t.some(x=>y(x.a)&&y(x.b)&&Math.min(S(x.a),S(x.b))<v&&Math.max(S(x.a),S(x.b))>0))continue;const j=Math.ceil(v/32),b=Math.min(3,v*.2)/v;for(let x=0;x<j&&(a(Bn(m,g,x/j+b),Bn(m,g,(x+1)/j-b),"hedge",!0),!(t.length>=160||r<.5));x++);}}return t}function $o(e,t,s,o,r=[0,0],a){const i=Es(e),l=Us(e),c=[];if(!i.length&&!l.length)return c;const n=(y,j)=>y&&y[0]*y[0]+y[1]*y[1]>4/3?Math.hypot(...y)*(j/2+.15):0,f=i.reduce((y,j)=>Math.max(y,j.width*.5+.75,n(j.normalA,j.width),n(j.normalB,j.width)),2),d=new Map,u=y=>Math.floor(y/14),h=e.full||e;let p=42e3,m=12e5;function g(y,j,b=!1,x=!1){const k=y.points;if(!k?.length)return;let P=1/0,C=1/0,_=-1/0,A=-1/0;for(const[O,q]of k)P=Math.min(P,O),_=Math.max(_,O),C=Math.min(C,q),A=Math.max(A,q);const N=j+f,R={row:y,r:j,closed:b,gate:x,cost:k.length+(y.holes||[]).reduce((O,q)=>O+q.length,0)};for(let O=u(P-N);O<=u(_+N);O++)for(let q=u(C-N);q<=u(A+N);q++){if(--p<0)return;const Y=O*100+q;d.has(Y)||d.set(Y,[]),d.get(Y).push(R)}}for(const y of h.roads||[])y.bridge||g(y,Math.min(20,y.width/2||2.5)+.33);for(const y of h.buildings||[])g(y,.32,!0);for(const y of e.extra||[])g(y,.32,!0);for(const y of h.land||[])["water","beach"].includes(y.kind)&&g(y,.3,!0);for(const y of e.gates||[])g({points:[y]},2.5,!1,!0);const v=new Set;for(const y of e.roads||[])!y.bridge&&Te(y,r,!1)<(y.width/2)**2&&v.add(y);const M=(y,j,b,x,k)=>{const[P,C]=t(y);if(Math.max(Math.abs(y[0]),Math.abs(y[1]))+j>nt||Yn(e,y)||!v.has(b)&&Math.abs(P)<s/2+j+1&&Math.abs(C)<o/2+j+1)return!1;for(const{row:_,r:A,closed:N,gate:R,cost:O}of d.get(u(y[0])*100+u(y[1]))||[]){if(_===b||R&&b)continue;if((m-=O)<0||(R?(_.points[0][0]-y[0])**2+(_.points[0][1]-y[1])**2:Te(_,y,N))<(A+j)**2&&!(k.length&&js(_,x,k)))return!1}return!0};let w=9e3;function S(y){const{a:j,b,owner:x,kind:k="walk",residential:P,side:C,normalA:_,normalB:A}=y,N=y.width??(k==="hedge"?.76:P?.5:.24),R=b[0]-j[0],O=b[1]-j[1],q=Math.hypot(R,O);if(!(q>.05))return;const Y=Math.ceil(q/1.25),oe=z=>[j[0]+R*z/Y,j[1]+O*z/Y],ne=x?zs(y,a?.get(x),t,q):[],ge=Math.hypot(N/2,q/(2*Y)),ve=n(_,N),we=n(A,N),V=ve&&!M(j,ve,x,0,ne),fe=we&&!M(b,we,x,q,ne);let xe=-1;for(let z=0;z<=Y;z++){if(--w<0||m<0||p<0||c.length>=420)return;if(z<Y&&!(z===0&&V)&&!(z===Y-1&&fe)&&M(oe(z+.5),ge,x,(z+.5)*q/Y,ne))xe<0&&(xe=z);else if(xe>=0){if((z-xe)*q/Y>=Math.min(q,k==="walk"?1.6:.8)){const T={a:oe(xe),b:oe(z),kind:k,width:N,residential:P,side:C,dropA:xe>0,dropB:z<Y,normalA:xe===0?_:null,normalB:z===Y?A:null},K=xe*q/Y;if(ne.length&&(T.bands=ne.filter(B=>B.hi+1.2>K&&B.lo-1.2<z*q/Y).map(B=>({lo:B.lo-K,hi:B.hi-K}))),k==="walk"&&(T.normalA||T.normalB)){const B=E=>E?(R*E[0]+O*E[1])/q:0,W=C*(B(T.normalB)-B(T.normalA)),Q=(z-xe)*q/Y;Q+Math.min((-N/2-.15)*W,N/2*W)>.001?c.push(T):W<0&&T.dropA!==T.dropB&&!T.bands?.length&&(T.backLimit=(Q-.02)/-W,c.push(T))}else c.push(T)}xe=-1}}}for(const y of i)S(y);for(const{a:y,b:j,width:b}of c)g({points:[y,j]},b/2);for(const y of l)S(y);return c}function fo(e,t){const s=[],o=new Map;for(const a of e){const i=a.width/2;if(!(i>=1.5))continue;let l=0;for(let c=1;c<a.points.length;c++){const[n,f]=a.points[c-1],[d,u]=a.points[c],h=Math.hypot(d-n,u-f);h<.01||(s.push({line:a,x:n,z:f,u:d,v:u,start:l,length:h,r:i,dx:(d-n)/h,dz:(u-f)/h,left:Math.min(n,d)-i,right:Math.max(n,d)+i,low:Math.min(f,u)-i,high:Math.max(f,u)+i}),l+=h)}}function r(a,i,l,c,n){if(a.r<3)return;const f=o.get(a.line)||[],d=a.start+Math.max(0,Math.min(i,a.length)),u=(l.r+a.r*n+.55)/c,h=Math.min(18,u);let p=d-h,m=d+h;if(t){const g=t.get(a.line)||[];g.push([p,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-i,-u),v=Math.min(a.length-i,u);const M=a.dx*l.dx+a.dz*l.dz;if(Math.abs(M)>1e-8){const w=(a.x+i*a.dx-l.x)*l.dx+(a.z+i*a.dz-l.z)*l.dz,S=a.r*c+.55,y=(-S-w)/M,j=(l.length+S-w)/M,b=(-.55-w)*M,x=(l.length+.55-w)*M,k=(l.r+.55)*c;g=Math.max(g,Math.min(y,j),Math.min(b,x)-k),v=Math.min(v,Math.max(y,j),Math.max(b,x)+k)}v>g&&(p=Math.min(p,a.start+i+g),m=Math.max(m,a.start+i+v))}f.push([p,m]),o.set(a.line,f)}s.sort((a,i)=>a.left-i.left);for(let a=0;a<s.length;a++){const i=s[a];for(let l=a+1;l<s.length&&s[l].left<=i.right;l++){const c=s[l];if(i.line===c.line||i.high<c.low||i.low>c.high||i.r<3&&c.r<3||i.line.bridge===!0!=(c.line.bridge===!0))continue;const n=i.dx*c.dz-i.dz*c.dx,f=Math.abs(n);if(f<.2)continue;const d=c.x-i.x,u=c.z-i.z,h=(d*c.dz-u*c.dx)/n,p=(d*i.dz-u*i.dx)/n;if(h<-c.r||h>i.length+c.r||p<-i.r||p>c.length+i.r)continue;const m=Math.abs(i.dx*c.dx+i.dz*c.dz);r(i,h,c,f,m),r(c,p,i,f,m)}}for(const a of o.values())a.sort((i,l)=>i[0]-l[0]);return o}function Yo(e,t,s){if(!e)return[[0,1,1]];const o=[];let r=0;for(const[a,i]of e){if(a>=t+s)break;const l=Math.max(0,(a-t)/s),c=Math.min(1,(i-t)/s);c<=r||(l>r&&o.push([r,l,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=c:o.push([Math.max(r,l),c,0]),r=c)}return r<1&&o.push([r,1,1]),o}function Zo(e,t){const s=[];for(let o=1;o<e.length-1;o++){const[r,a]=e[o],i=e[o-1],l=e[o+1],c=r-i[0],n=a-i[1],f=l[0]-r,d=l[1]-a,u=Math.hypot(c,n),h=Math.hypot(f,d);if(Math.min(u,h)<.01)continue;const p=1+(c*f+n*d)/(u*h);p<.5||t*Math.abs(c*d-n*f)/(u*h*p)>.45*Math.min(u,h)||(s[o]=[(n/u+d/h)/p,-(c/u+f/h)/p])}return s}const Ts=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function Ls(e,t,s){const o=e.points;if(e.bridge||!Ts.has(e.roadClass)||o.length<3||s.left<4)return e;const r=e.width,a=r/2;if(!(r>=3&&r<=40))return e;const i=[o[0]];let l=0;for(let c=1;c<o.length-1;c++){const n=o[c],[f,d]=n,u=f-o[c-1][0],h=d-o[c-1][1],p=o[c+1][0]-f,m=o[c+1][1]-d,g=Math.hypot(u,h),v=Math.hypot(p,m);l+=g;const M=Math.atan2(u*m-h*p,u*p+h*m),w=Math.abs(M);if(w<.045||w>1.96||Math.min(g,v)<.85){i.push(n);continue}const S=Math.tan(w/2),y=Math.min(Math.max(13,r*3.1),.43*Math.min(g,v)/S,Math.min(3.4,r*.29)/(1-Math.cos(w/2))),j=y*S,b=Math.max(3,Math.ceil(w/.063));if(y<a+3.2||b>s.left||t?.some(([A,N])=>A<l+j&&N>l-j)){i.push(n);continue}const x=u/g,k=h/g,P=Math.sign(M),C=f-x*j,_=d-k*j;i.push([C,_]);for(let A=1;A<b;A++){const N=w*A/b,R=y*Math.sin(N),O=P*y*(1-Math.cos(N));i.push([C+x*R-k*O,_+k*R+x*O])}i.push([f+j*p/v,d+j*m/v]),s.left-=b}return i.push(o.at(-1)),i.length===o.length?e:{...e,points:i}}function Un(e){const t=new Map,s=fo(e.roads,t),o={left:640},r=new Map,a=e.roads.map(l=>{const c=Ls(l,t.get(l),o);return c!==l&&r.set(l,c),c});if(!r.size)return{visual:e,junctions:s};const i={...e,roads:a};return e.full&&(i.full={...e.full,roads:e.full.roads.map(l=>r.get(l)||l)}),{visual:i,junctions:fo(a)}}const ht=1024,yn=ht/2;let uo;function Vs(){const e=new Uint8Array(ht*ht*4);let t=3417;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let a=function(l,c,n,f,d,u){const h=Math.cos(d),p=Math.sin(d),m=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),g=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),v=1/(n*n),M=1/(f*f);for(let w=Math.max(4,Math.floor(c)-g);w<=Math.min(yn-5,c+g);w++){const S=w-c;for(let y=Math.max(4,Math.floor(l)-m);y<=Math.min(yn-5,l+m);y++){const j=y-l,b=h*j+p*S,x=h*S-p*j;if(b*b*v+x*x*M>1)continue;const k=(r+w*ht+y)*4;u&&w>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},i=function(l,c,n,f,d,u){const h=Math.cos(n)*f,p=Math.sin(n)*f;if(a(l+h*.5,c+p*.5,f*.56,d,n,0),l+=h,c+=p,u>0){const m=(s()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const v=n+m+g*(.48+s()*.6),M=g===0?.75+s()*.12:.55+s()*.24;i(l-g*g*h*.19,c-g*g*p*.19,v,f*M,d*.7,u-1)}}if(u<=2){const m=91+s()*85+.04*c;for(let g=0;g<(u?9:19);g++){const v=s()*6.283,M=Math.sqrt(s())*(u?16:27),w=3+s()*5;a(l+Math.cos(v)*M,c+Math.sin(v)*M,w,w*(.32+.29*s()),v+s()*.8,m*(.6+s()*.76))}}};const r=yn*((o&1)+(o>>1)*ht);i(256,6,1.57+(s()-.5)*.2,115,6,5);for(const l of[-1,1])i(256,56,1.57+l*(.64+.34*s()),85+s()*15,4,4)}return e}function Jo(){uo??=Vs();const e=new Ft(uo,ht,ht);return e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const Kt=new ke(6640192),ho=[6454582,8426309,5467701,6193214,3628611].map(e=>new ke(e)),wn=2*Math.PI,Tn=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function Ln(e,t,s,o,r,a,i,l=0){const{pos:c,rgb:n,norm:f,uv:d,index:u}=e;let h=1021+((r+187009)%174659+174659)%174659;const p=()=>(h=h*16807%2147483647)/2147483647;p(),p(),p();const m=Math.floor(p()*ho.length),g=ho[m],v=m===4&&p()>.32,M=o*(v?3.56:2.83+.85*p()),w=a+wn*p();e.shadows.push({x:t,z:s,r:o,h:M,evergreen:v});function S(b,x,k,P,C,_,A,N,R,O,q){return c.push(t+b,l+x,s+k),f.push(P,C,_),n.push(A.r*N,A.g*N,A.b*N),d.push(R,O,q),c.length/3-1}function y(b){u.push(b,b+1,b+2,b+2,b+3,b)}const j=c.length/3;for(let b=0;b<6;b++){const x=w+b*wn/6,k=Math.cos(x),P=Math.sin(x);S(.074*o*k,0,.074*o*P,k,0,P,Kt,.58,b,0,-1),S(.022*o*k,M*.69,.022*o*P,k,0,P,Kt,.93,b,M*.69,-1);const C=j+b*2,_=j+(b+1)%6*2;u.push(C,C+1,_,C+1,_+1,_)}for(let b=0;b<10;b++){const x=w+2.39996*b,k=Math.cos(x),P=Math.sin(x),C=b/9,_=M*(.245+.21*C),A=v?.72*(1-C)+.075:.72*(1-C)+.13*p(),N=o*Math.sqrt(1-A*A)*(v?.66:.92),R=M*(.7+.31*C+.19*(p()-.5)),O=o*A;if(b<5){const oe=c.length/3;for(let ne=0;ne<3;ne++){const ge=x+wn*ne/3,ve=Math.cos(ge),we=Math.sin(ge);S(o*.044*ve,_,o*.044*we,ve,0,we,Kt,.74,ne,_,-1)}S(k*O*.74,_+(R-_)*.74,P*O*.74,k,0,P,Kt,.78,1,R,-1),u.push(oe,oe+1,oe+3,oe+1,oe+2,oe+3,oe+2,oe,oe+3)}const q=Math.floor(p()*4),Y=(i?.79:1)*(.69+.41*p());y(c.length/3);for(const[oe,ne]of[[-1,0],[1,0],[1,1],[-1,1]]){const ge=k*O*ne-P*N*oe,ve=P*O*ne+k*N*oe,we=(q%2+.5+.496*oe)*.5,V=(Math.floor(q/2)+.004+.992*ne)*.5;S(ge,_+(R-_)*ne,ve,k*.87-P*oe,-.19+ne,P*.87+k*oe,g,Y*(.27+.89*ne+.19*C),we,V,v?1:0)}}}function Vn(e,t,s,o){if(!s.pos.length)return;const r=new ft;for(const[c,n]of Object.entries({position:s.pos,normal:s.norm,color:s.rgb,spray:s.uv}))r.setAttribute(c,new He(n,3));r.setIndex(s.index);const a=new pt({side:_t,vertexColors:!0}),i=Jo();a.addEventListener("dispose",()=>i.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=c=>{c.uniforms.seasonTint={value:o},c.uniforms.sprays={value:i},c.uniforms.leafSeason=e.userData.leafSeason,c.vertexShader=`attribute vec3 spray; varying vec3 sprig;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sprig=spray;`),c.fragmentShader=`
      uniform sampler2D sprays;
      uniform vec3 seasonTint;
      uniform float leafSeason;
      varying vec3 sprig;
    `+c.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const l=new it(r,a);l.name=t,l.receiveShadow=!0,l.userData.siteBackdrop=l.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...s.shadows),e.add(l)}const Gs={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Os=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(s=>[s,e]))),Ws=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function qs(e){const t=e.roadClass==="track",s=Ws.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[r,a]=Gs[Os.get(e.surface)||(o?"loose":"plain")],i=r>=3,l=e.lanes,c=!i&&!s&&!t&&Number.isInteger(l)&&l>0&&l<=12?l:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new ke(a);r===0&&!e.surface&&(t||s)&&f.setHex(t?9012346:9737101);const d=i||s||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new ke(8948104);return{paving:f,curb:u,margin:d,info:[r,c,n,s?2:t?1:0]}}function Xs(){const e=[];return{startRoad(t,s){const o=qs(t);return e.push({first:s,info:o.info}),o},bindRoads(t){const s=t.attributes.position.count,o=new Uint8Array(s*4);for(let r=0;r<e.length;r++){const{first:a,info:i}=e[r],l=e[r+1]?.first??s;for(let c=a;c<l;c++)o.set(i,c*4)}t.setAttribute("roadInfo",new Eo(o,4)),e.length=0}}}const Hs=`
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
`,Ks=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],$s=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function Ys(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const s=Ks.filter(n=>n[1].test(t));if(s.length!==1)return;const[o,,r,a,i,l,c]=s[0];return{id:o,shell:r,accent:a,roof:i,stripe:l,signHeight:c,rise:1,...$s.get(t)}}function fn(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function Zs(e,t,s){const o=new Map;for(let r=0,a=e.length-1;r<e.length;a=r++){const[i,l]=e[a],c=e[r][0]-i,n=e[r][1]-l,f=Math.hypot(c,n),d=fn(f);if(d<6||d>=16||Math.abs(c*t+n*s)>=f*.4)continue;const u=Math.sign(c*s-n*t),h=u*((i+c*.5)*t+(l+n*.5)*s)+f*.35;(!o.has(u)||o.get(u).score<h)&&o.set(u,{score:h,i:r})}return new Set([...o.values()].map(r=>r.i))}const Js=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Qs=[8424592,9606806,7572872,8750981,9605258],dt=e=>e-Math.floor(e),po=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],Gn=1e-9,Qo=e=>e>=17-Gn;function ei(e,t,s,o,r,a){if(s<3||t?.industrial===!1||s>=10&&!t?.industrial||!Qo(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let i=1/0,l=-1/0,c=1/0,n=-1/0;for(const[u,h]of e){const p=u*r+h*a,m=h*r-u*a;i=Math.min(i,p),l=Math.max(l,p),c=Math.min(c,m),n=Math.max(n,m)}const f=l-i,d=n-c;return d>=8-Gn&&o>=f*.85-Gn&&Math.abs($n(e))>=1.8*f*d?o:0}function ti(e,t,s){let o=1/0,r=1/0,a=0,i=1,l=0;for(let g=0,v=e.length-1;g<e.length;v=g++){const[M,w]=e[g],S=M-e[v][0],y=w-e[v][1];o=Math.min(o,M),r=Math.min(r,w);const j=Math.hypot(S,y);if(!j||j<a)continue;const b=S<0||S===0&&y<0?-1:1,x=S*b/j,k=y*b/j;(j>a||x>i||x===i&&k>l)&&(a=j,i=x||0,l=k||0)}const c=dt(Math.sin(Math.round(o*10)*.73+Math.round(r*10)*.31+t*1.7)*4573.49),n=dt(c*23.37),f=ei(e,s,t,a,i,l),d=s?.residential?5:f?4:s?.floors?1:t<10&&Qo(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(dt(c*13.51)*5),h=d===4?[6585223,9017241,8161685][u%3]:Qs[Math.floor(dt(c*9.81)*5)],p=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*dt(c*41)),m=s?.levels||s?.floors||s?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(s?.sign&&s.residential&&t>=18){let g=0;for(const y of s.sign)g=Math.imul(g,31)+y.charCodeAt(0)>>>0;const v=Ys(s.sign);if(v)return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,ux:i,uy:l,design:v,shell:v.shell,accent:v.accent,roof:v.roof};const[M,w,S]=po[g%po.length];return{kind:d,seed:dt(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:M,accent:w,ux:i,uy:l}}return s?.levels?{kind:d,seed:c,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:i,uy:l}:{kind:d,seed:c,pitch:p,levels:m,roof:h,shell:Js[d-1][u],ux:i,uy:l,hall:f}}const ni=`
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
`,oi=`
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
`;function ai(){const e={value:0},t={value:0},s={value:0},o={value:0},r=l=>{const c=new No({vertexColors:!0,side:_t,roughness:l?.98:.8});return c.customProgramCacheKey=()=>l?"site-road-finish-v4":"site-facade-v4",c.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:s});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(l?`varying vec4 surfaceInfo;
`:`varying float siteUse;
`);n.vertexShader=f+(l?`attribute vec4 roadInfo;
`:`attribute float facadeUse;
`)+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${l?"surfaceInfo=roadInfo;":"siteUse=facadeUse;"}`),n.fragmentShader=f+`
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
        `+(l?Hs:ni)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(l?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),l?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${oi}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.68);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.91);
          }
          #include <opaque_fragment>`))},c},a=r(!0),i=r(!1);return{road:a,wall:i,...Xs(),setAerial(l){o.value=+(l===!0)},apply(l){e.value=+!!l.night,t.value=+(l.weather==="rain"),s.value=+(l.weather==="snow")},dispose(){a.dispose(),i.dispose()}}}function ea(e,t=[]){if(!globalThis.document)return null;const s=globalThis.window?.__neoMemTier?512:1024,o=320,r=document.createElement("canvas");r.width=r.height=s;const a=r.getContext("2d");if(!a)return null;const i=new Hn(r),l=new Ro({map:i,transparent:!0,depthWrite:!1,color:924456}),c=new it(new Ct(o,o),l);c.position.y=.145,c.rotation.x=-Math.PI/2,c.renderOrder=4,c.userData.siteBackdrop=!0,c.userData.__noGtao=!0;let n="",f;function d(u,h,p,m){f=[u,h,p,m];const[g,v,M]=p?.dir||[.42,.76,-.35],w=-g/Math.max(v,.26),S=-M/Math.max(v,.26),y=[w.toFixed(2),S.toFixed(2),h,u,m].join("/");if(y!==n){n=y,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,s,s),a.setTransform(s/o,0,0,s/o,s/2,s/2),a.fillStyle="white",a.globalAlpha=h?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:j,H:b,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=w*b,P=S*b;for(let C=0,_=j.length-1;C<j.length;_=C++){const[A,N]=j[_],[R,O]=j[C];(R-A)*P-(O-N)*k<=0||(a.moveTo(A,N),a.lineTo(R,O),a.lineTo(R+k,O+P),a.lineTo(A+k,N+P),a.closePath())}}a.fill();for(const{x:j,z:b,r:x,h:k,evergreen:P}of t){const C=w*k*.66,_=S*k*.66;if(!(Math.abs(j)>o/2+30||Math.abs(b)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(j,b,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(h?.025:u==="clear"?.117:.057)*(m==="winter"&&!P?.3:1);for(let A=0;A<5;A++){const N=A*2.4+j,R=A?.43*x:0;a.beginPath(),a.arc(j+C*(.83+.09*A)+R*Math.cos(N),b+_*(.83+.09*A)+R*Math.sin(N),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:j,owner:b}of e)if(b?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of j)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}i.needsUpdate=!0}}return{mesh:c,paint:d,refresh(){f&&(n="",d(...f))},dispose(){c.geometry.dispose(),l.dispose(),i.dispose()}}}const Qe=256;let mo;function si(){const e=new Uint8Array(Qe*Qe*4);let t=2917;const s=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+s()*19,e[o+1]=s()*255,e[o+2]=90+s()*90,e[o+3]=255;for(let o=0;o<540;o++){const r=s()*Qe,a=s()*Qe,i=4+s()*9,l=115+s()*112,c=40+155*s();for(let n=Math.floor(a-i);n<=a+i;n++)for(let f=Math.floor(r-i);f<=r+i;f++){const d=(f-r)/i,u=(n-a)/i,h=d*d+u*u;if(h>.9+s()*.19)continue;const p=4*((n+Qe)%Qe*Qe+(f+Qe)%Qe),m=l*(.54+.38*Math.sqrt(Math.max(0,1-h))-.24*d+.18*u)*(.82+s()*.25);e[p]=Math.min(255,m),e[p+2]=c}}return e}function ta(){mo??=si();const e=new Ft(mo,Qe,Qe);return e.wrapS=e.wrapT=Ot,e.generateMipmaps=!0,e.minFilter=gt,e.magFilter=xt,e.needsUpdate=!0,e}const go={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function na(e,t){const s=new Oe(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:i})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,s.fromArray(go[a]||go.summer),i==="snow"?s.lerp(new Oe(1.6,1.3,1.55),.64):i==="rain"&&s.multiplyScalar(.83)},!t)return s;const o=ta(),r=t.material;return r.addEventListener("dispose",()=>o.dispose()),r.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:s},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},s}const oa=1520,et=1024,Bt=et/oa,Mn=new WeakMap;function ii(e){const t=new Uint8Array(et*et);let s=18e5;for(const{points:o,width:r}of e){const a=Math.min(18,Math.max(.65,r*Bt*.5));for(let i=1;i<o.length;i++){let[l,c]=o[i-1],[n,f]=o[i];const d=Math.abs(n-l)<Math.abs(f-c);d&&([l,c]=[c,l],[n,f]=[f,n]),l>n&&([l,c,n,f]=[n,f,l,c]);const u=(n-l)*Bt,h=(f-c)*Bt;if(!(u>0))continue;const p=u*u+h*h;l=l*Bt+(et-1)/2,c=c*Bt+(et-1)/2;const m=Math.max(0,Math.ceil(l-a-1)),g=Math.min(et-1,l+u+a+1);for(let v=m;v<=g;v++){const M=c+h*Math.min(1,Math.max(0,(v-l)/u)),w=(a+1)*1.415,S=Math.max(0,Math.ceil(M-w)),y=Math.min(et-1,M+w);for(let j=S;j<=y;j++){if(--s<0)return null;const b=Math.max(0,Math.min(1,((v-l)*u+(j-c)*h)/p)),x=Math.sqrt((v-l-u*b)**2+(j-c-h*b)**2),k=d?v*et+j:j*et+v;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function ri(e){if(!e?.length)return null;Mn.has(e)||Mn.set(e,ii(e));const t=Mn.get(e);if(!t)return null;const s=new Ft(t,et,et,Bo);return s.generateMipmaps=!0,s.minFilter=gt,s.magFilter=xt,s.needsUpdate=!0,s}function li(e,{data:t,bearing:s=180,offset:o=[0,0]}){const r=e.attributes.position,a=new Uint8Array(r.count*3),i=s*Math.PI/180,l=Math.cos(i),c=Math.sin(i),n=t?.coverGrid;if(n)for(let f=0;f<r.count;f++){const d=r.getX(f),u=r.getY(f),h=o[0]+d*l+u*c,p=o[1]-d*c+u*l;a[3*f]=Math.round(At(n,h,p)*255),a[3*f+1]=Math.round(At(n,h,p,"field")*255),a[3*f+2]=Math.round(At(n,h,p,"grass")*255)}e.setAttribute("siteCover",new Dt(a,3,!0))}function ci(e){const t=e.attributes.position,s=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const r=t.count/o;for(let a=0;a<t.count;a++){const i=Math.floor(a/o),l=a%o,c=t.getZ(a),n=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let h=0,p=0;for(let m=0;m<3;m++){const v=u*(m===0?1:m===1?3:8),M=a+v*o,w=a+v;i+v>=0&&i+v<r&&(h=Math.max(h,(t.getZ(M)-c)/Math.abs(t.getX(M)-n))),l+v>=0&&l+v<o&&(p=Math.max(p,(t.getZ(w)-c)/Math.abs(t.getY(w)-f)))}d+=Math.min(1,h)+Math.min(1,p)}s[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new Dt(s,1,!0))}const xo={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},vo={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},fi=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,ui=`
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
    float street=texture2D(siteRoad,en/${oa}.+.5).r;
    float tail=smoothstep(${nt-12}.,${nt}.,across)*(1.-smoothstep(480.,750.,across));
    terrain=mix(terrain,sitePaving*(.88+.18*fine)*light,street*tail*.93);
    vec2 beach=texture2D(siteShore,en/${Oa}.+.5).rg;
    float sand=smoothstep(.10,.86,beach.g+.066*(leaf-.5))*(1.-smoothstep(1010.,1100.,across));
    sand*=smoothstep(.4,2.,fromPad);
    if(sand>0.){
      float inland=(.5-beach.r)*${(2*Wa).toFixed(3)};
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
`;function di(e,{w:t,d:s,grain:o,data:r,geometry:a,shore:i,weather:l="clear",season:c="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:h=[0,0]}){const p=e.material,m=p.clone();ci(a);const g=ri(r?.distantRoads),v=ta(),M=u*Math.PI/180,w=new Float32Array([Math.cos(M),Math.sin(M),...h]),S=k=>{const P=new ke(k);return l==="snow"&&P.lerp(new ke(14937070),.81),l==="rain"&&P.multiplyScalar(.62),n&&P.multiply(new ke(3687519)),{value:P}},[y,j,b,x]=(xo[c]||xo.summer).map(S);return m.customProgramCacheKey=()=>p.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,P){p.onBeforeCompile.call(this,k,P),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:i||null},siteSand:S(14929832),siteGrid:{value:w},siteFoliage:{value:v},siteNoise:{value:o},sitePad:{value:new Gt(t/2,s/2)},siteSunDir:d||{value:new Oe(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:y,siteField:j,siteGrass:b,siteSoil:x,siteHaze:{value:new ke(Wo(l,n))},siteContrast:{value:n?.12:l==="clear"?1:.38},siteVisibility:{value:vo[l]??vo.clear}}),k.vertexShader=fi+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=ui+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(p.map=m.map,e.material=p),g?.dispose(),v.dispose(),m.dispose()}}const Pt=480,bo=32;function aa(e,t){const s=[0];for(let o=t;o<e&&o<=Pt;o+=t)s.push(o);for(let o=Pt+bo;o<e&&o<=2080;o+=bo)s.push(o);return s.push(e),[...s.slice(1).reverse().map(o=>-o),...s]}function yo(e,t,s,o){if(!e?.length)return null;const r=aa(2112,o),a=r.length,i=new Uint8Array(a*a),l=c=>{let n=0,f=a-1;for(;f-n>1;){const d=n+f>>1;r[d]<=c?n=d:f=d}return n};for(const c of e){const n=Array.from({length:a},()=>[]);for(const f of[c.points,...c.holes||[]]){if(!f?.length)continue;let[d,u]=mt(f.at(-1),s,t);for(const h of f){const[p,m]=mt(h,s,t),g=Math.min(u,m),v=Math.max(u,m),M=w=>u===m?d:d+(p-d)*(w-u)/(m-u);for(let w=l(g),S=l(v);w<=S;w++){const y=r[w];g<=y&&y<v&&n[w].push(M(y));const j=u===m?d:M(Math.max(g,y)),b=u===m?p:M(Math.min(v,r[w+1]));if(Math.max(j,b)<r[0]||Math.min(j,b)>r.at(-1)||g>r.at(-1)||v<r[0])continue;const x=l(Math.min(j,b)),k=l(Math.max(j,b))+1;for(let P=x;P<=k;P++)i[w*a+P]=i[(w+1)*a+P]=1}d=p,u=m}}n.forEach((f,d)=>{f.sort((u,h)=>u-h);for(let u=1;u<f.length;u+=2){const h=l(f[u-1]),p=l(f[u]);for(let m=h;m<=p;m++)r[m]>=f[u-1]&&r[m]<=f[u]&&(i[d*a+m]=1)}})}return(c,n)=>!!i[l(n)*a+l(c)]}function hi(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),s=256;try{t.width=t.height=s;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,s,s);const r=o.getImageData(0,0,s,s).data;return(a,i)=>{const l=Math.floor((a-e.west)*s/(e.east-e.west)),c=Math.floor((e.north-i)*s/(e.north-e.south));if(l<0||l>=s||c<0||c>=s)return!1;const n=4*(l+c*s),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function pi(e,t){const s=new Map,o=i=>Math.floor(i/48);function r(i,l=0,c=!1){if(!i.points?.length)return;let n=1/0,f=1/0,d=-1/0,u=-1/0;for(const[m,g]of i.points)n=Math.min(n,m),d=Math.max(d,m),f=Math.min(f,g),u=Math.max(u,g);const h=l+5,p={item:i,radius:l,road:c};for(let m=o(Math.max(n-h,e[0]-t));m<=o(Math.min(d+h,e[0]+t));m++)for(let g=o(Math.max(f-h,e[1]-t));g<=o(Math.min(u+h,e[1]+t));g++){const v=m*1e4+g;s.has(v)||s.set(v,[]),s.get(v).push(p)}}return{add:r,blocked:(i,l)=>s.get(o(i[0])*1e4+o(i[1]))?.some(({item:c,radius:n,road:f})=>Te(c,i,!f)<(n+l+.65)**2)}}function On(e,t=pa){const s=new pt({color:e,side:t});return s.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},s.customProgramCacheKey=()=>"horizon-vegetation-1",s}function mi(e){const t=On(16777215),s=t.onBeforeCompile,o=Jo();return t.addEventListener("dispose",()=>o.dispose()),t.customProgramCacheKey=()=>e?"horizon-ridge-1":"horizon-crowns-2",t.onBeforeCompile=r=>{s(r),r.uniforms.crowns={value:o},e&&(r.uniforms.canopyRange={value:e},r.fragmentShader=`uniform float canopyRange;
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},t}function gi({data:e,terrain:t,level:s,bearing:o=180,offset:r=[0,0],w:a=0,d:i=0,atlas:l,renderer:c,season:n,weather:f}={}){const d=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||d>=2||c?.capabilities?.maxTextureSize<1024)return null;const u=d>0||c?.capabilities?.maxTextureSize<2048,h=e.full||e,p=[...h.roads||e.roads||[],...e.distantRoads||[]],m=h.land||e.land||[],g=m.filter(z=>z.kind==="wood"&&z.points?.length),v=[...h.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],M=s?.connected&&typeof t?.elevation=="function"&&(h.buildings||e.buildings||[]).length<16,{add:w,blocked:S}=pi(r,M?1800:601);for(const z of v)w(z);for(const z of[...m,...e.distantBeach||[],...t?.coast||[]])(!z.kind||z.kind==="water"||z.kind==="beach"||z.ocean)&&w(z,3);for(const z of p)w(z,(z.width||5)/2,!0);const y=z=>mt(z,o,r),j=([z,T])=>Math.hypot(z-r[0],T-r[1]),b=(z,T,K=600)=>{if(j(z)<140+T||j(z)>K-T||Yn(e,z)||S(z,T))return;const[B,W]=y(z);if(Math.abs(B)<a/2+T+15&&Math.abs(W)<i/2+T+15)return;const Q=s?.(B,W)??0;if(Number.isFinite(Q))return[B,Q,W]},x=new It,k=[],P=[],C=[],_=[],A=[];x.name="원경 · 수목과 전주 위치 추정",x.position.set(a/2,0,i/2),x.scale.x=-1,x.userData.siteBackdrop=!0;let N=419;const R=()=>(N=N*16807%2147483647)/2147483647,O=hi(l?.far),q=n==="winter"?[6446930,5265740,5526856]:n==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],Y=u?245:680,oe=(z,T)=>At(e.coverGrid,z,T)>.52||O?.(z,T)||Math.max(Math.abs(z),Math.abs(T))<225&&g.some(K=>Te(K,[z,T],!0)===0);function ne(z){if(A.length>=Y)return;const T=2.05+R()*1.9,K=b(z,T);if(!K||A.some(X=>(z[0]-X[0])**2+(z[1]-X[1])**2<9))return;A.push(z);const[B,W,Q]=K,E=T*(2.3+R()*1.45),U=R()*Math.PI*2,F=new ke(q[Math.floor(R()*q.length)]).multiplyScalar(.8+R()*.34);k.push([B,W+E*.52,Q,T*2,E,1,U,F]),P.push([B,W+E*.17-.3,Q,.2,E*.35+.6,.2,U,5327169])}if(M&&(O||e.coverGrid?.length)){const z=u?72:144;for(let T=0;T<z;T++){const K=T*2*Math.PI/z,B=Math.cos(K),W=Math.sin(K);let Q=-1/0,E;for(let F=210;F<1740;F+=u?80:48){const X=[r[0]+F*B,r[1]+F*W];if(!oe(...X))continue;const H=b(X,6,1800);if(!H)continue;const J=(H[1]+10)/F;J>Q&&(Q=J,E=X)}if(!E)continue;const U=u?3:4;for(let F=0;F<U;F++){const X=(F-(U-1)/2)*8,H=R()*9-4.5,J=[E[0]-W*X+B*H,E[1]+B*X+W*H];if(!oe(...J))continue;const re=b(J,6,1800);if(!re)continue;const[ee,I,L]=re,$=11+R()*10,te=new ke(q[Math.floor(R()*q.length)]).multiplyScalar(.72+R()*.32);k.push([ee,I+$*.45,L,9+R()*3,$,1,0,te]),A.push(J)}}}const ge=A.length;if(O||g.length||e.coverGrid?.length)for(let z=0;z<2300&&A.length<Y;z++){const T=z*2.39996323,K=145+450*R(),B=r[0]+K*Math.cos(T),W=r[1]+K*Math.sin(T);if(!oe(B,W))continue;const Q=3+Math.floor(7*R());for(let E=0;E<Q;E++){const U=B+R()*34-17,F=W+R()*24-12;oe(U,F)&&ne([U,F])}}for(const z of Rn(p)){if(_.length>=(u?28:70))break;const T=z.width||5;if(z.bridge||z.tunnel||["motorway","trunk","path"].includes(z.roadClass)||T<3||T>17||!z.points?.length)continue;let K=18+R()*16;for(let B=1;B<z.points.length;B++){const[W,Q]=z.points[B-1],E=z.points[B][0]-W,U=z.points[B][1]-Q,F=Math.hypot(E,U);if(F>0&&F<3e3){for(;K<F&&!(_.length>=(u?28:70));K+=37+R()*8){const X=T/2+2.35,H=[W+(K*E-X*U)/F,Q+(K*U+X*E)/F],J=b(H,1.23);if(!J||_.some(te=>Math.hypot(te[0]-H[0],te[1]-H[1])<28))continue;_.push(H);const[re,ee,I]=J,L=10+R()*1.8,$=Math.PI/2-Math.atan2(U,E)-o*Math.PI/180;C.push([re,ee+L*.5-.35,I,.34,L+.7,.34,$,7960171]),P.push([re,ee+L-.6,I,2.3,.22,.22,$,5262920])}K-=F}}}function ve(z,T){z.name=T,z.userData.siteBackdrop=z.userData.__noGtao=!0,z.onBeforeRender=(K,B,W)=>{z.geometry.setDrawRange(0,W.matrixWorld.elements[13]>=56?0:1/0)},x.add(z)}function we(z,T,K,B=On(16777215)){const W=new zt(T,B,z.length),Q=new Kn,E=new ke;z.forEach(([U,F,X,H,J,re,ee,I],L)=>{Q.position.set(U,F,X),Q.scale.set(H,J,re),Q.rotation.y=ee,Q.updateMatrix(),W.setMatrixAt(L,Q.matrix),W.setColorAt(L,E.set(I))}),ve(W,K)}const V={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110};k.length&&we(k,new Ct,"원경 수관",mi(M?V[f]??V.clear:0)),C.length&&we(C,new Dn(.5,.5,16),"원경 전주 몸통"),P.length&&we(P,new _n,"원경 줄기와 전주");const fe=new Set([...e.buildings||[],...e.extra||[],...s?.connected?e.distantBuildings||[]:[]]),xe=[];for(const z of v){if(xe.length>(u?3500:9600))break;if(fe.has(z)||!(z.height>0&&z.height<=650)||!z.points?.length||z.points.some(Q=>j(Q)<140||j(Q)>600))continue;const T=qt(z,y,96);if(!T)continue;const K=T.rings.flat(),B=K.map(([Q,E])=>s?.(Q,E)??0),W=B.reduce((Q,E)=>Q+E,0)/B.length+Number(z.height);if(!(!Number.isFinite(W)||Math.max(...B)>=W)){for(const Q of T.faces)for(const E of Q)xe.push(K[E][0],W,K[E][1]);for(const Q of T.rings)for(let E=0;E<Q.length;E++){const[U,F]=Q[E],[X,H]=Q.at(E-1),J=Math.min(s?.(U,F)??0,s?.(X,H)??0)-.5;xe.push(U,J,F,U,W,F,X,W,H,U,J,F,X,W,H,X,J,H)}fe.add(z)}}if(xe.length){const z=new ft;z.setAttribute("position",new He(xe,3)),z.computeVertexNormals(),ve(new it(z,On(10328718,_t)),"원경 미표시 건물")}return x.children.length?(x.userData.detailCounts={trees:A.length,poles:_.length,ridgeTrees:ge},{group:x,dispose(){x.removeFromParent();for(const z of x.children)z.dispose?.(),z.geometry.dispose(),z.material.dispose();x.clear()}}):null}function xi(e,t,s){const o=e.indexOf(0),r=t.indexOf(0),a=t.length;let i,l;const c={minimum:-1/0,ground:0};return(n,f)=>{if(n===i&&f===l||(i=n,l=f,c.minimum=-1/0,c.ground=0,o<0||r<0||!Number.isFinite(n)||!Number.isFinite(f)))return c;const d=n<0?-1:1,u=f<0?-1:1;let h=o-(n<0?1:0),p=r-(f<0?1:0),m=0;function g(v,M){c.minimum=Math.max(c.minimum,(M-.2)/v+1.7),v===1&&(c.ground=M)}for(;h>=0&&h+1<e.length&&p>=0&&p+1<a;){const v=n===0?1/0:e[n>0?h+1:h]/n,M=f===0?1/0:t[f>0?p+1:p]/f,w=Math.min(v,M,1),S=e[h+1]-e[h],y=t[p+1]-t[p],j=h*a+p,b=s.getZ(j),x=s.getZ(j+a+1),k=n/S-f/y;if(k!==0){const A=(e[h]/S-t[p]/y)/k;A>m&&A<w&&g(A,b+(x-b)*(n*A-e[h])/S)}const P=(n*w-e[h])/S,C=(f*w-t[p])/y,_=s.getZ(j+(P>C?a:1));if(g(w,b*(1-Math.max(P,C))+_*Math.abs(P-C)+x*Math.min(P,C)),w===1)break;v<=M&&(h+=d),M<=v&&(p+=u),m=w}return c}}const Fe=16,Ut=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function vi({terrain:e,bearing:t=180,offset:s=[0,0],w:o,d:r,data:a,connected:i=!1}){if(typeof e?.elevation!="function")return null;const l=e.elevation(...s);if(!Number.isFinite(l))return null;const c=(a?.full?.land||a?.land||[]).filter(y=>y.kind==="water"&&y.points?.length>2).map(y=>{let j=1/0,b=1/0,x=-1/0,k=-1/0;for(const[P,C]of y.points)j=Math.min(j,P),x=Math.max(x,P),k=Math.max(k,C),b=Math.min(b,C);return{a:y,l:j-44,b:b-44,r:x+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=i?Pt/Fe:16,h=2*u+1,p=new Float32Array(h*h),m=i?yo(e.coast,s,t,Fe):null,g=i&&e.coast?.length?[...(a?.land||[]).filter(y=>y.kind==="beach"),...a?.distantBeach||[]]:null,v=yo(g,s,t,Fe);let M=0;function w(y,j){const b=Math.hypot(y,j);if(b>=2064||m?.(y,j))return 0;const x=s[0]-y*f-j*d,k=s[1]+y*d-j*f,P=Math.max(Math.abs(y)-o/2,Math.abs(j)-r/2);let C=Ut((P-Fe)/32);if(i&&(C*=Ut((2064-b)/220)),v?.(y,j)&&(C*=.12),i||(C*=Ut((243-b)/55)*Ut((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!C)return 0;for(const{a:O,l:q,b:Y,r:oe,t:ne}of c){if(x<q||x>oe||k<Y||k>ne)continue;const ge=Math.sqrt(Te(O,[x,k],!0));if(C=Math.min(C,Ut((ge-23)/21)),C===0)break}if(!C)return 0;const _=b>2e3?2e3/b:1,A=s[0]+(x-s[0])*_,N=s[1]+(k-s[1])*_,R=e.edgeWeight?.(A,N)??1;return R?((e.surfaceElevation??e.elevation)(A,N)-l)*R*C:0}for(let y=-u;y<=u;y++)for(let j=-u;j<=u;j++){const b=w(y*Fe,j*Fe);if(!Number.isFinite(b))return null;p[(y+u)*h+j+u]=b,M=Math.max(M,Math.abs(b))}if(!i&&M<.25)return null;function S(y,j){if(i&&Math.max(Math.abs(y),Math.abs(j))>=Pt){const N=w(y,j);return Number.isFinite(N)?N:0}const b=y/Fe+u,x=j/Fe+u,k=Math.floor(b),P=Math.floor(x);if(k<0||k>=h-1||P<0||P>=h-1)return 0;const C=b-k,_=x-P,A=k*h+P;return(1-Math.max(C,_))*p[A]+Math.min(C,_)*p[A+h+1]+(C>_?(C-_)*p[A+h]:(_-C)*p[A+1])}return i&&(S.connected=!0),S}function bi(e,t,s,o,r){let a=Math.min(e(t,s),e(o,r));e.connected&&Math.max(Math.abs(t),Math.abs(s),Math.abs(o),Math.abs(r))>=Pt&&(a=Math.min(a,e((t+o)/2,(s+r)/2)));for(let i=0;i<3;i++){const l=i===0?t:i===1?s:t-s,c=i===0?o:i===1?r:o-r,n=Math.max(l,c);for(let f=(Math.floor(Math.min(l,c)/Fe)+1)*Fe;f<n;f+=Fe){const d=(f-l)/(c-l);a=Math.min(a,e(t+(o-t)*d,s+(r-s)*d))}}return a}function Wn(e,t){if(!t)return;const s=Object.entries(e.attributes).filter(([c])=>c!=="normal"),o=s.map(()=>[]),r=e.attributes.position,a=c=>s.flatMap(([,n])=>Array.from(n.array.subarray(c*n.itemSize,(c+1)*n.itemSize))),i=c=>{let n=0;for(let f=0;f<s.length;f++){const d=s[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?c[n]+t(c[0],c[2]):c[n])}};function l(c,n){if(n===3){for(let M=2;M<c.length;M++)i(c[0]),i(c[M-1]),i(c[M]);return}const f=M=>n===0?M[0]:n===1?M[2]:M[0]-M[2];let d=1/0,u=-1/0;for(const M of c)d=Math.min(d,f(M)),u=Math.max(u,f(M));const h=Math.round((d+u)/(2*Fe))*Fe;if(h<=d+1e-5||h>=u-1e-5)return l(c,n+1);const p=[],m=[];let g=c.at(-1),v=f(g)-h;for(const M of c){const w=f(M)-h;if(v*w<0){const S=v/(v-w),y=g.map((j,b)=>j+(M[b]-j)*S);p.push(y),m.push(y)}w<=0&&p.push(M),w>=0&&m.push(M),g=M,v=w}p.length>=3&&l(p,n),m.length>=3&&l(m,n)}for(let c=0;c<r.count;c+=3)l([a(c),a(c+1),a(c+2)],0);s.forEach(([c,n],f)=>e.setAttribute(c,new Dt(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function yi(e){const t=e.attributes.position.array,s=e.index.array,o=new Float32Array(t.length);for(let a=0;a<s.length;a+=3){const i=3*s[a],l=3*s[a+1],c=3*s[a+2],n=t[c]-t[l],f=t[c+1]-t[l+1],d=t[c+2]-t[l+2],u=t[i]-t[l],h=t[i+1]-t[l+1],p=t[i+2]-t[l+2],m=f*p-d*h,g=d*u-n*p,v=n*h-f*u;for(let M=a;M<a+3;M++){const w=3*s[M];o[w]+=m,o[w+1]+=g,o[w+2]+=v}}for(let a=0;a<o.length;a+=3){const i=o[a],l=o[a+1],c=o[a+2],n=1/(Math.sqrt(i*i+l*l+c*c)||1);o[a]=i*n,o[a+1]=l*n,o[a+2]=c*n}const r=new Dt(o,3);r.needsUpdate=!0,e.setAttribute("normal",r)}function Qn(e,t,s=!1,o=!1){const{width:r,height:a}=e.parameters,i=t.connected?Pt/Fe:16,l=v=>{if(t.connected)return aa(o?Math.max(v/2,2112):v/2,Fe);const M=[-v/2];for(let w=-i;w<=i;w++)Math.abs(w*Fe)<v/2&&M.push(w*Fe);return M.push(v/2),M},c=l(r),n=l(a),f=[],d=[],u=[],h=n.length;function p(v,M){const w=s?v:-v,S=-M,y=f.length/3;return f.push(w,S,t(v,M)),d.push(w/r+.5,S/a+.5),y}for(const v of c)for(const M of n)p(v,M);function m(v,M,w){s?u.push(v,w,M):u.push(v,M,w)}for(let v=0;v<c.length-1;v++)for(let M=0;M<h-1;M++){const w=v*h+M,S=w+h,y=w+h+1,j=w+1,b=c[v],x=n[M],k=c[v+1],P=n[M+1];if(k-b===Fe&&P-x===Fe||Math.max(Math.abs(b),Math.abs(x),Math.abs(k),Math.abs(P))>i*Fe){m(w,S,y),m(w,y,j);continue}const C=Fe*(Math.floor(b/Fe)-Math.floor(x/Fe));if(b-P>=C||k-x<=C){m(w,S,y),m(w,y,j);continue}const _=[[w,b,x],[S,k,x],[y,k,P],[j,b,P]],A=[],N=[];for(let R=0;R<4;R++){const[O,q,Y]=_[R],[,oe,ne]=_[(R+1)%4],ge=q-Y-C,ve=oe-ne-C;if(ge>=0&&A.push(O),ge<=0&&N.push(O),ge*ve<0){const we=p(q+(oe-q)*ge/(ge-ve),Y+(ne-Y)*ge/(ge-ve));A.push(we),N.push(we)}}for(const R of[A,N])for(let O=2;O<R.length;O++)m(R[0],R[O-1],R[O])}const g=new ft;return g.setAttribute("position",new He(f,3)),g.setAttribute("uv",new He(d,2)),g.setIndex(u),yi(g),g.parameters={...e.parameters},o&&!s&&(g.orbitSurface=xi(c,n,g.attributes.position)),g}function wi(e,t,s){if(!t)return;const o=new Map;function r(i){if(!i?.isMesh||i.geometry.type!=="PlaneGeometry"||i.rotation.x!==-Math.PI/2||!i.userData.reviewGround&&!i.material.isShadowMaterial&&i.name!=="site-weather-ground"&&!(i.userData.siteBackdrop&&i.position.y===.025))return;const l=i.geometry,c=Qn(l,t,!1,!!i.userData.reviewGround);let n;t.connected&&i.userData.reviewGround&&s?.grain&&i.material?.isMeshBasicMaterial&&(li(c,s),n=di(i,{...s,geometry:c})),o.set(i,{original:l,placed:c,reset:n}),i.geometry=c}const a=i=>r(i.child);return e.traverse(r),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[i,{original:l,placed:c,reset:n}]of o)n?.(),i.geometry===c&&(i.geometry=l),c.dispose();o.clear()}}function wo(e){if(!e?.texture?.image||typeof document>"u")return null;const t=256,s=document.createElement("canvas");try{s.width=s.height=t;const o=s.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,t,t);const r=o.getImageData(0,0,t,t).data;return(a,i)=>{const l=Math.floor(t*(a-e.west)/(e.east-e.west)),c=Math.floor(t*(e.north-i)/(e.north-e.south));if(!(l>=0&&c>=0&&l<t&&c<t))return null;const n=4*(l+c*t),f=r[n],d=r[n+1],u=r[n+2];return r[n+3]>200&&d>34&&d<151&&d>f*1.04&&d>u*1.18&&d-u>14}}catch{return null}finally{s.width=s.height=0}}const on=e=>e?.points?.length&&e.points.every(t=>t?.length===2&&t.every(Number.isFinite)),kn=(e,t,s)=>[...new Set([...e||[],...t||[],...s||[]])].filter(on),wt=135;function Mi({data:e,terrain:t,level:s,bearing:o=180,offset:r=[0,0],w:a,d:i,atlas:l,renderer:c,season:n,layout:f,sun:d,weather:u,night:h}={}){if(!e||!(a>0&&i>0)||!r.every(Number.isFinite)||!Number.isFinite(o))return null;const p=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem,m=da(p),g=c?.capabilities?.maxTextureSize??4096;if(m<2||g<1024)return null;const v=m===2||g<2048,M=v?38:90,w=v?6:12,S=v?28:64,y=I=>mt(I,o,r),j=s||f?.level||(()=>0),b=e.full||e,x=(e.roads||[]).filter(on),{visual:k}=Un({...e,roads:x,full:e.full&&{...b,roads:b.roads||x}}),P=$o(k,y,a,i,r),C=kn(b.buildings,e.buildings,e.extra),_=kn(b.land,e.land,e.distantBeach),A=_.filter(I=>I.kind==="wood"),N=_.filter(I=>I.kind==="field"),R=[],O=[],q=[],Y=[],oe=[];function ne(I,L=0,$=!0,te=!1){let Z=1/0,le=-1/0,de=1/0,ce=-1/0;for(const[Ae,Se]of I.points)Z=Math.min(Z,Ae),le=Math.max(le,Ae),de=Math.min(de,Se),ce=Math.max(ce,Se);const[ie,he]=r;ie<Z-wt-L||ie>le+wt+L||he<de-wt-L||he>ce+wt+L||R.push({row:I,l:Z-L,r:le+L,b:de-L,t:ce+L,pad:L,closed:$,fence:te})}for(const I of[...C,...(e.distantBuildings||[]).filter(on)])ne(I,.45);for(const I of[..._,...(t?.coast||[]).filter(on)])(!I.kind||I.ocean||["water","beach"].includes(I.kind))&&ne(I,1);for(const I of kn(b.roads,k.roads,e.distantRoads))ne(I,(I.width||5)/2+.45,!1);for(const I of P)ne({points:[I.a,I.b]},I.width/2+.22,!1,I.kind==="fence");for(const I of e.gates||[])ne({points:[I]},2.5,!1);for(const I of e.gaps||[])ne({points:[[I.west,I.north],[I.east,I.north],[I.east,I.south],[I.west,I.south]]});f?.group?.traverse?.(I=>{for(const L of I.userData.treeShadows||[])O.push(L)});function ge(I,L,$=!1){const[te,Z]=I,[le,de]=y(I);if(Math.hypot(le,de)+L>wt||Math.max(Math.abs(te),Math.abs(Z))+L>nt||Math.abs(le)<a/2+15+L&&Math.abs(de)<i/2+15+L)return;for(const ie of R){if(te+L<ie.l||te-L>ie.r||Z+L<ie.b||Z-L>ie.t||$&&ie.fence)continue;if((ie.row.points.length===1?(te-ie.row.points[0][0])**2+(Z-ie.row.points[0][1])**2:Te(ie.row,I,ie.closed))<=(ie.pad+L)**2)return}if(O.some(ie=>(ie.x-le)**2+(ie.z-de)**2<(ie.r+L+.28)**2))return;const ce=j(le,de);if(Number.isFinite(ce)){for(const[ie,he]of[[L,0],[0,L],[-L,0],[0,-L]]){const Ae=j(le+ie,de+he);if(!Number.isFinite(Ae)||Math.abs(Ae-ce)>L*.65+.1)return}return{x:le,y:ce,z:de,r:L}}}let ve=0;for(const I of P){if(I.kind!=="fence"||ve>=S)continue;const[L,$]=I.a,te=I.b[0]-L,Z=I.b[1]-$,le=Math.hypot(te,Z),de=Math.ceil(le/2.5);for(let ce=0;ce<=de&&ve<S;ce++){const ie=ge([L+te*ce/de,$+Z*ce/de],.12,!0);if(!ie)continue;const{x:he,y:Ae,z:Se}=ie;O.push(ie),ve++,Y.push([he,Ae+.56,Se,.105,1.62,.105,0,6909545],[he,Ae+1.4,Se,.14,.07,.14,0,9738644])}}const we=(I,L)=>I[0]-L[0]||I[1]-L[1],V=Rn(x);let fe=V;V.length===x.length?k.roads!==x&&(fe=Rn(k.roads)):V.some(I=>I.points.length>2)&&(fe=Un({roads:V}).visual.roads);for(const I of fe){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!["minor","service","tertiary","secondary"].includes(I.roadClass)||!(I.width>=2&&I.width<=14)||q.length>=w)continue;let L=14,$=0;const te=I.points.reduce((Z,le,de,ce)=>de?Z+Math.hypot(le[0]-ce[de-1][0],le[1]-ce[de-1][1]):0,0);for(let Z=1;Z<I.points.length&&q.length<w;Z++){const[le,de]=I.points[Z-1],ce=I.points[Z][0]-le,ie=I.points[Z][1]-de,he=Math.hypot(ce,ie);if(he>0&&he<2e3){for(;L<he&&q.length<w;L+=34)if(!($+L<4||te-$-L<4)&&!(L<4&&Z>1&&!En(I.points[Z-2],I.points[Z-1],I.points[Z]))&&!(he-L<4&&Z+1<I.points.length&&!En(I.points[Z-1],I.points[Z],I.points[Z+1])))for(const Ae of[1,-1]){const Se=Ae*(I.width/2+4.6),be=ge([le+(L*ce-Se*ie)/he,de+(L*ie+Se*ce)/he],1.24);if(!be||q.some(ze=>Math.hypot(ze.x-be.x,ze.z-be.z)<23))continue;const{x:Ce,y:Ie,z:Re}=be,Ee=8.65+.36*Math.sin(Ce+Re),Ne=-Math.atan2(ie,ce)-o*Math.PI/180+Math.PI/2;O.push(be),q.push(be),Y.push([Ce,Ie+Ee/2-.3,Re,.21,Ee+.6,.21,0,10328462,!0],[Ce,Ie+Ee-.43,Re,2.15,.13,.13,Ne,7169886]);for(const ze of[-.91,-.49,.49,.91])Y.push([Ce+Math.cos(Ne)*ze,Ie+Ee-.25,Re-Math.sin(Ne)*ze,.11,.24,.11,0,7831413]);break}$+=he,L-=he}}}const xe=wo(l?.near),z=wo(l?.far),T=(I,L)=>xe?.(I,L)??z?.(I,L),K=(I,L)=>I.some($=>Te($,L,!0)===0);let B=13791;const W=()=>(B=B*16807%2147483647)/2147483647;function Q(I,L){if(!(At(e.coverGrid,...I,"field")>.4||N.some($=>Te($,I,!0)<=L*L)))return ge(I,L)}function E(I){O.push(I);const{x:L,y:$,z:te,r:Z}=I;oe.push([L,$-.15,te,Z,.48+Z*(.55+.5*W()),Z*(.72+.28*W()),W()*6.283,new ke(.78+.42*W(),.8+.32*W(),.76+.38*W())])}const U=[];for(const I of fe){if(I.bridge||I.tunnel||I.ramp||I.motorroad||!(I.width>=2&&I.width<=24)||!["minor","service","tertiary","secondary","primary","residential"].includes(I.roadClass))continue;const L=[];let $=6;for(let te=1;te<I.points.length;te++){const[Z,le]=I.points[te-1],de=I.points[te][0]-Z,ce=I.points[te][1]-le,ie=Math.hypot(de,ce);if(ie>0&&ie<2e3){for(;$<ie;$+=11){const he=$;for(const Ae of[-1,1]){const Se=Ae*(I.width/2+3.1),be=[Z+(he*de-Se*ce)/ie,le+(he*ce+Se*de)/ie],Ce=Math.hypot(be[0]-r[0],be[1]-r[1]);Ce<wt&&L.push({p:be,dist:Ce})}}$-=ie}}L.sort((te,Z)=>te.dist-Z.dist||we(te.p,Z.p)),L.forEach((te,Z)=>U.push({...te,rank:Z}))}for(const{p:I}of U.sort((L,$)=>L.rank-$.rank||L.dist-$.dist||we(L.p,$.p))){if(oe.length>=(v?16:32))break;if(K(N,I))continue;const L=Q(I,1.32+W()*1.15);!L||oe.some(([$,,te])=>Math.hypot(L.x-$,L.z-te)<8)||E(L)}const F=oe.length;if(xe||z||A.length||e.coverGrid?.length)for(let I=0;I<(v?380:760)&&oe.length<M;I++){const L=I*2.399963,$=16+116*Math.sqrt(W()),te=r[0]+$*Math.cos(L),Z=r[1]+$*Math.sin(L),le=[te,Z];if(At(e.coverGrid,te,Z)<.55&&!K(A,le)&&(!T(te,Z)||[[2,0],[-2,0],[0,2],[0,-2]].filter(([ce,ie])=>T(te+ce,Z+ie)).length<3))continue;const de=Q(le,1.25+2.42*W());de&&E(de)}if(!oe.length&&!Y.length)return null;const X=new It,H=new Kn,J=new ke;X.name="근경 식생·도로변 시설",X.userData.siteBackdrop=!0,X.userData.counts={trees:oe.length,roadside:F,poles:q.length,posts:ve},X.position.set(a/2,0,i/2),X.scale.x=-1;function re(I,L,$,te){const Z=new zt(L,$,te.length);Z.name=I,Z.receiveShadow=!0,Z.userData.siteBackdrop=Z.userData.__noGtao=!0,te.forEach(([le,de,ce,ie,he,Ae,Se,be],Ce)=>{H.position.set(le,de,ce),H.scale.set(ie,he,Ae),H.rotation.y=Se,H.updateMatrix(),Z.setMatrixAt(Ce,H.matrix),Z.setColorAt(Ce,J.set(be))}),L.morphAttributes.position&&(te.forEach((le,de)=>Z.setMorphAt(de,{morphTargetInfluences:[le[8]?1:0]})),Z.morphTexture.needsUpdate=!0),X.add(Z)}Y.length&&re("도로변 전주·울타리 기둥",ks(Y),new pt,Y);let ee;if(oe.length){const I=na(X,null);X.userData.applySeason({season:n});const L=[];for(let $=0;$<2&&$<oe.length;$++){const te=Tn();Ln(te,0,0,.68,$?2:89,0,!1);for(let ce=0;ce<($?4:6);ce++){const ie=ce*2.4+$,he=.38+.13*Math.sin(5*ce+$),Ae=te.pos.length;Ln(te,0,0,he,21+ce*3,ie,!1,1.04+.23*Math.cos(ce*3+$));for(let Se=Ae;Se<te.pos.length;Se+=3){const be=Math.min(1,Math.max(0,(te.pos[Se+1]-1.1)*1.6))*(.97-he);te.pos[Se]+=be*Math.cos(ie),te.pos[Se+2]+=be*Math.sin(ie)}}let Z=0;for(let ce=1;ce<te.pos.length;ce+=3)Z=Math.max(Z,te.pos[ce]);const le=oe.filter((ce,ie)=>ie%2===$);for(const[ce,,ie,he,Ae]of le)L.push({x:ce,z:ie,r:he,h:Z*Ae});Vn(X,"근경 수목",te,I);const de=X.children.at(-1);X.remove(de),re(de.name,de.geometry,de.material,le)}if(delete X.userData.treeShadows,c?.domElement&&(ee=ea([],L)),ee){if(s){const $=ee.mesh.geometry;ee.mesh.geometry=Qn($,s,!0),$.dispose()}ee.mesh.name="근경 수목 그림자",ee.paint(u,h,d?.dir?{dir:[-d.dir[0],d.dir[1],d.dir[2]]}:d,n),X.add(ee.mesh)}}return{group:X,dispose(){X.removeFromParent(),ee&&(X.remove(ee.mesh),ee.dispose(),ee=null);for(const I of X.children)I.dispose(),I.geometry.dispose(),I.material.dispose();X.clear()}}}const ki=["asphalt","concrete","soil","gravel","grass"];function Si(e,t,s){return t>e*.96&&t>s*1.095&&t>45?4:e>s*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function zi(e,t,s,o){return o<2048||s&&Math.min(e,t)<640?1024:2048}function ji(e){const t=document.createElement("canvas");t.width=t.height=32;const s=t.getContext("2d",{willReadFrequently:!0});s.drawImage(e.near.texture.image,0,0,32,32);const o=s.getImageData(0,0,32,32).data,r=[0,0,0,0,0];for(let a=0;a<o.length;a+=4)r[Si(...o.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,i)=>r[i]-r[a]).slice(0,2)]}async function Ai(e,t,s,o){const r="./ground-pbr/"+e+"/"+ki[t]+"-"+s+".webp",a=await fetch(r,{mode:"same-origin",credentials:"omit",signal:o});if(!a.ok)throw Error("material");const i=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||i.width!==e||i.height!==e)throw Error("material size");const l=document.createElement("canvas");l.width=l.height=e;try{const c=l.getContext("2d",{willReadFrequently:!0});return c.drawImage(i,0,0),c.getImageData(0,0,e,e).data}finally{l.width=l.height=0}}finally{i.close()}}async function Ci(e,t,s,o,r){const a=e*e*4,i=new Uint8Array(a*t.length);for(const[c,n]of t.entries())i.set(await Ai(e,n,s,o),c*a);const l=new ma(i,e,e,t.length);return l.wrapS=l.wrapT=Ot,l.generateMipmaps=!0,l.minFilter=gt,l.magFilter=xt,l.anisotropy=r,s==="color"&&(l.colorSpace=hn),l.needsUpdate=!0,l}function Pi(e,t,s,o){const r=e.domElement,a=new AbortController,{signal:i}=a,l={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Oe},scanReady:{value:0},scanLight:{value:new Oe(...o.dir).normalize()}};let c=!1,n=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=ji(t),h=e.capabilities.getMaxAnisotropy(),p=zi(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);l.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>Ci(p,u,g,i,h)));if(n||i.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}l.scanColor.value=m[0].value,l.scanNormal.value=m[1].value,l.scanReady.value=1,r.dataset.groundDetail=String(p),s()}catch{n||(r.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:l,consider(d){c||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(c=!0,r.dataset.groundDetail="loading",f())},dispose(){n=!0,a.abort(),l.scanReady.value=0,l.scanColor.value?.dispose(),l.scanNormal.value?.dispose(),c&&delete r.dataset.groundDetail}}}const Fi=`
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
`;async function _i(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:s},o]=await Promise.all([ha(()=>import("./HDRLoader-4uC01bfv.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const r=await o.arrayBuffer();if(e.aborted||r.byteLength!==1435119)return null;const{data:a,width:i,height:l,type:c}=new s().parse(r);if(i!==1024||l!==512||a.length!==4*i*l)return null;const n=new Ft(a,i,l,ga,c);return n.colorSpace=xa,n.wrapS=Ot,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=gt,n.magFilter=xt,n.needsUpdate=!0,new Wt({side:Uo,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new ke},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Mo(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function Di({skyScene:e,renderer:t,wake:s}){const o=e?.children.find(v=>v.isMesh&&v.geometry?.type==="SphereGeometry"),r=t?.domElement;let a=0,i=null,l=null,c=null,n=null,f,d=!1;function u(){a++,i&&o.material===l&&(o.material=i),i=null}function h(){r?.dataset?.aerial!=="active"&&u()}r?.addEventListener?.("neo-aerial",h);function p(){if(!c){const v=n=new AbortController;f=setTimeout(()=>v.abort(),12e3),c=_i(v.signal).then(M=>M&&(d||v.signal.aborted)?(M.uniforms.skyHDR.value.dispose(),M.dispose(),null):l=M).catch(()=>null).finally(()=>clearTimeout(f))}return c}async function m(v,M=v){const w=i?.uniforms??o?.material?.uniforms,S=w?.night?.value||(w?.cover?.value??0)>.5;if(d||S||!o||r?.dataset?.aerial!=="active"||!Mo(v,M))return u(),!1;const y=++a,j=o.material,b=l||await p();if(!b||d||y!==a||r.dataset.aerial!=="active"||o.material!==j||!Mo(v,M))return!1;j!==b&&(i=j);const x=b.uniforms;return x.horizon.value.copy(i.uniforms?.horizon?.value??new ke(12374749)),x.yaw.value=609.5/1024-Math.atan2(v.dir[2],v.dir[0])/(2*Math.PI),x.targetAlt.value=v.alt*Math.PI/180,o.material=b,s?.(),!0}function g(){d||(d=!0,u(),r?.removeEventListener?.("neo-aerial",h),clearTimeout(f),n?.abort(),l?.uniforms.skyHDR.value.dispose(),l?.dispose(),l=c=n=null)}return{show:m,pause:u,dispose:g}}const ko=[60,80],qn=`smoothstep(${ko[0]}.,${ko[1]}.,length(blendView))`,Sn=new WeakMap;function sa(e){return Sn.has(e)||Sn.set(e,{value:0}),Sn.get(e)}function So(e,t=0){sa(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function Ii(e,t,s,o,r){const a=new Map;function i(c){const n=t?.__neoTexCache?.near,f=c?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!c.userData.siteBackdrop||a.has(c))return;const d=f.clone(),u=c.geometry.parameters,h=c.position,p=({position:m})=>new Oe((m.x-h.x)/u.width,(m.z-h.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:s==="rain"?7702166:s==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=sa(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:p(r[0])},m.uniforms.yardFill={value:p(r[1])},m.uniforms.yardRatio={value:new Gt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${qn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},c.material=d,a.set(c,()=>{c.material===d&&(c.material=f),d.dispose()})}for(const c of e.children)i(c);const l=c=>i(c.child);return e.addEventListener("childadded",l),()=>{e.removeEventListener("childadded",l);for(const c of a.values())c();a.clear()}}const Xn=Math.PI/180,Ei=2*Math.PI*6378137,Ri=Math.atan(Math.sinh(Math.PI))/Xn,Ni=19,Bi=(e,t)=>(e%t+t)%t,st=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function Ui(e,t){const s=2**t;return{n:s,step:e.metres/s,x:e.x*s,y:e.y*s}}function Ti(e,t,s){const{c:o,s:r}=e;return[-t*o+s*r,-t*r-s*o]}function ia(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function Li(e,t){return ia(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function ra(e,t,[s,o,r]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[s,o],[s+r,o],[s+r,o+r],[s,o+r]]}}function zo(e,t,s,o,r){const{x:a,y:i,n:l,step:c}=Ui(e,t),n=o/c,f=Math.floor(a-n),d=Math.ceil(a+n),u=Math.max(0,Math.floor(i-n)),h=Math.min(l,Math.ceil(i+n)),p=d-f,m=h-u;if(p<1||m<1||p>l||p*m>r)return null;const g=(w,S)=>Ti(e,(w-a)*c,(i-S)*c),v=[];for(let w=u;w<h;w++)for(let S=f;S<d;S++){const y={z:t,x:Bi(S,l),y:w},j=[g(S,w),g(S+1,w),g(S+1,w+1),g(S,w+1)];v.push(ra({tile:y,col:S-f,row:w-u,inner:s,outer:o,corners:j},y,[0,0,1]))}const M={z:t,columns:p,rows:m,metresPerTile:c,west:(f-a)*c,north:(i-u)*c,corners:[g(f,u),g(d,u),g(d,h),g(f,h)]};return{cells:v,bounds:M}}function Vi(e={}){const{origin:t,offset:s=[0,0],bearing:o=180,nearRadius:r=170,farRadius:a=920,farZoom:i=16,maxTiles:l=74}=e||{},{longitude:c,latitude:n}=t||{};if(!Array.isArray(s)||s.length!==2||![c,n,o,r,a,...s].every(Number.isFinite)||Math.abs(c)>180||Math.abs(n)>Ri||!(r>0&&a>r)||![16,17].includes(i)||!Number.isSafeInteger(l)||l<0)return st("invalid");const f=n*Xn,d=o%360*Xn,u=Ei*Math.cos(f),h={metres:u,c:Math.cos(d),s:Math.sin(d),x:(c+180)/360+s[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-s[1]/u};if(Math.abs(s[0])>u/2||a>=u/2||h.y-a/u<0||h.y+a/u>1)return st("extent");const p=zo(h,Ni,0,r,l);if(!p)return st("budget");const m=p.cells;for(let g=i;g>=16;g--){const v=zo(h,g,r,a,l-m.length);if(!v)continue;const M=v.cells;return{mode:"aerial",reason:null,frame:h,nearRadius:r,farRadius:a,farZoom:g,near:m,far:M,nearGrid:p.bounds,farGrid:v.bounds,tiles:[...m,...M].map(w=>w.tile)}}return st("budget")}function Gi(e,t){if(e?.mode!=="aerial")return st(e?.reason||"invalid");const s=t?.tiles;if(!Array.isArray(s)||s.length!==e.tiles.length)return st("incomplete");const o=[...e.near,...e.far],r=[];for(let a=0;a<o.length;a++){const i=o[a],l=s[a];if(!l||typeof l!="object"||"bitmap"in l&&!l.bitmap)return st("missing");if(!ia(i.tile,l.tile))return st("mismatch");const c=Li(i.tile,l.source);if(!c)return st("mismatch");r.push(ra(i,l.source,c))}return{...e,near:r.slice(0,e.near.length),far:r.slice(e.near.length)}}function Oi(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Wi({z:e,x:t,y:s}){const o=Oi(e);if(![t,s].every(r=>Number.isInteger(r)&&r>=0&&r<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:s}}const Mt=({z:e,x:t,y:s})=>[e,s,t].join("/"),jo=({z:e,x:t,y:s})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(s/2)});function mn(e){try{e?.close()}catch{return!1}}async function qi(e,t,s,o){const r=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=r?.headers?.get("Content-Type")||"";if(o.aborted||!r?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return r?.body?.cancel?.()?.catch?.(()=>!1),null;const i=await r.blob();if(o.aborted||!(i?.size>=4096))return null;const l=await s(i,{signal:o});return!l||!Number.isInteger(l.width)||l.width<2||l.height!==l.width||l.width%2!==0?(mn(l),null):l}function Xi(e,t,s){return new Promise(o=>{const r=new AbortController;let a=!1;function i(n){if(a){mn(n);return}a=!0,clearTimeout(c),s.delete(l),o(n)}function l(){i(null),r.abort()}const c=setTimeout(l,t.timeoutMs);s.add(l),qi(e,t.fetchImpl,t.decode,r.signal).then(i,()=>i(null))})}function Hi(e,t,s){s.users++;const o=e.z!==t.z,r=s.image.width/(o?2:1),a=s.image.height/(o?2:1);let i=!1;return{tile:e,source:t,sw:r,sh:a,sx:o?e.x%2*r:0,sy:o?e.y%2*a:0,get bitmap(){return i?null:s.image},release(){i||(i=!0,--s.users===0&&(mn(s.image),s.image=null))}}}function Ki({urlFor:e,fetchImpl:t,decode:s=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:r=4}={}){if(!Number.isInteger(r)||r<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:s,timeoutMs:o},i=new Set;let l=0;function c(){for(;l<r&&i.size;){const u=i.values().next().value;i.delete(u),u()}}function n(u,h){return new Promise((p,m)=>{function g(){i.delete(v),p(null)}function v(){h.delete(g),l++,u().then(p,m).finally(()=>{l--,c()})}i.add(v),h.add(g),c()})}async function f(u,{signal:h}={}){const p=Array.from(u,Wi),m=new Set,g=new Map,v=()=>{for(const y of m)y();m.clear()};function M(){if(h?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function w(y,j){if(!e||!t||h?.aborted)return null;let b;try{b=e({...y,path:Mt(y)})}catch{return null}if(!b)return null;for(let x=0;x<j&&!h?.aborted;x++){const k=await Xi(b,a,m);if(k)return{image:k,users:0}}return null}async function S(y,j){const b=[];for(const P of y){const C=Mt(P);g.has(C)||(g.set(C,null),b.push(P))}let x=0;async function k(){for(;x<b.length&&!h?.aborted;){const P=b[x++],C=await n(()=>w(P,j),m);g.set(Mt(P),C)}}await Promise.all(Array.from({length:Math.min(r,b.length)},k)),M()}M(),h?.addEventListener("abort",v,{once:!0});try{await S(p,2);const y=p.filter(b=>b.z>0&&!g.get(Mt(b)));y.length&&await S(y.map(jo),1),M();const j=p.map(b=>{const x=g.get(Mt(b))||!b.z?b:jo(b),k=g.get(Mt(x));return k?Hi(b,x,k):null});return{tiles:j,release(){for(const b of j)b?.release()}}}finally{h?.removeEventListener("abort",v);for(const y of g.values())y&&!y.users&&mn(y.image);g.clear()}}async function d(u,h){return(await f([u],h)).tiles[0]}return{loadTile:d,loadTiles:f}}const $i=Ki({urlFor:({path:e})=>Ya({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),kt=256;function $t(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Yi(e){const t=[];function s(){e?.removeEventListener("abort",s);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:s}}function Ao(e,t,s,o,[r,a],i){const l=document.createElement("canvas");l.width=e.columns*kt,l.height=e.rows*kt;try{const c=l.getContext("2d");if(!c)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:h,row:p}=t[u],{bitmap:m,sx:g,sy:v,sw:M,sh:w}=s[o+u];c.drawImage(m,g,v,M,w,h*kt,p*kt,kt,kt)}if(c.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Hn(l);i.push(n),n.colorSpace=hn,n.flipY=!1;const f=e.west+r,d=e.north+a;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(c){throw l.width=l.height=0,c}}async function Zi({pin:e,offset:t=[0,0],bearing:s=180,signal:o}={}){if($t(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const r=Vi({origin:e,offset:t,bearing:s,nearRadius:110,farRadius:850,farZoom:16});if(r.mode!=="aerial")return null;const a=[...t],{textures:i,dispose:l}=Yi(o);let c,n=!1;try{c=await $i.loadTiles(r.tiles,{signal:o}),$t(o);const f=Gi(r,c);if(f.mode!=="aerial")return null;const d=Ao(f.nearGrid,f.near,c.tiles,0,a,i),u=Ao(f.farGrid,f.far,c.tiles,f.near.length,a,i);return $t(o),o?.addEventListener("abort",l,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:l}}catch(f){if($t(o),f?.name==="AbortError")throw f;return null}finally{c?.release(),n||l()}}const Co=3;function Ji({radius:e=50,w:t,d:s,offset:o=[0,0],bearing:r=180}){if(![e,t,s,r,...o].every(Number.isFinite)||o.length!==2||t<=0||s<=0||e<40||e>70)throw Error("invalid geometry");const a=r*Math.PI/180;return{radius:e,inner:e-Co,outer:e+Co,x:t/2,z:s/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Qi(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const s=!!(e.near||e.far),o=s?e.near:e,r=s?e.far:e;for(const a of[o,r]){const i=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(i?.width)||!Number.isInteger(i?.height)||i.width<1||i.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<r.west||o.east>r.east||o.north>r.north||o.south<r.south)throw Error("misaligned bounds");if(Math.min(t.east-r.west,r.east-t.east,t.north-r.south,r.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:r}}function er(e,{near:t,far:s}){const o=r=>new no(r.west,r.north,1/(r.east-r.west),1/(r.south-r.north));return{blendCentre:{value:new Gt(e.x,e.z)},blendGrid:{value:new no(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(s)},blendRange:{value:new Gt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:s.texture}}}function zn(e,t,s){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+s)}function tr(e,t,s){const o=e.clone(),r=t==="road"||t==="walk",a=!!s.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,o.onBeforeCompile=function(i,l){if(e.onBeforeCompile.call(this,i,l),Object.assign(i.uniforms,s),i.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+zn(i.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){i.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+zn(i.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${qn});`);return}i.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?Fi:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+zn(i.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${qn};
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
     ${t==="ground"&&i.fragmentShader.includes("vSlope;")?`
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
  `)},o}function nr({ground:e,group:t,options:s,atlas:o,detail:r,verify:a}){const i=Ji(s);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const l=Qi(o,i),c={...er(i,l),...r?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:p,material:m,mat:g}of n)p.material===g&&(p===e&&(m.map=g.map),p.material=m),g.dispose()}}function h(p,m){const{material:g}=p;if(Array.isArray(g)||p.isInstancedMesh)throw Error("unsupported surface");const v=tr(g,m,c);n.push({mesh:p,material:g,mat:v})}try{h(e,"ground"),t.traverse(p=>{if(!p.isMesh)return;const m=p.geometry.attributes;m.roadInfo?h(p,"road"):m.edge?h(p,"walk"):m.cover?h(p,"cover"):p.name==="지도 해변"?h(p,"beach"):p.userData.siteBackdrop&&p.material.isMeshBasicMaterial&&p.material.map?.isCanvasTexture&&p.material.transparent&&!p.material.depthWrite&&p.renderOrder===4&&p.position.y===.145&&h(p,"shadow")});for(const p of n)p.mesh.material=p.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return r&&(e.onBeforeRender=function(p,m,g,...v){f?.call(this,p,m,g,...v),r.consider(g)}),{restore:u}}catch(p){throw u(),p}}function or(e,t,s){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const r=new va(2,2),a=e.getRenderTarget(),i=e.debug,l=i.onShaderError,c=i.checkShaderErrors;let n=!0;try{return i.onShaderError=()=>{n=!1},i.checkShaderErrors=!0,e.setRenderTarget(r),e.render(t,s),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),i.checkShaderErrors=c,i.onShaderError=l,r.dispose()}}function Yt(e=180){const o=Math.PI/180,r=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(r)*a,Math.sin(46.2*o),-Math.cos(r)*a]}}function ar(e){return(e.buildings||[]).filter(s=>Number(s.height)>=40).length>=3||!e.buildings?.length?40:50}const Zt=new WeakMap;function sr(e,t,s){let o=Zt.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,i=setTimeout(()=>a.abort(),3e4),l=Zi({...s,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(i));o={key:t,controller:a,pending:l},Zt.set(e,o)}const r=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==r||Zt.get(e)!==o||(Zt.delete(e),o.controller.abort())}}}function ir({scene:e,skyScene:t,camera:s,renderer:o,w:r,d:a},i,l){const c=o.domElement;let n,f,d,u,h,p=0;function m(S){!c?.dataset||c.dataset.aerial===S||(c.dataset.aerial=S,c.dispatchEvent(new Event("neo-aerial")))}function g(){h?.dispose(),h=null,n?.release(),n=null}function v(){++p,So(e),f&&(f.nature?.dispose(),f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function M(){v(),u?.dispose(),u=null,d=null,h?.dispose(),h=null;const S=n;n=null,S&&queueMicrotask(S.release)}function w(S,y,j){const{pin:b,offset:x=[0,0],bearing:k=180,data:P}=S;if(!y||!P||!b||S.regional||!lo(globalThis.location)){M();return}if(d===S){m("fallback");return}d=null;const C=[b.latitude,b.longitude,...x].join("/"),_=++p;C!==n?.key&&(g(),n=sr(c,C,{pin:b,offset:x,bearing:k})),m("loading"),n.pending.then(A=>{if(_===p){try{if(!A||!lo(globalThis.location)){d=S,g(),m("fallback");return}const N={w:r,d:a,bearing:k,offset:x,radius:ar(P)},R=!S.day||S.day==="now"?Yt(k):S.sun;h??=Pi(o,A,l,R?.dir?R:Yt(k)),R?.dir&&h.uniforms.scanLight.value.set(...R.dir).normalize(),f={layer:nr({ground:i,group:y.group,options:N,atlas:A,detail:h,verify:()=>or(o,e,s)}),layout:y};try{const q=gi({...S,w:r,d:a,level:y.level,atlas:A,renderer:o,sun:R});q&&(q.group.name="site-horizon-belt",e.add(q.group),f.horizon=q)}catch{f.horizon=null}try{f.nature=Mi({...S,w:r,d:a,level:y.level,atlas:A,renderer:o,sun:R,layout:y}),f.nature&&e.add(f.nature.group)}catch{f.nature?.dispose(),f.nature=null}y.setAerial(!0),So(e,N.radius),(!S.day||S.day==="now")&&j(Yt(k)),m("active"),u??=Di({skyScene:t,renderer:o,wake:l}),u.show(Yt(k),S).catch(()=>u?.pause())}catch{const N=!!f;M(),d=S,N&&j(S.sun),m("fallback")}l()}})}return{pause:v,show:w,dispose:M}}const Lt={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},Po={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function rr(e,t){const s=new AbortController,{signal:o}=s,r={url:e,texture:null,dispose(){s.abort(),r.texture?.dispose(),r.texture?.image.close(),r.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const i=await a.blob();if(o.aborted)return;const l=await createImageBitmap(i,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){l.close();return}const c=new Ma(l);c.flipY=!1,c.colorSpace=hn,c.wrapS=Ot,c.needsUpdate=!0,r.texture=c}).catch(()=>{}),r}const jn={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function lr(e){return()=>(e=e*16807%2147483647)/2147483647}function cr(e){const t=Uint8Array.from({length:16384},()=>e()*256),s=new Ft(t,128,128,Bo);return s.wrapS=s.wrapT=Ot,s.generateMipmaps=!0,s.magFilter=xt,s.minFilter=gt,s.needsUpdate=!0,s}const la=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function fr({profile:e,weather:t,night:s,season:o,mapped:r,grain:a,haze:i,horizon:l,lightDir:c,join:n}){return new Wt({side:Uo,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:i,horizon:{value:l},night:{value:s},cover:{value:e.clouds},lightDir:{value:c},sky:{value:s?new ke(529970):new ke(o.sky).lerp(i.value,e.clouds*.83)},autumn:{value:o===Lt.autumn},photoWeight:{value:r||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${la}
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
      }`})}function ur(e,t,s,o){const r=e.material,a=e.material=r.clone();return a.blending=ya,a.blendSrcAlpha=wa,a.customProgramCacheKey=()=>r.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(i,l){r.onBeforeCompile.call(this,i,l),i.uniforms.siteJoin=t,i.uniforms.siteGrain=s,i.uniforms.siteSnow={value:o},i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{r.map=a.map,e.material=r,a.dispose()}}function dr({w:e,d:t,h:s,size:o,weather:r,night:a,grain:i,haze:l,time:c}){const n=new it(new Ct(o*14,o*14),new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:i,haze:l,time:c,height:{value:s},size:{value:o},halfSize:{value:new Gt(e/2,t/2)},snow:{value:r==="snow"},rain:{value:r==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${la}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function hr({size:e,w:t,d:s,h:o,weather:r,random:a,time:i,renderer:l,night:c}){const n=r==="snow",f=n?1:2,d=(l?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const v=g*f*3;u[v]=a()-.5,u[v+1]=a(),u[v+2]=a()-.5,n||u.copyWithin(v+3,v,v+3)}const h=new ft;h.setAttribute("position",new Dt(u,3));const p=new Wt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:i,snow:{value:n},night:{value:c},size:{value:e},room:{value:new Oe(t/2+.35,o+.45,s/2+.35)},ratio:{value:l?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new ka(h,p):new Sa(h,p);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,s/2),m.renderOrder=6,m.frustumCulled=!1,m}function pr(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const r=Math.pow(e(),.83)*45,a=e()*2*Math.PI,i=Math.round(48+r*Math.cos(a)),l=Math.round(48+r*Math.sin(a)),c=72+e()*127+l*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([c,c,c,255],((l+n)*96+i+f)*4)}const s=new Ft(t,96,96);return s.generateMipmaps=!0,s.magFilter=xt,s.minFilter=gt,s.needsUpdate=!0,s}function mr({group:e,w:t,d:s,size:o,season:r,random:a,weather:i},l,c){const n=To.clamp(o*.5,10,19)+6.5,f=r===Lt.winter;for(const d of[-1,0,1]){const u=new It;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?s/2:s+n),u.rotation.y=d*Math.PI/2,e.add(u),l.push({line:u,side:d});const h=(d?s:t)+n*1.4,p=Math.min(18,Math.max(3,Math.floor(h/5.8))),m=new zt(new Dn(.64,1,1,6),new pt({color:6508610}),p*9),g=new zt(new Dn(1,1,.085,16),new pt({color:i==="snow"?14213869:6577746}),p),v=new zt(new Ct,new pt({map:c,alphaTest:.43,side:_t}),p*99),M=new zt(new Ct(5,5),new Wt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),p);M.renderOrder=2,u.add(m,g,v,M);const w=new Kn,S=new Oe(0,1,0),y=new ke,j=(b,x,k,P)=>{const C=k.clone().sub(x);w.position.lerpVectors(x,k,.5),w.scale.set(P,C.length(),P),w.quaternion.setFromUnitVectors(S,C.normalize()),w.updateMatrix(),m.setMatrixAt(b,w.matrix)};for(let b=0;b<p;b++){const x=h*((b+.38+a()*.24)/p-.5),k=a()*3.1,P=3.9+a()*2.7,C=new Oe(x,0,k),_=r.leaves[(b+d+1)%r.leaves.length];w.position.set(x,.043,k),w.rotation.set(0,0,0),w.scale.set(.76,1,.76),w.updateMatrix(),g.setMatrixAt(b,w.matrix),w.position.y=.055,w.rotation.x=-Math.PI/2,w.scale.set(1,1,1),w.updateMatrix(),M.setMatrixAt(b,w.matrix),j(9*b,C,new Oe(x,P*.93,k),P*.018);for(let A=0;A<9;A++){const N=A*2.4+x,R=.45+A*.062,O=P*(f?(1-R)*.29:(1-R)*.41),q=new Oe(x+O*Math.cos(N),P*R,k+O*Math.sin(N));A<8&&j(9*b+A+1,new Oe(x,P*(R-.21),k),q,P*.006);for(let Y=0;Y<11;Y++){w.position.copy(q),w.position.x+=(a()-.5)*1.5,w.position.z+=(a()-.5)*1.5,w.position.y+=a()*.55,w.rotation.set((a()-.5)*2,Y*1.76,a()-.5);const oe=P*(.19+a()*.13)*(f?1.3-R*.84:1);w.scale.set(oe,oe*(f?.75:1),1),w.updateMatrix();const ne=b*99+A*11+Y;v.setMatrixAt(ne,w.matrix),y.setHex(_).multiplyScalar(.69+a()*.46+R*.31),i==="snow"&&y.lerp(new ke(15134450),Y%3===0?.47:.12),v.setColorAt(ne,y)}}}}}function gr({scene:e,skyScene:t,camera:s,renderer:o,w:r,d:a,h:i,sun:l,sunRoof:c}){const n=e.userData.__neoBounds?.topH||i||4,f=Math.max(r,a,n,8),d=t?.children.find(b=>b.isMesh&&b.geometry.type==="SphereGeometry"),u=e.children.find(b=>b.userData.reviewGround),h=u?.material,p=e.children.find(b=>b.material?.isShadowMaterial)?.material,m={value:0};let g=null,v=0,M=null;function w(){M?.dispose(),M=null}function S(){if(!g)return;const{group:b,sky:x,original:k,lights:P,grain:C,foliage:_}=g;e.remove(b),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),h&&h.color.copy(k.ground),p&&(p.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:N,intensity:R}of P)A.color.copy(N),A.intensity=R;b.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),C.value.dispose(),_?.dispose(),g=null}function y(b){if(!g)return!1;const{animated:x,original:k,sky:P,sides:C}=g,_=M?.texture,A=_&&P&&!P.uniforms.strip.value;if(P&&(P.uniforms.photo.value=_||k.sky.map,P.uniforms.withPhoto.value=!!k.sky.map,P.uniforms.strip.value=!!_),s){const N=s.position,R=N.x-r/2,O=N.z-a/2,q=Math.hypot(R,N.y-n*.4,O);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(N.y)/(f*5.75))),o&&g.darkMap){const Y=To.smoothstep(q/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*Y)}e.fog.near=Math.max(f*.06,q-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:Y,side:oe}of C)Y.visible=N.y>n+9||(oe?oe*R:O)<Math.hypot(R,O)*.25}if(x){const N=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(b)?b:(N-v)/1e3)),v=N}return x||!!A}function j(b){if(S(),!b){M&&queueMicrotask(()=>{g||w()});return}const{weather:x="clear",night:k=!1,mapped:P=!1}=b,C=Object.hasOwn(jn,x)?jn[x]:jn.clear,_=Object.hasOwn(Lt,b.season)?Lt[b.season]:Lt.summer,A=lr(32873),N=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,R={sky:d?.material,fog:e.fog,ground:h?.color.clone(),shadow:p?.opacity,exposure:o?.toneMappingExposure},O=[l,c].filter(Boolean).map(B=>({light:B,color:B.color.clone(),intensity:B.intensity})),q=l?l.position.clone().sub(l.target.position).normalize():new Oe(.5,.8,-.3).normalize(),Y=new It,oe=[];Y.name="site-atmosphere";const ne={value:cr(A)},ge={value:new ke(Wo(x,k))},ve=ge.value.clone();if(!P&&x!=="fog"){const B=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;ve.lerp(new ke(B),.89)}const we={value:0};!P&&x!=="fog"&&d&&h?.isMeshBasicMaterial&&s&&(R.resetPaving=ur(u,we,ne,x==="snow"));const V={size:f,w:r,d:a,h:n,season:_,profile:C,weather:x,night:k,mapped:P,group:Y,renderer:o,random:A,time:m,grain:ne,haze:ge,horizon:ve,lightDir:q,join:we},fe=d?fr(V):null,xe=fe&&!k&&!P&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(Po,b.season)?Po[b.season]:null;(M?.url||null)!==xe&&(w(),xe&&(M=rr(xe,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const z=P||xe?null:pr(A),T=b.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:R,group:Y,sky:fe,mapped:P,darkMap:k&&P,grain:ne,foliage:z,lights:O,sides:oe,join:we,range:C.range,animated:N,minSpan:x==="fog"?10:P?T:17},d&&(d.material=fe),e.fog=new ba(ve,0,f*C.range),o&&(o.toneMappingExposure=R.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{l&&q.copy(l.position).sub(l.target.position).normalize();for(const{light:B}of O)B.intensity*=k?.52:C.sunlight,B.color.lerp(new ke(k?9418736:_.sun),k?1:.55)},g.relight(),h&&u.material.color.multiply(new ke(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),p&&(p.opacity*=k?.44:C.sunlight),z&&mr(V,oe,z);const K=[];if(k){const B=Math.max(9,Math.min(35,f*.86)),W=new oo(16766639,B*B*3.42,B*3.6,2);W.position.set(r*.72,n*1.45,-B);const Q=new oo(9812976,B*B*1.9,B*3.6,2);Q.position.set(-B*1.1,n*1.55,a*.91),P&&(W.position.set(r*.76+B*.25,n*1.6,-B*.8),Q.position.set(-B*.76,n*1.68,a+B*.63),W.intensity*=1.58,Q.intensity*=2.12),K.push(W,Q),Y.add(W,Q)}P&&(R.resetPaving=Ii(e,o,x,k,K)),(x==="rain"||x==="snow")&&Y.add(dr(V)),(x==="rain"||x==="snow")&&Y.add(hr(V)),Y.traverse(B=>{B.userData.siteBackdrop=!0,B.userData.__noGtao=!0}),e.add(Y),v=performance.now(),y(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:j,update:y,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),w()}}}function xr(e,t,s,o,r,a,i){const l=r-s,c=i-o;let[n,f]=e.at(-1);for(const[d,u]of e){const h=d-n,p=u-f,m=l*p-c*h;if(Math.abs(m)>1e-8){const g=((n-s)*p-(f-o)*h)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const v=((n-s)*c-(f-o)*l)/m;if(v>=0&&v<=1)return!0}}n=d,f=u}return!1}function Fo({mesh:e,parts:t},s,o,r,a,i){let l=!1,c=0;for(const u of t){const h=i||!s.some(([p,m])=>u.rings.some(g=>xr(g,u.H,p,m,o,r,a)));h&&c++,u.mesh.visible!==h&&(u.mesh.visible=h,l=!0)}if(!l)return!1;if(e.visible=c>0,!c)return!0;const n=e.geometry;if(c===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,h=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new Dt(h,1).setUsage(za))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let h=u.start;h<u.end;h++)f.array[d++]=h;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const _o=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function vr(e){const t=new Map,s=[];function o(r,a,i){const l=r,c=a==="ipark2021";if(t.has(l))return t.get(l);const n=document.createElement("canvas"),f=a==="raemian2021"?384:128;n.width=c?f:512,n.height=c?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),c&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(r).width));d.font="bold "+u+"px sans-serif",d.fillText(r,0,0);const h=new Hn(n);h.colorSpace=hn,h.anisotropy=4;const p=new Ro({map:h,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(l,p),_o.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(l))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,v=m.naturalWidth*g,M=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-v/2,-M/2,v,M),c){const w=i?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";p.customProgramCacheKey=()=>w,p.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+w)},p.needsUpdate=!0}p.userData.mark=a,h.needsUpdate=!0,e?.()},m.src=_o.get(a),p.addEventListener("dispose",()=>{m.onload=null})}return p}return{add(r,a,i,l,c,n,f,d,u){if(!globalThis.document||!i)return;const h=Math.hypot(n,f);if(fn(h)<6)return;const p=u?.mark,m=o(i,p,u?.inverse);if(!m)return;const g=p==="ipark2021"?4:p==="raemian2021"?.75:.25,v=.5+(u?.stripe??.24)*.5,M=d*(u?.signHeight??.78),w=Math.min(h*(2-2*v-.09),g===4?2.3:p?7.6:9.6,(d-M-.55)*2/g);if(w<=0)return;const S=new it(new Ct(w,w*g),m);S.name="단지 외벽 · "+i,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(l+n*v-f*.07/h,M+(a.base||0),c+f*v+n*.07/h),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,s.push({owner:a,mesh:S}),r.add(S)},show(r){for(const{mesh:a,owner:i}of s)a.visible=i.mesh.visible;for(const a of t.values())a.opacity=r?.48:.95},dispose(){for(const r of t.values())r.map.dispose(),r.dispose();t.clear()}}}const an=Object.freeze({apartment:1,shop:2,house:3,factory:4,warehouse:5,other:6});function br(e,t,{kind:s,levels:o,hall:r}){const a=an,i=e.building;if(e.housingFloors||e.levels||e.residential&&(e.official||e.sign))return a.apartment;if(e.industrial===!0)return i==="warehouse"?a.warehouse:i==="factory"?a.factory:r>=32&&o===1?a.warehouse:a.factory;if(i==="apartments")return a.apartment;if(i==="house"||i==="detached"||i==="terrace")return a.house;if(i==="retail"||i==="supermarket"||i==="commercial")return a.shop;if(e.residential)return o>=5||t>=16?a.apartment:a.house;if(e.industrial!==!1){if(i==="warehouse")return a.warehouse;if(i==="factory"||i==="industrial")return a.factory;if(r>0&&o===1)return r>=32?a.warehouse:a.factory}return!e.size&&t>=6&&t<=20&&o>=2&&o<=5&&s!==5?a.shop:a.other}const yr=900,Jt=.72,Do=12;function wr(e){const t=e.length,s=e.map(([l,c],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-l,d-c);return{x:l,z:c,l:u,dx:(f-l)/u,dz:(d-c)/u}});let o=1/0,r=1;const a=[];for(let l=0;l<t;l++){const c=s.at(l-1),n=s[l],f=1+c.dx*n.dx+c.dz*n.dz;if(f<.22)return null;const d=(c.dz+n.dz)/f,u=-(c.dx+n.dx)/f;r=Math.max(r,Math.hypot(d,u)),a.push([d,u]);for(const h of s){if(h===c||h===n)continue;const p=n.x-h.x,m=n.z-h.z,g=Math.max(0,Math.min(h.l,p*h.dx+m*h.dz));o=Math.min(o,Math.hypot(p-g*h.dx,m-g*h.dz))}}const i=Math.min(.26,.41*o/r);return i>=.075?{edges:s,inner:a.map(([l,c],n)=>[s[n].x+i*l,s[n].z+i*c])}:null}function Mr(e){const t=e.reduce((i,l)=>i+l.x,0)/e.length,s=e.reduce((i,l)=>i+l.z,0)/e.length;let o=null,r=-1/0;function a(i,l){let c=!1,n=1/0;for(const d of e){const u=i-d.x,h=l-d.z,p=Math.max(0,Math.min(d.l,u*d.dx+h*d.dz));n=Math.min(n,Math.hypot(u-p*d.dx,h-p*d.dz)),d.z>l!=d.z+d.dz*d.l>l&&u<h*d.dx/d.dz&&(c=!c)}const f=Math.min(n,6)-.06*Math.hypot(i-t,l-s);c&&n>4.16&&f>r+1e-6&&(r=f,o=[i,l])}a(t,s);for(const i of e)i.l>7&&a(i.x+i.dx*i.l/2+i.dz*4.6,i.z+i.dz*i.l/2-i.dx*4.6);return o}function kr({ring:e,H:t,U:s,V:o,shell:r,roof:a,quad:i,budget:l}){const c=e.length,n=2*c;if(c>36||n>l)return null;const f=wr(e);if(!f)return null;const{inner:d,edges:u}=f,h=a.clone().multiplyScalar(.52),p=r.clone().multiplyScalar(1.09),m=([x,k])=>{const P=x-e[0][0],C=k-e[0][1];return[x,t+Jt,k,(P*s+C*o)/4,(-P*o+C*s)/4,-1]},g=([x,k],P)=>[x,t+P,k];for(let x=0,k=c-1;x<c;k=x++)i(m(e[k]),m(e[x]),m(d[x]),m(d[k]),p),i(g(d[x],0),g(d[k],0),g(d[k],Jt),g(d[x],Jt),h);const v={rise:Jt,quads:n};if(t<24||l-n<Do)return v;const M=Mr(u);if(!M)return v;const w=(x,k,P,C=!1)=>[M[0]+x*s-k*o,t+P,M[1]+x*o+k*s,x/3,k/3,C?-1:0],S=(x,k,P=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([C,_])=>w(C*(2.45+k),_*(1.65+k),x,P)),y=S(.035,0),j=S(1.93,0),b=S(2.12,.09);i(...S(.035,.29),h);for(let x=0,k=3;x<4;k=x++)i(y[k],y[x],j[x],j[k],r),i(j[k],j[x],b[x],b[k],h);i(...S(2.12,.09,!0),p);for(const x of[-1.68,1.68])i(w(-1.5,x,.93),w(-.1,x,.93),w(-.1,x,1.52),w(-1.5,x,1.52),h);return v.quads+=Do,v}const Sr=new Set(["primary","secondary","tertiary"]),zr=new Set(["minor","residential","unclassified","service"]),ca=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),un=e=>!!e&&e!=="no"&&e!=="0",fa=e=>un(e.bridge)||un(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function jr(e){const t=Sr.has(e.roadClass);return(t||zr.has(e.roadClass))&&!un(e.ramp)&&!un(e.motorroad)&&!fa(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Ar(e,t){const s=e?.points;if(![1,2,3].includes(e?.kind)||fa(e)||!Array.isArray(s)||s.length<2||s.length>48||!s.every(ca))return;const o=s.map(t),[r,a]=o[0],[i,l]=o.at(-1),c=Math.hypot(i-r,l-a);if(!Number.isFinite(c)||c<2||c>74)return;const n=(i-r)/c,f=(l-a)/c;let d=0;for(const[u,h]of o){const p=(u-r)*n+(h-a)*f;if(p<d-.06||Math.abs((u-r)*f-(h-a)*n)>.62)return;d=p}return{x:r,z:a,dx:n,dz:f,length:c,kind:e.kind,half:e.kind===3?2.5:1.7}}function Cr(e,t){const s=[];for(const o of e.roads){if(!o||!jr(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(s.length+o.points.length>6144)return[];if(!o.points.every(ca))continue;const r=o.points.map(t),a=o.width/2,i=Zo(r,a+.45),l=[];let c=0;for(let n=1;n<r.length;n++){const[f,d]=r[n-1],[u,h]=r[n],p=Math.hypot(u-f,h-d);if(!Number.isFinite(p)||p<.01)continue;const m=(u-f)/p,g=(h-d)/p,v={x:f,z:d,dx:m,dz:g,len:p,start:c,r:a,line:o,edges:l,p:i[n-1],q:i[n]};l.push(v),s.push(v),c+=p}}return s}function Pr(e,t){const s=[];for(const o of t){const r=o.dz*e.dx-o.dx*e.dz;if(Math.abs(r)<.86)continue;const a=e.x-o.x,i=e.z-o.z,l=(i*e.dx-a*e.dz)/r;if(l<-.001||l>o.len+.001)continue;const c=(i*o.dx-a*o.dz)/r,n=c*Math.abs(r),f=(e.length-c)*Math.abs(r);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(l,o.len));if(s.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(s.length>=4)return[];const u=o.r-.42,h=-Math.min(u,(r>0?n:f)-.12),p=Math.min(u,(r>0?f:n)-.12);p-h<2||s.push({e:o,at:d,s:c,lo:h,hi:p,skew:(o.dx*e.dx+o.dz*e.dz)/r})}return s.sort((o,r)=>o.s-r.s),s.some((o,r)=>r&&o.s-s[r-1].s<o.e.r+s[r-1].e.r-.1)?[]:s}function Fr(e,{e:t,at:s,lo:o,hi:r,skew:a},i,l,c){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((r-o)/.92)),u=(r-o)/d,h=e.kind===1?0:.245*u,p=[];let m=1/0,g=-1/0;for(let v=0;v<d;v++){const M=o+v*u+h,w=o+(v+1)*u-h,S=s+(M+w)*a*.5,y=e.kind===1?(w-M)*a*.5:0;for(const[j,b]of f){const x=S+j,k=S+b,P=x-Math.abs(y),C=k+Math.abs(y);if(m=Math.min(m,P),g=Math.max(g,C),P<0||C>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const _ of t.edges){if(_.start>=C)break;if(_.start+_.len<=P)continue;if(_.dx*t.dx+_.dz*t.dz<.955||p.length>=c)return;const A=(R,O)=>{const q=Math.min(1,Math.max(0,(R-_.start)/_.len)),Y=(_.p?.[0]??_.dz)*(1-q)+(_.q?.[0]??_.dz)*q,oe=(_.p?.[1]??-_.dx)*(1-q)+(_.q?.[1]??-_.dx)*q;return[_.x+_.dx*_.len*q+O*Y,.132,_.z+_.dz*_.len*q+O*oe]},N=[A(x+y,w),A(x-y,M),A(k-y,M),A(k+y,w)];if(![0,2].some(R=>N.every(O=>O[R]>(R===0?i:l)/2+.35)||N.every(O=>O[R]<-(R===0?i:l)/2-.35)))return;p.push(N)}}}return p.length?{pieces:p,start:m,end:g}:null}function _r(e,t,s,o,r=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const i=Cr(e,t);if(!i.length)return[];const l=globalThis.window?.__neoMemTier?176:416,c=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Ar(u,t)).filter(Boolean);d.sort((u,h)=>h.kind-u.kind||u.x*u.x+u.z*u.z-h.x*h.x-h.z*h.z);for(const u of d){if((f-=i.length)<0||c.length>=l)break;if(!In([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],s/2+.35,o/2+.35))for(const h of Pr(u,i)){const p=h.e.line,m=n.get(p)||[];if((f-=h.e.edges.length*(u.kind===1?2:Math.ceil(h.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Fr(u,h,s,o,l-c.length);!g||m.some(([v,M])=>v<g.end+.1&&M>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(p,m),a&&Ss(a,u,h),c.push(...g.pieces))}}for(const[u,h]of n)r.set(u,[...r.get(u)||[],...h].sort((p,m)=>p[0]-m[0]));return c}const Dr=new ke(5398890),Ir=new ke(12502728),An=new ke(3752776),Qt=.12,St=.24,en=.31;function Er(e,t,s,o,r,a=Dr){const i=[];for(const[u,h]of e){const p=i.at(-1);if(!p){i.push({x:u,z:h,along:0});continue}const m=u-p.x,g=h-p.z,v=Math.hypot(m,g);v<.01||(p.n=[g/v,-m/v],i.push({x:u,z:h,along:p.along+v}))}if(i.length<2)return;const l=i.at(-1).along,c=Math.min(1.5,l/3),n=[],f=[],d=t+.45;for(let u=0;u<i.length;u++){const h=i[u],p=i[u-1]?.n||h.n,m=h.n||p,g=p[0]*m[0]+p[1]*m[1];h.nx=g<-.5?m[0]:(p[0]+m[0])/(1+g),h.nz=g<-.5?m[1]:(p[1]+m[1])/(1+g),n.push([h.x-h.nx*t,h.z-h.nz*t]),f.push([h.x+h.nx*t,h.z+h.nz*t])}r.push({pts:n.concat(f.reverse()),H:St});for(let u=1;u<i.length;u++){const h=i[u-1],p=i[u],m=p.along-h.along,g=(M,w,S,y=0,j=0)=>{const b=(M-h.along)/m,x=Math.max(0,Math.min(1,M/c,(l-M)/c));return[h.x+(p.x-h.x)*b+w*(h.nx+(p.nx-h.nx)*b),S===0?0:Qt+(S-Qt)*x,h.z+(p.z-h.z)*b+w*(h.nz+(p.nz-h.nz)*b),w,M,y,j]},v=M=>o(g(M,-d,Qt),g(M,d,Qt),g(M,d,0),g(M,-d,0),An);u===1&&v(0),u===i.length-1&&v(l);for(const[M,w,S]of Yo(s,h.along,m)){let y=h.along+M*m;const j=h.along+w*m;for(const b of[c,l-c,j])if(!(b<=y||b>j)){o(g(y,t,St,t,S),g(y,-t,St,t,S),g(b,-t,St,t,S),g(b,t,St,t,S),a);for(const x of[-1,1]){const k=(P,C,_,A,N)=>o(g(y,P*x,C),g(b,P*x,C),g(b,_*x,A),g(y,_*x,A),N);k(t,St,t+.12,en,An),k(t+.12,en,d,en,Ir),k(d,en,d,0,An)}y=b}}}}const Rr=`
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
`;function Nr(){const e=new pt({side:_t}),t={value:0},s={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=o=>{t.value=+(o==="rain"),s.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:s}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+Rr)},e}function Br(e,t,s){if(!e.length)return null;const o=[],r=[];let a=0,i=0;function l(u,h,p){for(const m of[u,h,p])o.push(m[0],m[1],m[2]),r.push(m[3],m[4],m[5],m[6])}function c(u,h,p,m){l(u,h,p),l(p,m,u)}const n=t([0,0]);for(const{a:u,b:h,width:p,kind:m,residential:g,dropA:v,dropB:M,side:w,normalA:S,normalB:y,bands:j,backLimit:b}of e){let ge=function(z,T,K,B,W,Q){const E=X=>[[-K,B],[-K,W],[K,W],[K,B]].map(([H,J])=>{const re=ne(X,H,J);return re[6]=Q,re}),U=E(z),F=E(T);for(let X=0;X<4;X++){const H=(X+1)%4;c(U[X],U[H],F[H],F[X])}c(...U),c(...F.reverse())},xe=function(z){O?O!==2&&c(...z):(c(z[0],z[1],z[3],z[6]),l(z[1],z[2],z[3]),c(z[3],z[4],z[5],z[6]))};const[x,k]=t(u),[P,C]=t(h),_=Math.hypot(P-x,C-k),A=(P-x)/_,N=(C-k)/_,R=p*.5,O={walk:0,wall:1,fence:2,hedge:3}[m],q=z=>{if(!z)return[-N,A];const T=t(z);return[T[0]-n[0],T[1]-n[1]]},Y=q(S),oe=q(y),ne=(z,T,K)=>{const B=z/_,W=Y[0]*(1-B)+oe[0]*B,Q=Y[1]*(1-B)+oe[1]*B;return[x+A*z+W*T,K,k+N*z+Q*T,z,O?K:T*w,R,O]};if(O?i+=_:a+=_,g){const z=m==="hedge",T=z?.41:m==="wall"?1.44:1.03;if(ge(0,_,z?.33:.135,0,T,4),ge(0,_,z?.37:.175,T,T+.085,6),!z){const K=Math.max(1,Math.round((_-.5)/4.2));for(let B=0;B<=K;B++){const W=.25+(_-.5)*B/K;if(B&&_<1.05)break;ge(W-.206,W+.206,.206,0,T+.24,5),ge(W-.245,W+.245,.245,T+.24,T+.34,6)}continue}}const ve=j?.length?As(j,_):null,we=z=>{const T=m==="hedge",K=m==="fence",B=Math.min(1,v?z:1,M?_-z:1);if(!O){const F=ve?.depth(z)??0,X=b??R,H=Math.min(B,1-F),J=.126+.144*H,re=[ne(z,(-R-.15)*w,.06),ne(z,(-R-.15)*w,J-.022),ne(z,(-R-.127)*w,J),ne(z,(-R-.025)*w,J),ne(z,-R*w,.126+.124*H),ne(z,X*w,.126+.124*B),ne(z,X*w,.06)];if(F)for(const ee of re)ee[6]=-F;return re}const W=T?.94+.055*Math.sin((x+k+z)*1.7):1.31,Q=T?R*(.81+.07*Math.sin(x+3*z+k)):R;if(K)return[ne(z,0,0),ne(z,0,W)];const E=g?.495:0,U=g?.294:R;return[ne(z,-U,E),ne(z,-Q,W),ne(z,Q,W),ne(z,U,E)]},V=[0];if(m==="hedge")for(let z=1.6;z<_-.25;z+=1.6)V.push(z);if(!O){const z=Math.min(1,_/2);v&&V.push(z),M&&_-z>V.at(-1)&&V.push(_-z)}if(ve){V.push(...ve.rows),V.sort((z,T)=>z-T);for(let z=V.length-1;z>0;z--)V[z]-V[z-1]<.001&&V.splice(z,1)}V.push(_);let fe=we(0);S||xe(fe);for(const z of V.slice(1)){const T=we(z);for(let K=1;K<T.length;K++)c(fe[K-1],fe[K],T[K],T[K-1]);fe=T}y||xe(fe)}const f=new ft;f.setAttribute("position",new He(o,3)),f.setAttribute("edge",new He(r,4)),s?Wn(f,s):f.computeVertexNormals();const d=new it(f,Nr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:i}),d.receiveShadow=!0,d}const lt=.06,Io={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},Ur={beach:lt+.001,estate:lt-.02,field:lt-.002,grass:lt,park:lt+.002,wood:lt+.004,water:lt+.006};function dn([e,t],s){let o=!1;for(let r=0,a=s.length-1;r<s.length;a=r++){const[i,l]=s[a],[c,n]=s[r];l>t!=n>t&&e<i+(c-i)*(t-l)/(n-l)&&(o=!o)}return o}function jt([e,t],s,o,r=!0){for(let a=r?0:1,i=r?s.length-1:0;a<s.length;i=a++){const[l,c]=s[i],n=s[a][0]-l,f=s[a][1]-c,d=Math.max(0,Math.min(1,((e-l)*n+(t-c)*f)/(n*n+f*f||1)));if((e-l-n*d)**2+(t-c-f*d)**2<o*o)return!0}return!1}function Cn(e,{points:t,holes:s},o){return jt(e,t,o)||dn(e,t)&&!s?.some(r=>r?.length>=3&&dn(e,r)&&!jt(e,r,o))}function Pn(e,t,s,o,r,a){if(!s.length)return;const i=new ft;i.setAttribute("position",new He(s,3)),i.setAttribute("color",new He(o,3)),i.computeVertexNormals();const l=new No({vertexColors:!0,roughness:r,side:_t}),c=new it(i,l);c.name=t,c.userData.siteBackdrop=c.userData.__noGtao=!0,c.receiveShadow=!0,e.add(c)}function Tr(e){const t=e.filter(r=>r.kind==="park"&&r.points?.length);if(t.length<2||t.length>32)return t;const s=t.map(r=>qt(r,a=>a,2048)?.rings).filter(Boolean);if(s.length<2||s.flat(2).length>4096)return t;const o=r=>Math.round(r*1e6)/1e6;try{return Lo.union(...s.map(r=>r.map(a=>a.map(([i,l])=>[o(i),o(l)])))).map(([r,...a])=>({kind:"park",points:r,holes:a}))}catch{return t}}function Lr(e,t,s,o){const{rings:r}=e;if(!Zn(r[0],s,o,r.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=s/2+.4,i=o/2+.4;try{return Lo.difference(r,[[[-a,-i],[a,-i],[a,i],[-a,i]]]).map(([c,...n])=>qt({points:c,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const ct=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Vr(e,t){const s=e.points.map(l=>l[0]),o=e.points.map(l=>l[1]),r=Math.max(...s),a=Math.max(...o),i=[];for(let l=Math.floor(Math.min(...s)/9)*9;l<=r;l+=9)for(let c=Math.floor(Math.min(...o)/9)*9;c<=a;c+=9){const n=l*487+c,f=[l+ct(n)*4-2,c+ct(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?i.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*i.sort((l,c)=>ct(l.seed+31)-ct(c.seed+31));else if(e.kind==="estate"){for(const l of i)l.rank=Math.sqrt(l.d)+ct(l.seed+15)*83;yield*i.sort((l,c)=>l.rank-c.rank)}else yield*i.sort((l,c)=>l.d-c.d)}function Gr({data:e,edges:t=[],bearing:s=0,offset:o=[0,0],w:r,d:a,shore:i,level:l,continuous:c=!1}){const n=new It;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=V=>mt(V,s,o),d=[],u=[],h=[],p=[],m=[],g=[],v=[],M=[],w=[],S=[],y=s*Math.PI/180,j=Math.cos(y),b=Math.sin(y),x=[],k=(e.full?.land||e.land||[]).filter(V=>V.kind==="water"&&V.points?.length),P=Tr(e.land||[]).sort((V,fe)=>Te(V,o,!0)-Te(fe,o,!0)),C=(e.estates||[]).filter(V=>V.points.length<=512).sort((V,fe)=>Te(V,o,!0)-Te(fe,o,!0)).slice(0,20).map(V=>({...V,kind:"estate"}));for(const V of[...P,...(e.land||[]).filter(fe=>fe.kind!=="park"),...C]){if(i&&V.kind==="beach"||!Object.hasOwn(Io,V.kind)||!V.points?.length)continue;const fe=qt(V,f,2048);if(!fe)continue;const xe=V.kind==="water"&&V.ocean===!0,z=Lr(fe,xe?"ocean":V.kind,r,a);if(xe&&g.push(V),c&&V.kind==="wood"&&e.coverGrid?.some(W=>V.points.every(([Q,E])=>Q>=W.west-.01&&Q<=W.east+.01&&E>=W.south-.01&&E<=W.north+.01))){z.length&&x.push(V);continue}if(!z.length)continue;const T=V.kind==="water",K=new ke(Io[V.kind]),B=Ur[V.kind];for(const{rings:W,faces:Q}of z){const E=W.flat();for(const[U,F,X]of Q)for(const H of[U,X,F]){const[J,re]=E[H];if(xe){p.push(J,B,re),m.push(o[0]-j*J-b*re,o[1]+b*J-j*re);continue}if(V.kind==="beach"){u.push(J,B,re),h.push(K.r,K.g,K.b);continue}T||d.push(o[0]-j*J-b*re,o[1]+b*J-j*re,V.kind==="estate"?-1:V.kind==="field"?2:V.kind==="wood"?1:0),(T?w:v).push(J,B,re),(T?S:M).push(K.r,K.g,K.b)}}(V.kind==="wood"||V.kind==="park"||V.kind==="estate")&&x.push(V)}const _=()=>{Pn(n,"지도 녹지",v,M,.96);const V=n.getObjectByName("지도 녹지");return V&&V.geometry.setAttribute("cover",new He(d,3)),na(n,V)};if(Pn(n,"지도 수면",w,S,.34),u.length){Pn(n,"지도 해변",u,h,1);const V=n.children.at(-1).material;V.onBeforeCompile=fe=>{fe.vertexShader=`varying vec2 sandPoint;
`+fe.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),fe.fragmentShader=`varying vec2 sandPoint;
`+fe.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(p.length){const V=new ft;V.setAttribute("position",new He(p,3)),V.setAttribute("uv",new He(m,2));const fe=new it(V,qa(n,g,i));fe.name="지도 바다 · 해안선",fe.userData.siteBackdrop=fe.userData.__noGtao=!0,n.add(fe)}if(!x.length)return _(),n;const A=new Set,N=Tn(),R=Tn(),O=e.full||e,q=t.map(V=>({points:[V.a,V.b],radius:V.width/2})),Y=(e.buildings||[]).filter(V=>V.residential&&V.sign&&V.height>=18),oe=[...O.buildings||[],...e.extra||[]],ne=(O.land||[]).filter(V=>V.points?.length);let ge=0,ve=x.filter(V=>V.kind==="wood").length;for(const V of x){const fe=V.kind==="estate",xe=V.kind==="park",z=xe?48:96;let T=z;if(V.kind==="wood"&&(T=A.size+Math.ceil((z-A.size)/ve),ve--),!(A.size>=T))for(const{p:K,seed:B}of Vr(V,o)){if(A.size>=T)break;const W=xe?1.68+ct(B+2)*1.2:fe?1.72+ct(B+2)*1.28:1.8+ct(B+2)*1.55;if(fe){if(ge>=48)break;if(!Y.some(U=>{const F=Te(U,K,!0);return F>16&&F<361})||ne.some(U=>Cn(K,U,W)))continue}if(A.has(B)||!dn(K,V.points)||jt(K,V.points,W)||V.holes?.some(U=>dn(K,U)||jt(K,U,W))||k.some(U=>Cn(K,U,W))||oe.some(U=>Cn(K,U,W))||q.some(U=>jt(K,U.points,U.radius+(fe?W:.4),!1))||O.roads?.some(U=>jt(K,U.points,W+(U.width||5)/2+.5,!1)))continue;const[Q,E]=f(K);if(!(Math.abs(Q)<r/2+W+1&&Math.abs(E)<a/2+W+1)){if(A.add(B),fe){ge++;const[U,F]=K,X=(H,J)=>{const re=U+J*W*Math.cos(H),ee=F+J*W*Math.sin(H),[I,L]=f([re,ee]);v.push(I,lt-.008,L),M.push(.14,.21,.075),d.push(re,ee,-2-J)};for(let H=0;H<10;H++)X(0,0),X((H+1)*Math.PI/5,1),X(H*Math.PI/5,1)}Ln(xe||c&&!fe?N:R,Q,E,W,B,s*Math.PI/180,V.kind==="wood",l?.(Q,E)??0)}}}const we=_();return Vn(n,"공원 조경 · 위치 추정",N,we),Vn(n,"수림 표현 · 위치 추정",R,we),n}function Or({data:e,bearing:t=180,offset:s=[0,0],w:o,d:r,terrain:a,connected:i=!1,wake:l}){const c=vi({terrain:a,data:e,bearing:t,offset:s,w:o,d:r,connected:i}),n=new It;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,r/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),h=E=>mt(E,t,s),p=ai(),m=[],g=vr(l);let v=!1,M=!1;const w=[];function S(){if(g.show(v),M)for(const E of w)E.visible=!1}const y=c?.connected?Xa(e,a):null,{visual:j,junctions:b}=Un(e),x=new Map,k=_r(j,h,o,r,b,x),P=$o(j,h,o,r,s,x),C=Gr({data:j,edges:P,bearing:t,offset:s,w:o,d:r,shore:y,level:c,continuous:!!c?.connected});if(n.add(C),c)for(const E of C.children)(E.name==="지도 녹지"||E.name==="지도 해변")&&Wn(E.geometry,c);const _=new Map,A=[],N=new Map;function R(E){return _.has(E)||_.set(E,{pos:[],rgb:[],attr:[]}),_.get(E)}function O(E,U,F,X,H){for(const J of[U,F,X])E.pos.push(J[0],J[1],J[2]),E.attr.push(J[3]||0,J[4]||0,J[5]||0,J[6]||0);for(let J=0;J<3;J++)E.rgb.push(H.r,H.g,H.b)}function q(E,U,F,X,H,J){O(E,U,F,X,J),O(E,X,H,U,J)}let Y=yr,oe=0,ne=0,ge=0,ve=0,we=0;const V=e.extra?[...e.buildings,...e.extra]:e.buildings,fe=c?.connected?e.distantBuildings:null;let xe=0;for(let E=0;E<V.length+(fe?.length||0);E++){const U=E>=V.length,F=U?fe[E-V.length]:V[E],X=qt(F,h);if(!X)continue;const{rings:H,faces:J}=X;if(Zn(H[0],o,r,H.slice(1))){!U&&!F.size&&ge++;continue}const re=H[0].reduce(([je,_e],[Be,Ue])=>[je+Be,_e+Ue],[0,0]),ee=Math.min(U?650:400,Math.max(2,Number(F.height)||7)),I=R(U?"skyline":Math.round(Math.atan2(re[0],re[1])*12/Math.PI)),L=c?c(re[0]/H[0].length,re[1]/H[0].length):0,$={mesh:{visible:!0},start:I.pos.length/3,rings:H,H:ee+L,base:L};(I.parts??=[]).push($),U||N.set(F,$);const{kind:te,seed:Z,pitch:le,levels:de,ux:ce,uy:ie,shell:he,roof:Ae,accent:Se,design:be,hall:Ce}=ti(F.points,ee,F);$.use=br(F,ee,{kind:te,levels:de,hall:Ce});const Ie=new ke(he),Re=new ke(Ae),Ee=Ie.clone().multiplyScalar(.68),Ne=H.flat(),ze=-ce*d+ie*u,Ke=-ce*u-ie*d,Ye=je=>{const[_e,Be]=Ne[je],Ue=_e-Ne[0][0],Le=Be-Ne[0][1];return[_e,ee,Be,(Ue*ze+Le*Ke)/(te===4?.72:3.6),(-Ue*Ke+Le*ze)/5,te===4?-2:-1,Z]};for(const[je,_e,Be]of J)O(I,Ye(je),Ye(Be),Ye(_e),Re);const rt=!U&&F.residential&&ee>=18&&H.length===1&&Y>0&&kr({ring:H[0],H:ee,U:ze,V:Ke,shell:Ie,roof:Re,quad:(...je)=>q(I,...je),budget:Y});if(rt&&(Y-=rt.quads),!U)for(const je of H)m.push({pts:je,H:ee,owner:$});const ut=!U&&F.sign?Zs(H[0],ze,Ke):null;for(const je of H)for(let _e=0,Be=je.length-1;_e<je.length;Be=_e++){const[Ue,Le]=je[Be],[We,Ge]=[je[_e][0]-Ue,je[_e][1]-Le],Pe=Math.hypot(We,Ge);if(Pe<1e-6)continue;const G=Ce>0&&!U&&de===1&&je===H[0]&&We*ze+Ge*Ke<-.8*Ce,se=G?2*Math.floor(Pe/le/2)+1:Math.max(1,Math.round(Pe/le)),ae=G?6+Math.min(.86,4.2/(ee-.23)):te+.1+.8*((Z+(_e+1)*.61803398875)%1),Me=(me,ye,qe)=>[Ue+me*We,ye,Le+me*Ge,me*se-(G?(se-1)/2:0),ye*de/(U?ee:ee-.23),qe,Z],pe=(me,ye,qe,ot)=>q(I,Me(0,me,ot),Me(1,me,ot),Me(1,ye,ot),Me(0,ye,ot),qe);if(!U&&(F.levels||F.sign&&ee>=18)&&je===H[0]){const me=new ke(Se??7049602),ye=new ke(10197902),qe=fn(Pe);if(qe<16&&(!F.housingFloors||Math.abs(We*ze+Ge*Ke)<Pe*.4)){if(pe(0,3,ye,0),pe(3,ee-.23,Ie,0),ut?.has(_e)){const Ve=n.children.length;g.add(n,$,F.sign,Ue,Le,We,Ge,ee,be),n.children.length>Ve&&w.push(n.children[Ve])}const Xe=(Ve,Je)=>[Ue+Ve*We-Ge*.04/Pe,Je,Le+Ve*Ge+We*.04/Pe],De=be?.stripe??.24,Ze=ee*(be?.rise??1)-.23,at=(Ve,Je,Et,tt,vt)=>q(I,Xe(Ve,Et),Xe(Je,Et),Xe(Je,tt),Xe(Ve,tt),vt);at(.025,De,3,Ze,me),be&&(at(De+.01,De+.027,3,ee-.23,Ee),at(.86,.98,3,Math.min(.39*ee,15),me),.13*ee>3&&at(De+.027,.86,3,Math.min(.13*ee,5.5),ye))}else if(qe<6)pe(0,ee-.23,Ie,Pe>=2.1?ae:0);else{const Xe=Math.max(1,Math.round((Pe+1e-9)/12)),De=(Ze,at,Ve,Je)=>[Ue+Ze*We-Ve*Ge/Pe,at,Le+Ze*Ge+Ve*We/Pe,Ze*Xe*3,at*de/(ee-.23),Je,Z];for(let Ze=0;Ze<Xe;Ze++){const at=Ze/Xe,Ve=(Ze+1/3)/Xe,Je=(Ze+1)/Xe,Et=(tt,vt,eo,to,ua,Xt)=>q(I,De(tt,eo,vt,Xt),De(to,eo,vt,Xt),De(to,ee-.23,vt,Xt),De(tt,ee-.23,vt,Xt),ua);Et(at,0,0,Ve,me,ae),Et(Ve,.57,0,Je,Ie,ae);for(const tt of[Ve,Je])q(I,De(tt,0,0,0),De(tt,0,.57,0),De(tt,ee-.23,.57,0),De(tt,ee-.23,0,0),Ee);q(I,De(Ve,ee-.23,0,0),De(Je,ee-.23,0,0),De(Je,ee-.23,.57,0),De(Ve,ee-.23,.57,0),Re)}}}else{const me=F.residential&&ee>=18&&fn(Pe)<=16&&Math.abs(We*ze+Ge*Ke)<.2*Pe;!U&&!me&&Pe>2&&ee>=2.8&&ee<3.5&&$.use!==an.other&&(!Ce||$.use===an.house||$.use===an.shop)&&($.low??=[]).push(I.pos.length/3),pe(0,U?ee:ee-.23,Ie,!me&&Pe>2&&(ee>=3.5||Ce>0&&!U)?ae:0)}U||(rt?pe(ee-.23,ee+rt.rise,Ie,0):pe(ee-.23,ee,Ee,0))}if(c){for(let je=$.start*3+1;je<I.pos.length;je+=3)I.pos[je]+=L;for(const je of H)for(let _e=0;_e<je.length;_e++){const[Be,Ue]=je.at(_e-1),[Le,We]=je[_e],Ge=Math.ceil(Math.hypot(Le-Be,We-Ue)/(U?16:6));let Pe=Be,G=Ue;for(let se=1;se<=Ge;se++){const ae=se/Ge,Me=Be+(Le-Be)*ae,pe=Ue+(We-Ue)*ae,me=bi(c,Pe,G,Me,pe)-.2;me<L-.2&&q(I,[Pe,me,G],[Me,me,pe],[Me,L,pe],[Pe,L,G],Ee),Pe=Me,G=pe}}}$.end=I.pos.length/3,U?xe++:F.size?ne++:oe++}const z=R("roads");for(let E=0;E<e.roads.length;E++){const U=j.roads[E],{paving:F,curb:X,margin:H}=p.startRoad(U,z.pos.length/3),J=U.points.map(h),re=Math.max(.75,Math.min(20,U.width/2||2.5));if(U.bridge===!0){J.some(($,te)=>te&&In(J[te-1],$,o/2+re,r/2+re))&&we++,Er(J,re,b.get(U),(...$)=>q(z,...$),m,F);continue}const ee=Zo(J,re+H),I=U===e.roads[E]?J:e.roads[E].points.map(h);I.some(($,te)=>te&&In(I[te-1],$,o/2+re,r/2+re))&&ve++;let L=0;for(let $=1;$<J.length;$++){const[te,Z]=J[$-1],[le,de]=J[$],ce=le-te,ie=de-Z,he=Math.hypot(ce,ie);if(he<.01)continue;const Ae=(be,Ce,Ie,Re=0,Ee=0)=>{const Ne=ee[$-1],ze=ee[$],Ke=ie/he,Ye=-ce/he;return[te+ce*be+Ce*((Ne?.[0]??Ke)*(1-be)+(ze?.[0]??Ke)*be),Ie,Z+ie*be+Ce*((Ne?.[1]??Ye)*(1-be)+(ze?.[1]??Ye)*be),Ce,L+he*be,Re,Ee]},Se=U.roadClass==="path"?.106:.12;for(const[be,Ce,Ie]of[[re+H,.087,X],[re,Se,F]]){const Re=be===re?re:0;for(const[Ee,Ne,ze]of Re?Yo(b.get(U),L,he):[[0,1,0]])q(z,Ae(Ee,be,Ce,Re,ze),Ae(Ee,-be,Ce,Re,ze),Ae(Ne,-be,Ce,Re,ze),Ae(Ne,be,Ce,Re,ze),Ie);for(const Ee of $===1?[0,1]:[1]){if(ee[$-1+Ee])continue;const Ne=ze=>[te+ce*Ee+be*Math.cos(ze*Math.PI/6),Ce-.009,Z+ie*Ee+be*Math.sin(ze*Math.PI/6)];for(let ze=0;ze<12;ze++)O(z,Ae(Ee,0,Ce-.009),Ne(ze),Ne(ze+1),Ie)}}L+=he}}if(k.length){p.startRoad({surface:"asphalt"},z.pos.length/3);const E=new ke(15329503);for(const[U,F,X,H]of k)q(z,U,F,X,H,E)}for(const[E,U]of _){if(!U.pos.length)continue;const F=new ft;if(F.setAttribute("position",new He(U.pos,3)),F.setAttribute("color",new He(U.rgb,3)),F.computeVertexNormals(),F.setAttribute("street",new He(U.attr,4)),E!=="roads"){const H=new Uint8Array(U.pos.length/3);for(const J of U.parts){H.fill(J.use,J.start,J.end);for(const re of J.low||[])H.fill(J.use+10,re,re+6)}F.setAttribute("facadeUse",new Eo(H,1))}E==="roads"&&(p.bindRoads(F),c&&Wn(F,c));const X=new it(F,E==="roads"?p.road:p.wall);X.userData.siteBackdrop=!0,X.userData.__noGtao=!0,X.receiveShadow=!0,n.add(X),U.mesh=X,E==="skyline"&&(X.name="원경 건물"),E!=="roads"&&A.push({mesh:X,parts:U.parts,far:E==="skyline",outside:!1})}const T=Br(P,h,c);T&&n.add(T);const K=[[0,0],[-o/2,-r/2],[o/2,-r/2],[-o/2,r/2],[o/2,r/2]],B=nt-Math.max(Math.abs(s[0]),Math.abs(s[1]));let W;const Q=ea(m,C.userData.treeShadows);if(Q&&c){const E=Q.mesh.geometry;Q.mesh.geometry=Qn(E,c,!0),E.dispose()}return Q&&n.add(Q.mesh),{group:n,shore:y,count:oe,distantCount:xe,illustrated:ne,omitted:ge,cutRoads:ve,cutBridges:we,walls:m,level:c,setAerial(E){p.setAerial(E),M=E===!0,S()},baseAt:(E,U,F)=>N.get(E)?.base??c?.(U,F)??0,displayed:E=>!!N.get(E)?.mesh?.visible,lighting(E){C.userData.applyWater?.(E),C.userData.applySeason?.(E),T?.material.userData.weather(E.weather),p.apply(E),v=E.night;const U=E.sun;Q?.paint(E.weather,E.night,U?.dir?{dir:[-U.dir[0],U.dir[1],U.dir[2]]}:U,E.season)},update(E,U=!1){const F=o/2-E.position.x,X=E.position.z-r/2,H=E.position.y;if(!W||W.x!==F||W.z!==X||W.h!==H||W.walking!==U){W={x:F,h:H,z:X,walking:U};let J=!1;for(const re of A)if(re.far){const ee=Math.max(Math.hypot(F,X),Math.hypot(o,r)/2)>=B;(ee||re.outside)&&Fo(re,K,F,H,X,U),re.outside=ee}else Fo(re,K,F,H,X,U)&&(J=!0);J&&Q?.refresh()}S()},dispose(){n.removeFromParent(),Q?.dispose(),C.removeFromParent();for(const E of C.children)E.geometry.dispose(),E.material.dispose();for(const E of n.children)E.geometry.dispose();T?.material.dispose(),g.dispose(),p.dispose(),y?.dispose()}}}function Wr(e,t){if(!e?.sun||!t?.sun)return!1;const s=e.sun,o=t.sun;if(s.alt!==o.alt||s.az!==o.az||!s.dir||!o.dir||s.dir.length!==o.dir.length||s.dir.some((a,i)=>a!==o.dir[i]))return!1;const r=Object.keys(e);return r.length===Object.keys(t).length&&r.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function il(e,t,s,o){const{scene:r,camera:a,w:i,d:l}=e;let c,n,f,d,u,h;const p=r.children.find(A=>A.userData.reviewGround),m=p?.geometry?.type==="PlaneGeometry"&&p.rotation.x===-Math.PI/2&&p.material?.isMeshBasicMaterial&&p.geometry.parameters.width>=960&&p.geometry.parameters.height>=960,g=r.children.filter(A=>A.userData.yardStripe),v=new Set,M={value:null},w=[-.55,.64,.53],S=m?ir(e,p,o):null;let y=null,j=null;function b(){if(!(!n?.group.visible||!h))return p?.geometry?.orbitSurface?.(i/2-a.position.x,a.position.z-l/2)}function x(){y&&a.near===y.near&&(a.near=y.base,a.updateProjectionMatrix()),y=null}function k(){if(x(),!!f){S?.pause(),t.walkSurface=null,h?.(),h=null,u?.apply(null),c?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const A of v)A.visible=!0;v.clear()}}function P(){if(f){if(n){n.group.visible=!0;for(const A of g)A.visible&&(v.add(A),A.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}if(d&&(d.visible=!0),c.apply({...f,mapped:!!n}),M.value=f.sun?.dir||w,n?.level&&!h&&(h=wi(r,n.level,{...f,w:i,d:l,groundSun:M,grain:c.grain,shore:n.shore})),h){const A=n.level,N=Math.min(220,Math.min(p.geometry.parameters?.width??960,p.geometry.parameters?.height??960)/2-1);t.walkSurface={cx:i/2,cz:l/2,radius:N,height(R,O){const q=i/2-R,Y=O-l/2,oe=N/Math.max(N,Math.hypot(q,Y));return A(q*oe,Y*oe)}}}u.apply(f),h?S?.show(f,n,A=>{const N={...f,sun:A};t.siteSun=A?.alt>0?A:null,s(t.siteSun?"현장":"기본"),n.lighting(N),c.relight(),M.value=A?.dir||w}):S?.dispose(),o()}}function C(A,N=!1){if(N&&Wr(f,A)||!A&&!f)return;if(k(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(n?.dispose(),n=null),(!d||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(d?.dispose(),d=null),f=t.siteContext=A,!f){S?.dispose(),s("기본");return}try{c??=gr(e),u??=Ta(e),A.data&&!n&&(n=Or({...A,w:i,d:l,connected:m,wake:o}),r.add(n.group)),A.terrain&&!d&&(d=Ha({...A,w:i,d:l,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&r.add(d)),t.siteSun=A.sun?.alt>0?A.sun:null,s(t.siteSun?"현장":"기본"),P()}catch(O){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,s("기본"),O}}function _(){k(),S?.dispose(),d?.dispose(),d=null,c?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,c=null,f=null}return t.siteContext&&C(t.siteContext),{beforeFrame(A){return j=A,o(),()=>{j===A&&(j=null)}},apply:C,suspend:k,resume:P,dispose:_,active:()=>!!f,clearOrbit(){const A=b();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,N)=>!!n?.group.visible&&ss(e,t,A,N,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=j;if(A&&(j=null,A(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const N=y&&a.near===y.near?y.base:a.near,R=a.position.y-(b()?.ground??0),O=Math.max(N,Math.min(12,R/32));O!==a.near&&(a.near=O,a.updateProjectionMatrix(),y={base:N,near:O})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Qa(e.renderer.domElement,a,f.bearing),as(e,f,n,t.fp?.on||t.fp?.trans),!!c.update()||!!A}}}const tn=(e,t,s)=>Math.max(t,Math.min(s,e));function qr({data:e,bearing:t=180,offset:s=[0,0]},o,r,a){const i=b=>mt(b,t,s),l=[];for(const b of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=La(b,i);if(!x||Zn(x[0],o,r,x.slice(1)))continue;const k=Math.sqrt(Te(b,s,!0)),P=tn(b.height||5,2,400);let C=0,_=0;for(const A of x[0])C+=A[0],_+=A[1];l.push({distance:k,height:P,angle:Math.atan2(C,_)})}l.sort((b,x)=>b.distance-x.distance);const c=e.roads.map(b=>Math.sqrt(Te(b,s,!1))).sort((b,x)=>b-x),n=Math.max(o,r),f=l.slice(0,4),d=Math.max(0,...f.map(b=>b.height)),u=f[0]?.distance||0,h=c.length?Math.min(c[0]+9,f.length?2*u+35:1/0):0,p=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(h,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let b=0;b<12;b++){const x=Math.PI-.58+b*Math.PI/6;let k=0;for(const P of f){const C=Math.cos(x-P.angle);k+=(C>.65?-3:-C)/(1+P.distance/50)}k>g&&(g=k,m=x)}const v=pn({data:e,bearing:t,offset:s},o,r).filter(b=>b.kind!=="road"&&b.distance<100),M=v.filter((b,x)=>v.findIndex(k=>k.name===b.name)===x).slice(0,3);let w=p;if(M.length){let b=0,x=0;for(const k of M){const P=k.height>20?1.85:1;b+=P*k.x/k.distance,x+=P*k.z/k.distance,w=Math.max(w,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(b,x)>.45&&(m=Math.atan2(-b,-x))}const S=M.length&&e.extra?.length?1.06:tn(.84+d*.002,.84,1.04),y=a>=1.8,j=Math.max(w*2/tn(a,.42,1.22),Math.hypot(o,r)*(y?1.85:1.55)/tn(a,.42,1));return{rx:S,ry:m,span:j,vx9:y?-.15:0,vy9:y?.087:0}}function rl(e,t,s,o,r){if(!e?.data)return!1;const{rx:a,ry:i,span:l,vx9:c,vy9:n}=qr(e,t,s,o.aspect),f={rx:a,ry:-i,zoom:.88,dk9:1,vx9:c,vy9:n};if(!r(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-s/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return r({...f,dk9:Math.max(1.5,l/u)})}export{sl as Controls,rl as moveOverview,il as siteView};
