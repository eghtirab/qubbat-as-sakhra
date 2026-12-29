import * as T from 'three'
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js'
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
const {sin:S,cos:C,PI:P,sqrt,abs,max,min,pow}=Math,D=2*P,root=new T.Group(),M={},loader=new T.TextureLoader()
let seed=87,R=()=>((seed=seed*16807%2147483647)/2147483647)
function mat(n,color,metalness=0,roughness=.65,map=null,e=0){
 if(map){map.wrapS=map.wrapT=T.RepeatWrapping;map.userData.mimeType="image/jpeg";map.colorSpace=T.SRGBColorSpace}
 M[n]=new T.MeshStandardMaterial({name:n,color,map,metalness,roughness,side:T.DoubleSide,emissive:color,emissiveMap:map,emissiveIntensity:e})}
for(let [n,c,m,r] of [['ivory',0xead9b7],['lead',0x423f42,.35],['ridge',0x252529,.35],['ink',0x142439],['turq',0x128995,.15],['gold',0xffcb58,.82,.28],['edge',0xbf8038,.75,.34],['wood',0x49271e],['oak',0x834937],['rose',0xb68273],['grey',0x77766e]])mat(n,c,m,r)
mat('bulb',0xffdd92,0,.3,null,2)
const imgs={}
for(let i of [12,21,22,18,19,17,10,16,48,47,44,5]){let p=new Image;p.src=i>=21||i==5?'../assets/1000124'+(i>40?'3':'4')+String(i).padStart(2,'0')+'.webp':'../assets/10001244'+i+'.jpg';await p.decode();imgs[i]=p}
function tex(n,w,h,fn,c=0xffffff,m=.03,r=.58,e=0){
 let t=document.createElement('canvas');t.width=w;t.height=h;let g=t.getContext('2d');fn(g,w,h)
 mat(n,c,m,r,new T.CanvasTexture(t),e)}
function cut(n,i,x,y,w,h,...p){tex(n,w,h,g=>g.drawImage(imgs[i],-x,-y),...p)}
function rectify(n,i,w,h,a,b,c,d,...p){
 tex(n,w,h,(g)=>{
 for(let j=0;j<h;j++){let t=j/h,l=a[0]*(1-t)+d[0]*t,r=b[0]*(1-t)+c[0]*t,yl=a[1]*(1-t)+d[1]*t,yr=b[1]*(1-t)+c[1]*t
 if(abs(yl-yr)<2)g.drawImage(imgs[i],l,yl,r-l,1,0,j,w,1)
 else for(let k=0;k<w;k+=2)g.drawImage(imgs[i],l+(r-l)*k/w,yl+(yr-yl)*k/w,(r-l)*2/w,1,k,j,2,1)}
 },...p)}
