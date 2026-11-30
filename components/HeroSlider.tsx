"use client";

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { LuPhone, LuArrowRight } from 'react-icons/lu';

export interface SlideItem {
  _id?: string;
  badge?: string;
  title: string;
  subtitle?: string;
  description?: string;
  imageUrl: string;
  buttonText?: string;
  buttonLink?: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  order?: number;
  isActive?: boolean;
}

const defaultSlides: SlideItem[] = [
  {
    badge: 'We are WNCoders',
    title: 'Software Development Company in Qatar Solutions That Drive Growth',
    description: 'We are a web development company in Qatar delivering innovative, scalable and secure digital solutions, including mobile app development in Doha, ecommerce development and AI-powered solutions, to help businesses grow in the digital era.',
    imageUrl: '/wncoders-digital-solutions.png',
    buttonText: 'Explore Services',
    buttonLink: '/services',
    secondaryButtonText: 'Contact Now',
    secondaryButtonLink: 'tel:+97431175515',
  },
  {
    badge: 'Mobile & Web Apps',
    title: 'High-Performance Mobile & Web Apps Built for Scale and Impact',
    description: 'From intuitive iOS and Android apps to robust cloud backends, we turn your product vision into high-impact digital experiences with cutting-edge technologies.',
    imageUrl: '/mobile-app-development-services-wncoders.png',
    buttonText: 'View Our Portfolio',
    buttonLink: '/portfolio/projects',
    secondaryButtonText: 'Call Support',
    secondaryButtonLink: 'tel:+97431175515',
  },
  {
    badge: 'Cloud & DevOps Solutions',
    title: 'Secure Cloud Architecture, DevOps & Enterprise Integrations',
    description: 'Accelerate your business with enterprise-grade cloud DevOps, automated CI/CD pipelines, modern database architecture, and 24/7 reliability.',
    imageUrl: '/cloud-devops-services-wncoders.png',
    buttonText: 'Get Consultation',
    buttonLink: '/contact',
    secondaryButtonText: 'Contact Now',
    secondaryButtonLink: 'tel:+97431175515',
  },
];

export default function HeroSlider() {
  const [slides, setSlides] = useState<SlideItem[]>(defaultSlides);
  const [currentIndex, setCurrentIndex] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const fetchSlides = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/sliders`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            let backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
            const mappedSlides: SlideItem[] = data.map((item: any) => ({
              ...item,
              imageUrl: item.imageUrl?.startsWith('http') || item.imageUrl?.startsWith('/')
                ? (item.imageUrl.startsWith('/uploads') ? `${backendUrl}${item.imageUrl}` : item.imageUrl)
                : `${backendUrl}${item.imageUrl}`,
            }));
            setSlides(mappedSlides);
          }
        }
      } catch (err) {
        // Fallback defaultSlides already set
      }
    };

    fetchSlides();
  }, []);

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  // Autoplay timer (every 3 seconds)
  useEffect(() => {
    if (slides.length <= 1) return;

    timerRef.current = setInterval(() => {
      nextSlide();
    }, 3000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [slides.length, nextSlide]);

  const current = slides[currentIndex] || slides[0];

  // Helper to highlight parts of title with brand color
  const renderTitle = (title: string) => {
    if (!title) return null;
    const words = title.split(' ');
    if (words.length <= 3) return title;

    // Highlight last 2 words in green for sleek design
    const firstPart = words.slice(0, words.length - 2).join(' ');
    const lastPart = words.slice(words.length - 2).join(' ');

    return (
      <>
        {firstPart} <span className="text-[#00C265]">{lastPart}</span>
      </>
    );
  };

  return (
    <section className="bg-[#040f1a] text-white relative overflow-hidden pb-4 sm:pb-6 select-none">
      {/* Background Glows */}
      <div className="absolute top-[20%] left-[10%] w-[500px] h-[500px] bg-[#00C265]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[30%] right-[10%] w-[450px] h-[450px] bg-[#00C265]/5 rounded-full blur-[140px] pointer-events-none" />

      {/* Smooth In-Place Crossfade Transition */}
      <div className="w-full">
        <div className="grid grid-cols-1 grid-rows-1 w-full">
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div 
                key={slide._id || idx} 
                className={`col-start-1 row-start-1 w-full transition-all duration-1000 ease-in-out ${
                  isActive ? 'opacity-100 visible z-10 pointer-events-auto' : 'opacity-0 invisible z-0 pointer-events-none'
                }`}
              >
                <div className="w-full max-w-[1480px] mx-auto px-6 sm:px-8 pt-6 sm:pt-10 pb-6 sm:pb-8 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-8 z-10 relative min-h-[465px] sm:min-h-[505px]">

                  {/* Left Side: Slide Text */}
                  <div className={`w-full lg:w-[55%] flex flex-col items-start text-left gap-4 sm:gap-5 z-10 transition-all duration-700 ${
                    isActive ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                  }`}>

                    {/* Badge */}
                    {slide.badge && (
                      <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-gray-700 bg-white/5 backdrop-blur-md">
                        <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#00C265" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M12 2L2 12l10 10 10-10L12 2z" />
                        </svg>
                        <span className="text-[10px] font-bold tracking-[0.2em] text-gray-300 uppercase">
                          {slide.badge}
                        </span>
                      </div>
                    )}

                    {/* Main Heading */}
                    <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight tracking-tight text-white mt-0.5">
                      {renderTitle(slide.title)}
                    </h1>

                    {/* Description */}
                    {slide.description && (
                      <p className="text-sm lg:text-[14.5px] text-gray-300 max-w-[480px] leading-relaxed font-normal">
                        {slide.description}
                      </p>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-3 sm:mt-4">
                      {slide.buttonText && (
                        <Link 
                          href={slide.buttonLink || '/services'} 
                          className="px-7 py-3.5 bg-[#00C265] hover:bg-[#00a355] text-white rounded-md text-[15px] sm:text-[16px] font-bold transition-all shadow-[0_0_20px_rgba(0,194,101,0.25)] flex items-center gap-2 group"
                        >
                          <span>{slide.buttonText}</span>
                          <LuArrowRight className="transition-transform group-hover:translate-x-1" />
                        </Link>
                      )}

                      {slide.secondaryButtonText && (
                        <a 
                          href={slide.secondaryButtonLink || 'tel:+97431175515'} 
                          className="flex items-center gap-3.5 text-white hover:text-[#00C265] font-bold text-[15px] sm:text-[16px] transition-colors group"
                        >
                          <span className="flex items-center justify-center w-12 h-12 rounded-full border-2 border-gray-600 group-hover:border-[#00C265] transition-colors bg-white/5">
                            {slide.secondaryButtonLink?.startsWith('tel:') ? (
                              <LuPhone size={18} className="text-white group-hover:text-[#00C265] transition-colors" />
                            ) : (
                              <LuArrowRight size={18} className="text-white group-hover:text-[#00C265] transition-colors" />
                            )}
                          </span>
                          <span>{slide.secondaryButtonText}</span>
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Right Side: Slide Image */}
                  <div className="w-full lg:w-[45%] mt-4 lg:mt-0 flex justify-center lg:justify-end relative z-10">
                    <div className="relative w-full max-w-[460px] sm:max-w-[490px] aspect-[4/3] flex items-center justify-center">
                      <img
                        src={slide.imageUrl}
                        alt={slide.title}
                        className={`max-h-full max-w-full object-contain object-right animate-float drop-shadow-[0_20px_40px_rgba(0,0,0,0.5)] transition-all duration-700 ${
                          isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                        }`}
                      />
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
