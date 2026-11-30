"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuMonitor, 
  LuShoppingBag, 
  LuSmartphone, 
  LuGauge, 
  LuShieldCheck, 
  LuCode,
  LuMessageSquare,
  LuClipboardPen,
  LuLayoutTemplate,
  LuAppWindow,
  LuTestTube,
  LuRocket,
  LuArrowRight,
  LuPhone,
  LuCheck,
  LuX,
  LuChevronDown,
  LuGlobe,
  LuLock,
  LuLayers,
  LuBuilding,
  LuServer,
  LuZap,
  LuSparkles,
  LuCircleHelp
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import Portfolio from '../../../components/Portfolio';
import TechStack from '../../../components/TechStack';

export default function WebDevelopment() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'Custom Website Development',
      desc: 'We build custom websites tailored to your business needs and goals.',
      icon: <LuMonitor size={32} />
    },
    {
      title: 'E-Commerce Solutions',
      desc: 'Secure, scalable, and user-friendly e-commerce websites that drive sales.',
      icon: <LuShoppingBag size={32} />
    },
    {
      title: 'Responsive Design',
      desc: 'Fully responsive websites that look and work perfectly on all devices.',
      icon: <LuSmartphone size={32} />
    },
    {
      title: 'Performance Optimization',
      desc: 'We optimize websites for speed, SEO, and overall performance.',
      icon: <LuGauge size={32} />
    },
    {
      title: 'Secure & Scalable Applications',
      desc: 'We build secure and scalable web applications that grow with your business.',
      icon: <LuShieldCheck size={32} />
    },
    {
      title: 'CMS Development',
      desc: "WordPress, Custom CMS, or any platform you prefer - we've got you covered.",
      icon: <LuCode size={32} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Requirement Analysis', desc: 'We understand your business goals and gather all the requirements.', icon: <LuMessageSquare size={32} /> },
    { num: 2, title: 'Planning & Strategy', desc: 'We plan the architecture, features, and timeline for your project.', icon: <LuClipboardPen size={32} /> },
    { num: 3, title: 'Design & Prototyping', desc: 'We create modern UI/UX designs and interactive prototypes.', icon: <LuCode size={32} /> },
    { num: 4, title: 'Development', desc: 'We build your website using clean, efficient, and scalable code.', icon: <LuAppWindow size={32} /> },
    { num: 5, title: 'Testing & Quality Check', desc: 'We test thoroughly to ensure everything works flawlessly.', icon: <LuTestTube size={32} /> },
    { num: 6, title: 'Deployment & Support', desc: 'We deploy your website and provide ongoing support.', icon: <LuRocket size={32} /> }
  ];

  return (
    <div className="w-full bg-[#f8fafc] font-sans overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] pt-15 pb-13 md:pt-17 md:pb-15 px-6 sm:px-10 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 gap-8 lg:gap-12">
          
          <div className="w-full lg:w-1/2">
            
            <div className="inline-flex items-center px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-6 sm:mb-7 border border-[#00C265]/20 uppercase">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              Our Services
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-5 sm:mb-6 leading-tight">
              Web Development Built for <br className="hidden lg:block" />
              <span className="text-[#00C265]">Speed, Scale & Growth</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              We architect sub-second, enterprise-grade web applications with Next.js 15, TypeScript, and modern headless architectures. Delivering 95+ Google Core Web Vitals, bank-grade cyber resilience, and localized bilingual experiences across Qatar and the GCC.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Get In Touch <LuArrowRight className="ml-2" />
              </button>
              <Link 
                href="/contact" 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Our Projects <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </Link>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[480px] aspect-[4/3] flex items-center justify-center">
                <Image 
                  src="/web-development-services-wncoders.png" 
                  alt="Web Development Graphic" 
                  fill
                  className="object-contain opacity-95 drop-shadow-[0_20px_50px_rgba(0,194,101,0.2)] animate-[pulse_10s_ease-in-out_infinite]"
                  priority
                />
             </div>
          </div>
        </div>
        
        {/* Subtle grid background for header */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none"></div>
      </section>

      {/* 2. WHAT WE OFFER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center text-[#00C265] text-xs font-bold tracking-wider mb-4 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C265] mr-2"></span>
              What We Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Custom <span className="text-[#00C265]">Web Solutions</span> for Your Business
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((offer, idx) => (
              <div key={idx} className="bg-white rounded-none p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.13)] hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center group">
                <div className="w-16 h-16 rounded-none bg-gray-50 flex items-center justify-center text-[#00C265] mb-6 group-hover:bg-[#00C265]/10 transition-colors shadow-sm">
                  {offer.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">{offer.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 TYPES OF WEB SOLUTIONS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuLayers size={14} />
              <span>SPECIALIZED ARCHITECTURES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Types of Web Solutions We <span className="text-[#00C265]">Engineer</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              From enterprise SaaS portals to high-converting Arabic/English bilingual platforms, we engineer software tailored for the Qatar and GCC markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuBuilding size={24} />,
                title: "Enterprise Web Portals",
                desc: "High-security internal staff portals, vendor dashboards, custom ERP integrations, and role-based operational systems.",
                tags: ["Next.js 15", "RBAC Security", "PostgreSQL", "REST/GraphQL"]
              },
              {
                icon: <LuShoppingBag size={24} />,
                title: "Bilingual E-Commerce",
                desc: "High-speed headless online stores with sub-second checkout, QPay & Qatar bank integrations, automated inventory, and POS sync.",
                tags: ["QPay Gateway", "Headless Store", "Apple Pay", "Arabic RTL"]
              },
              {
                icon: <LuGlobe size={24} />,
                title: "Corporate Authority Sites",
                desc: "Prestige corporate websites with native right-to-left (RTL) Arabic typography, CMS governance, and WCAG accessibility standards.",
                tags: ["Bilingual RTL/LTR", "Tailwind CSS", "Headless CMS", "SEO Ready"]
              },
              {
                icon: <LuSmartphone size={24} />,
                title: "Progressive Web Apps",
                desc: "Installable app-like web platforms featuring offline-first capability, real-time push notifications, and ultra-fast mobile loading.",
                tags: ["Service Workers", "Web Push", "Offline First", "PWA Standard"]
              }
            ].map((item, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-none p-7 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {item.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                    {item.desc}
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100">
                  {item.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="text-[11px] font-semibold text-gray-600 bg-gray-50 px-2.5 py-1 rounded-none border border-gray-100">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. OUR PROCESS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-white border-y border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          <div className="text-center mb-12 sm:mb-14">
            <div className="inline-flex items-center text-[#00C265] text-xs font-bold tracking-wider mb-4 uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C265] mr-2"></span>
              Our Process
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Our Web <span className="text-[#00C265]">Development</span> Process
            </h2>
          </div>

          {/* Desktop Stepper */}
          <div className="hidden lg:block relative mt-8">
            {/* Connecting Dotted Line */}
            <div className="absolute top-[16px] left-[8%] right-[8%] border-t-2 border-dotted border-[#00C265]/40"></div>
            
            <div className="grid grid-cols-6 relative z-10 divide-x divide-gray-100">
              {processSteps.map((step) => (
                <div key={step.num} className="flex flex-col items-center text-center group px-4">
                  {/* Number Badge */}
                  <div className="w-8 h-8 rounded-full bg-[#00C265] flex items-center justify-center text-white font-bold text-[13px] mb-8 relative z-10 shadow-sm ring-4 ring-white">
                    {step.num}
                  </div>
                  {/* Icon Circle */}
                  <div className="w-[84px] h-[84px] flex items-center justify-center text-gray-800 mb-6 bg-white rounded-full border-[1.5px] border-gray-100 shadow-[0_2px_15px_rgba(0,0,0,0.03)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-[#00C265]/40 group-hover:text-[#00C265]">
                    {step.icon}
                  </div>
                  <h3 className="text-[15px] font-bold text-gray-900 mb-3 leading-tight px-1">{step.title}</h3>
                  <p className="text-gray-500 text-[13px] leading-relaxed px-1">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Stepper (Vertical) */}
          <div className="lg:hidden flex flex-col gap-8 relative pl-8">
            <div className="absolute top-0 bottom-0 left-[31px] w-[2px] bg-gray-100"></div>
            {processSteps.map((step) => (
              <div key={step.num} className="flex gap-6 relative z-10">
                <div className="shrink-0 w-12 h-12 rounded-full bg-white border-2 border-[#00C265] flex items-center justify-center text-[#00C265] font-bold shadow-sm">
                  {step.num}
                </div>
                <div className="bg-gray-50 rounded-xl p-5 flex-grow border border-gray-100">
                  <div className="text-[#00C265] mb-3">{step.icon}</div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. TECHNOLOGIES WE WORK WITH (Filtered for Web Development) */}
      <TechStack category="web" />

      {/* 4.2 WHY WNCODERS VS REGULAR AGENCIES */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1280px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuSparkles size={14} />
              <span>THE WNCODERS ADVANTAGE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Why Leading Qatar Brands Choose <span className="text-[#00C265]">WNCoders</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              See how our enterprise engineering approach outperforms traditional freelance or slow template agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Agency */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Typical Agencies & Freelancers</h3>
                <ul className="space-y-4">
                  {[
                    "Bloated WordPress templates with 40+ plugins causing frequent crashes",
                    "No local office in Qatar — outsourced offshore with timezone & communication delays",
                    "Slow load speeds (>4 seconds) harming Google Qatar SEO rankings & bounce rates",
                    "High vulnerability to cyber attacks & SQL injections with zero security audits",
                    "Vendor lock-in: hidden monthly maintenance fees and withheld source code"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-600 leading-relaxed">
                      <div className="w-5 h-5 rounded-none bg-red-100 text-red-500 flex items-center justify-center shrink-0 mt-0.5">
                        <LuX size={13} strokeWidth={3} />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Card: WNCoders (Highlighted) */}
            <div className="p-8 sm:p-10 rounded-none bg-[#040f1a] text-white border border-gray-800 shadow-[0_10px_35px_rgba(0,194,101,0.15)] flex flex-col justify-between relative overflow-hidden">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#00C265]/10 rounded-bl-full pointer-events-none" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00C265] block mb-2">The WNCoders Standard</span>
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Software Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "Handcrafted Next.js 15 & TypeScript architecture with clean, scalable code",
                    "Physical Doha HQ on B Ring Road with direct in-person project management",
                    "Sub-second load times (<1s) achieving 95+ Google PageSpeed & Core Web Vitals",
                    "Enterprise OWASP Top 10 security standards & Qatar data sovereignty compliance",
                    "100% full source code, IP ownership, and zero monthly lock-in penalties"
                  ].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-gray-200 leading-relaxed">
                      <div className="w-5 h-5 rounded-none bg-[#00C265]/20 text-[#00C265] flex items-center justify-center shrink-0 mt-0.5">
                        <LuCheck size={13} strokeWidth={3} />
                      </div>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4.5 WEB PERFORMANCE & QATAR COMPLIANCE STANDARDS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Web Performance & <span className="text-[#00C265]">Qatar Compliance</span> Standards
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every web application engineered by WNCoders adheres to strict regional security, speed, and local integration benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "Sub-Second Core Web Vitals",
                desc: "Server-side rendering (SSR), image compression, and edge caching ensuring instantaneous page delivery across all Qatar telecom networks.",
                badge: "99+ PageSpeed"
              },
              {
                icon: <LuLock size={24} />,
                title: "Bank-Grade Cyber Resilience",
                desc: "Built-in DDoS mitigation, TLS 1.3 encryption, automatic SQL/XSS prevention, and automated daily cloud snapshots.",
                badge: "OWASP Compliant"
              },
              {
                icon: <LuServer size={24} />,
                title: "GCC Cloud Data Sovereignty",
                desc: "Hosted on certified local Qatar cloud infrastructure (Azure / AWS Qatar region) adhering strictly to GCC privacy regulations.",
                badge: "Qatar Region"
              },
              {
                icon: <LuShoppingBag size={24} />,
                title: "Qatar Payment Gateway Ready",
                desc: "Seamless, secure integration with QPay, QNB, Commercial Bank of Qatar (CBQ), Apple Pay, and local telecom billing APIs.",
                badge: "QPay / CBQ / QNB"
              }
            ].map((std, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-none p-7 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {std.icon}
                  </div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C265] block mb-2">
                    {std.badge}
                  </span>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">
                    {std.title}
                  </h3>
                  <p className="text-gray-500 text-[13.5px] leading-relaxed">
                    {std.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. RECENT PROJECTS (Using Home Portfolio Component with Website Filter) */}
      <Portfolio categoryFilter="Website" roundedNone={true} />

      {/* 6. FREQUENTLY ASKED QUESTIONS (2-Column Layout) */}
      <section className="pt-12 sm:pt-14 pb-16 px-6 sm:px-10 bg-white border-t border-gray-100">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            
            {/* Left Column: Context, Graphic & Support Box */}
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-4 border border-[#00C265]/20 uppercase">
                  <LuCircleHelp size={14} />
                  <span>CLEAR ANSWERS & SUPPORT</span>
                </div>
                <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-extrabold text-gray-900 leading-tight mb-4">
                  Got Questions About <span className="text-[#00C265]">Web Development</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our Next.js engineering, Doha in-person collaboration, QPay payment gateways, and agile release schedules.
                </p>
              </div>

              {/* Direct Support Card */}
              <div className="bg-[#040f1a] text-white p-7 sm:p-8 rounded-none border border-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.12)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C265]/10 rounded-bl-full pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative w-14 h-14 shrink-0 rounded-none overflow-hidden bg-slate-800 border border-gray-700">
                      <Image
                        src="/wncoders-contact-support.png"
                        alt="WNCoders Qatar Tech Support"
                        fill
                        className="object-contain p-1"
                      />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-[#00C265] uppercase tracking-wider block">Have a unique requirement?</span>
                      <h4 className="text-lg font-bold text-white leading-tight">Talk to Our Tech Architect</h4>
                    </div>
                  </div>

                  <p className="text-gray-300 text-xs sm:text-[13px] leading-relaxed mb-6">
                    Skip the wait. Schedule a direct technical discovery call or chat with our Senior Engineering Team in Doha.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href="https://wa.me/97431175515"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold text-xs uppercase tracking-wider rounded-none shadow-md transition-colors"
                    >
                      <FaWhatsapp size={16} />
                      <span>WhatsApp Us</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setIsModalOpen(true)}
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 bg-[#00C265] hover:bg-[#00a355] text-white font-bold text-xs uppercase tracking-wider rounded-none shadow-md transition-colors"
                    >
                      <span>Free Estimate</span>
                      <LuArrowRight size={15} />
                    </button>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-800 flex items-center justify-between text-[11px] text-gray-400">
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <LuCheck size={13} className="text-[#00C265]" strokeWidth={3} /> Response in &lt; 15 mins
                    </span>
                    <span className="flex items-center gap-1.5 text-gray-300">
                      <LuCheck size={13} className="text-[#00C265]" strokeWidth={3} /> Direct Doha Support
                    </span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: FAQ Accordion */}
            <div className="lg:col-span-7 space-y-4">
              {[
                {
                  q: "How long does it take to develop a custom website or web portal in Qatar?",
                  a: "A typical high-performance corporate website takes between 3 to 5 weeks. Complex web applications, e-commerce marketplaces, or enterprise SaaS portals usually require 8 to 12 weeks. We work in 2-week agile sprints with live staging links so you test features continuously."
                },
                {
                  q: "Will my website support Arabic and English bilingual content with RTL layout?",
                  a: "Yes, 100%. We specialize in native Arabic Right-to-Left (RTL) typography paired seamlessly with English Left-to-Right (LTR). The layout, fonts, and navigation flip automatically with zero layout breaking."
                },
                {
                  q: "Can you integrate local Qatar payment gateways like QPay, CBQ, and QNB?",
                  a: "Absolutely. We have extensive experience integrating QPay (Qatar Central Bank debit gateway), Commercial Bank of Qatar (CBQ), Qatar National Bank (QNB), Sadad, Master/Visa, and Apple Pay with full PCI-DSS compliance."
                },
                {
                  q: "Do we own the full source code and intellectual property after launch?",
                  a: "Yes. Once the project is completed, 100% of the source code, documentation, database schemas, and cloud deployment credentials belong entirely to your company. We do not lock our clients in proprietary systems."
                },
                {
                  q: "What kind of ongoing support and SLA do you provide in Doha?",
                  a: "We offer dedicated 24/7 SLA maintenance packages covering cloud uptime monitoring, security patches, regular backups, and feature enhancements with guaranteed emergency response times from our Doha team."
                }
              ].map((faq, idx) => (
                <div 
                  key={idx}
                  className="border border-gray-100 bg-white rounded-none shadow-[0_4px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)] overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-gray-900 text-base sm:text-[17px] hover:text-[#00C265] transition-colors"
                  >
                    <span>{faq.q}</span>
                    <LuChevronDown 
                      className={`shrink-0 transition-transform duration-300 ${openFaq === idx ? 'rotate-180 text-[#00C265]' : 'text-gray-400'}`} 
                      size={20} 
                    />
                  </button>
                  {openFaq === idx && (
                    <div className="px-6 pb-6 text-gray-600 text-sm sm:text-[14.5px] leading-relaxed border-t border-gray-50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