cut('frieze',21,0,0,1536,422,0xcac8c1,0,.95)
cut('azure',21,185,497,341,560);cut('honey',21,594,497,341,560)
cut('lily',21,110,516,77,493);cut('emerald',21,529,425,60,517);cut('ochre',21,57,434,182,50)
cut('tablet',21,658,427,211,66);cut('tabletL',21,247,427,219,66);cut('tabletR',21,1068,427,212,66)
cut('roll',21,12,399,300,22);cut('palm',21,3,338,1094,59)
rectify('blind',48,202,380,[838,348],[983,335],[979,616],[838,616])
rectify('stone',48,150,320,[1080,648],[1172,648],[1167,906],[1081,917],0xf6efdc)
rectify('grille',48,100,210,[1594,710],[1665,708],[1676,876],[1601,882])
tex('drum',928,650,g=>{for(let i=0;i<928;i++){let x=i+200;g.drawImage(imgs[22],x,173+31*((x-765)/770)**2,1,642,i,0,1,650)}})
cut('vein',17,1060,26,127,392)
cut('slate',10,553,232,77,519)
cut('onyx',10,119,305,39,370)
cut('capital',10,532,45,134,74,0xffe8ba,.32)
cut('goldvine',10,702,422,287,67)
cut('tracery',17,1225,290,157,381)
cut('archway',17,588,109,407,244)
for(let choice=0;choice<3;choice++)tex('glass'+choice,512,1024,(g,w,h)=>{
 let colors=['#426399','#9c583d','#caaa57','#44938f','#a1c4d2','#efe0be','#717196','#dee8ed']
 g.fillStyle='#f6eacf';g.fillRect(0,0,w,h)
 function poly(x,y,r,n,c,angle=0,ratio=1,l=2.8){
 g.beginPath()
 for(let j=0;j<n*2;j++){let a=j*P/n+angle,b=j%2?r*ratio:r;g.lineTo(x+b*C(a),y+b*S(a))}
 g.closePath();g.fillStyle=c;g.fill();g.lineWidth=l;g.strokeStyle='#554c4a';g.stroke()}
 for(let j=0;j<23;j++)for(let i=0;i<12;i++){
 let x=i*48+16,y=j*48+16
 poly(x,y,32,4,colors[4+(j+i+choice)%4],0,1,2)
 poly(x,y,11,8,colors[(j+i+choice)%4],0,.68,2)}
 for(let j=0;j<3;j++){
 let x=256,y=254+j*290
 poly(x,y,151,12,'#b18a48',0,.81);poly(x,y,137,12,'#f3e6b9',0,.85)
 for(let i=0;i<12;i++){let a=i*D/12
 poly(x+C(a)*93,y+S(a)*93,35,6,colors[(choice+j+i)%5],a,.68)
 poly(x+C(a)*93,y+S(a)*93,13,8,'#f5e9b2',a,.64)}
 poly(x,y,89,12,colors[(j+choice)%4],0,.65);poly(x,y,56,12,'#efda99',0,.66)
 poly(x,y,35,8,colors[(choice+j+2)%4],0,.72)}
 for(let x of [34,478])for(let y=0;y<h;y+=39)poly(x,y,22,8,colors[(choice+y/39)%4],0,.6)
},0xfff9e5,0,.82,.71)
function stained(x,base,z,r,h,j){
 let spring=base+h-r
 surface('glass'+j,40,1,(a,b)=>[x-r*C(a*P),base+b*(h-r+r*S(a*P)),z],(a,b,q)=>[.5+(q[0]-x)/(2*r),(q[1]-base)/h])
 for(let [m,off,t,d] of [['ink',-.017,.044,.047],['gold',.027,.039,.088],['rinceau',.066,.091,.107],['edge',.157,.025,.119]]){
 let rad=r+off
 arch(m,x,spring,z-d,rad,t,.045,0,32)
 for(let k of [-1,1])box(m,x+k*(rad+t/2),(base+spring)/2,z-d,t,h-r,.05,1,5)
 box(m,x,base-off-t/2,z-d,2*(rad+t),t,.05,4,1)}
 box('ivory',x,base-.225,z-.061,2*r+.44,.09,.28)
}
cut('rinceau',17,486,0,388,47)
cut('porphyry',17,984,454,196,83)
cut('rail',10,362,802,124,117)
cut('grotto',16,422,184,203,145,0xdcdac9)
cut('roc',17,720,502,109,87)
rectify('carpet',18,280,350,[637,686],[851,660],[1002,742],[760,779])
rectify('prayer',16,245,316,[663,783],[842,765],[1182,823],[912,866])
// Rectify the calligraphic rings from the full view. Sample the floral field
// from the close photograph, excluding the foreground lantern and lettering.
function raster(i){
 const c=document.createElement('canvas');c.width=1536;c.height=1152
 const g=c.getContext('2d');g.drawImage(imgs[i],0,0);const data=g.getImageData(0,0,1536,1152).data
 return (x,y,k)=>{let a=x%1,b=y%1,o=((y|0)*1536+(x|0))*4+k
 return (1-b)*((1-a)*data[o]+a*data[o+4])+b*((1-a)*data[o+6144]+a*data[o+6148])}}

for(let i of [30,31,33,37]){
 let p=new Image;p.src='../assets/10001244'+i+'.webp';await p.decode();imgs[i]=p
}
const zen=raster(30),petal=raster(33),windowPhoto=raster(31),lower=raster(37)
function paint(n,w,h,f,e){
 tex(n,w,h,g=>{
 let im=g.createImageData(w,h)
 for(let j=0;j<h;j++)for(let i=0;i<w;i++){
 let [sample,x,y,l]=f((i+.5)/w,(j+.5)/h),o=4*(j*w+i)
 for(let k=0;k<3;k++)im.data[o+k]=sample(x,y,k)*l
 im.data[o+3]=255}
 g.putImageData(im,0,0)
 },0xfffbf2,.015,.91,e)
}
paint('heaven',2048,2048,(u,v)=>{
 let x=u*2-1,y=v*2-1,r=Math.hypot(x,y),a=Math.atan2(x,y)
 if(r<.425){
 let t=r/.425
 return [zen,780+150*x/.425,421+145*y/.425+5*t*t,1.12]}
 if(r<.865){
 let t=(r-.425)/.44,z=Math.acos(C(a*20))/P
 let dx=z*(65+33*t),dy=(157+306*t)-dx*dx/(760+1140*t)
 return [petal,2*(408+2*t+dx),2*dy,1.15]}
 let t=min(1,(r-.865)/.135)
 return [zen,779+(292+34*t)*S(a),434+3*t+(284+39*t)*C(a),1.19]
},.38)
M.heaven.map.userData.mimeType='image/png'
function marble(n,base,vein){
 tex(n,512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h)
 for(let j=0;j<120;j++){let y=R()*600-100,k=R()*8;g.beginPath();g.moveTo(0,y)
 for(let x=0;x<=512;x+=4){y+=(R()-.47)*3;g.lineTo(x,y+8*S(.04*x)+22*S(.013*x+k))}
 g.lineWidth=R()**4*10+.38;g.strokeStyle=vein;g.globalAlpha=R()*.22;g.stroke()}
 for(let i=0;i<50000;i++){g.fillStyle=R()>.5?'#fff':'#000';g.globalAlpha=.076;g.fillRect(512*R(),512*R(),1.5,1.5)}
 })}
