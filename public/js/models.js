// Study models reconstructed from the owner's reference photographs.
// Y is up. Vertex layout: position, albedo, texture coordinates and weight.
function studyMesh(id){
 const {PI,sin,cos,pow,exp}=Math,T=PI*2,data=[];
 const stone=0xc6ae86,pale=0xe2c89e,shade=0x765c48,glass=0x241f1c,iron=0x673823;
 function tri(a,b,c,col){
  const r=(col>>16)/255,g=(col>>8&255)/255,h=(col&255)/255;
  for(const p of [a,b,c])data.push(p[0],p[1],p[2],r,g,h,p[3]||0,p[4]||0,p[5]||0)
 }
 function quad(a,b,c,d,col){tri(a,b,c,col);tri(c,d,a,col)}
 function grid(n,m,fn,col){
  let prev;
  for(let j=0;j<=m;j++){
   const row=Array.from({length:n+1},(_,i)=>fn(i/n,j/m));
   if(j)for(let i=0;i<n;i++)quad(prev[i],prev[i+1],row[i+1],row[i],col);
   prev=row
  }
 }
 function box(x,y,z,w,h,d,col,a=0){
  const p=(i,j,k)=>[x+(i*w*cos(a)+k*d*sin(a))/2,y+j*h/2,z+(k*d*cos(a)-i*w*sin(a))/2];
  const q=[[-1,-1],[1,-1],[1,1],[-1,1]];
  const bot=q.map(([i,k])=>p(i,-1,k)),top=q.map(([i,k])=>p(i,1,k));
  quad(...bot,col);quad(...top,col);
  for(let i=0;i<4;i++){let k=(i+1)%4;quad(bot[i],bot[k],top[k],top[i],col)}
 }
 function lathe(x,z,profile,col,ratio=1,n=80){
  for(let k=1;k<profile.length;k++){
   const [y,r]=profile[k-1],[b,s,c]=profile[k];
   grid(n,1,(u,v)=>[x+(v?s:r)*sin(T*u),v?b:y,z+ratio*(v?s:r)*cos(T*u)],c??col)
  }
 }
 function drum(x,z,r,y,h,col,ratio=1){lathe(x,z,[[y,0],[y,r],[y+h,r],[y+h,0]],col,ratio)}
 function radial(x,z,r,a,y,w,h,d,c){box(x+r*sin(a),y,z+r*cos(a),w,h,d,c,a)}
 if(id==='buz'){
  const rock=0x97887b,concrete=0xb7a593,rim=0xd1baa1;
  drum(0,0,2.42,0,.09,rock,.98);
  for(let i=0;i<8;i++)box(0,.014*i+.012,2.59-i*.11,1.03,.025,.14,concrete);
  drum(0,0,1.28,.08,.63,rock);
  for(let i=0;i<16;i++)radial(0,0,1.29,T*(i+.5)/16,.365,.185,.54,.53,concrete);
  for(let i=0;i<5;i++)box(0,.11+i*.034,1.88-.095*i,1.36,.04,.12,rim);
  box(0,.417,1.31,.77,.35,.09,glass);
  for(let i=-3;i<=3;i++)box(i*.11,.418,1.365,.015,.35,.02,rock);
  lathe(0,0,[[.59,1.24],[.65,1.7],[.79,2.12],[.96,2.41],[1.14,2.53],[1.23,2.55],[1.24,2.36,shade],[1.53,2.41,glass],[1.53,2.61,shade],[1.61,2.63,rim],[1.66,2.5],[1.695,2.17],[1.73,1.54],[1.82,1.19],[1.92,.71],[1.955,0]],concrete,1,112);
  for(let i=0;i<36;i++)radial(0,0,2.47,T*i/36,1.38,.125,.33,.24,rim);
  for(const [y,r] of [[.79,2.125],[.96,2.414],[1.14,2.534],[1.61,2.635]])lathe(0,0,[[y,r],[y+.012,r+.007]],rock);
  const X=-1.26,Z=-2.43;
  box(X,2.19,Z,.58,4.36,.42,rock);
  for(let s of [-1,1]){
   box(X+s*.27,2.27,Z,.105,4.54,.67,rim);
   box(X,2.2,Z+s*.227,.435,4.3,.05,shade);
   for(let j=0;j<24;j++)box(X,.19+j*.124,Z+s*.257,.416,.012,.016,rock);
   box(X,3.84,Z+s*.265,.425,.88,.033,0x593a30);
   const pt=i=>{let a=T*i/10,r=i%2?.087:.207;return[X+sin(a)*r,3.88+cos(a)*r*1.55,Z+s*.29]};
   for(let i=0;i<10;i++)tri([X,3.88,Z+s*.295],pt(i),pt(i+1),0xae271c)
  }
  for(let i=0;i<5;i++)box(X,3.26+i*.23,Z,.46,.041,.59,rim)
 }

 if(id==='tbilisi'){
  drum(0,0,2.59,0,.12,shade,.83);
  drum(0,0,2.51,.12,.19,stone,.83);
  for(let j=0;j<9;j++)box(0,.02+j*.037,2.49-j*.096,1.28,.039,.12,pale);
  function arcade(x,z,r,a,y,w,h){
   const at=(s,b)=>[x+r*sin(a+s/r),b,z+r*cos(a+s/r)];
   const b=y+h-w/2;
   quad(at(-w/2,y),at(w/2,y),at(w/2,b),at(-w/2,b),glass);
   for(let j=0;j<12;j++){
    let u=j*PI/12,v=u+PI/12;
    tri(at(0,b),at(w/2*cos(u),b+w/2*sin(u)),at(w/2*cos(v),b+w/2*sin(v)),glass)
   }
   radial(x,z,r,a,y,w+.047,.043,.09,pale)
  }
  function wing(x,z,r,h,n){
   drum(x,z,r,.29,h,stone);
   drum(x,z,r+.016,h+.26,.038,pale);
   drum(x,z,r-.055,h+.301,.008,shade);
   drum(x,z,r*.75,h+.3,.33,stone);
   drum(x,z,r*.76,h+.63,.035,pale);
   drum(x,z,r*.69,h+.663,.01,shade);
   for(let j=0;j<n;j++)arcade(x,z,r+.009,(j-(n-1)/2)*.31,.52,.15,h*.55);
   for(let j=0;j<17;j++)radial(x,z,r*.75+.01,T*j/17,h+.455,.047,.18,.018,glass)
  }
  wing(-1.33,.61,.89,1.12,6);wing(1.48,.18,.836,1.29,4);
  wing(-1.35,-.69,.74,1.44,3);wing(.94,-.84,.93,1.15,5);
  drum(0,-.46,1.04,.3,2.04,stone,.89);
  for(let s of [-1,1]){
   // Curved stone wall rising from the nave into the vertical bell tower.
   const wall=(u,v,offset)=>[s*(.16+1.64*u),.29+v*(1.64+1.92*pow(1-u,6)+.32*(1-u)),.73-.94*u*u+offset];
   for(let d of [0,-.25])grid(48,1,(u,v)=>wall(u,v,d),stone);
   grid(48,1,(u,v)=>wall(u,1,-.25*v),pale);
   grid(1,1,(u,v)=>wall(0,u,-.25*v),shade);
   for(let k=0;k<7;k++){
    let u=.26+.085*k;
    let [x,y,z]=wall(u,.87,.012);
    box(x,y,z,.054,.18,.025,glass,s*Math.atan(1.15*u))
   }
   box(s*.257,2.24,.36,.16,3.94,.8,pale);
   box(s*.39,2.22,.16,.108,3.86,.57,stone);
   box(s*.235,2.35,-.21,.11,4.18,.3,stone);
   box(s*.22,2.39,.55,.027,4.16,.026,iron);
   box(s*.56,.9,.9,.095,1.2,.14,pale);
  }
  box(0,1.02,.53,.38,1.43,.09,glass);
  box(0,.93,1.05,1.19,.08,.59,shade);
  box(0,.525,1.03,1.09,.39,.34,glass);
  for(let j=-3;j<=3;j++)box(j*.153,.5,1.217,.023,.41,.022,iron);
  for(let k=0;k<3;k++)box(0,2.04+k*.735,.266,.41,.085,.44,iron);
  for(let k=0;k<9;k++){
   const a=PI*k/8;
   box(.222*cos(a),4.43+.254*sin(a),.55,.058,.099,.048,iron);
   box(.222*cos(a),4.43+.254*sin(a),-.06,.058,.099,.048,iron);
   if(k%2===0)box(.222*cos(a),4.43+.254*sin(a),.24,.02,.02,.63,iron)
  }
  for(let i=0;i<6;i++)box((i-2.5)*.061,3.25,.61,.017,2.51,.02,iron);
  for(let k=0;k<13;k++)box(0,2.09+k*.187,.62,.38,.021,.035,iron);
  for(let k=0;k<4;k++)lathe(0,.54,[[2.39+k*.51,.15],[2.46+k*.51,.11],[2.62+k*.51,.089],[2.66+k*.51,0]],0x967047,1,18);
 }
 if(id==='hill'){
  const profile=[[0,266,278],[.04,231,289],[.12,174,297],[.17,120,302],[.27,84,315],[.30,74,318],[.34,87,321],[.41,125,325],[.47,122,328],[.54,145,329],[.68,142,328],[.77,148,327],[.84,167,324],[.94,232,313],[.99,272,298],[1,284,285]];
  function line(u,k){
   const j=profile.findIndex(p=>p[0]>=u);
   if(j<=0)return profile[0][k];
   const a=profile[j-1],b=profile[j];return a[k]+(b[k]-a[k])*(u-a[0])/(b[0]-a[0])
  }
  // Rounded cross sections, varying ridge height and a flatter underside.
  grid(104,80,(u,v)=>{
   const a=T*v,m=sin(a),c=cos(a),top=line(u,1),bot=line(u,2);
   const px=57+395*u,h=(1-Math.sign(c)*pow(Math.abs(c),.63))*.5;
   const py=top+(bot-top)*h;
   const rough=sin(24*u+3*m)*sin(13*m+5*u)*.047+sin(u*49+5*c)*.021;
   const z=pow(Math.max(0,sin(PI*u)),.49)*(1.29+rough+.13*cos(12*u))*Math.sign(m)*pow(Math.abs(m),.68)*(1.1-.3*c);
   return [(px-255)/80,(310-py)/80+rough*.62,z,(px+.018*(255-px))/500,(py*.956+.044*220)/400,1]
  },0xc79751);
  const hut=(x,y,z,w)=>{
   box(x,y,z,w,w*.85,w*.79,0xe1c796);
   for(let side of [-1,1]){
    const p=(i,j)=>[x+i*w*.6,y+w*(i===0?.81:.42),z+w*.49*j];
    quad(p(0,-1),p(side,-1),p(side,1),p(0,1),0x9f4825);
    tri(p(-1,side),p(1,side),p(0,side),0xd6b481)
   }
   box(x,y,z+w*.4,w*.23,w*.38,.014,shade)
  };
  hut(-1.05,2.98,0,.124);hut(-.14,2.28,-.025,.224);hut(-.28,2.235,.135,.13);hut(.24,2.085,0,.112);
 }
 const lo=[Infinity,Infinity,Infinity],hi=[-Infinity,-Infinity,-Infinity];
 for(let i=0;i<data.length;i+=9)for(let k=0;k<3;k++){lo[k]=Math.min(lo[k],data[i+k]);hi[k]=Math.max(hi[k],data[i+k])}
 const extent=Math.max(...hi.map((v,k)=>v-lo[k]));
 for(let i=0;i<data.length;i+=9)for(let k=0;k<3;k++)data[i+k]=(data[i+k]-(hi[k]+lo[k])/2)*2/extent;
 return new Float32Array(data)
}

