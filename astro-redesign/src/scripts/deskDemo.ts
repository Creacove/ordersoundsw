/** A local, reversible product excerpt. It never sends, schedules or changes a real workspace. */
export function initDeskDemo(root: HTMLElement) {
 const choices=[...root.querySelectorAll<HTMLButtonElement>('[data-desk-choice]')];
 const threads=[...root.querySelectorAll<HTMLElement>('[data-desk-thread]')];
 const mobile=matchMedia('(max-width:680px)');
 const reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const announcement=root.querySelector<HTMLElement>('[data-demo-announcement]')!;
 const announce=(text:string)=>{announcement.textContent=text;};
 const stop=()=>root.getAnimations({subtree:true}).forEach(a=>a.cancel());
 const enter=(element:HTMLElement,pointer:boolean)=>{
  stop();
  if(pointer&&!reduced.matches)element.animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'cubic-bezier(.23,1,.32,1)'});
 };
 const syncExpanded=()=>threads.forEach(thread=>{
  const open=!mobile.matches||thread.dataset.workOpen==='true';
  thread.querySelector('[data-open-work]')?.setAttribute('aria-expanded',String(open));
  thread.querySelector('.desk-workpane')?.setAttribute('aria-hidden',String(!open));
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
  const pane=thread.querySelector<HTMLElement>('.desk-workpane')!;
  const artifact=thread.querySelector<HTMLElement>('.desk-artifact-view')!;
  const inspector=thread.querySelector<HTMLElement>('.desk-task-inspector')!;
  const taskButton=thread.querySelector<HTMLButtonElement>('[data-open-task]')!;
  const approval=thread.querySelector<HTMLButtonElement>('[data-sample-approve]')!;
  function showArtifact(){thread.dataset.taskView='false';inspector.hidden=true;artifact.hidden=false;}
  opener.addEventListener('click',event=>{
   thread.dataset.workOpen='true';showArtifact();syncExpanded();enter(pane,event.detail>0);
   if(mobile.matches){pane.querySelector<HTMLButtonElement>('[data-close-work]')!.focus({preventScroll:true});pane.scrollIntoView({block:'start',behavior:'auto'});}
   else if(event.detail===0){
    const heading=artifact.querySelector<HTMLElement>('h3')!;
    heading.tabIndex=-1;heading.focus({preventScroll:true});
   }
   announce('Opened '+thread.querySelector('.desk-work-meta>span')!.textContent+'.');
  });
  thread.querySelector('[data-close-work]')!.addEventListener('click',()=>{
   stop();thread.dataset.workOpen='false';syncExpanded();opener.focus({preventScroll:true});opener.scrollIntoView({block:'nearest',behavior:'auto'});
  });
  taskButton.addEventListener('click',event=>{
   artifact.hidden=true;inspector.hidden=false;thread.dataset.taskView='true';enter(inspector,(event as MouseEvent).detail>0);
   inspector.querySelector<HTMLElement>('[data-task-heading]')!.focus({preventScroll:true});
   if(mobile.matches)pane.scrollIntoView({block:'start',behavior:'auto'});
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
   thread.querySelector<HTMLElement>('[data-decision-prompt]')!.textContent='Waiting for your review';
   const receipt=thread.querySelector<HTMLElement>('[data-sample-receipt]')!;receipt.hidden=true;receipt.textContent='';
  });
  select(choices[0],false);announce('Sample reset. The next release conversation is selected.');
 });
 mobile.addEventListener('change',()=>{stop();syncExpanded();});
 reduced.addEventListener('change',()=>{if(reduced.matches)stop();});
 syncExpanded();
}
