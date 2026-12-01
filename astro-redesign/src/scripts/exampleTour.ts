/** A marketing preview, never an automatic action in the sample workspace. */
export function setupExampleTour(root:HTMLElement, choices:HTMLButtonElement[], threads:HTMLElement[], select:(button:HTMLButtonElement,pointer:boolean)=>void){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const control=root.querySelector<HTMLButtonElement>('[data-sample-play]')!;
 const stage=root.querySelector<HTMLElement>('.desk-thread-stage')!;
 const durations=[12000,14000,14000];
 let enabled=!reduced.matches, visible=false, hovered=false;
 let timer:ReturnType<typeof setTimeout>|undefined;
 let progress:Animation|undefined;
 function clear(){clearTimeout(timer);timer=undefined;progress?.cancel();progress=undefined;}
 function label(){
  control.hidden=reduced.matches;
  control.setAttribute('aria-label',enabled?'Pause automatic example previews':'Play automatic example previews');
  control.querySelector('[data-tour-label]')!.textContent=enabled?'Pause':'Play';
  control.querySelector('[data-tour-icon]')!.textContent=enabled?'Ⅱ':'▷';
  root.dataset.tour=enabled?'playing':'paused';
 }
 function schedule(){
  clear();label();
  if(!enabled||!visible||hovered||document.hidden||reduced.matches)return;
  const index=choices.findIndex(button=>button.getAttribute('aria-pressed')==='true');
  const bar=choices[index].querySelector<HTMLElement>('.desk-choice-progress')!;
  progress=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:durations[index],easing:'linear',fill:'forwards'});
  timer=setTimeout(()=>{select(choices[(index+1)%choices.length],true);schedule();},durations[index]);
 }
 function pause(){enabled=false;clear();label();}
 // Reading and acting take precedence over the tour. It never resumes after manual use.
 root.addEventListener('pointerdown',event=>{if(!control.contains(event.target as Node))pause();},{capture:true});
 root.addEventListener('focusin',event=>{if(!control.contains(event.target as Node))pause();});
 root.addEventListener('keydown',event=>{if(!control.contains(event.target as Node))pause();},{capture:true});
 control.addEventListener('click',()=>{
  enabled=!enabled;
  if(enabled){
   // Resume only the preview. Decisions and assignees remain untouched.
   threads.forEach(thread=>{thread.dataset.workOpen='false';thread.dataset.taskView='false';thread.querySelector<HTMLElement>('.desk-artifact-view')!.hidden=false;thread.querySelector<HTMLElement>('.desk-task-inspector')!.hidden=true;});
   select(choices.find(button=>button.getAttribute('aria-pressed')==='true')!,false);
   reserveHeight();
  }
  schedule();
 });
 root.addEventListener('pointerenter',()=>{if(fine.matches){hovered=true;clear();}});
 root.addEventListener('pointerleave',()=>{hovered=false;schedule();});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{enabled=false;schedule();});
 const observer=new IntersectionObserver(entries=>{visible=entries[0].intersectionRatio>=.35;schedule();},{threshold:[0,.35]});
 observer.observe(root);
 // The same paper window holds all three examples without pushing the page around.
 function reserveHeight(){
  if(threads.some(thread=>thread.dataset.workOpen==='true'||thread.dataset.taskView==='true'))return;
  stage.style.removeProperty('--desk-preview-height');
  const width=stage.clientWidth;
  let height=0;
  threads.forEach(thread=>{
   const hidden=thread.hidden, style=thread.getAttribute('style');
   thread.hidden=false;Object.assign(thread.style,{position:'absolute',visibility:'hidden',width:width+'px',inset:'0 auto auto 0'});
   height=Math.max(height,thread.getBoundingClientRect().height);
   thread.hidden=hidden;
   if(style===null)thread.removeAttribute('style');else thread.setAttribute('style',style);
  });
  stage.style.minHeight=Math.ceil(height)+'px';
  stage.style.setProperty('--desk-preview-height',Math.ceil(height)+'px');
 }
 reserveHeight();document.fonts.ready.then(reserveHeight);
 let resize:ReturnType<typeof setTimeout>;
 addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{reserveHeight();schedule();},200);},{passive:true});
 label();
}
