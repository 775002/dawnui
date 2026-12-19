// Generated from site/moss/viewer.html by component-studio/models/build.mjs
/* 550W · procedural exhibit. Right-handed, Y up, Z towards the viewer.
   Derived design stations are not film dimensions. 100 stations = 1 scene unit.
   X/Y are indexed against the frontal survey; Z=0 at the trunnion centre. */
const Forge550 = function Forge550(T,batched=true){
 const V=T.Vector3,Q=T.Quaternion, {min,max,PI,sin,cos,abs,sqrt}=Math, TAU=PI*2;
 const place=(x=0,y=0,z=0)=>new V(x-250,460-y,z),vec=a=>place(...a), zero=new V(0,0,0);
 const stock={
   porcelain:[0xdddcd4,.29,.495],shell:[0xbfbdb6,.40,.48], enamel:[0xd6d4cd,.33,.48], cold:[0xb1b1ad,.39,.5], dust:[0x999993,.42,.5],
   iron:[0x737471,.72,.41], zinc:[0x9a9c98,.78,.39], silver:[0xc9c8c0,.84,.27], polish:[0xdde6ee,.93,.16],
   black:[0x26282a,.42,.42],gun:[0x404447,.78,.32], rubber:[0x202125,.08,.68],void:[0x0d0e10,.11,.64],
   ink:[0x24272c,.2,.64], snow:[0xe0e3df,.12,.63], red:[0xb11d1b,.26,.43], copper:[0xb17d57,.71,.37],
   lens:[0x100f16,.24,.12], redglass:[0x640307,.23,.117],light:[0xf31a0f,.1,.23,0xff0401,2.04],
   pinpoint:[0xffb68a,.05,.13,0xff1a08,2.3], filament:[0x822109,.06,.18,0xff9754,1.31], ticker:[0xff592d,.25,.21,0xff2307,.84],
   glassGlow:[0x455672,.05,.2,0x98c5f1,1.2],secondary:[0x781714,.28,.2,0xe02310,.29],
   panel:[0x141e28,.24,.21,0x152633,.26],led:[0xadb5b1,.16,.32,0xc5e2ff,1.82]
 };
 const mat={}, swatches={};
 for(const [name,[color,metalness,roughness,emissive=0,emissiveIntensity=1]] of Object.entries(stock)){
  const M=new T.MeshStandardMaterial({name,color,roughness,metalness,emissive,emissiveIntensity});
  mat[name]=M;swatches[name]=[color,metalness,roughness];
 }
 mat.glass=new T.MeshPhysicalMaterial({name:'Silica · optical dome',color:0x78889c,metalness:.29,roughness:.052,transparent:true,opacity:.116,depthWrite:false,clearcoat:.62,clearcoatRoughness:.069,ior:1.46});
 mat.rose=new T.MeshPhysicalMaterial({name:'Silica · scarlet window',color:0xe72915,roughness:.085,metalness:.26,transparent:true,opacity:.32,depthWrite:false,clearcoat:.79});
 const model=new T.Group();model.name='550W / study';model.scale.setScalar(.01);
 const anchors=new WeakMap([[model,zero]]), names=new Map(), buckets=new Map();
 const num={parts:0,triangles:0,joints:0};
 const add=(p,n,at=[250,460,0],grade='observed')=>{
   const g=new T.Group();g.name=n;
   const v=vec(at);g.position.copy(v).sub(anchors.get(p));anchors.set(g,v);g.userData={grade};
   p.add(g);num.joints++;return g;
 };
 const basis={
  F:new Q(),B:new Q().setFromAxisAngle(new V(0,1,0),PI),
  R:new Q().setFromAxisAngle(new V(0,1,0),PI/2),L:new Q().setFromAxisAngle(new V(0,1,0),-PI/2),
  U:new Q().setFromAxisAngle(new V(1,0,0),-PI/2),D:new Q().setFromAxisAngle(new V(1,0,0),PI/2)
 };
 // Planar coordinates are seen from outside each face; the shell is positive
 // extrusion along that panel's local normal. No printed picture planes.
 const xyz=(d,x,y,z)=>d==='F'?[x,y,z]:d==='B'?[-x,y,-z]:d==='R'?[z,y,-x]:d==='L'?[-z,y,x]:d==='U'?[x,-z,y]:[x,z,-y];
 const lookup=new Map();
 function cached(id,gen){if(!lookup.has(id))lookup.set(id,gen());return lookup.get(id)}
 function emit(g,n,m,G,at=[250,460,0],q=basis.F,scale=[1,1,1]){
   const material=typeof m==='string'?mat[m]:m;
   if(!material)throw Error('Unknown paint '+m+' · '+n);
   const V0=vec(at).sub(anchors.get(g));
   const tri=(G.index?.count||G.attributes.position.count)/3;num.parts++;num.triangles+=tri;
   if(!batched){
     const mesh=new T.Mesh(G,material);mesh.name=n;mesh.position.copy(V0);mesh.quaternion.copy(q);mesh.scale.fromArray(scale);
     mesh.castShadow=!material.transparent;mesh.receiveShadow=true;g.add(mesh);return mesh;
   }
   if(!buckets.has(g))buckets.set(g,new Map());
   const parts=buckets.get(g);
   if(!parts.has(material))parts.set(material,{P:[],N:[],I:[],list:[]});
   const B=parts.get(material),P=G.attributes.position,N=G.attributes.normal,o=B.P.length/3;
   B.list.push([n,B.I.length/3,tri]);const a=new V();
   for(let i=0;i<P.count;i++){
     a.fromBufferAttribute(P,i);a.x*=scale[0];a.y*=scale[1];a.z*=scale[2];a.applyQuaternion(q).add(V0);B.P.push(a.x,a.y,a.z);
     a.fromBufferAttribute(N,i);a.x/=scale[0];a.y/=scale[1];a.z/=scale[2];a.applyQuaternion(q).normalize();B.N.push(a.x,a.y,a.z);
   }
   for(let i=0;i<tri*3;i++)B.I.push(o+(G.index?G.index.array[i]:i));
 }
 function finish(){
   for(const [g,parts] of buckets)for(const [material,b] of parts){
    const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(b.P,3));geo.setAttribute('normal',new T.Float32BufferAttribute(b.N,3));geo.setIndex(b.I);geo.computeBoundingSphere();
    const mesh=new T.Mesh(geo,material);mesh.name=g.name+' / '+material.name;mesh.castShadow=!material.transparent;mesh.receiveShadow=true;mesh.userData.ranges=b.list;g.add(mesh);
   }
   buckets.clear();lookup.clear();
 }
 const rect=(x,y,w,h)=>[[x,y],[x+w,y],[x+w,y+h],[x,y+h]];
 function trace(points,r=0,hole=false){
    const sh=hole?new T.Path():new T.Shape(),m=points.length;
    if(!Array.isArray(points[0])){sh.absarc(points[0],-points[1],points[2],0,TAU,true);return sh}
    const rows=points.map(([x,y,rr=r],i)=>{
     const adj=j=>{const p=points[(i+j+m)%m],dx=p[0]-x,dy=p[1]-y,len=Math.hypot(dx,dy),t=min(.475,rr/max(.0001,len));return [x+dx*t,-y-dy*t]};
     return [adj(-1),[x,-y],adj(1),rr];
    });
    sh.moveTo(...rows[0][0]);rows.forEach(([a,b,c,r],i)=>{if(i)sh.lineTo(...a);if(r)sh.quadraticCurveTo(...b,...c)});sh.closePath();return sh;
 }
 function face(g,name,m,points,z,t=4,r=1.5,b=.4,d='F',holes=[],opt={}){
    const sh=trace(points,r);for(const hole of holes)sh.holes.push(trace(hole, min(r,opt.hr??1.75),true));
    b=min(b,t*.42);const seg=opt.seg||(r>3.5?4:2);
    const geom=new T.ExtrudeGeometry(sh,{depth:t-2*b,bevelEnabled:b>.0001,bevelSegments:(b>1.35?2:1),bevelThickness:b,bevelSize:b,curveSegments:seg,steps:1});
    return emit(g,name,m,geom,xyz(d,0,0,z-t+b),basis[d]);
 }
 function box(g,n,m,x,y,w,h,z,t=5,r=1.5,b=.38,d='F'){
   return face(g,n,m,rect(x,y,w,h),z,t,r,b,d)
 }
 function bar(g,n,m,a,b,r,R=r,segments=16){
   const u=vec(a),w=vec(b),v=w.clone().sub(u),len=v.length(),ratio=R/r;
   const q=new Q().setFromUnitVectors(new V(0,1,0),v.normalize());
   const geom=cached('c'+segments+'_'+ratio.toFixed(4),()=>new T.CylinderGeometry(ratio,1,1,segments,1));
   return emit(g,n,m,geom,a.map((x,i)=>(x+b[i])*.5),q,[r,len,r])
 }
 function drum(g,n,m,d,x,y,z,r,t=1,R=r,N=40){
   return bar(g,n,m,xyz(d,x,y,z-t),xyz(d,x,y,z),R,r,N)
 }
 function torus(g,n,m,d,x,y,z,r,t=.6,N=48,J=6){
   const geom=cached('r'+[r,t,N,J].join(':'),()=>new T.TorusGeometry(r,t,J,N));
   return emit(g,n,m,geom,xyz(d,x,y,z),basis[d])
 }
 function washer(g,n,m,d,x,y,z,outer,inner,t=2,ch=.22,N=48){
   const h=min(t*.41,(outer-inner)*.35,ch);
   const path=[[inner,0],[inner+h,h],[outer-h,h],[outer,0],[outer,-t+h*2],[outer-h,-t+h],[inner+h,-t+h],[inner,-t+h*2],[inner,0]];
   const geom=cached('w'+[outer,inner,t,h,N].join(':'),()=>new T.LatheGeometry(path.slice().reverse().map(([r,z])=>new T.Vector2(r,z-h)),N).rotateX(PI/2));
   return emit(g,n,m,geom,xyz(d,x,y,z),basis[d]);
 }
 function cable(g,n,m,pts,r,segments=32,N=9){
   const origin=vec([250,460,0]);
   const curve=new T.CatmullRomCurve3(pts.map(vec),false,'centripetal');
   return emit(g,n,m,new T.TubeGeometry(curve,segments,r,N,false));
 }
 function stripe(g,n,m,d,p,q,z,w=.6,depth=.3){
   const ang=Math.atan2(q[1]-p[1],q[0]-p[0]),len=Math.hypot(q[0]-p[0],q[1]-p[1]);
   const rot=basis[d].clone().multiply(new Q().setFromAxisAngle(new V(0,0,1),-ang));
   return emit(g,n,m,cached('cube',()=>new T.BoxGeometry(1,1,1)),xyz(d,(p[0]+q[0])/2,(p[1]+q[1])/2,z),rot,[len,w,depth]);
 }
 function screw(g,d,x,y,z,r=2.25,bright=false){
   drum(g,'Captive / socket','void',d,x,y,z+.21,r,.57,r,14);
   if(r>1.41){drum(g,'Captive / chamfer',bright?'silver':'iron',d,x,y,z+.38,r*.78,.44,r*.91,14);
   drum(g,'Captive / hex','black',d,x,y,z+.44,r*.38,.16,r*.38,6);}
 }
 function dots(g,d,x,y,z,cols,rows,dx=3.1,dy=3.5,r=.63){
   for(let a=0;a<rows;a++)for(let b=0;b<cols;b++)drum(g,'Perforation / recess','black',d,x+b*dx+(a%2)*dx*.43,y+dy*a,z+.08,r,.31,r,8);
 }
 function latch(g,d,x,y,w,h,z,m='cold'){
   box(g,'Access / seat','black',x,y,w,h,z,1.6,min(w,h)*.24,.2,d);
   box(g,'Access / tongue',m,x+1.1,y+.85,w-2.2,h-2.2,z+1.25,2.4,min(w,h)*.21,.27,d);
   stripe(g,'Access / key','iron',d,[x+w*.28,y+h*.76],[x+w*.72,y+h*.76],z+1.39,max(.67,h*.05));
   if(h>15)screw(g,d,x+w/2,y+h*.26,z+1.26,min(w*.21,2.3),true)
 }
 // Mechanical stencil type as extruded strokes. No font or raster assets.
 const font={
  '0':'012587630','1':'147 13','2':'012543678','3':'012543 5876','4':'0345 258','5':'210345876','6':'2103678543','7':'01258','8':'012587630 345','9':'5430125876',
  '!':'14 78',A:'6301258 345',B:'036785430 1254',C:'2103678',D:'0367521 01',E:'2103678 345',F:'21036 345',G:'210367854',H:'036 258 345',I:'012 147 678',J:'258763',K:'036 238',L:'03678',M:'6304258',N:'630825',O:'012587630',P:'63012543',Q:'012587630 48',R:'63012543 48',S:'210345876',T:'012 147',U:'0367852',V:'03752',W:'0364852',X:'08 26',Y:'042 47',Z:'012678','-':'35','/':'26',':':'14 47','.':'78'
 };
 function label(g,d,txt,m,x,y,z,h=5,w=.55,s=.115){
   const step=h*w;
   for(const char of txt){
    const parts=(font[char]||'').split(' ');
    for(const str of parts)for(let i=1;i<str.length;i++){
      const p=j=>[x+(str[j]%3)*step*.5,y+Math.floor(str[j]/3)*h*.5];
      stripe(g,'Stamp / '+txt,m,d,p(i-1),p(i),z,h*s,.085);
    }
    x+=step+h*.23;
   }
 }
 function rules(g,d,x,y,z,w,rows=3,m='ink',h=1.27){
   for(let i=0;i<rows;i++)stripe(g,'Legend / rule',m,d,[x,y+i*h],[x+w*(1-.16*(i%3)),y+i*h],z,h*.43,.1)
 }
 return {T,V,Q,PI,TAU,place,xyz,rect,basis,emit,model,add,anchors,mat,stock,num,face,box,bar,drum,torus,washer,cable,stripe,screw,dots,latch,label,rules,finish}
};
/* Front and aft frame, machined side panels, bottom service connectors. */
const case550 = function case550(F,r){
 const {T,PI,TAU,model,add,rect,face,box,bar,drum,torus,washer,cable,stripe,screw,dots,latch,label,rules}=F;
 const {body:g,frame:f,visor:p,back:b,port:l,starboard:s,drawer:h,web:w,aux:a}=r;
 const ink='ink',dark='black',hull='shell',light='enamel';
 const outline=[[38,407],[280,407],[286,414],[286,553],[256,584],[256,719],[274,744],[274,757],[265,760],[63,760],[39,758]];
 const cap=[[37,406],[280,406],[286,411],[286,551],[257,582],[257,719],[276,741],[276,757],[237,757],[234,771],[108,771],[104,757],[37,757],[37,486],[63,456],[40,431]];
 const field=[[54,481],[54,471],[105,420],[273,420],[275,548],[246,579],[246,733],[224,753],[136,753],[136,643],[111,611],[108,574],[110,483]];
 const ringed=[[36,486],[36,475],[91,418],[92,406],[280,406],[286,410],[286,550],[258,581],[258,724],[276,742],[276,757],[232,757],[232,771],[107,771],[107,757],[37,757],[37,551],[45,486]];
 const rimhole=[[46,485],[46,472],[101,420],[275,420],[275,546],[247,578],[247,732],[226,754],[135,754],[135,673],[127,673],[127,646],[135,646],[135,610],[106,570],[67,570],[67,493]];
 // The lowest shelf and aft shoulder are inset in the side elevation.
 face(g,'Cast body / full spine',hull,outline,85,200,8,1.66);
 face(g,'Cast body / rear extension',hull,[[42,407],[277,407],[284,415],[284,553],[255,584],[255,682],[38,682],[38,415]],-107,57,8,1.31);
 face(g,"Cast body / lower sloped heel","cold",[[162,663],[-83,663],[-83,729],[-82,757],[102,757],[113,816],[119,816]],245,190,6,1.34,"R");
 // Structural shoulder around the side bearing.
 face(g,'Shoulder / broad insert','cold',[[-106,425],[91,425],[94,747],[71,771],[-111,772]],251,184,8,1.4,'R');
 // The removable front bulkhead conceals the inferred internal cartridge.
 face(f,'Front block / bezel seat','dust',cap,118,35,4,1.15,'F',[rect(61,430,182,310)],{hr:6});
 face(f,'Front block / recessed return',hull,cap,126,9,4,.88);
 face(f,'Front block / graphite gasket','iron',rimhole,127,8,4,.52);
 face(f,'Front block / ceramic liner','porcelain',field,128.1,8,4,.43);
 face(f,'Front block / raised rim',light,ringed,137,13,5,1.03,'F',[rimhole],{hr:4});
 face(f,'Front block / bottom rail',hull,[[36,491],[66,492],[66,757],[39,757]],136.6,16,3,.55);
 box(f,'Upper alignment notch','cold',39,423,35,58,111,40,5,1.05);
 face(f,'Corner / white diagonal spall guard',hull,[[39,424],[47,412],[60,410],[77,428],[57,447]],139,32,3,1.24);
 face(f,'Corner / lock receiver','iron',[[39,420],[49,410],[71,431],[60,441]],141,9,3,.51);
 face(f,'Corner / lock blade',light,[[42,419],[49,412],[68,430],[60,438]],145,9,3,.82);
 stripe(f,'Chamfer / graphite edge','iron','F',[51,477],[102,425],132,3,4);
 stripe(f,'Chamfer / sliding runner','silver','F',[56,472],[90,437],136,2.3,7);
 for(const [x,y] of [[58,477],[106,426],[269,426],[115,766],[228,766],[243,611],[144,744],[224,746],[143,696],[238,584],[73,673],[132,647],[128,574],[74,494],[248,425]])screw(f,'F',x,y,y>755?137:128.3,y>755?2.24:1.62);
 latch(f,'F',236,405.5,16.5,29,137,'shell');
 box(f,'Upper nameplate / back',ink,107,408.5,69,8.3,137.48,1,1,.14);
 box(f,'Upper nameplate / right',hull,126,409.1,49,7.1,137.8,.63,.3,.05);
 label(f,'F','550W','snow',109,410.28,137.74,4.3,.65,.151);
 label(f,'F','MANNED ORBITAL SPACE STATION',ink,127,409.75,138,1.86,.55,.16);
 label(f,'F','OPERATING SYSTEM',ink,127,413,138,1.83,.52,.15);
 label(f,'F','SYSTEM 01',ink,64,477.1,128.56,2.06,.56,.16);
 rules(f,'F',165,447,128.44,26,4,ink,1.45);
 rules(f,'F',142,614,128.44,11,2);rules(f,'F',170,634.7,128.4,34,3,ink,1.23);
 box(f,'Keyed side tab','zinc',256,509,19,29,130.1,5,2.25,.65);
 for(const y of [515,532]){drum(f,'Keyed side tab / boss','iron','F',260,y,131.65,4,3);screw(f,'F',260,y,131.8,2.4,true)}
 box(f,'Side trim / index','shell',272.1,452,7.3,17,139.3,9,2,.48);
 // Asymmetric lower port truss, with five real through-openings.
 const grill=[[69,575],[101,575],[128,610],[128,642],[120,642],[120,673],[128,673],[128,751],[69,751]];
 const windows=[[[85,587],[94,587],[113,615],[113,630],[85,630]],rect(84,636,29,43),[[84,686],[113,686],[113,700],[91,720],[84,720]],[[88,731],[111,711],[121,711],[121,733],[88,733]],rect(88,739,33,7)];
 face(w,'Port truss / rubber liner','rubber',grill,137.8,14,5,.91);
 face(w,'Port truss / pierced alloy','iron',grill,146,7,5,.79,'F',windows,{hr:3.2});
 for(const [x,y] of [[75,586],[76,745],[122,615],[123,680],[77,738]])screw(w,'F',x,y,146.1,1.46);
 bar(w,'Port truss / diagonal','zinc',[89,589,139.5],[112,627,140],1.58);
 cable(w,'Port truss / harness','gun',[[84,636,139.7],[105,644,140],[101,659,140],[107,676,140],[105,698,140]],1.54,24);
 for(let y of [644,668,698,712,721,728])bar(w,'Port truss / rib','iron',[85,y,139.3],[121,y,139.3],1.15);
 for(let x of [94,101,110,116])bar(w,'Port truss / ferrule','zinc',[x,714,141.3],[x,730,141.3],2.02,2.02,8);
 box(f,'Panel latch / lower','dust',131.5,703,7,30,131.2,7,2,.57);
 box(f,'Panel latch / bridge',hull,119,649,26,18,134,9,1.9,.63);
 stripe(f,'Panel latch / key',ink,'F',[140,652],[140,662],134.5,2,.4);
 // Two small upper transducers, and the H50 control cassette.
 drum(p,'Upper port / cavity','gun','F',143.5,452.8,129.1,17.2,5);
 washer(p,'Upper port / rim','silver','F',143.5,452.8,132.6,17.5,13.1,4,.54);
 drum(p,'Upper port / mouth','void','F',143.5,452.8,130.4,13.45,3);
 washer(p,'Upper port / inner rim','zinc','F',143.5,452.8,131.6,12.55,10.2,1.8,.33);
 dots(p,'F',136.8,446.2,130.65,4,4,4,4,1.31);
 for(let i=0;i<5;i++)screw(p,'F',143.5+15.1*Math.cos(i*TAU/5),452.8+15.1*Math.sin(i*TAU/5),132.8,1.1);
 box(f,'Main optic / telltale socket','dust',182,599,6,19,130.4,3,1.5,.38);
 box(f,'Main optic / telltale','led',183,608,4,7,131.2,1.75,1,.16);
 face(f,'H50 / casting','zinc',[[168,646],[179,645],[181,641],[221,641],[224,645],[235,646],[235,717],[206,746],[168,746]],134.3,11,4,.9);
 box(f,'H50 / display well','gun',169,647,65,41,137.2,6,4,.61);
 box(f,'H50 / bezel','silver',173,648,57,38,139,5,3,.67);
 box(f,'H50 / panel','panel',177,651,49,31,139.8,2,2.5,.23);
 for(let x of [171,232])for(let y of [648,686])screw(f,'F',x,y,137.1,1.45,true);
 for(let i=0;i<6;i++){
    const w0=([29,23,32,17,27,31])[i];
    const glyph=add(f,'Display / raster '+(i+1),[181,656+i*3.84,140],'simulation');
    r.rows.push(glyph);
    stripe(glyph,'Display / readout','glassGlow','F',[181,656+i*3.84],[181+w0,656+i*3.84],140.04,.93,.11);
    stripe(glyph,'Display / status','glassGlow','F',[214,656+i*3.84],[220,656+i*3.84],140.04,.7,.11);
 }
 box(f,'H50 / tab','gun',189,686,26,4,137,5,1.4,.35);
 for(let y of [703.5,722]){
  drum(f,'H50 / port seat','gun','F',183,y,135.3,7.6,4);
  washer(f,'H50 / polished port','polish','F',183,y,138.6,6.2,4.53,3.75,.41,24);
  drum(f,'H50 / port','void','F',183,y,135.8,4.54,5);
 }
 for(const [x,y] of [[204,699],[229,714],[169,738],[197,744]])screw(f,'F',x,y,134.36,1.4);
 label(f,'F','H50',ink,195,707.1,134.5,10.4,.58,.136);
 rules(f,'F',194,721.1,134.45,23,2,ink,1.25);
 stripe(f,'H50 / dot','red','F',[214,721],[216,721],134.66,1.1,.21);
 box(f,'H50 / indicator slot','black',199,730,3,11,134.9,1.4,.99,.24);
 // Outboard auxiliary block: projecting rectangular module with a red stripe.
 box(a,'Auxiliary / liner','gun',10,491,99,74,146,66,5,1.3);
 box(a,'Auxiliary / shell',hull,9,491,97,73,158,54,5.2,1.4);
 box(a,'Auxiliary / left flange','dust',10,493,19,70,162,14,2.6,.55);
 box(a,'Auxiliary / label cover','cold',70,493.2,33.7,67.5,163,12,4,.94);
 box(a,'Auxiliary / silver mounting','zinc',28,493,41,69,161,11,2.5,.86);
 drum(a,'Auxiliary / recess','black','F',42,527,165.3,24.5,12,24.5,64);
 washer(a,'Auxiliary / lip','silver','F',42,527,169,23.2,20.6,5,.52);
 drum(a,'Auxiliary / optic','lens','F',42,527,167.8,20.7,5,20.7,56);
 washer(a,'Auxiliary / inner lip','gun','F',42,527,169.7,19.6,16.8,4.8,.31);
 box(a,'Auxiliary / window','redglass',25.5,520.8,33,12.4,170.37,3.2,3,.36);
 for(let i=0;i<7;i++)box(a,'Auxiliary / diode '+(i+1),'ticker',27+i*4.31,524.4,3.9,5.15,171,1.3,.84,.12);
 for(let i=0;i<7;i++){
   box(a,'Auxiliary / filament '+(i+1),'filament',27.23+i*4.31,526.04,3.58,1.92,171.3,.71,.47,.09);
 }
 for(let x of [28,36,48])screw(a,'F',x,537.8,168.6,1.66,true);
 for(let xy of [[32,498],[62,498],[94,499],[32,553],[61,555]])screw(a,'F',...xy,xy[0]===94?163.3:161.1,1.88,true);
 rules(a,'F',73,512,163.18,26,3,ink,1.2);box(a,'Auxiliary / legend',ink,75,530,22.3,10,163.5,1.12,.75,.15);
 rules(a,'F',76.4,532,163.7,20,3,'snow',2.1);
 // Starboard, port and aft data are cross-checked against independent
 // physical-model views; apparent recesses have genuine depth.
 face(s,'Side / upper rib',hull,[[-102,407],[73,407],[73,544],[29,559],[-78,559],[-102,548]],289,16,8,1.18,'R');
 box(s,'Side / seam','iron',-105,417,4,129,288.2,2,1,.3,'R');
 box(s,'Side / front catch','zinc',-122,427,20,123,288,6,3,.45,'R');
 latch(s,'R',-119,624,14,43,258,'zinc');latch(s,'R',120,624,14,43,256,'zinc');
 for(let xy of [[-57,424],[36,475],[66,491],[-50,446]])screw(s,'R',...xy,289.3,xy[0]===36?4:6,true);
 dots(s,'R',-50,456,289.1,4,17,3.33,3.8,.82);
 box(s,'Side / index slot','dust',-32,537,55,4,289.5,1,1.9,.16,'R');
 box(s,'Side / aft filter frame','iron',109,412,55,94,288,9,4,.7,'R');
 box(s,'Side / aft filter',hull,111,414,51,90,289.5,6,3,.84,'R');
 dots(s,'R',138,449,289.55,4,8,5.4,5.6,1.28);
 stripe(s,'Duct / seal','ink','R',[139,414],[162,439],289.81,.87);
 for(let xy of [[115,418],[157,418],[115,498],[157,498]])screw(s,'R',...xy,289.5,1.9,true);
 for(let i=0;i<3;i++)box(s,'Side / routing slot','dust',151,521+28*i,10,24,256.1,6,3.6,.42,'R');
 // Port extension, signal housing and outer access hatch.
 face(l,'Port / flange','cold',[[-159,414],[85,414],[85,529],[42,561],[42,764],[-143,764],[-143,684],[-161,675]],-34,19,6,1.1,'L');
 box(l,'Port / lower locker','gun',-105,653,130,152,-32,11,5,.85,'L');
 box(l,'Port / lower locker paint','iron',-100,658,122,140,-30.5,7,3,.83,'L');
 box(l,'Port / caution','red',-77,747,24,38,-30,3,2,.49,'L');
 label(l,'L','!',light,-68,754,-29.65,11);
 face(l,'Port / gasket',dark,[[-109,523],[7,520],[35,556],[35,638],[22,662],[-109,668]],-32,14,8,.94,'L');
 face(l,'Port / panel',hull,[[-108,526],[7,526],[33,557],[33,637],[21,659],[-105,665]],-27,9,5,.97,'L');
 face(l,'Port / removable lid','cold',[[-97,538],[2,533],[20,553],[20,632],[12,648],[-97,658]],-24,6,4,.66,'L');
 latch(l,'L',-64,534,47,13,-22.8,hull);
 label(l,'L','H50',ink,-77,576,-23.63,23,.55,.119);
 rules(l,'L',-74,603,-23.62,42,2,ink,2.3);
 latch(l,'L',-62,633,49,14,-22.7,'zinc');latch(l,'L',-9,566,17,35,-22.5,'zinc');
 for(let xy of [[12,544],[10,647],[-89,647],[-89,544],[-68,448],[-11,462]])screw(l,'L',...xy,-23.56,2.63,true);
 box(l,'Port / auxiliary spine','cold',10,499,93,62,-17,24,4,1.1,'L');
 box(l,'Port / silver cover','zinc',30,504,100,54,-10,12,3,.56,'L');
 for(let xy of [[38,512],[38,551],[119,512],[119,551]])screw(l,'L',...xy,-9.78,2.84,true);
 stripe(l,'Port / lid split',ink,'L',[-125,417],[-125,510],-33.7,1);
 // Aft service-cassette wall.
 box(b,'Aft / perimeter','cold',-276,406,235,281,175,22,8,1.12,'B');
 box(b,'Aft / inset','iron',-255,419,197,193,175.85,4,8,.65,'B');
 box(b,'Aft / ceramic panel',hull,-254,420,195,191,177.6,3.1,8,.85,'B');
 box(b,'Aft / fascia','dust',-275,615,234,69,176.5,5,3,.7,'B');
 for(const x of [-248,-86]){
  latch(b,'B',x,407,20,32,179,'shell');latch(b,'B',x,602,20,25,179,'cold');
 }
 label(b,'B','H50','ink',-237,455,177.77,26,.52,.129);
 rules(b,'B',-237,487,177.77,47,3,ink,1.56);
 box(b,'Aft / service label','ink',-162,493,76,49,177.95,1.1,.75,.1,'B');
 for(let i=0;i<9;i++)for(let j=0;j<4;j++){
    stripe(b,'Legend / status code','snow','B',[-160+18.2*j,495+i*5.2],[-144+18.2*j,495+i*5.2],178.19,3.46,.11);
    stripe(b,'Legend / code','ink','B',[-157+18.2*j,495+i*5.2],[-151+18.2*j+i%3,495+i*5.2],178.33,.95,.12);
 }
 rules(b,'B',-162,554,178,69,5,ink,2.1);
 for(const x of [-266,-50])for(const y of [422,475,552,668])screw(b,'B',x,y,177.12,2.6,true);
 box(b,'Aft / lower bay','gun',-230,680,170,136,144,40,6,1.23,'B');
 box(b,'Aft / lower grille','zinc',-222,687,102,125,147,8,4,.91,'B');
 box(b,'Aft / data card','black',-210,704,81,22,147.4,1.4,1,.23,'B');
 label(b,'B','H50-01','snow',-203,709,147.7,7.8,.6,.14);rules(b,'B',-158,708,147.7,23,4,'snow',2);
 dots(b,'B',-150,743,147.2,5,10,4.8,5.6,1.49);
 box(b,'Aft / auxiliary coupler','cold',-114,691,49,40,148,6.1,2,.74,'B');
 latch(b,'B',-105,738,20,49,148,'dust');latch(b,'B',-104,796,30,14,148,'zinc');
 for(let x of [-71,-83])drum(b,'Aft / port',dark,'B',x,782,149,4.3,7);
 // Underside service drawer and canted connector.
 face(h,'Base / foundation',hull,[[39,752],[277,752],[277,824],[61,824],[39,803]],55,154,7,1.14);
 const apron=[[39,752],[277,752],[277,822],[269,822],[269,789],[255,789],[255,822],[248,822],[248,778],[137,778],[137,824],[95,824],[95,790],[75,790],[75,824],[61,824],[39,803]];
 face(h,'Base / stepped bridge',hull,apron,92,39,4,1.17,'F',[[57,799,8.8]],{seg:12});
 drum(h,'Base / grip well','cold','F',57,799,89,8.79,34);
 drum(h,'Base / grip','dust','F',57,799,89.2,6.1,8);
 for(const [x,w] of [[76,18],[256,12]]){
   box(h,'Base / relief slot','iron',x,791,w,31,79,25,1,.37);
   box(h,'Base / relief insert','gun',x+2.5,795,w-5,27,82,9,1,.39);
   box(h,'Base / keeper','zinc',x,791,w,3,90,13,1,.3);
 }
 box(h,'Base / inlet','dust',138,780,109,42,57,4,3,.58);
 face(h,'Base / inlet cover','cold',[[143,785],[197,785],[197,830],[143,830]],70,16,3,.62,'F',[[159,802,8.3],[185,802,8.3]],{seg:12});
 for(let x of [159,185]){
   drum(h,'Base / receptacle','iron','F',x,802,61,8.1,10);
   washer(h,'Base / fluted ring','silver','F',x,802,64,7.8,5.9,6,.34,24);
   screw(h,'F',x,802,61.1,4.16,true)
 }
 rules(h,'F',155,817,70.2,22,3,'iron',1.9);
 drum(h,'Base / mini inlet','black','F',222,804,59,9.5,7);washer(h,'Base / mini inlet rim','zinc','F',222,804,60.5,9.8,5.4,2.41);
 box(h,'Base / status bridge','gun',100,820,90,16,55,53,3,.55);
 box(h,'Base / status tray',hull,88,834,118,30,58,83,5,.92);
 box(h,'Base / status channel','gun',94,840,106,18,59,4,3,.48);
 box(h,'Base / status left','cold',98,842,24,14,60.8,5,1,.36);
 box(h,'Base / status inset','iron',103,843,17,12,61.2,2,1,.29);
 box(h,'Base / status right','iron',133,842,60,14,60,4,2,.41);
 for(let x of [136,171])stripe(h,'Base / key','gun','F',[x,844],[x,854],60.31,1.7);
 box(h,'Base / telltale','secondary',180,843,11,10,60.7,4,2,.31);
 face(h,'Base / angled plug',hull,[[245,823],[274,817],[324,860],[324,897],[294,903],[250,865]],31,106,7,1.36);
 face(h,'Base / patch socket','iron',[[254,857],[266,843],[308,882],[295,895]],33,7,2,.65);
 face(h,'Base / socket lid','cold',[[259,856],[266,848],[303,882],[296,890]],35,6,2,.74);
 stripe(h,'Base / slot',ink,'F',[279,843],[308,869],32.1,2);
 box(h,'Base / joint bed','iron',-31,758,114,61,281,14,6,1,'R');
 box(h,'Base / joint hatch','shell',-27,762,105,53,284,9,4,1.25,'R');
 box(h,'Base / hatch center','zinc',-19,770,86,35,284.5,2,3.3,.44,'R');
 face(h,'Base / bent return','silver',[[278,797],[287,797],[290,815],[322,848],[321,862],[275,824]],20,85,3,.72);
 for(const x of [258,317])screw(h,'F',x,x===258?831:887,31.4,2.72);
};
const optics550 = function optics550(F,r){
 const {T,TAU,PI,face,box,drum,torus,washer,bar,add,screw,dots,label,stripe,emit,place,basis}=F;
 const g=r.visor,l=r.lens,t=r.trim,a=r.aperture,c=r.carriage,X=185,Y=529;
 const disc=(g,n,m,z,rad,h=2)=>drum(g,n,m,'F',X,Y,z,rad,h,rad,88);
 const lathe=(g,n,m,z,o,i,h=2,b=.23)=>washer(g,n,m,'F',X,Y,z,o,i,h,b,96);
 const arc=(r,ang)=>[X+r*Math.cos(ang*PI/180),Y+r*Math.sin(ang*PI/180)];
 const band=(g,n,m,z,outer,inner,start,end,h=2)=>{
   const a=[],steps=Math.ceil((end-start)/5);
   for(let i=0;i<=steps;i++)a.push(arc(outer,start+(end-start)*i/steps));
   for(let i=steps;i>=0;i--)a.push(arc(inner,start+(end-start)*i/steps));
   face(g,n,m,a,z,h,0,.19);
 };
 const poly=[[146,482],[230,443],[245,442],[256,451],[260,462],[245,541]];
 for(let i=0;i<=32;i++)poly.push(arc(60.2,14+i*216/32));
 face(g,'Orbital / raised graphite gasket','gun',poly,132,7.2,2.35,.77);
 face(g,'Orbital / asymmetric machined shroud','zinc',poly,136.7,5.1,2.15,.69,'F',[[X,Y,44.8],[240,461,12.9]],{seg:20});
 drum(g,'Upper grille / well','black','F',240,461,133.6,13,3,13,44);
 washer(g,'Upper grille / chamfer','silver','F',240,461,138.6,15.7,12.4,4,.56);
 washer(g,'Upper grille / inset','iron','F',240,461,135.4,12.5,9.7,2,.21);
 for(let i=-3;i<=3;i++)for(let j=-3;j<=3;j++){
  if(i*i+j*j<11)torus(g,'Upper grille / mesh','zinc','F',240+i*2.48,461+j*2.48,134.3,1.03,.19,6,4);
 }
 band(g,'Orbital / outer mount','black',134,71.4,60.7,41,232,5.8);
 band(g,'Orbital / bright rim','silver',140,68.9,63.1,48,229,7);
 band(g,'Orbital / isolated return','zinc',140.41,63,58.4,48,219,4.77);
 band(g,'Orbital / inner trim','iron',138.8,57.2,55.2,57,221,3.1);
 for(let theta of [46,223]){
   const a=arc(66,theta),b=arc(81,theta);
   stripe(g,'Orbital / raised index','zinc','F',a,b,139.8,9.2,5.2);
   screw(g,'F',...a,143.4,1.84,true);
 }
 const flash=arc(83,223);drum(g,'Orbital / index diode','led','F',...flash,144.2,2.2,5);
 box(g,'Orbital / slider bed','iron',227,486,5,19,137,2,2,.25);
 box(g,'Orbital / slider','zinc',227.6,487,3.8,17,137.25,1.4,1,.21);
 for(let y of [489,500])screw(g,'F',229.5,y,137.45,1.01);
 // Floating ring and lens barrel are separate moving parts.
 disc(c,'Lens / dark well','void',137,46.2,28);
 lathe(t,'Lens / scale drum','iron',140.7,52.3,43.6,6.9,.54);
 lathe(t,'Lens / graduated ring','silver',141.8,51.6,43.8,2.8,.32);
 lathe(t,'Lens / return','gun',143,43.2,36.1,9,.57);
 lathe(t,'Lens / retainer','polish',144,43.3,42,1.36,.25);
 for(const theta of [90,270]){
   const [x,y]=arc(49,theta);
   box(t,'Lens / retaining shoe','zinc',x-9.4,y-4.4,18.8,9,144,5,2,.6);
   for(const hx of [-5.3,5.3])screw(t,'F',x+hx,y,144.1,1.79,true);
 }
 for(let i=0;i<=22;i++){
   const theta=117+5.35*i;
   stripe(t,'Lens / physical engraving',i%7===0?'red':'ink','F',arc(i%4===0?44.7:48,theta),arc(50.95,theta),142.1,i%4===0?1.47:.6,.24);
 }
 for(const ang of [10,49,126,179,213,246,300,339])screw(t,'F',...arc(39.4,ang),143.67,1.77,true);
 lathe(l,'Lens / focus cage','black',146.1,36.6,30.6,11,.34);
 lathe(l,'Lens / focus ridge','zinc',147.3,35.4,33,3.1,.26);
 lathe(l,'Lens / front cylinder','gun',152.3,32.3,27.5,18,.36);
 for(let i=0;i<3;i++)lathe(l,'Lens / milled ridge',i===0?'iron':'black',149.5+i*2.25,33.24,30.55,1.13,.22);
 lathe(l,'Lens / recessed cone','black',155.42,30.5,22.1,16.7,.62);
 lathe(l,'Lens / inner edge','polish',155.8,27.5,26.59,.91,.12);
 lathe(l,'Lens / camera lip','gun',156.7,26.72,22.4,2.36,.39);
 lathe(l,'Lens / light trap','void',151.7,22.62,19.7,9.54,.41);
 for(let theta of [230,313,45,125]){
  const [x,y]=arc(31.3,theta);
  drum(l,'Lens / locking tab','gun','F',x,y,154.5,4.45,10,4.7,14);
  screw(l,'F',x,y,154.83,2.51,true);
 }
 // Overlapping rotating nine-leaf iris. The leaf outlines remain behind
 // the front lip; all blades have their own real pivot in the source file.
 disc(a,'Iris / light well','lens',140,22,4);
 for(let i=0;i<9;i++){
   const theta=i*40,[x,y]=arc(19.6,theta);
   const leaf=add(a,'Iris / leaf '+(i+1),[x,y,143.7+i*.12],'inferred');r.blades.push(leaf);
   const contour=[[21.2,-48],[21.4,19],[13.6,51],[10.2,23],[11.4,-13],[15.6,-33]].map(([rad,o])=>arc(rad,theta+o));
   face(leaf,'Iris / feather',i%2?'black':'gun',contour,143.7+i*.123,.097,.1,.015);
 }
 lathe(a,'Iris / velvet lining','void',145.31,21.6,15.55,1.14,.23);
 disc(c,'Reticle / dark stop','black',140.3,12,4.6);
 disc(c,'Reticle / ruby recess','redglass',140.48,10.1,3);
 disc(c,'Reticle / emissive core','light',140.82,7.97,1.17);
 disc(c,'Reticle / optical peak','pinpoint',140.92,4.36,.62);
 for(const [radius,z,bow,m] of [[19.1,146,4.6,'glass'],[22.7,152.1,5.5,'glass']]){
   const dome=new T.SphereGeometry(1,56,14,0,TAU,0,PI*.5).rotateX(PI/2);
   emit(l,'Lens / convex mineral element',m,dome,[X,Y,z],basis.F,[radius,radius,bow]);
 }
 // Optical follow-up through two anti-reflective engraved glints.
 torus(l,'Lens / AR rim','iron','F',X,Y,153.1,22.15,.33,72,6);
};
/* Gimballed ceiling bracket derived from the licensed frame stack.
   Aligned around (195,167), (434,319), (434,608) and (250,661). */
