'use client';
import { usePathname } from 'next/navigation';
import { useEffect } from 'react';

const EASE = 'power3.out';
const NAV = 66;

/**
 * Site-wide scroll motion. Mounted once in the layout; renders nothing.
 * GSAP + ScrollTrigger load after the page is idle and are skipped entirely for prefers-reduced-motion.
 * Authors opt in with data attributes (data-parallax) or the selectors below; everything is reverted on navigation.
 */
export function Motion() {
  const path = usePathname();

  // Header shadow once the page scrolls. Cheap, passive, and works without GSAP.
  useEffect(() => {
    const nav = document.querySelector('.nav');
    const on = () => nav?.classList.toggle('is-scrolled', window.scrollY > 8);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let dead = false;
    let revert = () => {};
    const cleanups: (() => void)[] = [];
    document.documentElement.classList.add('js');
    const below = (el: Element, f = 0.92) => el.getBoundingClientRect().top > window.innerHeight * f;

    const start = async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger')]);
      if (dead) return;
      gsap.registerPlugin(ScrollTrigger);

      // Line-drawing and pause-when-off-screen only need to know what is visible.
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const el = e.target as HTMLElement;
            if (el.matches('.chain, .steps')) {
              if (e.isIntersecting) {
                el.setAttribute('data-inview', '');
                io.unobserve(el);
              }
            } else {
              el.setAttribute('data-live', e.isIntersecting ? 'on' : 'off');
            }
          }
        },
        { threshold: 0.2 },
      );
      document.querySelectorAll<HTMLElement>('.steps li').forEach((li, i) => li.style.setProperty('--k', String(i % 6)));
      document.querySelectorAll('.chain, .steps, [data-live]').forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());

      const mm = gsap.matchMedia();

      // Everything that depends on screen size lives in matchMedia, so it is torn down when the size changes.
      mm.add('(min-width: 900px)', () => {
        // Parallax: wrappers drift at different speeds as the page scrolls.
        gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
          const v = Number(el.dataset.parallax) || 0;
          const trigger = el.closest<HTMLElement>('.hero') ?? el;
          const hero = trigger.classList.contains('hero');
          gsap.fromTo(
            el,
            { y: 0 },
            { y: v, ease: 'none', scrollTrigger: { trigger, start: hero ? 'top top' : 'top bottom', end: hero ? 'bottom top' : 'bottom top', scrub: 0.6 } },
          );
        });
      });

      mm.add('(min-width: 1100px) and (min-height: 720px) and (pointer: fine)', () => {
        // Pinned storytelling: scrolling steps the connected workflow, and it unpins when the story ends.
        const flow = document.querySelector<HTMLElement>('.flow');
        if (!flow || flow.offsetHeight > window.innerHeight - NAV - 24) return;
        const count = flow.querySelectorAll('.flow-steps li').length;
        let last = -1;
        ScrollTrigger.create({
          trigger: flow,
          start: `top ${NAV + 16}px`,
          end: `+=${count * 300}`,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const step = Math.min(count - 1, Math.floor(self.progress * count));
            if (step === last || (last === -1 && self.progress === 0)) return;
            last = step;
            window.dispatchEvent(new CustomEvent('flow:scrub', { detail: { step } }));
          },
        });
      });

      mm.add('(min-width: 0px)', () => {
        const ctx = gsap.context(() => {
          // Screenshots below the fold are unmasked as they arrive.
          document.querySelectorAll<HTMLElement>('main .shot-frame').forEach((f) => {
            if (f.closest('.hero, .flow, .sim, .phero') || !below(f, 1)) return;
            const img = f.querySelector('img');
            f.classList.add('fx-mask');
            gsap.timeline({ scrollTrigger: { trigger: f, start: 'top 88%', once: true } })
              .to(f, { clipPath: 'inset(0% 0% 0% 0% round 14px)', duration: 1.1, ease: 'power3.inOut', clearProps: 'clipPath' })
              .to(img, { scale: 1, duration: 1.4, ease: EASE, clearProps: 'transform' }, 0)
              .add(() => f.classList.remove('fx-mask'));
          });

          // Lists and grids arrive one item after another.
          document.querySelectorAll<HTMLElement>('main .caps, main .trades, main .index, main .pairs, main .plans, main .steps').forEach((list) => {
            if (!below(list)) return;
            const items = Array.from(list.children) as HTMLElement[];
            gsap.set(items, { opacity: 0, y: 24 });
            ScrollTrigger.batch(items, {
              start: 'top 90%',
              once: true,
              onEnter: (b) => gsap.to(b, { opacity: 1, y: 0, duration: 0.8, ease: EASE, stagger: 0.08, overwrite: true, clearProps: 'opacity,transform' }),
            });
          });
        });
        return () => ctx.revert();
      });

      // Cursor: a soft spotlight in the hero, and a gentle pull on the main calls to action.
      mm.add('(pointer: fine) and (min-width: 900px)', () => {
        const hero = document.querySelector<HTMLElement>('.hero');
        if (!hero) return;
        const move = (e: PointerEvent) => {
          const r = hero.getBoundingClientRect();
          hero.style.setProperty('--mx', `${e.clientX - r.left}px`);
          hero.style.setProperty('--my', `${e.clientY - r.top}px`);
          hero.style.setProperty('--spot', '1');
        };
        const leave = () => hero.style.setProperty('--spot', '0');
        hero.addEventListener('pointermove', move);
        hero.addEventListener('pointerleave', leave);
        const off: (() => void)[] = [() => hero.removeEventListener('pointermove', move), () => hero.removeEventListener('pointerleave', leave)];
        hero.querySelectorAll<HTMLElement>('.btn-primary').forEach((b) => {
          const x = gsap.quickTo(b, 'x', { duration: 0.4, ease: EASE });
          const y = gsap.quickTo(b, 'y', { duration: 0.4, ease: EASE });
          const m = (e: PointerEvent) => {
            const r = b.getBoundingClientRect();
            x((e.clientX - (r.left + r.width / 2)) * 0.18);
            y((e.clientY - (r.top + r.height / 2)) * 0.25);
          };
          const l = () => { x(0); y(0); };
          b.addEventListener('pointermove', m);
          b.addEventListener('pointerleave', l);
          off.push(() => { b.removeEventListener('pointermove', m); b.removeEventListener('pointerleave', l); gsap.set(b, { clearProps: 'x,y' }); });
        });
        return () => off.forEach((f) => f());
      });

      const refresh = () => ScrollTrigger.refresh();
      window.addEventListener('load', refresh, { once: true });
      document.fonts?.ready.then(refresh);
      revert = () => {
        window.removeEventListener('load', refresh);
        mm.revert();
      };
    };

    // Scroll motion is only useful once the visitor interacts, so GSAP waits for the first scroll, pointer
    // or key press (or 6 seconds). This keeps it off the loading path entirely.
    const events = ['scroll', 'pointermove', 'touchstart', 'keydown'] as const;
    let started = false;
    const go = () => {
      if (started) return;
      started = true;
      events.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      start();
    };
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    const timer = window.setTimeout(go, 6000);
    return () => {
      dead = true;
      started = true;
      events.forEach((e) => window.removeEventListener(e, go));
      clearTimeout(timer);
      cleanups.forEach((f) => f());
      revert();
    };
  }, [path]);

  return null;
}
