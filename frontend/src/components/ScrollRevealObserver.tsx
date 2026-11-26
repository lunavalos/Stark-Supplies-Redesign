'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollRevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      root.classList.remove('bj-motion');
      return;
    }

    root.classList.add('bj-motion');

    if (!document.getElementById('stark-loader')) {
      root.classList.add('stark-revealed', 'stark-zooming');
    }

    const selector = '.bj-mask, .bj-rev, .bj-kick, .bj-rule, .bj-media';
    const targets = Array.from(document.querySelectorAll<HTMLElement>(selector));
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('vis');
            observer.unobserve(entry.target);
          }
        }
      },
      {
        threshold: 0.01,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    // Separate observer for footer so bottom-edge elements never get clipped by translateY(32px)
    const footerEl = document.querySelector('footer');
    let footerObserver: IntersectionObserver | null = null;
    if (footerEl) {
      footerObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              footerEl.querySelectorAll<HTMLElement>(selector).forEach((el) => {
                el.classList.add('vis');
                observer.unobserve(el);
              });
              footerObserver?.disconnect();
            }
          }
        },
        { threshold: 0.15 }
      );
      footerObserver.observe(footerEl);
    }

    // Fallback check when reaching the bottom of the page
    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          if (el.getBoundingClientRect().top < window.innerHeight + 60) {
            el.classList.add('vis');
            observer.unobserve(el);
          }
        });
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });

    const raf = requestAnimationFrame(() => {
      for (const el of targets) {
        if (!el.classList.contains('vis')) {
          observer.observe(el);
        }
      }
      onScroll();
    });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      observer.disconnect();
      footerObserver?.disconnect();
    };
  }, [pathname]);

  return null;
}