const crane550 = function crane550(F,r){
 const {PI,TAU,model,add,rect,face,box,bar,drum,torus,washer,cable,stripe,screw,dots,latch,label,rules}=F;
 const {track:g,boom:b,column:c,forearm:a,body:h}=r;
 const shell='shell',al='zinc',ink='ink';
 const vertical=(g,n,m,x,y0,y1,r0,r1=r0,N=56)=>bar(g,n,m,[x,y0,0],[x,y1,0],r0,r1,N);
 const clamp=(g,n,m,x,w,d,v,t,corner,bevel=1.05)=>box(g,n,m,x-w*.5,-d*.5,w,d,-v,t,corner,bevel,'U');
 // Ceiling rail: double flange, underside bearing, release bail and keeps.
 clamp(g,'Rail / upper guide','gun',186,224,152,32,17,8);
 for(let x of [97,229]){
   box(g,'Rail / key','zinc',x,-80,38,160,-28,9,3,.72,'U');
   box(g,'Rail / return','iron',x+10,-75,18,150,-25,7,2,.64,'U');
 }
 clamp(g,'Rail / cassette',shell,174,268,203,41,63,16,1.8);
 clamp(g,'Rail / isolation gasket','iron',174,257,199,103,4,12,.69);
 clamp(g,'Rail / landing block',shell,174,243,179,106,16,14,1.46);
 clamp(g,'Rail / tapered shoe','cold',186,216,163,122,15,17,1.16);
 box(g,'Rail / front panel',al,87,43,198,48,103,7,4,.78);
 box(g,'Rail / black return','iron',87,46,198,8,104,7,2,.43);
 for(const x of [100,274]){
  box(g,'Rail / cleat','cold',x-10,58,20,39,112,18,5,1.21);
  screw(g,'F',x,65,112.2,3.51,true);screw(g,'F',x,90,112.2,2.62,true);
  bar(g,'Rail / bail strut','silver',[x,73,110],[x,87,142],5.5,5,12);
  bar(g,'Rail / pivot','zinc',[x-6.3,87,141],[x+6.3,87,141],5.1,5.1,16);
 }
 bar(g,'Rail / bail','silver',[98,87,142],[276,87,142],4.9,4.9,28);
 for(const d of ['L','R']){
   const z=d==='L'?-39:309;
   latch(g,d,-47,48,94,35,z,'cold');
 }
 for(let x of [67,278])for(let y of [56,90])screw(g,'F',x,y,102.7,2.26,true);
 vertical(g,'Rail / spindle','iron',195,131,184,42);
 for(const [i,[v,rr,t,m]] of [[136,53,10,al],[146,58,9,'silver'],[155,55,8,al],[163,46,15,'iron'],[176,49,7,'zinc']].entries())vertical(g,'Rail / washer '+i,m,195,v,v+t,rr);
 // Left and right shoulder drums.
 vertical(b,'Boom / base bell',shell,195,184,195,49,61);
 vertical(b,'Boom / pivot one',shell,195,194,279,61);
 vertical(b,'Boom / bearing rim','iron',195,279,283,60.6);
 vertical(b,'Boom / foot',al,195,282,294,61.7,61.5);
 vertical(b,'Boom / underside',shell,195,294,299,56,48);
 washer(b,'Boom / perforated underside ring','iron','D',195,0,299.5,46,41,4,.54);
 for(let i=-4;i<=4;i++)for(let j=-5;j<=5;j++)if(i*i+j*j<24)drum(b,'Boom / opening','iron','D',195+5*i,j*5,299.66,1.33,.8,1.3,8);
 vertical(b,'Boom / distal drum',shell,434,216,305,60);
 vertical(b,'Boom / distal crown',al,434,208,220,60.4);
 vertical(b,'Boom / distal underside',shell,434,305,318,60,50);
 vertical(b,'Boom / separator','iron',434,318,323,50);
 face(b,'Boom / structural bridge',shell,[[205,195],[284,195],[355,225],[418,225],[418,307],[350,307],[271,274],[205,274]],38,76,8,1.74);
 for(const f of [1,-1]){
   const d=f>0?'F':'B',q=(x,y)=>[x*f,y],t=x=>f===1?x:-x;
   face(b,'Boom / fairing',shell,[q(229,199),q(282,199),q(354,227),q(415,227),q(415,309),q(352,309),q(274,278),q(229,278)],45.7,23,9,1.37,d);
   latch(b,d,f===1?267:-282,211,15,36,46.7,'zinc');
   screw(b,d,t(249),262,49.4,2.1);screw(b,d,t(186),225,61.3,3.8,true);
   screw(b,d,t(448),270,60,4.2,true);
   rules(b,d,f===1?185:-204,242,61.5,14,3,ink,1.27);
   latch(b,d,f===1?426:-442,218,16,12,60.6,'zinc');
 }
 // The marking is positioned on a shallow recessed side boss.
 box(b,'Boom / side inscription',shell,-36,243,72,45,493.65,14,8,.53,'R');
 label(b,'R','M','red',-32,267,494,14,.71,.15);
 label(b,'R','-01',ink,-18,267,494,14,.53,.16);
 rules(b,'R',-32,258,494.1,38,3,ink,1.34);
 drum(b,'Boom / side dial','gun','R',23,272,495,8.41,8);washer(b,'Boom / dial rim','silver','R',23,272,496,8.35,6.4,3,.17);
 screw(b,'R',23,272,496,4);screw(b,'R',-26,245,494,2.8);
 // Fork and corrugated coupling. Each bead is a true stepped slab.
 vertical(c,'Column / rotating seal',al,434,321,335,59);
 vertical(c,'Column / neck',shell,434,335,347,59,53);
 clamp(c,'Column / upper shoe',shell,434,111,81,330,44,16,1.59);
 clamp(c,'Column / lip','zinc',434,110,82,372,6,13,.71);
 for(let i=0;i<5;i++){
   clamp(c,'Column / packing','iron',434,100,73,377+5.23*i,3.8,13,.41);
   clamp(c,'Column / ring','silver',434,105,77,380+5.23*i,2.37,13,.41);
 }
 clamp(c,'Column / lower packing',al,434,111,82,404,9,13,.85);
 clamp(c,'Column / vertical body',shell,434,112,79,413,175,13,1.4);
 clamp(c,'Column / upper bearing','zinc',434,110,78,588,9,12,.94);
 clamp(c,'Column / dark annulus','iron',434,103,69,597,5,11,.56);
 clamp(c,'Column / carriage bearing','cold',434,98,68,602,23,12,.77);
 for(const f of [-1,1]){
   const d=f===1?'F':'B', q=(x,y)=>[x*f,y],A=x=>f*x;
   face(c,'Column / interrupt panel','iron',[q(377,442),q(399,442),q(427,486),q(427,553),q(377,553)],42.1,10,4,.61,d);
   face(c,'Column / brushed shield',al,[q(378,444),q(398,444),q(425,487),q(425,551),q(378,551)],43.6,5,3.8,.76,d);
   for(let y of [463,537])stripe(c,'Column / plate capture','silver',d,q(378,y),q(396,y),44.8,2.7,2.1);
   screw(c,d,A(451),423,40.7,3.4,true);
   latch(c,d,A(f===1?382:401),561,19,20,40.7,'iron');latch(c,d,A(f===1?466:485),561,19,20,40.7,'iron');
   label(c,d,'DTM',ink,f===1?395:-416,354,42.21,4.61,.65,.14);
   label(c,d,'550W',ink,f===1?383:-424,417,41.17,10.2,.59,.13);
   stripe(c,'Column / line',ink,d,q(394,361),q(430,361),42.29,.87);
   screw(c,d,A(456),359,41.1,3.1,true);
 }
 for(const d of ['R','L']){
   const z=d==='R'?490:-378;
   latch(c,d,-14,419,27,46,z+.44,'zinc');
   for(let u of [-32,18])latch(c,d,u,556,14,23,z+.43,'iron');
   label(c,d,'R2',ink,-5,563,z+.42,5);
   box(c,'Column / lateral pad','cold',15,428,16,115,z+.32,2.2,5,.46,d);
 }
 // Horizontal knuckle, raised boss and square trunnion plate.
 const flat=(g,n,m,x0,x1,y,rad,r1=rad)=>bar(g,n,m,[x0,y,0],[x1,y,0],rad,r1,64);
 flat(a,'Forearm / coupler','black',251,326,661,43.4);
 for(const [x0,x1,rad,m] of [[269,274,45,'gun'],[275,287,40,'rubber'],[287,291,41.5,'iron'],[292,304,44.8,'zinc'],[306,318,46,'cold']])flat(a,'Forearm / stepped bearing',m,x0,x1,661,rad);
 box(h,'Trunnion / recoil seat','gun',-59,602,118,118,269,20,15,1.6,'R');
 box(h,'Trunnion / socket','black',-54,607,108,108,274,9,12,1.2,'R');
 for(let u of [-44,44])for(let v of [618,704])screw(h,'R',u,v,274.26,4.47,true);
 face(a,'Forearm / housing',shell,[[302,623],[311,614],[478,614],[490,626],[490,698],[481,709],[307,709],[300,697]],51,102,10,1.65);
 flat(a,'Forearm / radius',shell,304,352,661,53.2);
 for(let f of [1,-1]){
   const d=f===1?'F':'B',ux=(x,w)=>f===1?x:-x-w;
   box(a,'Forearm / access frame','gun',ux(387,101),641,101,43,52.3,8,5,.69,d);
   box(a,'Forearm / access panel',al,ux(389,98),643,98,39,54,6,4,.87,d);
   for(let v of [637,684])box(a,'Forearm / tab',shell,ux(395,13),v,13,4,54.65,6,1,.53,d);
   screw(a,d,450*f,628,51.38,4.88,true);screw(a,d,338*f,684,53.8,3.17);
   rules(a,d,ux(394,19),664,54.17,19,4,ink,1.34);
   box(a,'Forearm / warning plate','dust',ux(335,16),620,16,17,55,5,1.6,.24,d);
   face(a,'Forearm / warning',ink,[[f*343,622],[f*349,631],[f*337,631]],55.2,.45,.23,.11,d);
   stripe(a,'Forearm / warning rule',ink,d,[f*337,633],[f*349,633],55.42,1.11);
 }
 clamp(a,'Forearm / lower knob','zinc',434,88,66,704,20,13,1.15);
 for(const x of [409,454])screw(a,'F',x,715,33.4,3.16,true);
 latch(a,'R',-17,637,34,54,491,'zinc');
 box(a,'Forearm / rib','cold',-486,630,18,67,54,14,5,1.26,'B');
};
/* Exploded-view study. This cartridge and hidden routing are deliberately
   plausible inventions, not claims of unpublished prop internals. */
