"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuPenTool,
  LuLayoutTemplate,
  LuSmartphone,
  LuMousePointer2,
  LuPalette,
  LuUsers,
  LuSearch,
  LuLayoutDashboard,
  LuMonitorPlay,
  LuTestTubeDiagonal,
  LuArrowRight,
  LuCircleCheck,
  LuCheck,
  LuX,
  LuChevronDown,
  LuSparkles,
  LuLayers,
  LuShieldCheck,
  LuZap,
  LuLock,
  LuCircleHelp,
  LuBoxes,
  LuCompass,
  LuSmile,
  LuComponent
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../../components/DemoModal';
import Portfolio from '../../../components/Portfolio';
import TechStack from '../../../components/TechStack';

export default function UiUxDesign() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const offerings = [
    {
      title: 'User Research & Personas',
      desc: 'Qualitative user interviews, empathy mapping, and behavioral analytics tailored to regional GCC audiences.',
      icon: <LuUsers size={30} />
    },
    {
      title: 'Wireframing & Flowcharts',
      desc: 'Rapid low-to-high fidelity wireframes establishing logical user flows and frictionless conversion funnels.',
      icon: <LuLayoutTemplate size={30} />
    },
    {
      title: 'Mobile App UI/UX Design',
      desc: 'Ergonomic, thumb-friendly iOS Human Interface & Material Design systems with delightful micro-interactions.',
      icon: <LuSmartphone size={30} />
    },
    {
      title: 'Enterprise SaaS Dashboards',
      desc: 'High-density data visualization, complex analytical tables, and modular dashboard widgets in light & dark modes.',
      icon: <LuLayoutDashboard size={30} />
    },
    {
      title: 'Scalable Design Systems',
      desc: 'Atomic design tokens, reusable Figma component libraries, and synchronized developer documentation.',
      icon: <LuComponent size={30} />
    },
    {
      title: 'Usability Testing & CRO',
      desc: 'Live user testing sessions, heatmap analysis, and heuristic audits to maximize product engagement and revenue.',
      icon: <LuTestTubeDiagonal size={30} />
    }
  ];

  const processSteps = [
    { num: 1, title: 'Research & Discovery', desc: 'Deep dive into user pain points, competitor benchmarks, and Qatar market opportunities.', icon: <LuSearch size={32} /> },
    { num: 2, title: 'Information Architecture', desc: 'Structuring sitemaps, data relationships, and intuitive navigation hierarchies.', icon: <LuCompass size={32} /> },
    { num: 3, title: 'Wireframing & Flows', desc: 'Crafting clickable blueprints to test interaction flows before touching visual aesthetics.', icon: <LuLayoutDashboard size={32} /> },
    { num: 4, title: 'Visual UI & Typography', desc: 'Pixel-perfect typography, color psychology, dark/light themes, and custom iconography.', icon: <LuPenTool size={32} /> },
    { num: 5, title: 'Interactive Prototypes', desc: 'High-fidelity Figma prototypes simulating real production application behavior.', icon: <LuMonitorPlay size={32} /> },
    { num: 6, title: 'User Testing & Handoff', desc: 'Validation against usability heuristics and seamless token-based dev handoff.', icon: <LuTestTubeDiagonal size={32} /> }
  ];

  const designDisciplines = [
    {
      title: "Enterprise SaaS & Dashboards",
      desc: "Designed for high cognitive clarity. We organize complex financial, logistics, and operational datasets into clean, modular grids with customizable widgets.",
      icon: <LuLayoutDashboard size={28} />,
      tags: ["SaaS UI", "Data Visualization", "Dark/Light Modes", "Design Tokens", "Figma"]
    },
    {
      title: "Consumer Mobile Applications",
      desc: "Native iOS and Android interfaces crafted with thumb-friendly touch targets, smooth tactile transitions, and immersive onboarding sequences.",
      icon: <LuSmartphone size={28} />,
      tags: ["iOS Guidelines", "Material You", "Micro-Interactions", "Mobile UX", "Haptics"]
    },
    {
      title: "E-Commerce & High-Conversion Funnels",
      desc: "Eliminate cart abandonment with simplified multi-step checkout funnels, optimized product cards, and localized Qatar payment flows (Apple Pay, QPay).",
      icon: <LuBoxes size={28} />,
      tags: ["Checkout UX", "Conversion Rate", "Mobile Shopping", "Apple Pay", "Catalog UI"]
    },
    {
      title: "Design Systems & Component Libraries",
      desc: "Future-proof your software with comprehensive Figma UI kits built with autolayout 5.0, variables, accessibility states, and code-ready tokens.",
      icon: <LuComponent size={28} />,
      tags: ["Atomic Design", "Figma Variables", "Component Library", "Style Guides", "Dev Handoff"]
    }
  ];

  const uiuxFaqs = [
    {
      q: "Do you design bilingual Arabic (RTL) and English (LTR) user interfaces?",
      a: "Yes, definitely. We specialize in seamless bilingual digital products across Qatar and the GCC. We meticulously design flipped Right-to-Left (RTL) layouts with balanced Arabic typography (such as IBM Plex Arabic or Cairo) that harmonizes perfectly with English interfaces."
    },
    {
      q: "What design software and tools does your product design team use?",
      a: "Our core tool is Figma, utilizing modern auto-layout, nested component variables, and interactive smart animations. We also use FigJam for collaborative client workshops, Principle/After Effects for custom micro-animations, and Maze/Hotjar for usability testing."
    },
    {
      q: "How does the design handoff to software development engineers work?",
      a: "We provide 100% developer-ready Figma files with organized Dev Mode annotations, spacing tokens, responsive constraints, color palettes, and interactive prototypes. Our designers work directly alongside our engineers to ensure zero visual discrepancy in production."
    },
    {
      q: "Can you perform a UX audit and redesign our existing web platform or mobile app?",
      a: "Yes. We start by auditing your current platform's analytics, bounce rates, and user drop-off points against Nielsen Norman usability heuristics. We then create an actionable redesign strategy that modernizes your UI while significantly lifting conversions."
    },
    {
      q: "Do we get full legal ownership of all Figma source files and design assets?",
      a: "Yes, 100%. Upon final project delivery, all raw Figma project files, component libraries, typography guides, custom icons, and vector illustrations become your exclusive intellectual property with zero recurring licensing fees."
    }
  ];

  return (
    <div className="w-full bg-[#f8fafc] font-sans overflow-x-hidden">

      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] pt-12 pb-10 md:pt-14 md:pb-12 px-6 sm:px-10 relative overflow-hidden">
        <div className="max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 gap-8 lg:gap-12">
          
          <div className="w-full lg:w-1/2">
            
            <div className="inline-flex items-center px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-5 border border-[#00C265]/20 uppercase">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265] mr-2"></span>
              UI/UX Design Services
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight">
              Designing Experiences <br className="hidden lg:block" />
              People <span className="text-[#00C265]">Love.</span>
            </h1>
            
            <p className="text-gray-400 text-base md:text-lg leading-relaxed mb-6 max-w-xl">
              We craft intuitive, high-converting digital product experiences, interactive design systems, and thumb-friendly mobile interfaces for leading brands across Qatar and the GCC.
            </p>
            
            {/* Features Checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> User-Centered & Research-Driven
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Pixel-Perfect Figma Systems
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Bilingual Arabic & English (RTL/LTR)
              </div>
              <div className="flex items-center text-white text-sm font-medium">
                <LuCircleCheck className="text-[#00C265] mr-2 shrink-0" size={18} /> Higher Conversions & Retention
              </div>
            </div>
            
            <div className="flex flex-wrap items-center gap-4">
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-all duration-300 flex items-center shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Start Your Design Project <LuArrowRight className="ml-2" />
              </button>
              <button 
                onClick={() => setIsModalOpen(true)} 
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                View Our Portfolio <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" />
              </button>
            </div>
          </div>

          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-8 lg:mt-0">
             {/* Image Graphic on Right */}
             <div className="relative w-full max-w-[550px] lg:-mr-8 aspect-[4/3] lg:aspect-auto lg:h-[480px] flex items-center justify-center">
                <Image 
                  src="/ui-ux-design-services-wncoders.png" 
                  alt="UI/UX Design Graphic" 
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
              Our UI/UX <span className="text-[#00C265]">Design Services</span>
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

      {/* 2.5 DESIGN DISCIPLINES WE MASTER */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuPalette size={14} />
              <span>CRAFTED FOR HUMAN ENGAGEMENT</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Design Disciplines We <span className="text-[#00C265]">Master</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              From enterprise SaaS dashboards to mobile app micro-interactions, we engineer pixel-perfect experiences that convert.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {designDisciplines.map((item, idx) => (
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
              Our UI/UX <span className="text-[#00C265]">Design Process</span>
            </h2>
          </div>

          {/* Desktop Stepper */}
          <div className="hidden lg:block relative mt-8">
            <div className="absolute top-[16px] left-[8%] right-[8%] border-t-2 border-dotted border-[#00C265]/40"></div>
            
            <div className="grid grid-cols-6 relative z-10 divide-x divide-gray-100">
              {processSteps.map((step) => (
                <div key={step.num} className="flex flex-col items-center text-center group px-4">
                  <div className="w-8 h-8 rounded-full bg-[#00C265] flex items-center justify-center text-white font-bold text-[13px] mb-8 relative z-10 shadow-sm ring-4 ring-white">
                    {step.num}
                  </div>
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

      {/* 4. TECHNOLOGIES & TOOLS (Filtered for UI/UX Design) */}
      <TechStack category="ui-ux" />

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
              See how our research-backed product design outperforms generic freelance templates or unoptimized graphics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Method */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Generic Graphic Designers</h3>
                <ul className="space-y-4">
                  {[
                    "Unusable Photoshop mockups with zero responsive auto-layout or mobile testing",
                    "No user research or empathy testing, creating products that confuse users and harm sales",
                    "Disorganized layers and random hex colors resulting in nightmare developer handoffs",
                    "No Arabic RTL layout support, causing awkward alignment breaks for Qatar users",
                    "Vendor lock-in: hidden fees to export raw Figma files or design tokens"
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
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Product Design</h3>
                <ul className="space-y-4">
                  {[
                    "100% Production-ready Figma component systems with autolayout and design tokens",
                    "In-depth qualitative user research and empirical conversion funnel optimization",
                    "Seamless Dev Mode annotations and token export eliminating developer friction",
                    "Native Arabic (RTL) & English (LTR) layout balance engineered for GCC audiences",
                    "100% full source Figma files, assets, and intellectual property ownership"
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

      {/* 4.5 DESIGN EXCELLENCE & USABILITY STANDARDS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Design Excellence & <span className="text-[#00C265]">Qatar Compliance</span> Standards
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every digital interface designed by WNCoders adheres to strict international accessibility, usability heuristics, and regional benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "WCAG 2.1 AA Accessibility",
                desc: "High-contrast ratios, intuitive focus indicators, and screen-reader accessibility for universal usability.",
                badge: "WCAG Compliant"
              },
              {
                icon: <LuLock size={24} />,
                title: "Bilingual RTL & LTR Ready",
                desc: "Flawless Arabic typography pairing with mirror-aligned layouts designed specifically for Qatar and GCC users.",
                badge: "Arabic / English"
              },
              {
                icon: <LuComponent size={24} />,
                title: "Figma Variables & Tokens",
                desc: "Structured spacing, typography scales, and color variables ensuring 100% pixel-perfect engineering handoff.",
                badge: "Dev Ready"
              },
              {
                icon: <LuSmile size={24} />,
                title: "Conversion-Rate Focused",
                desc: "Designed using Nielsen Norman heuristics to eliminate user friction, lift engagement, and maximize checkouts.",
                badge: "CRO Optimized"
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

      {/* 5. RECENT PROJECTS */}
      <Portfolio categoryFilter="UI" roundedNone={true} />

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
                  Got Questions About <span className="text-[#00C265]">UI/UX Design</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our Figma systems, bilingual Arabic/English layouts, design sprints, and developer handoff.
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
                        alt="Product Design Lead Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need a Design Critique?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Senior Product Designer in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Have an existing app or a new idea? Book a free 30-minute design audit and interactive Figma consultation.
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
                      Free UI/UX Design Audit <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {uiuxFaqs.map((faq, index) => {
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
