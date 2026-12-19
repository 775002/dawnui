/* DawnUI · 06 Blocks · 3D models. The viewer also runs in the standalone file. */
{
const root = new URL('models/', document.currentScript.src);
function portrait(host, files, load) {
  const shell = document.createElement('div');
  const moss = files.moss;
  shell.className = moss ? 'pc13 pc13-moss' : 'pc13';
  shell.innerHTML = `<img alt="${moss?'MOSS':'Professor Codex'}"><canvas></canvas>
    <div class="pc13-tools">
      <button type="button" data-label-en="Reset view" data-label-zh="复位视角"><svg viewBox="0 0 20 20"><path d="M3 9a7 7 0 1 1 2 6M3 4v5h5"/></svg></button>
      <a download="ProfessorCodex.glb" data-label-en="Download original GLB" data-label-zh="下载 GLB 原模型"><svg viewBox="0 0 20 20"><path d="M10 2v10m-4-4 4 4 4-4M3 13v4h14v-4"/></svg>GLB</a>
    </div>`;
  // The site's language switch updates [data-en] text, so keep tooltips separate.
  const canvas = shell.querySelector('canvas'), reset = shell.querySelector('button'), link = shell.querySelector('a');
  if(moss){
    link.download='MOSS.glb';
    link.dataset.labelEn='Export current assembly as GLB';
    link.dataset.labelZh='导出当前结构的 GLB';
  }else link.href=files.model;
  function localize() {
    const zh = document.documentElement.lang.startsWith('zh');
    for (const el of [reset,link]) {
      el.title = zh ? el.dataset.labelZh : el.dataset.labelEn;
      el.setAttribute('aria-label',el.title);
    }
    canvas.setAttribute('aria-label',shell.querySelector('img').alt+(zh ? '，方向键旋转，加减键缩放，空格互动' : '. Arrow keys rotate, plus and minus zoom, space to interact.'));
  }
  localize();
  document.addEventListener('langchange',localize);
  shell.querySelector('img').src=files.poster;
  host.append(shell);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const interactive = () => !!shell.closest('.z-inner,[data-portrait]');
  const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v));
  let draw, frame, visible=false, prev=0, dirty=true;
  const initial=moss ? [-.47,-.06] : [-.3,.055];
  let open=0, spread=0;
  let yaw=initial[0], pitch=initial[1], zoom=1, tx=yaw, ty=pitch, tz=zoom, elapsed=0, greeting=2, idle=true;
  const pointers=new Map();
  let pinch=0, moved=false;
  const distance=()=>{const [a,b]=[...pointers.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  function wake(){
    if(!frame && draw && visible && !document.hidden) frame=requestAnimationFrame(update);
  }
  function update(time){
    frame=0;
    if(!visible || document.hidden)return;
    // Keep the two live previews light while retaining smooth pointer response in the inspector.
    const delta=time-prev;
    if (!dirty && !interactive() && !reduced.matches && delta<48) { wake(); return; }
    const dt=Math.min(.1,delta/1000); prev=time; elapsed+=dt; greeting+=dt;
    const follow=reduced.matches?1:1-Math.exp(-dt*14);
    yaw+=(tx-yaw)*follow; pitch+=(ty-pitch)*follow; zoom+=(tz-zoom)*follow;
    spread+=(open-spread)*(reduced.matches?1:1-Math.exp(-dt*6));
    draw();
    dirty=false;
    if(!reduced.matches && (idle || Math.abs(open-spread)>.001 || greeting<1.5 || Math.abs(yaw-tx)+Math.abs(pitch-ty)+Math.abs(zoom-tz)>.0002))wake();
  }
  function resize(){dirty=true;canvas.tabIndex=interactive()?0:-1;wake()}
  new IntersectionObserver(([e])=>{visible=e.isIntersecting; if(visible) resize()}).observe(shell);
  new ResizeObserver(resize).observe(shell);
  document.addEventListener('visibilitychange',wake);
  reduced.addEventListener('change',wake);
  function home(){ [tx,ty]=initial; tz=1; idle=true; open=0; wake() }
  function interact(){
    if(moss){
      open=1-open;
      const target=open?-.9:initial[0];
      tx=target+Math.round((yaw-target)/(Math.PI*2))*Math.PI*2;
      ty=open ? .2 : initial[1];tz=1;idle=false;
    } else greeting=0;
    wake();
  }
  function adjust(f){tz=clamp(tz*f,.65,2.6);wake()}
  reset.onclick=home;
  canvas.onpointerdown=e=>{
    if(!interactive()||e.button!==0)return;
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
    moved=pointers.size>1;
    if(moved)pinch=distance();
  };
  canvas.onpointermove=e=>{
    const p=pointers.get(e.pointerId);if(!p)return;
    const dx=e.clientX-p.x,dy=e.clientY-p.y;
    if(!moved&&Math.hypot(dx,dy)<3)return;
    p.x=e.clientX;p.y=e.clientY;moved=true;idle=false;
    if(pointers.size===2){
      const d=distance();if(pinch>0)adjust(d/pinch);pinch=d;
    }else{
      const scale=5/Math.max(1,canvas.getBoundingClientRect().width);
      tx+=dx*scale;ty=clamp(ty+dy*scale,-1.22,1.22);wake();
    }
  };
  canvas.onpointerup=e=>{if(pointers.delete(e.pointerId)&&!moved)interact()};
  canvas.onlostpointercapture=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
  canvas.addEventListener('wheel',e=>{
    if(!interactive())return;
    e.preventDefault();adjust(Math.exp(-clamp(e.deltaY,-200,200)*.002));
  },{passive:false});
  canvas.onkeydown=e=>{
    const actions={ArrowLeft:()=>tx-=.3,ArrowRight:()=>tx+=.3,ArrowUp:()=>ty-=.2,ArrowDown:()=>ty+=.2,
      '+':()=>adjust(1.15),'=':()=>adjust(1.15),'-':()=>adjust(.87),' ':interact,Home:home};
    if(!Object.hasOwn(actions,e.key))return;
    e.preventDefault();e.stopPropagation();idle=false;actions[e.key]();ty=clamp(ty,-1.22,1.22);wake();
  };

  async function start(){
    const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true});
    if(!gl){canvas.remove();return;}
    const [T,makeRig]=await load();
    if(moss){
      const {stage,drive,assembly}=makeRig(T,canvas);
      // Export a snapshot of the selected pose. Shader-only finish and lighting
      // stay in the HTML viewer. GLB retains the meshes and physical materials.
      link.href='#';
      link.onclick=async e=>{
        e.preventDefault();
        if(link.ariaBusy==='true')return;
        link.ariaBusy='true'; const label=link.innerHTML;link.textContent='…';
        try{
          const snapshot=assembly.model.clone();
          const lights=[];
          snapshot.traverse(o=>{
            if(o.isLight)lights.push(o);
            if(o.isMesh){
              o.geometry=o.geometry.clone();o.geometry.deleteAttribute('datum');
              o.material=o.material.clone();
            }
          });
          lights.forEach(o=>o.removeFromParent());
          const bin=await new T.GLTFExporter().parseAsync(snapshot,{binary:true,onlyVisible:true});
          const url=URL.createObjectURL(new Blob([bin],{type:'model/gltf-binary'}));
          const a=document.createElement('a');a.href=url;a.download=link.download;a.click();
          setTimeout(()=>URL.revokeObjectURL(url),30000);
        }catch(err){console.error('MOSS export',err);link.title=err.message}
        finally{link.ariaBusy='false';link.innerHTML=label}
      };
      let aspect=1;
      draw=()=>{
        if(dirty){
          const {width:w,height:h}=canvas.getBoundingClientRect();if(!w||!h)return;
          aspect=w/h;
          stage.size(w,h,Math.min(2,Math.max(1.3,devicePixelRatio),1300/Math.max(w,h)));
        }
        const t=reduced.matches?0:elapsed;
        const swing=idle&&!reduced.matches?Math.sin(t*.74):0;
        drive.pose({explode:spread,focus:.54+swing*.24,iris:.61+swing*.21,
          pitch:-3+3*swing,yaw:5+9*swing,energy:1.21+swing*.12,tick:t});
        const detail=interactive();
        const span=Math.max(detail?12.25:11, (6.9+spread*3.8)/aspect);
        stage.frame({yaw:-yaw*180/Math.PI,pitch:pitch*180/Math.PI,span:span/zoom,
          focus:[-.55*spread,-.15-1.7*Math.max(0,1-1/zoom),.08+.45*spread]});
        shell.classList.add('ready');
      };
      resize();return;
    }
    const gltf=await new T.GLTFLoader().loadAsync(files.model);
    const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
    const scene=new T.Scene(), camera=new T.PerspectiveCamera(32,1,.1,60);
    const room=new T.RoomEnvironment(),env=new T.PMREMGenerator(renderer);
    scene.environment=env.fromScene(room,.035).texture;
    scene.environmentIntensity=.6;
    room.dispose();env.dispose();
    const light=(color,intensity,x,y,z)=>{
      const l=new T.DirectionalLight(color,intensity); l.position.set(x,y,z);scene.add(l);
    };
    light(0xfff6ee,1.25,3,5,4); light(0xa7bdff,2.25,-4,2,-3); light(0xcac4ff,1.5,4,1,-4);
    const pivot=new T.Group(), subject=gltf.scene;
    scene.add(pivot);pivot.add(subject);
    const bounds=new T.Box3().setFromObject(subject,true);
    const center=bounds.getCenter(new T.Vector3()), size=bounds.getSize(new T.Vector3());
    subject.position.sub(center);
    // The supplied GLB has rigid parts, with the head and both gloves on their own pivots.
    const body=subject.getObjectByName('ProfessorCodex').children[0];
    const head=body.children[0], hand=body.children[2].children[1], pointer=body.children[4].children[1];
    const base=[head.rotation.z,hand.rotation.z,pointer.rotation.z];
    const half=Math.tan(camera.fov*Math.PI/360);
    let fit=0;
    draw=()=>{
      if(dirty){
        const {width:w,height:h}=canvas.getBoundingClientRect();
        if(!w||!h)return;
        const px=Math.min(2.5,Math.max(1.5,devicePixelRatio),1600/Math.max(w,h));
        renderer.setSize(Math.round(w*px),Math.round(h*px),false);
        camera.aspect=w/h;
        fit=Math.max(size.x/camera.aspect,size.y)/(2*half*(interactive() ? .74 : .84))+size.z*.22;
        camera.updateProjectionMatrix();
      }
      const t=reduced.matches?0:elapsed;
      const greet=reduced.matches?0:Math.sin(Math.min(1,greeting/1.35)*Math.PI)**2;
      const drift=idle&&!reduced.matches?Math.sin(t*.85):0;
      camera.position.z=fit/zoom;
      pivot.rotation.set(pitch,yaw+.19*drift,0,'YXZ');
      pivot.position.y=idle ? .018*Math.sin(t*1.6) : 0;
      head.rotation.z=base[0]+drift*.032+greet*.09;
      hand.rotation.z=base[1]+greet*(.6+.42*Math.sin(17*greeting));
      pointer.rotation.z=base[2]+drift*.028-greet*.10;
      renderer.render(scene,camera);
      if(!shell.classList.contains('ready'))shell.classList.add('ready');
    };
    resize();
  }
  start().catch(err=>console.warn('Professor Codex preview',err));
}

