const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./HDRLoader-B5e3c5Vo.js","./vendor-three-CgSiWEgc.js"])))=>i.map(i=>d[i]);
import{d as oe,bP as Cn,j as F,cz as Nn,_ as Ko}from"./index-CNr2XYR9.js";import{V as Ce,D as kt,y as ft,L as ut,J as Et,r as yt,I as $o,B as st,F as Le,M as nt,aw as Yo,f as he,ao as Pt,ap as xo,ay as bt,x as St,az as Zo,R as It,n as nn,k as Jo,aA as Qo,S as Bt,a9 as vo,b as Dt,m as Pn,W as ea,ar as Rn,aB as ta,aC as Tn,aD as bo,C as na,aE as oa,T as aa,a5 as yo,X as Ln,ah as zt,aF as ia,a2 as sa,aG as ra,t as wo,aH as la,s as Mo}from"./vendor-three-CgSiWEgc.js";import{n as on,f as ca,s as Tt,l as Un,a as Ht,t as _n,i as ko}from"./siteSources-retry-DmQz1It-.js";import{bC as fa,bD as sn,bE as ua,bF as rn,bG as da,bH as ha,bI as So,bJ as zo,bK as pa,bL as ma,bM as ga,bN as jo,bO as Vn,bP as Gn,bQ as xa,bR as va,bS as ba,bT as ya,bU as Fn,bV as Pe,bW as wt,bX as tt,bY as bn,bZ as Dn,b_ as wa,b$ as Ma}from"./usePreviewWarm-CFBCvyjX.js";import{l as On,a as ka,b as Sa,s as Nt,h as Ao,c as za,d as ja,e as Aa,m as Ca,t as Pa}from"./siteEnvironment-retry-CveMtoJP.js";import{b as Wn}from"./siteLocator-retry-Cpg6iU0d.js";import{suggestAddress as _a,lookupCommittedAddress as Fa}from"./siteLookup-retry-BX0K2CLT.js";import"./vendor-react-C6WxKkic.js";import"./vendor-firebase-CXRkFnUI.js";import"./fflate.module-C4YbihPs.js";import"./siteApartmentMatch-retry-CmCEN5st.js";import"./siteLots-retry-3VabFNs9.js";function Da(e,t,i){const o=e*Math.PI/180,l=Math.sin(o),a=Math.cos(o);return Math.atan2(-l*t-a*i,a*t-l*i)*180/Math.PI}const $t=new WeakMap;function Co(e,t){e.style.setProperty("--north",t+"deg")}function Ea(e,t){const i=$t.get(e)||{};return i.node=t,$t.set(e,i),i.angle!=null&&Co(t,i.angle),()=>{i.node===t&&(i.node=null)}}function Ia(e,t,i){if(!e||!Number.isFinite(i))return;t.updateMatrixWorld();const o=t.matrixWorld.elements,l=Math.round(Da(i,o[0],o[2])*10)/10;let a=$t.get(e);a||$t.set(e,a={}),l!==a.angle&&(a.angle=l,a.node&&Co(a.node,l))}const Kt=new WeakMap;function Ba(e,t){const i={host:t};return Kt.set(e,i),()=>{Kt.get(e)===i&&Kt.delete(e)}}function Na(e,t,i,o){const l=new Set,a=[];for(const r of e){const{x:c,y:s,name:n,half:f}=r,d=n.replace(/\s+/gu,"").toLowerCase();if(!(l.has(d)||c<f+5||c>t-f-5||s<32||s>i-6)&&!o.some(([u,p,h,m])=>c+f>u&&c-f<h&&s>p&&s-30<m)&&!a.some(u=>Math.abs(c-u.x)<f+u.half+6&&Math.abs(s-u.y)<34)&&(a.push(r),l.add(d),a.length===5))break}return a}function Ra([e,t,i],[o,l,a],r){const c=o-e,s=a-i;if(l<.75*Math.hypot(c,s))return!0;for(const{pts:n,H:f,owner:d}of r){const u=d?.H??f;if(u<=Math.min(t,l)||!d?.mesh?.visible)continue;let[p,h]=n.at(-1);for(const[m,g]of n){const b=m-p,w=g-h,y=c*w-s*b;if(Math.abs(y)>1e-8){const S=((p-e)*w-(h-i)*b)/y;if(S>0&&S<1&&t+S*(l-t)<u){const M=((p-e)*s-(h-i)*c)/y;if(M>=0&&M<=1)return!0}}p=m,h=g}}return!1}function Ta(e,t,i){const[o,l,a,r]=i?[t.top-e.top,e.right-t.right,t.bottom-e.top,e.right-t.left]:[t.left-e.left,t.top-e.top,t.right-e.left,t.bottom-e.top];return[o-4,l-4,a+4,r+4]}function La({renderer:e,camera:t,w:i,d:o},l,a,r){const c=e.domElement,s=Kt.get(c);if(!s)return;const{host:n}=s;if(!a?.group.visible||r){n.hidden=!0;return}n.hidden=!1,t.updateMatrixWorld();const f=t.matrixWorld.elements.join(",")+"|"+t.projectionMatrix.elements.join(",");if(s.signature===f&&s.layout===a&&s.width===c.width&&s.height===c.height)return;s.layout!==a&&(s.places=on(l,i,o)),Object.assign(s,{layout:a,signature:f,width:c.width,height:c.height});const d=n.clientWidth,u=n.clientHeight;if(!(d>0&&u>0))return;const p=n.getBoundingClientRect(),h=globalThis.__rot90,m=p[h?"height":"width"]/d||1,g=[],b=[...n.children],w=new Ce(i/2,2,o/2).project(t),y=(w.x+1)*d/2,S=(1-w.y)*u/2,M=[[y-22/m,S-20/m,y+22/m,S+18/m]],z=n.parentElement.querySelector(".ns-stamp");z&&M.push([z.offsetLeft-6,z.offsetTop-5,d,u]),M.push([0,0,d,Math.min(u*.28,136/m)],[0,u-48/m,d,u]);const v=M.map(j=>j.map(_=>_*m)),x=n.parentElement.parentElement;for(const j of x.querySelectorAll(".neo-review-open,.neo-scene-dock,.neo-scene-actions,.neo-scene-brand")){const _=j.getBoundingClientRect();_.width&&_.height&&v.push(Ta(p,_,h))}const k=[i/2-t.position.x,t.position.y,t.position.z-o/2];for(const j of s.places){const _=a.baseAt?.(j.block,j.x,j.z)??0;if(j.kind==="road"&&Ra([j.x,_+1,j.z],k,a.walls)||j.block&&!a.displayed(j.block))continue;const A=b.find(N=>N.dataset.place===j.name);if(A)for(const[N,L]of[[j.x,j.z],...j.near?[j.near]:[]])for(const V of j.height>12?[j.height+1,j.height*.53,j.height*.23]:[j.height+(j.kind==="park"?4:1)]){const X=new Ce(i/2-N,V+_,o/2+L).project(t);if(X.z>1||X.z<-1)continue;const K=(1+X.x)*d/2,te=(1-X.y)*u/2;g.push({...j,node:A,x:K*m,y:te*m,half:A.offsetWidth*m/2})}}const P=Na(g,d*m,u*m,v);for(const j of b){const _=P.find(A=>A.node===j);j.style.visibility=_?"visible":"hidden",_&&(j.style.transform="translate("+_.x/m+"px,"+_.y/m+"px) translate(-50%, -100%)")}}function Ua({camera:e,renderer:t,w:i,d:o,h:l,scene:a,canApproach:r},c,s,n,f){if(c.fp?.on||c.fp?.trans||c.pending||c.pendingArm||c.dir==="dragOpen"||c.dir==="pinch"||c.dir==="armedPlace"||c.dir==="scroll"||c.dir==="tapOnly")return!1;const{left:d,top:u,width:p,height:h}=t.domElement.getBoundingClientRect();if(!(p>0&&h>0))return!1;const m=a.userData.__neoBounds?.topH||l||4,g=new Ce;let b=1/0,w=-1/0,y=1/0,S=-1/0;for(const v of[0,i])for(const x of[0,m])for(const k of[0,o]){if(g.set(v,x,k).project(e),!(g.z>=-1&&g.z<=1))return!1;const P=d+p*(1+(f?g.y:g.x))/2,j=u+h*(1+(f?g.x:-g.y))/2;b=Math.min(b,P),w=Math.max(w,P),y=Math.min(y,j),S=Math.max(S,j)}if(w-b>p*.46||S-y>h*.46)return!1;const M=(s-(b+w)/2)/Math.max(22,(w-b)*.55),z=(n-(y+S)/2)/Math.max(22,(S-y)*.55);return M*M+z*z<=1&&r?.(s,n)!==!1}function Va(e,t,i){let o;const l=()=>{o=null};function a(n){if(l(),!n.isPrimary||n.button!==0||n.altKey||n.ctrlKey||n.metaKey||n.shiftKey)return;const f=t();!f||n.target!==f.element||!f.site.onBuilding(n.clientX,n.clientY)||(o={ctrl:f,id:n.pointerId,x:n.clientX,y:n.clientY,time:n.timeStamp})}function r(n){o&&(o.id!==n.pointerId||Math.hypot(n.clientX-o.x,n.clientY-o.y)>4)&&l()}function c(n){r(n);const f=o;if(l(),!f||!n.isPrimary||n.button!==0||n.timeStamp-f.time>420)return;const d=t();d===f.ctrl&&n.target===d.element&&d.site.onBuilding(n.clientX,n.clientY)&&i(d)&&d.site.finishBuildingTap()}const s={pointerdown:a,pointermove:r,pointerup:c,pointercancel:l,wheel:l,blur:n=>{n.target===e&&l()},resize:l};for(const[n,f]of Object.entries(s))e.addEventListener(n,f,{capture:!0,passive:!0});return()=>{l();for(const[n,f]of Object.entries(s))e.removeEventListener(n,f,!0)}}const Ga={spring:"04",summer:"07",autumn:"10",winter:"01"},Oa=e=>["winter","spring","summer","autumn","winter"][Math.floor(e/3)];function pt(e,t=Date.now()){const i=new Date(t+324e5).toISOString(),{pin:o,season:l,day:a,bearing:r,forecast:c}=e,s=l==="now"?i.slice(0,10):i.slice(0,5)+Ga[l]+"-15",n=a==="now"?i.slice(11,16):a,f=u=>fa({...o,date:s,time:u,bearing:r});let d=f(n>"17:00"?"17:00":n);return d&&d.alt<=0&&n<"17:00"&&(d=f("17:00")),d&&d.alt<=0&&(d=f("16:00")),(!d||d.alt<=0)&&(d=null),{...e,sun:d,night:!1,season:l==="now"?Oa(+s.slice(5,7)):l,weather:c?.weather||e.weather}}function Wa(e,t,i,o=globalThis){let l=!1,a,r,c;const s=()=>{l||(l=!0,a?.(),r!==void 0&&o.clearTimeout(r),t=i=a=r=c=null)},n=f=>{if(l)return;const d=i;s(),d(f)};return e.then(f=>{if(l)return;const d=t();if(!f.detail||!d?.beforeFrame||o.document?.hidden)return n(f);c=f,f.detail.then(u=>{l||n({...c,...u,detail:null})}),a=d.beforeFrame(()=>n(c)),r=o.setTimeout(()=>n(c),100)}),s}const qa={asphalt:"아스팔트",concrete:"콘크리트","concrete:plates":"콘크리트판","concrete:lanes":"콘크리트",paved:"포장",unpaved:"비포장",dirt:"흙길",ground:"비포장",earth:"흙길",compacted:"다짐길",gravel:"자갈길",fine_gravel:"잔자갈길",sand:"모래길",paving_stones:"블록 포장",sett:"석재 포장",cobblestone:"석재 포장",grass:"풀길"};function Xa(e,t,i,o,l){const a=e[t-1],r=e[t];let c=a[0]+i*(r[0]-a[0]),s=a[1]+i*(r[1]-a[1]),n=0;for(let f=l>0?t:t-1;f>=0&&f<e.length&&n<o;f+=l){const[d,u]=e[f],p=Math.hypot(d-c,u-s);if(!p)continue;const h=Math.min(o-n,p);c+=(d-c)*h/p,s+=(u-s)*h/p,n+=h}return{x:c,y:s,length:n}}function Ha({road:e,index:t,along:i,len:o},l){if(typeof l?.elevation!="function"||e.bridge)return;const a=h=>Xa(e.points,t,i/o,50,h),r=a(-1),c=a(1),s=r.length+c.length,n=c.x-r.x,f=c.y-r.y;if(s+1e-9<Math.max(50,(l.resolution||30)*1.6)||Math.hypot(n,f)<.9*s)return;const d=l.elevation(c.x,c.y)-l.elevation(r.x,r.y);if(!Number.isFinite(d)||Math.abs(d)+1e-9<Math.max(3,s*.035))return;const u=Math.atan2(n*Math.sign(d),f*Math.sign(d))*4/Math.PI;return["북","북동","동","남동","남","남서","서","북서"][(Math.round(u)+8)%8]+"쪽 오르막 추정"}function Ka(e,t,i){const o=ca(e,t);if(!o)return"";const l=o.road,a=l.width>0?"폭 "+(l.estimated?"약 ":"")+Math.round(l.width*10)/10+"m":"";return["인접 도로",qa[l.surface],l.lanes&&l.lanes+"차로",a,Ha(o,i)].filter(Boolean).join(" · ")}const $a={spring:"봄",summer:"여름",autumn:"가을",winter:"겨울"},Yt={clear:"맑음",cloudy:"흐림",rain:"비",snow:"눈",fog:"안개"},Ye=[0,0];function Zt(e,t){return F.jsxs(F.Fragment,{children:[e&&F.jsxs("span",{children:[F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openfreemap.org/",children:"OpenFreeMap"})," · ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://openmaptiles.org/",children:"© OpenMapTiles"})," · Data from ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://www.openstreetmap.org/copyright",children:"OpenStreetMap"})]}),t&&F.jsxs("span",{children:[F.jsx("a",{href:"https://api.met.no/",target:"_blank",rel:"noreferrer",children:"MET Norway"})," 예보 시각화 · ",F.jsx("a",{href:"https://creativecommons.org/licenses/by/4.0/",target:"_blank",rel:"noreferrer",children:"CC BY 4.0"})]})]})}function Ya({tiles:e,canvas:t}){const[i,o]=oe.useState(!1);return oe.useEffect(()=>{if(i)return;let l;const a=t.parentElement;function r(n){(n.target===t||n.target.closest?.(".ns-compass"))&&o(!0)}function c(){clearTimeout(l),document.hidden||(l=setTimeout(()=>o(!0),5200))}c(),document.addEventListener("visibilitychange",c);const s=["pointerdown","wheel","click"];for(const n of s)a?.addEventListener(n,r,{capture:!0,passive:!0});return()=>{clearTimeout(l),document.removeEventListener("visibilitychange",c);for(const n of s)a?.removeEventListener(n,r,!0)}},[t,i]),F.jsxs("div",{className:"ns-attribution",children:[e&&F.jsx("a",{href:"https://openmaptiles.org/",target:"_blank",rel:"noreferrer",children:"OpenMapTiles"}),F.jsx("a",{className:i?"ns-folded":void 0,href:"https://www.openstreetmap.org/copyright",target:"_blank",rel:"noreferrer",children:"© OpenStreetMap"})]})}function Za({shown:e,children:t,overlap:i,canvas:o}){const[l,a]=oe.useState(!1);oe.useEffect(()=>{const n=()=>a(o?.dataset.aerial==="active");return n(),o?.addEventListener("neo-aerial",n),()=>o?.removeEventListener("neo-aerial",n)},[o]);const r=oe.useRef(null);oe.useEffect(()=>{function n(f){const d=r.current;if(d?.open){if(f.type==="keydown"){if(f.key!=="Escape")return;f.stopPropagation(),d.querySelector("summary").focus()}else if(d.contains(f.target))return;d.open=!1}}return document.addEventListener("pointerdown",n,!0),document.addEventListener("keydown",n,!0),()=>{document.removeEventListener("pointerdown",n,!0),document.removeEventListener("keydown",n,!0)}},[]);const c=!!(e.data?.source?.includes("OpenMapTiles")||e.terrain?.coast?.length),s=i?"겹침 가능 · 현장 정보와 자료 출처":"현장 정보와 자료 출처";return F.jsxs("div",{className:"ns-origin",children:[l&&F.jsx("span",{className:"ns-aerial",children:"© 국토교통부 공간정보 오픈플랫폼(브이월드)"}),(c||e.osm)&&F.jsx(Ya,{canvas:o,tiles:c},e.pin?.latitude+","+e.pin?.longitude),F.jsxs("details",{ref:r,className:i?"ns-attention":void 0,children:[F.jsx("summary",{"aria-label":s,title:s,children:"©"}),F.jsxs("div",{className:"ns-sources",children:[F.jsxs("span",{children:[e.data?.terrainOnly?"주변 건물·도로 미확인":e.data?e.data.missing?"일부 누락":e.data.truncated?"일부 표시":"현장 예상도":e.emptyMap?"지도 자료 없음 · 날씨만":e.regional?"지역 날씨만 · 주변 예시":e.forecast?"날씨만 · 주변 예시":"환경 예시"," · ",e.detail?"불러오는 중":e.forecast?e.forecast.time.slice(11)+" · "+Yt[e.forecast.weather]:Yt[e.weather]+" 예시"]}),t,F.jsx("strong",{children:"자료 출처"}),F.jsx("span",{children:"층수는 확인된 자료를 우선합니다. 외관·높이·조경은 추정한 모습입니다."}),(e.data?.official||e.officialAddress)&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.arcgis.com/home/item.html?id=b2c7a37bac8d4e40a85435b3f3d96d05",target:"_blank",rel:"noreferrer",children:"행정안전부 · 한국에스리"})," · ",e.data?.official?"건물 윤곽·지상층수":"주소 위치"]}),e.data&&(e.data.extra||e.data.buildings.some(n=>n.registryHeight||!n.official&&(n.floors||n.levels)))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15047924/fileData.do",target:"_blank",rel:"noreferrer",children:"아산시 건축물대장"}),(e.data.extra?.length||e.data.buildings.some(n=>n.levels||n.registryHeight))&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"https://www.data.go.kr/data/15047923/fileData.do",target:"_blank",rel:"noreferrer",children:"집합"})]})," · 배치·외형 추정"]}),(e.data?.places?.some(n=>n.housing)||e.data?.buildings.some(n=>n.housingFloors))&&F.jsxs("span",{children:[F.jsx("a",{href:"https://www.data.go.kr/data/15106861/fileData.do",target:"_blank",rel:"noreferrer",children:"한국부동산원"})," · ",F.jsx("a",{href:"https://www.data.go.kr/data/15106866/fileData.do",target:"_blank",rel:"noreferrer",children:"단지 층수"})," · 높이·외관 추정 · ",F.jsx("a",{href:new URL(""+new URL("siteWingPoints-DgOBV4wA.json",import.meta.url).href,import.meta.url).href,download:"아파트동별표시자료.json",children:"ODbL 자료"})]}),!!e.data?.roads?.length&&F.jsxs("span",{children:[F.jsx("a",{href:"./roads-2612/README.txt",target:"_blank",rel:"noreferrer",children:"도로"})," · ",F.jsx("a",{href:"./streets-2612/README.txt",target:"_blank",rel:"noreferrer",children:"보도·경계"}),!!e.data.crossings?.length&&F.jsxs(F.Fragment,{children:[" · ",F.jsx("a",{href:"./crossings-2612/README.txt",target:"_blank",rel:"noreferrer",children:"횡단보도"})]})," ODbL · 일부 추정"]}),e.regional&&F.jsx(jo,{}),e.osm&&!c&&F.jsx("a",{target:"_blank",href:"https://www.openstreetmap.org/copyright",rel:"noreferrer",children:"© OpenStreetMap 기여자 · ODbL"}),Zt(c,e.forecast),e.terrain?.partial&&F.jsx("span",{children:"지형 일부 누락"}),e.terrain&&F.jsxs("a",{href:"https://github.com/tilezen/joerd/blob/master/docs/attribution.md",target:"_blank",rel:"noreferrer",children:[e.terrain.source||"Mapzen · USGS · NOAA"," · 높이 보간"]})]})]})]})}function Ja({canvas:e,action:t,onPress:i}){const o=oe.useRef(null);return Cn.useLayoutEffect(()=>Ea(e,o.current),[e]),F.jsx("button",{type:"button",className:"ns-compass","aria-label":t,title:t,ref:o,onPointerDown:l=>l.stopPropagation(),onClick:i,children:F.jsxs("span",{"aria-hidden":"true",children:[["북","동","남","서"].map((l,a)=>F.jsx("b",{style:{"--turn":a*90+"deg"},children:F.jsx("i",{children:l})},l)),F.jsxs("svg",{viewBox:"-15 -15 30 30","aria-hidden":"true",children:[F.jsx("path",{fill:"#d64541",d:"M0 -15 5 0 0 2 -5 0Z"}),F.jsx("path",{fill:"#4a5162",d:"M0 15 5 0 -5 0Z"})]})]})})}function Qa({canvas:e,state:t,dimensions:i}){const o=oe.useRef(null);Cn.useLayoutEffect(()=>Ba(e,o.current),[e,t,i]);const l=on(t,...i);return F.jsx("div",{className:"ns-places",ref:o,children:l.filter((a,r)=>l.findIndex(c=>c.name===a.name)===r).map(a=>F.jsxs("span",{"data-place":a.name,"data-kind":a.kind,children:[a.name,a.range&&F.jsx("small",{children:a.range})]},a.name))})}function ei({data:e,offset:t,setOffset:i,bearing:o,dimensions:l,addressPin:a}){const[r,c]=l,s=oe.useMemo(()=>So(e,o,t,r,c),[e,o,t,r,c]),n=oe.useMemo(()=>zo(e,a,t),[e,a,t]),f=ba(e),d=e.roads.filter(w=>w.bridge),[u,p]=oe.useState(null),h=ya(e,o,t,r,c),m=w=>w.map(([y,S])=>y+","+-S).join(" "),g=oe.useRef(null),b=w=>{const y=new DOMPoint(w.clientX,w.clientY).matrixTransform(g.current.getScreenCTM().inverse()),S=[Math.round(y.x),-Math.round(y.y)];if(Fn(e,S))return p(e);p(null),i(S)};return F.jsxs(F.Fragment,{children:[F.jsxs("div",{className:"ns-plan",children:[F.jsxs("svg",{ref:g,role:"img","aria-label":"주변 도로와 건물, 누르면 현장 중심 이동",viewBox:"-130 -82 260 164",onClick:b,children:[e.gaps?.map(({west:w,east:y,north:S,south:M},z)=>F.jsx("rect",{x:w,y:-S,width:y-w,height:S-M,fill:"#b6b8be","aria-label":"지도 자료가 없는 구역"},"missing"+z)),e.land?.map((w,y)=>F.jsx("path",{d:[w.points,...w.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:w.kind==="water"?"#7a8090":"#2e8b57",fillOpacity:.45},"land"+y)),e.roads.map((w,y)=>!w.bridge&&F.jsx("polyline",{points:m(w.points),strokeWidth:w.width,strokeLinecap:"round",fill:"none",stroke:"white"},y)),d.length>0&&F.jsxs("g",{fill:"none",strokeLinejoin:"round",strokeLinecap:"round","aria-label":"파란 테두리 교량",children:[d.map((w,y)=>F.jsx("polyline",{points:m(w.points),strokeWidth:w.width+1.8,stroke:Wn.edge},"edge"+y)),d.map((w,y)=>F.jsx("polyline",{"data-bridge":"",points:m(w.points),strokeWidth:w.width,stroke:Wn.deck},"deck"+y))]}),e.buildings.map((w,y)=>F.jsx("path",{d:[w.points,...w.holes||[]].map(S=>"M"+m(S)+"Z").join(" "),fillRule:"evenodd",fill:"#c3c8d2",stroke:"#7a8090",strokeWidth:".4"},y)),F.jsxs("g",{transform:"translate("+t[0]+" "+-t[1]+") rotate("+o+")",children:[F.jsx("rect",{x:-r/2,y:-c/2,width:r,height:c,stroke:"#b45309",strokeWidth:"1.2",fill:"#e67e22",fillOpacity:".85"}),F.jsx("path",{d:"M0 "+(-c/2-8)+"l5 7h-10Z",fill:"#b45309"}),F.jsx("circle",{r:"2",fill:"white"})]}),F.jsxs("g",{fontSize:"8",fontWeight:"700",fill:"#1a1f2e",children:[F.jsx("text",{x:"110",y:"-69",children:"↑ N"}),F.jsx("text",{x:"-120",y:"70",children:"50 m"}),F.jsx("path",{d:"M-120 74h50",stroke:"currentColor",strokeWidth:"1.5"})]})]}),F.jsx("div",{className:"ns-credit",children:Zt(!0,!1)})]}),(s.building||s.road||s.bridge)&&F.jsxs("div",{className:"ns-notice",role:"status",children:[s.road?"도로와 겹칠 수 있습니다. ":"",s.bridge?"지도상 교량과 겹쳐요. 실제 높이와 위치를 확인하세요. ":"",s.building?"기존 건물과 겹쳐 보일 수 있어요. 겹친 윤곽은 3D에서 가립니다. ":"","지도를 눌러 위치를 옮겨 보세요."]}),n&&!s.building&&!s.road&&!s.bridge&&e.buildings.length>0&&F.jsxs("div",{className:"ns-notice",role:"status",children:[n.metres?"주소 위치에서 지도상 가장 가까운 건물 윤곽까지 약 "+n.metres+"m입니다. ":"","지도에 건물이 빠졌을 수 있어요. 실제 현장 위치를 확인해 주세요."]}),F.jsx("small",{children:"지도상 예상 배치입니다. 필지 경계와 시공 가능 여부는 별도로 확인해 주세요."}),f&&F.jsxs("small",{className:"ns-coverage",role:"status",children:[u===e?"회색 구역은 선택할 수 없어 원래 위치를 유지합니다. ":"",h?"건물 일부가 조회되지 않은 구역에 걸쳐 겹침을 모두 확인할 수 없어요. ":"",f]}),d.length>0&&F.jsx("small",{children:"파란 테두리는 교량입니다. 3D의 단차는 구분용이며 실제 높이는 알 수 없어요."}),F.jsx("small",{children:"주황색은 내 건물, ▲는 정면입니다. 지도를 누르면 중심이 옮겨집니다. 지적 경계와 실제 진입 가능 여부는 현장에서 확인하세요."}),F.jsxs("div",{className:"nr-row",children:[F.jsxs("small",{children:["동 ",t[0],"m · 북 ",t[1],"m"]}),F.jsx("button",{type:"button",onClick:()=>{p(null),i(Ye)},children:"중심 복원"})]})]})}function Vr({onSiteRegion:e,commit:t,beginScene:i,records:o,setRecords:l,api:a,active:r,hidden:c,close:s,clearRef:n,onLight:f,photoMode:d}){const[u,p]=oe.useState(""),[h,m]=oe.useState([]),[g,b]=oe.useState(sn),w=!!g.city&&!u.trim(),y=h.length>0&&!h[0].regional&&(h[0].verifyOnMap||h[0].lot),S=oe.useRef(null);oe.useEffect(()=>()=>S.current?.abort(),[r,o]);const[M,z]=oe.useState(null),[v,x]=oe.useState(null),[k,P]=oe.useState(Ye),[j,_]=oe.useState(null),A=oe.useMemo(()=>ua(v,k),[v,k]),[N,L]=oe.useState("now"),[V,X]=oe.useState("now"),[K,te]=oe.useState("clear"),[Z,ae]=oe.useState(null),[R,Y]=oe.useState(!0),E=oe.useMemo(()=>Tt(A,k,Z),[A,k,Z]),H=E??Z??180,ee=oe.useMemo(()=>Ka(A,k,M),[A,k,M]),[D,U]=oe.useState(null),[O,C]=oe.useState(""),[B,G]=oe.useState(""),[I,q]=oe.useState(null),[Q,ne]=oe.useState(null),W=oe.useRef(null),se=oe.useRef(null),ce=oe.useRef(null),[fe,ke]=oe.useState(!1);Cn.useImperativeHandle(t,()=>ze);function _e(T,$=I){const J=T.read();T.overview($)&&(ce.current||(ce.current=J),ke(!0))}function Ue(T){return!ce.current||!T?.move(ce.current)?!1:(ce.current=null,ke(!1),!0)}oe.useEffect(()=>{if(!(!fe||c||d||!I?.data))return Va(window,()=>a.current?.review,Ue)},[a,fe,c,d,I?.data]);const me=()=>a.current?.review,Ze=rn.address||!!o,Ve=()=>{S.current?.abort(),W.current?.abort(),W.current=null,G("")};function Ge(){Ue(me()),Ve(),q(null),ne(null),me()?.site.apply(null)}oe.useEffect(()=>{if(!I?.data)return;const T=a.current?.review?.element;if(!T)return;const $=()=>{const J=a.current?.review;J?.element===T&&ne(J.site.summary())};return T.addEventListener("neo-site-layout",$),$(),()=>T.removeEventListener("neo-site-layout",$)},[a,I?.data]),oe.useEffect(()=>{n.current=Ge}),oe.useEffect(()=>{d&&Ue(a.current?.review)},[a,d]),oe.useEffect(()=>()=>{n.current=null,W.current?.abort()},[n]);function Fe(){Ge(),ae(null),_(null),m([]),x(null),z(null),P(Ye),U(null),C("")}function dt(T){Fe(),_(T),g.province||p(T.label||T.latitude.toFixed(6)+", "+T.longitude.toFixed(6))}async function pe(T,$){Ve();const J=new AbortController;W.current=J,G(T),C("");try{const ue=await $(J.signal);J.signal.aborted||ue()}catch(ue){J.signal.aborted||C(ue instanceof SyntaxError?"주소록 파일 형식을 확인해 주세요.":ue.message||"지금은 불러올 수 없습니다.")}finally{W.current===J&&Ve()}}async function ze(T,$,J,ue,ie,le){i?.();const re={...T,bearing:Tt(T.data)??180,season:"now",day:"now",offset:Ye,weather:"clear"},Be=await da(me,ie,ye=>ye.site.apply(pt(re)));if(ie.aborted||!Be)return;const{pin:Je,regional:Re}=re;(re.data?.extra?.length||re.data?.places?.length&&on(re,...Be.dimensions).some(ye=>ye.kind!=="road"&&ye.distance<100))&&_e(Be,re),le&&e?.(le),b(J),ae(null),P(Ye),p(J.province?ue:$||Je.latitude.toFixed(6)+", "+Je.longitude.toFixed(6)),_({...Je,addressPin:re.addressPin,regional:Re,osm:re.osm,officialAddress:re.officialAddress}),Y(!Re),x(re.data),z(re.terrain),U(re.forecast),q(re),ne(Be.site.summary()),f(Be.light()),C(Re?"지역 예보만 반영했습니다. 주변 건물은 예시입니다.":re.emptyMap?"이 범위에 지도 자료가 없어 날씨만 적용했습니다.":re.data?!re.detail&&!re.forecast?"예보 조회 실패 · 날씨는 예시입니다.":"":"주변 지도 조회 실패 · 날씨만 적용했습니다.")}function Ne(){if(Fe(),b(sn),p(""),!navigator.geolocation)return C("이 기기에서 위치를 얻을 수 없습니다. 지도 좌표를 붙여 넣어 주세요.");pe("위치 확인 중",async()=>{const T=await new Promise((ue,ie)=>navigator.geolocation.getCurrentPosition(ue,()=>ie(new Error("위치 권한이나 GPS 수신을 확인하거나 좌표를 입력해 주세요.")),{timeout:9e3,enableHighAccuracy:!0})),$=Gn(T.coords.latitude+", "+T.coords.longitude);if(!$)throw new Error("국내 위치만 지원합니다.");const J=xa($,T.coords.accuracy);return()=>{J.exact?(_(J),p($.latitude+", "+$.longitude)):m([J]),C(J.label+" · 지도에서 위치를 확인해 주세요.")}})}function je(T){const $=T||u;se.current?.querySelector('input[type="search"]')?.blur();const J=!g.province&&Gn($,{allowCenter:!1});if(J)return dt(J);Fe(),pe("주소 찾는 중",async ue=>{const ie=await Fa($,ue,o,g);if(ie.length===1&&ie[0].singleBuilding){const le=ie[0],re=await On(le,ue,N==="now"&&V==="now"&&K==="clear",!0,!0);return()=>{_(le),x(re.data),Y(!0),z(re.terrain),U(re.forecast),Ke({...re,offset:Ye,bearing:Tt(re.data)??180,season:N,day:V,weather:K})}}return()=>{m(ie),ie.length?ie[0].warning&&!(ie[0].lot&&ie[0].verifyOnMap)?C(ie[0].warning):ie[0].regional&&!w&&C("상세 위치를 찾지 못했어요. 지도에서 현장을 선택해 주세요."):C("일치하는 주소가 없습니다. 지번이나 좌표를 확인해 주세요.")}})}function Ae(){pe("주변 지도 읽는 중",async T=>{const[$,J]=await Promise.allSettled([ka(j,T),Sa(j,{signal:T})]);if($.status==="rejected")throw $.reason;const ue=$.value,ie=[];return va(ue)?(J.status==="rejected"&&ie.push("먼 지형은 불러오지 못했습니다."),()=>{x(ue),z(J.value||null),Y(!0),P(Ye),k!==Ye&&U(null),C(ie.join(" "))}):()=>C(ue.missing?"일부 구역을 불러오지 못했어요. 지도를 다시 조회해 주세요.":"이 범위에 표시할 지도 자료가 없어요. 위치를 확인해 주세요.")})}const De=j&&ha(j,k);function ge(){Ge(),U(null),pe("예보 확인 중",async T=>{const $=await Un(De,{signal:T,accepted:!0});return()=>{U($),X("now"),L("now")}})}oe.useEffect(()=>{r||Ve()},[r]);function Oe(){if(!j&&(u.trim()||g.province||h.length)){if(!h.length)return je();const $=se.current?.querySelector(".ns-options");$?.scrollIntoView({block:"nearest"}),$?.querySelector("button")?.focus({preventScroll:!0});return}if(j&&!v&&!D&&!I)return pe("선택한 현장 불러오는 중",async $=>{const J=await On(j,$,j.regional||N==="now"&&V==="now"&&K==="clear",!1,!0);return()=>{x(J.data),Y(!j.regional),z(J.terrain),U(J.forecast),Ke({...J,osm:J.osm||j.osm,offset:Ye,bearing:Tt(J.data,Ye,Z)??Z??180,season:N,day:V,weather:K})}});if(D&&D.expiresAt<=Date.now())return U(null),C("예보가 만료되었습니다. 다시 조회해 주세요.");const T={officialAddress:j?.officialAddress||j?.source==="Esri_KR",addressPin:Vn(j),regional:!!j?.regional,osm:j?.osm||j?.source==="OpenStreetMap",pin:De||{latitude:36.8,longitude:127},bearing:H,season:N,day:V,weather:K,data:R?A:null,terrain:R?M:null,offset:k,forecast:D};I?.detail&&T.data&&I.data===T.data&&I.offset===T.offset&&I.pin?.latitude===T.pin.latitude&&I.pin?.longitude===T.pin.longitude&&I.forecast===T.forecast&&I.terrain===T.terrain&&I.season===T.season&&I.day===T.day&&I.weather===T.weather&&(T.detail=I.detail),Ke(T)}function Ke(T){const $=me();if(!$)return C("3D 화면을 준비 중입니다.");try{const J=pt(T);$.site.apply(J),T.data&&(!I?.data||fe&&(T.data!==I.data||T.offset!==I.offset||T.bearing!==I.bearing))&&_e($,T),T.data||Ue($),q(T),ne($.site.summary()),f($.light()),T.detail&&W.current&&(W.current=null,G("")),s()}catch{Ge(),C("현장 화면을 준비하지 못했습니다. 기본 화면으로 복원했습니다.")}}oe.useEffect(()=>{if(!I?.detail||r)return;let T=!1;const $=Wa(I.detail,()=>a.current?.review?.site,({forecast:J,terrain:ue,data:ie=I.data,detail:le=null})=>{if(T||!a.current?.review)return;const re={...I,detail:le,forecast:J,terrain:ue,data:ie};try{a.current.review.site.apply(pt(re),!0),ie!==I.data&&(x(ie),ne(a.current.review.site.summary())),U(J),z(ue),q(re),le||C(J?"":"예보 조회 실패 · 날씨는 예시입니다.")}catch{const Be={...I,detail:le};a.current.review.site.apply(pt(Be)),q(Be),C(le?"건물 자료를 반영하지 못했습니다.":"지형과 날씨를 반영하지 못해 주변 지도만 표시합니다.")}});return()=>{T=!0,$()}},[a,I,r]),oe.useEffect(()=>{if(!I)return;const T=new AbortController;let $=!1;async function J(){if(!(document.hidden||$||T.signal.aborted)){$=!0;try{let ie=I;if(I.forecast)try{const le=await Un(I.pin,{signal:T.signal,accepted:!0});if(T.signal.aborted)return;(le.time!==I.forecast.time||le.expiresAt!==I.forecast.expiresAt)&&(ie={...I,forecast:le},q(ie),U(re=>re===I.forecast?le:re))}catch{if(T.signal.aborted)return;if(U(null),I.data){const le={...I,forecast:null};a.current?.review?.site.apply(pt(le)),q(le),C("예보 갱신 실패 · 지도는 유지하고 날씨는 예시로 전환했습니다.")}else Ue(a.current?.review),q(null),a.current?.review?.site.apply(null),C("예보 갱신 실패 · 기본 화면으로 복원했습니다.");return}(ie.day==="now"||ie!==I)&&a.current?.review?.site.apply(pt(ie),!0)}catch{Ue(a.current?.review),q(null),C("현장을 다시 적용해 주세요.")}finally{$=!1}}}const ue=setInterval(J,6e4);return document.addEventListener("visibilitychange",J),()=>{clearInterval(ue),T.abort(),document.removeEventListener("visibilitychange",J)}},[a,I]);const ot=(T,$,J,ue)=>F.jsx("div",{className:"ns-choices",role:"group","aria-label":T,children:Object.entries($).map(([ie,le])=>F.jsx("button",{type:"button","aria-pressed":String(J)===ie,onClick:()=>ue(ie),children:le},ie))}),[rt,de]=me()?.dimensions||[],be=oe.useMemo(()=>I?.data?.full&&rt&&de?So(I.data,I.bearing,I.offset,rt,de):null,[I,rt,de]),we=Q?.cutRoads||be?.road,Me=Q?.omitted||be?.building,Se=Q?.cutBridges||be?.bridge,Ee=Se?we?"도로·교량":"교량":"도로",Ie=oe.useMemo(()=>zo(I?.data,I?.addressPin,I?.offset),[I]),xe=me()?.bounds();return F.jsxs(F.Fragment,{children:[I?.data?.places?.length>0&&fe&&!d&&!c&&xe&&me().element.parentElement&&Nn.createPortal(F.jsx(Qa,{canvas:me().element,state:I,dimensions:me().dimensions}),me().element.parentElement),I&&!c&&xe&&me().element.parentElement&&Nn.createPortal(F.jsxs("div",{className:"ns-stamp","data-bearing":I.bearing,"data-buildings":I.data?.official?"official":void 0,style:{"--ns-source-width":Math.max(175,xe.width-24)+"px"},children:[I.data&&!d&&F.jsx(Ja,{canvas:me().element,action:fe?"내 건물 확대":"주변 조감도",onPress:()=>fe?Ue(me()):_e(me())}),F.jsxs(Za,{canvas:me().element,shown:I,overlap:!!(we||Se||Me),children:[I.data?.missing||I.data?.truncated||!I.data&&I.emptyMap?F.jsx("span",{className:"ns-risk",children:I.emptyMap?"지도 자료 없음":I.data.missing?"지도 일부 누락":"지도 일부 표시"}):null,we||Se||Me?F.jsx("span",{className:"ns-risk",children:we||Se?Ee+" 겹침 가능 · "+(Me?"건물 겹침 가능":Se?"높이 미확인":"위치 확인"):"기존 건물 겹침 가능 · 위치 확인"}):Ie?F.jsx("span",{className:"ns-risk",children:"주소 위치의 건물 윤곽 미확인"}):null]})]}),me().element.parentElement),r&&F.jsxs("div",{className:"ns-editor",ref:se,children:[F.jsxs("div",{className:"nr-row",children:[F.jsx("b",{children:"현장 위치"}),I?.data&&!d&&F.jsx("button",{type:"button",onClick:()=>{fe?Ue(me()):_e(me()),s()},children:fe?"내 건물 확대":"주변 조감도"}),F.jsx("button",{type:"button",onClick:Ne,children:"내 위치"})]}),F.jsx("small",{children:"한국에스리 조회 시 주변 구역·IP, 필요 시 기본 주소 전송"}),F.jsx(pa,{region:g,onChange:T=>{Fe(),b(T),p("")}}),F.jsxs("div",{className:"ns-search",children:[F.jsx("input",{type:"search","aria-label":"현장 상세주소",value:u,maxLength:4096,autoComplete:"off",placeholder:ma(g),onKeyDown:T=>{T.key==="Enter"&&!T.nativeEvent.isComposing&&(u.trim()||w)&&!B&&(T.preventDefault(),je())},onChange:T=>{Fe();const $=T.target.value;p($),S.current=_a($,g,o,J=>{!J[0].exact&&(!J[0].regional||J[0].lot)&&m(J)})}}),!y&&F.jsx("button",{type:"button",disabled:!u.trim()&&!w||!!B,onClick:()=>je(),children:w?"지도":Ze?"검색":"위치 설정"})]}),h.length>0&&F.jsx(ga,{api:a,bearing:Z,openMap:w&&h[0]?.regional,points:h,onPick:dt,editor:!0,onAlternate:T=>{const $=g.town&&(!/[읍면]$/.test(g.town)||g.village)?T.number:T.address;p($),je($)}}),(g.province||h[0]?.regional||j?.regional)&&F.jsx(jo,{}),h[0]?.source==="OpenStreetMap"&&Zt(!0,!1),F.jsxs("details",{children:[F.jsx("summary",{children:"주소로 위치 찾기"}),F.jsx("small",{children:rn.address?"상세 호수와 연락처는 빼고 입력하세요. 검색할 주소는 주소 검색 서버로 전송됩니다.":"지번은 법정동이나 읍·면과 리를 고른 뒤 숫자만 입력하세요. 현장 좌표를 붙여 넣거나 내 위치를 이용하세요. 지점 좌표가 없는 지도 링크는 사용할 수 없습니다. 동이 목록에 없으면 시·군·구까지만 고르고 법정동과 지번을 입력하세요."}),F.jsx("a",{href:"https://www.google.com/maps/",target:"_blank",rel:"noreferrer",children:"구글 지도 열기 ↗"}),F.jsx("small",{children:"보유한 현장 주소록이 있으면 이 기기에서만 검색합니다. JSON 배열에 도로명주소, 지번주소, 위도, 경도가 필요합니다."}),F.jsx("input",{"aria-label":"주소록 열기",type:"file",accept:".json",onChange:T=>{const $=T.target.files[0];$&&(Fe(),l(null),pe("주소록 확인 중",async()=>{if($.size>5e6)throw new Error("5MB 이하 주소록을 선택해 주세요.");const J=JSON.parse(await $.text());if(!Array.isArray(J)||!J.length)throw new Error("주소록 목록을 확인해 주세요.");return()=>{l(J),C("주소록 "+J.length+"건을 열었습니다.")}}))}})]}),j&&F.jsxs(F.Fragment,{children:[F.jsx("small",{children:"지도·지형은 현장 주변 구역을 한국에스리, OpenFreeMap, AWS, 브이월드에, 예보는 소수 둘째 자리까지의 좌표를 MET Norway에 전송합니다. 각 조회 시 접속 IP도 제공처에 전달됩니다."}),F.jsxs("div",{className:"nr-grid two",children:[!j.regional&&F.jsx("button",{type:"button",disabled:!!B,onClick:Ae,children:"주변 지도 보기"}),rn.weather&&F.jsx("button",{type:"button",disabled:!!B,onClick:ge,children:"현재 예보 조회"})]})]}),B&&F.jsx("div",{role:"status",children:B}),O&&F.jsx("div",{role:"status",className:"ns-notice",children:O}),v&&F.jsxs(F.Fragment,{children:[rt&&de?F.jsx(ei,{addressPin:Vn(j),data:A,offset:k,setOffset:T=>{Ve(),U(null),P(T)},bearing:H,dimensions:[rt,de]}):F.jsx("small",{children:"건물 규격을 확인 중입니다."}),M&&F.jsxs("small",{children:["약 ",Math.round(M.resolution),"m 간격의 지형 추정 · 건물 자리는 평탄 처리. ",F.jsx("a",{target:"_blank",rel:"noreferrer",href:"https://registry.opendata.aws/terrain-tiles/",children:M.source})," · ",M.accessedAt.slice(0,10)]}),F.jsxs("label",{children:[F.jsx("input",{type:"checkbox",checked:R,onChange:T=>Y(T.target.checked)})," 주변 건물과 도로 함께 보기"]})]}),F.jsxs("b",{children:["건물 정면",E!=null&&" · 도로 평행 "+Math.round(H*10)%3600/10+"°"]}),F.jsxs("div",{className:"ns-choices",role:"group","aria-label":"건물 정면",children:[E!=null&&F.jsx("button",{type:"button","aria-pressed":Z==null,onClick:()=>ae(null),children:"길 쪽"}),["북향","동향","남향","서향"].map((T,$)=>F.jsx("button",{type:"button","aria-pressed":(E==null?H:Z)===$*90,onClick:()=>ae($*90),children:T},T))]}),ee&&F.jsx("small",{className:"ns-street",children:ee}),v&&E==null&&F.jsxs("label",{children:["도로 방향 미확인 · ",H,"° ",F.jsx("input",{"aria-label":"건물 각도",type:"range",min:"0",max:"359",value:H,onChange:T=>ae(+T.target.value)})]}),F.jsx("b",{children:"계절과 시간"}),ot("계절",{now:"현재",...$a},N,T=>{L(T),U(null)}),ot("시간",{now:"자동","09:00":"아침","13:00":"한낮","17:00":"오후 5시"},V,X),F.jsx("b",{children:"날씨"}),ot("날씨",Yt,D?"":K,T=>{te(T),U(null)}),D&&F.jsxs("div",{className:"ns-forecast",children:[F.jsxs("b",{children:[Yt[D.weather]," · ",D.temperature," °C · 풍속 ",D.wind," m/s"]}),F.jsxs("small",{children:[D.time.replace("T"," ")," 한국 시각부터 ",D.periodHours,"시간 예보 · 강수량 ",D.precipitation,"mm"]}),Zt(!1,!0)]}),F.jsxs("small",{children:["한국 시각 기준 · ",j?"선택한 위치":"위치 미지정 시 중부 예시"," · 견적 금액과 출력 사진은 그대로입니다. ",R&&v?"겹친 건물과 앞쪽 건물을 생략하며 수목·창문·차선은 예시입니다.":"수목과 주변은 연출 이미지입니다."]}),Q&&I?.data===A&&R&&I.bearing===H&&I.offset===k&&F.jsxs("small",{children:["3D 표시 기준 · 적용한 주변 건물 윤곽 ",Q.buildings,"개",Q.illustrated?" · 대장 면적 기반 배치 추정 "+Q.illustrated+"개":""," · 겹친 윤곽 ",Q.omitted,"개 제외 · 도로와 겹칠 수 있는 구간 ",Q.cutRoads,"곳",Q.cutBridges?" · 교량 "+Q.cutBridges+"곳":""]}),F.jsxs("div",{className:"ns-actions",children:[F.jsx("button",{type:"button",onClick:()=>{Fe(),b(sn),l(null),p(""),X("now"),L("now"),te("clear"),f(me()?.light()),s()},children:"기본 복원"}),F.jsx("button",{type:"button",disabled:!!B,onClick:Oe,children:"3D에 적용"})]})]})]})}const ct=1024,ln=ct/2;let qn;function ti(){const e=new Uint8Array(ct*ct*4);let t=3417;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<4;o++){let a=function(c,s,n,f,d,u){const p=Math.cos(d),h=Math.sin(d),m=Math.ceil(Math.abs(p*n)+Math.abs(h*f)),g=Math.ceil(Math.abs(h*n)+Math.abs(p*f)),b=1/(n*n),w=1/(f*f);for(let y=Math.max(4,Math.floor(s)-g);y<=Math.min(ln-5,s+g);y++){const S=y-s;for(let M=Math.max(4,Math.floor(c)-m);M<=Math.min(ln-5,c+m);M++){const z=M-c,v=p*z+h*S,x=p*S-h*z;if(v*v*b+x*x*w>1)continue;const k=(l+y*ct+M)*4;u&&y>88?(e[k]=Math.min(255,u*(x>0?1.1:.88)),e[k+2]=255):u||(e[k+1]=255),e[k+3]=255}}},r=function(c,s,n,f,d,u){const p=Math.cos(n)*f,h=Math.sin(n)*f;if(a(c+p*.5,s+h*.5,f*.56,d,n,0),c+=p,s+=h,u>0){const m=(i()-.5)*.52+(Math.PI/2-n)*.28;for(let g=-1;g<=1;g++){const b=n+m+g*(.48+i()*.6),w=g===0?.75+i()*.12:.55+i()*.24;r(c-g*g*p*.19,s-g*g*h*.19,b,f*w,d*.7,u-1)}}if(u<=2){const m=91+i()*85+.04*s;for(let g=0;g<(u?9:19);g++){const b=i()*6.283,w=Math.sqrt(i())*(u?16:27),y=3+i()*5;a(c+Math.cos(b)*w,s+Math.sin(b)*w,y,y*(.32+.29*i()),b+i()*.8,m*(.6+i()*.76))}}};const l=ln*((o&1)+(o>>1)*ct);r(256,6,1.57+(i()-.5)*.2,115,6,5);for(const c of[-1,1])r(256,56,1.57+c*(.64+.34*i()),85+i()*15,4,4)}return e}function Po(){qn??=ti();const e=new kt(qn,ct,ct);return e.generateMipmaps=!0,e.minFilter=ft,e.magFilter=ut,e.needsUpdate=!0,e}const Mt=480,Xn=32;function _o(e,t){const i=[0];for(let o=t;o<e&&o<=Mt;o+=t)i.push(o);for(let o=Mt+Xn;o<e&&o<=2080;o+=Xn)i.push(o);return i.push(e),[...i.slice(1).reverse().map(o=>-o),...i]}function Hn(e,t,i,o){if(!e?.length)return null;const l=_o(2112,o),a=l.length,r=new Uint8Array(a*a),c=s=>{let n=0,f=a-1;for(;f-n>1;){const d=n+f>>1;l[d]<=s?n=d:f=d}return n};for(const s of e){const n=Array.from({length:a},()=>[]);for(const f of[s.points,...s.holes||[]]){if(!f?.length)continue;let[d,u]=wt(f.at(-1),i,t);for(const p of f){const[h,m]=wt(p,i,t),g=Math.min(u,m),b=Math.max(u,m),w=y=>u===m?d:d+(h-d)*(y-u)/(m-u);for(let y=c(g),S=c(b);y<=S;y++){const M=l[y];g<=M&&M<b&&n[y].push(w(M));const z=u===m?d:w(Math.max(g,M)),v=u===m?h:w(Math.min(b,l[y+1]));if(Math.max(z,v)<l[0]||Math.min(z,v)>l.at(-1)||g>l.at(-1)||b<l[0])continue;const x=c(Math.min(z,v)),k=c(Math.max(z,v))+1;for(let P=x;P<=k;P++)r[y*a+P]=r[(y+1)*a+P]=1}d=h,u=m}}n.forEach((f,d)=>{f.sort((u,p)=>u-p);for(let u=1;u<f.length;u+=2){const p=c(f[u-1]),h=c(f[u]);for(let m=p;m<=h;m++)l[m]>=f[u-1]&&l[m]<=f[u]&&(r[d*a+m]=1)}})}return(s,n)=>!!r[c(n)*a+c(s)]}function ni(e){if(!e?.texture?.image||typeof document>"u")return null;const t=document.createElement("canvas"),i=256;try{t.width=t.height=i;const o=t.getContext("2d",{willReadFrequently:!0});o.drawImage(e.texture.image,0,0,i,i);const l=o.getImageData(0,0,i,i).data;return(a,r)=>{const c=Math.floor((a-e.west)*i/(e.east-e.west)),s=Math.floor((e.north-r)*i/(e.north-e.south));if(c<0||c>=i||s<0||s>=i)return!1;const n=4*(c+s*i),f=l[n],d=l[n+1],u=l[n+2];return l[n+3]>200&&d>34&&d<153&&d>f*1.02&&d>u*1.17&&d-u>14}}catch{return null}finally{t.width=t.height=0}}function oi(e){const t=new Map,i=a=>Math.floor(a/48);function o(a,r=0,c=!1){if(!a.points?.length)return;let s=1/0,n=1/0,f=-1/0,d=-1/0;for(const[h,m]of a.points)s=Math.min(s,h),f=Math.max(f,h),n=Math.min(n,m),d=Math.max(d,m);const u=r+5,p={item:a,radius:r,road:c};for(let h=i(Math.max(s-u,e[0]-601));h<=i(Math.min(f+u,e[0]+601));h++)for(let m=i(Math.max(n-u,e[1]-601));m<=i(Math.min(d+u,e[1]+601));m++){const g=h*1e4+m;t.has(g)||t.set(g,[]),t.get(g).push(p)}}return{add:o,blocked:(a,r)=>t.get(i(a[0])*1e4+i(a[1]))?.some(({item:c,radius:s,road:n})=>Pe(c,a,!n)<(s+r+.65)**2)}}function yn(e,t=Yo){const i=new bt({color:e,side:t});return i.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <color_fragment>",`
      #include <color_fragment>
      float metres=length(vViewPosition);
      float weight=(1.-smoothstep(12.,56.,cameraPosition.y))*smoothstep(35.,70.,metres)
                    *(1.-smoothstep(480.,665.,metres));
      if(weight<1. && weight<=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;
    `)},i.customProgramCacheKey=()=>"horizon-vegetation-1",i}function ai(){const e=yn(16777215),t=e.onBeforeCompile,i=Po();return e.addEventListener("dispose",()=>i.dispose()),e.customProgramCacheKey=()=>"horizon-crowns-2",e.onBeforeCompile=o=>{t(o),o.uniforms.crowns={value:i},o.vertexShader=`varying vec4 crownUV;
`+o.vertexShader.replace("#include <project_vertex>",`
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
    `),o.fragmentShader=`uniform sampler2D crowns; varying vec4 crownUV;
`+o.fragmentShader.replace("#include <color_fragment>",`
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
        normal=normalize(mat3(viewMatrix)*vec3(.1,.95,.28));`)},e}function ii({data:e,terrain:t,level:i,bearing:o=180,offset:l=[0,0],w:a=0,d:r=0,atlas:c,renderer:s,season:n}={}){const f=globalThis.window?.__neoMemTier??+!!globalThis.__neoLowMem;if(!e||f>=2||s?.capabilities?.maxTextureSize<1024)return null;const d=f>0||s?.capabilities?.maxTextureSize<2048,u=e.full||e,p=[...u.roads||e.roads||[],...e.distantRoads||[]],h=u.land||e.land||[],m=h.filter(R=>R.kind==="wood"&&R.points?.length),g=[...u.buildings||e.buildings||[],...e.extra||[],...e.distantBuildings||[]],{add:b,blocked:w}=oi(l);for(const R of g)b(R);for(const R of[...h,...e.distantBeach||[],...t?.coast||[]])(!R.kind||R.kind==="water"||R.kind==="beach"||R.ocean)&&b(R,3);for(const R of p)b(R,(R.width||5)/2,!0);const y=R=>wt(R,o,l),S=([R,Y])=>Math.hypot(R-l[0],Y-l[1]),M=(R,Y)=>{if(S(R)<140+Y||S(R)>600-Y||Fn(e,R)||w(R,Y))return;const[E,H]=y(R);if(Math.abs(E)<a/2+Y+15&&Math.abs(H)<r/2+Y+15)return;const ee=i?.(E,H)??0;if(Number.isFinite(ee))return[E,ee,H]},z=new Et,v=[],x=[],k=[],P=[];z.name="원경 · 수목과 전주 위치 추정",z.position.set(a/2,0,r/2),z.scale.x=-1,z.userData.siteBackdrop=!0;let j=419;const _=()=>(j=j*16807%2147483647)/2147483647,A=ni(c?.far),N=n==="winter"?[6446930,5265740,5526856]:n==="autumn"?[7564114,6514761,5201997,6643528]:[5465935,6780237,4743504,5598024],L=d?245:680,V=(R,Y)=>Ht(e.coverGrid,R,Y)>.52||A?.(R,Y)||Math.max(Math.abs(R),Math.abs(Y))<225&&m.some(E=>Pe(E,[R,Y],!0)===0);function X(R){if(P.length>=L)return;const Y=2.05+_()*1.9,E=M(R,Y);if(!E||P.some(B=>(R[0]-B[0])**2+(R[1]-B[1])**2<9))return;P.push(R);const[H,ee,D]=E,U=Y*(2.3+_()*1.45),O=_()*Math.PI*2,C=new he(N[Math.floor(_()*N.length)]).multiplyScalar(.8+_()*.34);v.push([H,ee+U*.52,D,Y*2,U,1,O,C]),x.push([H,ee+U*.17-.3,D,.2,U*.35+.6,.2,O,5327169])}if(A||m.length||e.coverGrid?.length)for(let R=0;R<2300&&P.length<L;R++){const Y=R*2.39996323,E=145+450*_(),H=l[0]+E*Math.cos(Y),ee=l[1]+E*Math.sin(Y);if(!V(H,ee))continue;const D=3+Math.floor(7*_());for(let U=0;U<D;U++){const O=H+_()*34-17,C=ee+_()*24-12;V(O,C)&&X([O,C])}}for(const R of p){if(k.length>=(d?28:70))break;const Y=R.width||5;if(R.bridge||R.tunnel||["motorway","trunk","path"].includes(R.roadClass)||Y<3||Y>17||!R.points?.length)continue;let E=18+_()*16;for(let H=1;H<R.points.length;H++){const[ee,D]=R.points[H-1],U=R.points[H][0]-ee,O=R.points[H][1]-D,C=Math.hypot(U,O);if(C>0&&C<3e3){for(;E<C&&!(k.length>=(d?28:70));E+=37+_()*8){const B=Y/2+2.35,G=[ee+(E*U-B*O)/C,D+(E*O+B*U)/C],I=M(G,1.23);if(!I||k.some(ce=>Math.hypot(ce[0]-G[0],ce[1]-G[1])<28))continue;k.push(G);const[q,Q,ne]=I,W=10+_()*1.8,se=Math.PI/2-Math.atan2(O,U)-o*Math.PI/180;x.push([q,Q+W*.5-.35,ne,.34,W+.7,.34,se,7960171],[q,Q+W-.6,ne,2.3,.22,.22,se,5262920])}E-=C}}}function K(R,Y){R.name=Y,R.userData.siteBackdrop=R.userData.__noGtao=!0,R.onBeforeRender=(E,H,ee)=>{R.geometry.setDrawRange(0,ee.matrixWorld.elements[13]>=56?0:1/0)},z.add(R)}function te(R,Y,E,H=yn(16777215)){const ee=new Pt(Y,H,R.length),D=new xo,U=new he;R.forEach(([O,C,B,G,I,q,Q,ne],W)=>{D.position.set(O,C,B),D.scale.set(G,I,q),D.rotation.y=Q,D.updateMatrix(),ee.setMatrixAt(W,D.matrix),ee.setColorAt(W,U.set(ne))}),K(ee,E)}v.length&&te(v,new yt,"원경 수관",ai()),x.length&&te(x,new $o,"원경 줄기와 전주");const Z=new Set([...e.buildings||[],...e.extra||[],...i?.connected?e.distantBuildings||[]:[]]),ae=[];for(const R of g){if(ae.length>(d?3500:9600))break;if(Z.has(R)||!(R.height>0&&R.height<=650)||!R.points?.length||R.points.some(D=>S(D)<140||S(D)>600))continue;const Y=Nt(R,y,96);if(!Y)continue;const E=Y.rings.flat(),H=E.map(([D,U])=>i?.(D,U)??0),ee=H.reduce((D,U)=>D+U,0)/H.length+Number(R.height);if(!(!Number.isFinite(ee)||Math.max(...H)>=ee)){for(const D of Y.faces)for(const U of D)ae.push(E[U][0],ee,E[U][1]);for(const D of Y.rings)for(let U=0;U<D.length;U++){const[O,C]=D[U],[B,G]=D.at(U-1),I=Math.min(i?.(O,C)??0,i?.(B,G)??0)-.5;ae.push(O,I,C,O,ee,C,B,ee,G,O,I,C,B,ee,G,B,I,G)}Z.add(R)}}if(ae.length){const R=new st;R.setAttribute("position",new Le(ae,3)),R.computeVertexNormals(),K(new nt(R,yn(10328718,St)),"원경 미표시 건물")}return z.children.length?(z.userData.detailCounts={trees:P.length,poles:k.length},{group:z,dispose(){z.removeFromParent();for(const R of z.children)R.dispose?.(),R.geometry.dispose(),R.material.dispose();z.clear()}}):null}const si=["asphalt","concrete","soil","gravel","grass"];function ri(e,t,i){return t>e*.96&&t>i*1.095&&t>45?4:e>i*1.17&&e>t*1.025?2:t<91?0:t>135?1:3}function li(e,t,i,o){return o<2048||i&&Math.min(e,t)<640?1024:2048}function ci(e){const t=document.createElement("canvas");t.width=t.height=32;const i=t.getContext("2d",{willReadFrequently:!0});i.drawImage(e.near.texture.image,0,0,32,32);const o=i.getImageData(0,0,32,32).data,l=[0,0,0,0,0];for(let a=0;a<o.length;a+=4)l[ri(...o.subarray(a,a+3))]++;return t.width=t.height=0,[0,...[1,2,3,4].sort((a,r)=>l[r]-l[a]).slice(0,2)]}async function fi(e,t,i,o){const l="./ground-pbr/"+e+"/"+si[t]+"-"+i+".webp",a=await fetch(l,{mode:"same-origin",credentials:"omit",signal:o});if(!a.ok)throw Error("material");const r=await createImageBitmap(await a.blob(),{colorSpaceConversion:"none"});try{if(o.aborted||r.width!==e||r.height!==e)throw Error("material size");const c=document.createElement("canvas");c.width=c.height=e;try{const s=c.getContext("2d",{willReadFrequently:!0});return s.drawImage(r,0,0),s.getImageData(0,0,e,e).data}finally{c.width=c.height=0}}finally{r.close()}}async function ui(e,t,i,o,l){const a=e*e*4,r=new Uint8Array(a*t.length);for(const[s,n]of t.entries())r.set(await fi(e,n,i,o),s*a);const c=new Zo(r,e,e,t.length);return c.wrapS=c.wrapT=It,c.generateMipmaps=!0,c.minFilter=ft,c.magFilter=ut,c.anisotropy=l,i==="color"&&(c.colorSpace=nn),c.needsUpdate=!0,c}function di(e,t,i,o){const l=e.domElement,a=new AbortController,{signal:r}=a,c={scanColor:{value:null},scanNormal:{value:null},scanTypes:{value:new Ce},scanReady:{value:0},scanLight:{value:new Ce(...o.dir).normalize()}};let s=!1,n=!1;async function f(){const d=setTimeout(()=>a.abort(),14e3);try{const u=ci(t),p=e.capabilities.getMaxAnisotropy(),h=li(innerWidth,innerHeight,navigator.maxTouchPoints>0,e.capabilities.maxTextureSize);c.scanTypes.value.set(...u);const m=await Promise.allSettled(["color","surface"].map(g=>ui(h,u,g,r,p)));if(n||r.aborted||m.some(g=>g.status==="rejected")){for(const g of m)g.value?.dispose();throw Error("surface fallback")}c.scanColor.value=m[0].value,c.scanNormal.value=m[1].value,c.scanReady.value=1,l.dataset.groundDetail=String(h),i()}catch{n||(l.dataset.groundDetail="fallback")}finally{clearTimeout(d)}}return{uniforms:c,consider(d){s||n||Math.abs(d.position.y)>100&&d.matrixWorld.elements[9]>.55||(s=!0,l.dataset.groundDetail="loading",f())},dispose(){n=!0,a.abort(),c.scanReady.value=0,c.scanColor.value?.dispose(),c.scanNormal.value?.dispose(),s&&delete l.dataset.groundDetail}}}const hi=`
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
`;async function pi(e){const t="./sky/kloofendal-48d-1k.hdr",[{HDRLoader:i},o]=await Promise.all([Ko(()=>import("./HDRLoader-B5e3c5Vo.js"),__vite__mapDeps([0,1]),import.meta.url),fetch(t,{signal:e,mode:"same-origin",credentials:"omit",redirect:"error"})]);if(!o.ok||e.aborted)return null;const l=await o.arrayBuffer();if(e.aborted||l.byteLength!==1435119)return null;const{data:a,width:r,height:c,type:s}=new i().parse(l);if(r!==1024||c!==512||a.length!==4*r*c)return null;const n=new kt(a,r,c,Jo,s);return n.colorSpace=Qo,n.wrapS=It,n.flipY=!0,n.generateMipmaps=!0,n.minFilter=ft,n.magFilter=ut,n.needsUpdate=!0,new Bt({side:vo,depthWrite:!1,uniforms:{skyHDR:{value:n},horizon:{value:new he},yaw:{value:0},targetAlt:{value:0},sourceAlt:{value:Math.PI*(.5-119.5/512)}},vertexShader:`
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
      }`})}function Kn(e,t){return!!e&&!!t&&(!t.day||t.day==="now")&&!t.night&&(t.weather??"clear")==="clear"&&Number.isFinite(e.alt)&&e.alt>0&&e.alt<90&&e.dir?.length===3&&[e.dir[0],e.dir[1],e.dir[2]].every(Number.isFinite)&&e.dir[1]>0&&Math.hypot(e.dir[0],e.dir[2])>0}function mi({skyScene:e,renderer:t,wake:i}){const o=e?.children.find(b=>b.isMesh&&b.geometry?.type==="SphereGeometry"),l=t?.domElement;let a=0,r=null,c=null,s=null,n=null,f,d=!1;function u(){a++,r&&o.material===c&&(o.material=r),r=null}function p(){l?.dataset?.aerial!=="active"&&u()}l?.addEventListener?.("neo-aerial",p);function h(){if(!s){const b=n=new AbortController;f=setTimeout(()=>b.abort(),12e3),s=pi(b.signal).then(w=>w&&(d||b.signal.aborted)?(w.uniforms.skyHDR.value.dispose(),w.dispose(),null):c=w).catch(()=>null).finally(()=>clearTimeout(f))}return s}async function m(b,w=b){const y=r?.uniforms??o?.material?.uniforms,S=y?.night?.value||(y?.cover?.value??0)>.5;if(d||S||!o||l?.dataset?.aerial!=="active"||!Kn(b,w))return u(),!1;const M=++a,z=o.material,v=c||await h();if(!v||d||M!==a||l.dataset.aerial!=="active"||o.material!==z||!Kn(b,w))return!1;z!==v&&(r=z);const x=v.uniforms;return x.horizon.value.copy(r.uniforms?.horizon?.value??new he(12374749)),x.yaw.value=609.5/1024-Math.atan2(b.dir[2],b.dir[0])/(2*Math.PI),x.targetAlt.value=b.alt*Math.PI/180,o.material=v,i?.(),!0}function g(){d||(d=!0,u(),l?.removeEventListener?.("neo-aerial",p),clearTimeout(f),n?.abort(),c?.uniforms.skyHDR.value.dispose(),c?.dispose(),c=s=n=null)}return{show:m,pause:u,dispose:g}}const $n=[60,80],wn=`smoothstep(${$n[0]}.,${$n[1]}.,length(blendView))`,cn=new WeakMap;function Fo(e){return cn.has(e)||cn.set(e,{value:0}),cn.get(e)}function Yn(e,t=0){Fo(e).value=Number.isFinite(t)&&t>=40&&t<=70?t:0}function gi(e,t,i,o,l){const a=new Map;function r(s){const n=t?.__neoTexCache?.near,f=s?.material;if(!n||f?.map!==n||!f.isMeshBasicMaterial||!f.transparent||!s.userData.siteBackdrop||a.has(s))return;const d=f.clone(),u=s.geometry.parameters,p=s.position,h=({position:m})=>new Ce((m.x-p.x)/u.width,(m.z-p.z)/u.height,Math.max(m.y,2)/u.width);d.color.setHex(o?11780828:i==="rain"?7702166:i==="cloudy"?14936303:16777215),d.customProgramCacheKey=()=>f.customProgramCacheKey()+"|site-yard-v2-"+Number(o),d.onBeforeCompile=function(m,g){f.onBeforeCompile.call(this,m,g),m.uniforms.yardAerialRadius=Fo(e),m.vertexShader=`varying vec3 blendView;
`+m.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
blendView=mvPosition.xyz;`),o&&(m.uniforms.yardKey={value:h(l[0])},m.uniforms.yardFill={value:h(l[1])},m.uniforms.yardRatio={value:new Dt(1,u.height/u.width)}),m.fragmentShader=m.fragmentShader.replace("#include <common>",`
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
          float eyeFar=${wn};
          if(eyeFar>=1.)discard;
          diffuseColor.a*=.18*(1.-eyeFar);
        }
        ${o?`
          float keyLight=yardLight(yardUV,yardKey);
          float fillLight=yardLight(yardUV,yardFill);
          outgoingLight*=1.+vec3(4.9,3.05,1.72)*keyLight+vec3(1.54,2.66,3.9)*fillLight;
        `:""}
        #include <opaque_fragment>
      `)},s.material=d,a.set(s,()=>{s.material===d&&(s.material=f),d.dispose()})}for(const s of e.children)r(s);const c=s=>r(s.child);return e.addEventListener("childadded",c),()=>{e.removeEventListener("childadded",c);for(const s of a.values())s();a.clear()}}const Mn=Math.PI/180,xi=2*Math.PI*6378137,vi=Math.atan(Math.sinh(Math.PI))/Mn,bi=19,yi=(e,t)=>(e%t+t)%t,et=e=>({mode:"base",reason:e,near:[],far:[],tiles:[]});function wi(e,t){const i=2**t;return{n:i,step:e.metres/i,x:e.x*i,y:e.y*i}}function Mi(e,t,i){const{c:o,s:l}=e;return[-t*o+i*l,-t*l-i*o]}function Do(e,t){return!!e&&!!t&&e.z===t.z&&e.x===t.x&&e.y===t.y}function ki(e,t){return Do(e,t)?[0,0,1]:!t||t.z!==e.z-1||t.x!==Math.floor(e.x/2)||t.y!==Math.floor(e.y/2)?null:[e.x%2/2,e.y%2/2,.5]}function Eo(e,t,[i,o,l]){return{...e,source:{z:t.z,x:t.x,y:t.y},uv:[[i,o],[i+l,o],[i+l,o+l],[i,o+l]]}}function Zn(e,t,i,o,l){const{x:a,y:r,n:c,step:s}=wi(e,t),n=o/s,f=Math.floor(a-n),d=Math.ceil(a+n),u=Math.max(0,Math.floor(r-n)),p=Math.min(c,Math.ceil(r+n)),h=d-f,m=p-u;if(h<1||m<1||h>c||h*m>l)return null;const g=(y,S)=>Mi(e,(y-a)*s,(r-S)*s),b=[];for(let y=u;y<p;y++)for(let S=f;S<d;S++){const M={z:t,x:yi(S,c),y},z=[g(S,y),g(S+1,y),g(S+1,y+1),g(S,y+1)];b.push(Eo({tile:M,col:S-f,row:y-u,inner:i,outer:o,corners:z},M,[0,0,1]))}const w={z:t,columns:h,rows:m,metresPerTile:s,west:(f-a)*s,north:(r-u)*s,corners:[g(f,u),g(d,u),g(d,p),g(f,p)]};return{cells:b,bounds:w}}function Si(e={}){const{origin:t,offset:i=[0,0],bearing:o=180,nearRadius:l=170,farRadius:a=920,farZoom:r=16,maxTiles:c=74}=e||{},{longitude:s,latitude:n}=t||{};if(!Array.isArray(i)||i.length!==2||![s,n,o,l,a,...i].every(Number.isFinite)||Math.abs(s)>180||Math.abs(n)>vi||!(l>0&&a>l)||![16,17].includes(r)||!Number.isSafeInteger(c)||c<0)return et("invalid");const f=n*Mn,d=o%360*Mn,u=xi*Math.cos(f),p={metres:u,c:Math.cos(d),s:Math.sin(d),x:(s+180)/360+i[0]/u,y:(1-Math.asinh(Math.tan(f))/Math.PI)/2-i[1]/u};if(Math.abs(i[0])>u/2||a>=u/2||p.y-a/u<0||p.y+a/u>1)return et("extent");const h=Zn(p,bi,0,l,c);if(!h)return et("budget");const m=h.cells;for(let g=r;g>=16;g--){const b=Zn(p,g,l,a,c-m.length);if(!b)continue;const w=b.cells;return{mode:"aerial",reason:null,frame:p,nearRadius:l,farRadius:a,farZoom:g,near:m,far:w,nearGrid:h.bounds,farGrid:b.bounds,tiles:[...m,...w].map(y=>y.tile)}}return et("budget")}function zi(e,t){if(e?.mode!=="aerial")return et(e?.reason||"invalid");const i=t?.tiles;if(!Array.isArray(i)||i.length!==e.tiles.length)return et("incomplete");const o=[...e.near,...e.far],l=[];for(let a=0;a<o.length;a++){const r=o[a],c=i[a];if(!c||typeof c!="object"||"bitmap"in c&&!c.bitmap)return et("missing");if(!Do(r.tile,c.tile))return et("mismatch");const s=ki(r.tile,c.source);if(!s)return et("mismatch");l.push(Eo(r,c.source,s))}return{...e,near:l.slice(0,e.near.length),far:l.slice(e.near.length)}}function ji(e){if(!Number.isInteger(e)||e<0||!Number.isSafeInteger(2**e))throw new RangeError("Invalid zoom");return 2**e}function Ai({z:e,x:t,y:i}){const o=ji(e);if(![t,i].every(l=>Number.isInteger(l)&&l>=0&&l<o))throw new RangeError("Invalid tile");return{z:e,x:t,y:i}}const mt=({z:e,x:t,y:i})=>[e,i,t].join("/"),Jn=({z:e,x:t,y:i})=>({z:e-1,x:Math.floor(t/2),y:Math.floor(i/2)});function an(e){try{e?.close()}catch{return!1}}async function Ci(e,t,i,o){const l=await t(e,{method:"GET",cache:"no-store",signal:o,credentials:"omit",redirect:"error",referrerPolicy:"strict-origin-when-cross-origin"}),a=l?.headers?.get("Content-Type")||"";if(o.aborted||!l?.ok||!/^image\/(jpeg|png|webp)(?:;|$)/i.test(a))return l?.body?.cancel?.()?.catch?.(()=>!1),null;const r=await l.blob();if(o.aborted||!(r?.size>=4096))return null;const c=await i(r,{signal:o});return!c||!Number.isInteger(c.width)||c.width<2||c.height!==c.width||c.width%2!==0?(an(c),null):c}function Pi(e,t,i){return new Promise(o=>{const l=new AbortController;let a=!1;function r(n){if(a){an(n);return}a=!0,clearTimeout(s),i.delete(c),o(n)}function c(){r(null),l.abort()}const s=setTimeout(c,t.timeoutMs);i.add(c),Ci(e,t.fetchImpl,t.decode,l.signal).then(r,()=>r(null))})}function _i(e,t,i){i.users++;const o=e.z!==t.z,l=i.image.width/(o?2:1),a=i.image.height/(o?2:1);let r=!1;return{tile:e,source:t,sw:l,sh:a,sx:o?e.x%2*l:0,sy:o?e.y%2*a:0,get bitmap(){return r?null:i.image},release(){r||(r=!0,--i.users===0&&(an(i.image),i.image=null))}}}function Fi({urlFor:e,fetchImpl:t,decode:i=a=>globalThis.createImageBitmap(a),timeoutMs:o=8e3,concurrency:l=4}={}){if(!Number.isInteger(l)||l<1||!Number.isFinite(o)||o<=0)throw new RangeError("Invalid tile loader limits");const a={fetchImpl:t,decode:i,timeoutMs:o},r=new Set;let c=0;function s(){for(;c<l&&r.size;){const u=r.values().next().value;r.delete(u),u()}}function n(u,p){return new Promise((h,m)=>{function g(){r.delete(b),h(null)}function b(){p.delete(g),c++,u().then(h,m).finally(()=>{c--,s()})}r.add(b),p.add(g),s()})}async function f(u,{signal:p}={}){const h=Array.from(u,Ai),m=new Set,g=new Map,b=()=>{for(const M of m)M();m.clear()};function w(){if(p?.aborted)throw new DOMException("Tile loading cancelled","AbortError")}async function y(M,z){if(!e||!t||p?.aborted)return null;let v;try{v=e({...M,path:mt(M)})}catch{return null}if(!v)return null;for(let x=0;x<z&&!p?.aborted;x++){const k=await Pi(v,a,m);if(k)return{image:k,users:0}}return null}async function S(M,z){const v=[];for(const P of M){const j=mt(P);g.has(j)||(g.set(j,null),v.push(P))}let x=0;async function k(){for(;x<v.length&&!p?.aborted;){const P=v[x++],j=await n(()=>y(P,z),m);g.set(mt(P),j)}}await Promise.all(Array.from({length:Math.min(l,v.length)},k)),w()}w(),p?.addEventListener("abort",b,{once:!0});try{await S(h,2);const M=h.filter(v=>v.z>0&&!g.get(mt(v)));M.length&&await S(M.map(Jn),1),w();const z=h.map(v=>{const x=g.get(mt(v))||!v.z?v:Jn(v),k=g.get(mt(x));return k?_i(v,x,k):null});return{tiles:z,release(){for(const v of z)v?.release()}}}finally{p?.removeEventListener("abort",b);for(const M of g.values())M&&!M.users&&an(M.image);g.clear()}}async function d(u,p){return(await f([u],p)).tiles[0]}return{loadTile:d,loadTiles:f}}const Io="05588178-69B6-40BA-A74C-BB01AF78E554",Di="https://junghakrok-prog.github.io";function Ei(e){if(!/^1[5-9]\/\d{1,6}\/\d{1,6}$/.test(e))return null;const[t,i,o]=e.split("/").map(Number);return o>=2**t||i>=2**t?null:"https://api.vworld.kr/req/wmts/1.0.0/"+Io+"/Satellite/"+e+".jpeg"}function kn(e,t=Date.now()){return!e||!Io||t>=Date.UTC(2026,11,18,9)&&t<Date.UTC(2026,11,18,21)?!1:e.origin===Di||!1}function Ii({path:e}){return kn(globalThis.location)?Ei(e):null}const Bi=Fi({urlFor:({path:e})=>Ii({path:e}),fetchImpl:(...e)=>globalThis.fetch(...e)}),gt=256;function Lt(e){if(e?.aborted)throw new DOMException("Aerial atlas cancelled","AbortError")}function Ni(e){const t=[];function i(){e?.removeEventListener("abort",i);for(const o of t.splice(0))o.dispose(),o.image.width=o.image.height=0}return{textures:t,dispose:i}}function Qn(e,t,i,o,[l,a],r){const c=document.createElement("canvas");c.width=e.columns*gt,c.height=e.rows*gt;try{const s=c.getContext("2d");if(!s)throw new Error("No aerial canvas");for(let u=0;u<t.length;u++){const{col:p,row:h}=t[u],{bitmap:m,sx:g,sy:b,sw:w,sh:y}=i[o+u];s.drawImage(m,g,b,w,y,p*gt,h*gt,gt,gt)}if(s.isContextLost?.())throw new Error("Aerial canvas lost");const n=new Pn(c);r.push(n),n.colorSpace=nn,n.flipY=!1;const f=e.west+l,d=e.north+a;return{texture:n,west:f,north:d,east:f+e.columns*e.metresPerTile,south:d-e.rows*e.metresPerTile}}catch(s){throw c.width=c.height=0,s}}async function Ri({pin:e,offset:t=[0,0],bearing:i=180,signal:o}={}){if(Lt(o),typeof document>"u"||typeof globalThis.fetch!="function"||typeof globalThis.createImageBitmap!="function")return null;const l=Si({origin:e,offset:t,bearing:i,nearRadius:110,farRadius:850,farZoom:16});if(l.mode!=="aerial")return null;const a=[...t],{textures:r,dispose:c}=Ni(o);let s,n=!1;try{s=await Bi.loadTiles(l.tiles,{signal:o}),Lt(o);const f=zi(l,s);if(f.mode!=="aerial")return null;const d=Qn(f.nearGrid,f.near,s.tiles,0,a,r),u=Qn(f.farGrid,f.far,s.tiles,f.near.length,a,r);return Lt(o),o?.addEventListener("abort",c,{once:!0}),n=!0,{complete:!0,near:d,far:u,dispose:c}}catch(f){if(Lt(o),f?.name==="AbortError")throw f;return null}finally{s?.release(),n||c()}}const eo=3;function Ti({radius:e=50,w:t,d:i,offset:o=[0,0],bearing:l=180}){if(![e,t,i,l,...o].every(Number.isFinite)||o.length!==2||t<=0||i<=0||e<40||e>70)throw Error("invalid geometry");const a=l*Math.PI/180;return{radius:e,inner:e-eo,outer:e+eo,x:t/2,z:i/2,c:Math.cos(a),s:Math.sin(a),east:o[0],north:o[1]}}function Li(e,t){if(e?.complete!==!0)throw Error("incomplete atlas");const i=!!(e.near||e.far),o=i?e.near:e,l=i?e.far:e;for(const a of[o,l]){const r=a?.texture?.image;if(!a?.texture?.isTexture||a.complete===!1||!Number.isInteger(r?.width)||!Number.isInteger(r?.height)||r.width<1||r.height<1||![a.east,a.north,a.west,a.south].every(Number.isFinite)||a.east<=a.west||a.north<=a.south)throw Error("unavailable grid")}if(o.west<l.west||o.east>l.east||o.north>l.north||o.south<l.south)throw Error("misaligned bounds");if(Math.min(t.east-l.west,l.east-t.east,t.north-l.south,l.north-t.north)<t.outer+12)throw Error("incomplete footprint");return{near:o,far:l}}function Ui(e,{near:t,far:i}){const o=l=>new Rn(l.west,l.north,1/(l.east-l.west),1/(l.south-l.north));return{blendCentre:{value:new Dt(e.x,e.z)},blendGrid:{value:new Rn(e.c,e.s,e.east,e.north)},blendNearBounds:{value:o(t)},blendFarBounds:{value:o(i)},blendRange:{value:new Dt(e.inner,e.outer)},blendNear:{value:t.texture},blendFar:{value:i.texture}}}function fn(e,t,i){const o=e.indexOf(t);if(o<0||e.indexOf(t,o+1)>=0)throw Error("unsupported shader");return e.replace(t,t+`
`+i)}function Vi(e,t,i){const o=e.clone(),l=t==="road"||t==="walk",a=!!i.scanReady&&["road","ground","cover"].includes(t);return o.userData={...e.userData},o.customProgramCacheKey=()=>e.customProgramCacheKey()+"|grid-blend-v3:"+t+a,o.onBeforeCompile=function(r,c){if(e.onBeforeCompile.call(this,r,c),Object.assign(r.uniforms,i),r.vertexShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendCentre;
`+fn(r.vertexShader,"#include <project_vertex>","blendView=mvPosition.xyz; blendXY=((modelMatrix*vec4(transformed,1.)).xz-blendCentre)*vec2(1.,-1.);"),t==="shadow"){r.fragmentShader=`varying vec2 blendXY; varying vec3 blendView; uniform vec2 blendRange;
`+fn(r.fragmentShader,"#include <dithering_fragment>",`gl_FragColor.a*=1.-min(smoothstep(blendRange.x,blendRange.y,length(blendXY)),${wn});`);return}r.fragmentShader=`
   varying vec2 blendXY; varying vec3 blendView;
   uniform vec4 blendGrid,blendNearBounds,blendFarBounds;
   uniform vec2 blendRange,blendCentre;
   uniform sampler2D blendNear,blendFar;
   ${a?hi:""}
   float blendMargin(vec2 uv,vec4 bounds){
    vec2 m=min(uv,1.-uv)/abs(bounds.zw);
    return min(m.x,m.y);
   }
  `+fn(r.fragmentShader,"#include <dithering_fragment>",`
    // Coordinates are horizontal world metres. Elevation never changes the ring.
    if(${t==="walk"?"edgeUV.w < .5":"true"}){
     // Unmapped ground is not a car park. Only keep a narrow contact
     // area for our building. Mapped roads and paths keep the wider radius.
     float eyeFar=${wn};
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
  `)},o}function Gi({ground:e,group:t,options:i,atlas:o,detail:l,verify:a}){const r=Ti(i);if(!e?.isMesh||!t?.isGroup||!e.userData.reviewGround)throw Error("no existing surface");const c=Li(o,r),s={...Ui(r,c),...l?.uniforms},n=[],f=e.onBeforeRender;let d=!1;function u(){if(!d){d=!0,e.onBeforeRender=f;for(const{mesh:h,material:m,mat:g}of n)h.material===g&&(h===e&&(m.map=g.map),h.material=m),g.dispose()}}function p(h,m){const{material:g}=h;if(Array.isArray(g)||h.isInstancedMesh)throw Error("unsupported surface");const b=Vi(g,m,s);n.push({mesh:h,material:g,mat:b})}try{p(e,"ground"),t.traverse(h=>{if(!h.isMesh)return;const m=h.geometry.attributes;m.roadInfo?p(h,"road"):m.edge?p(h,"walk"):m.cover?p(h,"cover"):h.name==="지도 해변"?p(h,"beach"):h.userData.siteBackdrop&&h.material.isMeshBasicMaterial&&h.material.map?.isCanvasTexture&&h.material.transparent&&!h.material.depthWrite&&h.renderOrder===4&&h.position.y===.145&&p(h,"shadow")});for(const h of n)h.mesh.material=h.mat;if(typeof a!="function"||a()!==!0)throw Error("failed preflight");return l&&(e.onBeforeRender=function(h,m,g,...b){f?.call(this,h,m,g,...b),l.consider(g)}),{restore:u}}catch(h){throw u(),h}}function Oi(e,t,i){const o=e.getContext();if(o.isContextLost())return!1;for(let f=0;;f++){const d=o.getError();if(d===o.NO_ERROR)break;if(f>=4||d!==o.INVALID_ENUM&&d!==o.INVALID_VALUE&&d!==o.INVALID_OPERATION)return!1}if(o.isContextLost())return!1;const l=new ea(2,2),a=e.getRenderTarget(),r=e.debug,c=r.onShaderError,s=r.checkShaderErrors;let n=!0;try{return r.onShaderError=()=>{n=!1},r.checkShaderErrors=!0,e.setRenderTarget(l),e.render(t,i),n&&!o.isContextLost()&&o.getError()===o.NO_ERROR}finally{e.setRenderTarget(a),r.checkShaderErrors=s,r.onShaderError=c,l.dispose()}}function Ut(e=180){const o=Math.PI/180,l=(135-e)*o,a=Math.cos(46.2*o);return{alt:46.2,az:135,dir:[Math.sin(l)*a,Math.sin(46.2*o),-Math.cos(l)*a]}}function Wi(e){return(e.buildings||[]).filter(i=>Number(i.height)>=40).length>=3||!e.buildings?.length?40:50}const Vt=new WeakMap;function qi(e,t,i){let o=Vt.get(e);if(o?.key!==t){o?.controller.abort();const a=new AbortController,r=setTimeout(()=>a.abort(),3e4),c=Ri({...i,signal:a.signal}).catch(()=>null).finally(()=>clearTimeout(r));o={key:t,controller:a,pending:c},Vt.set(e,o)}const l=o.owner={};return{key:t,pending:o.pending,release(){o.owner!==l||Vt.get(e)!==o||(Vt.delete(e),o.controller.abort())}}}function Xi({scene:e,skyScene:t,camera:i,renderer:o,w:l,d:a},r,c){const s=o.domElement;let n,f,d,u,p,h=0;function m(S){!s?.dataset||s.dataset.aerial===S||(s.dataset.aerial=S,s.dispatchEvent(new Event("neo-aerial")))}function g(){p?.dispose(),p=null,n?.release(),n=null}function b(){++h,Yn(e),f&&(f.horizon?.dispose(),f.layer.restore(),f.layout.setAerial(!1),f=null),m("off")}function w(){b(),u?.dispose(),u=null,d=null,p?.dispose(),p=null;const S=n;n=null,S&&queueMicrotask(S.release)}function y(S,M,z){const{pin:v,offset:x=[0,0],bearing:k=180,data:P}=S;if(!M||!P||!v||S.regional||!kn(globalThis.location)){w();return}if(d===S){m("fallback");return}d=null;const j=[v.latitude,v.longitude,...x].join("/"),_=++h;j!==n?.key&&(g(),n=qi(s,j,{pin:v,offset:x,bearing:k})),m("loading"),n.pending.then(A=>{if(_===h){try{if(!A||!kn(globalThis.location)){d=S,g(),m("fallback");return}const N={w:l,d:a,bearing:k,offset:x,radius:Wi(P)},L=!S.day||S.day==="now"?Ut(k):S.sun;p??=di(o,A,c,L?.dir?L:Ut(k)),L?.dir&&p.uniforms.scanLight.value.set(...L.dir).normalize(),f={layer:Gi({ground:r,group:M.group,options:N,atlas:A,detail:p,verify:()=>Oi(o,e,i)}),layout:M};try{const X=ii({...S,w:l,d:a,level:M.level,atlas:A,renderer:o,sun:L});X&&(X.group.name="site-horizon-belt",e.add(X.group),f.horizon=X)}catch{f.horizon=null}M.setAerial(!0),Yn(e,N.radius),(!S.day||S.day==="now")&&z(Ut(k)),m("active"),u??=mi({skyScene:t,renderer:o,wake:c}),u.show(Ut(k),S).catch(()=>u?.pause())}catch{const N=!!f;w(),d=S,N&&z(S.sun),m("fallback")}c()}})}return{pause:b,show:y,dispose:w}}const Ft={spring:{sky:6858726,leaves:[16104650,16573407,10927458,8432984],sun:16774372},summer:{sky:3440060,leaves:[3632188,6459461,4684089,7773002],sun:16775920},autumn:{sky:5869514,leaves:[12604455,14058543,10041377,15185994],sun:16767133},winter:{sky:5408186,leaves:[3560267,5665897,4808274,7375751],sun:15200767}},to={spring:new URL(""+new URL("bg_spring_far-BGZqMt3I.jpg",import.meta.url).href,import.meta.url),summer:new URL(""+new URL("bg_summer_far-rGsJSz1x.jpg",import.meta.url).href,import.meta.url),autumn:new URL(""+new URL("bg_autumn_far-CV2Lz8JY.jpg",import.meta.url).href,import.meta.url)};function Hi(e,t){const i=new AbortController,{signal:o}=i,l={url:e,texture:null,dispose(){i.abort(),l.texture?.dispose(),l.texture?.image.close(),l.texture=null}};return fetch(e,{signal:o}).then(async a=>{if(!a.ok||o.aborted)return;const r=await a.blob();if(o.aborted)return;const c=await createImageBitmap(r,0,512,2048,512,t?{resizeWidth:1024,resizeHeight:256}:{});if(o.aborted){c.close();return}const s=new aa(c);s.flipY=!1,s.colorSpace=nn,s.wrapS=It,s.needsUpdate=!0,l.texture=s}).catch(()=>{}),l}const un={clear:{clouds:.14,sunlight:1,range:14},cloudy:{clouds:.76,sunlight:.4,range:8},rain:{clouds:1,sunlight:.31,range:9.6},snow:{clouds:.87,sunlight:.29,range:8.4},fog:{clouds:.98,sunlight:.08,range:2.1}};function Ki(e){return()=>(e=e*16807%2147483647)/2147483647}function $i(e){const t=Uint8Array.from({length:16384},()=>e()*256),i=new kt(t,128,128,bo);return i.wrapS=i.wrapT=It,i.generateMipmaps=!0,i.magFilter=ut,i.minFilter=ft,i.needsUpdate=!0,i}const Bo=`
  uniform sampler2D grain;
  float field(vec2 p){
    return dot(vec4(.53,.27,.14,.06), vec4(
      texture2D(grain,p*.008).r, texture2D(grain,p*.017).r,
      texture2D(grain,p*.035).r, texture2D(grain,p*.083).r));
  }`;function Yi({profile:e,weather:t,night:i,season:o,mapped:l,grain:a,haze:r,horizon:c,lightDir:s,join:n}){return new Bt({side:vo,depthWrite:!1,toneMapped:!1,uniforms:{grain:a,join:n,photo:{value:null},withPhoto:{value:!1},strip:{value:!1},haze:r,horizon:{value:c},night:{value:i},cover:{value:e.clouds},lightDir:{value:s},sky:{value:i?new he(529970):new he(o.sky).lerp(r.value,e.clouds*.83)},autumn:{value:o===Ft.autumn},photoWeight:{value:l||t==="fog"?0:t==="rain"||t==="snow"?.53:.91}},vertexShader:`
      varying vec2 st;
      varying vec3 direction;
      void main(){
        st=uv*4.0+vec2(0.,-1.510);
        direction=position;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Bo}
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
      }`})}function Zi(e,t,i,o){const l=e.material,a=e.material=l.clone();return a.blending=na,a.blendSrcAlpha=oa,a.customProgramCacheKey=()=>l.customProgramCacheKey()+"|site-pavement-v1",a.onBeforeCompile=function(r,c){l.onBeforeCompile.call(this,r,c),r.uniforms.siteJoin=t,r.uniforms.siteGrain=i,r.uniforms.siteSnow={value:o},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        #endif`)},()=>{l.map=a.map,e.material=l,a.dispose()}}function Ji({w:e,d:t,h:i,size:o,weather:l,night:a,grain:r,haze:c,time:s}){const n=new nt(new yt(o*14,o*14),new Bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{grain:r,haze:c,time:s,height:{value:i},size:{value:o},halfSize:{value:new Dt(e/2,t/2)},snow:{value:l==="snow"},rain:{value:l==="rain"},night:{value:a}},vertexShader:`
      varying vec2 pos;
      void main(){
        pos=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
      }`,fragmentShader:`
      ${Bo}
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
      }`}));return n.name="site-weather-ground",n.rotation.x=-Math.PI/2,n.position.set(e/2,.039,t/2),n}function Qi({size:e,w:t,d:i,h:o,weather:l,random:a,time:r,renderer:c,night:s}){const n=l==="snow",f=n?1:2,d=(c?.domElement?.width<850?1900:3900)*(n?1:2),u=new Float32Array(d*f*3);for(let g=0;g<d;g++){const b=g*f*3;u[b]=a()-.5,u[b+1]=a(),u[b+2]=a()-.5,n||u.copyWithin(b+3,b,b+3)}const p=new st;p.setAttribute("position",new zt(u,3));const h=new Bt({transparent:!0,depthWrite:!1,toneMapped:!1,uniforms:{time:r,snow:{value:n},night:{value:s},size:{value:e},room:{value:new Ce(t/2+.35,o+.45,i/2+.35)},ratio:{value:c?.getPixelRatio?.()||1}},vertexShader:`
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
      }`}),m=n?new ia(p,h):new sa(p,h);return m.name=n?"site-snow":"site-rain",m.position.set(t/2,0,i/2),m.renderOrder=6,m.frustumCulled=!1,m}function es(e){const t=new Uint8Array(36864);for(let o=0;o<1040;o++){const l=Math.pow(e(),.83)*45,a=e()*2*Math.PI,r=Math.round(48+l*Math.cos(a)),c=Math.round(48+l*Math.sin(a)),s=72+e()*127+c*.51;for(let n=-2;n<=2;n++)for(let f=-2;f<=2;f++)n*n+f*f>2||t.set([s,s,s,255],((c+n)*96+r+f)*4)}const i=new kt(t,96,96);return i.generateMipmaps=!0,i.magFilter=ut,i.minFilter=ft,i.needsUpdate=!0,i}function ts({group:e,w:t,d:i,size:o,season:l,random:a,weather:r},c,s){const n=yo.clamp(o*.5,10,19)+6.5,f=l===Ft.winter;for(const d of[-1,0,1]){const u=new Et;u.name="site-trees",u.position.set(t/2+d*(t/2+n),0,d?i/2:i+n),u.rotation.y=d*Math.PI/2,e.add(u),c.push({line:u,side:d});const p=(d?i:t)+n*1.4,h=Math.min(18,Math.max(3,Math.floor(p/5.8))),m=new Pt(new Ln(.64,1,1,6),new bt({color:6508610}),h*9),g=new Pt(new Ln(1,1,.085,16),new bt({color:r==="snow"?14213869:6577746}),h),b=new Pt(new yt,new bt({map:s,alphaTest:.43,side:St}),h*99),w=new Pt(new yt(5,5),new Bt({transparent:!0,depthWrite:!1,vertexShader:`
        varying vec2 st;
        void main(){
          st=uv;
          gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 st;
        void main(){gl_FragColor=vec4(.04,.05,.065,.43*(1.-smoothstep(.04,.5,length(st-.5))));}
      `}),h);w.renderOrder=2,u.add(m,g,b,w);const y=new xo,S=new Ce(0,1,0),M=new he,z=(v,x,k,P)=>{const j=k.clone().sub(x);y.position.lerpVectors(x,k,.5),y.scale.set(P,j.length(),P),y.quaternion.setFromUnitVectors(S,j.normalize()),y.updateMatrix(),m.setMatrixAt(v,y.matrix)};for(let v=0;v<h;v++){const x=p*((v+.38+a()*.24)/h-.5),k=a()*3.1,P=3.9+a()*2.7,j=new Ce(x,0,k),_=l.leaves[(v+d+1)%l.leaves.length];y.position.set(x,.043,k),y.rotation.set(0,0,0),y.scale.set(.76,1,.76),y.updateMatrix(),g.setMatrixAt(v,y.matrix),y.position.y=.055,y.rotation.x=-Math.PI/2,y.scale.set(1,1,1),y.updateMatrix(),w.setMatrixAt(v,y.matrix),z(9*v,j,new Ce(x,P*.93,k),P*.018);for(let A=0;A<9;A++){const N=A*2.4+x,L=.45+A*.062,V=P*(f?(1-L)*.29:(1-L)*.41),X=new Ce(x+V*Math.cos(N),P*L,k+V*Math.sin(N));A<8&&z(9*v+A+1,new Ce(x,P*(L-.21),k),X,P*.006);for(let K=0;K<11;K++){y.position.copy(X),y.position.x+=(a()-.5)*1.5,y.position.z+=(a()-.5)*1.5,y.position.y+=a()*.55,y.rotation.set((a()-.5)*2,K*1.76,a()-.5);const te=P*(.19+a()*.13)*(f?1.3-L*.84:1);y.scale.set(te,te*(f?.75:1),1),y.updateMatrix();const Z=v*99+A*11+K;b.setMatrixAt(Z,y.matrix),M.setHex(_).multiplyScalar(.69+a()*.46+L*.31),r==="snow"&&M.lerp(new he(15134450),K%3===0?.47:.12),b.setColorAt(Z,M)}}}}}function ns({scene:e,skyScene:t,camera:i,renderer:o,w:l,d:a,h:r,sun:c,sunRoof:s}){const n=e.userData.__neoBounds?.topH||r||4,f=Math.max(l,a,n,8),d=t?.children.find(v=>v.isMesh&&v.geometry.type==="SphereGeometry"),u=e.children.find(v=>v.userData.reviewGround),p=u?.material,h=e.children.find(v=>v.material?.isShadowMaterial)?.material,m={value:0};let g=null,b=0,w=null;function y(){w?.dispose(),w=null}function S(){if(!g)return;const{group:v,sky:x,original:k,lights:P,grain:j,foliage:_}=g;e.remove(v),e.fog=k.fog,k.resetPaving?.(),d&&(d.material=k.sky),p&&p.color.copy(k.ground),h&&(h.opacity=k.shadow),o&&(o.toneMappingExposure=k.exposure,o.shadowMap&&(o.shadowMap.needsUpdate=!0));for(const{light:A,color:N,intensity:L}of P)A.color.copy(N),A.intensity=L;v.traverse(A=>{A.isInstancedMesh&&A.dispose(),A.material?.dispose(),A.geometry?.dispose()}),x?.dispose(),j.value.dispose(),_?.dispose(),g=null}function M(v){if(!g)return!1;const{animated:x,original:k,sky:P,sides:j}=g,_=w?.texture,A=_&&P&&!P.uniforms.strip.value;if(P&&(P.uniforms.photo.value=_||k.sky.map,P.uniforms.withPhoto.value=!!k.sky.map,P.uniforms.strip.value=!!_),i){const N=i.position,L=N.x-l/2,V=N.z-a/2,X=Math.hypot(L,N.y-n*.4,V);if(k.resetPaving&&!g.mapped&&(g.join.value=Math.min(.087,Math.abs(N.y)/(f*5.75))),o&&g.darkMap){const K=yo.smoothstep(X/f,3,13);o.toneMappingExposure=k.exposure*(.235+.067*K)}e.fog.near=Math.max(f*.06,X-f*.89),e.fog.far=e.fog.near+g.range*Math.max(f,g.minSpan);for(const{line:K,side:te}of j)K.visible=N.y>n+9||(te?te*L:V)<Math.hypot(L,V)*.25}if(x){const N=performance.now();m.value+=Math.max(0,Math.min(.25,Number.isFinite(v)?v:(N-b)/1e3)),b=N}return x||!!A}function z(v){if(S(),!v){w&&queueMicrotask(()=>{g||y()});return}const{weather:x="clear",night:k=!1,mapped:P=!1}=v,j=Object.hasOwn(un,x)?un[x]:un.clear,_=Object.hasOwn(Ft,v.season)?Ft[v.season]:Ft.summer,A=Ki(32873),N=(x==="rain"||x==="snow")&&!globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches,L={sky:d?.material,fog:e.fog,ground:p?.color.clone(),shadow:h?.opacity,exposure:o?.toneMappingExposure},V=[c,s].filter(Boolean).map(C=>({light:C,color:C.color.clone(),intensity:C.intensity})),X=c?c.position.clone().sub(c.target.position).normalize():new Ce(.5,.8,-.3).normalize(),K=new Et,te=[];K.name="site-atmosphere";const Z={value:$i(A)},ae={value:new he(Ao(x,k))},R=ae.value.clone();if(!P&&x!=="fog"){const C=k?x==="snow"?6385798:2635592:x==="rain"?5002847:x==="snow"?14017002:9145999;R.lerp(new he(C),.89)}const Y={value:0};!P&&x!=="fog"&&d&&p?.isMeshBasicMaterial&&i&&(L.resetPaving=Zi(u,Y,Z,x==="snow"));const E={size:f,w:l,d:a,h:n,season:_,profile:j,weather:x,night:k,mapped:P,group:K,renderer:o,random:A,time:m,grain:Z,haze:ae,horizon:R,lightDir:X,join:Y},H=d?Yi(E):null,ee=H&&!k&&!P&&x!=="fog"&&x!=="snow"&&typeof createImageBitmap=="function"&&Object.hasOwn(to,v.season)?to[v.season]:null;(w?.url||null)!==ee&&(y(),ee&&(w=Hi(ee,globalThis.__neoLowMem||o?.capabilities?.maxTextureSize<2048)));const D=P||ee?null:es(A),U=v.data?.distantBuildings?.length?x==="clear"?91:104:42;g={original:L,group:K,sky:H,mapped:P,darkMap:k&&P,grain:Z,foliage:D,lights:V,sides:te,join:Y,range:j.range,animated:N,minSpan:x==="fog"?10:P?U:17},d&&(d.material=H),e.fog=new ta(R,0,f*j.range),o&&(o.toneMappingExposure=L.exposure*(k?.205:x==="rain"?.73:1)),g.relight=()=>{c&&X.copy(c.position).sub(c.target.position).normalize();for(const{light:C}of V)C.intensity*=k?.52:j.sunlight,C.color.lerp(new he(k?9418736:_.sun),k?1:.55)},g.relight(),p&&u.material.color.multiply(new he(k?11780828:x==="rain"?7702166:x==="cloudy"?14936303:16777215)),h&&(h.opacity*=k?.44:j.sunlight),D&&ts(E,te,D);const O=[];if(k){const C=Math.max(9,Math.min(35,f*.86)),B=new Tn(16766639,C*C*3.42,C*3.6,2);B.position.set(l*.72,n*1.45,-C);const G=new Tn(9812976,C*C*1.9,C*3.6,2);G.position.set(-C*1.1,n*1.55,a*.91),P&&(B.position.set(l*.76+C*.25,n*1.6,-C*.8),G.position.set(-C*.76,n*1.68,a+C*.63),B.intensity*=1.58,G.intensity*=2.12),O.push(B,G),K.add(B,G)}P&&(L.resetPaving=gi(e,o,x,k,O)),(x==="rain"||x==="snow")&&K.add(Ji(E)),(x==="rain"||x==="snow")&&K.add(Qi(E)),K.traverse(C=>{C.userData.siteBackdrop=!0,C.userData.__noGtao=!0}),e.add(K),b=performance.now(),M(0),o?.shadowMap&&(o.shadowMap.needsUpdate=!0)}return{apply:z,update:M,relight:()=>g?.relight(),get grain(){return g?.grain.value},dispose(){S(),y()}}}const Xe=256;let no;function os(){const e=new Uint8Array(Xe*Xe*4);let t=2917;const i=()=>(t=t*16807%2147483647)/2147483647;for(let o=0;o<e.length;o+=4)e[o]=48+i()*19,e[o+1]=i()*255,e[o+2]=90+i()*90,e[o+3]=255;for(let o=0;o<540;o++){const l=i()*Xe,a=i()*Xe,r=4+i()*9,c=115+i()*112,s=40+155*i();for(let n=Math.floor(a-r);n<=a+r;n++)for(let f=Math.floor(l-r);f<=l+r;f++){const d=(f-l)/r,u=(n-a)/r,p=d*d+u*u;if(p>.9+i()*.19)continue;const h=4*((n+Xe)%Xe*Xe+(f+Xe)%Xe),m=c*(.54+.38*Math.sqrt(Math.max(0,1-p))-.24*d+.18*u)*(.82+i()*.25);e[h]=Math.min(255,m),e[h+2]=s}}return e}function No(){no??=os();const e=new kt(no,Xe,Xe);return e.wrapS=e.wrapT=It,e.generateMipmaps=!0,e.minFilter=ft,e.magFilter=ut,e.needsUpdate=!0,e}const oo={spring:[1.11,1.1,.94],summer:[.96,1,.94],autumn:[1.7,.88,.6],winter:[1.14,.79,.78]};function as(e,t){const i=new Ce(1,1,1);if(e.userData.leafSeason={value:1},e.userData.applySeason=({season:a,weather:r})=>{e.userData.leafSeason.value=a==="winter"?0:a==="spring"?.78:1,i.fromArray(oo[a]||oo.summer),r==="snow"?i.lerp(new Ce(1.6,1.3,1.55),.64):r==="rain"&&i.multiplyScalar(.83)},!t)return i;const o=No(),l=t.material;return l.addEventListener("dispose",()=>o.dispose()),l.onBeforeCompile=a=>{a.uniforms.plants={value:o},a.uniforms.seasonTint={value:i},a.vertexShader=`attribute vec3 cover; varying vec3 enKind;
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
        diffuseColor.rgb*=tint*grain;`)},i}const Ro=1520,He=1024,At=He/Ro,dn=new WeakMap;function is(e){const t=new Uint8Array(He*He);let i=18e5;for(const{points:o,width:l}of e){const a=Math.min(18,Math.max(.65,l*At*.5));for(let r=1;r<o.length;r++){let[c,s]=o[r-1],[n,f]=o[r];const d=Math.abs(n-c)<Math.abs(f-s);d&&([c,s]=[s,c],[n,f]=[f,n]),c>n&&([c,s,n,f]=[n,f,c,s]);const u=(n-c)*At,p=(f-s)*At;if(!(u>0))continue;const h=u*u+p*p;c=c*At+(He-1)/2,s=s*At+(He-1)/2;const m=Math.max(0,Math.ceil(c-a-1)),g=Math.min(He-1,c+u+a+1);for(let b=m;b<=g;b++){const w=s+p*Math.min(1,Math.max(0,(b-c)/u)),y=(a+1)*1.415,S=Math.max(0,Math.ceil(w-y)),M=Math.min(He-1,w+y);for(let z=S;z<=M;z++){if(--i<0)return null;const v=Math.max(0,Math.min(1,((b-c)*u+(z-s)*p)/h)),x=Math.sqrt((b-c-u*v)**2+(z-s-p*v)**2),k=d?b*He+z:z*He+b;t[k]=Math.max(t[k],Math.min(255,Math.round(255*(a+.5-x))))}}}}return t}function ss(e){if(!e?.length)return null;dn.has(e)||dn.set(e,is(e));const t=dn.get(e);if(!t)return null;const i=new kt(t,He,He,bo);return i.generateMipmaps=!0,i.minFilter=ft,i.magFilter=ut,i.needsUpdate=!0,i}function rs(e,{data:t,bearing:i=180,offset:o=[0,0]}){const l=e.attributes.position,a=new Uint8Array(l.count*3),r=i*Math.PI/180,c=Math.cos(r),s=Math.sin(r),n=t?.coverGrid;if(n)for(let f=0;f<l.count;f++){const d=l.getX(f),u=l.getY(f),p=o[0]+d*c+u*s,h=o[1]-d*s+u*c;a[3*f]=Math.round(Ht(n,p,h)*255),a[3*f+1]=Math.round(Ht(n,p,h,"field")*255),a[3*f+2]=Math.round(Ht(n,p,h,"grass")*255)}e.setAttribute("siteCover",new zt(a,3,!0))}function ls(e){const t=e.attributes.position,i=new Uint8Array(t.count).fill(255);let o=1;for(;o<t.count&&t.getX(o)===t.getX(0);)o++;if(o>2&&t.count%o===0){const l=t.count/o;for(let a=0;a<t.count;a++){const r=Math.floor(a/o),c=a%o,s=t.getZ(a),n=t.getX(a),f=t.getY(a);let d=0;for(let u=-1;u<=1;u+=2){let p=0,h=0;for(let m=0;m<3;m++){const b=u*(m===0?1:m===1?3:8),w=a+b*o,y=a+b;r+b>=0&&r+b<l&&(p=Math.max(p,(t.getZ(w)-s)/Math.abs(t.getX(w)-n))),c+b>=0&&c+b<o&&(h=Math.max(h,(t.getZ(y)-s)/Math.abs(t.getY(y)-f)))}d+=Math.min(1,p)+Math.min(1,h)}i[a]=Math.round(255*(1-.23*d))}}e.setAttribute("siteSky",new zt(i,1,!0))}const ao={spring:[5534531,9344599,9545313,10788742],summer:[3431746,7833929,7967827,9802882],autumn:[8740917,11573340,10851677,10851966],winter:[4677179,10059866,9278311,9472375]},io={clear:4300,cloudy:2700,rain:1200,snow:900,fog:110},cs=`
  attribute vec3 siteCover;
  attribute float siteSky;
  varying vec3 vCover,vSlope;
  varying vec2 vSiteXY;
  varying float vElevation,vSky;
`,fs=`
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
    float street=texture2D(siteRoad,en/${Ro}.+.5).r;
    float tail=smoothstep(${tt-12}.,${tt}.,across)*(1.-smoothstep(480.,750.,across));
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
`;function us(e,{w:t,d:i,grain:o,data:l,geometry:a,shore:r,weather:c="clear",season:s="summer",night:n,sun:f,groundSun:d,bearing:u=180,offset:p=[0,0]}){const h=e.material,m=h.clone();ls(a);const g=ss(l?.distantRoads),b=No(),w=u*Math.PI/180,y=new Float32Array([Math.cos(w),Math.sin(w),...p]),S=k=>{const P=new he(k);return c==="snow"&&P.lerp(new he(14937070),.81),c==="rain"&&P.multiplyScalar(.62),n&&P.multiply(new he(3687519)),{value:P}},[M,z,v,x]=(ao[s]||ao.summer).map(S);return m.customProgramCacheKey=()=>h.customProgramCacheKey()+"|site-plane-1",m.onBeforeCompile=function(k,P){h.onBeforeCompile.call(this,k,P),Object.assign(k.uniforms,{siteRoad:{value:g},sitePaving:S(7567226),siteShore:{value:r||null},siteSand:S(14929832),siteGrid:{value:y},siteFoliage:{value:b},siteNoise:{value:o},sitePad:{value:new Dt(t/2,i/2)},siteSunDir:d||{value:new Ce(...f?.dir||[-.55,.64,.53]).normalize()},siteWood:M,siteField:z,siteGrass:v,siteSoil:x,siteHaze:{value:new he(Ao(c,n))},siteContrast:{value:n?.12:c==="clear"?1:.38},siteVisibility:{value:io[c]??io.clear}}),k.vertexShader=cs+k.vertexShader.replace("#include <begin_vertex>",`
      #include <begin_vertex>
      vSky=siteSky;
      vCover=siteCover;
      vSiteXY=position.xy;
      vElevation=position.z;
      vSlope=vec3(normal.x,normal.z,-normal.y);
    `),k.fragmentShader=fs+k.fragmentShader.replace("#include <fog_fragment>",`
      #include <fog_fragment>
      gl_FragColor.rgb=reliefColour(gl_FragColor.rgb);
    `)},e.material=m,()=>{e.material===m&&(h.map=m.map,e.material=h),g?.dispose(),b.dispose(),m.dispose()}}function ds(e,t,i){const o=e.indexOf(0),l=t.indexOf(0),a=t.length;let r,c;const s={minimum:-1/0,ground:0};return(n,f)=>{if(n===r&&f===c||(r=n,c=f,s.minimum=-1/0,s.ground=0,o<0||l<0||!Number.isFinite(n)||!Number.isFinite(f)))return s;const d=n<0?-1:1,u=f<0?-1:1;let p=o-(n<0?1:0),h=l-(f<0?1:0),m=0;function g(b,w){s.minimum=Math.max(s.minimum,(w-.2)/b+1.7),b===1&&(s.ground=w)}for(;p>=0&&p+1<e.length&&h>=0&&h+1<a;){const b=n===0?1/0:e[n>0?p+1:p]/n,w=f===0?1/0:t[f>0?h+1:h]/f,y=Math.min(b,w,1),S=e[p+1]-e[p],M=t[h+1]-t[h],z=p*a+h,v=i.getZ(z),x=i.getZ(z+a+1),k=n/S-f/M;if(k!==0){const A=(e[p]/S-t[h]/M)/k;A>m&&A<y&&g(A,v+(x-v)*(n*A-e[p])/S)}const P=(n*y-e[p])/S,j=(f*y-t[h])/M,_=i.getZ(z+(P>j?a:1));if(g(y,v*(1-Math.max(P,j))+_*Math.abs(P-j)+x*Math.min(P,j)),y===1)break;b<=w&&(p+=d),w<=b&&(h+=u),m=y}return s}}const ve=16,Ct=e=>e<=0?0:e>=1?1:e*e*(3-2*e);function hs({terrain:e,bearing:t=180,offset:i=[0,0],w:o,d:l,data:a,connected:r=!1}){if(typeof e?.elevation!="function")return null;const c=e.elevation(...i);if(!Number.isFinite(c))return null;const s=(a?.full?.land||a?.land||[]).filter(M=>M.kind==="water"&&M.points?.length>2).map(M=>{let z=1/0,v=1/0,x=-1/0,k=-1/0;for(const[P,j]of M.points)z=Math.min(z,P),x=Math.max(x,P),k=Math.max(k,j),v=Math.min(v,j);return{a:M,l:z-44,b:v-44,r:x+44,t:k+44}}),n=t*Math.PI/180,f=Math.cos(n),d=Math.sin(n),u=r?Mt/ve:16,p=2*u+1,h=new Float32Array(p*p),m=r?Hn(e.coast,i,t,ve):null,g=r&&e.coast?.length?[...(a?.land||[]).filter(M=>M.kind==="beach"),...a?.distantBeach||[]]:null,b=Hn(g,i,t,ve);let w=0;function y(M,z){const v=Math.hypot(M,z);if(v>=2064||m?.(M,z))return 0;const x=i[0]-M*f-z*d,k=i[1]+M*d-z*f,P=Math.max(Math.abs(M)-o/2,Math.abs(z)-l/2);let j=Ct((P-ve)/32);if(r&&(j*=Ct((2064-v)/220)),b?.(M,z)&&(j*=.12),r||(j*=Ct((243-v)/55)*Ct((224-Math.max(Math.abs(x),Math.abs(k)))/45)),!j)return 0;for(const{a:V,l:X,b:K,r:te,t:Z}of s){if(x<X||x>te||k<K||k>Z)continue;const ae=Math.sqrt(Pe(V,[x,k],!0));if(j=Math.min(j,Ct((ae-23)/21)),j===0)break}if(!j)return 0;const _=v>2e3?2e3/v:1,A=i[0]+(x-i[0])*_,N=i[1]+(k-i[1])*_,L=e.edgeWeight?.(A,N)??1;return L?((e.surfaceElevation??e.elevation)(A,N)-c)*L*j:0}for(let M=-u;M<=u;M++)for(let z=-u;z<=u;z++){const v=y(M*ve,z*ve);if(!Number.isFinite(v))return null;h[(M+u)*p+z+u]=v,w=Math.max(w,Math.abs(v))}if(!r&&w<.25)return null;function S(M,z){if(r&&Math.max(Math.abs(M),Math.abs(z))>=Mt){const N=y(M,z);return Number.isFinite(N)?N:0}const v=M/ve+u,x=z/ve+u,k=Math.floor(v),P=Math.floor(x);if(k<0||k>=p-1||P<0||P>=p-1)return 0;const j=v-k,_=x-P,A=k*p+P;return(1-Math.max(j,_))*h[A]+Math.min(j,_)*h[A+p+1]+(j>_?(j-_)*h[A+p]:(_-j)*h[A+1])}return r&&(S.connected=!0),S}function ps(e,t,i,o,l){let a=Math.min(e(t,i),e(o,l));e.connected&&Math.max(Math.abs(t),Math.abs(i),Math.abs(o),Math.abs(l))>=Mt&&(a=Math.min(a,e((t+o)/2,(i+l)/2)));for(let r=0;r<3;r++){const c=r===0?t:r===1?i:t-i,s=r===0?o:r===1?l:o-l,n=Math.max(c,s);for(let f=(Math.floor(Math.min(c,s)/ve)+1)*ve;f<n;f+=ve){const d=(f-c)/(s-c);a=Math.min(a,e(t+(o-t)*d,i+(l-i)*d))}}return a}function Sn(e,t){if(!t)return;const i=Object.entries(e.attributes).filter(([s])=>s!=="normal"),o=i.map(()=>[]),l=e.attributes.position,a=s=>i.flatMap(([,n])=>Array.from(n.array.subarray(s*n.itemSize,(s+1)*n.itemSize))),r=s=>{let n=0;for(let f=0;f<i.length;f++){const d=i[f][1].itemSize;for(let u=0;u<d;u++,n++)o[f].push(n===1?s[n]+t(s[0],s[2]):s[n])}};function c(s,n){if(n===3){for(let w=2;w<s.length;w++)r(s[0]),r(s[w-1]),r(s[w]);return}const f=w=>n===0?w[0]:n===1?w[2]:w[0]-w[2];let d=1/0,u=-1/0;for(const w of s)d=Math.min(d,f(w)),u=Math.max(u,f(w));const p=Math.round((d+u)/(2*ve))*ve;if(p<=d+1e-5||p>=u-1e-5)return c(s,n+1);const h=[],m=[];let g=s.at(-1),b=f(g)-p;for(const w of s){const y=f(w)-p;if(b*y<0){const S=b/(b-y),M=g.map((z,v)=>z+(w[v]-z)*S);h.push(M),m.push(M)}y<=0&&h.push(w),y>=0&&m.push(w),g=w,b=y}h.length>=3&&c(h,n),m.length>=3&&c(m,n)}for(let s=0;s<l.count;s+=3)c([a(s),a(s+1),a(s+2)],0);i.forEach(([s,n],f)=>e.setAttribute(s,new zt(new n.array.constructor(o[f]),n.itemSize,n.normalized))),e.deleteAttribute("normal"),e.computeVertexNormals()}function ms(e){const t=e.attributes.position.array,i=e.index.array,o=new Float32Array(t.length);for(let a=0;a<i.length;a+=3){const r=3*i[a],c=3*i[a+1],s=3*i[a+2],n=t[s]-t[c],f=t[s+1]-t[c+1],d=t[s+2]-t[c+2],u=t[r]-t[c],p=t[r+1]-t[c+1],h=t[r+2]-t[c+2],m=f*h-d*p,g=d*u-n*h,b=n*p-f*u;for(let w=a;w<a+3;w++){const y=3*i[w];o[y]+=m,o[y+1]+=g,o[y+2]+=b}}for(let a=0;a<o.length;a+=3){const r=o[a],c=o[a+1],s=o[a+2],n=1/(Math.sqrt(r*r+c*c+s*s)||1);o[a]=r*n,o[a+1]=c*n,o[a+2]=s*n}const l=new zt(o,3);l.needsUpdate=!0,e.setAttribute("normal",l)}function To(e,t,i=!1,o=!1){const{width:l,height:a}=e.parameters,r=t.connected?Mt/ve:16,c=b=>{if(t.connected)return _o(o?Math.max(b/2,2112):b/2,ve);const w=[-b/2];for(let y=-r;y<=r;y++)Math.abs(y*ve)<b/2&&w.push(y*ve);return w.push(b/2),w},s=c(l),n=c(a),f=[],d=[],u=[],p=n.length;function h(b,w){const y=i?b:-b,S=-w,M=f.length/3;return f.push(y,S,t(b,w)),d.push(y/l+.5,S/a+.5),M}for(const b of s)for(const w of n)h(b,w);function m(b,w,y){i?u.push(b,y,w):u.push(b,w,y)}for(let b=0;b<s.length-1;b++)for(let w=0;w<p-1;w++){const y=b*p+w,S=y+p,M=y+p+1,z=y+1,v=s[b],x=n[w],k=s[b+1],P=n[w+1];if(k-v===ve&&P-x===ve||Math.max(Math.abs(v),Math.abs(x),Math.abs(k),Math.abs(P))>r*ve){m(y,S,M),m(y,M,z);continue}const j=ve*(Math.floor(v/ve)-Math.floor(x/ve));if(v-P>=j||k-x<=j){m(y,S,M),m(y,M,z);continue}const _=[[y,v,x],[S,k,x],[M,k,P],[z,v,P]],A=[],N=[];for(let L=0;L<4;L++){const[V,X,K]=_[L],[,te,Z]=_[(L+1)%4],ae=X-K-j,R=te-Z-j;if(ae>=0&&A.push(V),ae<=0&&N.push(V),ae*R<0){const Y=h(X+(te-X)*ae/(ae-R),K+(Z-K)*ae/(ae-R));A.push(Y),N.push(Y)}}for(const L of[A,N])for(let V=2;V<L.length;V++)m(L[0],L[V-1],L[V])}const g=new st;return g.setAttribute("position",new Le(f,3)),g.setAttribute("uv",new Le(d,2)),g.setIndex(u),ms(g),g.parameters={...e.parameters},o&&!i&&(g.orbitSurface=ds(s,n,g.attributes.position)),g}function gs(e,t,i){if(!t)return;const o=new Map;function l(r){if(!r?.isMesh||r.geometry.type!=="PlaneGeometry"||r.rotation.x!==-Math.PI/2||!r.userData.reviewGround&&!r.material.isShadowMaterial&&r.name!=="site-weather-ground"&&!(r.userData.siteBackdrop&&r.position.y===.025))return;const c=r.geometry,s=To(c,t,!1,!!r.userData.reviewGround);let n;t.connected&&r.userData.reviewGround&&i?.grain&&r.material?.isMeshBasicMaterial&&(rs(s,i),n=us(r,{...i,geometry:s})),o.set(r,{original:c,placed:s,reset:n}),r.geometry=s}const a=r=>l(r.child);return e.traverse(l),e.addEventListener("childadded",a),()=>{e.removeEventListener("childadded",a);for(const[r,{original:c,placed:s,reset:n}]of o)n?.(),r.geometry===s&&(r.geometry=c),s.dispose();o.clear()}}function xs(e,t,i,o,l,a,r){const c=l-i,s=r-o;let[n,f]=e.at(-1);for(const[d,u]of e){const p=d-n,h=u-f,m=c*h-s*p;if(Math.abs(m)>1e-8){const g=((n-i)*h-(f-o)*p)/m;if(g>0&&g<1&&1.2+g*(a-1.2)<t+.25){const b=((n-i)*s-(f-o)*c)/m;if(b>=0&&b<=1)return!0}}n=d,f=u}return!1}function so({mesh:e,parts:t},i,o,l,a,r){let c=!1,s=0;for(const u of t){const p=r||!i.some(([h,m])=>u.rings.some(g=>xs(g,u.H,h,m,o,l,a)));p&&s++,u.mesh.visible!==p&&(u.mesh.visible=p,c=!0)}if(!c)return!1;if(e.visible=s>0,!s)return!0;const n=e.geometry;if(s===t.length&&!n.index)return!0;if(!n.index){const u=n.attributes.position.count,p=u<65535?new Uint16Array(u):new Uint32Array(u);n.setIndex(new zt(p,1).setUsage(ra))}const f=n.index;let d=0;for(const u of t)if(u.mesh.visible)for(let p=u.start;p<u.end;p++)f.array[d++]=p;return f.needsUpdate=!0,n.setDrawRange(0,d),!0}const vs=[["raemian",/래미안/,15000542,6387064,9410711,.14,.86],["xi",/자이(?!온|언|르네|엘라)/,14540506,6386566,7569806,.12,.87],["hillstate",/힐스테이트/,15064788,7957863,8552315,.18,.78],["prugio",/푸르지오/,14606295,5729125,8621189,.105,.81],["elife",/(?:e|이)편한세상/i,14934491,7630438,9474703,.145,.83],["eoullim",/금호어울림|^어울림(?:[0-9]+차)?$/,15065042,8944750,9013641,.16,.79],["ipark",/아이파크/,14342615,6381408,8750213,.12,.84],["sharp",/더샵/,14343385,6713211,7896709,.125,.82],["castle",/롯데캐슬/,14998735,8153693,9208958,.175,.78]],bs=new Map([["래미안라클래시",{mark:"raemian2021"}],["래미안어반비스타",{mark:"raemian2021"}],["노형아이파크",{mark:"ipark2021",inverse:!0}],["서대문센트럴아이파크",{mark:"ipark2021"}],["래미안리더스원",{accent:4348251,stripe:.235,rise:.7}],["안성금호어울림더프라임",{accent:6445909,stripe:.2,rise:.92}],["동대구역센트럴시티자이",{accent:4940922,stripe:.14,rise:.94}],["반포센트럴자이",{accent:7758675,stripe:.2,rise:.91}],["남천자이",{accent:4871003,stripe:.18,rise:.94}]]);function ys(e){if(typeof e!="string"||e.length>100)return;const t=e.normalize("NFKC").replace(/[\s·_-]/g,"").replace(/아파트$/,"");if(/자이앤어울림|하늘채|아이파크위브|데시앙|DESIAN|(?:SK|에스케이)(?:뷰|VIEW)|&|[+]/i.test(t))return;const i=vs.filter(n=>n[1].test(t));if(i.length!==1)return;const[o,,l,a,r,c,s]=i[0];return{id:o,shell:l,accent:a,roof:r,stripe:c,signHeight:s,rise:1,...bs.get(t)}}function Jt(e){return Math.abs(e-6)<1e-9?6:Math.abs(e-16)<1e-9?16:e}function ws(e,t,i){const o=new Map;for(let l=0,a=e.length-1;l<e.length;a=l++){const[r,c]=e[a],s=e[l][0]-r,n=e[l][1]-c,f=Math.hypot(s,n),d=Jt(f);if(d<6||d>=16||Math.abs(s*t+n*i)>=f*.4)continue;const u=Math.sign(s*i-n*t),p=u*((r+s*.5)*t+(c+n*.5)*i)+f*.35;(!o.has(u)||o.get(u).score<p)&&o.set(u,{score:p,i:l})}return new Set([...o.values()].map(l=>l.i))}const ro=new Map([["raemian2021",new URL(""+new URL("raemian-2021-BeMJFVQg.png",import.meta.url).href,import.meta.url).href],["ipark2021",new URL(""+new URL("ipark-2021-Djesx9iI.jpg",import.meta.url).href,import.meta.url).href]]);function Ms(e){const t=new Map,i=[];function o(l,a,r){const c=l,s=a==="ipark2021";if(t.has(c))return t.get(c);const n=document.createElement("canvas"),f=a==="raemian2021"?384:128;n.width=s?f:512,n.height=s?512:f;const d=n.getContext("2d");if(!d)return;d.translate(n.width/2,n.height/2),s&&d.rotate(Math.PI/2),d.textAlign="center",d.textBaseline="middle",d.fillStyle="#25313a",d.font="bold 91px sans-serif";const u=Math.min(91,91*484/Math.max(1,d.measureText(l).width));d.font="bold "+u+"px sans-serif",d.fillText(l,0,0);const p=new Pn(n);p.colorSpace=nn,p.anisotropy=4;const h=new wo({map:p,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1});if(t.set(c,h),ro.has(a)&&globalThis.Image){const m=new Image;m.onload=()=>{if(!t.has(c))return;const g=a==="ipark2021"?500/m.naturalWidth:1.14,b=m.naturalWidth*g,w=m.naturalHeight*g;if(d.clearRect(-256,-f/2,512,f),d.drawImage(m,-b/2,-w/2,b,w),s){const y=r?"diffuseColor.rgb=mix(vec3(1.),vec3(.84,.001,.015),smoothstep(.03,.9,diffuseColor.g));":"diffuseColor.a*=1.-smoothstep(.03,.9,diffuseColor.g);";h.customProgramCacheKey=()=>y,h.onBeforeCompile=S=>{S.fragmentShader=S.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+y)},h.needsUpdate=!0}h.userData.mark=a,p.needsUpdate=!0,e?.()},m.src=ro.get(a),h.addEventListener("dispose",()=>{m.onload=null})}return h}return{add(l,a,r,c,s,n,f,d,u){if(!globalThis.document||!r)return;const p=Math.hypot(n,f);if(Jt(p)<6)return;const h=u?.mark,m=o(r,h,u?.inverse);if(!m)return;const g=h==="ipark2021"?4:h==="raemian2021"?.75:.25,b=.5+(u?.stripe??.24)*.5,w=d*(u?.signHeight??.78),y=Math.min(p*(2-2*b-.09),g===4?2.3:h?7.6:9.6,(d-w-.55)*2/g);if(y<=0)return;const S=new nt(new yt(y,y*g),m);S.name="단지 외벽 · "+r,S.userData.siteBackdrop=S.userData.__noGtao=!0,S.position.set(c+n*b-f*.07/p,w+(a.base||0),s+f*b+n*.07/p),S.rotation.y=-Math.atan2(f,n),S.scale.x=-1,i.push({owner:a,mesh:S}),l.add(S)},show(l){for(const{mesh:a,owner:r}of i)a.visible=r.mesh.visible;for(const a of t.values())a.opacity=l?.48:.95},dispose(){for(const l of t.values())l.map.dispose(),l.dispose();t.clear()}}}const ks=[[12301737,12234140,10126713,12434616,9536894],[11382440,7437441,9147288,12828596,10855328],[6781315,8424587,6845304,7834775,9670019],[10200750,9081747,14078920,11187388,10723993],[12369079,11840668,11776945,12894392,12434098]],Ss=[8424592,9606806,7572872,8750981,9605258],lt=e=>e-Math.floor(e),lo=[[14868438,6913414,9278868],[14605523,8942687,9475985],[14934748,6516350,7965067],[14144716,9466981,8685706],[14473937,7178621,8557194]],zn=1e-9,Lo=e=>e>=17-zn;function zs(e,t,i,o,l,a){if(i<3||t?.industrial===!1||i>=10&&!t?.industrial||!Lo(o)||t?.residential||t?.levels||t?.housingFloors||t?.sign||t?.size||t?.holes?.length||t?.floors&&t.floors!==1)return 0;let r=1/0,c=-1/0,s=1/0,n=-1/0;for(const[u,p]of e){const h=u*l+p*a,m=p*l-u*a;r=Math.min(r,h),c=Math.max(c,h),s=Math.min(s,m),n=Math.max(n,m)}const f=c-r,d=n-s;return d>=8-zn&&o>=f*.85-zn&&Math.abs(_n(e))>=1.8*f*d?o:0}function js(e,t,i){let o=1/0,l=1/0,a=0,r=1,c=0;for(let g=0,b=e.length-1;g<e.length;b=g++){const[w,y]=e[g],S=w-e[b][0],M=y-e[b][1];o=Math.min(o,w),l=Math.min(l,y);const z=Math.hypot(S,M);if(!z||z<a)continue;const v=S<0||S===0&&M<0?-1:1,x=S*v/z,k=M*v/z;(z>a||x>r||x===r&&k>c)&&(a=z,r=x||0,c=k||0)}const s=lt(Math.sin(Math.round(o*10)*.73+Math.round(l*10)*.31+t*1.7)*4573.49),n=lt(s*23.37),f=zs(e,i,t,a,r,c),d=i?.residential?5:f?4:i?.floors?1:t<10&&Lo(a)?4:t>24?n<.52?3:n<.84?5:2:t>11?n<.36?1:n<.74?2:5:n<.72?1:2,u=Math.floor(lt(s*13.51)*5),p=d===4?[6585223,9017241,8161685][u%3]:Ss[Math.floor(lt(s*9.81)*5)],h=[3.15,2.65,2.25,3.7,3.55][d-1]*(.9+.28*lt(s*41)),m=i?.levels||i?.floors||i?.housingFloors||Math.min(100,Math.max(1,Math.round(t/[3.35,3.6,3.95,6.5,3.1][d-1])));if(i?.sign&&i.residential&&t>=18){let g=0;for(const M of i.sign)g=Math.imul(g,31)+M.charCodeAt(0)>>>0;const b=ys(i.sign);if(b)return{kind:d,seed:lt(g*.61803398875),pitch:3.8,levels:m,ux:r,uy:c,design:b,shell:b.shell,accent:b.accent,roof:b.roof};const[w,y,S]=lo[g%lo.length];return{kind:d,seed:lt(g*.61803398875),pitch:3.8,levels:m,roof:S,shell:w,accent:y,ux:r,uy:c}}return i?.levels?{kind:d,seed:s,pitch:3.8,levels:m,roof:8557194,shell:14473937,ux:r,uy:c}:{kind:d,seed:s,pitch:h,levels:m,roof:p,shell:ks[d-1][u],ux:r,uy:c,hall:f}}const As=`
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
`,Cs=`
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
`,Ps=900,Gt=.72,co=12;function _s(e){const t=e.length,i=e.map(([c,s],n)=>{const[f,d]=e[(n+1)%t],u=Math.hypot(f-c,d-s);return{x:c,z:s,l:u,dx:(f-c)/u,dz:(d-s)/u}});let o=1/0,l=1;const a=[];for(let c=0;c<t;c++){const s=i.at(c-1),n=i[c],f=1+s.dx*n.dx+s.dz*n.dz;if(f<.22)return null;const d=(s.dz+n.dz)/f,u=-(s.dx+n.dx)/f;l=Math.max(l,Math.hypot(d,u)),a.push([d,u]);for(const p of i){if(p===s||p===n)continue;const h=n.x-p.x,m=n.z-p.z,g=Math.max(0,Math.min(p.l,h*p.dx+m*p.dz));o=Math.min(o,Math.hypot(h-g*p.dx,m-g*p.dz))}}const r=Math.min(.26,.41*o/l);return r>=.075?{edges:i,inner:a.map(([c,s],n)=>[i[n].x+r*c,i[n].z+r*s])}:null}function Fs(e){const t=e.reduce((r,c)=>r+c.x,0)/e.length,i=e.reduce((r,c)=>r+c.z,0)/e.length;let o=null,l=-1/0;function a(r,c){let s=!1,n=1/0;for(const d of e){const u=r-d.x,p=c-d.z,h=Math.max(0,Math.min(d.l,u*d.dx+p*d.dz));n=Math.min(n,Math.hypot(u-h*d.dx,p-h*d.dz)),d.z>c!=d.z+d.dz*d.l>c&&u<p*d.dx/d.dz&&(s=!s)}const f=Math.min(n,6)-.06*Math.hypot(r-t,c-i);s&&n>4.16&&f>l+1e-6&&(l=f,o=[r,c])}a(t,i);for(const r of e)r.l>7&&a(r.x+r.dx*r.l/2+r.dz*4.6,r.z+r.dz*r.l/2-r.dx*4.6);return o}function Ds({ring:e,H:t,U:i,V:o,shell:l,roof:a,quad:r,budget:c}){const s=e.length,n=2*s;if(s>36||n>c)return null;const f=_s(e);if(!f)return null;const{inner:d,edges:u}=f,p=a.clone().multiplyScalar(.52),h=l.clone().multiplyScalar(1.09),m=([x,k])=>{const P=x-e[0][0],j=k-e[0][1];return[x,t+Gt,k,(P*i+j*o)/4,(-P*o+j*i)/4,-1]},g=([x,k],P)=>[x,t+P,k];for(let x=0,k=s-1;x<s;k=x++)r(m(e[k]),m(e[x]),m(d[x]),m(d[k]),h),r(g(d[x],0),g(d[k],0),g(d[k],Gt),g(d[x],Gt),p);const b={rise:Gt,quads:n};if(t<24||c-n<co)return b;const w=Fs(u);if(!w)return b;const y=(x,k,P,j=!1)=>[w[0]+x*i-k*o,t+P,w[1]+x*o+k*i,x/3,k/3,j?-1:0],S=(x,k,P=!1)=>[[-1,-1],[-1,1],[1,1],[1,-1]].map(([j,_])=>y(j*(2.45+k),_*(1.65+k),x,P)),M=S(.035,0),z=S(1.93,0),v=S(2.12,.09);r(...S(.035,.29),p);for(let x=0,k=3;x<4;k=x++)r(M[k],M[x],z[x],z[k],l),r(z[k],z[x],v[x],v[k],p);r(...S(2.12,.09,!0),h);for(const x of[-1.68,1.68])r(y(-1.5,x,.93),y(-.1,x,.93),y(-.1,x,1.52),y(-1.5,x,1.52),p);return b.quads+=co,b}const Es={plain:[0,5790300],asphalt:[0,5329491],concrete:[1,11184287],stones:[2,10328209],gravel:[3,10064260],earth:[4,10256740],grass:[5,8687708],loose:[6,9996664]},Is=new Map([["asphalt",["asphalt","chipseal"]],["concrete",["concrete","concrete:plates","concrete:lanes"]],["stones",["paving_stones","sett","cobblestone","bricks","unhewn_cobblestone"]],["gravel",["gravel","fine_gravel","pebblestone"]],["earth",["earth","ground","dirt","mud","sand","clay"]],["grass",["grass","grass_paver"]],["loose",["compacted","unpaved","woodchips"]]].flatMap(([e,t])=>t.map(i=>[i,e]))),Bs=new Set(["path","footway","pedestrian","steps","bridleway","cycleway"]);function Ns(e){const t=e.roadClass==="track",i=Bs.has(e.roadClass),o=t&&!e.surface&&/^grade[2-5]$/.test(e.tracktype),[l,a]=Es[Is.get(e.surface)||(o?"loose":"plain")],r=l>=3,c=e.lanes,s=!r&&!i&&!t&&Number.isInteger(c)&&c>0&&c<=12?c:0,n=e.oneway===!0?2:e.oneway===!1?1:e.paintFlow==="one-way"?2:e.paintFlow==="two-way"?1:0,f=new he(a);l===0&&!e.surface&&(t||i)&&f.setHex(t?9012346:9737101);const d=r||i||t?.12:.45,u=d<.45?f.clone().multiplyScalar(.69):new he(8948104);return{paving:f,curb:u,margin:d,info:[l,s,n,i?2:t?1:0]}}function Rs(){const e=[];return{startRoad(t,i){const o=Ns(t);return e.push({first:i,info:o.info}),o},bindRoads(t){const i=t.attributes.position.count,o=new Uint8Array(i*4);for(let l=0;l<e.length;l++){const{first:a,info:r}=e[l],c=e[l+1]?.first??i;for(let s=a;s<c;s++)o.set(r,s*4)}t.setAttribute("roadInfo",new la(o,4)),e.length=0}}}const Ts=`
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
`;function Ls(){const e={value:0},t={value:0},i={value:0},o={value:0},l=c=>{const s=new Mo({vertexColors:!0,side:St,roughness:c?.98:.8});return s.customProgramCacheKey=()=>c?"site-road-finish-v4":"site-facade-v3",s.onBeforeCompile=n=>{Object.assign(n.uniforms,{siteNight:e,siteWet:t,siteSnow:i});const f=`varying vec3 sitePos; varying vec4 siteUV;
`+(c?`varying vec4 surfaceInfo;
`:"");n.vertexShader=f+(c?`attribute vec4 roadInfo;
`:"")+`attribute vec4 street;
`+n.vertexShader.replace("#include <begin_vertex>",`
        #include <begin_vertex>
        sitePos=position;siteUV=street;
        ${c?"surfaceInfo=roadInfo;":""}`),n.fragmentShader=f+`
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
        `+(c?Ts:As)),n.fragmentShader=n.fragmentShader.replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        `+(c?"roughnessFactor=mix(.985,loose ? .94 : .79,damp);":"roughnessFactor=mix(.83,.19,siteGlass);")),c?n.fragmentShader=n.fragmentShader.replace("#include <lights_fragment_end>",`
        #include <lights_fragment_end>
        float sheen=mix(.045,loose ? .08 : .29,damp);
        reflectedLight.directSpecular*=sheen;
        reflectedLight.indirectSpecular*=sheen;
      `):(n.uniforms.siteAerial=o,n.fragmentShader=`uniform float siteAerial;
`+n.fragmentShader.replace("#include <opaque_fragment>",`
          ${Cs}
          if(siteAerial>.5){
            float grey=dot(outgoingLight,vec3(.2126,.7152,.0722));
            vec3 muted=mix(vec3(grey),outgoingLight,.18);
            outgoingLight=mix(vec3(mix(.18,.012,siteNight)),muted,.78);
          }
          #include <opaque_fragment>`))},s},a=l(!0),r=l(!1);return{road:a,wall:r,...Rs(),setAerial(c){o.value=+(c===!0)},apply(c){e.value=+!!c.night,t.value=+(c.weather==="rain"),i.value=+(c.weather==="snow")},dispose(){a.dispose(),r.dispose()}}}function Us(e,t=[]){if(!globalThis.document)return null;const i=globalThis.window?.__neoMemTier?512:1024,o=320,l=document.createElement("canvas");l.width=l.height=i;const a=l.getContext("2d");if(!a)return null;const r=new Pn(l),c=new wo({map:r,transparent:!0,depthWrite:!1,color:924456}),s=new nt(new yt(o,o),c);s.position.y=.145,s.rotation.x=-Math.PI/2,s.renderOrder=4,s.userData.siteBackdrop=!0,s.userData.__noGtao=!0;let n="",f;function d(u,p,h,m){f=[u,p,h,m];const[g,b,w]=h?.dir||[.42,.76,-.35],y=-g/Math.max(b,.26),S=-w/Math.max(b,.26),M=[y.toFixed(2),S.toFixed(2),p,u,m].join("/");if(M!==n){n=M,a.setTransform(1,0,0,1,0,0),a.clearRect(0,0,i,i),a.setTransform(i/o,0,0,i/o,i/2,i/2),a.fillStyle="white",a.globalAlpha=p?.06:u==="clear"?.35:.14,a.beginPath();for(const{pts:z,H:v,owner:x}of e){if(x?.mesh?.visible===!1)continue;const k=y*v,P=S*v;for(let j=0,_=z.length-1;j<z.length;_=j++){const[A,N]=z[_],[L,V]=z[j];(L-A)*P-(V-N)*k<=0||(a.moveTo(A,N),a.lineTo(L,V),a.lineTo(L+k,V+P),a.lineTo(A+k,N+P),a.closePath())}}a.fill();for(const{x:z,z:v,r:x,h:k,evergreen:P}of t){const j=y*k*.66,_=S*k*.66;if(!(Math.abs(z)>o/2+30||Math.abs(v)>o/2+30)){a.fillStyle="white",a.globalAlpha=.19,a.beginPath(),a.arc(z,v,.46*x,0,Math.PI*2),a.fill(),a.globalAlpha=(p?.025:u==="clear"?.117:.057)*(m==="winter"&&!P?.3:1);for(let A=0;A<5;A++){const N=A*2.4+z,L=A?.43*x:0;a.beginPath(),a.arc(z+j*(.83+.09*A)+L*Math.cos(N),v+_*(.83+.09*A)+L*Math.sin(N),x*(A?.53:.74),0,Math.PI*2),a.fill()}}}a.lineJoin="round",a.strokeStyle="white";for(const{pts:z,owner:v}of e)if(v?.mesh?.visible!==!1){a.beginPath();for(const[x,k]of z)a.lineTo(x,k);a.closePath();for(const[x,k]of[[6,.065],[3,.105],[1,.22]])a.lineWidth=x,a.globalAlpha=k,a.stroke()}r.needsUpdate=!0}}return{mesh:s,paint:d,refresh(){f&&(n="",d(...f))},dispose(){s.geometry.dispose(),c.dispose(),r.dispose()}}}function Vs(e,t,{e:i,s:o}){const l=i.dx*t.dz-i.dz*t.dx,a=Math.min(t.half,i.r*.88)*Math.abs(l),r=e.get(i.line)||[];for(const c of[-1,1]){const s=o+c*i.r/l,n=Math.min(1.5,.38*i.r);s<-n||s>t.length+n||r.push({c:t,side:c,at:s,half:a})}r.length&&e.set(i.line,r)}function Gs(e,t,i,o){if(!t?.length)return[];const{a:l,b:a,normalA:r,normalB:c,side:s,width:n}=e,f=[(l[1]-a[1])/o,(a[0]-l[0])/o],d=(y,S=f)=>y.map((M,z)=>M-s*(n/2+.15)*S[z]),u=d(l,r),p=d(a,c),[h,m]=i(u),[g,b]=i(p),w=[];for(const y of t){if(y.side!==s)continue;const{c:S,at:M,half:z}=y,v=(g-h)*S.dz-(b-m)*S.dx;if(Math.abs(v)<.76*Math.hypot(g-h,b-m)||Math.abs(v)<.01)continue;const x=((S.x-h)*S.dz-(S.z-m)*S.dx)/v,k=(h-S.x+(g-h)*x)*S.dx+(m-S.z+(b-m)*x)*S.dz;if(Math.abs(k-M)>1.6)continue;const P=x*o,j=z*o/Math.abs(v);if(P+j+1.2<0||P-j-1.2>o)continue;const _=u.map((A,N)=>A+(p[N]-A)*x);w.push({lo:P-j,hi:P+j,point:_})}return w}function Os(e,t,i){return e.roadClass!=="path"||e.width>3||e.tunnel||e.bridge?!1:i.some(({lo:o,hi:l,point:a})=>t>o-1.2&&t<l+1.2&&Pe(e,a,!1)<2.25)}function Ws(e,t){const i=[];for(const{lo:l,hi:a}of e)for(const r of[l-1.2,l,a,a+1.2])r>.001&&r<t-.001&&i.push(r);function o(l){let a=0;for(const{lo:r,hi:c}of e)a=Math.max(a,1-Math.max(r-l,l-c,0)/1.2);return a}return{rows:i,depth:o}}function fo(e,t){const i=[],o=new Map;for(const a of e){const r=a.width/2;if(!(r>=1.5))continue;let c=0;for(let s=1;s<a.points.length;s++){const[n,f]=a.points[s-1],[d,u]=a.points[s],p=Math.hypot(d-n,u-f);p<.01||(i.push({line:a,x:n,z:f,u:d,v:u,start:c,length:p,r,dx:(d-n)/p,dz:(u-f)/p,left:Math.min(n,d)-r,right:Math.max(n,d)+r,low:Math.min(f,u)-r,high:Math.max(f,u)+r}),c+=p)}}function l(a,r,c,s,n){if(a.r<3)return;const f=o.get(a.line)||[],d=a.start+Math.max(0,Math.min(r,a.length)),u=(c.r+a.r*n+.55)/s,p=Math.min(18,u);let h=d-p,m=d+p;if(t){const g=t.get(a.line)||[];g.push([h,m]),t.set(a.line,g)}if(u>18){let g=Math.max(-r,-u),b=Math.min(a.length-r,u);const w=a.dx*c.dx+a.dz*c.dz;if(Math.abs(w)>1e-8){const y=(a.x+r*a.dx-c.x)*c.dx+(a.z+r*a.dz-c.z)*c.dz,S=a.r*s+.55,M=(-S-y)/w,z=(c.length+S-y)/w,v=(-.55-y)*w,x=(c.length+.55-y)*w,k=(c.r+.55)*s;g=Math.max(g,Math.min(M,z),Math.min(v,x)-k),b=Math.min(b,Math.max(M,z),Math.max(v,x)+k)}b>g&&(h=Math.min(h,a.start+r+g),m=Math.max(m,a.start+r+b))}f.push([h,m]),o.set(a.line,f)}i.sort((a,r)=>a.left-r.left);for(let a=0;a<i.length;a++){const r=i[a];for(let c=a+1;c<i.length&&i[c].left<=r.right;c++){const s=i[c];if(r.line===s.line||r.high<s.low||r.low>s.high||r.r<3&&s.r<3||r.line.bridge===!0!=(s.line.bridge===!0))continue;const n=r.dx*s.dz-r.dz*s.dx,f=Math.abs(n);if(f<.2)continue;const d=s.x-r.x,u=s.z-r.z,p=(d*s.dz-u*s.dx)/n,h=(d*r.dz-u*r.dx)/n;if(p<-s.r||p>r.length+s.r||h<-r.r||h>s.length+r.r)continue;const m=Math.abs(r.dx*s.dx+r.dz*s.dz);l(r,p,s,f,m),l(s,h,r,f,m)}}for(const a of o.values())a.sort((r,c)=>r[0]-c[0]);return o}function Uo(e,t,i){if(!e)return[[0,1,1]];const o=[];let l=0;for(const[a,r]of e){if(a>=t+i)break;const c=Math.max(0,(a-t)/i),s=Math.min(1,(r-t)/i);s<=l||(c>l&&o.push([l,c,1]),o.at(-1)?.[2]===0?o.at(-1)[1]=s:o.push([Math.max(l,c),s,0]),l=s)}return l<1&&o.push([l,1,1]),o}function Vo(e,t){const i=[];for(let o=1;o<e.length-1;o++){const[l,a]=e[o],r=e[o-1],c=e[o+1],s=l-r[0],n=a-r[1],f=c[0]-l,d=c[1]-a,u=Math.hypot(s,n),p=Math.hypot(f,d);if(Math.min(u,p)<.01)continue;const h=1+(s*f+n*d)/(u*p);h<.5||t*Math.abs(s*d-n*f)/(u*p*h)>.45*Math.min(u,p)||(i[o]=[(n/u+d/p)/h,-(s/u+f/p)/h])}return i}const qs=new Set(["primary","secondary","tertiary"]),Xs=new Set(["minor","residential","unclassified","service"]),Go=e=>Array.isArray(e)&&Number.isFinite(e[0])&&Number.isFinite(e[1]),Qt=e=>!!e&&e!=="no"&&e!=="0",Oo=e=>Qt(e.bridge)||Qt(e.tunnel)||e.brunnel==="bridge"||e.brunnel==="tunnel"||e.location==="underground"||e.layer!=null&&Number(e.layer)!==0;function Hs(e){const t=qs.has(e.roadClass);return(t||Xs.has(e.roadClass))&&!Qt(e.ramp)&&!Qt(e.motorroad)&&!Oo(e)&&!/^grade[2-5]$/.test(e.tracktype)&&Number.isFinite(e.width)&&e.width>=3&&e.width<=40&&(e.surface==="asphalt"||t&&e.width>=6&&(!e.surface||e.surface==="paved"))}function Ks(e,t){const i=e?.points;if(![1,2,3].includes(e?.kind)||Oo(e)||!Array.isArray(i)||i.length<2||i.length>48||!i.every(Go))return;const o=i.map(t),[l,a]=o[0],[r,c]=o.at(-1),s=Math.hypot(r-l,c-a);if(!Number.isFinite(s)||s<2||s>74)return;const n=(r-l)/s,f=(c-a)/s;let d=0;for(const[u,p]of o){const h=(u-l)*n+(p-a)*f;if(h<d-.06||Math.abs((u-l)*f-(p-a)*n)>.62)return;d=h}return{x:l,z:a,dx:n,dz:f,length:s,kind:e.kind,half:e.kind===3?2.5:1.7}}function $s(e,t){const i=[];for(const o of e.roads){if(!o||!Hs(o)||!Array.isArray(o.points)||o.points.length<2)continue;if(i.length+o.points.length>6144)return[];if(!o.points.every(Go))continue;const l=o.points.map(t),a=o.width/2,r=Vo(l,a+.45),c=[];let s=0;for(let n=1;n<l.length;n++){const[f,d]=l[n-1],[u,p]=l[n],h=Math.hypot(u-f,p-d);if(!Number.isFinite(h)||h<.01)continue;const m=(u-f)/h,g=(p-d)/h,b={x:f,z:d,dx:m,dz:g,len:h,start:s,r:a,line:o,edges:c,p:r[n-1],q:r[n]};c.push(b),i.push(b),s+=h}}return i}function Ys(e,t){const i=[];for(const o of t){const l=o.dz*e.dx-o.dx*e.dz;if(Math.abs(l)<.86)continue;const a=e.x-o.x,r=e.z-o.z,c=(r*e.dx-a*e.dz)/l;if(c<-.001||c>o.len+.001)continue;const s=(r*o.dx-a*o.dz)/l,n=s*Math.abs(l),f=(e.length-s)*Math.abs(l);if(Math.min(n,f)<o.r*.48)continue;const d=o.start+Math.max(0,Math.min(c,o.len));if(i.some(m=>m.e.line===o.line&&Math.abs(m.at-d)<.01))continue;if(i.length>=4)return[];const u=o.r-.42,p=-Math.min(u,(l>0?n:f)-.12),h=Math.min(u,(l>0?f:n)-.12);h-p<2||i.push({e:o,at:d,s,lo:p,hi:h,skew:(o.dx*e.dx+o.dz*e.dz)/l})}return i.sort((o,l)=>o.s-l.s),i.some((o,l)=>l&&o.s-i[l-1].s<o.e.r+i[l-1].e.r-.1)?[]:i}function Zs(e,{e:t,at:i,lo:o,hi:l,skew:a},r,c,s){const n=Math.min(e.half,t.r*.88),f=e.kind===1?[[-n,-n+.14],[n-.14,n]]:e.kind===3?[[-n,-.16],[.16,n]]:[[-n,n]],d=e.kind===1?1:Math.max(3,Math.round((l-o)/.92)),u=(l-o)/d,p=e.kind===1?0:.245*u,h=[];let m=1/0,g=-1/0;for(let b=0;b<d;b++){const w=o+b*u+p,y=o+(b+1)*u-p,S=i+(w+y)*a*.5,M=e.kind===1?(y-w)*a*.5:0;for(const[z,v]of f){const x=S+z,k=S+v,P=x-Math.abs(M),j=k+Math.abs(M);if(m=Math.min(m,P),g=Math.max(g,j),P<0||j>t.edges.at(-1).start+t.edges.at(-1).len)return;for(const _ of t.edges){if(_.start>=j)break;if(_.start+_.len<=P)continue;if(_.dx*t.dx+_.dz*t.dz<.955||h.length>=s)return;const A=(L,V)=>{const X=Math.min(1,Math.max(0,(L-_.start)/_.len)),K=(_.p?.[0]??_.dz)*(1-X)+(_.q?.[0]??_.dz)*X,te=(_.p?.[1]??-_.dx)*(1-X)+(_.q?.[1]??-_.dx)*X;return[_.x+_.dx*_.len*X+V*K,.132,_.z+_.dz*_.len*X+V*te]},N=[A(x+M,y),A(x-M,w),A(k-M,w),A(k+M,y)];if(![0,2].some(L=>N.every(V=>V[L]>(L===0?r:c)/2+.35)||N.every(V=>V[L]<-(L===0?r:c)/2-.35)))return;h.push(N)}}}return h.length?{pieces:h,start:m,end:g}:null}function Js(e,t,i,o,l=new Map,a){if(!Array.isArray(e?.crossings)||!e.crossings.length||!e.roads?.length)return[];const r=$s(e,t);if(!r.length)return[];const c=globalThis.window?.__neoMemTier?176:416,s=[],n=new Map;let f=18e4;const d=e.crossings.slice(0,192).map(u=>Ks(u,t)).filter(Boolean);d.sort((u,p)=>p.kind-u.kind||u.x*u.x+u.z*u.z-p.x*p.x-p.z*p.z);for(const u of d){if((f-=r.length)<0||s.length>=c)break;if(!bn([u.x,u.z],[u.x+u.dx*u.length,u.z+u.dz*u.length],i/2+.35,o/2+.35))for(const p of Ys(u,r)){const h=p.e.line,m=n.get(h)||[];if((f-=p.e.edges.length*(u.kind===1?2:Math.ceil(p.e.r*2.3)*(u.kind===3?2:1)))<0)break;const g=Zs(u,p,i,o,c-s.length);!g||m.some(([b,w])=>b<g.end+.1&&w>g.start-.1)||(m.push([g.start-.1,g.end+.1]),n.set(h,m),a&&Vs(a,u,p),s.push(...g.pieces))}}for(const[u,p]of n)l.set(u,[...l.get(u)||[],...p].sort((h,m)=>h[0]-m[0]));return s}const Qs=new Set(["primary","secondary","tertiary","trunk","motorway","minor","service"]);function er(e,t,i){const o=e.points;if(e.bridge||!Qs.has(e.roadClass)||o.length<3||i.left<4)return e;const l=e.width,a=l/2;if(!(l>=3&&l<=40))return e;const r=[o[0]];let c=0;for(let s=1;s<o.length-1;s++){const n=o[s],[f,d]=n,u=f-o[s-1][0],p=d-o[s-1][1],h=o[s+1][0]-f,m=o[s+1][1]-d,g=Math.hypot(u,p),b=Math.hypot(h,m);c+=g;const w=Math.atan2(u*m-p*h,u*h+p*m),y=Math.abs(w);if(y<.045||y>1.96||Math.min(g,b)<.85){r.push(n);continue}const S=Math.tan(y/2),M=Math.min(Math.max(13,l*3.1),.43*Math.min(g,b)/S,Math.min(3.4,l*.29)/(1-Math.cos(y/2))),z=M*S,v=Math.max(3,Math.ceil(y/.063));if(M<a+3.2||v>i.left||t?.some(([A,N])=>A<c+z&&N>c-z)){r.push(n);continue}const x=u/g,k=p/g,P=Math.sign(w),j=f-x*z,_=d-k*z;r.push([j,_]);for(let A=1;A<v;A++){const N=y*A/v,L=M*Math.sin(N),V=P*M*(1-Math.cos(N));r.push([j+x*L-k*V,_+k*L+x*V])}r.push([f+z*h/b,d+z*m/b]),i.left-=v}return r.push(o.at(-1)),r.length===o.length?e:{...e,points:r}}function tr(e){const t=new Map,i=fo(e.roads,t),o={left:640},l=new Map,a=e.roads.map(c=>{const s=er(c,t.get(c),o);return s!==c&&l.set(c,s),s});if(!l.size)return{visual:e,junctions:i};const r={...e,roads:a};return e.full&&(r.full={...e.full,roads:e.full.roads.map(c=>l.get(c)||c)}),{visual:r,junctions:fo(a)}}const nr=new he(5398890),or=new he(12502728),hn=new he(3752776),Ot=.12,xt=.24,Wt=.31;function ar(e,t,i,o,l,a=nr){const r=[];for(const[u,p]of e){const h=r.at(-1);if(!h){r.push({x:u,z:p,along:0});continue}const m=u-h.x,g=p-h.z,b=Math.hypot(m,g);b<.01||(h.n=[g/b,-m/b],r.push({x:u,z:p,along:h.along+b}))}if(r.length<2)return;const c=r.at(-1).along,s=Math.min(1.5,c/3),n=[],f=[],d=t+.45;for(let u=0;u<r.length;u++){const p=r[u],h=r[u-1]?.n||p.n,m=p.n||h,g=h[0]*m[0]+h[1]*m[1];p.nx=g<-.5?m[0]:(h[0]+m[0])/(1+g),p.nz=g<-.5?m[1]:(h[1]+m[1])/(1+g),n.push([p.x-p.nx*t,p.z-p.nz*t]),f.push([p.x+p.nx*t,p.z+p.nz*t])}l.push({pts:n.concat(f.reverse()),H:xt});for(let u=1;u<r.length;u++){const p=r[u-1],h=r[u],m=h.along-p.along,g=(w,y,S,M=0,z=0)=>{const v=(w-p.along)/m,x=Math.max(0,Math.min(1,w/s,(c-w)/s));return[p.x+(h.x-p.x)*v+y*(p.nx+(h.nx-p.nx)*v),S===0?0:Ot+(S-Ot)*x,p.z+(h.z-p.z)*v+y*(p.nz+(h.nz-p.nz)*v),y,w,M,z]},b=w=>o(g(w,-d,Ot),g(w,d,Ot),g(w,d,0),g(w,-d,0),hn);u===1&&b(0),u===r.length-1&&b(c);for(const[w,y,S]of Uo(i,p.along,m)){let M=p.along+w*m;const z=p.along+y*m;for(const v of[s,c-s,z])if(!(v<=M||v>z)){o(g(M,t,xt,t,S),g(M,-t,xt,t,S),g(v,-t,xt,t,S),g(v,t,xt,t,S),a);for(const x of[-1,1]){const k=(P,j,_,A,N)=>o(g(M,P*x,j),g(v,P*x,j),g(v,_*x,A),g(M,_*x,A),N);k(t,xt,t+.12,Wt,hn),k(t+.12,Wt,d,Wt,or),k(d,Wt,d,0,hn)}M=v}}}}const Wo=new Set(["primary","secondary","tertiary"]),qo=new Set(["asphalt","paved","concrete","concrete:plates","paving_stones","sett"]),jn=e=>Array.isArray(e)&&e.length===2&&e.every(t=>Number.isFinite(t)&&Math.abs(t)<2e3),_t=e=>e!=null&&!["no","false","0"].includes(String(e));function ir(e){return e.frontage===!1?!1:(Wo.has(e.roadClass)||e.roadClass==="minor"||e.roadClass==="service")&&!_t(e.bridge)&&!_t(e.tunnel)&&!e.tracktype&&!_t(e.ramp)&&!_t(e.motorroad)&&![e.subclass,e.highway].some(t=>t==="motorway"||t==="trunk"||t?.endsWith?.("_link"))&&(!e.surface||qo.has(e.surface))&&Number.isFinite(e.width)&&e.width>=1.5&&e.width<=40}function sr(e,t){const i=t>0?e.sidewalkLeft:e.sidewalkRight;return i!=null?i==="yes":e.sidewalk==null?e.sidewalkLeft==null&&e.sidewalkRight==null?null:!1:["both","yes",t>0?"left":"right"].includes(e.sidewalk)}function rr(e){const t=[];for(const i of e.slice(0,650)){const o=i?.points;if(!Array.isArray(o)||o.length<3||o.length>128||!o.every(jn))continue;let l=0,a=0;for(const[r,c]of o)l+=r,a+=c;t.push([l/o.length,a/o.length])}return t}function lr({a:e,dx:t,dy:i,length:o},l){let a=0;for(const[r,c]of l){const s=r-e[0],n=c-e[1],f=s*t+n*i;if(f>=-30&&f<=o+30&&Math.abs(t*n-i*s)<=60&&++a>=3)return!0}return!1}function cr(e,t){const{line:i,a:o,dx:l,dy:a,length:r}=e;let c=0,s;for(const n of t){if(n.line===i||!(n.oneway||e.oneway)||Math.abs(n.dx*l+n.dy*a)<.94)continue;const f=n.a[0]-o[0],d=n.a[1]-o[1],u=f*l+d*a,p=u+n.length*(n.dx*l+n.dy*a),h=Math.max(0,Math.min(u,p)),m=Math.min(r,Math.max(u,p));if(m<=h)continue;const g=m-h<Math.min(4,.6*r,.6*n.length);if(g&&(e.explicit||n.explicit||!e.oneway||!n.oneway))continue;const b=((h+m)*.5-u)/(p-u),w=l*d-a*f+b*n.length*(l*n.dy-a*n.dx),y=(i.width+n.line.width)*.5;if(Math.abs(w)<y*.55||Math.abs(w)>y+10)continue;const S=w>0?1:2;if(g){const M=s;if(s={q:n,side:S,span:m-h},!M||M.side!==S||M.q.line!==n.line||M.q.index+1!==n.index||M.q.dx*n.dx+M.q.dy*n.dy<1-1e-8||Math.abs(n.dx*l+n.dy*a)<1-1e-8||M.span+m-h<r-1e-8)continue}c|=S}return c}function fr(e,t,i){if(!e||e.index+1!==t.index)return;const o=e.dx*t.dx+e.dy*t.dy;if(o<-1e-9)return;const l=(e.dx*t.dy-e.dy*t.dx)/(1+o),a=i*l;(o<.5?(Math.abs(i)+t.edge.width/2)*Math.abs(l):Math.abs(a))>.45*Math.min(e.length,t.length)||(e.edge.normalB=t.edge.normalA=[-(e.dy+t.dy)/(1+o),(e.dx+t.dx)/(1+o)],e.edge.b=t.edge.a=[t.edge.a[0]+t.dx*a,t.edge.a[1]+t.dy*a])}function ur(e){if(!Array.isArray(e?.roads))return[];const t=rr(Array.isArray(e.buildings)?e.buildings:[]),i=[],o=[];let l=2048;for(const r of e.roads.slice(0,130)){if(!r||!ir(r)||!Array.isArray(r.points))continue;const c=r.sidewalk!=null||r.sidewalkLeft!=null||r.sidewalkRight!=null,s=_t(r.oneway)||r.paintFlow==="one-way";for(let n=1;n<r.points.length&&l>0&&i.length<768;n++,l--){const f=r.points[n-1],d=r.points[n];if(!jn(f)||!jn(d))continue;const u=d[0]-f[0],p=d[1]-f[1],h=Math.hypot(u,p);h>=.05&&i.push({line:r,explicit:c,oneway:s,index:n,a:f,b:d,dx:u/h,dy:p/h,length:h})}}i.sort((r,c)=>Number(c.explicit)-Number(r.explicit));const a=new Map;for(const r of i){const{line:c,a:s,b:n,dx:f,dy:d,explicit:u}=r,p=c.lanes>=4&&c.width>=10&&qo.has(c.surface);if(!u&&(!Wo.has(c.roadClass)||c.width<5||!p&&!lr(r,t)))continue;const h=cr(r,i),m=c.width>=10||c.lanes>=4?2.4:2;for(const g of[1,-1]){if(h&(g>0?1:2)||sr(c,g)===!1)continue;const b=g>0?c.walkWidthLeft:c.walkWidthRight,w=Number.isFinite(b)&&b>=.8&&b<=10?b:m,y=g*(c.width*.5+w*.5+.15),S=([v,x])=>[v-d*y,x+f*y],M={a:S(s),b:S(n),width:w,owner:c,side:g},z=a.get(g);if(z?.line===c&&fr(z,{...r,edge:M},y),a.set(g,{...r,edge:M}),o.push(M),o.length===384)return o}}return o}const uo=e=>Number.isFinite(e)&&Math.abs(e)<=tt+.01,dr=e=>Array.isArray(e)&&e.length===2&&uo(e[0])&&uo(e[1]),En=(e,t)=>Array.isArray(e)&&e.length>=t&&e.length<=256&&e.every(dr),pn=e=>En(e,3)&&Math.abs(_n(e))>2,mn=(e,t)=>Array.isArray(e)?e.slice(0,t):[],en=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),An=(e,t,i)=>[e[0]+(t[0]-e[0])*i,e[1]+(t[1]-e[1])*i];function hr({latitude:e,longitude:t}={}){const i=[[0,-tt],[0,tt],[1,-tt],[1,tt]];if(Number.isFinite(e)&&Number.isFinite(t)){const o=e*Math.PI/180,l=2**14,a=2*Math.PI*6378137*Math.cos(o)/l,r=(t+180)*l/360,c=(1-Math.asinh(Math.tan(o))/Math.PI)*l/2;i.push([0,(Math.round(r)-r)*a],[1,(c-Math.round(c))*a])}return(o,l)=>i.some(([a,r])=>Math.abs(o[a]-r)<.05&&Math.abs(l[a]-r)<.05)}function Xo(e,t,i,o){const l=en(t,i);if(l<2)return!1;const a=(i[0]-t[0])/l,r=(i[1]-t[1])/l,c=d=>(d[0]-t[0])*a+(d[1]-t[1])*r,s=d=>(d[0]-t[0])*r-(d[1]-t[1])*a,n=c(e.a),f=c(e.b);return Math.min(n,f)>=-1.5&&Math.max(n,f)<=l+1.5&&Math.abs(n-f)>=.96*en(e.a,e.b)&&Math.max(Math.abs(s(e.a)),Math.abs(s(e.b)))<=o}function pr(e,t,i,o){const l=e.full?.roads||e.roads;if(!Array.isArray(l)||l.length>650||e.missing||e.gaps?.length)return;let a=4e5;for(const r of t){if(r.kind==="hedge")continue;const c=An(r.a,r.b,.5);for(const s of i){const n=s.points;if(a-=n.length,a<0)return;if(s.holes?.length||!n.some((u,p)=>{const h=n[(p+1)%n.length];return!o(u,h)&&Xo(r,u,h,8)}))continue;const f=Pe(s,c,!0);if(f<.25||f>64)continue;l.every(u=>!En(u?.points,2)||(a-=u.points.length,a<0)?!1:Pe(u,c,!1)>(Math.sqrt(f)+(u.width/2||2.5)+.5)**2)&&(r.residential=!0);break}}}function mr(e){const t=[],i=hr(e?.origin||{}),o=new Set;let l=1600;function a(n,f,d,u=!1){const p=en(n,f);if(p<.5||p>l||t.length>=160||i(n,f))return;const h=[n,f].map(m=>m.map(g=>Math.round(g*10)).join(",")).sort().join("/");o.has(h)||(o.add(h),l-=p,t.push({a:n.slice(),b:f.slice(),kind:d,...u?{residential:!0}:{}}))}e:for(const n of mn(e?.barriers,160))if(!(!["wall","fence","hedge"].includes(n?.kind)||!En(n.points,2))){for(let f=1;f<n.points.length;f++)if(a(n.points[f-1],n.points[f],n.kind),t.length>=160||l<.5)break e}if(!e?.estates?.length&&!t.length)return t;const r=mn(e.buildings,650).filter(n=>{if(!n?.residential||typeof n.sign!="string"||!n.sign.trim()||!pn(n.points))return!1;const f=n.housingFloors??n.levels;return f!=null&&(!Number.isInteger(f)||f<6||f>200)?!1:(f>=6||Number.isFinite(n.height)&&n.height>=18)&&Math.abs(_n(n.points))>=240});if(!r.length)return t;if(!e.estates?.length)return pr(e,t,r,i),t;const c=t.filter(n=>n.kind!=="hedge");let s=5e5;for(const n of mn(e.estates,20)){if(!pn(n?.points)||n.kind&&!["estate","residential"].includes(n.kind))continue;const{points:f,holes:d=[]}=n;if(!Array.isArray(d)||d.length>16||!d.every(pn))continue;const u=d.reduce((h,m)=>h+m.length,f.length),p=h=>(s-=u,s>=0&&Pe(n,h,!0)===0);if(!r.some(h=>h.points.every(p))){if(s<0)break;continue}for(let h=0;h<f.length;h++){const m=f[h],g=f[(h+1)%f.length],b=en(m,g);if(i(m,g))continue;for(const x of c)!x.residential&&Xo(x,m,g,1.5)&&(x.residential=!0);if(b<6||t.length>=160||l<.5)continue;const w=(g[0]-m[0])/b,y=(g[1]-m[1])/b,S=x=>(x[0]-m[0])*w+(x[1]-m[1])*y,M=x=>Math.abs((x[0]-m[0])*y-(x[1]-m[1])*w)<1.5;if(t.some(x=>M(x.a)&&M(x.b)&&Math.min(S(x.a),S(x.b))<b&&Math.max(S(x.a),S(x.b))>0))continue;const z=Math.ceil(b/32),v=Math.min(3,b*.2)/b;for(let x=0;x<z&&(a(An(m,g,x/z+v),An(m,g,(x+1)/z-v),"hedge",!0),!(t.length>=160||l<.5));x++);}}return t}function gr(e,t,i,o,l=[0,0],a){const r=ur(e),c=mr(e),s=[];if(!r.length&&!c.length)return s;const n=(M,z)=>M&&M[0]*M[0]+M[1]*M[1]>4/3?Math.hypot(...M)*(z/2+.15):0,f=r.reduce((M,z)=>Math.max(M,z.width*.5+.75,n(z.normalA,z.width),n(z.normalB,z.width)),2),d=new Map,u=M=>Math.floor(M/14),p=e.full||e;let h=42e3,m=12e5;function g(M,z,v=!1,x=!1){const k=M.points;if(!k?.length)return;let P=1/0,j=1/0,_=-1/0,A=-1/0;for(const[V,X]of k)P=Math.min(P,V),_=Math.max(_,V),j=Math.min(j,X),A=Math.max(A,X);const N=z+f,L={row:M,r:z,closed:v,gate:x,cost:k.length+(M.holes||[]).reduce((V,X)=>V+X.length,0)};for(let V=u(P-N);V<=u(_+N);V++)for(let X=u(j-N);X<=u(A+N);X++){if(--h<0)return;const K=V*100+X;d.has(K)||d.set(K,[]),d.get(K).push(L)}}for(const M of p.roads||[])M.bridge||g(M,Math.min(20,M.width/2||2.5)+.33);for(const M of p.buildings||[])g(M,.32,!0);for(const M of e.extra||[])g(M,.32,!0);for(const M of p.land||[])["water","beach"].includes(M.kind)&&g(M,.3,!0);for(const M of e.gates||[])g({points:[M]},2.5,!1,!0);const b=new Set;for(const M of e.roads||[])!M.bridge&&Pe(M,l,!1)<(M.width/2)**2&&b.add(M);const w=(M,z,v,x,k)=>{const[P,j]=t(M);if(Math.max(Math.abs(M[0]),Math.abs(M[1]))+z>tt||Fn(e,M)||!b.has(v)&&Math.abs(P)<i/2+z+1&&Math.abs(j)<o/2+z+1)return!1;for(const{row:_,r:A,closed:N,gate:L,cost:V}of d.get(u(M[0])*100+u(M[1]))||[]){if(_===v||L&&v)continue;if((m-=V)<0||(L?(_.points[0][0]-M[0])**2+(_.points[0][1]-M[1])**2:Pe(_,M,N))<(A+z)**2&&!(k.length&&Os(_,x,k)))return!1}return!0};let y=9e3;function S(M){const{a:z,b:v,owner:x,kind:k="walk",residential:P,side:j,normalA:_,normalB:A}=M,N=M.width??(k==="hedge"?.76:P?.5:.24),L=v[0]-z[0],V=v[1]-z[1],X=Math.hypot(L,V);if(!(X>.05))return;const K=Math.ceil(X/1.25),te=D=>[z[0]+L*D/K,z[1]+V*D/K],Z=x?Gs(M,a?.get(x),t,X):[],ae=Math.hypot(N/2,X/(2*K)),R=n(_,N),Y=n(A,N),E=R&&!w(z,R,x,0,Z),H=Y&&!w(v,Y,x,X,Z);let ee=-1;for(let D=0;D<=K;D++){if(--y<0||m<0||h<0||s.length>=420)return;if(D<K&&!(D===0&&E)&&!(D===K-1&&H)&&w(te(D+.5),ae,x,(D+.5)*X/K,Z))ee<0&&(ee=D);else if(ee>=0){if((D-ee)*X/K>=Math.min(X,k==="walk"?1.6:.8)){const U={a:te(ee),b:te(D),kind:k,width:N,residential:P,side:j,dropA:ee>0,dropB:D<K,normalA:ee===0?_:null,normalB:D===K?A:null},O=ee*X/K;if(Z.length&&(U.bands=Z.filter(C=>C.hi+1.2>O&&C.lo-1.2<D*X/K).map(C=>({lo:C.lo-O,hi:C.hi-O}))),k==="walk"&&(U.normalA||U.normalB)){const C=I=>I?(L*I[0]+V*I[1])/X:0,B=j*(C(U.normalB)-C(U.normalA)),G=(D-ee)*X/K;G+Math.min((-N/2-.15)*B,N/2*B)>.001?s.push(U):B<0&&U.dropA!==U.dropB&&!U.bands?.length&&(U.backLimit=(G-.02)/-B,s.push(U))}else s.push(U)}ee=-1}}}for(const M of r)S(M);for(const{a:M,b:z,width:v}of s)g({points:[M,z]},v/2);for(const M of c)S(M);return s}const xr=`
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
`;function vr(){const e=new bt({side:St}),t={value:0},i={value:0};return e.customProgramCacheKey=()=>"site-street-edge-3",e.userData.weather=o=>{t.value=+(o==="rain"),i.value=+(o==="snow")},e.onBeforeCompile=o=>{Object.assign(o.uniforms,{edgeRain:t,edgeSnow:i}),o.vertexShader=`attribute vec4 edge; varying vec4 edgeUV; varying vec3 edgePos;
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
`+xr)},e}function br(e,t,i){if(!e.length)return null;const o=[],l=[];let a=0,r=0;function c(u,p,h){for(const m of[u,p,h])o.push(m[0],m[1],m[2]),l.push(m[3],m[4],m[5],m[6])}function s(u,p,h,m){c(u,p,h),c(h,m,u)}const n=t([0,0]);for(const{a:u,b:p,width:h,kind:m,residential:g,dropA:b,dropB:w,side:y,normalA:S,normalB:M,bands:z,backLimit:v}of e){let ae=function(D,U,O,C,B,G){const I=ne=>[[-O,C],[-O,B],[O,B],[O,C]].map(([W,se])=>{const ce=Z(ne,W,se);return ce[6]=G,ce}),q=I(D),Q=I(U);for(let ne=0;ne<4;ne++){const W=(ne+1)%4;s(q[ne],q[W],Q[W],Q[ne])}s(...q),s(...Q.reverse())},ee=function(D){V?V!==2&&s(...D):(s(D[0],D[1],D[3],D[6]),c(D[1],D[2],D[3]),s(D[3],D[4],D[5],D[6]))};const[x,k]=t(u),[P,j]=t(p),_=Math.hypot(P-x,j-k),A=(P-x)/_,N=(j-k)/_,L=h*.5,V={walk:0,wall:1,fence:2,hedge:3}[m],X=D=>{if(!D)return[-N,A];const U=t(D);return[U[0]-n[0],U[1]-n[1]]},K=X(S),te=X(M),Z=(D,U,O)=>{const C=D/_,B=K[0]*(1-C)+te[0]*C,G=K[1]*(1-C)+te[1]*C;return[x+A*D+B*U,O,k+N*D+G*U,D,V?O:U*y,L,V]};if(V?r+=_:a+=_,g){const D=m==="hedge",U=D?.41:m==="wall"?1.44:1.03;if(ae(0,_,D?.33:.135,0,U,4),ae(0,_,D?.37:.175,U,U+.085,6),!D){const O=Math.max(1,Math.round((_-.5)/4.2));for(let C=0;C<=O;C++){const B=.25+(_-.5)*C/O;if(C&&_<1.05)break;ae(B-.206,B+.206,.206,0,U+.24,5),ae(B-.245,B+.245,.245,U+.24,U+.34,6)}continue}}const R=z?.length?Ws(z,_):null,Y=D=>{const U=m==="hedge",O=m==="fence",C=Math.min(1,b?D:1,w?_-D:1);if(!V){const Q=R?.depth(D)??0,ne=v??L,W=Math.min(C,1-Q),se=.126+.144*W,ce=[Z(D,(-L-.15)*y,.06),Z(D,(-L-.15)*y,se-.022),Z(D,(-L-.127)*y,se),Z(D,(-L-.025)*y,se),Z(D,-L*y,.126+.124*W),Z(D,ne*y,.126+.124*C),Z(D,ne*y,.06)];if(Q)for(const fe of ce)fe[6]=-Q;return ce}const B=U?.94+.055*Math.sin((x+k+D)*1.7):1.31,G=U?L*(.81+.07*Math.sin(x+3*D+k)):L;if(O)return[Z(D,0,0),Z(D,0,B)];const I=g?.495:0,q=g?.294:L;return[Z(D,-q,I),Z(D,-G,B),Z(D,G,B),Z(D,q,I)]},E=[0];if(m==="hedge")for(let D=1.6;D<_-.25;D+=1.6)E.push(D);if(!V){const D=Math.min(1,_/2);b&&E.push(D),w&&_-D>E.at(-1)&&E.push(_-D)}if(R){E.push(...R.rows),E.sort((D,U)=>D-U);for(let D=E.length-1;D>0;D--)E[D]-E[D-1]<.001&&E.splice(D,1)}E.push(_);let H=Y(0);S||ee(H);for(const D of E.slice(1)){const U=Y(D);for(let O=1;O<U.length;O++)s(H[O-1],H[O],U[O],U[O-1]);H=U}M||ee(H)}const f=new st;f.setAttribute("position",new Le(o,3)),f.setAttribute("edge",new Le(l,4)),i?Sn(f,i):f.computeVertexNormals();const d=new nt(f,vr());return d.name="지도 보도와 단지 경계",Object.assign(d.userData,{siteBackdrop:!0,__noGtao:!0,walkMetres:a,boundaryMetres:r}),d.receiveShadow=!0,d}const qt=new he(6640192),ho=[6454582,8426309,5467701,6193214,3628611].map(e=>new he(e)),gn=2*Math.PI,po=()=>({pos:[],rgb:[],norm:[],uv:[],index:[],shadows:[]});function yr(e,t,i,o,l,a,r,c=0){const{pos:s,rgb:n,norm:f,uv:d,index:u}=e;let p=1021+((l+187009)%174659+174659)%174659;const h=()=>(p=p*16807%2147483647)/2147483647;h(),h(),h();const m=Math.floor(h()*ho.length),g=ho[m],b=m===4&&h()>.32,w=o*(b?3.56:2.83+.85*h()),y=a+gn*h();e.shadows.push({x:t,z:i,r:o,h:w,evergreen:b});function S(v,x,k,P,j,_,A,N,L,V,X){return s.push(t+v,c+x,i+k),f.push(P,j,_),n.push(A.r*N,A.g*N,A.b*N),d.push(L,V,X),s.length/3-1}function M(v){u.push(v,v+1,v+2,v+2,v+3,v)}const z=s.length/3;for(let v=0;v<6;v++){const x=y+v*gn/6,k=Math.cos(x),P=Math.sin(x);S(.074*o*k,0,.074*o*P,k,0,P,qt,.58,v,0,-1),S(.022*o*k,w*.69,.022*o*P,k,0,P,qt,.93,v,w*.69,-1);const j=z+v*2,_=z+(v+1)%6*2;u.push(j,j+1,_,j+1,_+1,_)}for(let v=0;v<10;v++){const x=y+2.39996*v,k=Math.cos(x),P=Math.sin(x),j=v/9,_=w*(.245+.21*j),A=b?.72*(1-j)+.075:.72*(1-j)+.13*h(),N=o*Math.sqrt(1-A*A)*(b?.66:.92),L=w*(.7+.31*j+.19*(h()-.5)),V=o*A;if(v<5){const te=s.length/3;for(let Z=0;Z<3;Z++){const ae=x+gn*Z/3,R=Math.cos(ae),Y=Math.sin(ae);S(o*.044*R,_,o*.044*Y,R,0,Y,qt,.74,Z,_,-1)}S(k*V*.74,_+(L-_)*.74,P*V*.74,k,0,P,qt,.78,1,L,-1),u.push(te,te+1,te+3,te+1,te+2,te+3,te+2,te,te+3)}const X=Math.floor(h()*4),K=(r?.79:1)*(.69+.41*h());M(s.length/3);for(const[te,Z]of[[-1,0],[1,0],[1,1],[-1,1]]){const ae=k*V*Z-P*N*te,R=P*V*Z+k*N*te,Y=(X%2+.5+.496*te)*.5,E=(Math.floor(X/2)+.004+.992*Z)*.5;S(ae,_+(L-_)*Z,R,k*.87-P*te,-.19+Z,P*.87+k*te,g,K*(.27+.89*Z+.19*j),Y,E,b?1:0)}}}function mo(e,t,i,o){if(!i.pos.length)return;const l=new st;for(const[s,n]of Object.entries({position:i.pos,normal:i.norm,color:i.rgb,spray:i.uv}))l.setAttribute(s,new Le(n,3));l.setIndex(i.index);const a=new bt({side:St,vertexColors:!0}),r=Po();a.addEventListener("dispose",()=>r.dispose()),a.customProgramCacheKey=()=>"map-tree-sprays-v1",a.onBeforeCompile=s=>{s.uniforms.seasonTint={value:o},s.uniforms.sprays={value:r},s.uniforms.leafSeason=e.userData.leafSeason,s.vertexShader=`attribute vec3 spray; varying vec3 sprig;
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
      if(sprig.z>-.5)normal*=faceDirection;`)};const c=new nt(l,a);c.name=t,c.receiveShadow=!0,c.userData.siteBackdrop=c.userData.__noGtao=!0,(e.userData.treeShadows??=[]).push(...i.shadows),e.add(c)}const at=.06,go={beach:14468510,estate:11906979,field:12103288,water:6525854,grass:9611372,park:8560228,wood:5206350},wr={beach:at+.001,estate:at-.02,field:at-.002,grass:at,park:at+.002,wood:at+.004,water:at+.006};function tn([e,t],i){let o=!1;for(let l=0,a=i.length-1;l<i.length;a=l++){const[r,c]=i[a],[s,n]=i[l];c>t!=n>t&&e<r+(s-r)*(t-c)/(n-c)&&(o=!o)}return o}function vt([e,t],i,o,l=!0){for(let a=l?0:1,r=l?i.length-1:0;a<i.length;r=a++){const[c,s]=i[r],n=i[a][0]-c,f=i[a][1]-s,d=Math.max(0,Math.min(1,((e-c)*n+(t-s)*f)/(n*n+f*f||1)));if((e-c-n*d)**2+(t-s-f*d)**2<o*o)return!0}return!1}function xn(e,{points:t,holes:i},o){return vt(e,t,o)||tn(e,t)&&!i?.some(l=>l?.length>=3&&tn(e,l)&&!vt(e,l,o))}function vn(e,t,i,o,l,a){if(!i.length)return;const r=new st;r.setAttribute("position",new Le(i,3)),r.setAttribute("color",new Le(o,3)),r.computeVertexNormals();const c=new Mo({vertexColors:!0,roughness:l,side:St}),s=new nt(r,c);s.name=t,s.userData.siteBackdrop=s.userData.__noGtao=!0,s.receiveShadow=!0,e.add(s)}function Mr(e){const t=e.filter(l=>l.kind==="park"&&l.points?.length);if(t.length<2||t.length>32)return t;const i=t.map(l=>Nt(l,a=>a,2048)?.rings).filter(Boolean);if(i.length<2||i.flat(2).length>4096)return t;const o=l=>Math.round(l*1e6)/1e6;try{return ko.union(...i.map(l=>l.map(a=>a.map(([r,c])=>[o(r),o(c)])))).map(([l,...a])=>({kind:"park",points:l,holes:a}))}catch{return t}}function kr(e,t,i,o){const{rings:l}=e;if(!Dn(l[0],i,o,l.slice(1)))return[e];if(t!=="ocean"&&t!=="beach"&&t!=="park"&&t!=="field"&&t!=="wood"&&t!=="estate")return[];const a=i/2+.4,r=o/2+.4;try{return ko.difference(l,[[[-a,-r],[a,-r],[a,r],[-a,r]]]).map(([s,...n])=>Nt({points:s,holes:n},f=>f,2048)).filter(Boolean)}catch{return[]}}const it=e=>{const t=Math.sin(e*23.121)*43151.341;return t-Math.floor(t)};function*Sr(e,t){const i=e.points.map(c=>c[0]),o=e.points.map(c=>c[1]),l=Math.max(...i),a=Math.max(...o),r=[];for(let c=Math.floor(Math.min(...i)/9)*9;c<=l;c+=9)for(let s=Math.floor(Math.min(...o)/9)*9;s<=a;s+=9){const n=c*487+s,f=[c+it(n)*4-2,s+it(n+1)*4-2];e.kind==="park"||e.kind==="wood"||e.kind==="estate"?r.push({seed:n,p:f,d:(f[0]-t[0])**2+(f[1]-t[1])**2}):yield{seed:n,p:f}}if(e.kind==="wood")yield*r.sort((c,s)=>it(c.seed+31)-it(s.seed+31));else if(e.kind==="estate"){for(const c of r)c.rank=Math.sqrt(c.d)+it(c.seed+15)*83;yield*r.sort((c,s)=>c.rank-s.rank)}else yield*r.sort((c,s)=>c.d-s.d)}function zr({data:e,edges:t=[],bearing:i=0,offset:o=[0,0],w:l,d:a,shore:r,level:c,continuous:s=!1}){const n=new Et;if(n.name="현장 수면·녹지",n.userData.siteBackdrop=!0,!e?.land?.length&&!e?.estates?.length)return n;const f=E=>wt(E,i,o),d=[],u=[],p=[],h=[],m=[],g=[],b=[],w=[],y=[],S=[],M=i*Math.PI/180,z=Math.cos(M),v=Math.sin(M),x=[],k=(e.full?.land||e.land||[]).filter(E=>E.kind==="water"&&E.points?.length),P=Mr(e.land||[]).sort((E,H)=>Pe(E,o,!0)-Pe(H,o,!0)),j=(e.estates||[]).filter(E=>E.points.length<=512).sort((E,H)=>Pe(E,o,!0)-Pe(H,o,!0)).slice(0,20).map(E=>({...E,kind:"estate"}));for(const E of[...P,...(e.land||[]).filter(H=>H.kind!=="park"),...j]){if(r&&E.kind==="beach"||!Object.hasOwn(go,E.kind)||!E.points?.length)continue;const H=Nt(E,f,2048);if(!H)continue;const ee=E.kind==="water"&&E.ocean===!0,D=kr(H,ee?"ocean":E.kind,l,a);if(ee&&g.push(E),s&&E.kind==="wood"&&e.coverGrid?.some(B=>E.points.every(([G,I])=>G>=B.west-.01&&G<=B.east+.01&&I>=B.south-.01&&I<=B.north+.01))){D.length&&x.push(E);continue}if(!D.length)continue;const U=E.kind==="water",O=new he(go[E.kind]),C=wr[E.kind];for(const{rings:B,faces:G}of D){const I=B.flat();for(const[q,Q,ne]of G)for(const W of[q,ne,Q]){const[se,ce]=I[W];if(ee){h.push(se,C,ce),m.push(o[0]-z*se-v*ce,o[1]+v*se-z*ce);continue}if(E.kind==="beach"){u.push(se,C,ce),p.push(O.r,O.g,O.b);continue}U||d.push(o[0]-z*se-v*ce,o[1]+v*se-z*ce,E.kind==="estate"?-1:E.kind==="field"?2:E.kind==="wood"?1:0),(U?y:b).push(se,C,ce),(U?S:w).push(O.r,O.g,O.b)}}(E.kind==="wood"||E.kind==="park"||E.kind==="estate")&&x.push(E)}const _=()=>{vn(n,"지도 녹지",b,w,.96);const E=n.getObjectByName("지도 녹지");return E&&E.geometry.setAttribute("cover",new Le(d,3)),as(n,E)};if(vn(n,"지도 수면",y,S,.34),u.length){vn(n,"지도 해변",u,p,1);const E=n.children.at(-1).material;E.onBeforeCompile=H=>{H.vertexShader=`varying vec2 sandPoint;
`+H.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
sandPoint=position.xz;`),H.fragmentShader=`varying vec2 sandPoint;
`+H.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          float ripple=.04*sin(dot(sandPoint,vec2(.31,.55))+1.2*sin(sandPoint.y*.46));
          float grain=.05*sin(sandPoint.y*4.6+sin(sandPoint.x*2.7))*(1.-smoothstep(.05,.5,fwidth(sandPoint.x)));
          diffuseColor.rgb*=.99+ripple+grain;`)}}if(h.length){const E=new st;E.setAttribute("position",new Le(h,3)),E.setAttribute("uv",new Le(m,2));const H=new nt(E,Aa(n,g,r));H.name="지도 바다 · 해안선",H.userData.siteBackdrop=H.userData.__noGtao=!0,n.add(H)}if(!x.length)return _(),n;const A=new Set,N=po(),L=po(),V=e.full||e,X=t.map(E=>({points:[E.a,E.b],radius:E.width/2})),K=(e.buildings||[]).filter(E=>E.residential&&E.sign&&E.height>=18),te=[...V.buildings||[],...e.extra||[]],Z=(V.land||[]).filter(E=>E.points?.length);let ae=0,R=x.filter(E=>E.kind==="wood").length;for(const E of x){const H=E.kind==="estate",ee=E.kind==="park",D=ee?48:96;let U=D;if(E.kind==="wood"&&(U=A.size+Math.ceil((D-A.size)/R),R--),!(A.size>=U))for(const{p:O,seed:C}of Sr(E,o)){if(A.size>=U)break;const B=ee?1.68+it(C+2)*1.2:H?1.72+it(C+2)*1.28:1.8+it(C+2)*1.55;if(H){if(ae>=48)break;if(!K.some(q=>{const Q=Pe(q,O,!0);return Q>16&&Q<361})||Z.some(q=>xn(O,q,B)))continue}if(A.has(C)||!tn(O,E.points)||vt(O,E.points,B)||E.holes?.some(q=>tn(O,q)||vt(O,q,B))||k.some(q=>xn(O,q,B))||te.some(q=>xn(O,q,B))||X.some(q=>vt(O,q.points,q.radius+(H?B:.4),!1))||V.roads?.some(q=>vt(O,q.points,B+(q.width||5)/2+.5,!1)))continue;const[G,I]=f(O);if(!(Math.abs(G)<l/2+B+1&&Math.abs(I)<a/2+B+1)){if(A.add(C),H){ae++;const[q,Q]=O,ne=(W,se)=>{const ce=q+se*B*Math.cos(W),fe=Q+se*B*Math.sin(W),[ke,_e]=f([ce,fe]);b.push(ke,at-.008,_e),w.push(.14,.21,.075),d.push(ce,fe,-2-se)};for(let W=0;W<10;W++)ne(0,0),ne((W+1)*Math.PI/5,1),ne(W*Math.PI/5,1)}yr(ee||s&&!H?N:L,G,I,B,C,i*Math.PI/180,E.kind==="wood",c?.(G,I)??0)}}}const Y=_();return mo(n,"공원 조경 · 위치 추정",N,Y),mo(n,"수림 표현 · 위치 추정",L,Y),n}function jr({data:e,bearing:t=180,offset:i=[0,0],w:o,d:l,terrain:a,connected:r=!1,wake:c}){const s=hs({terrain:a,data:e,bearing:t,offset:i,w:o,d:l,connected:r}),n=new Et;n.name="현장 주변 · 지도 윤곽",n.userData.siteBackdrop=!0,n.position.set(o/2,0,l/2),n.scale.x=-1;const f=t*Math.PI/180,d=Math.cos(f),u=Math.sin(f),p=C=>wt(C,t,i),h=Ls(),m=[],g=Ms(c);let b=!1;const w=s?.connected?Ca(e,a):null,{visual:y,junctions:S}=tr(e),M=new Map,z=Js(y,p,o,l,S,M),v=gr(y,p,o,l,i,M),x=zr({data:y,edges:v,bearing:t,offset:i,w:o,d:l,shore:w,level:s,continuous:!!s?.connected});if(n.add(x),s)for(const C of x.children)(C.name==="지도 녹지"||C.name==="지도 해변")&&Sn(C.geometry,s);const k=new Map,P=[],j=new Map;function _(C){return k.has(C)||k.set(C,{pos:[],rgb:[],attr:[]}),k.get(C)}function A(C,B,G,I,q){for(const Q of[B,G,I])C.pos.push(Q[0],Q[1],Q[2]),C.attr.push(Q[3]||0,Q[4]||0,Q[5]||0,Q[6]||0);for(let Q=0;Q<3;Q++)C.rgb.push(q.r,q.g,q.b)}function N(C,B,G,I,q,Q){A(C,B,G,I,Q),A(C,I,q,B,Q)}let L=Ps,V=0,X=0,K=0,te=0,Z=0;const ae=e.extra?[...e.buildings,...e.extra]:e.buildings,R=s?.connected?e.distantBuildings:null;let Y=0;for(let C=0;C<ae.length+(R?.length||0);C++){const B=C>=ae.length,G=B?R[C-ae.length]:ae[C],I=Nt(G,p);if(!I)continue;const{rings:q,faces:Q}=I;if(Dn(q[0],o,l,q.slice(1))){!B&&!G.size&&K++;continue}const ne=q[0].reduce(([de,be],[we,Me])=>[de+we,be+Me],[0,0]),W=Math.min(B?650:400,Math.max(2,Number(G.height)||7)),se=_(B?"skyline":Math.round(Math.atan2(ne[0],ne[1])*12/Math.PI)),ce=s?s(ne[0]/q[0].length,ne[1]/q[0].length):0,fe={mesh:{visible:!0},start:se.pos.length/3,rings:q,H:W+ce,base:ce};(se.parts??=[]).push(fe),B||j.set(G,fe);const{kind:ke,seed:_e,pitch:Ue,levels:me,ux:Ze,uy:Ve,shell:Ge,roof:Fe,accent:dt,design:pe,hall:ze}=js(G.points,W,G),Ne=new he(Ge),je=new he(Fe),Ae=Ne.clone().multiplyScalar(.68),De=q.flat(),ge=-Ze*d+Ve*u,Oe=-Ze*u-Ve*d,Ke=de=>{const[be,we]=De[de],Me=be-De[0][0],Se=we-De[0][1];return[be,W,we,(Me*ge+Se*Oe)/(ke===4?.72:3.6),(-Me*Oe+Se*ge)/5,ke===4?-2:-1,_e]};for(const[de,be,we]of Q)A(se,Ke(de),Ke(we),Ke(be),je);const ot=!B&&G.residential&&W>=18&&q.length===1&&L>0&&Ds({ring:q[0],H:W,U:ge,V:Oe,shell:Ne,roof:je,quad:(...de)=>N(se,...de),budget:L});if(ot&&(L-=ot.quads),!B)for(const de of q)m.push({pts:de,H:W,owner:fe});const rt=!B&&G.sign?ws(q[0],ge,Oe):null;for(const de of q)for(let be=0,we=de.length-1;be<de.length;we=be++){const[Me,Se]=de[we],[Ee,Ie]=[de[be][0]-Me,de[be][1]-Se],xe=Math.hypot(Ee,Ie);if(xe<1e-6)continue;const T=ze>0&&!B&&me===1&&de===q[0]&&Ee*ge+Ie*Oe<-.8*ze,$=T?2*Math.floor(xe/Ue/2)+1:Math.max(1,Math.round(xe/Ue)),J=T?6+Math.min(.86,4.2/(W-.23)):ke+.1+.8*((_e+(be+1)*.61803398875)%1),ue=(le,re,Be)=>[Me+le*Ee,re,Se+le*Ie,le*$-(T?($-1)/2:0),re*me/(B?W:W-.23),Be,_e],ie=(le,re,Be,Je)=>N(se,ue(0,le,Je),ue(1,le,Je),ue(1,re,Je),ue(0,re,Je),Be);if(!B&&(G.levels||G.sign&&W>=18)&&de===q[0]){const le=new he(dt??7049602),re=new he(10197902),Be=Jt(xe);if(Be<16&&(!G.housingFloors||Math.abs(Ee*ge+Ie*Oe)<xe*.4)){ie(0,3,re,0),ie(3,W-.23,Ne,0),rt?.has(be)&&g.add(n,fe,G.sign,Me,Se,Ee,Ie,W,pe);const Re=(Te,qe)=>[Me+Te*Ee-Ie*.04/xe,qe,Se+Te*Ie+Ee*.04/xe],ye=pe?.stripe??.24,We=W*(pe?.rise??1)-.23,Qe=(Te,qe,jt,$e,ht)=>N(se,Re(Te,jt),Re(qe,jt),Re(qe,$e),Re(Te,$e),ht);Qe(.025,ye,3,We,le),pe&&(Qe(ye+.01,ye+.027,3,W-.23,Ae),Qe(.86,.98,3,Math.min(.39*W,15),le),.13*W>3&&Qe(ye+.027,.86,3,Math.min(.13*W,5.5),re))}else if(Be<6)ie(0,W-.23,Ne,xe>=2.1?J:0);else{const Re=Math.max(1,Math.round((xe+1e-9)/12)),ye=(We,Qe,Te,qe)=>[Me+We*Ee-Te*Ie/xe,Qe,Se+We*Ie+Te*Ee/xe,We*Re*3,Qe*me/(W-.23),qe,_e];for(let We=0;We<Re;We++){const Qe=We/Re,Te=(We+1/3)/Re,qe=(We+1)/Re,jt=($e,ht,In,Bn,Ho,Rt)=>N(se,ye($e,In,ht,Rt),ye(Bn,In,ht,Rt),ye(Bn,W-.23,ht,Rt),ye($e,W-.23,ht,Rt),Ho);jt(Qe,0,0,Te,le,J),jt(Te,.57,0,qe,Ne,J);for(const $e of[Te,qe])N(se,ye($e,0,0,0),ye($e,0,.57,0),ye($e,W-.23,.57,0),ye($e,W-.23,0,0),Ae);N(se,ye(Te,W-.23,0,0),ye(qe,W-.23,0,0),ye(qe,W-.23,.57,0),ye(Te,W-.23,.57,0),je)}}}else{const le=G.residential&&W>=18&&Jt(xe)<=16&&Math.abs(Ee*ge+Ie*Oe)<.2*xe;ie(0,B?W:W-.23,Ne,!le&&xe>2&&(W>=3.5||ze>0&&!B)?J:0)}B||(ot?ie(W-.23,W+ot.rise,Ne,0):ie(W-.23,W,Ae,0))}if(s){for(let de=fe.start*3+1;de<se.pos.length;de+=3)se.pos[de]+=ce;for(const de of q)for(let be=0;be<de.length;be++){const[we,Me]=de.at(be-1),[Se,Ee]=de[be],Ie=Math.ceil(Math.hypot(Se-we,Ee-Me)/(B?16:6));let xe=we,T=Me;for(let $=1;$<=Ie;$++){const J=$/Ie,ue=we+(Se-we)*J,ie=Me+(Ee-Me)*J,le=ps(s,xe,T,ue,ie)-.2;le<ce-.2&&N(se,[xe,le,T],[ue,le,ie],[ue,ce,ie],[xe,ce,T],Ae),xe=ue,T=ie}}}fe.end=se.pos.length/3,B?Y++:G.size?X++:V++}const E=_("roads");for(let C=0;C<e.roads.length;C++){const B=y.roads[C],{paving:G,curb:I,margin:q}=h.startRoad(B,E.pos.length/3),Q=B.points.map(p),ne=Math.max(.75,Math.min(20,B.width/2||2.5));if(B.bridge===!0){Q.some((fe,ke)=>ke&&bn(Q[ke-1],fe,o/2+ne,l/2+ne))&&Z++,ar(Q,ne,S.get(B),(...fe)=>N(E,...fe),m,G);continue}const W=Vo(Q,ne+q),se=B===e.roads[C]?Q:e.roads[C].points.map(p);se.some((fe,ke)=>ke&&bn(se[ke-1],fe,o/2+ne,l/2+ne))&&te++;let ce=0;for(let fe=1;fe<Q.length;fe++){const[ke,_e]=Q[fe-1],[Ue,me]=Q[fe],Ze=Ue-ke,Ve=me-_e,Ge=Math.hypot(Ze,Ve);if(Ge<.01)continue;const Fe=(pe,ze,Ne,je=0,Ae=0)=>{const De=W[fe-1],ge=W[fe],Oe=Ve/Ge,Ke=-Ze/Ge;return[ke+Ze*pe+ze*((De?.[0]??Oe)*(1-pe)+(ge?.[0]??Oe)*pe),Ne,_e+Ve*pe+ze*((De?.[1]??Ke)*(1-pe)+(ge?.[1]??Ke)*pe),ze,ce+Ge*pe,je,Ae]},dt=B.roadClass==="path"?.106:.12;for(const[pe,ze,Ne]of[[ne+q,.087,I],[ne,dt,G]]){const je=pe===ne?ne:0;for(const[Ae,De,ge]of je?Uo(S.get(B),ce,Ge):[[0,1,0]])N(E,Fe(Ae,pe,ze,je,ge),Fe(Ae,-pe,ze,je,ge),Fe(De,-pe,ze,je,ge),Fe(De,pe,ze,je,ge),Ne);for(const Ae of fe===1?[0,1]:[1]){if(W[fe-1+Ae])continue;const De=ge=>[ke+Ze*Ae+pe*Math.cos(ge*Math.PI/6),ze-.009,_e+Ve*Ae+pe*Math.sin(ge*Math.PI/6)];for(let ge=0;ge<12;ge++)A(E,Fe(Ae,0,ze-.009),De(ge),De(ge+1),Ne)}}ce+=Ge}}if(z.length){h.startRoad({surface:"asphalt"},E.pos.length/3);const C=new he(15329503);for(const[B,G,I,q]of z)N(E,B,G,I,q,C)}for(const[C,B]of k){if(!B.pos.length)continue;const G=new st;G.setAttribute("position",new Le(B.pos,3)),G.setAttribute("color",new Le(B.rgb,3)),G.computeVertexNormals(),G.setAttribute("street",new Le(B.attr,4)),C==="roads"&&(h.bindRoads(G),s&&Sn(G,s));const I=new nt(G,C==="roads"?h.road:h.wall);I.userData.siteBackdrop=!0,I.userData.__noGtao=!0,I.receiveShadow=!0,n.add(I),B.mesh=I,C==="skyline"&&(I.name="원경 건물"),C!=="roads"&&P.push({mesh:I,parts:B.parts,far:C==="skyline",outside:!1})}const H=br(v,p,s);H&&n.add(H);const ee=[[0,0],[-o/2,-l/2],[o/2,-l/2],[-o/2,l/2],[o/2,l/2]],D=tt-Math.max(Math.abs(i[0]),Math.abs(i[1]));let U;const O=Us(m,x.userData.treeShadows);if(O&&s){const C=O.mesh.geometry;O.mesh.geometry=To(C,s,!0),C.dispose()}return O&&n.add(O.mesh),{group:n,shore:w,count:V,distantCount:Y,illustrated:X,omitted:K,cutRoads:te,cutBridges:Z,walls:m,level:s,setAerial:h.setAerial,baseAt:(C,B,G)=>j.get(C)?.base??s?.(B,G)??0,displayed:C=>!!j.get(C)?.mesh?.visible,lighting(C){x.userData.applyWater?.(C),x.userData.applySeason?.(C),H?.material.userData.weather(C.weather),h.apply(C),b=C.night;const B=C.sun;O?.paint(C.weather,C.night,B?.dir?{dir:[-B.dir[0],B.dir[1],B.dir[2]]}:B,C.season)},update(C,B=!1){const G=o/2-C.position.x,I=C.position.z-l/2,q=C.position.y;if(!U||U.x!==G||U.z!==I||U.h!==q||U.walking!==B){U={x:G,h:q,z:I,walking:B};let Q=!1;for(const ne of P)if(ne.far){const W=Math.max(Math.hypot(G,I),Math.hypot(o,l)/2)>=D;(W||ne.outside)&&so(ne,ee,G,q,I,B),ne.outside=W}else so(ne,ee,G,q,I,B)&&(Q=!0);Q&&O?.refresh()}g.show(b)},dispose(){n.removeFromParent(),O?.dispose(),x.removeFromParent();for(const C of x.children)C.geometry.dispose(),C.material.dispose();for(const C of n.children)C.geometry.dispose();H?.material.dispose(),g.dispose(),h.dispose(),w?.dispose()}}}function Ar(e,t){if(!e?.sun||!t?.sun)return!1;const i=e.sun,o=t.sun;if(i.alt!==o.alt||i.az!==o.az||!i.dir||!o.dir||i.dir.length!==o.dir.length||i.dir.some((a,r)=>a!==o.dir[r]))return!1;const l=Object.keys(e);return l.length===Object.keys(t).length&&l.every(a=>a==="sun"||Object.hasOwn(t,a)&&Object.is(e[a],t[a]))}function Gr(e,t,i,o){const{scene:l,camera:a,w:r,d:c}=e;let s,n,f,d,u,p;const h=l.children.find(A=>A.userData.reviewGround),m=h?.geometry?.type==="PlaneGeometry"&&h.rotation.x===-Math.PI/2&&h.material?.isMeshBasicMaterial&&h.geometry.parameters.width>=960&&h.geometry.parameters.height>=960,g=l.children.filter(A=>A.userData.yardStripe),b=new Set,w={value:null},y=[-.55,.64,.53],S=m?Xi(e,h,o):null;let M=null,z=null;function v(){if(!(!n?.group.visible||!p))return h?.geometry?.orbitSurface?.(r/2-a.position.x,a.position.z-c/2)}function x(){M&&a.near===M.near&&(a.near=M.base,a.updateProjectionMatrix()),M=null}function k(){if(x(),!!f){S?.pause(),p?.(),p=null,u?.apply(null),s?.apply(null),d&&(d.visible=!1),n&&(n.group.visible=!1);for(const A of b)A.visible=!0;b.clear()}}function P(){if(f){if(n){n.group.visible=!0;for(const A of g)A.visible&&(b.add(A),A.visible=!1);n.update(a,!!(t.fp?.on||t.fp?.trans)),n.lighting(f)}d&&(d.visible=!0),s.apply({...f,mapped:!!n}),w.value=f.sun?.dir||y,n?.level&&!p&&(p=gs(l,n.level,{...f,w:r,d:c,groundSun:w,grain:s.grain,shore:n.shore})),u.apply(f),p?S?.show(f,n,A=>{const N={...f,sun:A};t.siteSun=A?.alt>0?A:null,i(t.siteSun?"현장":"기본"),n.lighting(N),s.relight(),w.value=A?.dir||y}):S?.dispose(),o()}}function j(A,N=!1){if(N&&Ar(f,A)||!A&&!f)return;if(k(),(!A?.data||f?.data!==A.data||f?.terrain!==A.terrain||f?.bearing!==A.bearing||f?.offset!==A.offset)&&(n?.dispose(),n=null),(!d||!A||f?.terrain!==A.terrain||f?.offset!==A.offset||f?.bearing!==A.bearing||f?.data!==A.data||f?.season!==A.season||f?.weather!==A.weather||f?.night!==A.night)&&(d?.dispose(),d=null),f=t.siteContext=A,!f){S?.dispose(),i("기본");return}try{s??=ns(e),u??=wa(e),A.data&&!n&&(n=jr({...A,w:r,d:c,connected:m,wake:o}),l.add(n.group)),A.terrain&&!d&&(d=Pa({...A,w:r,d:c,waterOnly:!!n?.level?.connected,shore:n?.shore}),d&&l.add(d)),t.siteSun=A.sun?.alt>0?A.sun:null,i(t.siteSun?"현장":"기본"),P()}catch(V){throw k(),S?.dispose(),d?.dispose(),d=null,n?.dispose(),n=null,f=t.siteContext=null,i("기본"),V}}function _(){k(),S?.dispose(),d?.dispose(),d=null,s?.dispose(),n?.dispose(),u?.dispose(),u=null,n=null,s=null,f=null}return t.siteContext&&j(t.siteContext),{beforeFrame(A){return z=A,o(),()=>{z===A&&(z=null)}},apply:j,suspend:k,resume:P,dispose:_,active:()=>!!f,clearOrbit(){const A=v();A&&Number.isFinite(A.minimum)&&(a.position.y=Math.max(a.position.y,A.minimum))},finishBuildingTap(){t.tx=null,t.on=!1},onBuilding:(A,N)=>!!n?.group.visible&&Ua(e,t,A,N,!!globalThis.__rot90),summary:()=>n?{buildings:n.count,...n.illustrated?{illustrated:n.illustrated}:{},omitted:n.omitted,cutRoads:n.cutRoads,...n.cutBridges?{cutBridges:n.cutBridges}:{}}:null,update(){if(!f||document.hidden)return!1;const A=z;if(A&&(z=null,A(),!f))return!1;if(n&&!t.fp?.on&&!t.fp?.trans&&a.position.y>40){const N=M&&a.near===M.near?M.base:a.near,L=a.position.y-(v()?.ground??0),V=Math.max(N,Math.min(12,L/32));V!==a.near&&(a.near=V,a.updateProjectionMatrix(),M={base:N,near:V})}else x();return n?.update(a,!!(t.fp?.on||t.fp?.trans)),n&&Ia(e.renderer.domElement,a,f.bearing),La(e,f,n,t.fp?.on||t.fp?.trans),!!s.update()||!!A}}}const Xt=(e,t,i)=>Math.max(t,Math.min(i,e));function Cr({data:e,bearing:t=180,offset:i=[0,0]},o,l,a){const r=v=>wt(v,t,i),c=[];for(const v of e.extra?[...e.buildings,...e.extra]:e.buildings){const x=Ma(v,r);if(!x||Dn(x[0],o,l,x.slice(1)))continue;const k=Math.sqrt(Pe(v,i,!0)),P=Xt(v.height||5,2,400);let j=0,_=0;for(const A of x[0])j+=A[0],_+=A[1];c.push({distance:k,height:P,angle:Math.atan2(j,_)})}c.sort((v,x)=>v.distance-x.distance);const s=e.roads.map(v=>Math.sqrt(Pe(v,i,!1))).sort((v,x)=>v-x),n=Math.max(o,l),f=c.slice(0,4),d=Math.max(0,...f.map(v=>v.height)),u=f[0]?.distance||0,p=s.length?Math.min(s[0]+9,f.length?2*u+35:1/0):0,h=Math.max(24,Math.min(112,Math.max(60,n*10.2),Math.max(p,u+Math.min(35,14+d*.35),Math.min(1.8*u+20,(f.at(-1)?.distance||0)+12))));let m=Math.PI-.58,g=-1/0;for(let v=0;v<12;v++){const x=Math.PI-.58+v*Math.PI/6;let k=0;for(const P of f){const j=Math.cos(x-P.angle);k+=(j>.65?-3:-j)/(1+P.distance/50)}k>g&&(g=k,m=x)}const b=on({data:e,bearing:t,offset:i},o,l).filter(v=>v.kind!=="road"&&v.distance<100),w=b.filter((v,x)=>b.findIndex(k=>k.name===v.name)===x).slice(0,3);let y=h;if(w.length){let v=0,x=0;for(const k of w){const P=k.height>20?1.85:1;v+=P*k.x/k.distance,x+=P*k.z/k.distance,y=Math.max(y,Math.min(105,k.distance+12+k.height*.25))}Math.hypot(v,x)>.45&&(m=Math.atan2(-v,-x))}const S=w.length&&e.extra?.length?1.06:Xt(.84+d*.002,.84,1.04),M=a>=1.8,z=Math.max(y*2/Xt(a,.42,1.22),Math.hypot(o,l)*(M?1.85:1.55)/Xt(a,.42,1));return{rx:S,ry:m,span:z,vx9:M?-.15:0,vy9:M?.087:0}}function Or(e,t,i,o,l){if(!e?.data)return!1;const{rx:a,ry:r,span:c,vx9:s,vy9:n}=Cr(e,t,i,o.aspect),f={rx:a,ry:-r,zoom:.88,dk9:1,vx9:s,vy9:n};if(!l(f))return!1;const u=2*(Math.hypot(o.position.x-t/2,o.position.z-i/2)/Math.cos(a))*Math.tan(o.fov*Math.PI/360);return l({...f,dk9:Math.max(1.5,c/u)})}export{Vr as Controls,Or as moveOverview,Gr as siteView};
