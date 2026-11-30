import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LuRocket, LuSmile, LuTrophy, LuLayers, LuShieldCheck, LuCpu, LuZap,
  LuCompass, LuPalette, LuCode, LuArrowRight, LuCircleCheck, LuCheck,
  LuSmartphone, LuGlobe, LuDatabase, LuServer, LuLock
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import ProjectsGridClient from './ProjectsGridClient';

export const metadata: Metadata = {
  title: 'Our Projects | WNCoders Portfolio',
  description: 'Explore the recent custom software, web platforms, and mobile applications built by WNCoders in Qatar.',
};

async function getProjectsData() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return [];
    
    // 3s timeout for reliable backend connection
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    
    const res = await fetch(`${apiUrl}/projects`, { 
      cache: 'no-store',
      signal: controller.signal 
    });
    clearTimeout(timeout);
    
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function ProjectsPage() {
  const stats = [
    { icon: <LuRocket size={20} />, value: "120+", label: "Projects Delivered" },
    { icon: <LuSmile size={20} />, value: "98%", label: "Client Satisfaction" },
    { icon: <LuTrophy size={20} />, value: "5+", label: "Years Experience" }
  ];

  const fetchedProjects = await getProjectsData();
  const backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://localhost:5000';

  const projects = fetchedProjects.map((p: any) => {
    let imgUrl = p.imageUrl || "/wncoders-innovative-software-projects.png";
    if (!imgUrl.startsWith('http')) {
      if (imgUrl.startsWith('/uploads')) {
        imgUrl = `${backendUrl}${imgUrl}`;
      } else if (!imgUrl.startsWith('/')) {
        imgUrl = `${backendUrl}/uploads/${imgUrl}`;
      }
    }
    return {
      title: p.title,
      category: p.category?.name || p.category || "Web Development",
      image: imgUrl,
      desc: p.description,
      projectLink: p.projectLink || "#"
    };
  });

  const engineeringPillars = [
    {
      icon: <LuGlobe size={26} />,
      title: "Frontend & Web Platforms",
      desc: "Architected with Next.js 15, TypeScript, and modern headless architectures. Delivering 95+ Core Web Vitals, bank-grade encryption, and seamless bilingual Arabic/English UX.",
      techs: ["Next.js 15", "TypeScript", "Tailwind CSS", "React"]
    },
    {
      icon: <LuSmartphone size={26} />,
      title: "Cross-Platform Mobile Apps",
      desc: "High-performance iOS & Android applications engineered with Flutter and React Native. Includes native biometric security, offline caching, and sub-50ms transaction speeds.",
      techs: ["Flutter", "React Native", "iOS / Android", "Push APIs"]
    },
    {
      icon: <LuDatabase size={26} />,
      title: "Microservices & Cloud APIs",
      desc: "Resilient serverless and containerized backends powered by Node.js, Python, PostgreSQL, and Redis caching. Engineered to scale effortlessly past millions of requests.",
      techs: ["Node.js", "Python", "PostgreSQL", "Redis", "GraphQL"]
    },
    {
      icon: <LuServer size={26} />,
      title: "Cloud Infrastructure & DevOps",
      desc: "Zero-downtime cloud deployments across AWS and Azure. Configured with automated CI/CD pipelines, container orchestration via Docker/Kubernetes, and DDoS mitigation.",
      techs: ["AWS / Azure", "Docker", "Kubernetes", "CI/CD Pipelines"]
    }
  ];

  const deliveryMethodology = [
    {
      step: "01",
      icon: <LuCompass size={24} />,
      title: "Technical Scoping & Architecture",
      desc: "We analyze functional workflows, database schemas, and threat vectors to build a comprehensive technical specification and sprint roadmap."
    },
    {
      step: "02",
      icon: <LuPalette size={24} />,
      title: "Interactive Prototyping & UX",
      desc: "Clickable Figma prototypes with localized RTL/LTR typography, modern design tokens, and user flow validation prior to engineering."
    },
    {
      step: "03",
      icon: <LuCode size={24} />,
      title: "Agile Sprints & Automated QA",
      desc: "Clean code developed in 2-week agile sprints. Automated unit, integration, and security regression tests run with every pull request."
    },
    {
      step: "04",
      icon: <LuRocket size={24} />,
      title: "Production Launch & 24/7 SLA",
      desc: "Smooth production deployment with automated failover, live cloud monitoring, and dedicated maintenance SLAs guaranteeing peak uptime."
    }
  ];

  const enterpriseStandards = [
    {
      icon: <LuShieldCheck size={28} />,
      metric: "99.99%",
      label: "Uptime SLA Guarantee",
      desc: "Multi-region cloud redundancy and automated failover architectures designed to support high-traffic business operations without disruption."
    },
    {
      icon: <LuLock size={28} />,
      metric: "100%",
      label: "Qatar Data Sovereignty",
      desc: "Compliance with regional data governance and local cloud infrastructure hosting requirements for enterprises and government sectors."
    },
    {
      icon: <LuZap size={28} />,
      metric: "<100ms",
      label: "Sub-Second Latency",
      desc: "Edge-cached delivery and aggressive database indexing delivering lightning-fast response times across mobile and web interfaces."
    },
    {
      icon: <LuLayers size={28} />,
      metric: "100%",
      label: "Complete IP Ownership",
      desc: "Full source code, intellectual property rights, and design assets are fully transferred upon delivery with zero vendor lock-in."
    }
  ];

  return (
    <main className="flex flex-col flex-1 bg-[#f8f9fa] font-sans min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="bg-[#040f1a] text-white relative overflow-hidden pt-12 pb-12 lg:pt-16 lg:pb-16 px-6 sm:px-8">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00C265]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="w-full max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center justify-between z-10 relative gap-12 lg:gap-8">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                OUR PROJECTS
              </span>
              <div className="flex gap-[2px]">
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-white mb-5 max-w-2xl">
              Scalable Custom Software & <br className="hidden sm:block" />
              <span className="text-[#00C265]">Digital Engineering Solutions in Qatar</span>
            </h1>
            
            <p className="text-gray-400 text-[15px] sm:text-[16px] max-w-xl mb-8 leading-relaxed">
              We architect high-performance web platforms, enterprise ERP systems, and modern mobile apps engineered to accelerate commercial growth across Doha and the GCC.
            </p>
            
            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-2">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-3 border border-gray-800 p-3 lg:p-4 bg-white/5">
                  <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-lg lg:text-xl font-bold text-white leading-none mb-1">{stat.value}</div>
                    <div className="text-gray-400 text-[11px] font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-10 lg:mt-0">
            <div className="relative w-full max-w-[600px] aspect-[4/3]">
              <Image 
                src="/wncoders-innovative-software-projects.png" 
                alt="Innovative Software Projects" 
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain drop-shadow-[0_0_40px_rgba(0,194,101,0.2)] animate-[pulse_8s_ease-in-out_infinite]"
                priority
              />
            </div>
          </div>
          
        </div>
      </section>

      {/* 2. Projects Showcase Section (Home Page Card Design) */}
      <section className="pt-14 sm:pt-16 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              PORTFOLIO SHOWCASE
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Featured Software & <br className="hidden sm:block" />
            <span className="text-[#00C265]">Digital Product Engineering</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
            Explore our recent client implementations across diverse commercial industries in Qatar and the GCC.
          </p>

          {/* Interactive Project Grid Client */}
          <ProjectsGridClient projects={projects} />
          
        </div>
      </section>

      {/* 3. Engineering Stack & Architecture Standards */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              ARCHITECTURE & STACK
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Battle-Tested Tech Stacks Built for <br className="hidden sm:block" />
            <span className="text-[#00C265]">Speed, High Availability & Security</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            We avoid legacy tech and engineer your digital products using modern cloud-native architectures.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {engineeringPillars.map((pillar, idx) => (
              <div 
                key={idx}
                className="bg-[#f8f9fa] border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  
                  <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                    {pillar.title}
                  </h3>
                  
                  <p className="text-gray-600 text-[13px] leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-200/60">
                  {pillar.techs.map((tech, tIdx) => (
                    <span 
                      key={tIdx}
                      className="text-[11px] font-semibold px-2 py-0.5 bg-white text-gray-700 border border-gray-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 4. Enterprise Capabilities & Quality Standards (Dark Themed) */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#040f1a] text-white relative overflow-hidden border-t border-gray-800/80">
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#00C265]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="max-w-[1480px] mx-auto flex flex-col items-center relative z-10">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              ENTERPRISE CAPABILITIES
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-white mb-3 text-center leading-tight max-w-2xl">
            Engineered to Meet Strict Enterprise & <br className="hidden sm:block" />
            <span className="text-[#00C265]">Government Standards in Doha</span>
          </h2>
          
          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Every software platform we engineer is tailored to enterprise governance, data security, and scalability.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {enterpriseStandards.map((std, idx) => (
              <div 
                key={idx}
                className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 bg-[#00C265]/10 border border-[#00C265]/30 flex items-center justify-center text-[#00C265] mb-5">
                    {std.icon}
                  </div>
                  
                  <div className="text-3xl font-extrabold text-[#00C265] mb-1 font-mono tracking-tight">
                    {std.metric}
                  </div>
                  
                  <h3 className="text-base font-bold text-white mb-2">
                    {std.label}
                  </h3>
                  
                  <p className="text-gray-400 text-[13px] leading-relaxed">
                    {std.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 5. Project Delivery Methodology & Quality Benchmarks */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#f8fafc] border-t border-b border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              OUR METHODOLOGY
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            A Transparent 4-Stage Agile <br className="hidden sm:block" />
            <span className="text-[#00C265]">Development & Deployment Process</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Milestone-driven accountability with weekly demo calls and continuous integration.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {deliveryMethodology.map((method, idx) => (
              <div 
                key={idx}
                className="bg-white border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_8px_24px_rgba(0,194,101,0.06)] transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-extrabold text-gray-200 font-mono group-hover:text-[#00C265] transition-colors">
                      {method.step}
                    </span>
                    <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                      {method.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-base font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                    {method.title}
                  </h3>
                  
                  <p className="text-gray-600 text-[13px] leading-relaxed">
                    {method.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100 flex items-center gap-1.5 text-xs font-semibold text-[#00C265]">
                  <span>Stage {method.step} of 04</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 6. Consultation & Technical Discussion CTA Section */}
      <section className="pt-16 sm:pt-20 pb-20 sm:pb-24 px-6 sm:px-8 bg-white">
        <div className="max-w-[1480px] mx-auto bg-[#040f1a] p-8 sm:p-12 lg:p-14 border border-gray-800 text-white relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10">
          <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-[#00C265]/10 rounded-full blur-[130px] pointer-events-none" />
          
          <div className="flex flex-col items-start max-w-2xl relative z-10">
            <span className="text-[#00C265] text-xs font-bold tracking-[0.2em] uppercase mb-2">
              HAVE A DIGITAL PROJECT IN MIND?
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-bold text-white leading-tight mb-4">
              Let's Discuss Your Architecture, Roadmap & Budget
            </h2>
            <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
              Schedule a confidential discovery session with our senior solution architects in Doha to get technical feasibility, cost estimation, and sprint delivery timelines.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full lg:w-auto shrink-0 relative z-10">
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
            >
              Request Scoping Call <LuArrowRight size={15} />
            </Link>
            
            <a
              href="https://wa.me/97431175515"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-gray-700 hover:border-[#00C265] bg-white/5 hover:bg-white/10 text-white px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
            >
              <FaWhatsapp className="text-[#25D366]" size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
