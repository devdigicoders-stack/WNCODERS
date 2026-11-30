import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { 
  LuArrowRight, LuUsers, LuBriefcase, LuGlobe, LuStar, LuQuote, LuChevronLeft, LuChevronRight,
  LuBuilding2, LuCreditCard, LuShoppingBag, LuTruck, LuHeartPulse, LuHotel,
  LuLayers, LuUserPlus, LuFolderCheck, LuCircleCheck, LuCheck,
  LuCompass, LuPalette, LuCode, LuRocket
} from 'react-icons/lu';
import Testimonials from '@/components/Testimonials';

export const metadata: Metadata = {
  title: 'Our Clients | WNCoders Portfolio',
  description: 'See the amazing clients we have worked with at WNCoders.',
};

async function getClientLogosData() {
  try {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL;
    if (!apiUrl) return [];
    
    // Quick 400ms timeout so server render is never blocked by an unreachable backend
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 400);
    
    const res = await fetch(`${apiUrl}/client-logos`, { 
      next: { revalidate: 300 },
      signal: controller.signal 
    });
    clearTimeout(timeout);
    
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

const industries = [
  {
    icon: <LuBuilding2 size={26} />,
    title: "Real Estate & PropTech",
    desc: "Smart property listing portals, virtual 3D property tours, automated tenant lease management ERPs, and high-conversion broker platforms tailored for Doha real estate firms.",
    tags: ["Portal Engineering", "Tenant ERP", "Virtual Tours"]
  },
  {
    icon: <LuCreditCard size={26} />,
    title: "FinTech & Digital Banking",
    desc: "PCI-DSS compliant payment gateways, mobile wallet architectures, automated KYC/AML verification workflows, and secure transactional engines integrated with GCC banks.",
    tags: ["QCB Compliance", "Payment APIs", "Mobile Wallets"]
  },
  {
    icon: <LuShoppingBag size={26} />,
    title: "E-Commerce & Retail",
    desc: "High-performance multi-vendor marketplaces, POS and ERP inventory sync, sub-second checkout speeds, and localized Arabic/English bilingual customer experiences.",
    tags: ["Headless Commerce", "Omnichannel", "Bilingual UX"]
  },
  {
    icon: <LuTruck size={26} />,
    title: "Logistics & Fleet Management",
    desc: "Real-time GPS telematics, intelligent automated dispatching algorithms, last-mile delivery tracking apps, and warehouse inventory optimization systems.",
    tags: ["Live Telematics", "Route Engine", "Driver Apps"]
  },
  {
    icon: <LuHeartPulse size={26} />,
    title: "Healthcare & HealthTech",
    desc: "HIPAA-aligned digital healthcare solutions, doctor appointment booking engines, secure Electronic Health Record (EHR) integrations, and telemedicine apps.",
    tags: ["EHR Integration", "Telehealth", "HIPAA Security"]
  },
  {
    icon: <LuHotel size={26} />,
    title: "Hospitality & Corporate Portals",
    desc: "VIP hotel concierge reservation systems, high-traffic corporate intranet dashboards, and citizen-facing self-service portals built with bank-grade security.",
    tags: ["Booking Engines", "Gov Portals", "VIP Experiences"]
  }
];

const engagementModels = [
  {
    icon: <LuLayers size={28} />,
    badge: "END-TO-END",
    title: "Dedicated Product Squads",
    desc: "Complete cross-functional teams including Technical Lead, Full-Stack Engineers, UI/UX Designer, QA Automation, and DevOps Engineers dedicated 100% to your product.",
    bestFor: "Funded startups, new digital products, and major enterprise overhauls.",
    features: [
      "Full sprint ownership & weekly product releases",
      "Dedicated Agile Scrum Master & transparent Jira board",
      "Direct Slack/Teams sync with your internal leaders",
      "Complete source code & IP ownership transfer"
    ]
  },
  {
    icon: <LuUserPlus size={28} />,
    badge: "FLEXIBLE EXTENSION",
    title: "Staff Augmentation & Dedicated Devs",
    desc: "Scale your in-house tech bandwidth instantly with vetted senior developers. Handpicked engineers integrate smoothly into your existing codebase and team culture.",
    bestFor: "In-house teams needing niche skills (Next.js, Flutter, DevOps, Python, AI).",
    features: [
      "Timezone-aligned engineers working Doha business hours",
      "Zero recruitment overhead or long-term employment liability",
      "Flexible 1-month to multi-year contracts with rapid scale-up",
      "Direct code commits into your repositories and PR workflows"
    ]
  },
  {
    icon: <LuFolderCheck size={28} />,
    badge: "FIXED SCOPE",
    title: "Fixed-Price Milestone Delivery",
    desc: "Crystal-clear milestone-based project execution with guaranteed delivery deadlines, predefined technical specifications, and zero budget surprises.",
    bestFor: "Clear MVPs, corporate web portals, and well-defined custom software.",
    features: [
      "Comprehensive PRD, wireframes, and sprint roadmaps upfront",
      "Payments tied directly to verifiable delivery milestones",
      "Comprehensive QA testing & 90-day post-launch warranty",
      "Guaranteed on-time launch or fee penalty commitment"
    ]
  }
];

const deliveryLifecycle = [
  {
    step: "01",
    icon: <LuCompass size={24} />,
    title: "Technical Discovery & Scoping",
    desc: "We analyze your business architecture, compliance requirements in Qatar, define user personas, and establish a detailed technical specification roadmap."
  },
  {
    step: "02",
    icon: <LuPalette size={24} />,
    title: "Interactive UX & System Design",
    desc: "Our design team crafts high-fidelity clickable Figma prototypes, Arabic/English bilingual typography, and responsive component design systems."
  },
  {
    step: "03",
    icon: <LuCode size={24} />,
    title: "Agile Sprints & Automated QA",
    desc: "Clean code written in 2-week agile sprints with bi-weekly demo calls. Every pull request runs through automated CI/CD security and unit testing pipelines."
  },
  {
    step: "04",
    icon: <LuRocket size={24} />,
    title: "Zero-Downtime Launch & 24/7 SLA",
    desc: "Smooth production release with automated monitoring, performance tuning, and continuous post-launch maintenance to guarantee peak uptime."
  }
];

export default async function ClientsPage() {
  const fallbackLogos = Array.from({ length: 33 }, (_, i) => `/WNCoderalllogo/${i + 1}.png`);
  const fetchedLogos = await getClientLogosData();
  
  let backendUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/api\/?$/, '') || 'http://127.0.0.1:5000';
  if (backendUrl && !backendUrl.startsWith('http')) {
    backendUrl = 'https://api.wncoders.com';
  }

  const logos = fetchedLogos.length > 0
    ? fetchedLogos.map((client: any) => {
        const img = client.imageUrl || '';
        // If image refers to WNCoderalllogo, serve directly from local public directory (instant 0ms, no backend call)
        if (img.includes('WNCoderalllogo')) {
          const match = img.match(/(\d+\.png)/i);
          if (match) return `/WNCoderalllogo/${match[1]}`;
          const filename = img.split('/').pop();
          return `/WNCoderalllogo/${filename}`;
        }
        if (img.startsWith('http')) return img;
        return `${backendUrl}${img}`;
      })
    : fallbackLogos;

  return (
    <main className="flex flex-col flex-1 bg-[#f8f9fa] font-sans min-h-screen">
      
      {/* Hero Section */}
      <section className="bg-[#040f1a] text-white relative overflow-hidden pt-12 pb-12 lg:pt-16 lg:pb-16 px-6 sm:px-8">
        {/* Background Gradients */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00C265]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />
        
        <div className="w-full max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center justify-between z-10 relative gap-12 lg:gap-8">
          
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                OUR CLIENTS
              </span>
              <div className="flex gap-[2px]">
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
                 <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
              </div>
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-white mb-5 max-w-xl">
              Trusted by Leading Businesses for <span className="text-[#00C265]">Software & Web Development in Doha</span>
            </h1>
            
            <p className="text-gray-400 text-[15px] sm:text-[16px] max-w-lg mb-8 leading-relaxed">
              We proudly partner with leading enterprises across Qatar and the GCC, delivering top-tier custom software development, modern web applications, and high-performance mobile solutions.
            </p>
            
            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-2">
               {/* Stat 1 */}
               <div className="flex items-center gap-3 border border-gray-800 p-3 lg:p-4 bg-white/5">
                 <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                    <LuUsers size={20} />
                 </div>
                 <div>
                   <div className="text-lg lg:text-xl font-bold text-white leading-none mb-1">250+</div>
                   <div className="text-gray-400 text-[11px] font-medium">Happy Clients</div>
                 </div>
               </div>
               
               {/* Stat 2 */}
               <div className="flex items-center gap-3 border border-gray-800 p-3 lg:p-4 bg-white/5">
                 <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                    <LuBriefcase size={20} />
                 </div>
                 <div>
                   <div className="text-lg lg:text-xl font-bold text-white leading-none mb-1">120+</div>
                   <div className="text-gray-400 text-[11px] font-medium">Projects Delivered</div>
                 </div>
               </div>

               {/* Stat 4 */}
               <div className="flex items-center gap-3 border border-gray-800 p-3 lg:p-4 bg-white/5">
                 <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                    <LuStar size={20} />
                 </div>
                 <div>
                   <div className="text-lg lg:text-xl font-bold text-white leading-none mb-1">98%</div>
                   <div className="text-gray-400 text-[11px] font-medium">Client Satisfaction</div>
                 </div>
               </div>
            </div>

          </div>
          
          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-10 lg:mt-0">
            <div className="relative w-full max-w-[600px] aspect-[4/3]">
              <Image 
                src="/wncoders-global-clients-portfolio.png" 
                alt="WNCoders Global Client Partnerships and Success Stories" 
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain"
                priority
              />
            </div>
          </div>
          
        </div>
      </section>

      {/* Companies We Work With Section */}
      <section className="pt-14 sm:pt-16 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              OUR VALUED CLIENTS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Companies We Work With for <br className="hidden sm:block" />
            <span className="text-[#00C265]">Software & Mobile App Development in Qatar</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
            We have had the privilege of engineering custom enterprise software, mobile applications, and web platforms for ambitious brands across Qatar.
          </p>
          
          {/* Logos Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6 w-full max-w-6xl mx-auto">
             {logos.map((logo: string, idx: number) => (
               <div key={idx} className="bg-white border border-gray-200/80 h-28 sm:h-32 p-4 flex items-center justify-center hover:shadow-[0_8px_24px_rgba(0,194,101,0.08)] hover:border-[#00C265] transition-all duration-300 group cursor-pointer overflow-hidden">
                  <div className="relative w-full h-full flex items-center justify-center p-2">
                     <Image 
                       src={logo} 
                       alt={`Client Logo ${idx + 1}`} 
                       fill 
                       sizes="(max-width: 640px) 140px, (max-width: 1024px) 180px, 200px"
                       quality={75}
                       loading={idx < 12 ? "eager" : "lazy"}
                       className="object-contain transition-transform duration-300 group-hover:scale-105" 
                     />
                  </div>
               </div>
             ))}
          </div>
          
        </div>
      </section>

      {/* SECTION 1: Industries We Serve */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              INDUSTRY EXPERTISE
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Domain-Specific Engineering Across <br className="hidden sm:block" />
            <span className="text-[#00C265]">High-Growth Sectors in Qatar & GCC</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
            We deliver tailor-made digital architectures aligned with local GCC compliance, data residency standards, and enterprise scalability requirements.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 w-full">
            {industries.map((ind, i) => (
              <div 
                key={i} 
                className="bg-white border border-gray-200/80 p-7 sm:p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-6 group-hover:scale-105 transition-transform duration-300">
                    {ind.icon}
                  </div>
                  <h3 className="text-xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                    {ind.desc}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-100">
                  {ind.tags.map((tag, tIdx) => (
                    <span 
                      key={tIdx} 
                      className="text-[11px] font-semibold tracking-wide px-2.5 py-1 bg-gray-50 text-gray-600 border border-gray-200/60 uppercase"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 2: Flexible Client Engagement Models */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-white border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              COLLABORATION MODELS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Flexible Engagement Models Designed for <br className="hidden sm:block" />
            <span className="text-[#00C265]">Your Growth & Scale Requirements</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
            Whether you need a dedicated full-stack squad, immediate talent augmentation, or fixed-price turnkey delivery, we tailor our delivery to your roadmap.
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
            {engagementModels.map((model, idx) => (
              <div 
                key={idx} 
                className="bg-[#f8f9fa] border border-gray-200 p-8 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_16px_36px_rgba(0,194,101,0.08)] transition-all duration-300 group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                      {model.icon}
                    </div>
                    <span className="text-[11px] font-bold text-[#00C265] uppercase tracking-wider px-2.5 py-1 bg-white border border-[#00C265]/30">
                      {model.badge}
                    </span>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors">
                    {model.title}
                  </h3>
                  
                  <p className="text-gray-600 text-[14px] leading-relaxed mb-6">
                    {model.desc}
                  </p>
                  
                  <div className="p-4 bg-white border border-gray-200/80 mb-6">
                    <span className="text-[11px] font-bold text-gray-500 uppercase tracking-wider block mb-1">
                      Ideal For:
                    </span>
                    <p className="text-xs text-gray-800 font-medium">
                      {model.bestFor}
                    </p>
                  </div>
                  
                  <div className="space-y-3 mb-8">
                    <span className="text-xs font-bold text-gray-900 uppercase tracking-wider block">
                      Key Highlights:
                    </span>
                    {model.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-start gap-2.5 text-xs text-gray-600">
                        <LuCircleCheck className="text-[#00C265] shrink-0 mt-0.5" size={15} />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <Link
                  href="/contact"
                  className="w-full py-3 text-center border border-gray-300 text-gray-800 text-xs font-bold uppercase tracking-wider hover:border-[#00C265] hover:bg-[#00C265] hover:text-white transition-all flex items-center justify-center gap-2 group-hover:border-[#00C265]"
                >
                  Discuss This Model <LuArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* SECTION 4: Our Proven Client Delivery Lifecycle */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#f8fafc] border-t border-b border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              OUR PROVEN PROCESS
            </span>
            <div className="flex gap-[2px]">
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
               <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45"></div>
            </div>
          </div>
          
          <h2 className="text-xl sm:text-2xl lg:text-[28px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            How We Partner With You From <br className="hidden sm:block" />
            <span className="text-[#00C265]">Initial Scoping to Continuous Scale</span>
          </h2>
          
          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-10 text-[14px] sm:text-[15px] leading-relaxed">
            Our battle-tested agile development methodology ensures maximum transparency, milestone accountability, and zero deployment surprises.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {deliveryLifecycle.map((step, idx) => (
              <div 
                key={idx} 
                className="bg-white border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_8px_24px_rgba(0,194,101,0.06)] transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-3xl font-extrabold text-gray-200 font-mono group-hover:text-[#00C265] transition-colors">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                      {step.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-[#040f1a] mb-3 group-hover:text-[#00C265] transition-colors">
                    {step.title}
                  </h3>
                  
                  <p className="text-gray-600 text-[13px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-gray-100 flex items-center gap-1.5 text-xs font-semibold text-[#00C265]">
                  <span>Step {step.step} of 04</span>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-[#00C265] hover:bg-[#00a857] text-white px-8 py-4 text-sm font-bold uppercase tracking-wider transition-all duration-300 shadow-[0_4px_20px_rgba(0,194,101,0.25)] hover:shadow-[0_8px_30px_rgba(0,194,101,0.4)]"
            >
              Start Your Client Partnership <LuArrowRight className="text-white" size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* Testimonials Section */}
      <Testimonials />

    </main>
  );
}