marble('marble','#e5dcc8','#866549');marble('woodgrain','#552b1d','#170c0e')
tex('mat',512,768,(g,w,h)=>{
 g.fillStyle='#86262a';g.fillRect(0,0,w,h)
 function path(d,color){g.fillStyle=color;g.beginPath();g.moveTo(256,d);for(let i=0;i<4;i++){g.lineTo(w-d-63,d);g.quadraticCurveTo(w-d-65,d+64,w-d,d+67);g.lineTo(w-d,h-d-67);g.quadraticCurveTo(w-d-65,h-d-64,w-d-63,h-d);g.lineTo(d+63,h-d);g.quadraticCurveTo(d+64,h-d-64,d,h-d-67);g.lineTo(d,d+67);g.quadraticCurveTo(d+64,d+64,d+63,d)}g.fill()}
 path(41,'#ffe1a2');path(45,'#9c3034');path(51,'#d8ae6a')
 for(let x of [10,495]){g.fillStyle='#f0c477';g.fillRect(x,0,6,h)}
 for(let y of [0,739])g.drawImage(imgs[18],554,872,70,9,0,y,512,29)
 for(let j=0;j<35000;j++){g.fillStyle=R()>.5?'#ffffff18':'#35151516';g.fillRect(512*R(),768*R(),2,3)}
})
tex('caverug',256,384,(g,w,h)=>{for(let [d,c] of [[0,'#982d20'],[8,'#f2c778'],[12,'#832821'],[25,'#d5ad6a'],[41,'#f2ce88'],[47,'#b9743a'],[51,'#deb878']]){g.fillStyle=c;g.fillRect(d,d,w-d*2,h-d*2)}
 g.fillStyle='#902719';g.fillRect(112,83,32,218)})
tex('paving',1024,1024,(g,w,h)=>{
 g.fillStyle='#8b8172';g.fillRect(0,0,w,h)
 for(let j=0;j<6;j++)for(let i=-1;i<4;i++){let x=i*256+128*(j%2),y=j*h/6;g.globalAlpha=1;g.drawImage(M.marble.map.image,x,y,254,169);g.fillStyle='#593e28';g.globalAlpha=.05+R()*.13;g.fillRect(x,y,254,169)}
})
for(let [n,colour] of [['roc',[173,151,119]],['grotto',[173,139,100]]]){
 let img=M[n].map.image
 tex(n,512,512,(g)=>{
 let p=g.createImageData(512,512)
 let f=Array.from({length:9},(_,i)=>Float32Array.from({length:4**(i+1)},()=>R()-.5))
 for(let j=0;j<512;j++)for(let i=0;i<512;i++){
 let t=0
 for(let k=0;k<9;k++){
 let m=2<<k,x=i*m/512,y=j*m/512,a=x%1,b=y%1,X=x|0,Y=y|0,at=(a,b)=>f[k][(a%m)+(b%m)*m]
 t+=((at(X,Y)*(1-a)+at(X+1,Y)*a)*(1-b)+(at(X,Y+1)*(1-a)+at(X+1,Y+1)*a)*b)*(70-6*k)
 }
 let h=t+R()*22-11-25*pow(abs(S(.23*t)),25),id=(j*512+i)*4
 for(let k=0;k<3;k++)p.data[id+k]=colour[k]+h
 p.data[id+3]=255}
 g.putImageData(p,0,0);g.globalAlpha=.134;g.drawImage(img,0,0,512,512)
 },0xffffff,0,.91)
}
tex('portalPattern',256,256,g=>{g.drawImage(imgs[21],110,519,73,204,0,0,256,256)})
tex('dado',640,256,g=>{for(let i=0;i<4;i++)g.drawImage(imgs[10],702,422,287,67,0,i*64,640,64)})

let group,A=0,X=0,Z=0
function section(n){group=new T.Group();group.name=n;root.add(group);frame()}
function frame(a=0,x=0,z=0){A=a;X=x;Z=z}
function add(geo,m,x=0,y=0,z=0,u=1,v=1,a=0){
 if(geo.index)geo=geo.toNonIndexed()
 let uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*u,uv.getY(i)*v)
 geo.rotateY(a);geo.translate(x,y,z);geo.rotateY(A);geo.translate(X,0,Z);let o=new T.Mesh(geo,M[m]);group.add(o)}
function box(m,x,y,z,w,h,d,u=1,v=1,a=0){add(new T.BoxGeometry(w,h,d),m,x,y,z,u,v,a)}
function plane(m,x,y,z,w,h,u=1,v=1){add(new T.PlaneGeometry(w,h),m,x,y,z,u,v)}
function cyl(m,x,y,z,r,h,b=r,N=20){add(new T.CylinderGeometry(r,b,h,N),m,x,y,z)}
function grid(m,n,k,f,u=1,v=1,smooth=false){
 let g=new T.PlaneGeometry(1,1,n,k),p=g.attributes.position
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++)p.setXYZ(j*(n+1)+i,...f(i/n,j/k))
 if(!smooth)g=g.toNonIndexed();g.computeVertexNormals();add(g,m,0,0,0,u,v)}
