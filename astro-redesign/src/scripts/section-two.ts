import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { setupSectionThree } from './section-three';

gsap.registerPlugin(ScrollTrigger);

const section=document.querySelector<HTMLElement>('.chapter--work .section-two')!;
const chapter=document.querySelector<HTMLElement>('.chapter--work')!;
const hero=document.querySelector<HTMLElement>('[data-hero]')!;
const heroChapter=document.querySelector<HTMLElement>('.chapter--hero')!;
const objectStage=document.querySelector<HTMLElement>('.object-stage')!;
const stage=objectStage.querySelector<HTMLElement>('.hero__stage')!;
const prop=(name:string)=>objectStage.querySelector<HTMLElement>('[data-s2="'+name+'"]')!;
const images=[...objectStage.querySelectorAll<HTMLImageElement>('[data-s2] img')];
const load=()=>Promise.all(images.map(img=>img.decode().catch(()=>{})));
const mm=gsap.matchMedia();

const conditions={motion:'(prefers-reduced-motion:no-preference)',mobile:'(max-width:600px)',tablet:'(min-width:601px) and (max-width:1000px)'};
const buildJourney=(context:gsap.Context)=>{
 if(!context.conditions?.motion){section.inert=false;return;}
 const mobile=context.conditions.mobile,tablet=context.conditions.tablet;
 const pieces=['releases','marketing','business','opportunities','next'];
 const bounds=prop('record').getBoundingClientRect(),stack=prop('handled').getBoundingClientRect();
 const area=objectStage.getBoundingClientRect();
 const source=stage.querySelector('.hero__standin-sleeve')!.getBoundingClientRect(),stageBox=stage.getBoundingClientRect();
 const scale=bounds.width*.65/source.width;
 const x=bounds.left-stageBox.left-(source.left-stageBox.left)*scale;
 const y=bounds.top-stageBox.top-(source.top-stageBox.top)*scale;

 gsap.set(prop('record'),{visibility:'hidden'});
 gsap.set(section,{visibility:'visible'});
 gsap.set(objectStage.querySelector('.section-two__stage'),{visibility:'visible'});

 gsap.set(objectStage.querySelectorAll('.s2-line'),{opacity:1,yPercent:0,x:0});
 gsap.set(objectStage.querySelector('.section-two__eyebrow'),{opacity:1,y:0});
 // The physical performance is intentionally short: reveal, read, gather, resolve.
 // The bound Desk stack is the payoff of Section 2 and then holds.
 const physicalTl=gsap.timeline({paused:true,defaults:{ease:'power2.out'}});
 physicalTl
  .to(stage,{x,y,scale,duration:.42,ease:'power3.inOut'},0)
  .to(objectStage.querySelector('.turn-control'),{autoAlpha:0,duration:.18},0);

 const angles=[-5,4,3,-6,3];
 const arrivals=[.12,.22,.32,.42,.52];
 arrivals.forEach((at,i)=>{
  const el=prop(pieces[i]),r=el.getBoundingClientRect();
  physicalTl.fromTo(el,{
    x:bounds.left+bounds.width*.3-r.left-r.width*.5,
    y:bounds.top+bounds.height*.35-r.top-r.height*.5,
    scale:.72,opacity:0,rotation:0
   },{
    x:0,y:0,scale:1,opacity:1,
    rotation:angles[i]*(mobile?.5:1),
    duration:.35,ease:'power2.out'
   },at)
   .to(el,{
    x:stack.left+stack.width*(.46+i*.012)-r.left-r.width*.5,
    y:stack.top+stack.height*(.42+i*.025)-r.top-r.height*.5,
    rotation:-5+i*2,
    scale:Math.min(1.15,stack.width*.7/r.width),
    duration:.38,ease:'power3.inOut'
   },1.10+i*.018)
   .to(el,{opacity:0,duration:.14,ease:'power1.out'},1.49);
 });

 physicalTl
  .to(stage,{opacity:0,y:y-14,scale:scale*1.04,duration:.30,ease:'power2.inOut'},1.24)
  .to('.s2-bundle-contact',{opacity:.85,scaleX:1,duration:.25,ease:'power2.out'},1.47)
  .fromTo(prop('handled'),{opacity:0,y:5},{
    opacity:1,
    x:area.width*(mobile?.5:tablet?.55:.72)-(stack.left-area.left+stack.width*.5),
    y:-area.height*(mobile?.07:.13),
    scale:mobile?1.65:1.22,
    duration:.34,ease:'power3.out'
   },1.48)
  .to({}, {duration:.08},1.76);

 // Measure the resolved bundle once so Section 3 can inherit it exactly.
 physicalTl.progress(1);
 const final=prop('handled').getBoundingClientRect();
 const bundle={left:final.left-area.left,top:final.top-area.top,width:final.width};
 physicalTl.progress(0).pause();

 const three=setupSectionThree(bundle);
 const signals=document.querySelector<HTMLElement>('.chapter--signals')!;
 const copyTwo=objectStage.querySelector<HTMLElement>('.section-two__copy')!;
 const copyThree=objectStage.querySelector<HTMLElement>('.section-three__copy')!;
 const clamp=gsap.utils.clamp(0,1);
 const mask=(element:HTMLElement,entrance:number,exit:number)=>{
  gsap.set(element,{opacity:entrance>0&&exit<1?1:0,y:0,clipPath:'none'});
  gsap.set(element.querySelectorAll('.s2-line,.s3-line'),{yPercent:110*(1-entrance)-110*exit});
  gsap.set(element.querySelectorAll('.section-two__eyebrow,.s3-eyebrow'),{opacity:entrance*(1-exit)});
  const support=element.querySelector('p');
  if(support)gsap.set(support,{opacity:entrance>=1&&exit===0?1:0});
 };
 // All states are functions of scroll position. No timers race a reversal.
 const render=()=>{
  const y=window.scrollY,h=innerHeight;
  const workStart=chapter.offsetTop,signalStart=signals.offsetTop;
  const workProgress=clamp((y-workStart+h*.55)/(h*1.1));
  const signalProgress=clamp((y-signalStart+h*.30)/(h*.80));
  const handoff=clamp((y-h*.18)/(h*.34));
  hero.dataset.handoffProgress=String(handoff);
  hero.dispatchEvent(new CustomEvent('desk:handoff',{detail:{progress:handoff}}));
  physicalTl.progress(workProgress);
  three.timeline.progress(signalProgress);
  mask(copyTwo,clamp((y-workStart+h*.55)/(h*.20)),clamp((y-signalStart+h*.48)/(h*.16)));
  mask(copyThree,clamp((y-signalStart+h*.32)/(h*.14)),0);
 };
 const journeyTrigger=ScrollTrigger.create({
  trigger:heroChapter,start:'top top',end:()=>signals.offsetTop+signals.offsetHeight,
  onUpdate:render,onRefresh:render
 });
 void load();
 render();
 if(import.meta.env.DEV){
  (window as any).__deskJourney={render,info:()=>({scroll:scrollY,work:physicalTl.progress(),signals:three.timeline.progress()})};
 }

 return()=>{
  journeyTrigger.kill();physicalTl.kill();three.cleanup();
 };

};
mm.add(conditions,buildJourney);
let resizeTimer:ReturnType<typeof setTimeout>;
let measuredWidth=innerWidth;
let measuredHeight=innerHeight;
addEventListener('resize',()=>{
 if(innerWidth===measuredWidth&&Math.abs(innerHeight-measuredHeight)<80)return;
 clearTimeout(resizeTimer);
 resizeTimer=setTimeout(()=>{
  measuredWidth=innerWidth;measuredHeight=innerHeight;
  mm.revert();
  mm.add(conditions,buildJourney);
  ScrollTrigger.refresh();
 },180);
},{passive:true});
