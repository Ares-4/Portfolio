/* Ares Portfolio — Scripts
   ==========================
   Cursor · Nav · Hero GSAP · Counters · Reveals · Magnetic · Scramble
   Requires: GSAP 3.x + ScrollTrigger (loaded via CDN in index.html)
*/

gsap.registerPlugin(ScrollTrigger);

/* Font load safety — make words visible if fonts/GSAP fail */
const heroH = document.getElementById('hero-h');
const fontTimeout = setTimeout(()=>{
  // Fonts/GSAP too slow — force everything visible via GSAP itself
  gsap.set(['#avail-badge','#hero-eyebrow','#hero-sub','#hero-actions','#hero-scroll','.hero-h .word'],
    {opacity:1,y:0,yPercent:0,clearProps:'all'});
  document.querySelectorAll('.cnt').forEach(el=>{el.innerText=el.dataset.t});
}, 1800);

// Clear timeout if GSAP runs fine
const origGSAPRunning = true;

const mm = gsap.matchMedia();
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ── Cursor ───────────────────────────────────────── */
const dot = document.getElementById('c-dot');
const ring = document.getElementById('c-ring');
let mx=0,my=0,rx=0,ry=0,lag=.1;

document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  gsap.set(dot,{left:mx,top:my});
});
(function loopRing(){
  rx+=(mx-rx)*lag; ry+=(my-ry)*lag;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loopRing);
})();

// Cursor states
const hoverEls = document.querySelectorAll('a,button,.btn-primary,.nav-cta,.nav-ham,.svc,.wc,.ps');
hoverEls.forEach(el=>{
  el.addEventListener('mouseenter',()=>{document.body.classList.add('c-hover');lag=.07});
  el.addEventListener('mouseleave',()=>{document.body.classList.remove('c-hover');lag=.1});
});
document.querySelectorAll('p,.svc-desc,.ps-desc,.wc-desc').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('c-text'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('c-text'));
});

/* ── Nav scroll ─────────────────────────────────── */
const nav = document.getElementById('nav');
ScrollTrigger.create({
  start:'top -60',
  onUpdate:s=>nav.classList.toggle('stuck',s.progress>0)
});

/* ── Hero entrance ──────────────────────────────── */
// Set initial hidden states via GSAP (not CSS) so fallback is always visible
gsap.set(['#avail-badge','#hero-eyebrow','#hero-sub','#hero-actions','#hero-scroll'],
  {opacity:0, y:18});
gsap.set('.hero-h .word', {yPercent:110});

if(!prefersReduced){
  const tl = gsap.timeline({defaults:{ease:'power3.out'}});
  tl.to('#avail-badge',{opacity:1,y:0,duration:.6,delay:.15})
    .to('#hero-eyebrow',{opacity:1,y:0,duration:.6},'-=.3')
    .to('.hero-h .word',{yPercent:0,duration:.95,stagger:.075,ease:'power4.out'},'-=.35')
    .to('#hero-sub',{opacity:1,y:0,duration:.7},'-=.5')
    .to('#hero-actions',{opacity:1,y:0,duration:.6},'-=.4')
    .to('#hero-scroll',{opacity:1,duration:.8},'-=.2')
    .call(()=>{ clearTimeout(fontTimeout); });
} else {
  gsap.set(['#avail-badge','#hero-eyebrow','#hero-sub','#hero-actions','#hero-scroll','.hero-h .word'],
    {opacity:1,y:0,yPercent:0});
  clearTimeout(fontTimeout);
}

/* ── Parallax: grid + aura on scroll ────────────── */
mm.add('(min-width:769px)',()=>{
  gsap.to('.hero-grid',{yPercent:-18,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:2}});
  gsap.to('.hero-aura',{yPercent:-25,ease:'none',
    scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:1.5}});
});

/* ── Animated counters ──────────────────────────── */
const cntObs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(!e.isIntersecting) return;
    const el=e.target, t=+el.dataset.t;
    gsap.fromTo(el,{innerText:0},{
      innerText:t,
      duration:t>99?1.6:.9,
      ease:'power2.out',
      snap:{innerText:1},
      onUpdate(){el.innerText=Math.round(gsap.getProperty(el,'innerText'))}
    });
    cntObs.unobserve(el);
  });
},{threshold:.5});
document.querySelectorAll('.cnt').forEach(c=>cntObs.observe(c));