function arch(m,x,y,z,r,t,depth,h=0,N=32){
 let pt=(a,b,d)=>[x-(r+b)*C(a*P),y+(r+b)*S(a*P),z+d]
 for(let d of [-depth/2,depth/2])grid(m,N,1,(a,b)=>h&&b?[x-r*C(a*P),y+h,z+d]:pt(a,b*t,d),h?1:4,h?3:1)
 for(let b of h?[0]:[0,t])grid(m,N,1,(a,d)=>pt(a,b,(d-.5)*depth),4,1)
}
const L=20.6,F=L/2/Math.tan(P/8),W=L/7
function oct(m,y,h,f){add(new T.CylinderGeometry(f/C(P/8),f/C(P/8),h,8,1,false,P/8),m,0,y,0)}
function surface(m,n,k,fn,uv,smooth=true){
 let g=new T.PlaneGeometry(1,1,n,k)
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){let a=i/n,b=j/k,t=j*(n+1)+i,q=fn(a,b);g.attributes.position.setXYZ(t,...q);if(uv)g.attributes.uv.setXY(t,...uv(a,b,q))}
 if(!smooth)g=g.toNonIndexed();g.computeVertexNormals();add(g,m)}
function shaft(m,x,z,profile,N=20){
 for(let i=1;i<profile.length;i++){let [a,b]=profile[i-1],[c,d]=profile[i];cyl(m,x,(a+c)/2,z,d,c-a,b,N)}}