const internal550 = function internal550(F,r){
 const {add,box,face,bar,drum,washer,torus,screw,cable,stripe,rect,label,rules,TAU}=F;
 const g=r.study;
 box(g,'Tray / isolation','rubber',64,434,176,302,88,3,5.6,.69);
 box(g,'Tray / carrier','gun',66,436,172,298,92,4,5.2,.61);
 box(g,'Tray / substrate','black',69,439,166,292,94,2,4.8,.49);
 for(const x of [70,228]){
  box(g,'Sink / contact rail','zinc',x,444,4,277,98,5,1.1,.38);
  for(const y of [449,540,650,717])screw(g,'F',x+2,y,98.13,1.73,true)
 }
 const a=add(g,'18a  /  contact ring',[185,529,96],'inferred');
 const b=add(g,'18b  /  readout backplane',[173,655,95],'inferred');
 const h=add(g,'18c  /  folded loom',[108,529,95],'inferred');
 r.sensor=a;r.board=b;r.harness=h;
 const cam=(name,paint,z,R,r,thick)=>washer(a,name,paint,'F',185,529,z,R,r,thick,.38,60);
 cam('Pickup / return','iron',101,42,11,7);
 cam('Pickup / ring','silver',109,40,35,11);
 cam('Pickup / seat','gun',107,35.1,27,7);
 cam('Pickup / winding','copper',106.5,26,21.6,6);
 cam('Pickup / carbon hood','rubber',110,19.5,14,9);
 cam('Pickup / inner rim','polish',108,14,11,6);
 drum(a,'Pickup / optical relay','lens','F',185,529,105,12,12);
 for(let i=0;i<12;i++){
  let t=i*TAU/12;
  screw(a,'F',185+31.5*Math.cos(t),529+31.5*Math.sin(t),107.16,1.7,true);
 }
 for(let k=0;k<4;k++){
   box(b,'Electronics / logic block','rubber',153+18*k,454,13,18,97,4,1.4,.43);
   for(let i=0;i<5;i++)stripe(b,'Electronics / gold contact','copper','F',[154.5+18*k+2.3*i,472],[154.5+18*k+2.3*i,478],95.1,1,.86);
 }
 box(b,'Electronics / guard','zinc',129,580,91,18,105,10,2,.61);
 for(let i=0;i<14;i++)box(b,'Electronics / radiator fins','silver',132+6*i,581,1.7,16,112,10,.48,.27);
 box(b,'Electronics / heat sink','iron',140,634,78,69,104,11,4,.66);
 for(let i=0;i<9;i++){
   box(b,'Electronics / thermal fin','zinc',145,640+i*6.87,68,2.5,111,9,1,.52);
 }
 for(const x of [138,155,172,189,206]){
  drum(b,'Electronics / terminal','gun','F',x,715,101,6.9,7);
  drum(b,'Electronics / ferrule','copper','F',x,715,102,4.6,3);
  screw(b,'F',x,715,102.34,2.96,true)
 }
 for(const [x,y] of [[101,475],[101,557],[101,676],[199,616]]){
   box(h,'Loom / clamp','black',x-13,y-6,26,12,104,10,2,.45);
   for(const a of [-10,10])screw(h,'F',x+a,y,104.17,1.9,true);
 }
 for(let j=0;j<3;j++){
   const x=95+j*5;
   cable(h,'Loom / power feed',j===1?'copper':'rubber',[[x,475,100],[x-3,500,103],[x+6,539,105],[x,557,103],[x-7,610,106],[x,676,102],[x+7,710,105],[134,715+j*3,103]],1.93,34,9);
   cable(h,'Loom / pickup lead',j===0?'rubber':'copper',[[180+j*6,568,103],[190+j*5,576,102],[213+j*5,581,103],[215+j*4,607,103],[199,616+j*2,101]],1.53,25,9);
 }
 for(let y of [492,561,630,701]){
  box(h,'Loom / retaining clip','silver',84,y,30,4,109,2,1,.29);
  for(const x of [85.5,112])bar(h,'Loom / standoff','gun',[x,y+2,94],[x,y+2,108],1.67);
 }
 box(h,'Loom / proof tab','silver',81,445,61,19,99,6,1,.31);
 label(h,'F','STUDY 01','ink',84,450,99.41,6.7,.59,.126);
 // A visible lead emerges at the lower connector in the promotional still.
 // Represent a detachable loop to the aft service bay rather than inventing
 // where the original, cropped-off wire was routed in the set.
 const e=r.lead=add(r.body,'19  /  optional return loom',[222,804,61],'inferred');
 drum(e,'Feed / isolator','gun','F',222,804,67,7.1,8);
 drum(e,'Feed / compression ring','zinc','F',222,804,71,6.42,5);
 drum(e,'Feed / weather boot','rubber','F',222,804,80,5.55,11);
 drum(e,'Feed / aft end','gun','B',-83,782,156,6.2,9);
 for(let i=0;i<4;i++)drum(e,'Feed / retaining ring','gun','F',222,804,76+i*2.3,5.1-i*.35,2);
 cable(e,'Feed / optional return','rubber',[[222,804,80],[222,805,90],[220,825,119],[213,897,135],[191,924,101],[151,933,17],[105,919,-119],[84,871,-161],[83,794,-174],[83,782,-155]],3.84,78,12);
};
const build550 = function build550(T,batched=true){
 const F=Forge550(T,batched),{model,add}=F;
 const rig={frame:null,rows:[],blades:[]};
 const r=rig;
 r.track=add(model,'01  /  rail mount',[195,128,0]);
 r.boom=add(r.track,'02  /  overhead slewing joint',[195,167,0]);
 r.column=add(r.boom,'03  /  swivel column',[434,319,0]);
 r.forearm=add(r.column,'04  /  elbow carriage',[434,608,0]);
 r.body=add(r.forearm,'05  /  main trunnion',[250,661,0]);
 r.frame=add(r.body,'06  /  front shell',[160,605,116]);
 r.visor=add(r.frame,'07  /  optical shield',[185,529,125]);
 r.carriage=add(r.visor,'08  /  objective mount',[185,529,131]);
 r.trim=add(r.carriage,'09  /  engraved scale',[185,529,142]);
 r.lens=add(r.carriage,'10  /  focusing barrel',[185,529,153]);
 r.aperture=add(r.carriage,'11  /  diaphragm',[185,529,145],'inferred');
 r.web=add(r.frame,'12  /  perforated bridge',[98,668,134]);
 r.aux=add(r.frame,'13  /  auxiliary signal',[43,527,123]);
 r.port=add(r.body,'14  /  port locker',[38,620,0],'reconstructed');
 r.starboard=add(r.body,'15  /  right shell',[280,445,0],'reconstructed');
 r.back=add(r.body,'16  /  aft service bay',[166,610,-145],'reconstructed');
 r.drawer=add(r.body,'17  /  underside connector',[186,764,0]);
 r.study=add(r.body,'18  /  inferred chassis',[160,611,55],'inferred');
 case550(F,r);optics550(F,r);if(crane550)crane550(F,r);if(internal550)internal550(F,r);
 for(const g of [r.track,r.boom,r.column,r.forearm,r.trim,r.web,r.starboard])g.userData.grade='reconstructed';
 model.userData.notes='A visual-proportion study in arbitrary units. No metric or functional specification implied.';
 F.finish();r.bind=new Map();model.traverse(o=>{if(o.isGroup)r.bind.set(o,o.position.clone())});
 return {F,model,rig:r,parts:F.num};
};
/* Measure proximity in the CAD rest coordinates, not in the moving camera.
   A conservative surface raster, rebuilt from the actual mesh on each load.
   Filtered neighbourhoods at three radii approximate broad crevice shading.
   A separate 'opened' uniform softens it when the casings are apart. */
