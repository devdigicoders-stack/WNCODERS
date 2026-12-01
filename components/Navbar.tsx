"use client";

import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { LuMenu, LuX, LuGlobe, LuSparkles, LuMapPin, LuMail, LuPhone, LuMessageCircle, LuClock, LuChevronDown, LuArrowRight } from 'react-icons/lu';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import logoImg from '../public/wncoders-software-company-logo.png';

const NavLink = ({ href, label, currentPath, onClick }: { href: string; label: string; currentPath: string; onClick?: () => void }) => {
  const isActive = currentPath === href;
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`relative px-4 py-2 rounded-lg font-semibold text-[15px] transition-all duration-300 group flex flex-col items-start lg:items-center justify-center w-full lg:w-auto ${isActive ? 'text-[#00C265] bg-[#00C265]/10' : 'text-gray-200 hover:text-[#00C265] hover:bg-[#00C265]/10'
        }`}
    >
      {label}
      <span className={`absolute bottom-1.5 h-[2px] rounded-full bg-[#00C265] transition-all duration-300 ${isActive ? 'w-[50%]' : 'w-0 group-hover:w-[50%]'}`}></span>
    </Link>
  );
};

const contactTickerItems = [
  {
    icon: <LuMapPin size={15} />,
    iconBg: 'bg-emerald-50 text-[#00C265]',
    title: 'Doha, Qatar (HQ)',
    subtitle: 'B Ring Rd, Doha',
    href: 'https://www.google.com/maps/search/?api=1&query=Central+Complex,+Near+Doha+Municipality,+B+Ring+Rd,+Doha,+Qatar',
    isExternal: true,
  },
  {
    icon: <LuMail size={14} />,
    iconBg: 'bg-blue-50 text-blue-600',
    title: 'info@wncoders.com',
    subtitle: 'Official Email Support',
    href: 'mailto:info@wncoders.com',
    isExternal: false,
  },
  {
    icon: <LuPhone size={14} />,
    iconBg: 'bg-orange-50 text-orange-500',
    title: '+974 31175515',
    subtitle: '24/7 Call Support',
    href: 'tel:+97431175515',
    isExternal: false,
  },
  {
    icon: <LuMessageCircle size={15} />,
    iconBg: 'bg-emerald-50 text-emerald-600',
    title: '+974 31175515',
    subtitle: 'WhatsApp Chat Support',
    href: 'https://wa.me/97431175515',
    isExternal: true,
  },
  {
    icon: <LuClock size={14} />,
    iconBg: 'bg-purple-50 text-purple-600',
    title: 'Sat - Thu: 9AM - 6PM',
    subtitle: 'Friday: Off (Qatar)',
    href: '/contact',
    isExternal: false,
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState('en');
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Robust mobile scroll locking (prevents background touch/wheel scroll completely)
  useEffect(() => {
    if (isMobileMenuOpen) {
      const scrollY = window.scrollY;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';
    } else {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    }
    return () => {
      const scrollY = document.body.style.top;
      document.body.style.position = '';
      document.body.style.top = '';
      document.body.style.width = '';
      document.body.style.overflow = '';
      document.documentElement.style.overflow = '';
      if (scrollY) {
        window.scrollTo(0, parseInt(scrollY || '0', 10) * -1);
      }
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    // Read current language from cookie
    const match = document.cookie.match(/(^|;) ?googtrans=([^;]*)(;|$)/);
    if (match && match[2]) {
      const parts = match[2].split('/');
      if (parts.length > 2) setCurrentLang(parts[2]);
    }

    // Initialize Google Translate Element (script already loaded in layout.tsx)
    const initTranslate = () => {
      if ((window as any).google && (window as any).google.translate) {
        new (window as any).google.translate.TranslateElement({
          pageLanguage: 'en',
          includedLanguages: 'en,ar',
          layout: (window as any).google.translate.TranslateElement.InlineLayout.SIMPLE
        }, 'google_translate_element');
      }
    };

    // If Google Translate is already loaded, init immediately; otherwise wait for callback
    if ((window as any).google && (window as any).google.translate) {
      initTranslate();
    } else {
      // Assign the callback for when the script finishes loading
      (window as any).googleTranslateElementInit = initTranslate;
    }
  }, []);

  const handleLanguageChange = (lang: string) => {
    setCurrentLang(lang);
    setIsLangMenuOpen(false);
    
    const hostname = window.location.hostname;
    const baseDomain = hostname.startsWith('www.') ? hostname.substring(4) : hostname;
    
    if (lang === 'en') {
      // Clear all possible variations of the googtrans cookie to reset to default English
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${hostname}; path=/`;
      document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${hostname}; path=/`;
      if (hostname !== baseDomain) {
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=${baseDomain}; path=/`;
        document.cookie = `googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; domain=.${baseDomain}; path=/`;
      }
    } else {
      // Set cookies for the new language across all possible domain variations
      document.cookie = `googtrans=/en/${lang}; path=/`;
      document.cookie = `googtrans=/en/${lang}; domain=${hostname}; path=/`;
      document.cookie = `googtrans=/en/${lang}; domain=.${hostname}; path=/`;
      if (hostname !== baseDomain) {
        document.cookie = `googtrans=/en/${lang}; domain=${baseDomain}; path=/`;
        document.cookie = `googtrans=/en/${lang}; domain=.${baseDomain}; path=/`;
      }
    }
    
    // Reload page to apply translation safely
    window.location.reload();
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <header className="w-full sticky top-0 z-[990] transition-all shadow-md">
      {/* Top Header Strip - Polished, High-Spaced & Infinite Auto-Scrolling Marquee */}
      <div
        className={`w-full bg-white text-gray-800 border-b border-gray-200 transition-all duration-300 ease-in-out overflow-hidden hidden md:block ${
          isScrolled ? 'max-h-0 opacity-0 py-0 border-b-0 pointer-events-none' : 'max-h-28 opacity-100 py-3.5 sm:py-4'
        }`}
      >
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes ticker-marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-ticker-marquee {
            display: flex;
            width: max-content;
            animation: ticker-marquee 28s linear infinite;
          }
          .animate-ticker-marquee:hover {
            animation-play-state: paused;
          }
        `}} />
        <div className="max-w-[1480px] w-full mx-auto px-6 sm:px-8 flex items-center justify-between gap-4 text-xs">
          
          {/* Left Side: Services & Consultation Link (Pinned) */}
          <div className="flex items-center gap-2.5 shrink-0 z-10 bg-white pr-4">
            <span className="text-[#00C265]">
              <LuSparkles size={18} />
            </span>
            <span className="text-gray-800 font-semibold text-[13px] whitespace-nowrap">
              Software & Digital Solutions in Qatar |
            </span>
            <Link
              href="/contact"
              className="text-[#00C265] hover:text-[#00a355] font-bold text-[13px] inline-flex items-center gap-1 transition-colors whitespace-nowrap"
            >
              Get Free Consultation &rarr;
            </Link>
            <span className="h-7 w-[1px] bg-gray-200 ml-3 hidden xl:block" />
          </div>

          {/* Center: Infinite Auto-Scrolling Ticker (Doha Qatar, Email, Phone, WhatsApp, Hours) */}
          <div className="hidden lg:flex flex-1 overflow-hidden relative mx-2 xl:mx-4 items-center [mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)] [-webkit-mask-image:linear-gradient(to_right,transparent,black_20px,black_calc(100%-20px),transparent)]">
            <div className="animate-ticker-marquee flex items-center gap-6 xl:gap-8 cursor-pointer py-1">
              {/* First Copy */}
              {contactTickerItems.map((item, idx) => (
                <React.Fragment key={`ticker-1-${idx}`}>
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2.5 shrink-0 group hover:opacity-90 transition-all"
                  >
                    <div className={`w-8 h-8 rounded-full ${item.iconBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}>
                      {item.icon}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-bold text-[12px] text-gray-900 group-hover:text-[#00C265] transition-colors leading-tight whitespace-nowrap">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-gray-500 leading-tight whitespace-nowrap">
                        {item.subtitle}
                      </span>
                    </div>
                  </a>
                  <span className="h-6 w-[1px] bg-gray-200 shrink-0" />
                </React.Fragment>
              ))}

              {/* Second Copy (for seamless infinite loop) */}
              {contactTickerItems.map((item, idx) => (
                <React.Fragment key={`ticker-2-${idx}`}>
                  <a
                    href={item.href}
                    target={item.isExternal ? "_blank" : undefined}
                    rel={item.isExternal ? "noopener noreferrer" : undefined}
                    className="flex items-center gap-2.5 shrink-0 group hover:opacity-90 transition-all"
                  >
                    <div className={`w-8 h-8 rounded-full ${item.iconBg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-105`}>
                      {item.icon}
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="font-bold text-[12px] text-gray-900 group-hover:text-[#00C265] transition-colors leading-tight whitespace-nowrap">
                        {item.title}
                      </span>
                      <span className="text-[10px] text-gray-500 leading-tight whitespace-nowrap">
                        {item.subtitle}
                      </span>
                    </div>
                  </a>
                  <span className="h-6 w-[1px] bg-gray-200 shrink-0" />
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right: Call Now Button & Circular Social Media Icons (Pinned) */}
          <div className="flex items-center gap-2.5 shrink-0 z-10 bg-white pl-3">
            <span className="h-7 w-[1px] bg-gray-200 mr-1 hidden lg:block" />

            {/* Call Now Button */}
            <a
              href="tel:+97431175515"
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#00C265] hover:bg-[#00a355] text-white text-[12px] font-bold shadow-sm hover:shadow-md transition-all hover:scale-105 active:scale-95 whitespace-nowrap group"
            >
              <LuPhone size={13} className="text-white group-hover:rotate-12 transition-transform" />
              <span>Call Now</span>
            </a>

            <span className="h-6 w-[1px] bg-gray-200 hidden sm:block" />

            {/* Social Icons */}
            <a
              href="https://wa.me/97431175515"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-8 h-8 rounded-full border border-emerald-500 text-emerald-500 hover:bg-emerald-500 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
            >
              <FaWhatsapp size={14} />
            </a>
            <a
              href="https://www.facebook.com/wncoders/about"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="w-8 h-8 rounded-full border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all duration-200 shadow-sm"
            >
              <FaFacebookF size={13} />
            </a>
          </div>

        </div>
      </div>

      {/* Main Navbar */}
      <nav className="w-full bg-[#040f1a]/95 backdrop-blur-lg border-b border-gray-800/50 transition-all">
      <div className="px-6 sm:px-8 py-3.5 sm:py-4.5">
        <div className="max-w-[1480px] mx-auto flex items-center justify-between w-full">

          {/* Logo Area */}
          <div className="flex items-center gap-3 z-50">
            <Link href="/" className="flex items-center" onClick={closeMobileMenu}>
              <Image
                src={logoImg}
                alt="WORKNESTCONNECT Logo"
                width={240}
                height={60}
                className="w-auto h-10 sm:h-12 md:h-14 object-contain"
                priority
              />
            </Link>
          </div>

          {/* Desktop Center Links */}
          <div className="hidden lg:flex gap-2 text-[15px] font-semibold items-center">
            <NavLink href="/" label="Home" currentPath={pathname} />
            <NavLink href="/about" label="About Us" currentPath={pathname} />
            
            {/* Services Dropdown */}
            <div className="relative group flex items-center h-full py-2">
              <Link
                href="/services"
                className={`relative px-4 py-2 rounded-lg font-semibold text-[15px] transition-all duration-300 flex items-center gap-1.5 ${
                  pathname.startsWith('/services') ? 'text-[#00C265] bg-[#00C265]/10' : 'text-gray-200 hover:text-[#00C265] hover:bg-[#00C265]/10'
                }`}
              >
                Services
                <LuChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180 text-gray-400 group-hover:text-[#00C265]" />
                <span className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[#00C265] transition-all duration-300 ${pathname.startsWith('/services') ? 'w-[50%]' : 'w-0 group-hover:w-[50%]'}`}></span>
              </Link>

              {/* Dropdown Menu */}
              <div className="absolute top-full left-0 mt-0 w-64 bg-white rounded-none shadow-[0_12px_35px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link 
                  href="/services/web-development" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>Web Development</span>
                </Link>

                <Link 
                  href="/services/app-development" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-50"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>Mobile App Development</span>
                </Link>

                <Link 
                  href="/services/cloud-devops" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-50"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>Cloud Solutions & DevOps</span>
                </Link>

                <Link 
                  href="/services/ui-ux-design" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-50"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>UI/UX Design</span>
                </Link>

                <Link 
                  href="/services/database-api-integration" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-50"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>Database & API Integration</span>
                </Link>

                <Link 
                  href="/services/digital-marketing" 
                  className="flex items-center gap-3 px-4 py-3 text-[14px] text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-50"
                >
                  <span className="w-2 h-2 rounded-none bg-[#00C265] shrink-0"></span>
                  <span>Digital Marketing & SEO</span>
                </Link>

                <Link 
                  href="/services" 
                  className="flex items-center justify-between px-4 py-3 text-[13px] text-[#00C265] bg-[#00C265]/5 hover:bg-[#00C265]/10 font-bold transition-colors border-t border-gray-100"
                >
                  <span>View All Services</span>
                  <LuArrowRight size={14} />
                </Link>
              </div>
            </div>
            
            {/* Portfolio Dropdown */}
            <div className="relative group flex items-center h-full py-2">
              <button className={`relative px-4 py-2 rounded-lg font-semibold text-[15px] transition-all duration-300 flex items-center gap-1.5 ${pathname.startsWith('/portfolio') ? 'text-[#00C265] bg-[#00C265]/10' : 'text-gray-200 hover:text-[#00C265] hover:bg-[#00C265]/10'}`}>
                Portfolio
                <LuChevronDown size={14} className="transition-transform duration-300 group-hover:rotate-180 text-gray-400 group-hover:text-[#00C265]" />
                <span className={`absolute bottom-1.5 left-1/2 -translate-x-1/2 h-[2px] rounded-full bg-[#00C265] transition-all duration-300 ${pathname.startsWith('/portfolio') ? 'w-[50%]' : 'w-0 group-hover:w-[50%]'}`}></span>
              </button>
              <div className="absolute top-full left-0 mt-0 w-48 bg-white rounded-none shadow-[0_12px_35px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                <Link href="/portfolio/clients" className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors">
                  Our Clients
                </Link>
                <Link href="/portfolio/projects" className="block px-4 py-3 text-sm text-gray-700 hover:bg-[#00C265]/10 hover:text-[#00C265] font-semibold transition-colors border-t border-gray-100">
                  Our Projects
                </Link>
              </div>
            </div>

            <NavLink href="/blog" label="Blog" currentPath={pathname} />
            <NavLink href="/products" label="Products" currentPath={pathname} />
            <NavLink href="/team" label="Our Team" currentPath={pathname} />

          </div>

          {/* Right Section (Button & Mobile Menu Toggle) */}
          <div className="flex items-center gap-4 z-50">
            {/* Custom Google Translate Dropdown */}
            <div className="relative">
              <button 
                onClick={() => setIsLangMenuOpen(!isLangMenuOpen)}
                className="w-10 h-10 rounded-full border border-gray-700/50 bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all"
                aria-label="Select Language"
              >
                <LuGlobe size={20} className="text-[#00C265]" />
              </button>
              
              {isLangMenuOpen && (
                <div className="absolute right-0 mt-2 w-40 bg-white rounded-lg shadow-xl border border-gray-100 overflow-hidden z-50">
                  <button 
                    onClick={() => handleLanguageChange('en')}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-gray-50 ${currentLang === 'en' ? 'text-[#00C265] font-bold bg-[#00C265]/5' : 'text-gray-700'}`}
                  >
                    English
                  </button>
                  <button 
                    onClick={() => handleLanguageChange('ar')}
                    className={`w-full text-left px-4 py-3 text-sm transition-colors hover:bg-gray-50 border-t border-gray-100 ${currentLang === 'ar' ? 'text-[#00C265] font-bold bg-[#00C265]/5' : 'text-gray-700'}`}
                  >
                    Arabic (Qatar)
                  </button>
                </div>
              )}
              <div id="google_translate_element" className="hidden"></div>
            </div>

            <Link href="/contact" className="hidden sm:flex px-6 sm:px-7 py-2.5 sm:py-3 bg-[#00C265] hover:bg-[#00a355] text-white rounded-md text-[14px] sm:text-[15px] font-bold transition-all shadow-lg shadow-[#00C265]/20">
              Get in Touch
            </Link>

            {/* Hamburger Icon for Mobile */}
            <button
              className="lg:hidden text-white p-2 hover:bg-white/10 rounded-md transition-colors flex items-center justify-center"
              onClick={toggleMobileMenu}
              aria-label="Toggle Mobile Menu"
            >
              {isMobileMenuOpen ? <LuX size={28} /> : <LuMenu size={28} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  </header>

  {/* Mobile Menu Backdrop & Drawer portaled directly into document.body */}
  {mounted && typeof document !== 'undefined' && createPortal(
    <div
      className={`lg:hidden fixed inset-0 z-[99999] transition-all duration-300 ${
        isMobileMenuOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
    >
      {/* Mobile Menu Backdrop */}
      <div
        className={`fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={closeMobileMenu}
        aria-hidden="true"
      />

      {/* Mobile Menu Drawer (Full viewport on phone, 380px on tablet) */}
      <div
        className={`fixed top-0 left-0 h-full h-[100dvh] w-full sm:w-[380px] max-w-full bg-[#040f1a] border-r border-gray-800 transition-transform duration-300 ease-in-out shadow-2xl z-10 flex flex-col overscroll-contain ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-5 sm:p-6 border-b border-gray-800 shrink-0 bg-[#040f1a]">
          <Image
            src={logoImg}
            alt="WORKNESTCONNECT Logo"
            width={180}
            height={45}
            className="w-auto h-10 object-contain"
          />
          <button
            className="text-white p-2 hover:bg-white/10 rounded-md transition-colors"
            onClick={closeMobileMenu}
            aria-label="Close Mobile Menu"
          >
            <LuX size={24} />
          </button>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain flex flex-col items-start gap-2 p-5 sm:p-6 pb-28">
          <NavLink href="/" label="Home" currentPath={pathname} onClick={closeMobileMenu} />
          <NavLink href="/about" label="About Us" currentPath={pathname} onClick={closeMobileMenu} />
          <NavLink href="/services" label="Services" currentPath={pathname} onClick={closeMobileMenu} />
          
          <div className="w-full flex flex-col gap-1 pl-4 border-l-2 border-[#00C265]/30 my-1">
            <span className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">All Services</span>
            <Link href="/services/web-development" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">Web Development</Link>
            <Link href="/services/app-development" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">Mobile App Development</Link>
            <Link href="/services/cloud-devops" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">Cloud Solutions & DevOps</Link>
            <Link href="/services/ui-ux-design" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">UI/UX Design</Link>
            <Link href="/services/database-api-integration" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">Database & API Integration</Link>
            <Link href="/services/digital-marketing" onClick={closeMobileMenu} className="px-3 py-1.5 text-xs text-gray-300 hover:text-[#00C265] transition-colors">Digital Marketing & SEO</Link>
          </div>
          
          <div className="w-full flex flex-col gap-1 pl-4 border-l-2 border-[#00C265]/30 my-1">
            <span className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider">Portfolio</span>
            <NavLink href="/portfolio/clients" label="Our Clients" currentPath={pathname} onClick={closeMobileMenu} />
            <NavLink href="/portfolio/projects" label="Our Projects" currentPath={pathname} onClick={closeMobileMenu} />
          </div>

          <NavLink href="/products" label="Products" currentPath={pathname} onClick={closeMobileMenu} />
          <NavLink href="/team" label="Our Team" currentPath={pathname} onClick={closeMobileMenu} />
          <NavLink href="/blog" label="Blog" currentPath={pathname} onClick={closeMobileMenu} />

          {/* Legal & Support Section */}
          <div className="w-full flex flex-col gap-1 pl-4 border-l-2 border-[#00C265]/30 my-1">
            <span className="text-gray-400 text-xs font-semibold mb-1 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-1.5 h-3 bg-[#00C265] rounded-sm inline-block"></span>
              Legal & Support
            </span>
            <Link
              href="/privacy-policy"
              onClick={closeMobileMenu}
              className={`px-3 py-2 text-sm rounded-lg transition-all flex items-center justify-between ${
                pathname === '/privacy-policy'
                  ? 'text-[#00C265] font-bold bg-[#00C265]/10 border border-[#00C265]/30'
                  : 'text-gray-300 hover:text-[#00C265] hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={pathname === '/privacy-policy' ? 'text-[#00C265]' : 'text-gray-500'}>&rarr;</span>
                <span>Privacy Policy</span>
              </div>
              {pathname === '/privacy-policy' && (
                <span className="w-2 h-2 rounded-full bg-[#00C265] shadow-[0_0_8px_#00C265]"></span>
              )}
            </Link>

            <Link
              href="/terms-and-conditions"
              onClick={closeMobileMenu}
              className={`px-3 py-2 text-sm rounded-lg transition-all flex items-center justify-between ${
                pathname === '/terms-and-conditions'
                  ? 'text-[#00C265] font-bold bg-[#00C265]/10 border border-[#00C265]/30'
                  : 'text-gray-300 hover:text-[#00C265] hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2">
                <span className={pathname === '/terms-and-conditions' ? 'text-[#00C265]' : 'text-gray-500'}>&rarr;</span>
                <span>Terms & Conditions</span>
              </div>
              {pathname === '/terms-and-conditions' && (
                <span className="w-2 h-2 rounded-full bg-[#00C265] shadow-[0_0_8px_#00C265]"></span>
              )}
            </Link>

            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="px-3 py-2 text-sm text-gray-300 hover:text-[#00C265] hover:bg-white/5 rounded-lg transition-all flex items-center gap-2"
            >
              <span className="text-gray-500">&rarr;</span>
              <span>Free Consultation</span>
            </Link>
          </div>

          <Link
            href="/contact"
            onClick={closeMobileMenu}
            className="sm:hidden w-full text-center mt-4 px-6 py-3 bg-[#00C265] hover:bg-[#00a355] text-white rounded-md text-[15px] font-bold transition-all shadow-lg shadow-[#00C265]/20"
          >
            Get in Touch
          </Link>

          {/* Mobile Drawer Top Info & Socials */}
          <div className="w-full pt-6 mt-4 border-t border-gray-800 flex flex-col gap-3">
            <Link
              href="/contact"
              onClick={closeMobileMenu}
              className="flex items-center gap-2 text-xs text-[#00C265] font-semibold"
            >
              <LuSparkles size={16} />
              <span>Get Free Consultation &rarr;</span>
            </Link>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <LuMapPin size={14} className="text-[#00C265]" />
              <span>Doha, Qatar (HQ)</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <LuMail size={14} className="text-[#00C265]" />
              <a href="mailto:info@wncoders.com">info@wncoders.com</a>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-300">
              <LuPhone size={14} className="text-[#00C265]" />
              <a href="tel:+97431175515">+974 31175515</a>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <a href="https://wa.me/97431175515" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="w-8 h-8 rounded-full border border-emerald-500 text-emerald-500 flex items-center justify-center"><FaWhatsapp size={14} /></a>
              <a href="https://www.facebook.com/wncoders/about" target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="w-8 h-8 rounded-full border border-blue-600 text-blue-600 flex items-center justify-center"><FaFacebookF size={13} /></a>
            </div>
          </div>
        </div>
      </div>
    </div>,
    document.body
  )}
</>
);
}
