document.addEventListener('DOMContentLoaded',()=>{
 const nav=document.querySelector('.site-nav');
 const theme=document.getElementById('themeToggle');
 const direction=document.getElementById('directionToggle');
 const toast=document.getElementById('toastMessage');
 const showToast=(message)=>{if(!toast)return;toast.textContent=message;toast.classList.add('show');setTimeout(()=>toast.classList.remove('show'),2600)};
 const updateNav=()=>nav&&nav.classList.toggle('scrolled',window.scrollY>30);
 updateNav();window.addEventListener('scroll',updateNav,{passive:true});
 if(theme){theme.addEventListener('click',()=>{document.body.classList.toggle('dark-mode');const dark=document.body.classList.contains('dark-mode');theme.innerHTML=dark?'<i class="bi bi-moon-stars-fill"></i>':'<i class="bi bi-sun-fill"></i>';localStorage.setItem('stayscape-theme',dark?'dark':'light')});if(localStorage.getItem('stayscape-theme')==='dark'){document.body.classList.add('dark-mode');theme.innerHTML='<i class="bi bi-moon-stars-fill"></i>'}}
 if(direction){direction.addEventListener('click',()=>{const rtl=document.documentElement.dir!=='rtl';document.documentElement.dir=rtl?'rtl':'ltr';direction.textContent=rtl?'RTL':'LTR';localStorage.setItem('stayscape-dir',rtl?'rtl':'ltr')});const saved=localStorage.getItem('stayscape-dir');if(saved){document.documentElement.dir=saved;direction.textContent=saved.toUpperCase()}}
 document.querySelectorAll('.newsletter-form').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const input=form.querySelector('input');if(input&&input.checkValidity()){showToast('Thank you for joining the StayScape list.');form.reset()}}));
 const booking=document.querySelector('.booking-bar');if(booking){booking.addEventListener('submit',()=>showToast('Your stay search is ready.'))}
 document.querySelectorAll('a[href="#"]').forEach(a=>a.addEventListener('click',e=>e.preventDefault()));
 if(!document.body.classList.contains('home-one')&&!document.body.classList.contains('home-two')&&!document.body.classList.contains('about-page')&&!document.body.classList.contains('properties-page')&&!document.body.classList.contains('property-detail-page')&&!document.body.classList.contains('service-page')&&!document.body.classList.contains('service-detail-page')&&!document.body.classList.contains('blog-page')&&!document.body.classList.contains('blog-detail-page')&&!document.body.classList.contains('contact-page')&&!document.body.classList.contains('rooms-page')&&!document.body.classList.contains('room-detail-page')&&!document.body.classList.contains('facilities-page')&&!document.body.classList.contains('experiences-page')&&!document.body.classList.contains('offers-page')&&!document.body.classList.contains('reservations-page')&&!document.body.classList.contains('auth-page')&&!document.body.classList.contains('legal-page')){
  const palmSvg=(side)=>`<svg class="ss-palm-decor ${side}" viewBox="0 0 220 260" fill="currentColor" aria-hidden="true"><path d="M210,15 C155,45 125,85 110,145 C140,115 170,95 215,82 C175,112 142,140 124,185 C155,165 186,154 218,150 C178,175 148,198 132,245 C118,200 105,165 125,115 C88,128 52,155 24,195 C46,145 84,112 130,95 C88,92 48,104 12,128 C48,88 94,72 145,74 C112,52 72,42 30,48 C78,28 132,30 175,54 C162,34 150,18 135,5 C165,12 190,15 210,15 Z"/></svg>`;
  const waveTop=(cls='ss-wave-fill-paper')=>`<div class="ss-wave-edge ss-wave-top" aria-hidden="true"><svg viewBox="0 0 1440 58" preserveAspectRatio="none"><path class="${cls}" d="M0,0 L1440,0 L1440,26 C1120,62 760,-8 410,36 C210,60 80,44 0,24 Z"/></svg></div>`;
  const waveBottom=(cls='ss-wave-fill-paper',withStroke=false)=>`<div class="ss-wave-edge ss-wave-bottom" aria-hidden="true"><svg viewBox="0 0 1440 60" preserveAspectRatio="none">${withStroke?'<path class="ss-wave-stroke-gold" d="M0,22 C310,56 660,-2 1040,26 C1230,40 1355,48 1440,32"/>':''}<path class="${cls}" d="M0,26 C320,-8 680,62 1060,22 C1240,4 1360,18 1440,36 L1440,60 L0,60 Z"/></svg></div>`;
  const leafTargets=document.querySelectorAll('.subpage-hero,.organic-section');
  leafTargets.forEach((sec,idx)=>{if(!sec.querySelector('.ss-palm-decor'))sec.insertAdjacentHTML('afterbegin',palmSvg(idx%2===0?'ss-palm-right':'ss-palm-left'))});
  const aboutHero=document.querySelector('.about-hero');
  if(aboutHero&&!aboutHero.querySelector('.ss-wave-bottom'))aboutHero.insertAdjacentHTML('beforeend',waveBottom('ss-wave-fill-paper',true));
  const subHero=document.querySelector('.subpage-hero');
  if(subHero&&!subHero.querySelector('.ss-wave-bottom')){
   const hasFooter=Boolean(document.querySelector('.site-footer'));
   subHero.insertAdjacentHTML('beforeend',waveBottom(hasFooter?'ss-wave-fill-footer':'ss-wave-fill-paper',true));
  }
  document.querySelectorAll('.about-philosophy,.about-cta').forEach(band=>{
   band.classList.add('ss-has-top-wave','ss-has-bottom-wave');
   if(!band.querySelector('.ss-wave-top'))band.insertAdjacentHTML('afterbegin',waveTop('ss-wave-fill-paper'));
   if(!band.querySelector('.ss-wave-bottom')){
    const isBeforeFooter=band.classList.contains('about-cta')&&Boolean(document.querySelector('.site-footer'));
    band.insertAdjacentHTML('beforeend',waveBottom(isBeforeFooter?'ss-wave-fill-footer':'ss-wave-fill-paper',true));
   }
  });
  const footer=document.querySelector('.site-footer');
  if(footer&&!document.querySelector('.subpage-hero')&&!document.querySelector('.about-cta')&&!footer.querySelector('.ss-wave-top')){
   footer.classList.add('ss-has-top-wave');
   footer.insertAdjacentHTML('afterbegin',waveTop('ss-wave-fill-paper'));
  }
 }
 // Apply About Us staggered scroll-reveal motion across every page
 const autoTargets=document.querySelectorAll('main section .container > .row > [class*="col-"], main section .section-title, .stay-card, .h2-card, .property-card, .room-card, .fac-card, .detail-main-card, .detail-booking-card, .rd-main-card, .rd-booking-card, .svc-main-card, .svc-request-card, .bd-article-body, .bd-sidebar-card, .res-summary-card, .offer-feature-card, .guest-story-panel, .legal-card, .auth-shell');
 autoTargets.forEach(el=>{if(!el.classList.contains('reveal')&&!el.closest('.hero-section'))el.classList.add('reveal')});
 const revealAll=document.querySelectorAll('.reveal');
 if('IntersectionObserver' in window){
  const revealObs=new IntersectionObserver((entries,obs)=>{
   entries.forEach(entry=>{
    if(entry.isIntersecting){
     entry.target.classList.add('visible','is-visible');
     obs.unobserve(entry.target);
    }
   });
  },{threshold:0.12,rootMargin:'0px 0px -35px 0px'});
  revealAll.forEach((el,idx)=>{
   if(!el.style.transitionDelay)el.style.transitionDelay=`${(idx%3)*100}ms`;
   revealObs.observe(el);
  });
 }else{
  revealAll.forEach(el=>el.classList.add('visible','is-visible'));
 }
});