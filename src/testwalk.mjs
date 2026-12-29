import {walk} from './walk.mjs'
let check=(v,n)=>{if(!v)throw Error(n)}
for(let k=0;k<3600;k++){let a=k*Math.PI/1800;check(walk(34*Math.cos(a),34*Math.sin(a),'hall'),'loop')}
for(let i=0;i<4;i++)for(let j=335;j>=125;j--){let a=i*Math.PI/2;check(walk(j/10*Math.cos(a),j/10*Math.sin(a),'hall'),'door '+j)}
let level='hall'
for(let j=122;j>=20;j--){level=walk(2.7,j/10,level);check(level,'step '+j)}
check(level=='cave','cave')
for(let j=20;j<=122;j++){level=walk(2.7,j/10,level);check(level,'rise '+j)}
check(level=='hall','hall')
console.log('ok')
import {travel} from './tour.mjs'
for(let k=0;k<=3400;k++){let [t,x,z]=travel(k/100);level=walk(x,z,level);check(level,'tour '+t+' '+x+' '+z)}
check(level=='cave','finish')
console.log('tour ok')
