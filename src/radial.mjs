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
const walls=geom.filter(x=>['scrollwork','glassDrum','vineBorder','lead','ridge','rinceau'].includes(x.name))
for(let h of [10.2,12,13.48,13.61,13.75,14.05,15,18.2]){
 let radii=[]
 for(let i=0;i<360;i++){
 let a=(i+.177)*Math.PI/180, v=new T.Vector3(Math.sin(a),0,Math.cos(a))
 let hit=new T.Raycaster(new T.Vector3(0,h,0),v,9.8,10.4).intersectObjects(walls)
 if(hit.length!==1||!['scrollwork','glassDrum','vineBorder'].includes(hit[0].object.name))throw Error(h+' '+i+' '+hit.map(x=>x.object.name))
 radii.push(hit[0].distance)
 }
 console.log(h,Math.min(...radii),Math.max(...radii))
}