function ring(m,r,y,t){let g=new T.TorusGeometry(r,t,6,144);g.rotateX(P/2);add(g,m,0,y,0)}
function post(x,z,h,r,m,small=false){
 let b=small?.28:.82,c=small?.33:.59
 box('marble',x,b*.41,z,3.22*r,b*.82,3.22*r)
 for(let l of [b*.08,b*.78,b*.92])box('marble',x,l,z,3.48*r,.084,3.48*r)
 shaft('ivory',x,z,[[b,1.62*r],[b+.08,r*1.15],[b+.16,r*1.29],[b+.25,r]])
 add(new T.CylinderGeometry(r*.86,r,h-c-b-.23,24),m,x,(h-c+b+.23)/2,z,small?3:5,1)
 for(let y of [b+.26,h-c])cyl('edge',x,y,z,r*1.09,.084)
 cyl('capital',x,h-c*.55,z,1.47*r,c*.91,r,16)
 if(small)for(let i=0;i<9;i++){let a=D*i/9;let g=new T.SphereGeometry(1,6,4);g.scale(.054,.116,.048);g.rotateX(.45);g.rotateY(a);add(g,'ivory',x+1.24*r*S(a),h-c*.54,z+1.24*r*C(a))}
 box('gold',x,h-.061,z,r*2.96,.11,r*2.96)
 if(!small)for(let i=0;i<10;i++){let a=D*i/10;let g=new T.SphereGeometry(1,6,4);g.scale(.092,.212,.085);g.rotateX(.51);g.rotateY(a);add(g,'edge',x+1.22*r*S(a),h-c*.54,z+1.22*r*C(a))}
}
function windowBay(x,m){
 let y=4.54,w=2.412,h=4.17
 surface(m,28,39,(a,b)=>{
 let dx=(a-.5)*w,dy=h*(1-b),r=Math.hypot(dx,max(0,dy-2.74)),d=min(w/2-abs(dx),dy,h-dy)
 return [x+dx,y+dy,F+(d<.115?.212:d<.17?.063:r>1.05?.006:r>.962?.098:r>.835?-.06:-.165)]})
 for(let s of [-1,1])box('turq',x+1.195*s,6.622,F+.068,.026,4.19,.31)
 if(m!='blind')for(let j=-3;j<=3;j++){let hh=2.59+sqrt(.78**2-(abs(j)*.193)**2);box('edge',x+.19*j,4.87+hh/2,F-.145,.013,hh,.026)}
}
section('01 • Jerusalem stone')
for(let i=0;i<8;i++){
 frame(i*P/4)
 let gate=i%2==0
 for(let j=-3;j<=3;j++){
 let x=j*W
 if(j||!gate){
 box('vein',x,2.22,F-.69,W,4.46,.894)
 plane('stone',x,2.36,F-.217,W-.33,3.92);if(j){for(let u of [-1,1]){box('ivory',x+u*.937,2.434,F-.187,.038,3.28,.071);box('ivory',x,2.434+u*1.633,F-.2,1.92,.029,.071)}let disk=new T.CircleGeometry(.395,36);add(disk,'marble',x,2.52,F-.166);add(new T.TorusGeometry(.397,.014,5,32),'ivory',x,2.52,F-.153)}
 for(let y of [.25,.49,4.37])box('marble',x,y,F-.031,W,y==.25?.5:.083,.56)
 if(!j){
 box('ivory',0,2.13,F-.13,1.99,3.69,.31);plane('grille',0,1.942,F+.033,1.68,2.99)
 for(let k=-4;k<=4;k++)box('ink',k*.2,1.94,F+.06,.03,3,.04)
 for(let k=-7;k<=7;k++)box('ink',0,1.94+k*.202,F+.06,1.69,.028,.04)
 box('edge',0,3.8,F+.05,1.09,.32,.068)}
 }else{
 box('vein',0,4.165,F-.54,W,.69,1.18)
 for(let s of [-1,1]){box('vein',1.29*s,1.92,F-.54,.38,3.84,1.19)
 box('woodgrain',1.09*s,1.895,F-.85,.137,3.79,2.21)
 for(let k=0;k<5;k++){box('wood',s*1.012,.41+.74*k,F-.85,.039,.664,1.97)
 for(let t of [-.87,0,.87])box('edge',s*.984,.44+.74*k,F-.85+t,.041,.063,.07)}
 box('edge',s*1.033,1.68,F+.171,.067,.48,.059)}
 }
 for(let s of [-1,1])box('marble',x+s*(W/2-.115),2.245,F-.136,.23,4.49,.673)
 box('vein',x,7.805,F-.762,W,6.79,.91)
 if(abs(j)<3){
 stained(x,5.105,F-1.268,.76,3.33,(i+j+3)%3)
 }
 box('goldvine',x,4.416,F-1.252,W,.51,.119)
 windowBay(x,abs(j)==3?'blind':abs(j)%2?'azure':'honey')
 let pat=(i==0&&abs(j)==3)?'ochre':(abs(j)==1||!j)?'emerald':'lily'
 for(let s of [-1,1]){box(pat,x+s*1.34,6.889,F-.022,.267,4.76,.447,1,pat=='lily'?1:1.7)}
 box(i==0?'ochre':'emerald',x,9.002,F-.047,2.427,.541,.497,2,i==0?1:.19)
 if(abs(j)<2)plane(j<0?'tabletL':j?'tabletR':'tablet',x,8.997,F+.251,1.61,.476)
 if(j<3)box('ridge',x+W/2,10.046,F+.376,.157,.13,.764)
 }
 box('lead',0,10.64,F-.353,L,2.82,.66)
 plane('frieze',0,10.66,F+.19,L+.157,2.79,2,1)
 for(let [h,m,d,t] of [[4.5,'roll',.23,.102],[9.305,'roll',.274,.11],[10.03,'turq',.233,.041],[10.804,'turq',.19,.041],[12.104,'marble',.508,.145]])box(m,0,h,F+.16,L+.284,t,d,8,1)
 if(gate){
 let z=F+3.45
 for(let s of [-1,1]){
 post(1.492*s,z,4,.21,i?'vein':'rose',true)
 box('marble',s*1.491,4.213,F+1.81,.54,.44,3.92)
 box('palm',s*1.491,4.637,F+1.81,.54,.41,3.92)
 if(!i){
 box('woodgrain',s*5.028,4.015,F+1.95,6.536,.072,3.83,7,1);box('lead',s*5.028,4.156,F+1.95,6.536,.22,3.83)
 for(let a of [3.3,5.96,7.97])post(s*a,z,4.055,.18,'vein',true)
 }}
 arch('lead',0,4.839,F+1.81,1.222,.54,3.925)
 arch('portalPattern',0,4.839,F+3.786,1.222,.54,.046)
 for(let a of [1.21,1.745])arch('turq',0,4.839,F+3.82,a,.043,.05)
 }
}
section('02 • Standing seam roof')
for(let i=0;i<8;i++){frame(i*P/4)
 let pos=(x,b,y)=>[x,10.836+3.05*b+y,F-.53-13.93*b]
 grid('lead',1,1,(a,b)=>pos((a-.5)*(20.175-11.54*b),b,0))
 for(let k=-18;k<=18;k++){let x=k*.54
 grid('ridge',3,1,(a,b)=>pos(x+(a-.5)*.068,b*min(1,(10.087-abs(x))/5.77),a<.2||a>.8?0:.055))}
 grid('ridge',1,1,(a,b)=>pos(10.087-b*5.77-a*.142,b,.048))
 grid('rinceau',1,1,(a,b)=>pos((a-.5)*(20.175-11.54*b),b,-.319),4,14)
 for(let j=-7;j<=7;j++)grid('edge',1,1,(a,b)=>pos((j+a*.088)*(20.175-11.54*b)/15,b,-.35))
}
section('03 • Drum')
function wrap(m,r,y,h,u,v=1){grid(m,192,1,(a,b)=>[r*S(D*a),y-b*h,r*C(D*a)],u,v,true)}
wrap('drum',11.43,18.866,5.468,8)


