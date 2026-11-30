"use client";

import React, { useState, useEffect } from 'react';

const defaultLogos = Array.from({ length: 33 }, (_, i) => `/WNCoderalllogo/${i + 1}.png?v=2`);

export default function ClientLogoTicker() {
  const [logos, setLogos] = useState<string[]>(defaultLogos);

  useEffect(() => {
    const fetchLogos = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/client-logos`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            let backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
            const dynamicLogos = data.map((item: any) => {
              const url = item.imageUrl?.startsWith('http') ? item.imageUrl : `${backendUrl}${item.imageUrl}`;
              return `${url}?v=2`;
            });
            setLogos(dynamicLogos);
          }
        }
      } catch (err) {
        // Fallback to default logos
      }
    };
    fetchLogos();
  }, []);

  return (
    <section className="w-full bg-white border-y border-gray-200/80 py-3 sm:py-3.5 overflow-hidden shadow-xs relative z-20">
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes client-ticker-scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-client-ticker {
          display: flex;
          width: max-content;
          animation: client-ticker-scroll 45s linear infinite;
        }
        .animate-client-ticker:hover {
          animation-play-state: paused;
        }
      `}} />

      <div className="w-full max-w-[1480px] mx-auto px-6 sm:px-8 flex flex-col md:flex-row items-center gap-3 sm:gap-6">
        
        {/* Left: Trusted By Counter (Pinned on Desktop) */}
        <div className="flex items-center gap-3 sm:gap-5 shrink-0 pr-0 md:pr-4 bg-white z-10 w-full md:w-auto justify-center md:justify-start">
          <div className="flex items-center gap-1.5 text-gray-900 font-bold text-sm sm:text-[15px] whitespace-nowrap">
            <span>Trusted by</span>
            <span className="text-[#00C265] font-extrabold text-base sm:text-[17px]">100+</span>
            <span>Clients Worldwide</span>
          </div>
          <span className="hidden md:block h-7 w-[1.5px] bg-gray-200" />
        </div>

        {/* Right: Continuous Auto-Scrolling Client Logos */}
        <div className="flex-1 overflow-hidden relative w-full [mask-image:linear-gradient(to_right,transparent,black_30px,black_calc(100%-30px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_30px,black_calc(100%-30px),transparent)]">
          <div className="animate-client-ticker flex items-center gap-4 sm:gap-6 cursor-pointer py-1">
            {/* Set 1 */}
            {logos.map((src, i) => (
              <div 
                key={`client-logo-1-${i}`}
                className="shrink-0 flex items-center justify-center h-10 sm:h-11 md:h-12 w-24 sm:w-28 md:w-32 px-1 transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Client Logo ${i + 1}`}
                  className="max-h-full max-w-full object-contain filter drop-shadow-xs"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            ))}

            {/* Set 2 (for seamless continuous loop) */}
            {logos.map((src, i) => (
              <div 
                key={`client-logo-2-${i}`}
                className="shrink-0 flex items-center justify-center h-10 sm:h-11 md:h-12 w-24 sm:w-28 md:w-32 px-1 transition-transform duration-300 hover:scale-105"
              >
                <img
                  src={src}
                  alt={`Client Logo ${i + 1}`}
                  className="max-h-full max-w-full object-contain filter drop-shadow-xs"
                  loading="lazy"
                  onError={(e) => {
                    (e.currentTarget as HTMLElement).style.display = 'none';
                  }}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
