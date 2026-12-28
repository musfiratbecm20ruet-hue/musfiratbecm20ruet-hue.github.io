/* Interactive model of the riverside house. Sizes in feet, traced from the hand-drawn plans and north elevation. */
(()=>{
const el=document.getElementById('stage'),no=()=>{el.classList.add('flat')};
if(!window.THREE)return no();
let R;try{R=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return no()}
const T=THREE,W=61,DP=37.6,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
R.setPixelRatio(Math.min(devicePixelRatio,2));R.outputEncoding=T.sRGBEncoding;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;el.prepend(R.domElement);
const S=new T.Scene(),C=new T.PerspectiveCamera(32,1,1,900);
S.add(new T.HemisphereLight(0xffffff,0x8a7a6c,.75));const sun=new T.DirectionalLight(0xfff0dc,.95);sun.position.set(70,110,80);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-85,right:85,top:85,bottom:-85,far:330});sun.shadow.bias=-.0008;S.add(sun);
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o}),m=c=>{const k=new T.Color(c);k.convertSRGBToLinear();return k};
const wall=M(m('#efebe4')),band=M(m('#5d5b5e')),wood=M(m('#7a4e33')),stone=M(m('#d5cfc6')),lawn=M(m('#8d9a72')),water=M(m('#4d7f94'),{roughness:.25}),glass=M(m('#7fa6b5'),{transparent:true,opacity:.38,roughness:.1,side:T.DoubleSide,depthWrite:false}),steel=M(m('#2b2a2d'));
const root=new T.Group();S.add(root);const G=[0,1,2,3].map(()=>{const g=new T.Group();root.add(g);return g}),stair=new T.Group();root.add(stair);
/* plan x runs west to east, d runs north to south. North faces the viewer. */
const X=x=>W/2-x,Z=d=>DP/2-d;
const box=(g,mt,x1,x2,y1,y2,d1,d2)=>{const b=new T.Mesh(new T.BoxGeometry(Math.max(.1,x2-x1),y2-y1,Math.max(.1,d2-d1)),mt);b.position.set(X((x1+x2)/2),(y1+y2)/2,Z((d1+d2)/2));b.castShadow=mt!==glass;b.receiveShadow=true;g.add(b);return b};
const walls=(g,px,x0,s,y0,off,L)=>L.forEach(([a,b,c,d,gl])=>{const f=.35,x1=(a-x0)/s,x2=(c-x0)/s,d1=(b-y0)/s+off,d2=(d-y0)/s+off;box(g,gl?glass:wall,x1-f,x2+f,.4,9.3,d1-f,d2+f)});
/* site */
const site=new T.Group();root.add(site);box(site,lawn,-24,72,-1.6,-.4,-52,58);box(site,water,-24,72,-1.5,-.2,46,58);box(site,stone,16.5,24,-.4,-.15,-52,5);box(site,stone,31,48,-.4,-.1,18,34);box(site,stone,-24,0,-.4,-.15,18,23);
const trunk=new T.CylinderGeometry(.5,.7,7,7),leaf=new T.IcosahedronGeometry(4.6,1);[[-14,-38],[-13,-12],[-15,34],[62,-30],[64,6],[60,-8],[4,-34],[38,-40]].forEach(([x,d],i)=>{const a=new T.Mesh(trunk,wood),b=new T.Mesh(leaf,M(m(i%2?'#66784f':'#74875a'),{flatShading:true}));a.position.set(X(x),3,Z(d));b.position.set(X(x),9+i%3,Z(d));b.scale.setScalar(.8+i%3*.16);a.castShadow=b.castShadow=true;site.add(a,b)});
/* ground */
box(G[0],stone,-.5,31.8,-.4,.4,3.9,34.5);box(G[0],stone,31.8,48.6,-.4,.4,3.9,19.5);
walls(G[0],0,397,7.9,1020,4.4,[[397,1020,397,1250],[450,1023,530,1023],[580,1022,645,1022,1],[718,1022,777,1022,1],[777,1022,777,1135],[645,1135,777,1135,1],[648,1135,648,1250,1],[520,1250,648,1250,1],[397,1252,520,1252],[523,1023,523,1138],[425,1100,497,1100],[458,1100,458,1138],[458,1138,523,1138],[397,1175,492,1175],[520,1172,520,1195]]);
/* first and second: slab, grey parapet band, rooms */
const deck=g=>{box(g,stone,.3,W-.3,-.45,.4,.3,DP-.3);[[0,W,0,.7],[0,W,DP-.7,DP],[0,.7,0,DP],[W-.7,W,0,DP]].forEach(([a,b,c,d],i)=>i?box(g,band,a,b,-.6,3.8,c,d):(box(g,band,0,30,-.6,3.8,c,d),box(g,band,39.5,W,-.6,3.8,c,d)))};
deck(G[1]);walls(G[1],0,130,22.95,437,0,[[487,545,487,1190],[487,1190,1160,1190],[1160,1190,1525,1190,1],[487,545,835,545,1],[1185,540,1525,540],[487,865,835,865],[835,545,835,865],[487,970,890,970],[950,970,1100,970],[1155,970,1210,970],[1270,970,1530,970],[620,970,620,1190],[968,970,968,1190],[1185,970,1185,1190],[1365,545,1365,965,1],[1530,970,1530,1190]]);
deck(G[2]);walls(G[2],0,143,21.75,408,0,[[150,512,150,1125],[143,512,480,512],[480,512,790,512,1],[985,505,1135,505,1],[1138,635,1138,1120],[143,1125,1140,1125],[480,512,480,730],[480,895,480,1125],[143,810,480,810],[228,575,228,1060],[487,728,600,728],[730,512,730,660],[675,795,675,970],[675,1030,675,1120],[487,960,675,960],[810,795,1135,795]]);
const spiral=(g,x,d,h,r)=>{const n=18;for(let i=0;i<n;i++){const s=new T.Mesh(new T.BoxGeometry(r,.25,1.1),wood);const a=i/n*5.4;s.position.set(X(x)+Math.cos(a)*r/2,.6+i/n*h,Z(d)-Math.sin(a)*r/2);s.rotation.y=a;s.castShadow=true;g.add(s)}const p=new T.Mesh(new T.CylinderGeometry(.2,.2,h+1,8),steel);p.position.set(X(x),h/2+.5,Z(d));g.add(p)};spiral(G[2],38,13,9.4,4);
/* attic: asymmetric gable with glazed truss ends */
box(G[3],stone,0,46,-.4,.3,4,33.5);const pk=[19.3,21.7],e1=[-.6,.4],e2=[50,1];
const slope=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),r=new T.Mesh(new T.BoxGeometry(L+.8,.9,37),band);r.position.set(X((a[0]+b[0])/2),(a[1]+b[1])/2+.5,Z(18.8));r.rotation.z=Math.atan2(b[1]-a[1],-(b[0]-a[0]));r.castShadow=r.receiveShadow=true;G[3].add(r)};slope(e1,pk);slope(pk,e2);
const rod=(a,b,z)=>{const p=new T.Vector3(X(a[0]),a[1],z),q=new T.Vector3(X(b[0]),b[1],z),c=new T.Mesh(new T.CylinderGeometry(.16,.16,p.distanceTo(q),6),steel);c.position.copy(p).lerp(q,.5);c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.sub(p).normalize());G[3].add(c)},top=x=>x<pk[0]?e1[1]+(x-e1[0])/(pk[0]-e1[0])*(pk[1]-e1[1]):pk[1]+(x-pk[0])/(e2[0]-pk[0])*(e2[1]-pk[1]);
[4.6,33].forEach(d=>{const h=new T.Shape();h.moveTo(X(0),.3);h.lineTo(X(pk[0]),pk[1]);h.lineTo(X(46),top(46));h.lineTo(X(46),.3);const f=new T.Mesh(new T.ShapeGeometry(h),glass);f.position.z=Z(d);G[3].add(f);const n=[2.5,8,13.7,19.3,25,30.5,36.3,41.8];rod([0,.3],[46,.3],Z(d));n.forEach((x,i)=>{rod([x,.3],[x,top(x)],Z(d));if(i<3)rod([x,top(x)],[n[i+1],.3],Z(d));if(i>3)rod([x,top(x)],[n[i-1],.3],Z(d))})});
/* glass stair tower */
const tw=new T.Mesh(new T.CylinderGeometry(4.6,4.6,31,40,1,true),glass);tw.position.set(X(34.7),15.5,Z(-9));stair.add(tw);box(stair,glass,30.1,30.3,0,31,-9,0);box(stair,glass,39.1,39.3,0,31,-9,0);
for(let f=0;f<3;f++)for(let i=0;i<16;i++){const u=i<8;box(stair,stone,u?30.6:35.3,u?34.1:38.8,f*10+i*.62,f*10+i*.62+.5,u?-1-i:-8+(i-8),u?0-i:-7+(i-8))}
/* state */
let th=.62,ph=.42,dist=165,ex=0,exT=0,view=-1,spin=!calm,drag=null,seen=false,q=true;const base=[0,10,20,30],lift=[0,10,22,36];
const place=()=>{G.forEach((g,i)=>{g.position.y=base[i]+lift[i]*ex;g.visible=view<0||i<=view});stair.position.z=ex*16;stair.visible=true;const s=view<0?1:Math.max(.34,(view+1)/3);stair.scale.y=s;const y=17+ex*20-(view<0?0:8),D=dist*(1+ex*.42);C.position.set(Math.sin(th)*Math.cos(ph)*D,Math.sin(ph)*D+y,Math.cos(th)*Math.cos(ph)*D);C.lookAt(0,y,0)};
const size=()=>{const w=el.clientWidth,h=el.clientHeight;R.setSize(w,h);C.aspect=w/h;dist=w<520?225:165;C.updateProjectionMatrix();q=true};const ro=new ResizeObserver(size);ro.observe(el);size();
const io=new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen)requestAnimationFrame(tick)});io.observe(el);
function tick(){if(!seen)return;if(spin&&!drag){th+=.0028;q=true}if(Math.abs(exT-ex)>.002){ex+=(exT-ex)*(calm?1:.09);q=true}if(q){place();R.render(S,C);q=false}requestAnimationFrame(tick)}
const c=R.domElement;c.tabIndex=0;c.setAttribute('role','img');c.setAttribute('aria-label','3D model of the riverside house. Drag or use the arrow keys to turn it.');
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,th,ph];spin=false;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!drag)return;th=drag[2]-(e.clientX-drag[0])*.008;ph=Math.min(1.35,Math.max(.08,drag[3]+(e.clientY-drag[1])*.006));q=true};c.onpointerup=c.onpointercancel=()=>drag=null;
c.onkeydown=e=>{const k={ArrowLeft:[-.12,0],ArrowRight:[.12,0],ArrowUp:[0,.08],ArrowDown:[0,-.08]}[e.key];if(!k)return;e.preventDefault();spin=false;th+=k[0];ph=Math.min(1.35,Math.max(.08,ph+k[1]));q=true};
window.HOUSE={lift(v){exT=v;q=true},view(v){view=v;ph=v<0?.42:.95;if(v>=0)exT=0;q=true}};
})();