paint('scrollwork',768,512,(u,v)=>{
 let x=189+205*abs(2*u-1),y=32+204*v-.00035*(x-277)**2
 return [lower,430+x,y,1.57]
},.29)
paint('vineBorder',512,80,(u,v)=>{
 let x=190+196*abs(2*u-1)
 return [lower,430+x,268+35*v-.00035*(x-277)**2,1.46]
},.28)
paint('glassDrum',2048,768,(u,v)=>{
 let d=abs(2*u-1),x=147+486*d
 let y=38+362*v-(.00051-.00014*v)*(x-395)**2
 return [windowPhoto,2*x,2*y,1.12]
},.42)
wrap('glassDrum',10.21,19.083,5.195,4)
wrap('scrollwork',10.21,13.888,3.935,10)
wrap('vineBorder',10.21,9.953,.673,16)
for(let i=0;i<16;i++){
 frame(i*P/8)

 if(i%4==0){box('drum',0,16.09,11.494,1.24,5.46,.286,.22,1);box('gold',0,18.904,11.61,1.44,.36,.612)}
}
frame()
for(let h of [9.61,9.953,13.888,19.083])ring('edge',10.17,h,.076)
for(let i=0;i<144;i++){frame(i*D/144);box('gold',0,19.023,11.392,.497,.382,.63)}
frame();ring('edge',11.625,18.82,.058)
section('04 • Gilded dome')

mat('gilt',0xffc452,.88,.255)
mat('welt',0xffd168,.86,.27)
mat('joint',0x88541a,.59,.42)
let end=1.705,N=64,H=20
function dome(a,t,h){let r=(11.02+h)*S(t);return [r*S(a),20.707+(11.18+h)*C(t),r*C(a)]}
grid('joint',256,80,(a,b)=>dome(a*D,b*end,-.026),1,1,true)
for(let i=0;i<N;i++){
 for(let k=0;k<H;k++){
 let p=R()*D,q=R()*D
 let g=new T.PlaneGeometry(1,1,6,6)
 for(let j=0;j<=6;j++)for(let l=0;l<=6;l++){
 let a=l/6,b=j/6,idx=j*7+l,u=(i+a)*D/N,t=(k+.008+.984*b)*end/H
 let bump=.006*S(P*a)*S(P*b)
 g.attributes.position.setXYZ(idx,...dome(u,t,bump))
 let tilt=.016*C(a*P)*S(b*P)+.004*S(p+6*b+2*a)
 let bend=.014*S(P*a)*C(b*P)+.004*S(q+4*a+6*b)+(j==0?.055:j==6?-.055:0)
 let n=new T.Vector3(S(t)*S(u)+tilt*C(u)+bend*C(t)*S(u),.986*C(t)-bend*S(t),S(t)*C(u)-tilt*S(u)+bend*C(t)*C(u)).normalize()
 g.attributes.normal.setXYZ(idx,n.x,n.y,n.z)
 }
 add(g,'gilt')
 }
 grid('welt',6,100,(a,b)=>dome((i+(a-.5)*.053)*D/N,b*end,.035*min(1,4*a,4-4*a)-.006),1,1,true)
}
shaft('gold',0,0,[[31.83,.46],[32.02,.386],[32.16,.315],[32.26,.16],[32.36,.16],[32.45,.24],[32.67,.34],[32.85,.287],[33.05,.14],[33.22,.133],[33.29,.235],[33.458,.237],[33.59,.104],[33.902,.112]],32)
for(let i=0;i<14;i++){frame(i*D/14);let g=new T.SphereGeometry(1,8,6);g.scale(.071,.22,.081);add(g,'gold',0,32.704,.293)}
frame();add(new T.TorusGeometry(.467,.086,16,64),'gold',0,34.278,0)
section('05 • Interior cupola')
surface('heaven',160,55,(a,b)=>[10.21*S(b*P/2)*S(a*D),19.083+11.236*C(b*P/2),10.21*S(b*P/2)*C(a*D)],(a,b)=>[.5+.5*b*S(a*D),.5-.5*b*C(a*D)])
section('06 • Arcade')
function chandelier(x,y,z,r){
 cyl('edge',x,y+.96,z,.023,1.88)
 shaft('gold',x,z,[[y-.15,r],[y-.035,r*1.03],[y+.12,r*.61],[y+.31,r*.47],[y+.39,r*.05]],16)
 cyl('bulb',x,y-.24,z,r*.91,.166,r*.65,12)
 for(let k=0;k<10;k++){let u=x+r*.82*S(D*k/10),v=z+r*.82*C(D*k/10)
 cyl('gold',u,y-.22,v,.021,.27,.025,6)
 add(new T.SphereGeometry(.058,7,5),'bulb',u,y-.37,v)}
 cyl('gold',x,y-.38,z,.17,.18,.044,10)}
