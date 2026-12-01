"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { 
  LuUsers, LuRocket, LuHeart, 
  LuMail, LuPhone, 
  LuArrowRight, LuCode, LuShieldCheck, LuCpu, 
  LuZap, LuLayers, LuTerminal, LuCircleCheck, 
  LuBriefcase, LuHeartHandshake, LuSparkles
} from 'react-icons/lu';
import { FaFacebookF, FaWhatsapp } from 'react-icons/fa';
import CTA from '@/components/CTA';

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const getTeamImageUrl = (url?: string) => {
    if (!url) return "/wncoders-expert-development-team.png";
    const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';
    const uploadsMatch = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
    if (uploadsMatch) {
      return `${backendUrl}${uploadsMatch[1]}`;
    }
    if (url.startsWith('http')) return url;
    if (url.startsWith('/')) return url;
    return `${backendUrl}/uploads/${url}`;
  };

  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
        const res = await fetch(`${apiUrl}/team-members`);
        const data = await res.json();
        if (Array.isArray(data)) {
          setTeamMembers(data.filter((m: any) => m.status === 'Active').reverse());
        } else if (data.data && Array.isArray(data.data)) {
           setTeamMembers(data.data.filter((m: any) => m.status === 'Active').reverse());
        }
      } catch (error) {
        console.error("Failed to fetch team members:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);


  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. HERO SECTION */}
      <section className="w-full bg-[#040f1a] pt-12 pb-14 md:py-16 px-6 sm:px-8 relative overflow-hidden">
        {/* Background Subtle Gradient/Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#00C265] rounded-full opacity-[0.05] blur-[120px] pointer-events-none"></div>

        <div className="max-w-[1480px] mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                  OUR TEAM
                </span>
                <div className="flex gap-[2px]">
                   <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                   <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                </div>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-white mb-4 leading-tight max-w-2xl">
                Meet the Dedicated Engineers Behind <br className="hidden md:block" />
                <span className="text-[#00C265]">Your Digital Success in Qatar</span>
              </h1>
              
              <p className="text-gray-400 text-[15px] sm:text-[16px] leading-relaxed mb-8 max-w-xl">
                We are senior developers, solutions architects, and designers dedicated to building resilient enterprise software, cloud systems, and high-performance mobile apps across Doha and the GCC.
              </p>

              {/* Stats Row */}
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-2">
                <div className="flex items-center gap-3 border border-gray-800 px-4 py-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuUsers size={18} />
                  </div>
                  <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="text-white font-bold text-lg lg:text-xl leading-none">50+</span>
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Engineers</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border border-gray-800 px-4 py-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuRocket size={18} />
                  </div>
                  <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="text-white font-bold text-lg lg:text-xl leading-none">250+</span>
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Projects</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 border border-gray-800 px-4 py-3 bg-white/5">
                  <div className="w-8 h-8 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] shrink-0">
                    <LuHeart size={18} />
                  </div>
                  <div className="flex items-baseline gap-1.5 whitespace-nowrap">
                    <span className="text-white font-bold text-lg lg:text-xl leading-none">100%</span>
                    <span className="text-gray-400 text-xs font-medium uppercase tracking-wider">Satisfaction</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative w-full flex justify-center items-center h-[280px] lg:h-[400px]">
               <Image 
                 src="/wncoders-expert-development-team.png" 
                 alt="WNCoders Expert Development Team" 
                 fill
                 className="object-contain"
                 priority
                 unoptimized
               />
            </div>
            
          </div>
        </div>
      </section>

      {/* 2. LEADERSHIP TEAM SECTION */}
      <section className="w-full pt-16 sm:pt-20 pb-16 sm:pb-20 bg-white">
        <div className="max-w-[1480px] mx-auto px-6 sm:px-8">
          
          {/* Section Header */}
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                OUR EXPERTS
              </span>
              <div className="flex gap-[2px]">
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl mx-auto">
              Leadership & <span className="text-[#00C265]">Engineering Team</span>
            </h2>

            <p className="text-gray-500 max-w-2xl mx-auto leading-relaxed text-[14px] sm:text-[15px] mb-10 text-center">
              Our leaders and talented engineers are the driving force behind every resilient digital platform we deploy across Qatar and the GCC.
            </p>
          </div>

          {/* Team Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {isLoading ? (
              <div className="col-span-full flex justify-center py-12">
                <div className="w-8 h-8 border-4 border-[#00C265] border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : teamMembers.length > 0 ? (
              teamMembers.map((leader, index) => (
                <div key={index} className="bg-white border border-gray-200/80 rounded-none overflow-hidden shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 group hover:-translate-y-1 flex flex-col">
                  <div className="h-[320px] sm:h-[280px] w-full bg-[#040f1a] relative overflow-hidden">
                    <Image 
                      src={getTeamImageUrl(leader.imageUrl)} 
                      alt={leader.name} 
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                      priority={index < 4}
                      loading={index < 4 ? "eager" : "lazy"}
                      className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 will-change-transform" 
                      unoptimized
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-[#040f1a] mb-0.5">{leader.name}</h3>
                    <p className="text-[#00C265] font-bold text-xs uppercase tracking-wider mb-3">{leader.role}</p>
                    <p className="text-gray-500 text-[13px] leading-relaxed mb-6 flex-1">{leader.description}</p>
                    <div className="flex items-center gap-2.5 pt-4 border-t border-gray-100">
                      <a href="tel:+97431175515" className="w-8 h-8 bg-[#f0fdf4] text-[#00C265] flex items-center justify-center hover:bg-[#00C265] hover:text-white transition-colors" title="Call">
                        <LuPhone size={14} />
                      </a>
                      <a href="https://wa.me/97431175515" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#f0fdf4] text-[#00C265] flex items-center justify-center hover:bg-[#00C265] hover:text-white transition-colors" title="WhatsApp">
                        <FaWhatsapp size={14} />
                      </a>
                      <a href="https://www.facebook.com/wncoders/about" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#f0fdf4] text-[#00C265] flex items-center justify-center hover:bg-[#00C265] hover:text-white transition-colors" title="Facebook">
                        <FaFacebookF size={14} />
                      </a>
                      <a href="mailto:info@wncoders.com" className="w-8 h-8 bg-[#f0fdf4] text-[#00C265] flex items-center justify-center hover:bg-[#00C265] hover:text-white transition-colors" title="Email">
                        <LuMail size={14} />
                      </a>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center py-10 text-gray-500">
                No leadership team members found.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 3. SECTION: Our Core Engineering Culture & Values */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              CULTURE & VALUES
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            The Principles That Guide Every <br className="hidden sm:block" />
            <span className="text-[#00C265]">Sprint, Architecture & Deployment</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            We foster an engineering-first culture focused on high-bar craftsmanship, radical transparency, and extreme ownership.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuCode size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Craftsmanship & Clean Code
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  We write modular, self-documenting code with strict linting, automated CI/CD test suites, and mandatory peer code reviews.
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuHeartHandshake size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Radical Transparency
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  Clients communicate directly with developers and technical leads. We share sprint boards, commits, and obstacles with total honesty.
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuZap size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Continuous R&D
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  We invest dedicated time each sprint into modern stacks — Next.js 15, cloud serverless microservices, and AI-accelerated workflows.
                </p>
              </div>
            </div>

            <div className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                  <LuShieldCheck size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Extreme Ownership
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  Every engineer takes full accountability for their feature from system scoping and schema migration to production uptime and SLA support.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4. SECTION: Cross-Functional Squad Structure (Dark Themed) */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#040f1a] text-white relative overflow-hidden border-t border-gray-800/80">
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#00C265]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-[1480px] mx-auto flex flex-col items-center relative z-10">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              ORGANIZATION MODEL
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white mb-3 text-center leading-tight max-w-2xl">
            Cross-Functional Squads Built for <br className="hidden sm:block" />
            <span className="text-[#00C265]">Sprint Velocity & Enterprise Scale</span>
          </h2>
          
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Every client partnership is powered by a dedicated multidisciplinary engineering squad equipped with full-cycle capabilities.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            <div className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 border border-[#00C265]/30 flex items-center justify-center text-[#00C265] mb-5">
                  <LuTerminal size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Solution Architects & Leads
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">
                  System design, cloud blueprints, microservices architectures, threat modeling, and rigorous code review governance.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 border border-[#00C265]/30 flex items-center justify-center text-[#00C265] mb-5">
                  <LuCode size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Full-Stack & Mobile Engineers
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">
                  High-performance Next.js web applications, Flutter/React Native mobile apps, and high-throughput REST/GraphQL APIs.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 border border-[#00C265]/30 flex items-center justify-center text-[#00C265] mb-5">
                  <LuCpu size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  Cloud DevOps & Security
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">
                  Multi-region AWS/Azure infrastructure, Kubernetes container scaling, automated CI/CD pipelines, and data sovereignty compliance.
                </p>
              </div>
            </div>

            <div className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 border border-[#00C265]/30 flex items-center justify-center text-[#00C265] mb-5">
                  <LuShieldCheck size={24} />
                </div>
                <h3 className="text-lg font-bold text-white mb-2.5">
                  QA Automation & UX Strategists
                </h3>
                <p className="text-gray-400 text-[13px] leading-relaxed">
                  Automated regression testing, device test suites, sub-second latency tuning, and localized Arabic/English bilingual UI design.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 5. SECTION: Join Our Engineering Team / Build With Us */}
      <section className="pt-16 sm:pt-20 pb-20 sm:pb-24 px-6 sm:px-8 bg-[#f8fafc] border-t border-b border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              CAREERS AT WNCODERS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            We Are Always Looking for <br className="hidden sm:block" />
            <span className="text-[#00C265]">Exceptional Builders in Qatar</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Want to work on mission-critical software, enterprise cloud systems, and high-growth digital products across Doha?
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full mb-12">
            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5">
                  <LuBriefcase size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  High-Impact Regional Projects
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  Build production platforms that power major retail brands, fintech services, and enterprise logistics networks across Qatar and GCC.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5">
                  <LuCode size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Modern Cloud-Native Tech Stack
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  No legacy maintenance traps. Work exclusively with modern Next.js 15, TypeScript, Flutter, PostgreSQL, and AWS/Azure cloud tooling.
                </p>
              </div>
            </div>

            <div className="bg-white border border-gray-200/90 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group">
              <div>
                <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5">
                  <LuRocket size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                  Fast-Paced Career Advancement
                </h3>
                <p className="text-gray-600 text-[13px] leading-relaxed">
                  Work directly alongside seasoned solution architects with competitive packages, performance bonuses, and dedicated learning allowances.
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
            >
              Get In Touch With Our Team <LuArrowRight size={15} />
            </Link>
          </div>

        </div>
      </section>



      <CTA />

    </main>
  );
}
