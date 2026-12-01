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
 let introPlayed=false;
 const introAnimations:Animation[]=[];
 // Any interaction finishes the presentation immediately. Reading never waits on motion.
 const finishIntro=()=>{introPlayed=true;introAnimations.forEach(animation=>animation.cancel());};
 root.addEventListener('pointerdown',finishIntro,{capture:true});
 root.addEventListener('keydown',finishIntro,{capture:true});
 const enter=(element:HTMLElement,pointer:boolean)=>{
  stop();
  if(pointer&&!reduced.matches)element.animate([{transform:'translateY(5px)'},{transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});
 };
 const syncExpanded=()=>threads.forEach(thread=>{
  const open=!mobile.matches||thread.dataset.workOpen==='true';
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
 function select(button:HTMLButtonElement,pointer:boolean){
  stop();
  choices.forEach(choice=>choice.setAttribute('aria-pressed',String(choice===button)));
  threads.forEach(thread=>{thread.hidden=thread.dataset.deskThread!==button.dataset.deskChoice;});
  const thread=threads.find(t=>!t.hidden)!;
  enter(thread,pointer);syncExpanded();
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
  const attachment=thread.querySelector<HTMLElement>('.desk-attached-group')!;
  const pane=thread.querySelector<HTMLElement>('.desk-workpane')!;
  const artifact=thread.querySelector<HTMLElement>('.desk-artifact-view')!;
  const inspector=thread.querySelector<HTMLElement>('.desk-task-inspector')!;
  const taskButton=thread.querySelector<HTMLButtonElement>('[data-open-task]')!;
  const approval=thread.querySelector<HTMLButtonElement>('[data-sample-approve]')!;
  let accordion:Animation|null=null;
  function showArtifact(){thread.dataset.taskView='false';inspector.hidden=true;artifact.hidden=false;}
  function closeWork(pointer:boolean){
   const from=attachment.getBoundingClientRect().height;
   accordion?.cancel();
   thread.dataset.workOpen='false';syncExpanded();
   if(pointer&&!reduced.matches){
    const to=attachment.getBoundingClientRect().height;
    const animation=attachment.animate([{height:from+'px'},{height:to+'px'}],{duration:220,easing:'cubic-bezier(.23,1,.32,1)'});
    accordion=animation;
    animation.finished.catch(()=>{}).finally(()=>{if(accordion===animation)accordion=null;});
   }
  }
  opener.addEventListener('click',event=>{
   if(mobile.matches&&thread.dataset.workOpen==='true'){closeWork(event.detail>0);return;}
   const from=mobile.matches?attachment.getBoundingClientRect().height:0;
   accordion?.cancel();accordion=null;pane.style.display='';thread.dataset.workOpen='true';showArtifact();syncExpanded();
   if(mobile.matches){
    if(event.detail>0&&!reduced.matches){
     const height=attachment.getBoundingClientRect().height;
     const animation=attachment.animate([{height:from+'px'},{height:height+'px'}],{duration:260,easing:'cubic-bezier(.23,1,.32,1)'});
     accordion=animation;animation.finished.catch(()=>{}).finally(()=>{if(accordion===animation)accordion=null;});
    }
   }else enter(pane,event.detail>0);
   if(event.detail===0){
    const heading=artifact.querySelector<HTMLElement>('h3')!;
    heading.tabIndex=-1;heading.focus({preventScroll:true});
   }
   announce('Opened '+thread.querySelector('.desk-work-meta>span')!.textContent+'.');
  });
  thread.querySelector('[data-close-work]')!.addEventListener('click',()=>{
   closeWork(false);opener.focus({preventScroll:true});opener.scrollIntoView({block:'nearest',behavior:'auto'});
  });
  taskButton.addEventListener('click',event=>{
   artifact.hidden=true;inspector.hidden=false;thread.dataset.taskView='true';enter(inspector,(event as MouseEvent).detail>0);
   inspector.querySelector<HTMLElement>('[data-task-heading]')!.focus({preventScroll:true});
   // The inspector stays inside the same attached object; it does not navigate elsewhere.
  });
  thread.querySelector('[data-back-work]')!.addEventListener('click',()=>{stop();showArtifact();taskButton.focus({preventScroll:true});});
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
 root.querySelector('[data-sample-reset]')!.addEventListener('click',()=>{
  stop();
  threads.forEach(thread=>{
   thread.dataset.workOpen='false';thread.dataset.taskView='false';
   thread.querySelector<HTMLElement>('.desk-artifact-view')!.hidden=false;
   thread.querySelector<HTMLElement>('.desk-task-inspector')!.hidden=true;
   const assignee=thread.querySelector<HTMLSelectElement>('[data-task-assignee]')!;assignee.selectedIndex=0;
   thread.querySelectorAll<HTMLElement>('[data-task-owner]').forEach(node=>node.textContent=assignee.value);
   thread.querySelector<HTMLElement>('[data-task-initial]')!.textContent=assignee.value[0];
   const approval=thread.querySelector<HTMLButtonElement>('[data-sample-approve]')!;approval.disabled=false;approval.textContent=approval.dataset.action!;
   thread.querySelector<HTMLElement>('[data-work-status]')!.textContent='Ready for review';
   thread.querySelector<HTMLElement>('[data-attached-status]')!.textContent='';
   thread.querySelector<HTMLElement>('[data-preview-status]')!.textContent='Prepared for your review';
   thread.querySelector<HTMLElement>('[data-decision-prompt]')!.textContent='Waiting for your review';
   const receipt=thread.querySelector<HTMLElement>('[data-sample-receipt]')!;receipt.hidden=true;receipt.textContent='';
  });
  select(choices[0],false);announce('Sample reset. The next release conversation is selected.');
 });
 mobile.addEventListener('change',()=>{stop();threads.forEach(thread=>thread.querySelector<HTMLElement>('.desk-workpane')!.style.display='');syncExpanded();placePanes();});
 reduced.addEventListener('change',()=>{if(reduced.matches)stop();});
 placePanes();syncExpanded();
 setupExampleTour(root,choices,threads,select);
 const observer=new IntersectionObserver(entries=>{
  if(introPlayed||!entries.some(entry=>entry.isIntersecting))return;
  introPlayed=true;observer.disconnect();
  if(reduced.matches)return;
  const thread=threads.find(t=>!t.hidden)!;
  const question=thread.querySelector<HTMLElement>('.desk-question')!;
  const answer=thread.querySelector<HTMLElement>('.desk-answer')!;
  const paragraph=answer.querySelector<HTMLParagraphElement>('p')!;
  const words=paragraph.textContent!.split(/\s+/);
  // Accessible text is untouched; only a presentation copy is split for the first reveal.
  const accessible=document.createElement('span');accessible.className='desk-sr-only';accessible.textContent=paragraph.textContent;
  const visual=document.createElement('span');visual.setAttribute('aria-hidden','true');
  words.forEach((word,index)=>{const span=document.createElement('span');span.textContent=word+(index<words.length-1?' ':'');visual.append(span);});
  paragraph.replaceChildren(accessible,visual);
  introAnimations.push(question.animate([{transform:'translateY(8px)'},{transform:'translateY(0)'}],{duration:300,easing:'cubic-bezier(.23,1,.32,1)'}));
  introAnimations.push(answer.querySelector('span')!.animate([{transform:'translateY(3px)'},{transform:'translateY(0)'}],{duration:220,delay:120,fill:'backwards'}));
  [...visual.children].forEach((word,index)=>introAnimations.push(word.animate([{color:'#7b558d'},{color:'#29222b'}],{duration:180,delay:180+index*18,fill:'backwards',easing:'ease-out'})));
  introAnimations.push(thread.querySelector(mobile.matches?'.desk-attached-group':'.desk-attached-work')!.animate([{transform:'translateY(7px)'},{transform:'translateY(0)'}],{duration:320,delay:400,fill:'backwards',easing:'cubic-bezier(.23,1,.32,1)'}));
 },{rootMargin:'0px 0px -15% 0px',threshold:.2});
 observer.observe(root.querySelector('.desk-conversation')!);
}
