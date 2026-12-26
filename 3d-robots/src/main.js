import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {clone} from 'three/addons/utils/SkeletonUtils.js';
import glb from './RobotExpressive.glb';
const W=1920,H=1080;
const r=new THREE.WebGLRenderer({canvas:document.getElementById('c'),antialias:true,preserveDrawingBuffer:true});
r.setPixelRatio(1);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFShadowMap;
r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
const sc=new THREE.Scene();sc.background=new THREE.Color('#f7b787');sc.fog=new THREE.Fog('#f7b787',22,60);
const cam=new THREE.PerspectiveCamera(32,W/H,.1,200);
sc.add(new THREE.HemisphereLight('#ffe3c4','#4d6a4a',1.8));
const sun=new THREE.DirectionalLight('#fff0d0',3.6);sun.position.set(-9,14,10);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);
Object.assign(sun.shadow.camera,{left:-14,right:14,top:14,bottom:-14});sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;sc.add(sun);
const mat=c=>new THREE.MeshStandardMaterial({color:c,roughness:.85,flatShading:true});
const add=(g,c,x,y,z,s=1)=>{const m=new THREE.Mesh(g,mat(c));m.position.set(x,y,z);m.scale.setScalar(s);m.castShadow=m.receiveShadow=true;sc.add(m);return m};
const gnd=add(new THREE.CircleGeometry(90,48),'#7fae62',0,0,0);gnd.rotation.x=-Math.PI/2;
const path=add(new THREE.PlaneGeometry(120,5.5),'#e2c08d',0,.01,.3);path.rotation.x=-Math.PI/2;
let sd=7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
for(let i=0;i<46;i++){const x=(rnd()-.5)*62,z=-6-rnd()*26,s=.9+rnd()*.9;
 add(new THREE.CylinderGeometry(.22,.32,1.6,6),'#7a4f35',x,.8*s,z,s);
 add(new THREE.ConeGeometry(1.7,2.8,7),'#3f7d58',x,2.7*s,z,s);add(new THREE.ConeGeometry(1.25,2.3,7),'#4f9468',x,4.1*s,z,s);}
for(let i=0;i<26;i++){const x=(rnd()-.5)*34,z=rnd()<.6?-3.6-rnd()*2:3.6+rnd()*1.5;add(new THREE.DodecahedronGeometry(.3+rnd()*.3),'#b9a894',x,.12,z);}
const hill=(x,z,s)=>add(new THREE.SphereGeometry(1,20,12),'#6b9a63',x,-s*.45,z,s);hill(-22,-48,17);hill(12,-54,21);hill(38,-46,14);
const clouds=[[-13,11,-30,2],[5,13,-34,2.5],[19,10,-28,1.7]].map(([x,y,z,s])=>{const g=new THREE.Group();[[0,0,1],[1.1,-.15,.75],[-1.1,-.2,.7]].forEach(([a,b,k])=>{const m=new THREE.Mesh(new THREE.IcosahedronGeometry(k,1),new THREE.MeshStandardMaterial({color:'#fff6e8',flatShading:true,fog:false}));m.position.set(a,b,0);g.add(m)});g.position.set(x,y,z);g.scale.setScalar(s);g.userData.x=x;sc.add(g);return g});
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=x=>{x=cl(x);return x*x*(3-2*x)};
const key=(k,t)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i];return a[1]+(b[1]-a[1])*(b[2]?(t-a[0])/(b[0]-a[0]):sm((t-a[0])/(b[0]-a[0])))}return k.at(-1)[1]};
// act: [start, clip, speed, loop]; every value below is a pure function of t
const ROB=[
 {tint:null,act:[[0,'Walking',1.25,1],[1.6,'Wave',1,0],[3.6,'Idle',1,1],[6.75,'No',1,0],[8.5,'Idle',1,1],[10.6,'Dance',1.15,1]],
  x:[[0,-7.5],[1.6,-2.1,1]],rot:[[1.45,1.57],[1.8,.12],[3.6,.12],[4.1,.85],[10.3,.85],[10.7,.15]],
  face:{Surprised:[[3.4,0],[3.6,.7],[4.3,.7],[4.6,0]],Angry:[[0,0]],Sad:[[0,0]]},talk:[[1.8,2.0]]},
 {tint:'#3aa6b9',act:[[0,'Walking',1.25,1],[4.2,'Idle',1,1],[8.55,'Jump',1,0],[9.3,'ThumbsUp',1.2,0],[10.6,'Dance',1.15,1]],
  x:[[2.6,7.8],[4.2,2.1,1]],rot:[[4.05,-1.57],[4.4,-.75],[10.3,-.75],[10.7,-.15]],
  face:{Surprised:[[7.3,0],[7.5,1],[8.7,1],[9,0]],Sad:[[4.4,0],[4.7,.6],[7.2,.6],[7.4,0]],Angry:[[0,0]]}}];
let robots=[];
const ready=new GLTFLoader().parseAsync(glb.buffer.slice(glb.byteOffset,glb.byteOffset+glb.byteLength),'').then(g=>{
 robots=ROB.map(R=>{const o=clone(g.scene);o.traverse(m=>{if(m.isMesh){m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.material=m.material.clone();if(R.tint&&m.material.name==='Main')m.material.color.set(R.tint);if(m.morphTargetInfluences)m.morphTargetInfluences=[...m.morphTargetInfluences]}});
  sc.add(o);const mx=new THREE.AnimationMixer(o);const acts=R.act.map(([,n])=>{const c=g.animations.find(a=>a.name===n).clone();const a=mx.clipAction(c);a.play();return a});return{R,o,mx,acts}});
 draw(window.__t||0);});
window.__hf=window.__hf||{};window.__hf.buildReady=window.__hf.buildReady||{};window.__hf.buildReady.robots=ready;
function draw(t){window.__t=t;
 for(const{R,o,mx,acts}of robots){
  acts.forEach((a,i)=>{const[s,,v,loop]=R.act[i],e=R.act[i+1]?.[0]??1e9,F=.28;
   a.setEffectiveWeight((i?sm((t-s)/F):1)*(1-sm((t-e)/F)));const d=a.getClip().duration,l=Math.max(0,t-s)*v;a.time=loop?l%d:Math.min(l,d-.001)});
  mx.update(0);o.position.set(key(R.x,t),0,.3);o.rotation.y=key(R.rot,t);
  o.traverse(m=>{if(m.morphTargetDictionary)for(const k in R.face)m.morphTargetInfluences[m.morphTargetDictionary[k]]=key(R.face[k],t)});}
 clouds.forEach((c,i)=>c.position.x=c.userData.x+t*(.12+i*.04));
 const L=(a)=>key(a,t);
 cam.position.set(L([[0,-3],[2.4,-1.6],[4.4,0],[6.6,-.4],[8.4,.5],[10.6,0],[13.5,0]]),L([[0,2.6],[4.4,3.1],[10.4,3.1],[13.5,4]]),L([[0,14.5],[2.4,13],[4.4,16],[8.4,14.6],[10.4,15],[13.5,18]]));
 cam.lookAt(L([[0,-3],[2.4,-1.4],[4.4,0]]),2.0,0);r.render(sc,cam);}
window.addEventListener('hf-seek',e=>draw(e.detail.time));draw(0);
