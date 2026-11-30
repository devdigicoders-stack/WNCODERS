"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LuArrowRight, 
  LuCheck, 
  LuUsers, 
  LuCode, 
  LuSmartphone, 
  LuCloud, 
  LuPenTool, 
  LuMegaphone, 
  LuServer, 
  LuDatabase,
  LuCircleCheck,
  LuShieldCheck,
  LuZap,
  LuChevronDown,
  LuSparkles,
  LuCircleHelp,
  LuMapPin,
  LuAward,
  LuActivity,
  LuTrendingUp,
  LuFileText,
  LuBuilding2,
  LuMicroscope,
  LuUserCog,
  LuLayers,
  LuX
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import DemoModal from '../../components/DemoModal';
import Portfolio from '../../components/Portfolio';
import TechStack from '../../components/TechStack';

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const stats = [
    { num: "100+", text: "Enterprise Projects" },
    { num: "50+", text: "GCC Corporate Clients" },
    { num: "99.9%", text: "Uptime SLA Guarantee" },
    { num: "100%", text: "In-House Doha Team" }
  ];

  const coreServices = [
    { 
      title: 'Web Application Development', 
      href: '/services/web-development', 
      badge: 'Full-Stack Next.js 15',
      desc: 'Handcrafted, high-converting web applications with sub-second page delivery, SEO dominance, and headless API architecture.', 
      icon: <LuCode size={26} />, 
      features: ['Next.js 15 & TypeScript', 'Enterprise E-Commerce', 'B2B Client Portals', 'Sub-Second PageSpeed (95+)'] 
    },
    { 
      title: 'Mobile App Development', 
      href: '/services/app-development', 
      badge: 'iOS, Android & Flutter',
      desc: 'High-performance native and cross-platform mobile apps engineered for 60fps fluidity with Qatar payment gateway integration.', 
      icon: <LuSmartphone size={26} />, 
      features: ['Native Swift & Kotlin', 'Fluid Cross-Platform Flutter', 'QPay & Apple Pay In-App', 'App Store Approval Guarantee'] 
    },
    { 
      title: 'Cloud & DevOps Solutions', 
      href: '/services/cloud-devops', 
      badge: 'AWS & Azure Qatar',
      desc: 'Modernize your enterprise infrastructure with automated GitOps CI/CD pipelines, Kubernetes, and GCC data sovereignty.', 
      icon: <LuCloud size={26} />, 
      features: ['Terraform IaC Automation', 'Docker & Kubernetes (EKS/AKS)', 'Zero-Downtime Blue/Green CI/CD', '24/7 SRE Monitoring SLA'] 
    },
    { 
      title: 'UI/UX Design & Prototyping', 
      href: '/services/ui-ux-design', 
      badge: 'Figma Systems & RTL',
      desc: 'Intuitive user research, clickable Figma design tokens, and bilingual Arabic (RTL) & English interfaces that maximize conversions.', 
      icon: <LuPenTool size={26} />, 
      features: ['WCAG 2.1 AA Accessibility', 'Bilingual Arabic & English UI', 'Interactive Figma Prototypes', '100% Dev-Ready Tokens'] 
    },
    { 
      title: 'Digital Marketing & SEO', 
      href: '/services/digital-marketing', 
      badge: 'Google & Meta Partner',
      desc: 'Data-driven technical SEO, certified Google Ads management, and paid social funnels delivering high-intent buyer leads.', 
      icon: <LuMegaphone size={26} />, 
      features: ['Google Qatar SEO Dominance', 'High-ROAS Paid Ad Campaigns', 'Server-Side GA4 Telemetry', 'Strict CPA & Lead Tracking'] 
    },
    { 
      title: 'Database & API Integration', 
      href: '/services/database-api-integration', 
      badge: 'High-Throughput Clusters',
      desc: 'Connect disparate software systems, eliminate operational silos, and build low-latency REST and GraphQL microservice pipelines.', 
      icon: <LuDatabase size={26} />, 
      features: ['PostgreSQL & MongoDB Clusters', 'Sub-5ms Redis Caching', 'QPay / CBQ / QNB Banking APIs', 'Apache Kafka Event Streams'] 
    },
  ];

  const enterpriseSolutions = [
    {
      icon: <LuUsers size={26} />,
      title: "HRMS & Payroll Portal",
      subtitle: "Qatar WPS Compliant",
      desc: "Automate workforce attendance, leave approvals, end-of-service gratuity, and automated Qatar WPS salary file generation.",
      tags: ["Qatar WPS", "Biometric Sync", "Self-Service", "Payroll Automation"]
    },
    {
      icon: <LuUserCog size={26} />,
      title: "Custom CRM Systems",
      subtitle: "Enterprise Lead Automation",
      desc: "Accelerate deal velocity with custom sales pipelines, automated WhatsApp lead sync, and multi-channel support ticketing.",
      tags: ["Lead Scoring", "WhatsApp API", "Sales Pipeline", "Email Drips"]
    },
    {
      icon: <LuTrendingUp size={26} />,
      title: "Enterprise ERP Suites",
      subtitle: "Operations & Supply Chain",
      desc: "End-to-end operational visibility connecting procurement, warehouse inventory, logistics tracking, and financial ledgers.",
      tags: ["Multi-Warehouse", "Supply Chain", "Real-Time Ledger", "Role-Based ACL"]
    },
    {
      icon: <LuFileText size={26} />,
      title: "Smart Billing & POS",
      subtitle: "Electronic Invoicing",
      desc: "Point-of-sale and invoicing software featuring barcode scanning, thermal receipt generation, and automated tax reporting.",
      tags: ["E-Invoicing", "Thermal Printing", "Inventory Sync", "Offline Mode"]
    },
    {
      icon: <LuBuilding2 size={26} />,
      title: "Hospital & Clinic EMR",
      subtitle: "Healthcare Management",
      desc: "Streamlined patient appointments, electronic medical records (EMR), doctor scheduling, and insurance claim workflows.",
      tags: ["Doctor Schedules", "EMR Records", "Pharmacy Billing", "Patient Portal"]
    },
    {
      icon: <LuMicroscope size={26} />,
      title: "Diagnostic Lab Software",
      subtitle: "Sample & Report Automation",
      desc: "Track patient pathology samples, automate test result calculation, and deliver instant PDF reports directly via WhatsApp and SMS.",
      tags: ["Barcode Tracking", "Automated PDF", "SMS / WhatsApp", "QC Analytics"]
    }
  ];

  const servicesFaqs = [
    {
      q: "Which technology service is best suited for our organization's current goals?",
      a: "If you need a public-facing digital storefront or corporate presence, our Web Development team builds sub-second Next.js platforms. If your customer base is mobile-first, App Development (Swift/Flutter) delivers 60fps engagement. For internal efficiency, our Custom Solutions (HRMS, CRM, ERP) streamline business workflows. We provide a free architectural discovery session to determine the optimal roadmap."
    },
    {
      q: "Can we hire WNCoders for specific project milestones or do you only take end-to-end projects?",
      a: "We offer both models flexibly. We can engineer your entire digital solution from initial UI/UX discovery to cloud launch, or integrate into your existing internal team to tackle specialized milestones such as QPay payment gateway integration, database optimization, or cloud migration."
    },
    {
      q: "Can we meet your software engineering team in-person in Doha?",
      a: "Yes, absolutely! WNCoders is headquartered in Central Complex, B Ring Road, Doha. We welcome our clients for in-person sprint reviews, technical workshops, and direct face-to-face requirements discovery."
    },
    {
      q: "How do you guarantee data security and compliance with Qatar regulations?",
      a: "All software and cloud architectures engineered by WNCoders adhere strictly to Qatar National Cyber Security Agency (NCSA) standards and GCC data privacy guidelines. We deploy on certified local Qatar cloud zones (Microsoft Azure Qatar / Google Cloud Doha) with AES-256 encryption at rest."
    },
    {
      q: "Who owns the intellectual property (IP) and source code upon project completion?",
      a: "You retain 100% full, unencumbered legal ownership of all source code, database architectures, Figma UI kits, and creative assets upon completion. There are zero recurring vendor lock-in fees or proprietary royalties."
    }
  ];

  return (
    <main className="flex flex-col flex-1 bg-[#f8f9fa] font-sans min-h-screen overflow-x-hidden">
      
      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] text-white relative overflow-hidden pt-12 pb-10 md:pt-14 md:pb-12 px-6 sm:px-10">
        {/* Subtle Background Glows */}
        <div className="absolute top-[20%] left-[-10%] w-[500px] h-[500px] bg-[#00C265]/10 rounded-none blur-[150px] pointer-events-none" />
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-[#00C265]/5 rounded-none blur-[150px] pointer-events-none" />
        
        {/* Container */}
        <div className="w-full max-w-[1400px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-14 z-10 relative">
          
          {/* Left Content Area */}
          <div className="w-full lg:w-[55%] flex flex-col items-start text-left">
            
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] text-xs font-bold tracking-widest uppercase mb-5">
              <span className="w-1.5 h-1.5 rounded-none bg-[#00C265]" />
              <span>ENTERPRISE IT SERVICES IN QATAR</span>
            </div>
            
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-extrabold leading-[1.15] tracking-tight text-white mb-4">
              Software Development & <br className="hidden md:block" />
              IT Engineering for <span className="text-[#00C265]">Modern Enterprises</span>
            </h1>
            
            {/* Subheading */}
            <p className="text-gray-400 text-[15px] sm:text-[17px] leading-[1.65] max-w-2xl mb-8">
              We engineer custom web applications, native mobile apps, cloud infrastructure, and intelligent business software tailored to the rigorous speed, security, and compliance standards of Qatar and the GCC.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Link 
                href="#services-list" 
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#00C265] hover:bg-[#00a355] text-white rounded-none text-sm font-bold transition-all shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
              >
                Explore All Services <LuArrowRight size={16} />
              </Link>
              
              <button 
                onClick={() => setIsModalOpen(true)}
                className="border border-gray-700 hover:border-[#00C265] text-white px-8 py-3.5 rounded-none text-sm font-bold transition-colors flex items-center group"
              >
                Free Architecture Audit <LuArrowRight className="ml-2 text-gray-400 group-hover:text-[#00C265] transition-colors" size={16} />
              </button>
            </div>
            
            {/* Bottom Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 border-t border-gray-800/80 pt-6 w-full">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col border-l border-[#00C265]/30 pl-3">
                  <span className="text-white text-xl sm:text-2xl font-extrabold leading-none mb-1 text-[#00C265]">
                    {stat.num}
                  </span>
                  <span className="text-gray-400 text-xs font-medium leading-tight">
                    {stat.text}
                  </span>
                </div>
              ))}
            </div>
            
          </div>

          {/* Right Image Area */}
          <div className="w-full lg:w-[45%] flex justify-center lg:justify-end relative mt-4 lg:mt-0">
            <div className="relative w-full max-w-[550px] aspect-[4/3] lg:aspect-auto lg:h-[460px] flex items-center justify-center">
              <Image 
                src="/wncoders-comprehensive-it-services-dashboard.png" 
                alt="WNCoders Comprehensive IT Services"
                fill
                className="object-contain drop-shadow-[0_20px_50px_rgba(0,194,101,0.2)]"
                priority
              />
            </div>
          </div>

        </div>
        
        {/* Subtle grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
      </section>

      {/* 2. COMPREHENSIVE IT SERVICES GRID */}
      <section className="bg-white pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 border-b border-gray-100" id="services-list">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuLayers size={14} />
              <span>ENGINEERED FOR SCALE</span>
            </div>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight mb-3">
              Comprehensive <span className="text-[#00C265]">IT Services</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              We provide end-to-end technology execution to help your business innovate, automate, and dominate the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {coreServices.map((service, index) => (
              <div 
                key={index} 
                className="bg-white rounded-none p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] border border-gray-100 hover:border-[#00C265]/50 hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                      {service.icon}
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C265] bg-[#00C265]/5 px-2.5 py-1 rounded-none border border-[#00C265]/10">
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="text-[#040f1a] text-xl font-bold mb-3 group-hover:text-[#00C265] transition-colors">
                    {service.title}
                  </h3>
                  
                  <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                    {service.desc}
                  </p>

                  <ul className="space-y-2.5 mb-8 pt-4 border-t border-gray-100">
                    {service.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-center gap-2.5 text-[13px] text-gray-700 font-medium">
                        <div className="w-4 h-4 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center shrink-0">
                          <LuCheck size={12} strokeWidth={3} />
                        </div>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Link 
                  href={service.href} 
                  className="inline-flex items-center justify-between w-full pt-4 border-t border-gray-100 text-gray-900 group-hover:text-[#00C265] font-bold text-sm transition-colors"
                >
                  <span>Explore Service</span>
                  <LuArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. INDUSTRY SOFTWARE SOLUTIONS (Enterprise SaaS & Portals) */}
      <section className="bg-[#fbfdfc] pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 border-b border-gray-100" id="solutions">
        <div className="max-w-[1400px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuBuilding2 size={14} />
              <span>CUSTOM ENTERPRISE SOFTWARE</span>
            </div>
            <h2 className="text-[#040f1a] text-2xl sm:text-3xl lg:text-[34px] font-bold leading-tight mb-3">
              Specialized Business <span className="text-[#00C265]">Software Solutions</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Tailored software architectures designed to automate operations, manage resources, and eliminate manual bottlenecks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {enterpriseSolutions.map((solution, idx) => (
              <div 
                key={idx} 
                className="bg-white rounded-none p-8 border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_40px_rgba(0,0,0,0.12)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-13 h-13 rounded-none bg-[#00C265]/10 text-[#00C265] flex items-center justify-center mb-6 group-hover:bg-[#00C265] group-hover:text-white transition-all duration-300 shadow-sm">
                    {solution.icon}
                  </div>
                  
                  <h3 className="text-[#040f1a] font-bold text-xl mb-1 group-hover:text-[#00C265] transition-colors">
                    {solution.title}
                  </h3>
                  
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#00C265] block mb-3">
                    {solution.subtitle}
                  </span>

                  <p className="text-gray-500 text-[13.5px] leading-relaxed mb-6">
                    {solution.desc}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100 mb-6">
                    {solution.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[11px] font-semibold text-gray-600 bg-gray-50 px-2.5 py-1 rounded-none border border-gray-100">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="inline-flex items-center gap-2 text-gray-900 group-hover:text-[#00C265] font-bold text-sm transition-colors"
                  >
                    <span>Request Live Demo</span>
                    <LuArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Value Ribbon */}
          <div className="w-full bg-[#040f1a] rounded-none p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 border border-gray-800 shadow-[0_10px_35px_rgba(0,0,0,0.1)]">
            {[
              { icon: <LuShieldCheck size={22} />, title: "Bank-Grade Encryption", desc: "AES-256 data protection at rest and in-transit" },
              { icon: <LuAward size={22} />, title: "Agile 2-Week Sprints", desc: "Rapid deployment with clickable weekly demo builds" },
              { icon: <LuZap size={22} />, title: "Qatar Cloud Ready", desc: "Hosted in Microsoft Azure Qatar & Google Cloud Doha" },
              { icon: <LuUsers size={22} />, title: "Dedicated SLA Support", desc: "Direct Qatar engineer access with guaranteed response" },
            ].map((ribbon, rIdx) => (
              <div key={rIdx} className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-none bg-[#00C265]/10 border border-[#00C265]/20 text-[#00C265] flex items-center justify-center shrink-0">
                  {ribbon.icon}
                </div>
                <div>
                  <h4 className="text-white font-bold text-sm mb-1">{ribbon.title}</h4>
                  <p className="text-gray-400 text-xs leading-relaxed">{ribbon.desc}</p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. TECHNICAL SKILLS & MODERN TECH STACK */}
      <TechStack category="default" />

      {/* 5. THE WNCODERS ADVANTAGE / COMPARISON */}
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
              See how our physical Doha presence and enterprise engineering rigor outperform slow offshore agencies.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            
            {/* Left Card: Typical Agency */}
            <div className="p-8 sm:p-10 rounded-none bg-gray-50/70 border border-gray-200 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-red-500 block mb-2">Traditional Method</span>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Offshore & Freelance Agencies</h3>
                <ul className="space-y-4">
                  {[
                    "Bloated WordPress/PHP templates that crash during seasonal Qatar marketing peaks",
                    "No local office in Qatar — outsourced offshore with communication and timezone friction",
                    "Slow load speeds (>4s) causing customer bounce and poor Google Qatar rankings",
                    "Offshore data pipelines violating Qatar National Cyber Security Agency laws",
                    "Hidden recurring maintenance fees and withheld source code licensing"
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
                <h3 className="text-2xl font-bold text-white mb-6">WNCoders Software Engineering</h3>
                <ul className="space-y-4">
                  {[
                    "Handcrafted Next.js 15, Swift, Kotlin, and Flutter architecture with typed scalability",
                    "Physical Doha HQ on B Ring Road with direct in-person engineering collaboration",
                    "Sub-second page speeds (<1s) delivering 95+ PageSpeed & Core Web Vitals",
                    "Certified Qatar Region data hosting (Azure Qatar / Google Cloud Doha) strictly compliant",
                    "100% full source code, intellectual property ownership, and zero monthly lock-in penalties"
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

      {/* 6. QATAR ENTERPRISE BENCHMARKS */}
      <section className="pt-12 sm:pt-14 pb-14 sm:pb-16 px-6 sm:px-10 bg-[#fbfdfc] border-t border-gray-100">
        <div className="max-w-[1360px] mx-auto">
          
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-none bg-[#00C265]/10 text-[#00C265] text-xs font-bold tracking-wider mb-3 border border-[#00C265]/20 uppercase">
              <LuShieldCheck size={14} />
              <span>BUILT FOR SCALE</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-gray-900 leading-tight mb-3">
              Enterprise Engineering & <span className="text-[#00C265]">Qatar Standards</span>
            </h2>
            <p className="text-gray-500 text-[14.5px] sm:text-[15.5px] leading-relaxed">
              Every digital solution engineered by WNCoders adheres to strict regional security, speed, and local integration benchmarks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-7">
            {[
              {
                icon: <LuZap size={24} />,
                title: "99.99% Uptime & Low Latency",
                desc: "Edge-cached CDN delivery, automated serverless autoscaling, and sub-second load times across Qatar networks.",
                badge: "High Availability"
              },
              {
                icon: <LuShieldCheck size={24} />,
                title: "Bank-Grade Cyber Resilience",
                desc: "OWASP Top 10 compliance, automated DDoS protection, AES-256 database encryption, and regular penetration audits.",
                badge: "OWASP Compliant"
              },
              {
                icon: <LuServer size={24} />,
                title: "GCC Cloud Data Sovereignty",
                desc: "Certified in-country cloud data residency within Microsoft Azure Qatar Region and Google Cloud Doha.",
                badge: "Qatar Data Hosted"
              },
              {
                icon: <LuMapPin size={24} />,
                title: "Direct Doha HQ Presence",
                desc: "Registered headquarters in Central Complex, B Ring Road. Direct face-to-face sprint reviews with dedicated engineers.",
                badge: "Doha-Based Team"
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

      {/* 7. RECENT PROJECTS SHOWCASE */}
      <Portfolio roundedNone={true} />

      {/* 8. 2-COLUMN SERVICES FAQ & SUPPORT */}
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
                  Got Questions About <span className="text-[#00C265]">IT Services</span> in Qatar?
                </h2>
                <p className="text-gray-600 text-[14.5px] sm:text-[15.5px] leading-relaxed mb-8">
                  Everything you need to know about our Next.js engineering, Doha in-person collaboration, cloud hosting, and IP ownership.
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
                        alt="Senior Technology Architect Support" 
                        fill 
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-white">Need Technical Guidance?</h4>
                      <p className="text-gray-400 text-xs">Speak directly with a Senior Technology Architect in Doha</p>
                    </div>
                  </div>

                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    Not sure which stack or architecture fits your business roadmap? Contact our Doha headquarters for a free estimate and discovery call.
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
                      Free Architecture Consultation <LuArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Interactive Accordion FAQs */}
            <div className="lg:col-span-7 space-y-4">
              {servicesFaqs.map((faq, index) => {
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
    </main>
  );
}