const models=UIM.addSet({id:'13',no:'09',name:{en:'3D Models',zh:'3D 模型'}});
function register(id,en,zh,descEn,descZh,how,aliases) {
  const moss=id==='moss';
  const files={moss,poster:new URL(id+'.webp',root).href};
  if(!moss)files.model=new URL('ProfessorCodex.glb',root).href;
  const load=async()=>Promise.all([
    import(new URL('tools.js',root).href).then(m=>m.default),
    moss ? import(new URL('moss.js',root).href).then(m=>m.createMoss) : null
  ]);
  models(en,zh,descEn,descZh,stage=>portrait(stage,files,load),how);
  const item=UIM.sets.find(s=>s.id==='13').items.at(-1);
  item.searchAliases=aliases+' 3D模型 三维模型 3d model glb gltf three.js robot 机器人';
  let resources;
  item.standalone=async(stage,read)=>{
    resources??=Promise.all([read('set-13.css'),read('models/tools.js'),embed(files.poster),
      moss?read('models/moss.js'):embed(files.model)]);
    const [css,tools,poster,data]=await resources.catch(error=>{resources=null;throw error});
    const moduleText=(tools+(moss?'\n'+data:'')).replace(/<\/script/gi,'<\\/script');
    return `<!DOCTYPE html>
<html lang="${LANG==='zh'?'zh-CN':'en'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${en} · DawnUI</title>
<style>
body{margin:0;display:grid;place-items:center;min-height:100vh;min-height:100svh;background:#101015}
main{width:min(100vw,100svh,800px);aspect-ratio:1}
${css}
</style>
</head>
<body>
<main data-portrait></main>
<script type="module">
${portrait.toString()}

// Everything needed to run offline, including Three.js.
${moduleText}
const files=${JSON.stringify({poster,moss,model:moss?undefined:data})};
portrait(document.querySelector('main'),files,async()=>[DawnModelTools,${moss?'createMoss':'null'}]);
</script>
</body>
</html>`;
  };
}
async function embed(url){
  const response=await fetch(url);
  if(!response.ok)throw Error('Missing asset: '+url);
  const blob=await response.blob();
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result);
    reader.onerror=()=>reject(reader.error);
    reader.readAsDataURL(blob);
  });
}
register('codex','Professor Codex','Codex 教授',
  'Rotate the little lecturer, zoom in on the pointer or tap to get a wave.',
  '转动小教授，放大看看教鞭。轻点一下，他会挥手回应。',
  ['Drag to rotate · Pinch or scroll to zoom · Tap to wave','拖动旋转 · 双指或滚轮缩放 · 轻点挥手'],
  'ProfessorCodex Codex教授 教授');
register('moss','MOSS','机械悬臂',
  'Open the casing to inspect the lens and internal assembly. Tap again to reassemble it.',
  '轻点拆开机身，转到侧面查看镜组与内部结构。再点一次合拢。',
  ['Drag to rotate · Pinch or scroll to zoom · Tap to disassemble','拖动旋转 · 双指或滚轮缩放 · 轻点拆装'],
  '550W 人工智能 机械臂 悬挂机器人 机械拆解 爆炸图 exploded view');
}
