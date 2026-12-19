const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const b=$('.burger'),n=$('.nav');
if(b&&n){b.onclick=()=>{const o=n.classList.toggle('open');b.setAttribute('aria-expanded',o)};$$('.nav a').forEach(a=>a.onclick=()=>n.classList.remove('open'));}
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.02,rootMargin:'0px 0px -10px 0px'});
$$('.reveal').forEach(el=>io.observe(el));
const lb=$('.lb'),li=lb?$('img',lb):null;
$$('[data-lb]').forEach(a=>a.onclick=e=>{
  e.preventDefault();
  if(!lb||!li)return;
  const im=$('img',a);
  if(!im||!im.complete||im.naturalWidth===0)return;
  li.src=im.src;li.alt=im.alt;lb.hidden=false;
});
if(lb){lb.onclick=()=>lb.hidden=true;document.onkeydown=e=>{if(e.key==='Escape')lb.hidden=true};}
$$('.form').forEach(f=>f.onsubmit=e=>{e.preventDefault();const d=new FormData(f);
const t=`Hello Shree Lakshmi Tex,\nName: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')||'-'}\nSubject: ${d.get('subject')||'-'}\nMessage: ${d.get('message')}`;
window.open('https://wa.me/917736464652?text='+encodeURIComponent(t),'_blank')});
// FAQ accordion
$$('.fqb').forEach(btn=>btn.onclick=()=>{
  const item=btn.closest('.fqi'),open=item.classList.toggle('open');
  btn.setAttribute('aria-expanded',open);
});
// Back-to-top button & active jumpbar highlight
const tt=$('.totop');
if(tt){
  tt.onclick=()=>window.scrollTo({top:0,behavior:'smooth'});
  window.addEventListener('scroll',()=>tt.classList.toggle('show',window.scrollY>420),{passive:true});
}
const jlinks=$$('.jumpbar a[href^="#"]');
if(jlinks.length){
  const jsecs=jlinks.map(a=>$(a.getAttribute('href'))).filter(Boolean);
  const jio=new IntersectionObserver(es=>es.forEach(x=>{
    if(x.isIntersecting){
      jlinks.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+x.target.id));
    }
  }),{rootMargin:'-35% 0px -55% 0px'});
  jsecs.forEach(s=>jio.observe(s));
}
// Hero banner slider (auto-plays with prev/next arrows & dots)
$$('.hslider').forEach(hs=>{
  const slides=$$('.hslide',hs),dots=$$('.hdot',hs),prev=$('.sarr.prev',hs),next=$('.sarr.next',hs);
  if(slides.length<2)return;
  let idx=0,timer;
  const go=i=>{idx=(i+slides.length)%slides.length;slides.forEach((s,k)=>s.classList.toggle('on',k===idx));dots.forEach((d,k)=>d.classList.toggle('on',k===idx));};
  const play=()=>{clearInterval(timer);timer=setInterval(()=>go(idx+1),5500);};
  if(prev)prev.onclick=()=>{go(idx-1);play();};
  if(next)next.onclick=()=>{go(idx+1);play();};
  dots.forEach((d,k)=>d.onclick=()=>{go(k);play();});
  hs.addEventListener('mouseenter',()=>clearInterval(timer));
  hs.addEventListener('mouseleave',play);
  play();
});
// Horizontal card sliders (touch swipe + prev/next buttons + gentle auto-scroll)
$$('.cwrap').forEach(cw=>{
  const tr=$('.ctrack',cw),prev=$('.cbtn.prev',cw),next=$('.cbtn.next',cw);
  if(!tr)return;
  const step=()=>Math.max(260,Math.floor(tr.clientWidth*0.75));
  if(prev)prev.onclick=()=>tr.scrollBy({left:-step(),behavior:'smooth'});
  if(next)next.onclick=()=>tr.scrollBy({left:step(),behavior:'smooth'});
  if(cw.dataset.auto==='true'){
    let t;
    const start=()=>{clearInterval(t);t=setInterval(()=>{
      if(tr.scrollLeft+tr.clientWidth>=tr.scrollWidth-12)tr.scrollTo({left:0,behavior:'smooth'});
      else tr.scrollBy({left:308,behavior:'smooth'});
    },4200);};
    cw.addEventListener('mouseenter',()=>clearInterval(t));
    cw.addEventListener('mouseleave',start);
    start();
  }
});
