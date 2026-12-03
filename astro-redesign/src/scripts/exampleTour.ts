/** A marketing preview, never an automatic action in the sample workspace. */
export function setupExampleTour(root:HTMLElement, choices:HTMLButtonElement[], threads:HTMLElement[], select:(button:HTMLButtonElement,pointer:boolean,automatic?:boolean)=>void){
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const fine=matchMedia('(hover:hover) and (pointer:fine)');
 const control=root.querySelector<HTMLButtonElement>('[data-sample-play]')!;
 const stage=root.querySelector<HTMLElement>('.desk-thread-stage')!;
 const durations=[6000,7000,7000];
 let enabled=!reduced.matches, visible=false, hovered=false;
 let timer:ReturnType<typeof setTimeout>|undefined;
 let progress:Animation|undefined;
 function clear(){clearTimeout(timer);timer=undefined;progress?.cancel();progress=undefined;}
 function label(){
  control.hidden=reduced.matches;
  control.setAttribute('aria-label',enabled?'Pause automatic example previews':'Play automatic example previews');
  control.title=enabled?'Pause previews':'Resume previews';
  control.querySelector('[data-tour-icon]')!.textContent=enabled?'Ⅱ':'▷';
  root.dataset.tour=enabled?'playing':'paused';
 }
 function schedule(){
  clear();label();
  if(!enabled||!visible||hovered||document.hidden||reduced.matches)return;
  const index=choices.findIndex(button=>button.getAttribute('aria-pressed')==='true');
  const bar=choices[index].querySelector<HTMLElement>('.desk-choice-progress')!;
  progress=bar.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:durations[index],easing:'linear',fill:'forwards'});
  timer=setTimeout(()=>{select(choices[(index+1)%choices.length],true,true);schedule();},durations[index]);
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
   select(choices.find(button=>button.getAttribute('aria-pressed')==='true')!,true,true);
   reserveHeight();
  }
  schedule();
 });
 root.addEventListener('pointerenter',()=>{if(fine.matches){hovered=true;clear();}});
 root.addEventListener('pointerleave',()=>{hovered=false;schedule();});
 document.addEventListener('visibilitychange',schedule);
 reduced.addEventListener('change',()=>{enabled=false;schedule();});
 const observer=new IntersectionObserver(entries=>{visible=entries[0].intersectionRatio>=.35;schedule();},{threshold:[0,.35]});
 // The index stays stable while mobile work expands in normal document flow.
 // Stop automatic swaps when the reader scrolls down into an expanded artifact.
 observer.observe(root.querySelector('.desk-conversations')!);
 function reserveHeight(){
  // Only desktop reserves a window. Mobile must grow with its content.
  stage.style.removeProperty('min-height');
  stage.style.removeProperty('--desk-preview-height');
 }

 reserveHeight();document.fonts.ready.then(reserveHeight);
 let resize:ReturnType<typeof setTimeout>;
 addEventListener('resize',()=>{clearTimeout(resize);resize=setTimeout(()=>{reserveHeight();schedule();},200);},{passive:true});
 label();
}