function createViewer(stage){
 const canvas=document.createElement('canvas');
 canvas.className='model-view';canvas.hidden=true;
 const gl=canvas.getContext('webgl',{antialias:true,alpha:true,preserveDrawingBuffer:true});
 if(!gl||!gl.getExtension('OES_standard_derivatives'))return null;
 const vs=`attribute vec3 pos,color,tex;
 uniform vec2 angles,zoom;
 varying vec3 base,eye,uv,local;
 void main(){
 vec2 s=sin(angles),c=cos(angles);
 vec3 p=vec3(pos.x*c.y+pos.z*s.y,pos.y,pos.z*c.y-pos.x*s.y);
 eye=vec3(p.x,p.y*c.x+p.z*s.x,p.z*c.x-p.y*s.x);
 local=pos;base=color;uv=tex;
 gl_Position=vec4(eye.xy*zoom,-eye.z*.35,1.-eye.z*.115);
 }`;
 const fs=`#extension GL_OES_standard_derivatives : enable
 precision highp float;
 varying vec3 base,eye,uv,local;
 uniform sampler2D photo;
 uniform float ready;
 float hash(vec3 p){
 p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);
 }
 void main(){
 vec3 n=normalize(cross(dFdx(eye),dFdy(eye)));
 vec3 light=normalize(vec3(-.55,.8,.64));
 float direct=max(dot(light,n),0.);
 float rim=pow(1.-clamp(n.z,0.,1.),3.);
 float grain=hash(floor(local*410.))-.5;
 vec3 ink=mix(base,texture2D(photo,uv.xy).rgb,uv.z*ready);
 vec3 warm=vec3(.99,.89,.76);
 vec3 lit=vec3(.46,.46,.49)+warm*direct*.72+vec3(.14,.15,.19)*max(0.,dot(n,normalize(vec3(.95,.38,-.45))));
 lit+=rim*.13+grain*.063;
 lit*=.87+.13*smoothstep(-1.,.15,local.y);
 gl_FragColor=vec4(ink*mix(lit,.61+.48*lit,uv.z),1.);
 }`;
 const program=gl.createProgram();
 for(const [type,src] of [[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){
  const shader=gl.createShader(type);gl.shaderSource(shader,src);gl.compileShader(shader);
  if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))return null;
  gl.attachShader(program,shader)
 }
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))return null;
 gl.useProgram(program);gl.enable(gl.DEPTH_TEST);
 const u=k=>gl.getUniformLocation(program,k);
 const angles=u('angles'),zoom=u('zoom'),ready=u('ready');
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());
 ['pos','color','tex'].forEach((key,i)=>{
 const a=gl.getAttribLocation(program,key);gl.enableVertexAttribArray(a);
 gl.vertexAttribPointer(a,3,gl.FLOAT,false,36,i*12)
 });
 gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
 gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
 for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([255,255,255,255]));
 stage.append(canvas);
 let id='',count=0,rx=0,ry=0,frame=0;
 function paint(){
 frame=0;if(!id||canvas.hidden||!canvas.clientWidth||!canvas.clientHeight)return;
 const dpi=Math.min(devicePixelRatio||1,2);
 const w=Math.round(canvas.clientWidth*dpi),h=Math.round(canvas.clientHeight*dpi);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 const scale=Math.min(w,h)*(id==='hill'?.415:.38);
 gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.viewport(0,0,w,h);
 gl.uniform2f(angles,(rx+(id==='hill'?-4:-14))*Math.PI/180,(ry+(id==='hill'?0:id==='buz'?-18:-14))*Math.PI/180);
 gl.uniform2f(zoom,scale*2/w,scale*2/h);gl.drawArrays(gl.TRIANGLES,0,count)
 }
 function queue(){if(!frame)frame=requestAnimationFrame(paint)}
 return {
 use(key,img){
 id=key;canvas.hidden=!id;if(!id)return;
 const vertices=studyMesh(key);count=vertices.length/9;
 gl.bufferData(gl.ARRAY_BUFFER,vertices,gl.STATIC_DRAW);
 gl.uniform1f(ready,0);
 if(id==='hill'){
 const load=()=>{if(id!==key||!img.naturalWidth)return;
 gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);gl.uniform1f(ready,1);queue()};
 if(img.complete)load();else img.addEventListener('load',load,{once:true})
 }
 queue()
 },
 draw(x,y){rx=x;ry=y;queue()}
 }
}