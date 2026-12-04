import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const number = new Intl.NumberFormat('en-US');

export function init() {
  gsap.registerPlugin(ScrollTrigger);
  const vh = window.innerHeight;
  const below = (el) => el.getBoundingClientRect().top > vh * 0.95;

  /* 1. Lantern parallax: nearer lanterns travel further. */
  document.querySelectorAll('.sky').forEach((sky) => {
    const section = sky.closest('.night');
    const atTop = section.getBoundingClientRect().top + window.scrollY < 10;
    sky.querySelectorAll('.lan-wrap').forEach((wrap) => {
      const depth = Number(wrap.dataset.depth) || 0.3;
      if (atTop) {
        gsap.to(wrap, { y: -depth * 240, ease: 'none', scrollTrigger: { trigger: section, start: 'top top', end: 'bottom top', scrub: true } });
      } else {
        gsap.fromTo(wrap, { y: depth * 90 }, { y: -depth * 90, ease: 'none', scrollTrigger: { trigger: section, start: 'top bottom', end: 'bottom top', scrub: true } });
      }
    });
  });
  const heroBridge = document.querySelector('.top .bridge');
  if (heroBridge) gsap.to(heroBridge, { y: 36, ease: 'none', scrollTrigger: { trigger: '.top', start: 'top top', end: 'bottom top', scrub: true } });

  /* 2. Blocks rise into place as they enter. Only blocks that start off-screen, so nothing flashes. */
  const reveals = [...document.querySelectorAll('[data-reveal]')].filter(below);
  if (reveals.length) {
    gsap.set(reveals, { opacity: 0, y: 28 });
    ScrollTrigger.batch(reveals, {
      start: 'top 90%',
      once: true,
      onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.08, overwrite: true }),
    });
  }

  /* 3. Impact numbers count up once. The real number is already in the HTML. */
  document.querySelectorAll('[data-count]').forEach((el) => {
    if (!below(el)) return;
    const target = Number(el.dataset.count);
    const counter = { value: 0 };
    el.textContent = '0';
    ScrollTrigger.create({
      trigger: el,
      start: 'top 92%',
      once: true,
      onEnter: () => gsap.to(counter, { value: target, duration: 1.4, ease: 'power2.out', onUpdate: () => { el.textContent = number.format(Math.round(counter.value)); } }),
    });
  });

  /* 4. The closing bridge draws itself as the footer comes into view. */
  const arc = document.querySelector('.closing .bridge-arc');
  if (arc && below(arc)) {
    gsap.set(arc, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.to(arc, { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: '.closing', start: 'top 85%', end: 'top 15%', scrub: 0.5 } });
  }

  /* 5. "The crossing": on large screens the panel pins while a lantern is carried across. */
  const crossing = document.querySelector('.crossing');
  if (crossing) {
    const stage = crossing.querySelector('.crossing-stage');
    const walker = crossing.querySelector('.walker');
    const steps = [...crossing.querySelectorAll('.steps li')];
    const mark = (active) => steps.forEach((step, i) => { step.classList.toggle('dim', i > active); step.classList.toggle('lit', i <= active); });
    const mm = gsap.matchMedia();
    mm.add('(min-width: 881px) and (min-height: 760px)', () => {
      mark(0);
      const tween = gsap.fromTo(walker, { x: 0 }, {
        x: () => stage.clientWidth * 0.88,
        ease: 'none',
        scrollTrigger: {
          trigger: crossing,
          start: 'center center',
          end: '+=1300',
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => mark(Math.min(steps.length - 1, Math.floor(self.progress * steps.length))),
        },
      });
      return () => { tween.scrollTrigger?.kill(); steps.forEach((step) => step.classList.remove('dim', 'lit')); };
    });
  }

  window.addEventListener('load', () => ScrollTrigger.refresh(), { once: true });
}
