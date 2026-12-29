import * as T from 'three'
import fs from 'fs'
let b=fs.readFileSync('../Qubba-V4.glb'),n=b.readUInt32LE(12),g=JSON.parse(b.subarray(20,20+n)),base=28+n
let geom=[]
for(let mesh of g.meshes)for(let p of mesh.primitives){
 function arr(i){
 let a=g.accessors[i],v=g.bufferViews[a.bufferView],t={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[a.componentType],w=a.type=='VEC3'?3:1
 return new T.BufferAttribute(new t(b.buffer,b.byteOffset+base+(a.byteOffset||0)+(v.byteOffset||0),a.count*w),w)}
 let geo=new T.BufferGeometry();geo.setAttribute('position',arr(p.attributes.POSITION));geo.setIndex(arr(p.indices))
 let o=new T.Mesh(geo,new T.MeshBasicMaterial({side:T.DoubleSide}));o.name=g.materials[p.material].name;geom.push(o)}
function ray(p1,p2){
 let v=new T.Vector3(...p1),d=new T.Vector3(...p2).sub(v),len=d.length(),r=new T.Raycaster(v,d.normalize(),.003,len-.002)
 let hits=r.intersectObjects(geom)
 console.log(p1,p2,hits.slice(0,4).map(h=>[h.object.name,h.distance.toFixed(3)]))}
for(let [x,z] of [[0,1],[0,-1],[1,0],[-1,0]])ray([x*42,1.64,z*42],[x*12,1.64,z*12])
ray([0,1.64,12],[2.7,1.64,12]);ray([2.7,1.64,12],[2.7,1.64,8.33]);ray([2.7,1.64,8.33],[2.7,-.811,5.19]);ray([2.7,-.81,5.19],[2.7,-.81,2.3]);ray([1,-.81,2.4],[1,26,2.4])
ray([7,1.65,34],[7,1.65,18]);ray([0,1.65,18],[0,-.1,18]);ray([0,2,0],[0,37,0])