const coat550 = function(T,A,renderer){
 const {F,model,rig:r}=A, m=F.mat;
 const X=128,Y=240,Z=96,field=new Uint8Array(X*Y*Z);
 model.traverse(o=>{
  if(!o.geometry||o.material.transparent)return;
  const G=o.geometry,I=G.index.array,P=G.attributes.position.array;
  const at=F.anchors.get(o.parent),p=new Float32Array(P.length);
  for(let i=0;i<P.length;i+=3){
   p[i]=P[i]+at.x;p[i+1]=P[i+1]+at.y;p[i+2]=P[i+2]+at.z;
  }
  G.setAttribute('datum',new T.BufferAttribute(p,3));
  function mark(x,y,z){
    let i=(x*.25+64)|0,j=(y*.25+120)|0,k=(z*.25+48)|0;
    if(i>=0&&i<X&&j>=0&&j<Y&&k>=0&&k<Z)field[i+(j+k*Y)*X]=255;
  }
  for(let i=0;i<I.length;i+=3){
    let a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,xx=p[a],yy=p[a+1],zz=p[a+2];
    let u=p[b]-xx,v=p[b+1]-yy,w=p[b+2]-zz,du=p[c]-xx,dv=p[c+1]-yy,dw=p[c+2]-zz;
    let n=Math.ceil(Math.sqrt(Math.max(u*u+v*v+w*w,du*du+dv*dv+dw*dw))*.384);
    if(n<2){mark(xx,yy,zz);continue}
    for(let j=0;j<=n;j++)for(let k=0;k<=n-j;k++)mark(xx+(u*j+du*k)/n,yy+(v*j+dv*k)/n,zz+(w*j+dw*k)/n);
  }
 });
 const tex=new T.Data3DTexture(field,X,Y,Z);tex.format=T.RedFormat;tex.type=T.UnsignedByteType;tex.generateMipmaps=true;tex.magFilter=T.LinearFilter;tex.minFilter=T.LinearMipMapLinearFilter;tex.unpackAlignment=1;tex.needsUpdate=true;
 const opened={value:0};
 A.occlusion=opened;
 const shared=`
 uniform highp sampler3D proximity;
 varying vec3 paintCoord,grainNormal;
 uniform float opened;
 float hashF(vec3 p){
   p=fract(p*vec3(.1031,.103,.0973));
   p+=dot(p,p.yzx+33.33);
   return fract((p.x+p.y)*p.z);
 }
 float fnoise(vec3 P){
   vec3 i=floor(P),f=fract(P);f=f*f*(3.-2.*f);
   vec3 k=vec3(0.,1.,0.);
   return mix(mix(mix(hashF(i),hashF(i+k.yxx),f.x),
                  mix(hashF(i+k.xyx),hashF(i+k.yyx),f.x),f.y),
              mix(mix(hashF(i+k.xxy),hashF(i+k.yxy),f.x),
                  mix(hashF(i+k.xyy),hashF(i+1.),f.x),f.y),f.z);
 }
 float cavity(vec3 P,vec3 N){
   vec3 cell=vec3(1./512.,1./960.,1./384.);
   float a=textureLod(proximity,.5+(P+N*7.)*cell,1.).r;
   float b=textureLod(proximity,.5+(P+N*14.)*cell,2.).r;
   float c=textureLod(proximity,.5+(P+N*24.)*cell,3.).r;
   return smoothstep(.055,.77,a*1.10+b*1.24+c*1.37)*(1.-.72*opened);
 }`;
 for(const [name,paint] of Object.entries(m)){
  if(paint.transparent||paint.emissive.getHex()!==0||['ink','snow','lens','redglass'].includes(name))continue;
  const enamel=['porcelain','shell','cold','enamel','dust'].includes(name);
  const reflect=['polish','silver','zinc','gun','iron'].includes(name);
  paint.customProgramCacheKey=()=>enamel?'coat':reflect?'bright':'dark';
  paint.onBeforeCompile=s=>{
    s.uniforms.proximity={value:tex};s.uniforms.opened=opened;
    s.vertexShader='attribute vec3 datum; varying vec3 paintCoord,grainNormal;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npaintCoord=datum;grainNormal=normal;');
    s.fragmentShader=shared+'\n'+s.fragmentShader.replace('#include <color_fragment>',`
      #include <color_fragment>
      vec3 N=normalize(grainNormal),P=paintCoord;
      float occ=cavity(P,N);
      vec3 q=P*vec3(.863,.854,.86);
      float speck=fnoise(q*2.7);
      float mineral=fnoise(q*.09)*.61+fnoise(q*.032)*.39;
      float grit=clamp((1.-min(length(fwidth(P))*.64,1.)),.1,1.);
      float shade=(speck-.5)*.166*grit+(mineral-.52)*.189;
      float edges=1.-smoothstep(.8,.998,max(max(abs(N.x),abs(N.y)),abs(N.z)));
      float abrasion=smoothstep(.47,.72,mineral*.43+speck*.57)*edges;
      float etch=fnoise(vec3(P.x*.145+P.z*.129,P.y*3.3+P.x*.03,P.z*.11))*grit;
      diffuseColor.rgb*=vec3(1.)+shade;
      diffuseColor.rgb*=mix(vec3(1.),vec3(.43,.412,.397),occ);
      diffuseColor.rgb*=COAT ? 1.-abrasion*.36 - smoothstep(.803,.999,etch)*.15 :1.+.13*abrasion;
      `.replace('COAT',enamel?'true':'false'))
      .replace('#include <roughnessmap_fragment>',`
        #include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+.064*occ+(speck-.5)*.216*grit+.091*(mineral-.5)-.09*abrasion,.115,.894);`)
      .replace('#include <opaque_fragment>',`
        outgoingLight*=1.-.36*occ;
        #include <opaque_fragment>`);
  };
 }
 // Real double-convex glass domes; two grazing interference highlights
 // respond to the moving view vector rather than facing the camera.
 m.glass.opacity=.098;
 m.glass.customProgramCacheKey=()=> 'silica';
 m.glass.onBeforeCompile=s=>{
  s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
    vec3 eye=normalize(vViewPosition);
    vec3 rcs=normalize(inverseTransformDirection(reflect(-eye,normal),viewMatrix));
    float glint=pow(max(0.,dot(rcs,normalize(vec3(-.46,.37,.87)))),75.);
    glint+=pow(max(0.,dot(rcs,normalize(vec3(.63,.24,.68)))),420.);
    float fringe=1.-max(0.,dot(normal,eye));
    outgoingLight=outgoingLight*1.5+vec3(.56,.71,1.)*.85*glint;
    diffuseColor.a+=.31*glint+.37*fringe*fringe;
    #include <opaque_fragment>`);
 };
 const ruby=new T.PointLight(0xff0804,.013,.37,1.6);ruby.position.set(0,0,17.9);r.carriage.add(ruby);A.ruby=ruby;
 const indicator=new T.PointLight(0xf90a07,.018,.245,1.21);indicator.position.set(-1,0,51.5);r.aux.add(indicator);A.indicator=indicator;
 // Match a carmine glass core. Tone mapping would send red LEDs to orange.
 for(const n of ['light','pinpoint','filament','ticker','secondary','redglass'])m[n].toneMapped=false;
 for(const [key,value] of Object.entries({light:0x580000,pinpoint:0x3d0201,ticker:0x650100,secondary:0x4a0102,redglass:0x180304})){
    m[key].color.setHex(value);m[key].roughness=.22;m[key].metalness=.038;
 }
 const power=A.core={value:1};
 for(const paint of [m.light,m.pinpoint]){
   paint.customProgramCacheKey=()=> 'ruby';
   paint.onBeforeCompile=s=>{
    s.uniforms.rubyPower=power;
    s.vertexShader='varying vec2 lensPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlensPos=position.xy;');
    s.fragmentShader='uniform float rubyPower; varying vec2 lensPos;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
     float r=length(lensPos);
     float a=exp(-.056*r*r);
     float core=exp(-.369*dot(lensPos-vec2(-.16,.12),lensPos-vec2(-.16,.12)));
     vec3 inner=vec3(1.,.0015,.001)*a*1.71+vec3(1.,.126,.066)*core;
     inner+=vec3(.48,.266,.21)*exp(-1.78*dot(lensPos-vec2(-.55,.66),lensPos-vec2(-.55,.66)));
     outgoingLight=vec3(.004,.0014,.0011)+rubyPower*inner;
     #include <opaque_fragment>`);
   };
 }
 m.light.emissive.setHex(0xff0102);m.light.emissiveIntensity=1.15;
 m.ticker.emissive.setHex(0xff0d05);m.ticker.emissiveIntensity=1.26;
 m.pinpoint.emissive.setHex(0xff4137);m.pinpoint.emissiveIntensity=1.61;
};
/* Physical axes under bounded, reversible motion. No access to live sensors.
   Readings and motion ranges are invented for an offline mechanism exhibit. */