/* ── Section reveals ────────────────────────────── */
if(!prefersReduced){
  // Section headers
  gsap.utils.toArray('.s-header').forEach(el=>{
    gsap.from(el,{y:32,opacity:0,duration:.8,ease:'power2.out',
      scrollTrigger:{trigger:el,start:'top 88%',once:true}});
  });

  // Service rows
  gsap.utils.toArray('.svc').forEach((el,i)=>{
    gsap.from(el,{x:-24,opacity:0,duration:.7,ease:'power2.out',delay:i*.08,
      scrollTrigger:{trigger:'#services .svc-list',start:'top 80%',once:true}});
  });

  // Work cards
  gsap.utils.toArray('.wc').forEach((el,i)=>{
    gsap.from(el,{y:40,opacity:0,duration:.75,ease:'power2.out',delay:i*.12,
      scrollTrigger:{trigger:'#work .work-grid',start:'top 78%',once:true}});
  });

  // Process steps
  gsap.utils.toArray('.ps').forEach((el,i)=>{
    gsap.from(el,{y:30,opacity:0,duration:.65,ease:'power2.out',delay:i*.09,
      scrollTrigger:{trigger:'#process .proc-grid',start:'top 80%',once:true}});
  });

  // CTA
  gsap.set('#cta-eyebrow',{opacity:0});
  gsap.set(['#cta-title','#cta-links'],{opacity:0,y:24});
  gsap.to('#cta-eyebrow',{opacity:1,duration:.7,
    scrollTrigger:{trigger:'#contact',start:'top 80%',once:true}});
  gsap.to('#cta-title',{opacity:1,y:0,duration:.9,ease:'power3.out',
    scrollTrigger:{trigger:'#contact',start:'top 80%',once:true}});
  gsap.to('#cta-links',{opacity:1,y:0,duration:.7,delay:.2,ease:'power2.out',
    scrollTrigger:{trigger:'#contact',start:'top 80%',once:true}});
}

/* ── Magnetic buttons ───────────────────────────── */
mm.add('(min-width:769px)',()=>{
  document.querySelectorAll('.btn-primary,.nav-cta').forEach(btn=>{
    btn.addEventListener('mousemove',e=>{
      const r=btn.getBoundingClientRect();
      const dx=(e.clientX-r.left-r.width/2)*.22;
      const dy=(e.clientY-r.top-r.height/2)*.22;
      gsap.to(btn,{x:dx,y:dy,duration:.4,ease:'power2.out'});
    });
    btn.addEventListener('mouseleave',()=>{
      gsap.to(btn,{x:0,y:0,duration:.6,ease:'elastic.out(1,.45)'});
    });
  });
});

/* ── Text scramble on logo hover ────────────────── */
const CHARS='ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#';
document.querySelectorAll('.logo,.f-logo').forEach(el=>{
  let iv;
  el.addEventListener('mouseenter',()=>{
    clearInterval(iv);
    let iter=0;
    iv=setInterval(()=>{
      const txt=['A','R','.'];
      el.innerHTML=txt.map((c,i)=>{
        if(i<iter) return c==='.'?`<span class="${el.classList.contains('logo')?'logo-dot':'f-logo-dot'}">.</span>`:c;
        return c==='.'?`<span class="${el.classList.contains('logo')?'logo-dot':'f-logo-dot'}">.</span>`:CHARS[Math.floor(Math.random()*CHARS.length)];
      }).join('');
      iter+=.35;
      if(iter>=3) clearInterval(iv);
    },45);
  });
});

/* ── Service row: number parallax on hover ───────── */
mm.add('(min-width:769px)',()=>{
  document.querySelectorAll('.svc').forEach(row=>{
    row.addEventListener('mousemove',e=>{
      const r=row.getBoundingClientRect();
      const pct=(e.clientY-r.top)/r.height;
      const num=row.querySelector('.svc-n');
      gsap.to(num,{y:(pct-.5)*12,duration:.5,ease:'power2.out'});
    });
    row.addEventListener('mouseleave',()=>{
      gsap.to(row.querySelector('.svc-n'),{y:0,duration:.6,ease:'power2.out'});
    });
  });
});

/* ── Mobile menu ────────────────────────────────── */
const ham = document.getElementById('nav-ham');
const mobileMenu = document.getElementById('mobile-menu');

function openMenu(){
  ham.setAttribute('aria-expanded','true');
  mobileMenu.setAttribute('aria-hidden','false');
  mobileMenu.classList.add('open');
  document.body.style.overflow='hidden';
}
function closeMenu(){
  ham.setAttribute('aria-expanded','false');
  mobileMenu.setAttribute('aria-hidden','true');
  mobileMenu.classList.remove('open');
  document.body.style.overflow='';
}

ham.addEventListener('click',()=>{
  ham.getAttribute('aria-expanded')==='true' ? closeMenu() : openMenu();
});

mobileMenu.querySelectorAll('.mobile-link').forEach(link=>{
  link.addEventListener('click',closeMenu);
});

document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && mobileMenu.classList.contains('open')) closeMenu();
});

/* ── Horizontal gold line sweep on section enter ── */
gsap.utils.toArray('.s-header').forEach(el=>{
  const border=el;
  ScrollTrigger.create({
    trigger:border,start:'top 85%',once:true,
    onEnter:()=>gsap.fromTo(border,
      {borderBottomColor:'rgba(234,230,219,0)'},
      {borderBottomColor:'rgba(234,230,219,.07)',duration:.8,ease:'power2.out'})
  });
});
