"use client";

import React, { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';

export default function ScrollAnimationProvider({ children }: { children: React.ReactNode }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Helper: auto-detect cards & headers and assign alternating left/right animations
    const autoAnnotate = () => {
      const sections = container.querySelectorAll('section');
      
      sections.forEach((sec, sIdx) => {
        // Skip hero banner (first section if at top) to keep initial view crisp
        const isHero = sec.closest('#hero') || sec.querySelector('h1') !== null;
        
        // For hero sections with 2 columns, animate columns gently
        if (isHero) {
          const heroCols = sec.querySelectorAll('.grid > div');
          if (heroCols.length >= 2) {
            if (!heroCols[0].classList.contains('reveal-left') && !heroCols[0].classList.contains('reveal-right')) {
              heroCols[0].classList.add('reveal-left');
            }
            if (!heroCols[1].classList.contains('reveal-right') && !heroCols[1].classList.contains('reveal-left')) {
              heroCols[1].classList.add('reveal-right');
            }
          }
          return;
        }

        // Section header elements (typically first container or row in section)
        const headerRow = sec.querySelector(':scope > div > div:first-child');
        if (headerRow && !headerRow.classList.contains('reveal-left') && !headerRow.classList.contains('reveal-right')) {
          const headerChildren = Array.from(headerRow.children) as HTMLElement[];
          if (headerChildren.length >= 2) {
            if (!headerChildren[0].classList.contains('reveal-left')) headerChildren[0].classList.add('reveal-left');
            if (!headerChildren[1].classList.contains('reveal-right')) headerChildren[1].classList.add('reveal-right');
          } else if (headerChildren.length === 1 && !headerRow.classList.contains('reveal-left')) {
            headerChildren[0].classList.add(sIdx % 2 === 0 ? 'reveal-left' : 'reveal-right');
          }
        }

        // Grids of cards
        const grids = sec.querySelectorAll('.grid');
        grids.forEach((grid) => {
          // Avoid marquee containers or tickers
          if (
            grid.closest('.animate-team-carousel') || 
            grid.closest('.animate-scroll-left') || 
            grid.closest('.animate-scroll-right')
          ) {
            return;
          }

          const cards = Array.from(grid.children) as HTMLElement[];
          
          // If 2-column layout: left column from left, right column from right
          if (cards.length === 2) {
            if (!cards[0].classList.contains('reveal-left')) cards[0].classList.add('reveal-left');
            if (!cards[1].classList.contains('reveal-right')) cards[1].classList.add('reveal-right');
            return;
          }

          // Otherwise (3, 4, 6+ cards): alternate left and right with stagger
          cards.forEach((card, cIdx) => {
            if (
              !card.classList.contains('reveal-left') &&
              !card.classList.contains('reveal-right') &&
              !card.classList.contains('reveal-up')
            ) {
              const isLeft = cIdx % 2 === 0;
              card.classList.add(isLeft ? 'reveal-left' : 'reveal-right');
              
              const delayStep = ((cIdx % 4) + 1) * 80;
              card.classList.add(`delay-${Math.min(delayStep, 500)}`);
            }
          });
        });
      });
    };

    // IntersectionObserver to trigger the reveal
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    const observeAll = () => {
      const items = container.querySelectorAll('.reveal-left, .reveal-right, .reveal-up');
      items.forEach((item) => {
        const rect = item.getBoundingClientRect();
        // If element is already in the viewport upon mount, reveal it immediately
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          item.classList.add('reveal-active');
        } else {
          observer.observe(item);
        }
      });
    };

    // Run annotation & observation
    const timer = setTimeout(() => {
      autoAnnotate();
      observeAll();
    }, 60);

    // Listen for dynamically loaded content
    const mutationObserver = new MutationObserver(() => {
      autoAnnotate();
      const newItems = container.querySelectorAll(
        '.reveal-left:not(.reveal-active), .reveal-right:not(.reveal-active), .reveal-up:not(.reveal-active)'
      );
      newItems.forEach((item) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.95 && rect.bottom > 0) {
          item.classList.add('reveal-active');
        } else {
          observer.observe(item);
        }
      });
    });

    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      clearTimeout(timer);
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [pathname]);

  return (
    <div ref={containerRef} className="w-full flex flex-col flex-1 overflow-x-clip">
      {children}
    </div>
  );
}
