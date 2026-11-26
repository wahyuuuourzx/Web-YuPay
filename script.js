const menu=document.getElementById('menu');
const nav=document.getElementById('navLinks');
menu?.addEventListener('click',()=>nav.classList.toggle('open'));
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
document.getElementById('year').textContent=new Date().getFullYear();

/* ===== Mockup dashboard interaktif (hero) ===== */
const ypMock=document.getElementById('ypMock');
if(ypMock){
  const navItems=ypMock.querySelectorAll('aside a[data-page]');
  const pages=ypMock.querySelectorAll('.mock-page');
  let pinned='dashboard';

  function showPage(key){
    navItems.forEach(a=>a.classList.toggle('active',a.dataset.page===key));
    pages.forEach(p=>p.classList.toggle('active',p.dataset.page===key));
  }

  navItems.forEach(a=>{
    a.addEventListener('mouseenter',()=>showPage(a.dataset.page));
    a.addEventListener('focus',()=>showPage(a.dataset.page));
    a.addEventListener('click',()=>{pinned=a.dataset.page;showPage(pinned)});
    a.addEventListener('keydown',e=>{
      if(e.key==='Enter'||e.key===' '){e.preventDefault();pinned=a.dataset.page;showPage(pinned)}
    });
  });

  const side=ypMock.querySelector('aside');
  side.addEventListener('mouseleave',()=>showPage(pinned));
  side.addEventListener('focusout',e=>{if(!side.contains(e.relatedTarget))showPage(pinned)});
}