const drive550 = function(A){
 const {rig:r,F}=A,m=F.mat, rad=Math.PI/180;
 const clip=(a,l=0,h=1)=>Math.min(h,Math.max(l,+a||0));
 const base={swing:0,yaw:0,pitch:0,focus:.44,iris:.58,energy:1,signal:.89,screen:.68,lines:5,tick:0,explode:0,lead:0};
 let last={};
 function pose(input={}){
   const p={...base,...input},e=clip(p.explode),shut=1-e;
   const power=clip(p.energy,0,1.65),s=clip(p.signal,0,1.65),iris=clip(p.iris),axial=clip(p.focus);
   const move=(o,x=0,y=0,z=0)=>{let v=r.bind.get(o);o.position.set(v.x+e*x,v.y+e*y,v.z+e*z)};
   // Drive shaft and elbow share the yaw; arm sweep is an independent axis.
   const travel=clip(p.swing,-18,18)*shut,yaw=clip(p.yaw,-37,37)*shut,tilt=clip(p.pitch,-21,29)*shut;
   r.boom.rotation.y=rad*travel;
   r.column.rotation.y=rad*(yaw-travel)*.61;
   r.forearm.rotation.y=rad*(yaw-travel)*.39;
   r.body.rotation.x=rad*tilt;
   r.trim.rotation.z=rad*(axial-.45)*47;
   r.lens.position.z=r.bind.get(r.lens).z+(axial-.5)*5+e*30;
   // 0–100% is an actuator command, not a physical f-stop. Map a monotone
   // region of the blade cam so full travel never closes the opening again.
   const cam=iris*(.714-.18*iris+.198*iris*iris);
   for(let i=0;i<r.blades.length;i++)r.blades[i].rotation.z=(cam-.5)*1.06;
   for(let i=0;i<r.rows.length;i++){
     let strip=r.rows[i];strip.visible=i<p.lines&&p.screen>.015;
     strip.scale.x=.83+.12*Math.cos(p.tick*3.6+i*3.38);
   }
   m.glassGlow.emissiveIntensity=clip(p.screen)*1.43;m.panel.emissiveIntensity=clip(p.screen)*1.31;
   m.led.emissiveIntensity=.13+power*1.8;
   m.light.emissiveIntensity=.92*power;m.pinpoint.emissiveIntensity=1.43*power;
   m.filament.emissiveIntensity=.98*s;m.ticker.emissiveIntensity=s*.94;m.secondary.emissiveIntensity=.91*s;
   if(A.core)A.core.value=power;
   if(A.ruby)A.ruby.intensity=power*.096;
   if(A.indicator)A.indicator.intensity=s*.037;
   m.redglass.color.setRGB(.002+.019*power,.0009,.0014);
   if(A.occlusion)A.occlusion.value=e;
   move(r.back,0,0,-91);move(r.port,-76,0,0);move(r.starboard,53,0,0);
   move(r.study,0,0,54);move(r.sensor,0,0,32);
   move(r.frame,-81,0,184);move(r.visor,0,0,69);move(r.carriage,0,0,46);
   move(r.drawer,0,-74,0);move(r.aux,-69,0,34);move(r.web,-30,0,49);
   r.lead.visible=!!p.lead&&e<.01;
   last={...p,explode:e,yaw,pitch:tilt,swing:travel,focus:axial,energy:power,iris,signal:s,lead:+r.lead.visible};
   return last;
 }
 pose();
 return {pose,base,get value(){return last}};
};
const stage550 = function stage550(T,canvas,assembly,qa=false){
 const renderer=new T.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'high-performance',preserveDrawingBuffer:qa});
 renderer.setPixelRatio(1); renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.07;
 renderer.outputColorSpace=T.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 if(coat550&&renderer.capabilities.isWebGL2)coat550(T,assembly,renderer);
 const world=new T.Scene(),V=T.Vector3,fc=new V(),camera=new T.PerspectiveCamera(27,1,.5,150),orth=new T.OrthographicCamera(-5,5,5,-5,.16,150);
 const cardBox=new T.Scene();cardBox.background=new T.Color(.026,.035,.05);
 function softbox(x,y,z,w,h,lux,tint){
  const panel=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(tint).multiplyScalar(lux),side:T.DoubleSide}));
  panel.position.set(x,y,z);panel.lookAt(0,0,0);cardBox.add(panel);
 }
 softbox(-5,5,5,3.4,6.3,4.85,0xffffff);softbox(5,4.8,2.4,2.6,6,3.3,0xcbdfff);softbox(2,6,-4.5,7.8,2.5,3.6,0xfffcf1);
 softbox(-4,1,-5,2.7,4.8,3.1,0x9bc5ff);softbox(0,-6,1,7,4,.47,0x8296ab);softbox(0,2,6,1.18,6,.32,0xfff5ee);
 const pm=new T.PMREMGenerator(renderer);world.environment=pm.fromScene(cardBox,.019,.25,30).texture;pm.dispose();
 const top=new T.DirectionalLight(0xfff3e7,2.6),side=new T.DirectionalLight(0xbdd8fa,1.1),rim=new T.DirectionalLight(0xb8d5ff,2.4);
 top.position.set(-5,9,6);side.position.set(7,4,6);rim.position.set(1,4,-5);
 top.castShadow=true;top.shadow.mapSize.set(2048,2048);Object.assign(top.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.25,far:30});
 top.shadow.bias=-.00027;top.shadow.normalBias=.004;top.shadow.radius=2;
 const ambient=new T.HemisphereLight(0xeff7ff,0x494440,.62);
 world.add(ambient,top,side,rim,assembly.model);
 const sky=new T.Mesh(new T.SphereGeometry(83,32,24),new T.ShaderMaterial({
   uniforms:{light:{value:new T.Color(0x464e57)},dark:{value:new T.Color(0x15191f)}},
   side:T.BackSide,depthWrite:false,
   vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'uniform vec3 light,dark; void main(){ vec2 q=gl_FragCoord.xy/vec2(WIDTH,HEIGHT); float a=length((q-vec2(.43,.62))*vec2(1.,.89)); vec3 c=mix(light,dark,smoothstep(.02,.82,a)); gl_FragColor=vec4(c,1.);\n#include <colorspace_fragment>\n}'
   .replace('vec2(WIDTH,HEIGHT)','viewSize').replace('uniform vec3','uniform vec2 viewSize;uniform vec3')
 }));
 sky.material.uniforms.viewSize={value:new T.Vector2()};sky.frustumCulled=false;sky.renderOrder=-100;world.add(sky);
 const modes={
  studio:[0x505357,0x121519,2.76,.91,2.63,.55,1.13,0xfff1e3,0xc3ddff],
  archive:[0xe4e5e5,0xacb2b7,2.5,1.45,1.9,.89,1.24,0xfff9ef,0xe1edff],
  station:[0x365363,0x060f17,1.26,.67,3.63,.28,.97,0xc1e9ff,0x69bcea],
  alarm:[0x452c2d,0x130c11,.77,.66,3.8,.2,.88,0xf5ded1,0xef4420]
 };
 function lighting(name='studio'){
   const [s,d,k,f,r,h,e,main,back]=modes[name]||modes.studio;
   sky.material.uniforms.light.value.setHex(s);sky.material.uniforms.dark.value.setHex(d);top.intensity=k;side.intensity=f;rim.intensity=r;ambient.intensity=h;renderer.toneMappingExposure=e;top.color.setHex(main);rim.color.setHex(back);
 }
 let aspect=1,active=camera;
 function size(w,h,d=1){
    w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));aspect=w/h;
    renderer.setPixelRatio(d);renderer.setSize(w,h,false);renderer.getDrawingBufferSize(sky.material.uniforms.viewSize.value);
    camera.aspect=aspect;camera.updateProjectionMatrix();
 }
 function frame(o={}){
   const {yaw=28,pitch=6,span=10.3,focus=[0,0,0],ortho=false,fov=24}=o;
   const az=yaw*Math.PI/180,el=T.MathUtils.clamp(pitch,-89.92,89.92)*Math.PI/180;
   active=ortho?orth:camera;const half=span*.5;
   const dist=ortho?33:half/Math.tan(fov*Math.PI/360);
   camera.fov=fov;orth.left=-half*aspect;orth.right=half*aspect;orth.top=half;orth.bottom=-half;
   active.updateProjectionMatrix();
   fc.fromArray(focus);
   active.position.set(Math.sin(az)*Math.cos(el),Math.sin(el),Math.cos(az)*Math.cos(el)).multiplyScalar(dist).add(fc);active.lookAt(fc);if(o.roll)active.rotateZ(o.roll*Math.PI/180);active.updateMatrixWorld();
   sky.position.copy(active.position);renderer.render(world,active);
 }
 lighting();
 return {world,renderer,frame,size,lighting,get camera(){return active},ambient,top,rim,side};
};
function createMoss(T,canvas){
 const assembly=build550(T,true),stage=stage550(T,canvas,assembly);
 stage.top.shadow.mapSize.set(768,768);
 stage.world.children.find(o=>o.material?.uniforms?.viewSize).visible=false;
 stage.renderer.setClearColor(0,0);
 return {assembly,stage,drive:drive550(assembly)};
}
export {createMoss};
