import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js';
import { animate, inView, scroll } from 'https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm';
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches, fine=matchMedia('(pointer: fine)').matches;
const visual=document.querySelector('.hero-visual');
if(visual&&!reduced){
 try{
  const stage=document.createElement('div');stage.className='hero-3d-stage';stage.setAttribute('aria-hidden','true');visual.prepend(stage);
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(36,1,.1,100);camera.position.z=8;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.6));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;stage.appendChild(renderer.domElement);
  const group=new THREE.Group();scene.add(group);
  const knot=new THREE.Mesh(new THREE.TorusKnotGeometry(1.05,.22,160,16,2,5),new THREE.MeshPhysicalMaterial({color:0xc5a36c,metalness:.78,roughness:.22,clearcoat:1,transparent:true,opacity:.86}));group.add(knot);
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(.53,2),new THREE.MeshPhysicalMaterial({color:0xe7d3ae,metalness:.25,roughness:.12,transmission:.65,thickness:1.2,transparent:true,opacity:.75}));group.add(core);
  const halo=new THREE.Mesh(new THREE.TorusGeometry(1.65,.009,8,160),new THREE.MeshBasicMaterial({color:0xc5a36c,transparent:true,opacity:.55}));halo.rotation.set(.9,.3,.2);group.add(halo);
  const pg=new THREE.BufferGeometry(),count=160,positions=new Float32Array(count*3);
  for(let i=0;i<count;i++){const r=2.1+Math.random()*1.25,t=Math.random()*Math.PI*2,p=Math.acos(2*Math.random()-1);positions.set([r*Math.sin(p)*Math.cos(t),r*Math.sin(p)*Math.sin(t),r*Math.cos(p)],i*3);}
  pg.setAttribute('position',new THREE.BufferAttribute(positions,3));group.add(new THREE.Points(pg,new THREE.PointsMaterial({color:0xe4c99b,size:.018,transparent:true,opacity:.7})));
  scene.add(new THREE.AmbientLight(0xffffff,1.2));const key=new THREE.PointLight(0xe9c995,24,16);key.position.set(3,3,4);scene.add(key);const rim=new THREE.PointLight(0x9d7846,18,14);rim.position.set(-3,-2,-2);scene.add(rim);
  const resize=()=>{const r=stage.getBoundingClientRect(),w=Math.max(1,r.width),h=Math.max(1,r.height);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};new ResizeObserver(resize).observe(stage);resize();
  let px=0,py=0,tx=0,ty=0,sp=0,raf=0;addEventListener('pointermove',e=>{tx=(e.clientX/innerWidth-.5)*.8;ty=(e.clientY/innerHeight-.5)*.55;},{passive:true});
  scroll(({y})=>{sp=y.progress;},{target:document.documentElement});
  const clock=new THREE.Clock();const draw=()=>{raf=requestAnimationFrame(draw);const t=clock.getElapsedTime();px+=(tx-px)*.035;py+=(ty-py)*.035;group.rotation.set(Math.sin(t*.3)*.1+py*.3+sp*.22,.22+Math.sin(t*.22)*.12+px*.38,Math.sin(t*.18)*.09-sp*.12);knot.rotation.set(t*.12,t*.18,0);core.rotation.set(-t*.15,t*.2,0);halo.rotation.z=t*.09;group.position.y=Math.sin(t*.5)*.07-sp*.24;group.scale.setScalar(1-sp*.18);renderer.render(scene,camera);};draw();stage.classList.add('is-ready');
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;}else if(!raf)draw();});
 }catch(err){console.warn('3D experience unavailable; static layout retained.',err);}
}
const targets=document.querySelectorAll('.proof-item,.intro-main,.section-header,.featured-work,.values-list > div,.contact-banner');
targets.forEach((el,i)=>{if(reduced){el.style.opacity='1';return;}el.style.opacity='0';inView(el,()=>animate(el,{opacity:[0,1],y:[34,0],filter:['blur(5px)','blur(0px)']},{duration:.95,delay:(i%3)*.08,ease:[.16,1,.3,1]}),{amount:.18});});
const text=document.querySelector('.hero-content'),frame=document.querySelector('.portrait-frame');
if(text&&!reduced)animate(text,{opacity:[0,1],y:[22,0]},{duration:1.1,ease:[.16,1,.3,1],delay:.12});
if(frame&&!reduced){animate(frame,{opacity:[0,1],scale:[.94,1],y:[24,0]},{duration:1.25,ease:[.16,1,.3,1],delay:.28});
 if(fine)visual?.addEventListener('pointermove',e=>{const r=visual.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;frame.style.transform='perspective(1000px) rotateY('+(x*5)+'deg) rotateX('+(-y*5)+'deg) translateZ(35px)';});
 visual?.addEventListener('pointerleave',()=>{frame.style.transform='';});
}
if(!reduced)document.querySelectorAll('.featured-work').forEach(card=>{card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;card.style.transform='perspective(1000px) rotateX('+((.5-y)*4)+'deg) rotateY('+((x-.5)*6)+'deg) translateY(-5px)';card.style.setProperty('--pointer-x',(x*100)+'%');card.style.setProperty('--pointer-y',(y*100)+'%');});card.addEventListener('pointerleave',()=>{card.style.transform='';});});
