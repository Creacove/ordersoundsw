import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function setupSectionThree(bundle:{left:number;top:number;width:number}){
 const root=document.querySelector<HTMLElement>('.chapter--signals .section-three')!;
 const chapter=document.querySelector<HTMLElement>('.chapter--signals')!;
 const objectStage=document.querySelector<HTMLElement>('.object-stage')!;
 const find=(s:string)=>objectStage.querySelector<HTMLElement>(s) ?? root.querySelector<HTMLElement>(s)!;
 const images=[...objectStage.querySelectorAll<HTMLImageElement>('.s3-stage img[data-src]')];
 const load=()=>Promise.all(images.map(img=>{
  if(img.dataset.src&&!img.getAttribute('src'))img.src=img.dataset.src;
  return img.decode().catch(()=>{});
 }));
 const area=objectStage.getBoundingClientRect();
 const stage=objectStage.querySelector<HTMLElement>('.s3-stage')!.getBoundingClientRect();

 gsap.set(root,{visibility:'visible'});
 gsap.set(objectStage.querySelector('.s3-stage'),{visibility:'visible'});
 root.inert=false;
 gsap.set([find('.s3-stack'),find('.s3-band')],{
  left:bundle.left-(stage.left-area.left),
  top:bundle.top-(stage.top-area.top),
  width:bundle.width
 });
 const bounds=find('.s3-stack').getBoundingClientRect();

 gsap.set(objectStage.querySelectorAll('.s3-line'),{yPercent:0,opacity:1});
 gsap.set(objectStage.querySelectorAll('.s3-eyebrow,.section-three__copy>p'),{opacity:1});
 // Section 2 owns the bound stack. Section 3 only opens it after the new world
 // is substantially in view.
 const physicalNodes=[
  find('.s3-stack'),find('.s3-band'),
  ...[...objectStage.querySelectorAll<HTMLElement>('.s3-paper')],
  find('.s3-lens'),find('.s3-decision')
 ];
 gsap.set(physicalNodes,{opacity:0});

 const physicalTl=gsap.timeline({paused:true,defaults:{ease:'power2.out'}});
 physicalTl
  .to(find('.s3-stack'),{opacity:1,duration:.22},0)
  .to('.s2-handled img',{opacity:0,duration:.22},0)
  .to(find('.s3-band'),{opacity:1,duration:.10},.02)
  .to(find('.s3-band'),{y:65,opacity:0,duration:.36,ease:'power3.in'},.18);

 ['timing','content','budget'].forEach((name,i)=>{
  const el=find('.s3-'+name),r=el.getBoundingClientRect();
  physicalTl.fromTo(el,{
    x:bounds.left+bounds.width*.5-r.left-r.width*.5,
    y:bounds.top+bounds.height*.35-r.top-r.height*.5,
    scale:.82,
    rotation:3-i*3,
    opacity:0
   },{
    x:0,y:0,scale:1,rotation:0,opacity:1,
    duration:.42,ease:'power2.out'
   },.34+i*.11);
 });

 physicalTl
  .fromTo(find('.s3-lens'),{x:-35,y:20,rotation:-5,opacity:0},{
    x:30,y:-10,rotation:3,opacity:.42,duration:.58,ease:'power2.inOut'
   },.84)
  .to(find('.s3-stack'),{opacity:.30,duration:.48},.84)
  .to(find('.s3-stack'),{opacity:.08,duration:.34},1.36)
  .to(find('.s3-lens'),{opacity:.08,duration:.34},1.36)
  .fromTo(find('.s3-decision'),{y:25,opacity:0},{
    opacity:1,y:0,duration:.48,ease:'power3.out'
   },1.38)
  .fromTo(find('.s3-decision strong'),{y:8,opacity:0},{
    y:0,opacity:1,duration:.32
   },1.50)
  .fromTo(find('.s3-action'),{y:40,opacity:0},{
    opacity:1,y:0,duration:.40,ease:'power3.out'
   },1.82)
  .fromTo(find('.s3-action strong'),{y:6,opacity:0},{
    y:0,opacity:1,duration:.28
   },1.94)
  .to({}, {duration:.08},2.20);

 void load();
 return {timeline:physicalTl,cleanup:()=>physicalTl.kill()};
}

const reduced=matchMedia('(prefers-reduced-motion:reduce)');
const showStatic=()=>{
 if(!reduced.matches)return;
 const root=document.querySelector<HTMLElement>('.section-three')!;
 root.inert=false;
 document.querySelectorAll<HTMLImageElement>('.s3-stage img[data-src]').forEach(img=>{
  img.src=img.dataset.src!;
  img.loading='lazy';
 });
};
showStatic();
reduced.addEventListener('change',showStatic);
