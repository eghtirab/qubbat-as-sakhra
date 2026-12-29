import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
const $=s=>document.querySelector(s),scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.035,500),r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true}),el=r.domElement
document.body.prepend(el)
r.toneMapping=T.ACESFilmicToneMapping
r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.needsUpdate=true;r.shadowMap.type=T.PCFSoftShadowMap
let sun=new T.DirectionalLight(0xfff0dc,2.37);sun.position.set(-36,62,40);sun.castShadow=true;Object.assign(sun.shadow.camera,{top:43,bottom:-34,left:-39,right:39,far:160});sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.00022;sun.shadow.normalBias=.032
let sky=new T.HemisphereLight(0xe1edff,0xffddbc,1.03);scene.add(sun,sky)
function lamp(x,y,z,p,d){let l=new T.PointLight(0xffddae,p,d);l.position.set(x,y,z);scene.add(l)}
let ctl={enabled:false,target:new T.Vector3(),update(){cam.lookAt(this.target)}},mode=1,yaw,pitch,dirty=true
import {walk} from './walk.mjs'
scene.background=new T.Color(0xaccfe7)
scene.fog=new T.FogExp2(0xddd7ca,.00115)
let env=document.createElement('canvas');env.width=1024;env.height=512;let ctx=env.getContext('2d'),grad=ctx.createLinearGradient(0,0,0,512)
for(let [a,c] of [[0,'#235482'],[.28,'#6ba9d7'],[.49,'#f4e4cc'],[.51,'#8f826e'],[.78,'#e0d4bf'],[1,'#c2ad98']])grad.addColorStop(a,c)
ctx.fillStyle=grad;ctx.fillRect(0,0,1024,512)
for(let [x,y,w,h,col] of [[438,192,94,68,'#fffbdf'],[865,217,124,41,'#fff4dc'],[164,177,117,78,'#cadff3']]){
 ctx.save();ctx.translate(x,y);ctx.scale(w,h)
 let z=ctx.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,col);z.addColorStop(1,col+'00')
 ctx.fillStyle=z;ctx.fillRect(-1,-1,2,2);ctx.restore()
}
for(let i=0;i<1024;i++){
 let y=262+7*Math.sin(i*.048)+3*Math.cos(i*.15)+4*Math.sin(i*.31)
 ctx.fillStyle='#615442';ctx.fillRect(i,y,1,25)
}
let panorama=new T.CanvasTexture(env);panorama.colorSpace=T.SRGBColorSpace;panorama.mapping=T.EquirectangularReflectionMapping;let domeSky=new T.Mesh(new T.SphereGeometry(237,48,36),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 ray; void main(){ray=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 ray;
void main(){vec3 d=normalize(ray);float h=clamp(d.y*1.58,0.,1.);vec3 col=mix(vec3(.93,.863,.721),vec3(.098,.365,.65),pow(h,.63));col+=vec3(.57,.414,.23)*pow(max(0.,dot(d,normalize(vec3(-36.,62.,40.)))),12.);gl_FragColor=vec4(col,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`}))
domeSky.renderOrder=900;scene.add(domeSky)
let ground=new T.Mesh(new T.RingGeometry(81,214,96).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:0xe5d8c1}));ground.position.y=-.09;scene.add(ground)
scene.environment=panorama
sun.intensity=3.21
lamp(1,.12,2.31,3.6,6);lamp(-.06,-.61,4.3,2.65,4);lamp(0,11,0,108,23);lamp(0,21,0,130,20);lamp(3,3,12,33,11)
let shots=[
['المجسّم',29,24.6,75,0,14.5,0,38],
['المشي',0,1.64,45,0,8.3,22,67],
['القاشاني',22.84,1.64,22.84,17.6,7.23,17.6,66],
['الرواق',4,1.64,14.25,-9,4,10,76],
['الصخرة',-1.1,2.45,12.5,0,1.57,0,75],
['باطن القبة',0,3.4,.04,0,26,0,72],
['الدرج',1.16,1.63,13.75,2.7,1.6,8.57,67],
['المغارة',-.48,-.93,1.03,1.73,-.696,4.24,87],
['الفتحة',1,-.98,2.45,1,1,2.39,88],
['القبّة',9,20,34,0,24,0,45]]
import {travel} from './tour.mjs'
let guided=-1
function stop(){guided=-1;$('#tour').textContent='▶  جولة'}
$('#tour').onclick=()=>{if(guided>=0){stop();return}go(1);guided=0;$('#tour').textContent='■  توقّف'}
let level='hall',stick=$('#stick'),dx=0,dz=0,keys={},angle=0
function go(i){stop();
 let [n,x,y,z,a,b,c,f]=shots[i],s=i==0?Math.max(1,1.084/cam.aspect):1
 mode=i;level=i==7||i==8?'cave':'hall';dx=dz=0
 cam.position.set(x*s,14.5+(y-14.5)*s,z*s);cam.fov=f;cam.updateProjectionMatrix()
 ctl.enabled=i==0||i==9;ctl.target.set(a,b,c)
 yaw=Math.atan2(a-x,z-c);pitch=Math.atan2(b-y,Math.hypot(a-x,z-c))
 if(ctl.enabled)ctl.update()
 stick.style.display='block';normalFov=f;zoom(1,true);fingers.clear();release()
 document.querySelectorAll('nav button').forEach((b,j)=>b.classList.toggle('on',j==i))
 dirty=true}
shots.forEach(([n],i)=>{let b=document.createElement('button');b.textContent=n;b.onclick=()=>go(i);$('nav').append(b)})
const fingers=new Map()
let normalFov=65
function zoom(factor=1,reset=false){
 stop()
 const q=Math.tan((reset?normalFov:cam.fov)*Math.PI/360)
 cam.fov=T.MathUtils.clamp(Math.atan(q/factor)*360/Math.PI,9,109)
 cam.updateProjectionMatrix()
 $('#scale').textContent=(Math.tan(normalFov*Math.PI/360)/Math.tan(cam.fov*Math.PI/360)).toFixed(1)+'×'
 dirty=true
}
$('#plus').onclick=()=>zoom(1.28)
$('#minus').onclick=()=>zoom(1/1.28)
$('#scale').onclick=()=>zoom(1,true)
el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(T.MathUtils.clamp(-e.deltaY*.0018,-.36,.36)))},{passive:false})
function span(){
 let [a,b]=fingers.values()
 return Math.max(6,Math.hypot(a.x-b.x,a.y-b.y))
}
el.onpointerdown=e=>{
 stop();el.setPointerCapture(e.pointerId)
 fingers.set(e.pointerId,{x:e.clientX,y:e.clientY})
}
el.onpointermove=e=>{
 let prev=fingers.get(e.pointerId);if(!prev)return
 let old=fingers.size===2?span():0
 let x=e.clientX,y=e.clientY
 fingers.set(e.pointerId,{x,y})
 if(old){zoom(span()/old);return}
 if(fingers.size!==1)return
 let u=(x-prev.x)*.004*cam.fov/65,v=(y-prev.y)*.004*cam.fov/65
 if(ctl.enabled){
 let sph=new T.Spherical().setFromVector3(cam.position.clone().sub(ctl.target))
 sph.theta-=u*1.7;sph.phi=T.MathUtils.clamp(sph.phi-v*1.7,.025,Math.PI*.497)
 cam.position.setFromSpherical(sph).add(ctl.target);cam.lookAt(ctl.target)
 }else{yaw-=u;pitch=T.MathUtils.clamp(pitch+v,-1.57,1.57)}
 dirty=true
}
el.onpointerup=el.onpointercancel=el.onlostpointercapture=e=>fingers.delete(e.pointerId)
let joyID=null
function release(e){if(e&&e.pointerId!==joyID)return;joyID=null;dx=dz=0;$('i').style.transform='none'}
function move(e){
 if(e.pointerId!==joyID)return
 let b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,z=e.clientY-b.y-b.height/2,l=Math.max(32,Math.hypot(x,z))
 dx=x/l;dz=-z/l;$('i').style.transform='translate('+dx*32+'px,'+(-dz*32)+'px)'
}
stick.onpointerdown=e=>{
 if(joyID!==null)return
 stop();if(ctl.enabled||mode==5)go(ctl.enabled?1:4)
 joyID=e.pointerId;stick.setPointerCapture(joyID);move(e)
}
stick.onpointermove=move
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=release
onkeydown=e=>{stop();keys[e.code]=1;if(e.key==='+')zoom(1.28);if(e.key==='-')zoom(.78)}
onkeyup=e=>keys[e.code]=0
onblur=()=>{keys={};release();fingers.clear()}
onresize=()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();r.setPixelRatio(Math.min(devicePixelRatio,1.75));r.setSize(innerWidth,innerHeight);dirty=true}
onresize()
let last=0,model
function draw(t){
 let dt=Math.min(.06,(t-last)/1000);last=t
 if(!ctl.enabled){
 let x=dx+(keys.KeyD||0)-(keys.KeyA||0),z=dz+(keys.KeyW||0)-(keys.KeyS||0)
 if(guided>=0){
 guided+=Math.min(.13,dt)
 let [time,u,v,a,b]=travel(guided)
 level=walk(u,v,level)||level
 cam.position.set(u,level=='cave'?-.811:level=='steps'?1.633-2.444*(8.33-v)/3.14:1.633,v)
 yaw=a;pitch=b;dirty=true
 if(guided>=34)stop()
 }else if(x||z){
 if(mode==5)go(4)
 let p=cam.position,s=dt*(level=='hall'?(Math.hypot(p.x,p.z)>30?4.6:2.77):1.34),a=p.x+s*(Math.cos(yaw)*x+Math.sin(yaw)*z),b=p.z+s*(Math.sin(yaw)*x-Math.cos(yaw)*z)
 let nx=walk(a,p.z,level)
 if(nx){p.x=a;level=nx}
 let nz=walk(p.x,b,level)
 if(nz){p.z=b;level=nz}
 p.y=level=='cave'?-.811:level=='steps'?1.633-2.444*(8.33-p.z)/3.14:1.633
 dirty=true}
 cam.rotation.set(pitch,-yaw,0,'YXZ')}
 if(dirty){
 const near=ctl.enabled?Math.max(.16,cam.position.distanceTo(ctl.target)*.022):.095
 if(cam.near!==near){cam.near=near;cam.updateProjectionMatrix()}

 let p=cam.position,dist=Math.max(Math.abs(p.x),Math.abs(p.z),Math.abs(p.x+p.z)*.707,Math.abs(p.x-p.z)*.707)
 let lit=level=='cave'?.167:level=='steps'?.167+.174*(p.z-5.19)/3.14:.341+.637*T.MathUtils.smoothstep(dist,23,26)
 scene.environmentIntensity=lit*.71;sky.intensity=lit*1.21;sun.intensity=1.62+lit*1.51
 if(model)for(let sec of model.children[0].children){let key=sec.name.slice(0,2);sec.visible=!(level=='cave'&&['02','04','10'].includes(key)||dist>27&&['07','08','09'].includes(key)&&cam.position.y>9)}
 domeSky.position.copy(cam.position);r.render(scene,cam);dirty=false}requestAnimationFrame(draw)}
new GLTFLoader().parse(Uint8Array.from(atob('MODEL64'),c=>c.charCodeAt(0)).buffer,'',g=>{
 model=g.scene;model.traverse(o=>{if(o.isMesh){const m=o.material
 let decor=['scrollwork','vineBorder','heaven','frieze','lily','emerald','ochre','tablet','tabletL','tabletR','azure','honey','blind','drum','roll','goldvine','rinceau'].includes(m.name)||m.name.startsWith('glass')
 o.castShadow=!decor;o.receiveShadow=!decor
 if(['gilt','welt','joint'].includes(m.name)){
 o.receiveShadow=false;o.castShadow=false;m.envMapIntensity=1.56
 }
 if(decor){m.envMapIntensity=.16;m.roughness=.97;m.metalness=0}
 if(m.map)o.material.map.anisotropy=Math.min(8,r.capabilities.getMaxAnisotropy())}})
 scene.add(model);go(1);draw(0)
 window.snap=i=>{go(i);document.querySelectorAll('header,nav,#stick,#tour,#zoom').forEach(n=>n.style.display='none');dirty=true}
 window.done=true;$('small').textContent='القدس · ٣٦٠°'},console.error)
