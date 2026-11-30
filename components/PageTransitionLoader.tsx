"use client";

import React, { useEffect, useState, useRef } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import logoImg from '../public/wncoders-software-company-logo.png';

export default function PageTransitionLoader() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  
  // Start with true so on initial load / refresh, the page is covered until ready
  const [isLoading, setIsLoading] = useState(true);
  const [isRendered, setIsRendered] = useState(true);
  const currentPath = useRef(pathname);
  const safetyTimer = useRef<NodeJS.Timeout | null>(null);

  // Initial page load: keep loader visible briefly, then smoothly fade out
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      setTimeout(() => setIsRendered(false), 500);
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  // When pathname or searchParams change (route transition finished)
  useEffect(() => {
    if (currentPath.current !== pathname) {
      currentPath.current = pathname;

      if (safetyTimer.current) clearTimeout(safetyTimer.current);

      // Landed on the new page: keep loader on briefly, then reveal the new page
      const timer = setTimeout(() => {
        setIsLoading(false);
        setTimeout(() => setIsRendered(false), 500);
      }, 500);

      return () => clearTimeout(timer);
    }
  }, [pathname, searchParams]);

  // Intercept link clicks BEFORE navigation occurs so loader appears instantly
  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement).closest('a');
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href) return;

      // Ignore external links, anchor hashes, downloads, new tabs, special protocols
      if (
        anchor.target === '_blank' ||
        href.startsWith('#') ||
        href.startsWith('mailto:') ||
        href.startsWith('tel:') ||
        href.startsWith('javascript:') ||
        e.defaultPrevented ||
        e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey
      ) {
        return;
      }

      try {
        const targetUrl = new URL(href, window.location.href);
        const currentUrl = new URL(window.location.href);

        // Only trigger for navigation to a different internal route
        if (
          targetUrl.origin === currentUrl.origin &&
          (targetUrl.pathname !== currentUrl.pathname || targetUrl.search !== currentUrl.search)
        ) {
          // Instantly show loader BEFORE Next.js paints the new page
          setIsRendered(true);
          setIsLoading(true);

          // Safety timeout in case navigation is aborted or fails
          if (safetyTimer.current) clearTimeout(safetyTimer.current);
          safetyTimer.current = setTimeout(() => {
            setIsLoading(false);
            setTimeout(() => setIsRendered(false), 500);
          }, 5000);
        }
      } catch {
        // Ignore invalid URLs
      }
    };

    const handlePopState = () => {
      setIsRendered(true);
      setIsLoading(true);
    };

    document.addEventListener('click', handleAnchorClick, true);
    window.addEventListener('popstate', handlePopState);

    return () => {
      document.removeEventListener('click', handleAnchorClick, true);
      window.removeEventListener('popstate', handlePopState);
      if (safetyTimer.current) clearTimeout(safetyTimer.current);
    };
  }, []);

  if (!isRendered) return null;

  return (
    <div 
      className={`fixed inset-0 z-[99999] bg-[#02080d] flex flex-col items-center justify-center ${
        isLoading 
          ? 'opacity-100 pointer-events-auto transition-none' 
          : 'opacity-0 pointer-events-none transition-opacity duration-500 ease-out'
      }`}
    >
      {/* Subtle Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none"></div>
      
      <div className="relative z-10 flex flex-col items-center">
        {/* Logo with smooth slide and fade */}
        <div className={`transition-all duration-500 transform ease-out ${isLoading ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
          <Image
            src={logoImg}
            alt="WNCoders"
            width={240}
            height={60}
            className="w-auto h-12 sm:h-16 object-contain drop-shadow-[0_0_15px_rgba(0,194,101,0.1)]"
            priority
          />
        </div>
        
        {/* Premium glowing spinner */}
        <div className={`mt-10 relative flex items-center justify-center transition-all duration-500 delay-100 ${isLoading ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
          <div className="w-12 h-12 rounded-full border border-gray-800"></div>
          <div className="absolute w-12 h-12 rounded-full border border-transparent border-t-[#00C265] border-r-[#00C265]/50 animate-spin shadow-[0_0_15px_rgba(0,194,101,0.3)]"></div>
        </div>
      </div>
    </div>
  );
}
