const WA='919975109967';
function waLink(message){return `https://wa.me/${WA}?text=${encodeURIComponent(message)}`}
function serviceMessage(service='decoration services'){return `Hello Mahalaxmi Decorators, I am interested in ${service} for an upcoming event. Could you please share your available options?`}
document.addEventListener('DOMContentLoaded',()=>{
 const toggle=document.querySelector('.menu-toggle'),links=document.querySelector('.nav-links');
 if(toggle&&links)toggle.addEventListener('click',()=>{const open=links.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰'});
 document.querySelectorAll('[data-wa]').forEach(a=>{const s=a.dataset.wa||'';a.href=waLink(serviceMessage(s));a.target='_blank';a.rel='noopener'});
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
 const form=document.querySelector('#enquiry-form');if(form)form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity())return;const d=new FormData(form);const message=[`Hello Mahalaxmi Decorators, I'd like to enquire about an event.`,`Name: ${d.get('name')}`,`Phone: ${d.get('phone')}`,`Email: ${d.get('email')||'Not provided'}`,`Event type: ${d.get('event')}`,`Event date: ${d.get('date')||'Not decided'}`,`Venue: ${d.get('venue')||'Not decided'}`,`Requirements: ${d.get('requirements')||'Not specified'}`,`Approx. budget: ${d.get('budget')||'To discuss'}`,`Message: ${d.get('message')||'—'}`].join('\n');document.querySelector('#form-confirm').classList.remove('hidden');window.open(waLink(message),'_blank','noopener');});
});
