"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuPenTool,
  LuCode,
  LuSettings,
  LuMessageSquare,
  LuClipboardPen,
  LuTestTube,
  LuRocket,
  LuArrowRight,
  LuCircleHelp,
  LuCheck,
  LuX,
  LuChevronDown,
  LuSparkles,
  LuLayers,
  LuShieldCheck,
  LuSmartphone,
  LuZap,
  LuLock,
  LuServer,
  LuShoppingBag
} from 'react-icons/lu';
import { 
  SiApple,
  SiAndroid
} from 'react-icons/si';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import Portfolio from '../../../components/Portfolio';
import TechStack from '../../../components/TechStack';

export default function AppDevelopment() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'iOS App Development',
      desc: 'High-performance native iOS apps built with Swift & SwiftUI, optimized for iPhone & iPad.',
      icon: <SiApple size={30} />
    },
    {
      title: 'Android App Development',
      desc: 'Scalable, modern Android applications built using Kotlin & Jetpack Compose across all devices.',
      icon: <SiAndroid size={30} />
    },
    {
      title: 'Cross-Platform Apps',
      desc: 'Fluid, single-codebase iOS & Android apps engineered with Flutter and React Native.',
      icon: <LuLayers size={30} />
    },
    {
      title: 'Mobile UI/UX Design',
      desc: 'Intuitive touch interactions, thumb-friendly navigation, and pixel-perfect design systems.',
      icon: <LuPenTool size={30} />
    },
    {
      title: 'Backend & Cloud APIs',
      desc: 'High-concurrency microservices, GraphQL, WebSockets, and real-time database synchronizations.',
      icon: <LuCode size={30} />
    },
    {
      title: 'App Store Maintenance & ASO',
      desc: 'Continuous version upgrades, crash telemetry monitoring, OS compliance, and App Store ranking.',
      icon: <LuSettings size={30} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Discovery & Architecture', desc: 'We evaluate user journeys, API requirements, and target Qatar market demographics.', icon: <LuMessageSquare size={32} /> },
    { num: 2, title: 'UX Wireframes & Prototypes', desc: 'Clickable Figma prototypes with native mobile gestures and human interface guidelines.', icon: <LuClipboardPen size={32} /> },
    { num: 3, title: 'Mobile UI/UX Design', desc: 'Crafting visually stunning dark/light themes tailored for high-conversion engagement.', icon: <LuPenTool size={32} /> },
    { num: 4, title: 'Native & Hybrid Dev', desc: 'Writing clean, typed Swift, Kotlin, or Flutter code with modular architecture.', icon: <LuCode size={32} /> },
    { num: 5, title: 'Testing on Real Devices', desc: 'Automated test suites, network throttling simulations, and security penetration audits.', icon: <LuTestTube size={32} /> },
    { num: 6, title: 'Store Release & Support', desc: 'Guaranteed Apple App Store & Google Play review approval with ongoing SLA care.', icon: <LuRocket size={32} /> }
  ];

  const appTypes = [
    {
      title: "Native iOS Applications",
      desc: "Engineered specifically for the Apple ecosystem using Swift, SwiftUI, and Combine. Seamlessly integrates with Apple Pay, FaceID, CoreML, and widgets with 60fps performance.",
      icon: <SiApple size={28} />,
      tags: ["Swift", "SwiftUI", "Apple Pay", "FaceID", "App Store"]
    },
    {
      title: "Native Android Applications",
      desc: "Engineered with modern Kotlin, Jetpack Compose, and Coroutines. Built for the diverse Android smartphone landscape with background synchronization and Google Play compliance.",
      icon: <SiAndroid size={28} />,
      tags: ["Kotlin", "Jetpack Compose", "Google Pay", "Material You", "Google Play"]
    },
    {
      title: "Cross-Platform Flutter & React Native",
      desc: "Deliver near-native performance on both iOS and Android simultaneously from one unified codebase, cutting your development budget and time-to-market in half.",
      icon: <LuLayers size={28} />,
      tags: ["Flutter", "React Native", "Shared Codebase", "Fast Release", "Hot Reload"]
    },
    {
      title: "Enterprise Mobile Portals & B2B Apps",
      desc: "Custom operational apps built for field workforces, inventory scanners, Qatar logistics fleets, and B2B portals with role-based access and offline-first data caching.",
      icon: <LuSmartphone size={28} />,
      tags: ["Enterprise B2B", "Offline Cache", "ERP Sync", "Biometric Auth", "Secure Storage"]
    }
  ];

  const mobileFaqs = [
    {
      q: "How long does it take to develop a custom mobile app in Qatar?",
      a: "A production-grade MVP (Minimum Viable Product) typically takes between 6 to 10 weeks depending on complexity. Complex enterprise or multi-vendor platforms with real-time tracking, payment gateways, and backend portals usually take 12 to 16 weeks. We work in 2-week agile sprints with direct demo builds provided every Friday."
    },
    {
      q: "Should I choose Native (Swift/Kotlin) or Cross-Platform (Flutter/React Native)?",
      a: "If your app demands heavy hardware interaction (AR, complex 3D graphics, low-level Bluetooth), native Swift and Kotlin are optimal. However, for 90% of business, on-demand, e-commerce, and service booking apps, Flutter or React Native delivers 60fps native feel while cutting development cost and maintenance time nearly in half."
    },
    {
      q: "Do you guarantee approval on the Apple App Store and Google Play Store?",
      a: "Yes, 100%. WNCoders strictly complies with Apple Human Interface Guidelines and Google Play Developer Policies. We handle your entire developer account setup, testflight distribution, compliance questionnaires, privacy manifest declarations, and resolve any store review queries until live."
    },
    {
      q: "Can we integrate local Qatar payment gateways like QPay, CBQ, and Apple Pay?",
      a: "Absolutely. We have extensive experience integrating local payment providers including QPay (National ATM Switch), Commercial Bank of Qatar (CBQ), QNB, and Qatar Islamic Bank (QIB), alongside in-app one-click Apple Pay and Google Pay checkouts."
    },
    {
      q: "Who owns the source code and intellectual property (IP) after launch?",
      a: "You retain 100% full legal ownership of all source code, Figma design files, database schemas, and intellectual property upon project completion. There are zero vendor lock-ins or recurring licensing fees charged by WNCoders."
    }
  ];

  return (
    <div className="w-full bg-[#f8fafc] font-sans overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] pt-8 pb-8 md:pt-10 md:pb-10 px-6 sm:px-10 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 gap-8 lg:gap-12">
          
          <div className="w-full lg:w-1/2">
            
            <div className="inline-flex items-center px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-4 border border-[#00C265]/20 uppercase">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              Our Services
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight">
              App Development That <br className="hidden lg:block" />
              <span className="text-[#00C265]">Drives Results</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-8 max-w-xl">
              We build feature-rich, high-performance mobile applications that deliver seamless user experiences and help your business grow in Qatar and beyond.
            </p>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Get In Touch <LuArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Our Work <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[550px] lg:-mr-8 aspect-[4/3] lg:aspect-auto lg:h-[480px] flex items-center justify-center">
                <Image 
                  src="/mobile-app-development-services-wncoders.png" 
                  alt="App Development Graphic" 
                  fill
                  className="object-contain drop-shadow-[0_20px_50px_rgba(0,194,101,0.2)]"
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
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              What We Offer
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Custom <span className="text-[#00C265]">App Solutions</span> for Your Business
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {offerings.map((offer, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-none p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 text-center flex flex-col items-center group"
              >
                <div className="w-16 h-16 rounded-none bg-gray-50 flex items-center justify-center text-[#00C265] mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                  {offer.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-3 group-hover:text-[#00C265] transition-colors">{offer.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{offer.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2.5 TYPES OF MOBILE APPLICATIONS WE ENGINEER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuSmartphone size={14} />
              <span>NATIVE & HYBRID ARCHITECTURE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Mobile Applications We <span className="text-[#00C265]">Engineer</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              From intuitive consumer mobile apps to high-concurrency enterprise portals, we engineer for fluid performance and regional scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {appTypes.map((item, idx) => (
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
              Our App <span className="text-[#00C265]">Development</span> Process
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
                  {/* Icon Box */}
                  <div className="w-[84px] h-[84px] flex items-center justify-center text-gray-800 mb-6 bg-white rounded-2xl border-[1.5px] border-gray-100 shadow-[0_4px_16px_rgba(0,0,0,0.04)] transition-all duration-300 group-hover:-translate-y-1.5 group-hover:border-[#00C265]/50 group-hover:text-[#00C265] group-hover:shadow-[0_10px_25px_rgba(0,194,101,0.15)]">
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

      {/* 4. TECHNOLOGIES WE USE (Filtered for Mobile App Development) */}
      <TechStack category="app" />

      {/* 4.2 THE WNCODERS ADVANTAGE / COMPARISON */}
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
              See how our native mobile engineering approach outperforms traditional slow hybrid apps or offshore freelancers.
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
                    "Laggy webviews and WebView wrappers causing stuttery 30fps animations and battery drain",
                    "Frequent Apple App Store & Google Play rejections due to non-compliant code & policies",
                    "No physical Qatar headquarters — outsourced offshore with timezone & communication delays",
                    "Insecure local data storage without biometric encryption or OWASP Mobile protection",
                    "Vendor lock-in: hidden monthly charges to push routine bug fixes and maintenance"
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
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#00C265]/10 rounded-none pointer-events-none" />
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#00C265] block mb-2">The WNCoders Standard</span>
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Mobile Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "Silky 60fps native performance with Swift, Kotlin, or Flutter architecture",
                    "100% Guaranteed Apple App Store & Google Play approval with compliance verification",
                    "Direct in-person collaboration at our Doha HQ on B Ring Road with dedicated engineers",
                    "Bank-grade biometrics (FaceID/Fingerprint), encrypted SQLite/Realm, & OWASP compliance",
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

      {/* 4.5 MOBILE PERFORMANCE, SECURITY & QATAR COMPLIANCE STANDARDS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Mobile Performance & <span className="text-[#00C265]">Qatar Compliance</span> Standards
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every mobile app engineered by WNCoders adheres to strict regional security, speed, and local integration benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "60 FPS Native Fluidity",
                desc: "Jank-free native rendering, optimized thread management, and battery-saving background task schedulers.",
                badge: "60 FPS Guarantee"
              },
              {
                icon: <LuLock size={24} />,
                title: "Biometric & OWASP Security",
                desc: "FaceID and Fingerprint integration, end-to-end payload encryption, and compliance with OWASP Mobile Top 10.",
                badge: "OWASP Compliant"
              },
              {
                icon: <LuServer size={24} />,
                title: "Offline-First Sync Engine",
                desc: "Local embedded databases (Realm/SQLite) keeping your mobile app fully functional even with low or zero network.",
                badge: "Offline Ready"
              },
              {
                icon: <LuShoppingBag size={24} />,
                title: "Qatar In-App Payments",
                desc: "Native Apple Pay, Google Pay, QPay National Switch, CBQ, QNB, and Ooredoo / Vodafone billing integrations.",
                badge: "Apple Pay / QPay / CBQ"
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

      {/* 5. RECENT PROJECTS (Using Home Portfolio Component with App Filter) */}
      <Portfolio categoryFilter="App" roundedNone={true} />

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
                  Got Questions About <span className="text-[#00C265]">App Development</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our Swift/Kotlin/Flutter engineering, Doha in-person collaboration, Apple Pay & QPay integrations, and store launch guarantee.
                </p>
              </div>

              {/* Direct Support Card */}
              <div className="bg-[#040f1a] text-white p-7 sm:p-8 rounded-none border border-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.12)] relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#00C265]/10 rounded-none pointer-events-none" />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 relative shrink-0 overflow-hidden rounded-none border-2 border-[#00C265]">
                      <Image 
                        src="/wncoders-contact-support.png" 
                        alt="Mobile Tech Architect Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need Technical Guidance?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Senior Mobile Architect in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Not sure whether to build Native iOS/Android or Flutter? Reach out for a free architectural roadmap and budget breakdown.
                  </p>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a 
                      href="https://wa.me/97431175515" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-white px-5 py-3 rounded-none text-xs sm:text-sm font-bold transition-all shadow-md"
                    >
                      <FaWhatsapp size={16} /> WhatsApp Us
                    </a>
                    <button 
                      onClick={() => setIsModalOpen(true)}
                      className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/20 px-5 py-3 rounded-none text-xs sm:text-sm font-bold transition-all"
                    >
                      Free App Consultation <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {mobileFaqs.map((faq, index) => {
                const isOpen = openFaq === index;
                return (
                  <div 
                    key={index} 
                    className="border border-gray-100 bg-[#fbfdfc] rounded-none shadow-[0_2px_12px_rgba(0,0,0,0.03)] hover:border-gray-200 transition-all duration-200 overflow-hidden"
                  >
                    <button
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                      className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 group focus:outline-none"
                    >
                      <span className={`font-bold text-[15px] sm:text-[16px] transition-colors ${isOpen ? 'text-[#00C265]' : 'text-gray-900 group-hover:text-[#00C265]'}`}>
                        {faq.q}
                      </span>
                      <div className={`w-8 h-8 rounded-none flex items-center justify-center shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-[#00C265] text-white' : 'bg-gray-100 text-gray-500 group-hover:bg-[#00C265]/10 group-hover:text-[#00C265]'}`}>
                        <LuChevronDown size={18} />
                      </div>
                    </button>
                    {isOpen && (
                      <div className="px-6 sm:px-8 pb-6 pt-1 text-gray-600 text-[14px] sm:text-[14.5px] leading-relaxed border-t border-gray-100/80 animate-in fade-in duration-200">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>
      </section>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
}