for(let inner of [true,false]){
 let n=inner?16:24,r=inner?10.86:18.68,pts=[],h=inner?6.09:6.48
 for(let i=0;i<n;i++){
 let a=inner?i*D/n+P/8:Math.floor(i/3)*P/4,dx=inner?0:(i%3-1.5)*r*S(P/8)*2/3,dz=inner?r:r*C(P/8)
 let x=dx*C(a)+dz*S(a),z=dz*C(a)-dx*S(a)
 pts.push([x,z]);frame(a,x,z)
 if(i%(inner?4:3)==0){
 box('vein',0,h/2,0,1.73,h,1.531)
 for(let [y,t,m] of [[.5,1,'marble'],[1.25,.35,'porphyry'],[4.98,.41,'porphyry'],[h-.26,.48,'rinceau'],[h-.04,.087,'gold']])box(m,0,y,0,1.814,t,1.61)
 for(let s of [-1,1]){
 box('slate',0,3.1,s*.779,.63,1.69,.036)
 for(let t of [-1,1]){box('edge',.345*t,3.1,s*.819,.044,1.8,.037);box('edge',0,3.1+t*.88,s*.819,.709,.034,.037)}
 }
 }else post(0,0,h,inner?.407:.349,['slate','onyx','slate','vein','slate'][i%5])
 }
 pts.forEach(([x,z],i)=>{
 let [X,Z]=pts[(i+1)%n],w=Math.hypot(X-x,Z-z),r=w/2-.37
 frame(Math.atan2(z-Z,X-x),(x+X)/2,(z+Z)/2)
 let up=inner?9.68:11.84
 arch(inner?'vein':'dado',0,h,0,r,0,1.132,up-h,26)
 for(let s of [-1,1]){
 box(inner?'vein':'dado',s*(w/2-.185),(h+up)/2,0,.37,up-h,1.132)
 box('rinceau',0,up-.296,s*.583,w,.542,.071)
 for(let k=0;k<19;k++){
 let m=inner?(k%2?'slate':'vein'):k%2?'capital':'goldvine'
 grid(m,2,1,(a,b)=>{let t=(a+k)*P/19;return [(r+.41*b)*C(t),h+(r+.41*b)*S(t),s*.585]})
 }
 arch('edge',0,h,s*.596,r+.408,.03,.04,0,24)
 if(inner){box('porphyry',s*w*.43,8.68,0,.45,.54,1.198)}
 }
 box('rinceau',0,h-.144,0,w,.288,.464)
 for(let a of [.02,-.289])box('edge',0,h+a,0,w,.042,.513)
 if(i%2==0)chandelier(0,h-1.96,0,.392)
 })
}
section('07 • Prayer carpets and screen')
function floor(x1,x2,z1,z2,y=0){
 let g=new T.PlaneGeometry(x2-x1,z2-z1);g.rotateX(-P/2)
 for(let i=0;i<4;i++)g.attributes.uv.setXY(i,(g.attributes.position.getX(i)+(x1+x2)/2)/.864,(g.attributes.position.getZ(i)+(z1+z2)/2)/1.43)
 add(g,y<0?'caverug':'mat',(x1+x2)/2,y,(z1+z2)/2)}
floor(-F,F,-10,0);floor(-F,-1.55,0,10);floor(4.55,F,0,10);floor(-1.55,4.55,8.28,10)
for(let s of [-1,1])for(let i=0;i<75;i++){let z=10+i*.198,w=min(F,F+10.28-z);floor(-w,w,s>0?z:-z-.198,s>0?z+.198:-z)}
for(let i=0;i<16;i++){
 if(i==0)continue
 frame((i+.5)*P/8)
 let d=9.16,w=2*d*Math.tan(P/16)
 for(let y of [.12,1.19])box('woodgrain',0,y,d,w+.06,.158,.172)
 box('edge',0,1.282,d,w+.06,.022,.19)
 box('rail',0,.677,d,w,.944,.076,3,1)
 for(let k=0;k<5;k++)box('woodgrain',(k/5-.5)*w,.67,d,.093,1.34,.167)
}
frame()
for(let s of [-1,1]){
 let x=2.7+1.064*s
 post(x,8.52,2.39,.116,'marble',true)
 box('woodgrain',x+s*.396,.654,8.59,.778,1.31,.132)
 plane('tracery',x+s*.396,.657,8.669,.702,1.17)
}
surface('archway',40,1,(a,b)=>[1.486+a*2.428,2.376+(1-b)*1.479*sqrt(1-(2*a-1)**2),8.715],(a,b)=>[a,(1-b)*sqrt(1-(2*a-1)**2)])
arch('vein',2.7,2.383,8.51,1.034,.197,.377)
arch('edge',2.7,2.383,8.744,1.188,.032,.045)
for(let i=0;i<8;i++){frame(i*P/4)
 for(let s of [-1,1]){
 let x=s*6.018
 box('woodgrain',x,.58,23.21,2.28,1.16,.439)
 for(let k=0;k<3;k++){
 for(let j=0;j<16;j++){let xx=x-1.021+j*.135;box(['wood','ink','turq','oak'][Math.floor(R()*4)],xx,.21+k*.36,22.944,.121,.298,.246)
 box('edge',xx,.281+k*.36,22.815,.114,.036,.026)}
 box('oak',x,.038+k*.363,22.922,2.282,.054,.364)}
 }}
