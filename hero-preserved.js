(() => {
 const hero = document.querySelector('.original-hero');
 const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 let pending = false;
 function update() {
  pending = false;
  document.body.classList.toggle('past-hero', hero.getBoundingClientRect().bottom <= 2);
  if (reducedMotion) return;
  const range = Math.max(1, hero.offsetHeight - window.innerHeight);
  const progress = Math.min(1, Math.max(0, (window.scrollY - hero.offsetTop) / range));
  hero.style.setProperty('--hero-scale', String(1.1 - progress * .1));
  hero.style.setProperty('--hero-content-opacity', String(1 - Math.min(.92, progress * 1.2)));
 }
 function schedule() { if (!pending) { pending=true; requestAnimationFrame(update); } }
 window.addEventListener('scroll',schedule,{passive:true});
 window.addEventListener('resize',schedule);update();
})();
