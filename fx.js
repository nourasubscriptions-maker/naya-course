{
const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
const intro = document.getElementById('intro');
if (!window.gsap || reduce) { intro && intro.remove(); }
else {
  gsap.registerPlugin(ScrollTrigger);
  try {
    const lenis = new Lenis({ lerp: .09 });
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
    .from('#intro img', { scale: .4, opacity: 0, duration: .6, ease: 'back.out(2)' })
    .to('#intro', { clipPath: 'circle(0% at 50% 50%)', duration: .9, ease: 'expo.inOut' }, '+=.25')
    .set('#intro', { display: 'none' })
    .from('.top', { y: -80, opacity: 0, duration: .8 }, '-=.5')
    .from('.hero .tag', { y: 20, opacity: 0, duration: .6 }, '-=.6')
    .from('.hero h1 .w', { yPercent: 110, opacity: 0, rotate: 4, filter: 'blur(8px)', stagger: .08, duration: 1 }, '-=.5')
    .from('.hero .lead, .hero .price, .hero .btn, .hero .need', { y: 30, opacity: 0, stagger: .1, duration: .8 }, '-=.7')
    .from('.phone', { rotateY: -35, rotateX: 12, y: 120, opacity: 0, duration: 1.3, transformPerspective: 900 }, '-=1.2')
    .from('.float', { scale: 0, rotate: -30, opacity: 0, stagger: .15, duration: .9, ease: 'back.out(1.8)' }, '-=.8');

  // price counts down 99 → 49
  for (const b of document.querySelectorAll('.price b')) {
    const o = { v: 99 };
    gsap.to(o, { v: 49, duration: 1.4, ease: 'power3.out', delay: b.closest('.hero') ? 2 : 0,
      scrollTrigger: { trigger: b, start: 'top 92%' },
      onUpdate: () => b.textContent = Math.round(o.v).toLocaleString('ar-SA') + ' ر.س' });
  }

  for (const h of document.querySelectorAll('.band h2')) {
    gsap.from(h, { y: 60, opacity: 0, clipPath: 'inset(0 0 100% 0)', duration: 1, ease: 'expo.out',
      scrollTrigger: { trigger: h, start: 'top 88%' } });
  }
  const grp = (sel, from, st = .1) => {
    const els = document.querySelectorAll(sel);
    if (els.length) gsap.from(els, { ...from, stagger: st, ease: 'expo.out', duration: 1,
      scrollTrigger: { trigger: els[0].parentElement, start: 'top 82%' } });
  };
  grp('.ch', { y: 120, rotate: i => i % 2 ? 6 : -6, opacity: 0 }, .12);
  grp('.st', { scale: .6, y: 60, opacity: 0, rotate: i => (i - 1.5) * 6 }, .12);
  grp('.mouths img', { scale: 0, rotate: -90, opacity: 0 }, .07);
  grp('.ba, .talk', { y: 100, opacity: 0, scale: .92 }, .15);
  grp('.pl', { x: -80, opacity: 0 }, .08);
  grp('.tl', { y: 60, opacity: 0, scale: .9 }, .12);
  grp('.chips span', { scale: 0, opacity: 0 }, .06);
  grp('.gt', { rotateY: -70, opacity: 0, transformPerspective: 800 }, .1);
  grp('.fit > div', { y: 80, opacity: 0 }, .15);
  grp('.faq details', { x: 60, opacity: 0 }, .06);
  gsap.from('.end', { scale: .85, opacity: 0, duration: 1.2, ease: 'expo.out', scrollTrigger: { trigger: '.end', start: 'top 85%' } });
  gsap.from('.end img', { y: 160, opacity: 0, duration: 1.2, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.end', start: 'top 75%' } });

  gsap.to('.stage', { y: -60, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.mq', { rotate: -3 }, { rotate: 2, ease: 'none', scrollTrigger: { trigger: '.mq', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.to('#prog', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: .3 } });

  if (matchMedia('(hover:hover)').matches) {
    const glow = document.getElementById('glow');
    const gx = gsap.quickTo(glow, 'x', { duration: .6 }), gy = gsap.quickTo(glow, 'y', { duration: .6 });
    addEventListener('pointermove', e => { gx(e.clientX); gy(e.clientY); });
    const stage = document.querySelector('.stage');
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      gsap.to('.phone', { rotateY: x * 14, rotateX: -y * 14, transformPerspective: 900, duration: .6 });
      gsap.to('.f1', { x: x * -30, y: y * -30, duration: .6 });
      gsap.to('.f2', { x: x * 30, y: y * 30, duration: .6 });
    });
    stage.addEventListener('pointerleave', () => gsap.to('.phone, .f1, .f2', { rotateY: 0, rotateX: 0, x: 0, y: 0, duration: .8 }));
    for (const c of document.querySelectorAll('.ch, .gt')) {
      c.addEventListener('pointermove', e => {
        const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
        c.style.transform = `perspective(700px) rotateY(${x * 12}deg) rotateX(${-y * 12}deg) translateY(-6px)`;
      });
      c.addEventListener('pointerleave', () => c.style.transform = '');
    }
    for (const b of document.querySelectorAll('.btn')) {
      b.addEventListener('pointermove', e => {
        const r = b.getBoundingClientRect();
        gsap.to(b, { x: (e.clientX - r.left - r.width / 2) * .25, y: (e.clientY - r.top - r.height / 2) * .35, duration: .4 });
      });
      b.addEventListener('pointerleave', () => gsap.to(b, { x: 0, y: 0, duration: .6, ease: 'elastic.out(1,.4)' }));
    }
  }
}
}