section('08 • Sacred rock')
function noise(x,z){return S(3*x+z*2)*.065+C(6*z-x)*.038+S(13*x+8*z)*.022+S(26*z-x*22)*.015+.12*C(1.5*x+.8*z)}
function top(x,z){let r=Math.hypot(x/6.81,z/8.63);return 1.51-.063*x-.32*r*r-1.9*pow(r,12)+noise(x,z)*1.4+.116*S(x*2+S(z))+.068*C(4*z+x)}
function low(x,z){return .777-.061*((x-1)**2+(z-2.7)**2)+noise(x,z)*1.16}
function hole(x,z){return Math.hypot(x-1,z-2.4)<.58}
function field(x0,z0,w,h,n,k,fn,skip,m){
 let g=new T.PlaneGeometry(w,h,n,k),p=g.attributes.position,I=[]
 for(let j=0;j<=k;j++)for(let i=0;i<=n;i++){
 let x=x0+i*w/n,z=z0+j*h/k,id=j*(n+1)+i;p.setXYZ(id,x,fn(x,z),z)
 if(i<n&&j<k&&!skip(x+w/n*.5,z+h/k*.5))I.push(id,id+n+1,id+1,id+1,id+n+1,id+n+2)}
 g.setIndex(I);g.computeVertexNormals();add(g,m,0,0,0,w/3,h/3)}
field(-7.5,-9.5,15,19,150,190,top,(x,z)=>hole(x,z)||z>5.2&&x>1.8&&x<3.6||Math.hypot(x/6.81,z/8.63)>1.03,'roc')
field(-1.6,0,6.2,5.3,62,53,low,hole,'grotto')
grid('roc',64,5,(a,b)=>{let x=1+.645*S(D*a),z=2.4+.645*C(D*a);return [x,low(x,z)-.07+b*(top(x,z)-low(x,z)+.1),z]},2,1)
section('09 • Cave and descent')
box("grotto",1.5,-1,-.08,6.6,3.4,.13,3,1);box("grotto",-.04,-1,5.34,3.67,3.3,.17);box("grotto",4.19,-1,5.34,1.17,3.3,.17);for(let x of [-1.63,4.63])box("grotto",x,-1,2.6,.17,3.4,5.56)
floor(-1.6,4.6,0,5.3,-2.2)
floor(-1.6,1.8,5.2,8.28);floor(3.6,4.6,5.2,8.28)
for(let i=0;i<11;i++){box('caverug',2.7,-1.2-i*.1,8.14-.28*i,1.81,2.0-i*.2+.006,.286,2,1)
 box('wood',2.7,-.215-i*.2,8.28-.28*i,1.82,.031,.037)}
for(let s of [-1,1]){
 box('marble',2.7+s*.972,-.72,6.75,.17,2.97,3.14)
 box('wood',2.7+s*.972,.81,6.75,.14,.12,3.14)
}
for(let [a,x,z,w] of [[0,1.5,0,6.2],[P/2,-1.55,2.64,5.3],[-P/2,4.55,2.64,5.3],[P,.14,5.24,3.36],[P,4.09,5.24,.99]]){
 frame(a,x,z)
 grid('grotto',52,24,(a,b)=>[(a-.5)*w,1.26-3.52*b,.075+noise(a*w,3*b)*.94+.51*pow(1-b,3)],2,1,true)
}
frame()
grid('grotto',34,6,(a,b)=>[1.72+1.96*a,.958-b*(.716+.26*(2*a-1)**2)+.041*S(a*9),5.378+.055*S(a*17+b)],1,1,true)
box('marble',.24,-1.316,4.837,2.911,1.828,.147)
box('vein',1.101,-1.54,4.755,.955,1.321,.17)
arch('edge',1.101,-1.5,4.666,.29,.052,.07)
for(let s of [-1,1])cyl('ivory',1.101+s*.316,-1.847,4.664,.048,.7)
let circ=new T.CircleGeometry(.139,24);add(circ,'ink',1.101,-1.734,4.665)
cyl('marble',-.95,-.79,2.2,.066,2.855,.086)
box('bulb',-.07,-.519,4.652,.149,.28,.12)
box('mat',.27,-2.186,3.727,1.815,.023,1.63,2,1)
section('10 • Stone forecourt')
add(new T.RingGeometry(19,85,96).rotateX(-P/2),'paving',0,-.034,0,40,40)
let atlas=document.createElement("canvas");atlas.width=900;atlas.height=720;let ctx=atlas.getContext("2d"),idx=0;for(let m of Object.values(M))if(m.map){let x=idx%7*128,y=Math.floor(idx/7)*120;ctx.drawImage(m.map.image,x,y,125,98);ctx.fillText(m.name,x,y+110);idx++}window.proof=atlas.toDataURL()
for(let group of root.children){
 let all=group.children.slice();group.clear()
 for(let m of Object.values(M)){let arr=all.filter(o=>o.material===m).map(o=>o.geometry);if(arr.length){let mesh=new T.Mesh(mergeVertices(mergeGeometries(arr)),m);mesh.name=m.name;group.add(mesh)}}}
new GLTFExporter().parse(root,b=>{let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([b]));a.download='model.glb';a.click();window.done=true},console.error,{binary:true})
