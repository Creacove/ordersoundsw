import {setupExampleTour} from './exampleTour';
/** A local, reversible product excerpt. It never sends, schedules or changes a real workspace. */
export function initDeskDemo(root: HTMLElement) {
 const choices=[...root.querySelectorAll<HTMLButtonElement>('[data-desk-choice]')];
 const threads=[...root.querySelectorAll<HTMLElement>('[data-desk-thread]')];
 const mobile=matchMedia('(max-width:680px)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const announcement=root.querySelector<HTMLElement>('[data-demo-announcement]')!;
 const announce=(text:string)=>{announcement.textContent=text;};
 const stop=()=>root.getAnimations({subtree:true}).forEach(a=>a.cancel());
 let visible=false;
 let revealTimer:ReturnType<typeof setTimeout>|undefined;
 let active=threads[0];
 let allowReveal=true;
 const clearReveal=()=>{clearTimeout(revealTimer);revealTimer=undefined;};
 const enter=(element:HTMLElement,pointer:boolean)=>{
  stop();
  if(pointer&&!reduced.matches)element.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'});
 };
 const reveal=(animate:boolean)=>{
  clearReveal();
  if(active.hidden||active.dataset.workOpen==='true')return;
  active.dataset.workOpen='true';active.dataset.autoOpen='true';
  syncExpanded();
  if(animate&&!reduced.matches){
   active.querySelector<HTMLElement>('[data-open-work]')!.animate([{transform:'scale(1)'},{transform:'scale(.985)'},{transform:'scale(1)'}],{duration:160,easing:'cubic-bezier(.23,1,.32,1)'});
   active.querySelector<HTMLElement>('.desk-workpane')!.animate([
    {opacity:0,transform:mobile.matches?'translateY(12px)':'translate(-18px,8px)'},
    {opacity:1,transform:'translate(0,0)'}
   ],{duration:300,easing:'cubic-bezier(.23,1,.32,1)'});
  }
 };
 const queueReveal=()=>{
  clearReveal();
  if(!allowReveal||!visible||document.hidden||active.dataset.workOpen==='true')return;
  if(reduced.matches){reveal(false);return;}
  revealTimer=setTimeout(()=>reveal(true),2000);
 };
 root.dataset.enhanced='true';
 root.addEventListener('pointerdown',event=>{if(!(event.target as Element).closest('[data-sample-play]')){allowReveal=false;clearReveal();}},{capture:true});
 root.addEventListener('keydown',()=>{allowReveal=false;clearReveal();},{capture:true});
 const syncExpanded=()=>threads.forEach(thread=>{
  const open=thread.dataset.workOpen==='true';
  thread.querySelector('[data-open-work]')?.setAttribute('aria-expanded',String(open));
  const pane=thread.querySelector<HTMLElement>('.desk-workpane')!;
  if(!open&&pane.contains(document.activeElement))thread.querySelector<HTMLButtonElement>('[data-open-work]')!.focus({preventScroll:true});
  pane.setAttribute('aria-hidden',String(!open));pane.inert=!open;
  thread.querySelector<HTMLElement>('[data-open-label]')!.textContent=mobile.matches&&open?'Close work':'Open work';
  thread.querySelector<HTMLElement>('[data-open-arrow]')!.textContent=mobile.matches&&open?'↑':'↗';
 });
 const placePanes=()=>threads.forEach(thread=>{
  const pane=thread.querySelector<HTMLElement>('.desk-workpane')!;
  const destination=mobile.matches?thread.querySelector<HTMLElement>('.desk-attached-group')!:thread;
  if(pane.parentElement!==destination)destination.append(pane);
 });
 function select(button:HTMLButtonElement,pointer:boolean,automatic=false){
  clearReveal();allowReveal=true;
  stop();
  choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
  threads.forEach(thread=>{thread.hidden=thread.dataset.deskThread!==button.dataset.deskChoice;});
  active=threads.find(t=>!t.hidden)!;
  root.querySelector<HTMLElement>('.desk-thread-stage')!.scrollTop=0;
  active.dataset.workOpen='false';active.dataset.taskView='false';active.dataset.autoOpen='false';
  active.querySelector<HTMLElement>('.desk-artifact-view')!.hidden=false;
  active.querySelector<HTMLElement>('.desk-task-inspector')!.hidden=true;
  enter(active.querySelector<HTMLElement>('.desk-answer')!,pointer);syncExpanded();
  if(!pointer&&!automatic)reveal(false);else queueReveal();
 }
 choices.forEach((button,index)=>{
  button.addEventListener('click',event=>select(button,event.detail>0));
  button.addEventListener('keydown',event=>{
   let next=index;
   if(event.key==='ArrowRight'||event.key==='ArrowDown')next=(index+1)%choices.length;
   else if(event.key==='ArrowLeft'||event.key==='ArrowUp')next=(index+choices.length-1)%choices.length;
   else if(event.key==='Home')next=0;
   else if(event.key==='End')next=choices.length-1;
   else return;
   event.preventDefault();choices[next].focus();select(choices[next],false);
  });
 });
 threads.forEach(thread=>{
  const opener=thread.querySelector<HTMLButtonElement>('[data-open-work]')!;
  const pane=thread.querySelector<HTMLElement>('.desk-workpane')!;
  const artifact=thread.querySelector<HTMLElement>('.desk-artifact-view')!;
  const inspector=thread.querySelector<HTMLElement>('.desk-task-inspector')!;
  const taskButton=thread.querySelector<HTMLButtonElement>('[data-open-task]')!;
  const approval=thread.querySelector<HTMLButtonElement>('[data-sample-approve]')!;
  function showArtifact(){thread.dataset.taskView='false';inspector.hidden=true;artifact.hidden=false;}
  function closeWork(){
   clearReveal();stop();thread.dataset.workOpen='false';syncExpanded();
  }
  opener.addEventListener('click',event=>{
   clearReveal();thread.dataset.autoOpen='false';
   if(mobile.matches&&thread.dataset.workOpen==='true'){closeWork();return;}
   pane.style.display='';thread.dataset.workOpen='true';showArtifact();syncExpanded();
   enter(pane,event.detail>0);
   if(event.detail===0){
    const heading=artifact.querySelector<HTMLElement>('h3')!;
    heading.tabIndex=-1;heading.focus({preventScroll:!mobile.matches});
   }
   announce('Opened '+thread.querySelector('.desk-work-meta>span')!.textContent+'.');
  });
  thread.querySelector('[data-close-work]')!.addEventListener('click',()=>{
   closeWork();opener.focus({preventScroll:true});opener.scrollIntoView({block:'nearest',behavior:'auto'});
  });
  taskButton.addEventListener('click',event=>{
   artifact.hidden=true;inspector.hidden=false;thread.dataset.taskView='true';enter(inspector,(event as MouseEvent).detail>0);
   inspector.querySelector<HTMLElement>('[data-task-heading]')!.focus({preventScroll:!mobile.matches});
   if(mobile.matches)inspector.scrollIntoView({block:'start',behavior:'auto'});
   // The inspector stays inside the same attached object; it does not navigate elsewhere.
  });
  thread.querySelector('[data-back-work]')!.addEventListener('click',()=>{stop();showArtifact();taskButton.focus({preventScroll:!mobile.matches});});
  const assignee=thread.querySelector<HTMLSelectElement>('[data-task-assignee]')!;
  assignee.disabled=false;
  const updateOwner=()=>{
   thread.querySelectorAll<HTMLElement>('[data-task-owner]').forEach(node=>node.textContent=assignee.value);
   thread.querySelector<HTMLElement>('[data-task-initial]')!.textContent=assignee.value[0];
  };
  assignee.addEventListener('change',()=>{updateOwner();announce('Assigned to '+assignee.value+' in this sample.');});
  approval.addEventListener('click',()=>{
   stop();approval.textContent='✓ '+approval.dataset.accepted;approval.disabled=true;
   thread.querySelector<HTMLElement>('[data-work-status]')!.textContent=approval.dataset.accepted!;
   thread.querySelector<HTMLElement>('[data-attached-status]')!.textContent=thread.dataset.deskThread==='creative'?'Selected in sample':'Approved in sample';
   thread.querySelector<HTMLElement>('[data-preview-status]')!.textContent=approval.dataset.accepted+' in sample';
   thread.querySelector<HTMLElement>('[data-decision-prompt]')!.textContent='Saved in this sample';
   const receipt=thread.querySelector<HTMLElement>('[data-sample-receipt]')!;receipt.hidden=false;receipt.textContent=approval.dataset.receipt!;
   announce(approval.dataset.receipt!);
  });
 });
 mobile.addEventListener('change',()=>{stop();placePanes();syncExpanded();});
 reduced.addEventListener('change',()=>{if(reduced.matches){stop();reveal(false);}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearReveal();else queueReveal();});
 placePanes();syncExpanded();
 setupExampleTour(root,choices,threads,select);
 root.querySelector('[data-sample-play]')!.addEventListener('click',()=>{
  if(root.dataset.tour==='paused'){clearReveal();stop();reveal(false);}else queueReveal();
 });
 const observer=new IntersectionObserver(entries=>{
  visible=entries[0].intersectionRatio>=.25;
  if(visible)queueReveal();else clearReveal();
 },{threshold:[0,.25]});
 // The growing mobile work must not invalidate its own visibility measurement.
 // Once the conversation index leaves view, no new work is revealed below the reader.
 observer.observe(root.querySelector('.desk-conversations')!);
}
