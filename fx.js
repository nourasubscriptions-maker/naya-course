{
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const intro = document.getElementById('intro');
if (!window.gsap || reduce) { intro && intro.remove(); }
else {
  gsap.registerPlugin(ScrollTrigger);
  try {
    const lenis = new Lenis({ lerp: .12, smoothWheel: true, wheelMultiplier: .9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } catch (e) {}

  // hero title → words
  const h1 = document.querySelector('.hero h1');
  h1.innerHTML = h1.innerHTML.split(/(<br>|<em>.*?<\/em>|\s+)/).map(p =>
    !p || /^\s+$/.test(p) || p === '<br>' ? p : `<span class="w">${p}</span>`).join('');

  intro.style.clipPath = 'circle(150% at 50% 50%)';
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('#intro img', { scale: .7, opacity: 0, duration: .45, ease: 'power3.out' })
    .to('#intro', { clipPath: 'circle(0% at 50% 50%)', duration: .7, ease: 'power3.inOut' }, '+=.1')
    .set('#intro', { display: 'none' })
    .from('.top', { y: -80, opacity: 0, duration: .8 }, '-=.5')
    .from('.hero .tag', { y: 20, opacity: 0, duration: .6 }, '-=.6')
    .from('.hero h1 .w', { yPercent: 60, opacity: 0, filter: 'blur(4px)', stagger: .06, duration: .8 }, '-=.5')
    .from('.hero .lead, .hero .price, .hero .btn, .hero .need', { y: 30, opacity: 0, stagger: .1, duration: .8 }, '-=.7')
    .from('.phone', { rotateY: -18, y: 60, opacity: 0, duration: 1, transformPerspective: 1000 }, '-=1.2')
    .from('.float', { scale: .6, opacity: 0, stagger: .12, duration: .7, ease: 'back.out(1.4)' }, '-=.8');

  // price counts down 99 → 49
  for (const b of document.querySelectorAll('.price b')) {
    const o = { v: 99 };
    gsap.to(o, { v: 49, duration: 1.4, ease: 'power3.out', delay: b.closest('.hero') ? 2 : 0,
      scrollTrigger: { trigger: b, start: 'top 92%' },
      onUpdate: () => b.textContent = Math.round(o.v).toLocaleString('ar-SA') + ' ر.س' });
  }

  for (const h of document.querySelectorAll('.band h2')) {
    gsap.from(h, { y: 30, opacity: 0, duration: .8, ease: 'power3.out',
      scrollTrigger: { trigger: h, start: 'top 88%' } });
  }
  const grp = (sel, from, st = .1) => {
    const els = document.querySelectorAll(sel);
    if (els.length) gsap.from(els, { ...from, stagger: st, ease: 'power3.out', duration: .8,
      scrollTrigger: { trigger: els[0].parentElement, start: 'top 82%' } });
  };
  grp('.ch', { y: 50, opacity: 0 }, .1);
  grp('.st', { y: 40, scale: .95, opacity: 0 }, .1);
  grp('.mouths img', { scale: .6, opacity: 0 }, .06);
  grp('.ba, .talk', { y: 40, opacity: 0 }, .12);
  grp('.pl', { y: 30, opacity: 0 }, .06);
  grp('.tl', { y: 30, opacity: 0 }, .1);
  grp('.chips span', { scale: .8, opacity: 0 }, .05);
  grp('.gt', { y: 40, opacity: 0 }, .08);
  grp('.fit > div', { y: 40, opacity: 0 }, .12);
  grp('.soon > div', { y: 40, opacity: 0 }, .12);
  grp('.lk', { y: 30, opacity: 0 }, .05);
  grp('.faq details', { y: 20, opacity: 0 }, .05);
  gsap.from('.end', { y: 40, opacity: 0, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.end', start: 'top 85%' } });
  gsap.from('.end img', { y: 80, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.end', start: 'top 75%' } });

  gsap.to('.stage', { y: -30, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.mq', { rotate: -1.5 }, { rotate: 1, ease: 'none', scrollTrigger: { trigger: '.mq', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.fab', { x: -100, opacity: 0, duration: .8, delay: 2.2, ease: 'power3.out' });
  gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  if (matchMedia('(hover:hover)').matches) {
    const glow = document.getElementById('glow');
    const gx = gsap.quickTo(glow, 'x', { duration: .6 }), gy = gsap.quickTo(glow, 'y', { duration: .6 });
    addEventListener('pointermove', e => { gx(e.clientX); gy(e.clientY); });
    const stage = document.querySelector('.stage');
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to('.phone', { rotateY: x * 8, rotateX: -y * 8, transformPerspective: 900, duration: .6 });
      gsap.to('.f1', { x: x * -30, y: y * -30, duration: .6 });
      gsap.to('.f2', { x: x * 30, y: y * 30, duration: .6 });
    });
    stage.addEventListener('pointerleave', () => gsap.to('.phone, .f1, .f2', { rotateY: 0, rotateX: 0, x: 0, y: 0, duration: .8 }));
    for (const c of document.querySelectorAll('.ch, .gt')) {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(700px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-4px)`;
      });
      c.addEventListener('pointerleave', () => c.style.transform = '');
    }
    for (const b of document.querySelectorAll('.btn:not(.fab .btn)')) {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .12, y: (e.clientY - r.top - r.height / 2) * .18, duration: .4 });
      });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'power3.out' }));
    }
  }
}
}
