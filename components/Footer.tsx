import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { LuPhone, LuMail, LuMapPin, LuClock, LuArrowRight, LuSparkles } from 'react-icons/lu';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import logoImg from '../public/wncoders-software-company-logo.png';

export default function Footer() {
  return (
    <footer className="w-full bg-[#030913] text-white pt-24 sm:pt-28 lg:pt-32 pb-14 sm:pb-16 px-6 sm:px-10 lg:px-12 border-t border-gray-800/80 relative overflow-hidden select-none">
      
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#00C265]/5 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-[#00C265]/4 rounded-full blur-[180px] pointer-events-none" />

      {/* Massive Background Watermark Typography */}
      <div 
        aria-hidden="true" 
        className="absolute -bottom-8 sm:-bottom-14 left-1/2 -translate-x-1/2 pointer-events-none z-0 select-none text-center w-full overflow-hidden"
      >
        <span className="text-[120px] sm:text-[200px] md:text-[260px] lg:text-[320px] font-black text-white/[0.025] tracking-tight leading-none block whitespace-nowrap font-sans">
          WNCODERS
        </span>
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">
        
        {/* Top Callout & Consultation Card (With subtle border radius & rich height) */}
        <div className="bg-gradient-to-r from-white/[0.04] via-white/[0.02] to-transparent border border-white/10 rounded-2xl p-8 sm:p-10 lg:p-12 mb-18 sm:mb-20 backdrop-blur-sm shadow-[0_12px_40px_rgba(0,0,0,0.25)] flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] text-xs font-bold tracking-widest uppercase mb-3">
              <LuSparkles size={14} />
              <span>Leading Software Company in Doha, Qatar</span>
            </div>
            <h3 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight">
              Ready to Build Your Next <span className="text-[#00C265]">Digital Innovation?</span>
            </h3>
            <p className="text-gray-400 text-sm sm:text-base mt-2 max-w-2xl">
              Partner with Qatar’s top engineering team for custom ERP, high-performance web applications, mobile apps, and scalable cloud solutions.
            </p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 shrink-0 w-full lg:w-auto">
            <a 
              href="https://wa.me/97431175515" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-sm sm:text-[15px] rounded-lg shadow-lg hover:shadow-green-500/20 hover:-translate-y-0.5 transition-all w-full sm:w-auto"
            >
              <FaWhatsapp size={18} />
              <span>WhatsApp Chat</span>
            </a>
            <Link 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#00C265] hover:bg-[#00a355] text-white font-bold text-sm sm:text-[15px] rounded-lg shadow-lg hover:shadow-[#00C265]/25 hover:-translate-y-0.5 transition-all group w-full sm:w-auto"
            >
              <span>Get Free Consultation</span>
              <LuArrowRight className="transition-transform group-hover:translate-x-1" size={17} />
            </Link>
          </div>
        </div>

        {/* 5 Clean Columns Grid with generous spacing */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 mb-20 sm:mb-24">
          
          {/* Column 1: Brand & Bio */}
          <div className="lg:col-span-1 pr-0 lg:pr-4 flex flex-col items-center sm:items-start text-center sm:text-left">
            <Link href="/" className="inline-block mb-6">
              <Image 
                src={logoImg} 
                alt="WNCoders Logo" 
                width={220} 
                height={60} 
                className="w-auto h-12 sm:h-14 object-contain"
              />
            </Link>
            <p className="text-gray-400 text-[13.5px] leading-relaxed mb-8 font-normal max-w-sm sm:max-w-none">
              Empowering Qatar businesses with enterprise web applications, mobile apps, custom ERP, and cloud infrastructure engineered for Qatar Vision 2030.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex items-center justify-center sm:justify-start gap-3">
              <a 
                href="https://www.facebook.com/wncoders/about" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-gray-800 text-gray-400 hover:text-white hover:border-blue-600 hover:bg-blue-600 flex items-center justify-center transition-all text-sm hover:-translate-y-0.5"
                aria-label="Facebook"
              >
                <FaFacebookF />
              </a>
              <a 
                href="https://wa.me/97431175515" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-gray-800 text-gray-400 hover:text-white hover:border-[#25D366] hover:bg-[#25D366] flex items-center justify-center transition-all text-sm hover:-translate-y-0.5"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-white font-bold mb-6 text-[15px] uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2">
              <span className="w-1.5 h-3.5 bg-[#00C265] rounded-sm" /> Quick Links
            </h4>
            <ul className="flex flex-col items-center sm:items-start gap-3.5 w-full">
              {[
                { name: 'Home', href: '/' },
                { name: 'About Us', href: '/about' },
                { name: 'Our Products', href: '/products' },
                { name: 'All Services', href: '/services' },
                { name: 'Portfolio Projects', href: '/portfolio/projects' },
                { name: 'Our Clients', href: '/portfolio/clients' },
                { name: 'Our Team', href: '/team' },
                { name: 'Latest Blogs', href: '/blog' },
                { name: 'Contact Us', href: '/contact' }
              ].map((link, i) => (
                <li key={i} className="flex justify-center sm:justify-start w-full">
                  <Link href={link.href} className="text-gray-400 hover:text-[#00C265] text-[14px] font-medium transition-colors flex items-center justify-center sm:justify-start gap-2 group">
                    <span className="text-gray-600 group-hover:text-[#00C265] transition-colors">&rarr;</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Software Services */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-white font-bold mb-6 text-[15px] uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2">
              <span className="w-1.5 h-3.5 bg-[#00C265] rounded-sm" /> Services
            </h4>
            <ul className="flex flex-col items-center sm:items-start gap-3.5 w-full">
              {[
                { name: 'Web Development', href: '/services/web-development' },
                { name: 'Mobile App Development', href: '/services/app-development' },
                { name: 'Cloud Solutions & DevOps', href: '/services/cloud-devops' },
                { name: 'UI/UX Design', href: '/services/ui-ux-design' },
                { name: 'Database & API Integration', href: '/services/database-api-integration' },
                { name: 'Digital Marketing & SEO', href: '/services/digital-marketing' },
              ].map((link, i) => (
                <li key={i} className="flex justify-center sm:justify-start w-full">
                  <Link href={link.href} className="text-gray-400 hover:text-[#00C265] text-[14px] font-medium transition-colors flex items-center justify-center sm:justify-start gap-2 group">
                    <span className="text-gray-600 group-hover:text-[#00C265] transition-colors">&rarr;</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Legal & Policies */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-white font-bold mb-6 text-[15px] uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2">
              <span className="w-1.5 h-3.5 bg-[#00C265] rounded-sm" /> Legal & Support
            </h4>
            <ul className="flex flex-col items-center sm:items-start gap-3.5 w-full">
              {[
                { name: 'Privacy Policy', href: '/privacy-policy' },
                { name: 'Terms & Conditions', href: '/terms-and-conditions' },
                { name: 'Free Consultation', href: '/contact' },
              ].map((link, i) => (
                <li key={i} className="flex justify-center sm:justify-start w-full">
                  <Link href={link.href} className="text-gray-400 hover:text-[#00C265] text-[14px] font-medium transition-colors flex items-center justify-center sm:justify-start gap-2 group">
                    <span className="text-gray-600 group-hover:text-[#00C265] transition-colors">&rarr;</span>
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-8 p-4 bg-white/[0.03] border border-gray-800/80 rounded-xl w-full text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-2 text-[#00C265] text-xs font-bold mb-1.5">
                <LuClock size={15} />
                <span>Working Hours (Qatar)</span>
              </div>
              <p className="text-gray-400 text-xs leading-relaxed">
                Sun - Thu: 8:00 AM - 6:00 PM<br />
                Fri - Sat: Emergency Cloud Support
              </p>
            </div>
          </div>

          {/* Column 5: Qatar Contact Info */}
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <h4 className="text-white font-bold mb-6 text-[15px] uppercase tracking-wider flex items-center justify-center sm:justify-start gap-2">
              <span className="w-1.5 h-3.5 bg-[#00C265] rounded-sm" /> Qatar HQ
            </h4>
            <ul className="flex flex-col items-center sm:items-start gap-5 w-full">
              <li className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5 group">
                <div className="w-9 h-9 rounded-lg bg-[#00C265]/10 border border-[#00C265]/20 flex items-center justify-center group-hover:bg-[#00C265] transition-colors shrink-0 mt-0.5">
                  <LuMapPin className="text-[#00C265] group-hover:text-white transition-colors" size={16} />
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold">Office Address</span>
                  <a 
                    href="https://www.google.com/maps/search/?api=1&query=Central+Complex,+Near+Doha+Municipality,+B+Ring+Rd,+Doha,+Qatar" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-gray-300 hover:text-[#00C265] text-[13px] leading-relaxed transition-colors mt-0.5"
                  >
                    4th Floor, Office 405, Room 09, Central Complex, Near Doha Municipality, B Ring Rd, Doha, Qatar
                  </a>
                </div>
              </li>

              <li className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5 group">
                <div className="w-9 h-9 rounded-lg bg-[#00C265]/10 border border-[#00C265]/20 flex items-center justify-center group-hover:bg-[#00C265] transition-colors shrink-0 mt-0.5">
                  <LuPhone className="text-[#00C265] group-hover:text-white transition-colors" size={16} />
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold">Phone Support</span>
                  <a href="tel:+97431175515" className="text-gray-300 hover:text-[#00C265] text-[13.5px] font-medium transition-colors mt-0.5">
                    +974 31175515
                  </a>
                </div>
              </li>

              <li className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-3.5 group">
                <div className="w-9 h-9 rounded-lg bg-[#00C265]/10 border border-[#00C265]/20 flex items-center justify-center group-hover:bg-[#00C265] transition-colors shrink-0 mt-0.5">
                  <LuMail className="text-[#00C265] group-hover:text-white transition-colors" size={16} />
                </div>
                <div className="flex flex-col items-center sm:items-start">
                  <span className="text-[11px] uppercase tracking-wider text-gray-500 font-bold">Official Email</span>
                  <a href="mailto:info@wncoders.com" className="text-gray-300 hover:text-[#00C265] text-[13.5px] font-medium transition-colors mt-0.5">
                    info@wncoders.com
                  </a>
                </div>
              </li>
            </ul>
          </div>
          
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-10 sm:pt-12 border-t border-gray-800/80 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-xs sm:text-[13px] text-center md:text-left font-normal">
            © {new Date().getFullYear()} <strong className="text-white font-semibold">WNCoders</strong> (Worknest Connect). All rights reserved.
          </p>
          <p className="text-gray-500 text-xs text-center md:text-right font-normal">
            Designed & Engineered with Next.js in <span className="text-gray-300">Doha, Qatar</span>
          </p>
        </div>

      </div>
    </footer>
  );
}
