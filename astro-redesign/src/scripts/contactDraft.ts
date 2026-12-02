const form=document.querySelector<HTMLFormElement>('[data-contact-brief]');
if(form){
 const status=form.querySelector<HTMLElement>('[data-contact-status]')!;
 const copy=form.querySelector<HTMLButtonElement>('[data-copy-brief]')!;
 const download=form.querySelector<HTMLButtonElement>('[data-download-brief]')!;
 const interest=form.elements.namedItem('interest') as HTMLSelectElement;
 const requested=new URLSearchParams(window.location.search).get('interest');
 if(requested==='services'||requested==='team') interest.value=requested;
 const brief=()=>{
  const data=new FormData(form);
  const value=(key:string)=>String(data.get(key)||'').trim();
  return [`Artist / team: ${value('artist')}`,`Reply email: ${value('email')}`,`Interested in: ${interest.selectedOptions[0].textContent}`, '',value('situation'),'',value('music')?`Music / work: ${value('music')}`:'',value('timeframe')?`Timeframe: ${value('timeframe')}`:'',`Budget: ${value('budget')}`].filter((line,index,all)=>line!==''||all[index-1]!=='').join('\n');
 };
 copy.hidden=false;
 download.hidden=false;
 form.addEventListener('submit',event=>{
  event.preventDefault();
  if(!form.reportValidity()) return;
  const name=String(new FormData(form).get('artist')||'').trim();
  const destination=`mailto:ordersoundsapp@gmail.com?subject=${encodeURIComponent(`Music enquiry — ${name}`)}&body=${encodeURIComponent(brief())}`;
  if(destination.length>1800){
   status.textContent='For this longer brief, copy or download your message, then add it to an email to ordersoundsapp@gmail.com. Your entries are still here. Nothing has been sent.';
   return;
  }
  status.textContent='Continue in your email app to review and send. Nothing has been sent from this page. If your app didn’t open, copy your brief and email ordersoundsapp@gmail.com.';
  window.location.href=destination;
 });
 copy.addEventListener('click',async()=>{
  try{await navigator.clipboard.writeText(brief());status.textContent='Brief copied. Paste it into an email to ordersoundsapp@gmail.com, then review and send.';}
  catch{status.textContent='Copy isn’t available in this browser. Your entries are still here; copy them into an email to ordersoundsapp@gmail.com.';}
 });
 download.addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([brief()],{type:'text/plain;charset=utf-8'}));
  const link=document.createElement('a');
  link.href=url;link.download='ordersounds-brief.txt';link.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  status.textContent='Brief downloaded. Attach it to an email to ordersoundsapp@gmail.com, then review and send.';
 });
}
