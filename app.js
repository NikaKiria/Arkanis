'use strict';
const q = s => document.querySelector(s);
const en={ns:'Services',nw:'Projects',na:'About',nc:'Contact',eyebrow:'✳ INDEPENDENT DIGITAL STUDIO',h1:'Mastering',h2:'complexity.',lead:'We build modern websites and online stores, connect software systems, and simplify business processes through automation and artificial intelligence.',start:'Start a project',expertise:'01 / OUR SERVICES',s1:'Digital solutions',s2:'for your business.',web:'Web development',webdesc:'Corporate and informational websites, online catalogs, blogs, landing pages and custom web platforms.',commerce:'E-commerce',comdesc:'Online stores built with Shopify, WooCommerce or custom solutions, including payment and order management integrations.',integrations:'System integrations',intdesc:'We connect ERP, CRM and other software systems to enable automated data exchange and synchronization.',ai:'AI & Automation',aidesc:'AI assistants, chatbots and automated systems that reduce repetitive work and improve business efficiency.',worklabel:'02 / PROJECTS',w1:'From ideas',w2:'to reality.',workdesc:'Explore examples of our design and engineering approach.',concept1:'01 / CONCEPT',concept2:'02 / CONCEPT',tag1:'E-commerce · Web development',tag2:'System integrations · Automation',philosophy:'03 / ABOUT US',logic:'Where logic meets imagination.',aboutdesc:'Arkanis is an independent digital studio bringing thoughtful design, modern technology and software engineering together.',aboutdesc2:'We believe great technology makes complex tasks simpler. Our goal is to build reliable, intuitive digital products tailored to your business needs.',next:'04 / WORK WITH US',extra1:'Your next project',extra2:'starts here.',contactdesc:'Have an idea or a challenge? Tell us about your business, and together we will find the right technology solution.',talk:'Get in touch',geo:'BASED IN GEORGIA / AVAILABLE WORLDWIDE',chatstatus:'Get in touch',greeting:'Hello! How can we help? Tell us about your idea or project.',reply:'This is a chat demonstration. Your message has not been sent.',send:'Send message ↗',demo:'Chat demonstration'};
const translatable = [...document.querySelectorAll('[data-t]')];
const ka=Object.fromEntries(translatable.map(e=>[e.dataset.t,e.textContent]));
function language(l){
  document.documentElement.lang=l;
  translatable.forEach(e=>e.textContent=(l==='en'?en:ka)[e.dataset.t]??ka[e.dataset.t]);
  document.querySelectorAll('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===l)));
  q('textarea').placeholder=l==='ka'?'დაწერეთ შეტყობინება...':'Write a message...';
  q('textarea').setAttribute('aria-label',l==='ka'?'შეტყობინება':'Message');
  q('.menu').setAttribute('aria-label',l==='ka'?'მენიუ':'Menu');
  q('.chatbutton').setAttribute('aria-label',l==='ka'?'ჩატის გახსნა':'Open chat');
  q('#close').setAttribute('aria-label',l==='ka'?'ჩატის დახურვა':'Close chat');
  q('#chatpanel').setAttribute('aria-label',l==='ka'?'Arkanis Studio-ს ჩატი':'Arkanis Studio chat');
  q('meta[name=description]').content=l==='ka'?'ვებსაიტების შექმნა, ელექტრონული კომერცია, სისტემების ინტეგრაცია და ავტომატიზაცია.':'Web development, e-commerce, system integrations and AI automation.';
}
document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>language(b.dataset.lang)));
language('ka');
const menu=q('.menu'),nav=q('nav');
function closeMenu(){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}
menu.addEventListener('click',()=>menu.setAttribute('aria-expanded',String(nav.classList.toggle('open'))));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
const panel=q('#chatpanel'),chat=q('.chatbutton');let opener=chat;
function openChat(open,trigger=chat){panel.hidden=!open;chat.setAttribute('aria-expanded',String(open));if(open){opener=trigger;q('textarea').focus({preventScroll:true})}else{opener.focus({preventScroll:true})}}
chat.addEventListener('click',()=>openChat(panel.hidden));
q('#talk').addEventListener('click',e=>openChat(true,e.currentTarget));
q('#close').addEventListener('click',()=>openChat(false));
q('.chatform').addEventListener('submit',e=>{e.preventDefault();q('#reply').hidden=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!panel.hidden)openChat(false);else if(nav.classList.contains('open')){closeMenu();menu.focus()}}});
const c=q('canvas'),ctx=c.getContext('2d');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
let mx=0,my=0,px=0,py=0,raf=0,visible=true;
c.addEventListener('pointermove',e=>{const b=c.getBoundingClientRect();mx=(e.clientX-b.left)/b.width-.5;my=(e.clientY-b.top)/b.height-.5});
c.addEventListener('pointerleave',()=>{mx=0;my=0});
function draw(ms){
  raf=0;
  if(!ctx)return;
  const w=c.clientWidth,h=c.clientHeight,d=Math.min(devicePixelRatio||1,2);
  if(!w||!h)return;
  if(c.width!==Math.round(w*d)||c.height!==Math.round(h*d)){c.width=Math.round(w*d);c.height=Math.round(h*d)}
  ctx.setTransform(d,0,0,d,w*d/2,h*d/2);ctx.clearRect(-w/2,-h/2,w,h);
  const R=Math.min(w,h)*.39,t=motion.matches?.7:ms*.00035;
  px+=((motion.matches?0:mx)-px)*.035;py+=((motion.matches?0:my)-py)*.035;
  if(motion.matches){px=0;py=0}
  ctx.lineWidth=.65;ctx.strokeStyle='#514466';ctx.setLineDash([2,5]);ctx.beginPath();ctx.arc(0,0,R*1.14,0,Math.PI*2);ctx.stroke();ctx.setLineDash([]);
  function point(a,i){let x=Math.cos(a)*R,y=Math.sin(a)*R,z=y*Math.sin(i*Math.PI/16);y*=Math.cos(i*Math.PI/16);let X=x*Math.cos(t)+z*Math.sin(t),Z=-x*Math.sin(t)+z*Math.cos(t),q=.45+py*1.4,Y=y*Math.cos(q)-Z*Math.sin(q);Z=y*Math.sin(q)+Z*Math.cos(q);let v=t*.25+px,f=1/(1+Z/(R*5));return[(X*Math.cos(v)-Y*Math.sin(v))*f,(X*Math.sin(v)+Y*Math.cos(v))*f]}
  for(let i=0;i<16;i++){ctx.beginPath();for(let j=0;j<=128;j++){let p=point(j/128*Math.PI*2,i);j===0?ctx.moveTo(...p):ctx.lineTo(...p)}ctx.strokeStyle='rgba(174,155,218,'+(.39+.2*Math.sin(i*.8+t))+')';ctx.stroke()}
  for(let i=0;i<5;i++){let p=point(t*(1+i*.13)+i*1.7,i*3);ctx.beginPath();ctx.arc(...p,1.8,0,Math.PI*2);ctx.fillStyle='#e6dbff';ctx.fill()}
  ctx.beginPath();ctx.arc(0,0,2.2,0,Math.PI*2);ctx.fillStyle='#d7c8fa';ctx.fill();
  ctx.strokeStyle='#8674aa';for(let i=0;i<4;i++){let a=i*Math.PI/2;ctx.beginPath();ctx.moveTo(Math.cos(a)*R*1.09,Math.sin(a)*R*1.09);ctx.lineTo(Math.cos(a)*R*1.19,Math.sin(a)*R*1.19);ctx.stroke()}
  if(!motion.matches&&visible&&!document.hidden)raf=requestAnimationFrame(draw);
}
function refresh(){if(raf)cancelAnimationFrame(raf);raf=0;q('#live').textContent=motion.matches?'● STATIC':'● LIVE';if(visible&&!document.hidden)raf=requestAnimationFrame(draw)}
if(ctx){if(typeof IntersectionObserver!=='undefined')new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;refresh()}).observe(c);if(typeof ResizeObserver!=='undefined')new ResizeObserver(refresh).observe(c);motion.addEventListener('change',refresh);document.addEventListener('visibilitychange',refresh);refresh()}
