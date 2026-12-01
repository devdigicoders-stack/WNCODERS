import type { Metadata } from 'next';
import Image from 'next/image';
import {
  LuRocket,
  LuShieldCheck,
  LuSlidersHorizontal,
  LuCloud,
  LuGlobe,
  LuZap,
  LuLock,
  LuLayers,
  LuCompass,
  LuPalette,
  LuCode,
  LuArrowRight,
} from 'react-icons/lu';
import { FaWhatsapp } from 'react-icons/fa';
import OurProductsSection from '../../components/OurProductsSection';

export const metadata: Metadata = {
  title: 'Our Products | Enterprise Software Solutions - WNCoders',
  description:
    'Explore ready-to-deploy HRMS, CRM, ERP, Billing & POS, Blockchain, and MLM software products built by WNCoders for businesses in Qatar and the GCC.',
};

export default function ProductsPage() {
  const heroStats = [
    { icon: <LuRocket size={20} />, value: '15+', label: 'Enterprise Modules' },
    { icon: <LuShieldCheck size={20} />, value: '99.9%', label: 'Uptime SLA' },
    { icon: <LuSlidersHorizontal size={20} />, value: '100%', label: 'Customizable' },
  ];

  const productPillars = [
    {
      icon: <LuSlidersHorizontal size={26} />,
      title: '100% White-Label & Custom Fit',
      desc: 'Every product is tailored to your company branding, custom approval hierarchies, and domain workflows with zero bloat.',
      tags: ['Custom Branding', 'Role Access', 'Modular UI'],
    },
    {
      icon: <LuGlobe size={26} />,
      title: 'Qatar Ready & Bilingual RTL',
      desc: 'Built with full Arabic (RTL) & English support, Qatar WPS compliance, and regional VAT/invoicing formats out of the box.',
      tags: ['Arabic RTL', 'Qatar WPS', 'GCC Compliance'],
    },
    {
      icon: <LuCloud size={26} />,
      title: 'Cloud or On-Premise Hosting',
      desc: 'Deploy securely on AWS, Microsoft Azure Qatar, Google Cloud, or your own private corporate servers with automated backups.',
      tags: ['Azure Qatar', 'On-Premise', 'Auto Backups'],
    },
    {
      icon: <LuZap size={26} />,
      title: 'Seamless API & Payment Sync',
      desc: 'Connect effortlessly with QPay, Apple Pay, WhatsApp Business API, biometric devices, and third-party accounting software.',
      tags: ['QPay API', 'WhatsApp Sync', 'REST / Webhooks'],
    },
  ];

  const enterpriseStandards = [
    {
      icon: <LuShieldCheck size={28} />,
      metric: '99.99%',
      label: 'Uptime SLA Guarantee',
      desc: 'Multi-region cloud redundancy and automated failover designed to keep your business platforms running around the clock.',
    },
    {
      icon: <LuLock size={28} />,
      metric: 'AES-256',
      label: 'Bank-Grade Data Security',
      desc: 'Encrypted data at rest and in transit, strict role-based permissions, and comprehensive activity audit logging.',
    },
    {
      icon: <LuZap size={28} />,
      metric: '<100ms',
      label: 'Lightning Fast Workflows',
      desc: 'Indexed database queries and edge caching ensure zero lag even across thousands of daily transactions and records.',
    },
    {
      icon: <LuLayers size={28} />,
      metric: '100%',
      label: 'Scalable & Source Options',
      desc: 'Start immediately with our proven core engine and scale effortlessly with custom modules or dedicated licensing.',
    },
  ];

  const rolloutSteps = [
    {
      step: '01',
      icon: <LuCompass size={24} />,
      title: 'Live Product Demo',
      desc: 'Book a tailored walkthrough of the software with our specialists to map features against your daily business operations.',
    },
    {
      step: '02',
      icon: <LuPalette size={24} />,
      title: 'Branding & Configuration',
      desc: 'We apply your logo, color theme, user roles, tax rules, and custom module tweaks to fit your exact workflow.',
    },
    {
      step: '03',
      icon: <LuCode size={24} />,
      title: 'Data Import & Training',
      desc: 'Seamless migration of your existing spreadsheets/databases along with hands-on onboarding sessions for your staff.',
    },
    {
      step: '04',
      icon: <LuRocket size={24} />,
      title: 'Go-Live & 24/7 Support',
      desc: 'Smooth production launch backed by dedicated Doha support engineers, regular updates, and proactive SLA monitoring.',
    },
  ];

  return (
    <main className="flex flex-col flex-1 bg-[#f8f9fa] font-sans min-h-screen overflow-x-hidden">
      {/* 1. HERO SECTION */}
      <section className="bg-[#040f1a] text-white relative overflow-hidden pt-12 pb-12 lg:pt-16 lg:pb-16 px-6 sm:px-8">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-[#00C265]/10 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute top-1/3 right-1/4 w-[400px] h-[400px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="w-full max-w-[1480px] mx-auto flex flex-col lg:flex-row items-center justify-between z-10 relative gap-12 lg:gap-8">
          {/* Left Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-start text-left">
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
                OUR PRODUCTS
              </span>
              <div className="flex gap-[2px]">
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
                <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
              </div>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-[44px] font-bold leading-tight text-white mb-5 max-w-2xl">
              Ready-to-Deploy Enterprise <br className="hidden sm:block" />
              <span className="text-[#00C265]">Software Products for Growth</span>
            </h1>

            <p className="text-gray-400 text-[15px] sm:text-[16px] max-w-xl mb-8 leading-relaxed">
              Launch faster with battle-tested HRMS, CRM, ERP, Billing &amp; POS, Blockchain, and Network platforms engineered by WNCoders — fully customizable for Qatar and GCC enterprises.
            </p>

            {/* Stats Row */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-8">
              {heroStats.map((stat, idx) => (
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

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#products-catalog"
                className="inline-flex items-center justify-center gap-2 bg-[#00C265] hover:bg-[#00a355] text-white px-7 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all shadow-lg shadow-[#00C265]/20"
              >
                Explore Products <LuArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/97431175515"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-gray-700 hover:border-[#00C265] bg-white/5 hover:bg-white/10 text-white px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-wider transition-all"
              >
                <FaWhatsapp className="text-[#25D366]" size={16} /> Book Live Demo
              </a>
            </div>
          </div>

          {/* Right Image */}
          <div className="w-full lg:w-1/2 flex justify-center lg:justify-end relative mt-4 lg:mt-0">
            <div className="relative w-full max-w-[600px] aspect-[4/3]">
              <Image
                src="/wncoders-comprehensive-it-services-dashboard.png"
                alt="WNCoders Enterprise Software Products"
                fill
                sizes="(max-width: 1024px) 100vw, 600px"
                className="object-contain drop-shadow-[0_0_40px_rgba(0,194,101,0.2)]"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCTS CATALOG SECTION */}
      <OurProductsSection />

      {/* 3. PRODUCT ARCHITECTURE & CUSTOMIZATION CAPABILITIES */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#f8f9fa] border-t border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              BUILT FOR FLEXIBILITY
            </span>
            <div className="flex gap-[2px]">
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            Why Businesses Choose WNCoders <br className="hidden sm:block" />
            <span className="text-[#00C265]">Ready-to-Deploy Platforms</span>
          </h2>

          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Save months of ground-up engineering while still getting full customization, security, and local Qatar support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {productPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_12px_32px_rgba(0,194,101,0.08)] transition-all duration-300 group"
              >
                <div>
                  <div className="w-12 h-12 bg-[#00C265]/10 flex items-center justify-center text-[#00C265] mb-5 group-hover:scale-105 transition-transform duration-300">
                    {pillar.icon}
                  </div>
                  <h3 className="text-lg font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                    {pillar.title}
                  </h3>
                  <p className="text-gray-600 text-[13.5px] leading-relaxed mb-6">
                    {pillar.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-gray-100">
                  {pillar.tags.map((tag, tIdx) => (
                    <span
                      key={tIdx}
                      className="text-[11px] font-semibold px-2.5 py-0.5 bg-slate-50 text-gray-700 border border-gray-200"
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

      {/* 4. ENTERPRISE QUALITY & PERFORMANCE BENCHMARKS (Dark Themed) */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#040f1a] text-white relative overflow-hidden border-t border-gray-800/80">
        <div className="absolute top-1/4 right-1/4 w-[450px] h-[450px] bg-[#00C265]/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-[#00C265]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-[1480px] mx-auto flex flex-col items-center relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              ENTERPRISE STANDARDS
            </span>
            <div className="flex gap-[2px]">
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-white mb-3 text-center leading-tight max-w-2xl">
            Engineered for High Availability, <br className="hidden sm:block" />
            <span className="text-[#00C265]">Security &amp; Enterprise Scale</span>
          </h2>

          <p className="text-gray-400 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Every WNCoders product is built on clean, audited cloud infrastructure trusted by high-growth companies across Doha.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {enterpriseStandards.map((std, idx) => (
              <div
                key={idx}
                className="bg-white/5 border border-gray-800 p-7 flex flex-col justify-between hover:border-[#00C265]/60 hover:bg-white/[0.07] transition-all duration-300"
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

      {/* 5. 4-STAGE PRODUCT IMPLEMENTATION PROCESS */}
      <section className="pt-16 sm:pt-20 pb-16 sm:pb-20 px-6 sm:px-8 bg-[#f8fafc] border-t border-b border-gray-100">
        <div className="max-w-[1480px] mx-auto flex flex-col items-center">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-[#00C265] text-[13px] font-bold tracking-[0.15em] uppercase">
              FAST DEPLOYMENT
            </span>
            <div className="flex gap-[2px]">
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
              <div className="w-1.5 h-1.5 bg-[#00C265] rotate-45" />
            </div>
          </div>

          <h2 className="text-xl sm:text-2xl lg:text-[30px] font-bold text-[#040f1a] mb-3 text-center leading-tight max-w-2xl">
            From Live Demo to Go-Live in <br className="hidden sm:block" />
            <span className="text-[#00C265]">4 Simple Implementation Steps</span>
          </h2>

          <p className="text-gray-500 text-center max-w-2xl mx-auto mb-12 text-[14px] sm:text-[15px] leading-relaxed">
            Structured onboarding with full team training, legacy data migration, and ongoing SLA technical support.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {rolloutSteps.map((step, idx) => (
              <div
                key={idx}
                className="bg-white border border-gray-200/80 p-7 flex flex-col justify-between hover:border-[#00C265] hover:shadow-[0_8px_24px_rgba(0,194,101,0.06)] transition-all duration-300 relative group"
              >
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-3xl font-extrabold text-gray-200 font-mono group-hover:text-[#00C265] transition-colors">
                      {step.step}
                    </span>
                    <div className="w-10 h-10 bg-[#00C265]/10 flex items-center justify-center text-[#00C265]">
                      {step.icon}
                    </div>
                  </div>
                  <h3 className="text-base font-bold text-[#040f1a] mb-2.5 group-hover:text-[#00C265] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-[13.5px] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

                <div className="pt-5 mt-5 border-t border-gray-100 flex items-center gap-1.5 text-xs font-semibold text-[#00C265]">
                  <span>Phase {step.step} of 04</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
