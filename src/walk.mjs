const {PI,abs,cos,sin,hypot,max,min}=Math,F=10.3/Math.tan(PI/8),obs=[]
for(let i=0;i<8;i++){
 let a=i*PI/4,s=sin(a),c=cos(a),put=(x,z,r)=>obs.push([x*c+z*s,z*c-x*s,r+.213])
 for(let j=-1.5;j<1.5;j++)put(j*2*18.68*sin(PI/8)/3,18.68*cos(PI/8),j==-1.5?1.16:.612)
 for(let j=0;j<2;j++){let t=(i*2+j+1)*PI/8;obs.push([10.86*sin(t),10.86*cos(t),((i*2+j)%4==0?1.32:.92)])}
 if(i%2==0)for(let x of [-1.492,1.492,...(!i?[-7.97,-5.96,-3.3,3.3,5.96,7.97]:[])])put(x,F+3.45,.327)
}
export function walk(x,z,level){
 if(level=='cave'||level=='steps'&&z<5.19){
 if(z>=5.19&&x>2.04&&x<3.36&&z<5.44)return 'steps'
 if(x<-.99||x>4.02||z<.54||z>5.194||z>4.37&&x<=2.04||z>4.37&&x>=3.36||hypot(x+.95,z-2.2)<.32)return null
 return 'cave'}
 if(level=='steps'&&z<8.33)return x>2.04&&x<3.36?'steps':null
 if(hypot(x,z)>51)return null
 if(z>=5.19&&z<8.33&&x>2.04&&x<3.36)return 'steps'
 if(hypot(x,z)<9.57&&!(z>=8.33&&x>2.04&&x<3.36))return null
 for(let i=0;i<8;i++){
 let a=i*PI/4,v=x*sin(a)+z*cos(a),u=abs(x*cos(a)-z*sin(a))
 if(v>F-1.56&&v<F+.61&&u<11.1&&(i%2||u>.745))return null
 if(v>22.48&&v<23.77&&abs(u-6.018)<1.412)return null
 if(v>8.85&&v<9.48&&u<2.09&&!(x>2.04&&x<3.36&&z>8))return null
 }
 if(x>1.01&&x<4.24&&z>8&&z<8.99&&(x<=2.04||x>=3.36))return null
 for(let [a,b,r] of obs)if((x-a)**2+(z-b)**2<r*r)return null
 return 'hall'
}
