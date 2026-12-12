// Same triggers as Money Well Studio; separate storage and confirmed saves.
const dialog=document.querySelector<HTMLDialogElement>('#newsletter-popup');
if(dialog){
 const form=dialog.querySelector<HTMLFormElement>('form')!;
 const status=dialog.querySelector<HTMLElement>('[role="status"]')!;
 const submit=form.querySelector<HTMLButtonElement>('[type="submit"]')!;
 const endpoint=dialog.dataset.endpoint||'';
 const read=(key:string)=>{try{return localStorage.getItem(key);}catch{return null;}};
 const write=(key:string,value:string)=>{try{localStorage.setItem(key,value);}catch{/* Form remains usable when browser storage is blocked. */}};
 const subscribed='wtmNewsletterSubscribed';const dismissed='wtmNewsletterDismissedUntil';
 let opener:Element|null=null;let shown=false;let pending=false;let timer:ReturnType<typeof setTimeout>|undefined;
 const stopTriggers=()=>{clearTimeout(timer);window.removeEventListener('scroll',onScroll);};
 const show=()=>{if(dialog.open)return;opener=document.activeElement;shown=true;stopTriggers();dialog.showModal();};
 const close=()=>{write(dismissed,String(Date.now()+30*86400000));dialog.close();};
 function onScroll(){const height=document.documentElement.scrollHeight-innerHeight;if(height>0&&scrollY/height>=.4&&!shown)show();}
 dialog.querySelector('.newsletter-close')!.addEventListener('click',close);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.addEventListener('click',e=>{const rect=dialog.getBoundingClientRect();if(e.target===dialog&&((e as MouseEvent).clientX<rect.left||(e as MouseEvent).clientX>rect.right||(e as MouseEvent).clientY<rect.top||(e as MouseEvent).clientY>rect.bottom))close();});
 dialog.addEventListener('close',()=>{if(opener instanceof HTMLElement)opener.focus();});
 document.querySelectorAll<HTMLAnchorElement>('[data-newsletter-open]').forEach(link=>link.addEventListener('click',e=>{e.preventDefault();show();}));
 // Print views have no newsletter component. An explicit Subscribe link always works,
 // including after a previous dismissal or signup on the same browser.
 if(endpoint&&read(subscribed)!=='true'&&Number(read(dismissed)||0)<Date.now()){
 timer=setTimeout(show,10000);window.addEventListener('scroll',onScroll,{passive:true});
 }
 form.addEventListener('submit',async e=>{
 e.preventDefault();if(pending||!form.reportValidity())return;
 if(!endpoint){status.textContent='Signup is not connected yet. Please check back soon.';return;}
 if(!/^https:\/\/script\.google\.com\/macros\/s\/[^/]+\/exec$/.test(endpoint)){status.textContent='Signup is temporarily unavailable. Please try again later.';return;}
 pending=true;submit.disabled=true;status.textContent='Saving your signup…';
 const requestId=crypto.randomUUID();const frame=document.createElement('iframe');frame.name='wtm-signup-'+requestId;frame.hidden=true;frame.title='Secure signup response';document.body.append(frame);
 const transport=document.createElement('form');transport.method='POST';transport.action=endpoint;transport.target=frame.name;transport.hidden=true;
 const data=new FormData(form);const values={firstName:String(data.get('firstName')||'').trim(),email:String(data.get('email')||'').trim(),website:String(data.get('website')||''),consent:String(data.get('consent')==='on'),source:location.pathname,origin:location.origin,requestId};
 for(const [name,value] of Object.entries(values)){const input=document.createElement('input');input.name=name;input.value=value;transport.append(input);}document.body.append(transport);
 let timeout:ReturnType<typeof setTimeout>;
 const cleanup=()=>{clearTimeout(timeout);window.removeEventListener('message',receive);transport.remove();frame.remove();pending=false;submit.disabled=false;};
 const receive=(event:MessageEvent)=>{let trusted=false;try{const host=new URL(event.origin).hostname;trusted=event.origin.startsWith('https://')&&(host==='script.google.com'||host==='script.googleusercontent.com'||host.endsWith('.script.googleusercontent.com')||host.endsWith('-script.googleusercontent.com'));}catch{}
 if(!trusted||event.data?.type!=='wtm-newsletter'||event.data?.requestId!==requestId)return;
 if(event.data.ok===true){write(subscribed,'true');status.textContent='You’re on the list. Welcome to Worth the Mess Kitchen!';form.reset();}else{status.textContent='We couldn’t save your signup. Please try again.';}cleanup();};
 window.addEventListener('message',receive);timeout=setTimeout(()=>{status.textContent='We couldn’t confirm your signup. Please try again; duplicate signups won’t be added.';cleanup();},30000);
 transport.submit();
 });
}
